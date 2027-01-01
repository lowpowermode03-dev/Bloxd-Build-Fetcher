/*! For license information please see uvb2m.344.3615a767.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44620: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => ny,
      d: () => My,
      f: () => Ny,
      j: () => NG
    });
    var IC, wC = Object.defineProperty,
      cC = (CC, FC, zC) => FC in CC ? wC(CC, FC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: zC
      }) : CC[FC] = zC,
      gC = (CC, FC, zC) => cC(CC, "symbol" !== typeof FC ? FC + "" : FC, zC),
      yC = Object.defineProperty,
      kC = (CC, FC, zC) => FC in CC ? yC(CC, FC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: zC
      }) : CC[FC] = zC,
      GC = (CC, FC, zC) => kC(CC, "symbol" !== typeof FC ? FC + "" : FC, zC),
      vC = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(vC || {});
    const pC = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      nC = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      MC = {},
      NC = {};

    function iC(CC) {
      if (MC[CC]) return MC[CC];
      const FC = globalThis[CC],
        zC = FC.prototype,
        IC = CC in pC ? pC[CC] : void 0,
        wC = Boolean(IC && IC.every((CC => {
          var FC, IC;
          return Boolean(null == (IC = null == (FC = Object.getOwnPropertyDescriptor(zC, CC)) ? void 0 : FC.get) ? void 0 : IC.toString().includes("[native code]"))
        }))),
        cC = CC in nC ? nC[CC] : void 0,
        gC = Boolean(cC && cC.every((CC => {
          var FC;
          return "function" === typeof zC[CC] && (null == (FC = zC[CC]) ? void 0 : FC.toString().includes("[native code]"))
        })));
      if (wC && gC && !globalThis.Zone) return MC[CC] = FC.prototype, FC.prototype;
      try {
        const IC = document.createElement("iframe");
        IC.style.display = "none", document.body.appendChild(IC);
        const wC = IC.contentWindow;
        if (!wC) return FC.prototype;
        const cC = wC[CC].prototype;
        if (!cC) return IC.remove(), zC;
        const gC = navigator.userAgent;
        return gC.includes("Safari") && !gC.includes("Chrome") ? (IC.classList.add("rr-block"), IC.setAttribute("__rrwebUntaintedMutationObserver", ""), NC[CC] = () => IC.remove()) : IC.remove(), MC[CC] = cC
      } catch {
        return zC
      }
    }
    const tC = {};

    function JC(CC, FC, zC) {
      var IC, wC;
      const cC = null == (IC = tC[CC]) ? void 0 : IC[zC];
      if (cC) return cC.call(FC);
      const gC = iC(CC),
        yC = null == (wC = Object.getOwnPropertyDescriptor(gC, zC)) ? void 0 : wC.get;
      return yC ? ((tC[CC] || (tC[CC] = {}))[zC] = yC, yC.call(FC)) : FC[zC]
    }
    const fC = {};

    function UC(CC, FC, zC) {
      const IC = `${CC}.${String(zC)}`;
      if (fC[IC]) return fC[IC].bind(FC);
      const wC = iC(CC)[zC];
      return "function" !== typeof wC ? FC[zC] : (fC[IC] = wC, wC.bind(FC))
    }
    let SC = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (SC = () => (new Date).getTime());
    const PC = {
      ownerDocument: function(CC) {
        return JC("Node", CC, "ownerDocument")
      },
      childNodes: function(CC) {
        return JC("Node", CC, "childNodes")
      },
      parentNode: function(CC) {
        return JC("Node", CC, "parentNode")
      },
      parentElement: function(CC) {
        return JC("Node", CC, "parentElement")
      },
      textContent: function(CC) {
        return JC("Node", CC, "textContent")
      },
      firstChild: function(CC) {
        return JC("Node", CC, "firstChild")
      },
      lastChild: function(CC) {
        return JC("Node", CC, "lastChild")
      },
      nextSibling: function(CC) {
        return JC("Node", CC, "nextSibling")
      },
      previousSibling: function(CC) {
        return JC("Node", CC, "previousSibling")
      },
      contains: function(CC, FC) {
        return UC("Node", CC, "contains")(FC)
      },
      getRootNode: function(CC) {
        return UC("Node", CC, "getRootNode")()
      },
      host: function(CC) {
        return CC && "host" in CC ? JC("ShadowRoot", CC, "host") : null
      },
      styleSheets: function(CC) {
        return CC.styleSheets
      },
      shadowRoot: function(CC) {
        return CC && "shadowRoot" in CC ? JC("Element", CC, "shadowRoot") : null
      },
      querySelector: function(CC, FC) {
        return JC("Element", CC, "querySelector")(FC)
      },
      querySelectorAll: function(CC, FC) {
        return JC("Element", CC, "querySelectorAll")(FC)
      },
      nowTimestamp: SC,
      mutationObserverCtor: function() {
        return [iC("MutationObserver").constructor, NC.MutationObserver ?? (() => {})]
      },
      patch: function(CC, FC, zC) {
        try {
          if (!(FC in CC)) return () => {};
          const IC = CC[FC],
            wC = zC(IC);
          return "function" === typeof wC && (wC.prototype = wC.prototype || {}, Object.defineProperties(wC, {
            __rrweb_original__: {
              enumerable: !1,
              value: IC
            }
          })), CC[FC] = wC, () => {
            CC[FC] = IC
          }
        } catch {
          return () => {}
        }
      }
    };

    function WC(CC) {
      return CC.nodeType === CC.ELEMENT_NODE
    }

    function VC(CC) {
      const FC = CC && "host" in CC && "mode" in CC && PC.host(CC) || null;
      return Boolean(FC && "shadowRoot" in FC && PC.shadowRoot(FC) === CC)
    }

    function aC(CC) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(CC)
    }

    function HC(CC) {
      const {
        cssText: FC
      } = CC;
      if (FC.split('"').length < 3) return FC;
      const zC = ["@import", `url(${JSON.stringify(CC.href)})`];
      return "" === CC.layerName ? zC.push("layer") : CC.layerName && zC.push(`layer(${CC.layerName})`), CC.supportsText && zC.push(`supports(${CC.supportsText})`), CC.media.length && zC.push(CC.media.mediaText), zC.join(" ") + ";"
    }

    function RC(CC) {
      try {
        const zC = CC.rules || CC.cssRules;
        if (!zC) return null;
        let IC = CC.href;
        !IC && CC.ownerNode && (IC = CC.ownerNode.baseURI);
        const wC = Array.from(zC, (CC => OC(CC, IC))).join("");
        return (FC = wC).includes(" background-clip: text;") && !FC.includes(" -webkit-background-clip: text;") && (FC = FC.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), FC
      } catch (zC) {
        return null
      }
      var FC
    }

    function OC(CC, FC) {
      if (xC(CC)) {
        let FC;
        try {
          FC = RC(CC.styleSheet) || HC(CC)
        } catch (zC) {
          FC = CC.cssText
        }
        return CC.styleSheet.href ? eC(FC, CC.styleSheet.href) : FC
      } {
        let zC = CC.cssText;
        return ZC(CC) && CC.selectorText.includes(":") && (zC = bC(zC)), FC ? eC(zC, FC) : zC
      }
    }

    function bC(CC) {
      return CC.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
    }

    function xC(CC) {
      return "styleSheet" in CC
    }

    function ZC(CC) {
      return "selectorText" in CC
    }
    class EC {
      constructor() {
        GC(this, "idNodeMap", new Map), GC(this, "nodeMetaMap", new WeakMap)
      }
      getId(CC) {
        var FC;
        if (!CC) return -1;
        return (null == (FC = this.getMeta(CC)) ? void 0 : FC.id) ?? -1
      }
      getNode(CC) {
        return this.idNodeMap.get(CC) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(CC) {
        return this.nodeMetaMap.get(CC) || null
      }
      removeNodeFromMap(CC) {
        const FC = this.getId(CC);
        this.idNodeMap.delete(FC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
      }
      has(CC) {
        return this.idNodeMap.has(CC)
      }
      hasNode(CC) {
        return this.nodeMetaMap.has(CC)
      }
      add(CC, FC) {
        const zC = FC.id;
        this.idNodeMap.set(zC, CC), this.nodeMetaMap.set(CC, FC)
      }
      replace(CC, FC) {
        const zC = this.getNode(CC);
        if (zC) {
          const CC = this.nodeMetaMap.get(zC);
          CC && this.nodeMetaMap.set(FC, CC)
        }
        this.idNodeMap.set(CC, FC)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function QC() {
      return new EC
    }

    function DC(CC) {
      let {
        element: FC,
        maskInputOptions: zC,
        tagName: IC,
        type: wC,
        value: cC,
        maskInputFn: gC
      } = CC, yC = cC || "";
      const kC = wC && uC(wC);
      return (zC[IC.toLowerCase()] || kC && zC[kC]) && (yC = gC ? gC(yC, FC) : "*".repeat(yC.length)), yC
    }

    function uC(CC) {
      return CC.toLowerCase()
    }
    const qC = "__rrweb_original__";

    function dC(CC) {
      const FC = CC.getContext("2d");
      if (!FC) return !0;
      for (let zC = 0; zC < CC.width; zC += 50)
        for (let IC = 0; IC < CC.height; IC += 50) {
          const wC = FC.getImageData,
            cC = qC in wC ? wC[qC] : wC;
          if (new Uint32Array(cC.call(FC, zC, IC, Math.min(50, CC.width - zC), Math.min(50, CC.height - IC)).data.buffer).some((CC => 0 !== CC))) return !1
        }
      return !0
    }

    function hC(CC) {
      const FC = CC.type;
      return CC.hasAttribute("data-rr-is-password") ? "password" : FC ? uC(FC) : null
    }

    function TC(CC, FC) {
      let zC;
      try {
        zC = new URL(CC, FC ?? window.location.href)
      } catch (wC) {
        return null
      }
      const IC = zC.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == IC ? void 0 : IC[1]) ?? null
    }

    function BC(CC) {
      let FC = "";
      return FC = CC.indexOf("//") > -1 ? CC.split("/").slice(0, 3).join("/") : CC.split("/")[0], FC = FC.split("?")[0], FC
    }
    const XC = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      mC = /^(?:[a-z+]+:)?\/\//i,
      LC = /^www\..*/i,
      lC = /^(data:)([^,]*),(.*)/i;

    function eC(CC, FC) {
      return (CC || "").replace(XC, ((CC, zC, IC, wC, cC, gC) => {
        const yC = IC || cC || gC,
          kC = zC || wC || "";
        if (!yC) return CC;
        if (mC.test(yC) || LC.test(yC)) return `url(${kC}${yC}${kC})`;
        if (lC.test(yC)) return `url(${kC}${yC}${kC})`;
        if ("/" === yC[0]) return `url(${kC}${BC(FC)+yC}${kC})`;
        const GC = yC.split("#")[0],
          vC = yC.substring(GC.length),
          pC = FC.split("#")[0].split("/"),
          nC = GC.split("/");
        pC.pop();
        for (const FC of nC) "." !== FC && (".." === FC ? pC.pop() : pC.push(FC));
        return `url(${kC}${pC.join("/")}${vC}${kC})`
      }))
    }
    const sC = "(?:/\\*[^*]*\\*/)|[\\s;]",
      jC = new RegExp(`${sC}|\\b(0)px?`, "g"),
      KC = new RegExp(sC, "g");

    function YC(CC) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? CC.replace(KC, "") : CC.replace(jC, "$1")
    }

    function rC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const IC = Array.from(FC.childNodes),
        wC = [];
      let cC = 0;
      if (IC.length > 1 && CC && "string" === typeof CC) {
        let FC = YC(CC, zC);
        const gC = FC.length / CC.length;
        for (let yC = 1; yC < IC.length; yC++)
          if (IC[yC].textContent && "string" === typeof IC[yC].textContent) {
            const kC = YC(IC[yC].textContent, zC),
              GC = 100;
            let vC = 3;
            for (; vC < kC.length && (kC[vC].match(/[a-zA-Z0-9]/) || -1 !== kC.indexOf(kC.substring(0, vC), 1)); vC++);
            for (; vC < kC.length; vC++) {
              let pC = kC.substring(0, vC),
                nC = FC.split(pC),
                MC = -1;
              if (2 === nC.length) MC = nC[0].length;
              else if (nC.length > 2 && "" === nC[0] && "" !== IC[yC - 1].textContent) MC = FC.indexOf(pC, 1);
              else if (1 === nC.length) {
                if (pC = pC.substring(0, pC.length - 1), nC = FC.split(pC), nC.length <= 1) return wC.push(CC), wC;
                vC = GC + 1
              } else vC === kC.length - 1 && (MC = FC.indexOf(pC));
              if (nC.length >= 2 && vC > GC) {
                const CC = IC[yC - 1].textContent;
                if (CC && "string" === typeof CC) {
                  const zC = YC(CC).length;
                  MC = FC.indexOf(pC, zC)
                } - 1 === MC && (MC = nC[0].length)
              }
              if (-1 !== MC) {
                let yC = Math.floor(MC / gC);
                for (; yC > 0 && yC < CC.length;) {
                  if (cC += 1, cC > 50 * IC.length) return wC.push(CC), wC;
                  const kC = YC(CC.substring(0, yC), zC);
                  if (kC.length === MC) {
                    wC.push(CC.substring(0, yC)), CC = CC.substring(yC), FC = FC.substring(MC);
                    break
                  }
                  kC.length < MC ? yC += Math.max(1, Math.floor((MC - kC.length) / gC)) : yC -= Math.max(1, Math.floor((kC.length - MC) * gC))
                }
                break
              }
            }
          }
      }
      return wC.push(CC), wC
    }

    function AC(CC, FC) {
      return rC(CC, FC).join("/* rr_split */")
    }
    let oC = 1;
    const CF = new RegExp("[^a-z0-9-_:]");

    function FF() {
      return oC++
    }

    function zF(CC) {
      if (CC instanceof HTMLFormElement) return "form";
      const FC = uC(CC.tagName);
      return CF.test(FC) ? "div" : FC
    }
    let IF, wF;
    const cF = /^[^ \t\n\r\u000c]+/,
      gF = /^[, \t\n\r\u000c]+/;

    function yF(CC, FC) {
      if ("" === FC.trim()) return FC;
      let zC = 0;

      function IC(CC) {
        let IC;
        const wC = CC.exec(FC.substring(zC));
        return wC ? (IC = wC[0], zC += IC.length, IC) : ""
      }
      const wC = [];
      for (; IC(gF), !(zC >= FC.length);) {
        let cC = IC(cF);
        if ("," === cC.slice(-1)) cC = GF(CC, cC.substring(0, cC.length - 1)), wC.push(cC);
        else {
          let IC = "";
          cC = GF(CC, cC);
          let gC = !1;
          for (;;) {
            const CC = FC.charAt(zC);
            if ("" === CC) {
              wC.push((cC + IC).trim());
              break
            }
            if (gC) ")" === CC && (gC = !1);
            else {
              if ("," === CC) {
                zC += 1, wC.push((cC + IC).trim());
                break
              }
              "(" === CC && (gC = !0)
            }
            IC += CC, zC += 1
          }
        }
      }
      return wC.join(", ")
    }
    const kF = new WeakMap;

    function GF(CC, FC) {
      return FC && "" !== FC.trim() ? vF(CC, FC) : FC
    }

    function vF(CC, FC) {
      let zC = kF.get(CC);
      if (zC || (zC = CC.createElement("a"), kF.set(CC, zC)), FC) {
        if (FC.startsWith("blob:") || FC.startsWith("data:")) return FC
      } else FC = "";
      return zC.setAttribute("href", FC), zC.href
    }

    function pF(CC, FC, zC, IC) {
      return IC ? "src" === zC || "href" === zC && ("use" !== FC || "#" !== IC[0]) || "xlink:href" === zC && "#" !== IC[0] || "background" === zC && ["table", "td", "th"].includes(FC) ? GF(CC, IC) : "srcset" === zC ? yF(CC, IC) : "style" === zC ? eC(IC, vF(CC)) : "object" === FC && "data" === zC ? GF(CC, IC) : IC : IC
    }

    function nF(CC, FC, zC) {
      return ["video", "audio"].includes(CC) && "autoplay" === uC(FC)
    }

    function MF(CC, FC, zC) {
      try {
        if ("string" === typeof FC) {
          if (CC.classList.contains(FC)) return !0
        } else
          for (let zC = CC.classList.length; zC--;) {
            const IC = CC.classList[zC];
            if (FC.test(IC)) return !0
          }
        if (zC) return CC.matches(zC)
      } catch (IC) {}
      return !1
    }

    function NF(CC, FC, zC) {
      if (!CC) return !1;
      if (CC.nodeType !== CC.ELEMENT_NODE) return !!zC && NF(PC.parentNode(CC), FC, zC);
      for (let IC = CC.classList.length; IC--;) {
        const zC = CC.classList[IC];
        if (FC.test(zC)) return !0
      }
      return !!zC && NF(PC.parentNode(CC), FC, zC)
    }

    function iF(CC, FC, zC, IC) {
      let wC;
      if (WC(CC)) {
        if (wC = CC, !PC.childNodes(wC).length) return !1
      } else {
        if (null === PC.parentElement(CC)) return !1;
        wC = PC.parentElement(CC)
      }
      try {
        if ("string" === typeof FC) {
          if (IC) {
            if (wC.closest(`.${FC}`)) return !0
          } else if (wC.classList.contains(FC)) return !0
        } else if (NF(wC, FC, IC)) return !0;
        if (zC)
          if (IC) {
            if (wC.closest(zC)) return !0
          } else if (wC.matches(zC)) return !0
      } catch (cC) {}
      return !1
    }

    function tF(CC, FC, zC) {
      const IC = CC.contentWindow;
      if (!IC) return;
      let wC, cC = !1;
      try {
        wC = IC.document.readyState
      } catch (yC) {
        return
      }
      if ("complete" !== wC) {
        const IC = setTimeout((() => {
          cC || (FC(), cC = !0)
        }), zC);
        return void CC.addEventListener("load", (() => {
          clearTimeout(IC), cC = !0, FC()
        }))
      }
      const gC = "about:blank";
      if (IC.location.href !== gC || CC.src === gC || "" === CC.src) return setTimeout(FC, 0), CC.addEventListener("load", FC);
      CC.addEventListener("load", FC)
    }

    function JF(CC, FC, zC) {
      let IC, wC = !1;
      try {
        IC = CC.sheet
      } catch (gC) {
        return
      }
      if (IC) return;
      const cC = setTimeout((() => {
        wC || (FC(), wC = !0)
      }), zC);
      CC.addEventListener("load", (() => {
        clearTimeout(cC), wC = !0, FC()
      }))
    }

    function fF(CC, FC) {
      const {
        doc: zC,
        mirror: IC,
        blockClass: wC,
        blockSelector: cC,
        needsMask: gC,
        inlineStylesheet: yC,
        maskInputOptions: kC = {},
        maskTextFn: GC,
        maskInputFn: pC,
        dataURLOptions: nC = {},
        inlineImages: MC,
        recordCanvas: NC,
        keepIframeSrcFn: iC,
        newlyAddedElement: tC = !1,
        cssCaptured: JC = !1
      } = FC, fC = UF(zC, IC);
      switch (CC.nodeType) {
        case CC.DOCUMENT_NODE:
          return "CSS1Compat" !== CC.compatMode ? {
            type: vC.Document,
            childNodes: [],
            compatMode: CC.compatMode
          } : {
            type: vC.Document,
            childNodes: []
          };
        case CC.DOCUMENT_TYPE_NODE:
          return {
            type: vC.DocumentType, name: CC.name, publicId: CC.publicId, systemId: CC.systemId, rootId: fC
          };
        case CC.ELEMENT_NODE:
          return PF(CC, {
            doc: zC,
            blockClass: wC,
            blockSelector: cC,
            inlineStylesheet: yC,
            maskInputOptions: kC,
            maskInputFn: pC,
            dataURLOptions: nC,
            inlineImages: MC,
            recordCanvas: NC,
            keepIframeSrcFn: iC,
            newlyAddedElement: tC,
            rootId: fC
          });
        case CC.TEXT_NODE:
          return SF(CC, {
            doc: zC,
            needsMask: gC,
            maskTextFn: GC,
            rootId: fC,
            cssCaptured: JC
          });
        case CC.CDATA_SECTION_NODE:
          return {
            type: vC.CDATA, textContent: "", rootId: fC
          };
        case CC.COMMENT_NODE:
          return {
            type: vC.Comment, textContent: PC.textContent(CC) || "", rootId: fC
          };
        default:
          return !1
      }
    }

    function UF(CC, FC) {
      if (!FC.hasNode(CC)) return;
      const zC = FC.getId(CC);
      return 1 === zC ? void 0 : zC
    }

    function SF(CC, FC) {
      const {
        needsMask: zC,
        maskTextFn: IC,
        rootId: wC,
        cssCaptured: cC
      } = FC, gC = PC.parentNode(CC), yC = gC && gC.tagName;
      let kC = "";
      const GC = "STYLE" === yC || void 0,
        pC = "SCRIPT" === yC || void 0;
      return pC ? kC = "SCRIPT_PLACEHOLDER" : cC || (kC = PC.textContent(CC), GC && kC && (kC = eC(kC, vF(FC.doc)))), !GC && !pC && kC && zC && (kC = IC ? IC(kC, PC.parentElement(CC)) : kC.replace(/[\S]/g, "*")), {
        type: vC.Text,
        textContent: kC || "",
        rootId: wC
      }
    }

    function PF(CC, FC) {
      const {
        doc: zC,
        blockClass: IC,
        blockSelector: wC,
        inlineStylesheet: cC,
        maskInputOptions: gC = {},
        maskInputFn: yC,
        dataURLOptions: kC = {},
        inlineImages: GC,
        recordCanvas: pC,
        keepIframeSrcFn: nC,
        newlyAddedElement: MC = !1,
        rootId: NC
      } = FC, iC = MF(CC, IC, wC), tC = zF(CC);
      let JC = {};
      const fC = CC.attributes.length;
      for (let vC = 0; vC < fC; vC++) {
        const FC = CC.attributes[vC];
        nF(tC, FC.name, FC.value) || (JC[FC.name] = pF(zC, tC, uC(FC.name), FC.value))
      }
      if ("link" === tC && cC) {
        const FC = Array.from(zC.styleSheets).find((FC => FC.href === CC.href));
        let IC = null;
        FC && (IC = RC(FC)), IC && (delete JC.rel, delete JC.href, JC._cssText = IC)
      }
      if ("style" === tC && CC.sheet) {
        let FC = RC(CC.sheet);
        FC && (CC.childNodes.length > 1 && (FC = AC(FC, CC)), JC._cssText = FC)
      }
      if (["input", "textarea", "select"].includes(tC)) {
        const FC = CC.value,
          zC = CC.checked;
        "radio" !== JC.type && "checkbox" !== JC.type && "submit" !== JC.type && "button" !== JC.type && FC ? JC.value = DC({
          element: CC,
          type: hC(CC),
          tagName: tC,
          value: FC,
          maskInputOptions: gC,
          maskInputFn: yC
        }) : zC && (JC.checked = zC)
      }
      if ("option" === tC && (CC.selected && !gC.select ? JC.selected = !0 : delete JC.selected), "dialog" === tC && CC.open && (JC.rr_open_mode = CC.matches("dialog:modal") ? "modal" : "non-modal"), "canvas" === tC && pC)
        if ("2d" === CC.__context) dC(CC) || (JC.rr_dataURL = CC.toDataURL(kC.type, kC.quality));
        else if (!("__context" in CC)) {
        const FC = CC.toDataURL(kC.type, kC.quality),
          IC = zC.createElement("canvas");
        IC.width = CC.width, IC.height = CC.height;
        FC !== IC.toDataURL(kC.type, kC.quality) && (JC.rr_dataURL = FC)
      }
      if ("img" === tC && GC) {
        IF || (IF = zC.createElement("canvas"), wF = IF.getContext("2d"));
        const FC = CC,
          IC = FC.currentSrc || FC.getAttribute("src") || "<unknown-src>",
          wC = FC.crossOrigin,
          cC = () => {
            FC.removeEventListener("load", cC);
            try {
              IF.width = FC.naturalWidth, IF.height = FC.naturalHeight, wF.drawImage(FC, 0, 0), JC.rr_dataURL = IF.toDataURL(kC.type, kC.quality)
            } catch (CC) {
              if ("anonymous" !== FC.crossOrigin) return FC.crossOrigin = "anonymous", void(FC.complete && 0 !== FC.naturalWidth ? cC() : FC.addEventListener("load", cC));
              console.warn(`Cannot inline img src=${IC}! Error: ${CC}`)
            }
            "anonymous" === FC.crossOrigin && (wC ? JC.crossOrigin = wC : FC.removeAttribute("crossorigin"))
          };
        FC.complete && 0 !== FC.naturalWidth ? cC() : FC.addEventListener("load", cC)
      }
      if (["audio", "video"].includes(tC)) {
        const FC = JC;
        FC.rr_mediaState = CC.paused ? "paused" : "played", FC.rr_mediaCurrentTime = CC.currentTime, FC.rr_mediaPlaybackRate = CC.playbackRate, FC.rr_mediaMuted = CC.muted, FC.rr_mediaLoop = CC.loop, FC.rr_mediaVolume = CC.volume
      }
      if (MC || (CC.scrollLeft && (JC.rr_scrollLeft = CC.scrollLeft), CC.scrollTop && (JC.rr_scrollTop = CC.scrollTop)), iC) {
        const {
          width: FC,
          height: zC
        } = CC.getBoundingClientRect();
        JC = {
          class: JC.class,
          rr_width: `${FC}px`,
          rr_height: `${zC}px`
        }
      }
      let UC;
      "iframe" !== tC || nC(JC.src) || (CC.contentDocument || (JC.rr_src = JC.src), delete JC.src);
      try {
        customElements.get(tC) && (UC = !0)
      } catch (PC) {}
      return {
        type: vC.Element,
        tagName: tC,
        attributes: JC,
        childNodes: [],
        isSVG: (SC = CC, Boolean("svg" === SC.tagName || SC.ownerSVGElement) || void 0),
        needBlock: iC,
        rootId: NC,
        isCustom: UC
      };
      var SC
    }

    function WF(CC) {
      return void 0 === CC || null === CC ? "" : CC.toLowerCase()
    }

    function VF(CC) {
      return !0 === CC || "all" === CC ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === CC,
        headMetaDescKeywords: "all" === CC,
        headTitleMutations: "all" === CC
      } : CC || {}
    }

    function aF(CC, FC) {
      if (FC.comment && CC.type === vC.Comment) return !0;
      if (CC.type === vC.Element) {
        if (FC.script && ("script" === CC.tagName || "link" === CC.tagName && ("preload" === CC.attributes.rel && "script" === CC.attributes.as || "modulepreload" === CC.attributes.rel) || "link" === CC.tagName && "prefetch" === CC.attributes.rel && "string" === typeof CC.attributes.href && "js" === TC(CC.attributes.href))) return !0;
        if (FC.headFavicon && ("link" === CC.tagName && "shortcut icon" === CC.attributes.rel || "meta" === CC.tagName && (WF(CC.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === WF(CC.attributes.name) || "icon" === WF(CC.attributes.rel) || "apple-touch-icon" === WF(CC.attributes.rel) || "shortcut icon" === WF(CC.attributes.rel)))) return !0;
        if ("meta" === CC.tagName) {
          if (FC.headMetaDescKeywords && WF(CC.attributes.name).match(/^description|keywords$/)) return !0;
          if (FC.headMetaSocial && (WF(CC.attributes.property).match(/^(og|twitter|fb):/) || WF(CC.attributes.name).match(/^(og|twitter):/) || "pinterest" === WF(CC.attributes.name))) return !0;
          if (FC.headMetaRobots && ("robots" === WF(CC.attributes.name) || "googlebot" === WF(CC.attributes.name) || "bingbot" === WF(CC.attributes.name))) return !0;
          if (FC.headMetaHttpEquiv && void 0 !== CC.attributes["http-equiv"]) return !0;
          if (FC.headMetaAuthorship && ("author" === WF(CC.attributes.name) || "generator" === WF(CC.attributes.name) || "framework" === WF(CC.attributes.name) || "publisher" === WF(CC.attributes.name) || "progid" === WF(CC.attributes.name) || WF(CC.attributes.property).match(/^article:/) || WF(CC.attributes.property).match(/^product:/))) return !0;
          if (FC.headMetaVerification && ("google-site-verification" === WF(CC.attributes.name) || "yandex-verification" === WF(CC.attributes.name) || "csrf-token" === WF(CC.attributes.name) || "p:domain_verify" === WF(CC.attributes.name) || "verify-v1" === WF(CC.attributes.name) || "verification" === WF(CC.attributes.name) || "shopify-checkout-api-token" === WF(CC.attributes.name))) return !0
        }
      }
      return !1
    }

    function HF(CC, FC) {
      const {
        doc: zC,
        mirror: IC,
        blockClass: wC,
        blockSelector: cC,
        maskTextClass: gC,
        maskTextSelector: yC,
        skipChild: kC = !1,
        inlineStylesheet: GC = !0,
        maskInputOptions: pC = {},
        maskTextFn: nC,
        maskInputFn: MC,
        slimDOMOptions: NC,
        dataURLOptions: iC = {},
        inlineImages: tC = !1,
        recordCanvas: JC = !1,
        onSerialize: fC,
        onIframeLoad: UC,
        iframeLoadTimeout: SC = 5e3,
        onStylesheetLoad: HC,
        stylesheetLoadTimeout: RC = 5e3,
        keepIframeSrcFn: OC = () => !1,
        newlyAddedElement: bC = !1,
        cssCaptured: xC = !1
      } = FC;
      let {
        needsMask: ZC
      } = FC, {
        preserveWhiteSpace: EC = !0
      } = FC;
      if (!ZC) {
        ZC = iF(CC, gC, yC, void 0 === ZC)
      }
      const QC = fF(CC, {
        doc: zC,
        mirror: IC,
        blockClass: wC,
        blockSelector: cC,
        needsMask: ZC,
        inlineStylesheet: GC,
        maskInputOptions: pC,
        maskTextFn: nC,
        maskInputFn: MC,
        dataURLOptions: iC,
        inlineImages: tC,
        recordCanvas: JC,
        keepIframeSrcFn: OC,
        newlyAddedElement: bC,
        cssCaptured: xC
      });
      if (!QC) return console.warn(CC, "not serialized"), null;
      let DC;
      DC = IC.hasNode(CC) ? IC.getId(CC) : aF(QC, NC) || !EC && QC.type === vC.Text && !QC.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : FF();
      const uC = Object.assign(QC, {
        id: DC
      });
      if (IC.add(CC, uC), -2 === DC) return null;
      fC && fC(CC);
      let qC = !kC;
      if (uC.type === vC.Element) {
        qC = qC && !uC.needBlock, delete uC.needBlock;
        const FC = PC.shadowRoot(CC);
        FC && aC(FC) && (uC.isShadowHost = !0)
      }
      if ((uC.type === vC.Document || uC.type === vC.Element) && qC) {
        NC.headWhitespace && uC.type === vC.Element && "head" === uC.tagName && (EC = !1);
        const FC = {
          doc: zC,
          mirror: IC,
          blockClass: wC,
          blockSelector: cC,
          needsMask: ZC,
          maskTextClass: gC,
          maskTextSelector: yC,
          skipChild: kC,
          inlineStylesheet: GC,
          maskInputOptions: pC,
          maskTextFn: nC,
          maskInputFn: MC,
          slimDOMOptions: NC,
          dataURLOptions: iC,
          inlineImages: tC,
          recordCanvas: JC,
          preserveWhiteSpace: EC,
          onSerialize: fC,
          onIframeLoad: UC,
          iframeLoadTimeout: SC,
          onStylesheetLoad: HC,
          stylesheetLoadTimeout: RC,
          keepIframeSrcFn: OC,
          cssCaptured: !1
        };
        if (uC.type === vC.Element && "textarea" === uC.tagName && void 0 !== uC.attributes.value);
        else {
          uC.type === vC.Element && void 0 !== uC.attributes._cssText && "string" === typeof uC.attributes._cssText && (FC.cssCaptured = !0);
          for (const zC of Array.from(PC.childNodes(CC))) {
            const CC = HF(zC, FC);
            CC && uC.childNodes.push(CC)
          }
        }
        let VC = null;
        if (WC(CC) && (VC = PC.shadowRoot(CC)))
          for (const CC of Array.from(PC.childNodes(VC))) {
            const zC = HF(CC, FC);
            zC && (aC(VC) && (zC.isShadow = !0), uC.childNodes.push(zC))
          }
      }
      const dC = PC.parentNode(CC);
      return dC && VC(dC) && aC(dC) && (uC.isShadow = !0), uC.type === vC.Element && "iframe" === uC.tagName && tF(CC, (() => {
        const FC = CC.contentDocument;
        if (FC && UC) {
          const zC = HF(FC, {
            doc: FC,
            mirror: IC,
            blockClass: wC,
            blockSelector: cC,
            needsMask: ZC,
            maskTextClass: gC,
            maskTextSelector: yC,
            skipChild: !1,
            inlineStylesheet: GC,
            maskInputOptions: pC,
            maskTextFn: nC,
            maskInputFn: MC,
            slimDOMOptions: NC,
            dataURLOptions: iC,
            inlineImages: tC,
            recordCanvas: JC,
            preserveWhiteSpace: EC,
            onSerialize: fC,
            onIframeLoad: UC,
            iframeLoadTimeout: SC,
            onStylesheetLoad: HC,
            stylesheetLoadTimeout: RC,
            keepIframeSrcFn: OC
          });
          zC && UC(CC, zC)
        }
      }), SC), uC.type === vC.Element && "link" === uC.tagName && "string" === typeof uC.attributes.rel && ("stylesheet" === uC.attributes.rel || "preload" === uC.attributes.rel && "string" === typeof uC.attributes.href && "css" === TC(uC.attributes.href)) && JF(CC, (() => {
        if (HC) {
          const FC = HF(CC, {
            doc: zC,
            mirror: IC,
            blockClass: wC,
            blockSelector: cC,
            needsMask: ZC,
            maskTextClass: gC,
            maskTextSelector: yC,
            skipChild: !1,
            inlineStylesheet: GC,
            maskInputOptions: pC,
            maskTextFn: nC,
            maskInputFn: MC,
            slimDOMOptions: NC,
            dataURLOptions: iC,
            inlineImages: tC,
            recordCanvas: JC,
            preserveWhiteSpace: EC,
            onSerialize: fC,
            onIframeLoad: UC,
            iframeLoadTimeout: SC,
            onStylesheetLoad: HC,
            stylesheetLoadTimeout: RC,
            keepIframeSrcFn: OC
          });
          FC && HC(CC, FC)
        }
      }), RC), uC
    }

    function RF(CC, FC) {
      const {
        mirror: zC = new EC,
        blockClass: IC = "rr-block",
        blockSelector: wC = null,
        maskTextClass: cC = "rr-mask",
        maskTextSelector: gC = null,
        inlineStylesheet: yC = !0,
        inlineImages: kC = !1,
        recordCanvas: GC = !1,
        maskAllInputs: vC = !1,
        maskTextFn: pC,
        maskInputFn: nC,
        slimDOM: MC = !1,
        dataURLOptions: NC,
        preserveWhiteSpace: iC,
        onSerialize: tC,
        onIframeLoad: JC,
        iframeLoadTimeout: fC,
        onStylesheetLoad: UC,
        stylesheetLoadTimeout: SC,
        keepIframeSrcFn: PC = () => !1
      } = FC;
      return HF(CC, {
        doc: CC,
        mirror: zC,
        blockClass: IC,
        blockSelector: wC,
        maskTextClass: cC,
        maskTextSelector: gC,
        skipChild: !1,
        inlineStylesheet: yC,
        maskInputOptions: !0 === vC ? {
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
        } : !1 === vC ? {
          password: !0
        } : vC,
        maskTextFn: pC,
        maskInputFn: nC,
        slimDOMOptions: VF(MC),
        dataURLOptions: NC,
        inlineImages: kC,
        recordCanvas: GC,
        preserveWhiteSpace: iC,
        onSerialize: tC,
        onIframeLoad: JC,
        iframeLoadTimeout: fC,
        onStylesheetLoad: UC,
        stylesheetLoadTimeout: SC,
        keepIframeSrcFn: PC,
        newlyAddedElement: !1
      })
    }
    const OF = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      bF = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(CC) {
            CC.params.match(OF) && (CC.params = CC.params.replace(OF, "$1-$2"))
          }
        })
      },
      xF = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const CC = [];
          return {
            Rule: function(FC) {
              -1 === CC.indexOf(FC) && (CC.push(FC), FC.selectors.forEach((function(CC) {
                CC.includes(":hover") && (FC.selector += ",\n" + CC.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function ZF(CC) {
      return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
    }

    function EF(CC) {
      if (CC.__esModule) return CC;
      var FC = CC.default;
      if ("function" == typeof FC) {
        var zC = function CC() {
          return this instanceof CC ? Reflect.construct(FC, arguments, this.constructor) : FC.apply(this, arguments)
        };
        zC.prototype = FC.prototype
      } else zC = {};
      return Object.defineProperty(zC, "__esModule", {
        value: !0
      }), Object.keys(CC).forEach((function(FC) {
        var IC = Object.getOwnPropertyDescriptor(CC, FC);
        Object.defineProperty(zC, FC, IC.get ? IC : {
          enumerable: !0,
          get: function() {
            return CC[FC]
          }
        })
      })), zC
    }
    var QF, DF = {
      exports: {}
    };

    function uF() {
      if (QF) return DF.exports;
      QF = 1;
      var CC = String,
        FC = function() {
          return {
            isColorSupported: !1,
            reset: CC,
            bold: CC,
            dim: CC,
            italic: CC,
            underline: CC,
            inverse: CC,
            hidden: CC,
            strikethrough: CC,
            black: CC,
            red: CC,
            green: CC,
            yellow: CC,
            blue: CC,
            magenta: CC,
            cyan: CC,
            white: CC,
            gray: CC,
            bgBlack: CC,
            bgRed: CC,
            bgGreen: CC,
            bgYellow: CC,
            bgBlue: CC,
            bgMagenta: CC,
            bgCyan: CC,
            bgWhite: CC
          }
        };
      return DF.exports = FC(), DF.exports.createColors = FC, DF.exports
    }
    const qF = EF(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var dF, hF;

    function TF() {
      if (hF) return dF;
      hF = 1;
      let CC = uF(),
        FC = qF;
      class zC extends Error {
        constructor(CC, FC, IC, wC, cC, gC) {
          super(CC), this.name = "CssSyntaxError", this.reason = CC, cC && (this.file = cC), wC && (this.source = wC), gC && (this.plugin = gC), "undefined" !== typeof FC && "undefined" !== typeof IC && ("number" === typeof FC ? (this.line = FC, this.column = IC) : (this.line = FC.line, this.column = FC.column, this.endLine = IC.line, this.endColumn = IC.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, zC)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(zC) {
          if (!this.source) return "";
          let IC = this.source;
          null == zC && (zC = CC.isColorSupported), FC && zC && (IC = FC(IC));
          let wC, cC, gC = IC.split(/\r?\n/),
            yC = Math.max(this.line - 3, 0),
            kC = Math.min(this.line + 2, gC.length),
            GC = String(kC).length;
          if (zC) {
            let {
              bold: FC,
              gray: zC,
              red: IC
            } = CC.createColors(!0);
            wC = CC => FC(IC(CC)), cC = CC => zC(CC)
          } else wC = cC = CC => CC;
          return gC.slice(yC, kC).map(((CC, FC) => {
            let zC = yC + 1 + FC,
              IC = " " + (" " + zC).slice(-GC) + " | ";
            if (zC === this.line) {
              let FC = cC(IC.replace(/\d/g, " ")) + CC.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return wC(">") + cC(IC) + CC + "\n " + FC + wC("^")
            }
            return " " + cC(IC) + CC
          })).join("\n")
        }
        toString() {
          let CC = this.showSourceCode();
          return CC && (CC = "\n\n" + CC + "\n"), this.name + ": " + this.message + CC
        }
      }
      return dF = zC, zC.default = zC, dF
    }
    var BF, XF, mF, LF, lF, eF, sF, jF, KF, YF, rF, AF, oF, Cz, Fz, zz, Iz, wz, cz, gz, yz, kz, Gz, vz, pz, nz, Mz, Nz, iz, tz, Jz, fz, Uz, Sz, Pz, Wz, Vz, az, Hz, Rz, Oz, bz, xz, Zz, Ez, Qz, Dz, uz, qz, dz, hz, Tz, Bz, Xz = {};

    function mz() {
      return BF || (BF = 1, Xz.isClean = Symbol("isClean"), Xz.my = Symbol("my")), Xz
    }

    function Lz() {
      if (mF) return XF;
      mF = 1;
      const CC = {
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
      class FC {
        constructor(CC) {
          this.builder = CC
        }
        atrule(CC, FC) {
          let zC = "@" + CC.name,
            IC = CC.params ? this.rawValue(CC, "params") : "";
          if ("undefined" !== typeof CC.raws.afterName ? zC += CC.raws.afterName : IC && (zC += " "), CC.nodes) this.block(CC, zC + IC);
          else {
            let wC = (CC.raws.between || "") + (FC ? ";" : "");
            this.builder(zC + IC + wC, CC)
          }
        }
        beforeAfter(CC, FC) {
          let zC;
          zC = "decl" === CC.type ? this.raw(CC, null, "beforeDecl") : "comment" === CC.type ? this.raw(CC, null, "beforeComment") : "before" === FC ? this.raw(CC, null, "beforeRule") : this.raw(CC, null, "beforeClose");
          let IC = CC.parent,
            wC = 0;
          for (; IC && "root" !== IC.type;) wC += 1, IC = IC.parent;
          if (zC.includes("\n")) {
            let FC = this.raw(CC, null, "indent");
            if (FC.length)
              for (let CC = 0; CC < wC; CC++) zC += FC
          }
          return zC
        }
        block(CC, FC) {
          let zC, IC = this.raw(CC, "between", "beforeOpen");
          this.builder(FC + IC + "{", CC, "start"), CC.nodes && CC.nodes.length ? (this.body(CC), zC = this.raw(CC, "after")) : zC = this.raw(CC, "after", "emptyBody"), zC && this.builder(zC), this.builder("}", CC, "end")
        }
        body(CC) {
          let FC = CC.nodes.length - 1;
          for (; FC > 0 && "comment" === CC.nodes[FC].type;) FC -= 1;
          let zC = this.raw(CC, "semicolon");
          for (let IC = 0; IC < CC.nodes.length; IC++) {
            let wC = CC.nodes[IC],
              cC = this.raw(wC, "before");
            cC && this.builder(cC), this.stringify(wC, FC !== IC || zC)
          }
        }
        comment(CC) {
          let FC = this.raw(CC, "left", "commentLeft"),
            zC = this.raw(CC, "right", "commentRight");
          this.builder("/*" + FC + CC.text + zC + "*/", CC)
        }
        decl(CC, FC) {
          let zC = this.raw(CC, "between", "colon"),
            IC = CC.prop + zC + this.rawValue(CC, "value");
          CC.important && (IC += CC.raws.important || " !important"), FC && (IC += ";"), this.builder(IC, CC)
        }
        document(CC) {
          this.body(CC)
        }
        raw(FC, zC, IC) {
          let wC;
          if (IC || (IC = zC), zC && (wC = FC.raws[zC], "undefined" !== typeof wC)) return wC;
          let cC = FC.parent;
          if ("before" === IC) {
            if (!cC || "root" === cC.type && cC.first === FC) return "";
            if (cC && "document" === cC.type) return ""
          }
          if (!cC) return CC[IC];
          let gC = FC.root();
          if (gC.rawCache || (gC.rawCache = {}), "undefined" !== typeof gC.rawCache[IC]) return gC.rawCache[IC];
          if ("before" === IC || "after" === IC) return this.beforeAfter(FC, IC);
          {
            let CC = "raw" + ((yC = IC)[0].toUpperCase() + yC.slice(1));
            this[CC] ? wC = this[CC](gC, FC) : gC.walk((CC => {
              if (wC = CC.raws[zC], "undefined" !== typeof wC) return !1
            }))
          }
          var yC;
          return "undefined" === typeof wC && (wC = CC[IC]), gC.rawCache[IC] = wC, wC
        }
        rawBeforeClose(CC) {
          let FC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length > 0 && "undefined" !== typeof CC.raws.after) return FC = CC.raws.after, FC.includes("\n") && (FC = FC.replace(/[^\n]+$/, "")), !1
          })), FC && (FC = FC.replace(/\S/g, "")), FC
        }
        rawBeforeComment(CC, FC) {
          let zC;
          return CC.walkComments((CC => {
            if ("undefined" !== typeof CC.raws.before) return zC = CC.raws.before, zC.includes("\n") && (zC = zC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof zC ? zC = this.raw(FC, null, "beforeDecl") : zC && (zC = zC.replace(/\S/g, "")), zC
        }
        rawBeforeDecl(CC, FC) {
          let zC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.before) return zC = CC.raws.before, zC.includes("\n") && (zC = zC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof zC ? zC = this.raw(FC, null, "beforeRule") : zC && (zC = zC.replace(/\S/g, "")), zC
        }
        rawBeforeOpen(CC) {
          let FC;
          return CC.walk((CC => {
            if ("decl" !== CC.type && (FC = CC.raws.between, "undefined" !== typeof FC)) return !1
          })), FC
        }
        rawBeforeRule(CC) {
          let FC;
          return CC.walk((zC => {
            if (zC.nodes && (zC.parent !== CC || CC.first !== zC) && "undefined" !== typeof zC.raws.before) return FC = zC.raws.before, FC.includes("\n") && (FC = FC.replace(/[^\n]+$/, "")), !1
          })), FC && (FC = FC.replace(/\S/g, "")), FC
        }
        rawColon(CC) {
          let FC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.between) return FC = CC.raws.between.replace(/[^\s:]/g, ""), !1
          })), FC
        }
        rawEmptyBody(CC) {
          let FC;
          return CC.walk((CC => {
            if (CC.nodes && 0 === CC.nodes.length && (FC = CC.raws.after, "undefined" !== typeof FC)) return !1
          })), FC
        }
        rawIndent(CC) {
          if (CC.raws.indent) return CC.raws.indent;
          let FC;
          return CC.walk((zC => {
            let IC = zC.parent;
            if (IC && IC !== CC && IC.parent && IC.parent === CC && "undefined" !== typeof zC.raws.before) {
              let CC = zC.raws.before.split("\n");
              return FC = CC[CC.length - 1], FC = FC.replace(/\S/g, ""), !1
            }
          })), FC
        }
        rawSemicolon(CC) {
          let FC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length && "decl" === CC.last.type && (FC = CC.raws.semicolon, "undefined" !== typeof FC)) return !1
          })), FC
        }
        rawValue(CC, FC) {
          let zC = CC[FC],
            IC = CC.raws[FC];
          return IC && IC.value === zC ? IC.raw : zC
        }
        root(CC) {
          this.body(CC), CC.raws.after && this.builder(CC.raws.after)
        }
        rule(CC) {
          this.block(CC, this.rawValue(CC, "selector")), CC.raws.ownSemicolon && this.builder(CC.raws.ownSemicolon, CC, "end")
        }
        stringify(CC, FC) {
          if (!this[CC.type]) throw new Error("Unknown AST node type " + CC.type + ". Maybe you need to change PostCSS stringifier.");
          this[CC.type](CC, FC)
        }
      }
      return XF = FC, FC.default = FC, XF
    }

    function lz() {
      if (lF) return LF;
      lF = 1;
      let CC = Lz();

      function FC(FC, zC) {
        new CC(zC).stringify(FC)
      }
      return LF = FC, FC.default = FC, LF
    }

    function ez() {
      if (sF) return eF;
      sF = 1;
      let {
        isClean: CC,
        my: FC
      } = mz(), zC = TF(), IC = Lz(), wC = lz();

      function cC(CC, FC) {
        let zC = new CC.constructor;
        for (let IC in CC) {
          if (!Object.prototype.hasOwnProperty.call(CC, IC)) continue;
          if ("proxyCache" === IC) continue;
          let wC = CC[IC],
            gC = typeof wC;
          "parent" === IC && "object" === gC ? FC && (zC[IC] = FC) : "source" === IC ? zC[IC] = wC : Array.isArray(wC) ? zC[IC] = wC.map((CC => cC(CC, zC))) : ("object" === gC && null !== wC && (wC = cC(wC)), zC[IC] = wC)
        }
        return zC
      }
      class gC {
        constructor() {
          let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[CC] = !1, this[FC] = !0;
          for (let CC in zC)
            if ("nodes" === CC) {
              this.nodes = [];
              for (let FC of zC[CC]) "function" === typeof FC.clone ? this.append(FC.clone()) : this.append(FC)
            } else this[CC] = zC[CC]
        }
        addToError(CC) {
          if (CC.postcssNode = this, CC.stack && this.source && /\n\s{4}at /.test(CC.stack)) {
            let FC = this.source;
            CC.stack = CC.stack.replace(/\n\s{4}at /, `$&${FC.input.from}:${FC.start.line}:${FC.start.column}$&`)
          }
          return CC
        }
        after(CC) {
          return this.parent.insertAfter(this, CC), this
        }
        assign() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let FC in CC) this[FC] = CC[FC];
          return this
        }
        before(CC) {
          return this.parent.insertBefore(this, CC), this
        }
        cleanRaws(CC) {
          delete this.raws.before, delete this.raws.after, CC || delete this.raws.between
        }
        clone() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FC = cC(this);
          for (let zC in CC) FC[zC] = CC[zC];
          return FC
        }
        cloneAfter() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FC = this.clone(CC);
          return this.parent.insertAfter(this, FC), FC
        }
        cloneBefore() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FC = this.clone(CC);
          return this.parent.insertBefore(this, FC), FC
        }
        error(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: zC,
              start: IC
            } = this.rangeBy(FC);
            return this.source.input.error(CC, {
              column: IC.column,
              line: IC.line
            }, {
              column: zC.column,
              line: zC.line
            }, FC)
          }
          return new zC(CC)
        }
        getProxyProcessor() {
          return {
            get: (CC, FC) => "proxyOf" === FC ? CC : "root" === FC ? () => CC.root().toProxy() : CC[FC],
            set: (CC, FC, zC) => (CC[FC] === zC || (CC[FC] = zC, "prop" !== FC && "value" !== FC && "name" !== FC && "params" !== FC && "important" !== FC && "text" !== FC || CC.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[CC]) {
            this[CC] = !1;
            let FC = this;
            for (; FC = FC.parent;) FC[CC] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC + 1]
        }
        positionBy(CC, FC) {
          let zC = this.source.start;
          if (CC.index) zC = this.positionInside(CC.index, FC);
          else if (CC.word) {
            let IC = (FC = this.toString()).indexOf(CC.word); - 1 !== IC && (zC = this.positionInside(IC, FC))
          }
          return zC
        }
        positionInside(CC, FC) {
          let zC = FC || this.toString(),
            IC = this.source.start.column,
            wC = this.source.start.line;
          for (let cC = 0; cC < CC; cC++) "\n" === zC[cC] ? (IC = 1, wC += 1) : IC += 1;
          return {
            column: IC,
            line: wC
          }
        }
        prev() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC - 1]
        }
        rangeBy(CC) {
          let FC = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            zC = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: FC.column + 1,
              line: FC.line
            };
          if (CC.word) {
            let IC = this.toString(),
              wC = IC.indexOf(CC.word); - 1 !== wC && (FC = this.positionInside(wC, IC), zC = this.positionInside(wC + CC.word.length, IC))
          } else CC.start ? FC = {
            column: CC.start.column,
            line: CC.start.line
          } : CC.index && (FC = this.positionInside(CC.index)), CC.end ? zC = {
            column: CC.end.column,
            line: CC.end.line
          } : "number" === typeof CC.endIndex ? zC = this.positionInside(CC.endIndex) : CC.index && (zC = this.positionInside(CC.index + 1));
          return (zC.line < FC.line || zC.line === FC.line && zC.column <= FC.column) && (zC = {
            column: FC.column + 1,
            line: FC.line
          }), {
            end: zC,
            start: FC
          }
        }
        raw(CC, FC) {
          return (new IC).raw(this, CC, FC)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let IC = this,
              wC = !1;
            for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
            for (let CC of FC) CC === this ? wC = !0 : wC ? (this.parent.insertAfter(IC, CC), IC = CC) : this.parent.insertBefore(IC, CC);
            wC || this.remove()
          }
          return this
        }
        root() {
          let CC = this;
          for (; CC.parent && "document" !== CC.parent.type;) CC = CC.parent;
          return CC
        }
        toJSON(CC, FC) {
          let zC = {},
            IC = null == FC;
          FC = FC || new Map;
          let wC = 0;
          for (let cC in this) {
            if (!Object.prototype.hasOwnProperty.call(this, cC)) continue;
            if ("parent" === cC || "proxyCache" === cC) continue;
            let CC = this[cC];
            if (Array.isArray(CC)) zC[cC] = CC.map((CC => "object" === typeof CC && CC.toJSON ? CC.toJSON(null, FC) : CC));
            else if ("object" === typeof CC && CC.toJSON) zC[cC] = CC.toJSON(null, FC);
            else if ("source" === cC) {
              let IC = FC.get(CC.input);
              null == IC && (IC = wC, FC.set(CC.input, wC), wC++), zC[cC] = {
                end: CC.end,
                inputId: IC,
                start: CC.start
              }
            } else zC[cC] = CC
          }
          return IC && (zC.inputs = [...FC.keys()].map((CC => CC.toJSON()))), zC
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC;
          CC.stringify && (CC = CC.stringify);
          let FC = "";
          return CC(this, (CC => {
            FC += CC
          })), FC
        }
        warn(CC, FC, zC) {
          let IC = {
            node: this
          };
          for (let wC in zC) IC[wC] = zC[wC];
          return CC.warn(FC, IC)
        }
        get proxyOf() {
          return this
        }
      }
      return eF = gC, gC.default = gC, eF
    }

    function sz() {
      if (KF) return jF;
      KF = 1;
      let CC = ez();
      class FC extends CC {
        constructor(CC) {
          CC && "undefined" !== typeof CC.value && "string" !== typeof CC.value && (CC = {
            ...CC,
            value: String(CC.value)
          }), super(CC), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return jF = FC, FC.default = FC, jF
    }

    function jz() {
      if (rF) return YF;
      rF = 1;
      return YF = {
        nanoid: function() {
          let CC = "",
            FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; FC--;) CC += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return CC
        },
        customAlphabet: function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let zC = "",
              IC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FC;
            for (; IC--;) zC += CC[Math.random() * CC.length | 0];
            return zC
          }
        }
      }, YF
    }

    function Kz() {
      if (oF) return AF;
      oF = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: FC
      } = qF, {
        existsSync: zC,
        readFileSync: IC
      } = qF, {
        dirname: wC,
        join: cC
      } = qF;
      class gC {
        constructor(CC, FC) {
          if (!1 === FC.map) return;
          this.loadAnnotation(CC), this.inline = this.startWith(this.annotation, "data:");
          let zC = FC.map ? FC.map.prev : void 0,
            IC = this.loadMap(FC.from, zC);
          !this.mapFile && FC.from && (this.mapFile = FC.from), this.mapFile && (this.root = wC(this.mapFile)), IC && (this.text = IC)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new CC(this.text)), this.consumerCache
        }
        decodeInline(CC) {
          if (/^data:application\/json;charset=utf-?8,/.test(CC) || /^data:application\/json,/.test(CC)) return decodeURIComponent(CC.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(CC) || /^data:application\/json;base64,/.test(CC)) return FC = CC.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(FC, "base64").toString() : window.atob(FC);
          var FC;
          let zC = CC.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + zC)
        }
        getAnnotationURL(CC) {
          return CC.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(CC) {
          return "object" === typeof CC && ("string" === typeof CC.mappings || "string" === typeof CC._mappings || Array.isArray(CC.sections))
        }
        loadAnnotation(CC) {
          let FC = CC.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!FC) return;
          let zC = CC.lastIndexOf(FC.pop()),
            IC = CC.indexOf("*/", zC);
          zC > -1 && IC > -1 && (this.annotation = this.getAnnotationURL(CC.substring(zC, IC)))
        }
        loadFile(CC) {
          if (this.root = wC(CC), zC(CC)) return this.mapFile = CC, IC(CC, "utf-8").toString().trim()
        }
        loadMap(zC, IC) {
          if (!1 === IC) return !1;
          if (IC) {
            if ("string" === typeof IC) return IC;
            if ("function" !== typeof IC) {
              if (IC instanceof CC) return FC.fromSourceMap(IC).toString();
              if (IC instanceof FC) return IC.toString();
              if (this.isMap(IC)) return JSON.stringify(IC);
              throw new Error("Unsupported previous source map format: " + IC.toString())
            } {
              let CC = IC(zC);
              if (CC) {
                let FC = this.loadFile(CC);
                if (!FC) throw new Error("Unable to load previous source map: " + CC.toString());
                return FC
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let CC = this.annotation;
              return zC && (CC = cC(wC(zC), CC)), this.loadFile(CC)
            }
          }
        }
        startWith(CC, FC) {
          return !!CC && CC.substr(0, FC.length) === FC
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return AF = gC, gC.default = gC, AF
    }

    function Yz() {
      if (Fz) return Cz;
      Fz = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: FC
      } = qF, {
        fileURLToPath: zC,
        pathToFileURL: IC
      } = qF, {
        isAbsolute: wC,
        resolve: cC
      } = qF, {
        nanoid: gC
      } = jz(), yC = qF, kC = TF(), GC = Kz(), vC = Symbol("fromOffsetCache"), pC = Boolean(CC && FC), nC = Boolean(cC && wC);
      class MC {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === CC || "undefined" === typeof CC || "object" === typeof CC && !CC.toString) throw new Error(`PostCSS received ${CC} instead of CSS string`);
          if (this.css = CC.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, FC.from && (!nC || /^\w+:\/\//.test(FC.from) || wC(FC.from) ? this.file = FC.from : this.file = cC(FC.from)), nC && pC) {
            let CC = new GC(this.css, FC);
            if (CC.text) {
              this.map = CC;
              let FC = CC.consumer().file;
              !this.file && FC && (this.file = this.mapResolve(FC))
            }
          }
          this.file || (this.id = "<input css " + gC(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(CC, FC, zC) {
          let wC, cC, gC, yC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (FC && "object" === typeof FC) {
            let CC = FC,
              IC = zC;
            if ("number" === typeof CC.offset) {
              let IC = this.fromOffset(CC.offset);
              FC = IC.line, zC = IC.col
            } else FC = CC.line, zC = CC.column;
            if ("number" === typeof IC.offset) {
              let CC = this.fromOffset(IC.offset);
              cC = CC.line, gC = CC.col
            } else cC = IC.line, gC = IC.column
          } else if (!zC) {
            let CC = this.fromOffset(FC);
            FC = CC.line, zC = CC.col
          }
          let GC = this.origin(FC, zC, cC, gC);
          return wC = GC ? new kC(CC, void 0 === GC.endLine ? GC.line : {
            column: GC.column,
            line: GC.line
          }, void 0 === GC.endLine ? GC.column : {
            column: GC.endColumn,
            line: GC.endLine
          }, GC.source, GC.file, yC.plugin) : new kC(CC, void 0 === cC ? FC : {
            column: zC,
            line: FC
          }, void 0 === cC ? zC : {
            column: gC,
            line: cC
          }, this.css, this.file, yC.plugin), wC.input = {
            column: zC,
            endColumn: gC,
            endLine: cC,
            line: FC,
            source: this.css
          }, this.file && (IC && (wC.input.url = IC(this.file).toString()), wC.input.file = this.file), wC
        }
        fromOffset(CC) {
          let FC, zC;
          if (this[vC]) zC = this[vC];
          else {
            let CC = this.css.split("\n");
            zC = new Array(CC.length);
            let FC = 0;
            for (let IC = 0, wC = CC.length; IC < wC; IC++) zC[IC] = FC, FC += CC[IC].length + 1;
            this[vC] = zC
          }
          FC = zC[zC.length - 1];
          let IC = 0;
          if (CC >= FC) IC = zC.length - 1;
          else {
            let FC, wC = zC.length - 2;
            for (; IC < wC;)
              if (FC = IC + (wC - IC >> 1), CC < zC[FC]) wC = FC - 1;
              else {
                if (!(CC >= zC[FC + 1])) {
                  IC = FC;
                  break
                }
                IC = FC + 1
              }
          }
          return {
            col: CC - zC[IC] + 1,
            line: IC + 1
          }
        }
        mapResolve(CC) {
          return /^\w+:\/\//.test(CC) ? CC : cC(this.map.consumer().sourceRoot || this.map.root || ".", CC)
        }
        origin(CC, FC, cC, gC) {
          if (!this.map) return !1;
          let yC, kC, GC = this.map.consumer(),
            vC = GC.originalPositionFor({
              column: FC,
              line: CC
            });
          if (!vC.source) return !1;
          "number" === typeof cC && (yC = GC.originalPositionFor({
            column: gC,
            line: cC
          })), kC = wC(vC.source) ? IC(vC.source) : new URL(vC.source, this.map.consumer().sourceRoot || IC(this.map.mapFile));
          let pC = {
            column: vC.column,
            endColumn: yC && yC.column,
            endLine: yC && yC.line,
            line: vC.line,
            url: kC.toString()
          };
          if ("file:" === kC.protocol) {
            if (!zC) throw new Error("file: protocol is not available in this PostCSS build");
            pC.file = zC(kC)
          }
          let nC = GC.sourceContentFor(vC.source);
          return nC && (pC.source = nC), pC
        }
        toJSON() {
          let CC = {};
          for (let FC of ["hasBOM", "css", "file", "id"]) null != this[FC] && (CC[FC] = this[FC]);
          return this.map && (CC.map = {
            ...this.map
          }, CC.map.consumerCache && (CC.map.consumerCache = void 0)), CC
        }
        get from() {
          return this.file || this.id
        }
      }
      return Cz = MC, MC.default = MC, yC && yC.registerInput && yC.registerInput(MC), Cz
    }

    function rz() {
      if (Iz) return zz;
      Iz = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: FC
      } = qF, {
        dirname: zC,
        relative: IC,
        resolve: wC,
        sep: cC
      } = qF, {
        pathToFileURL: gC
      } = qF, yC = Yz(), kC = Boolean(CC && FC), GC = Boolean(zC && wC && IC && cC);
      return zz = class {
        constructor(CC, FC, zC, IC) {
          this.stringify = CC, this.mapOpts = zC.map || {}, this.root = FC, this.opts = zC, this.css = IC, this.originalCSS = IC, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let CC;
          CC = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let FC = "\n";
          this.css.includes("\r\n") && (FC = "\r\n"), this.css += FC + "/*# sourceMappingURL=" + CC + " */"
        }
        applyPrevMaps() {
          for (let FC of this.previous()) {
            let IC, wC = this.toUrl(this.path(FC.file)),
              cC = FC.root || zC(FC.file);
            !1 === this.mapOpts.sourcesContent ? (IC = new CC(FC.text), IC.sourcesContent && (IC.sourcesContent = null)) : IC = FC.consumer(), this.map.applySourceMap(IC, wC, this.toUrl(this.path(cC)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let CC;
              for (let FC = this.root.nodes.length - 1; FC >= 0; FC--) CC = this.root.nodes[FC], "comment" === CC.type && 0 === CC.text.indexOf("# sourceMappingURL=") && this.root.removeChild(FC)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), GC && kC && this.isMap()) return this.generateMap();
          {
            let CC = "";
            return this.stringify(this.root, (FC => {
              CC += FC
            })), [CC]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let CC = this.previous()[0].consumer();
            CC.file = this.outputFile(), this.map = FC.fromSourceMap(CC, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new FC({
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
          this.css = "", this.map = new FC({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let CC, zC, IC = 1,
            wC = 1,
            cC = "<no source>",
            gC = {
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
          this.stringify(this.root, ((FC, yC, kC) => {
            if (this.css += FC, yC && "end" !== kC && (gC.generated.line = IC, gC.generated.column = wC - 1, yC.source && yC.source.start ? (gC.source = this.sourcePath(yC), gC.original.line = yC.source.start.line, gC.original.column = yC.source.start.column - 1, this.map.addMapping(gC)) : (gC.source = cC, gC.original.line = 1, gC.original.column = 0, this.map.addMapping(gC))), CC = FC.match(/\n/g), CC ? (IC += CC.length, zC = FC.lastIndexOf("\n"), wC = FC.length - zC) : wC += FC.length, yC && "start" !== kC) {
              let CC = yC.parent || {
                raws: {}
              };
              ("decl" === yC.type || "atrule" === yC.type && !yC.nodes) && yC === CC.last && !CC.raws.semicolon || (yC.source && yC.source.end ? (gC.source = this.sourcePath(yC), gC.original.line = yC.source.end.line, gC.original.column = yC.source.end.column - 1, gC.generated.line = IC, gC.generated.column = wC - 2, this.map.addMapping(gC)) : (gC.source = cC, gC.original.line = 1, gC.original.column = 0, gC.generated.line = IC, gC.generated.column = wC - 1, this.map.addMapping(gC)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((CC => CC.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let CC = this.mapOpts.annotation;
          return ("undefined" === typeof CC || !0 === CC) && (!this.previous().length || this.previous().some((CC => CC.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((CC => CC.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(CC) {
          if (this.mapOpts.absolute) return CC;
          if (60 === CC.charCodeAt(0)) return CC;
          if (/^\w+:\/\//.test(CC)) return CC;
          let FC = this.memoizedPaths.get(CC);
          if (FC) return FC;
          let cC = this.opts.to ? zC(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (cC = zC(wC(cC, this.mapOpts.annotation)));
          let gC = IC(cC, CC);
          return this.memoizedPaths.set(CC, gC), gC
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((CC => {
              if (CC.source && CC.source.input.map) {
                let FC = CC.source.input.map;
                this.previousMaps.includes(FC) || this.previousMaps.push(FC)
              }
            }));
            else {
              let CC = new yC(this.originalCSS, this.opts);
              CC.map && this.previousMaps.push(CC.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let CC = {};
          if (this.root) this.root.walk((FC => {
            if (FC.source) {
              let zC = FC.source.input.from;
              if (zC && !CC[zC]) {
                CC[zC] = !0;
                let IC = this.usesFileUrls ? this.toFileUrl(zC) : this.toUrl(this.path(zC));
                this.map.setSourceContent(IC, FC.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let CC = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(CC, this.css)
          }
        }
        sourcePath(CC) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(CC.source.input.from) : this.toUrl(this.path(CC.source.input.from))
        }
        toBase64(CC) {
          return Buffer ? Buffer.from(CC).toString("base64") : window.btoa(unescape(encodeURIComponent(CC)))
        }
        toFileUrl(CC) {
          let FC = this.memoizedFileURLs.get(CC);
          if (FC) return FC;
          if (gC) {
            let FC = gC(CC).toString();
            return this.memoizedFileURLs.set(CC, FC), FC
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(CC) {
          let FC = this.memoizedURLs.get(CC);
          if (FC) return FC;
          "\\" === cC && (CC = CC.replace(/\\/g, "/"));
          let zC = encodeURI(CC).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(CC, zC), zC
        }
      }
    }

    function Az() {
      if (cz) return wz;
      cz = 1;
      let CC = ez();
      class FC extends CC {
        constructor(CC) {
          super(CC), this.type = "comment"
        }
      }
      return wz = FC, FC.default = FC, wz
    }

    function oz() {
      if (yz) return gz;
      yz = 1;
      let CC, FC, zC, IC, {
          isClean: wC,
          my: cC
        } = mz(),
        gC = sz(),
        yC = Az(),
        kC = ez();

      function GC(CC) {
        return CC.map((CC => (CC.nodes && (CC.nodes = GC(CC.nodes)), delete CC.source, CC)))
      }

      function vC(CC) {
        if (CC[wC] = !1, CC.proxyOf.nodes)
          for (let FC of CC.proxyOf.nodes) vC(FC)
      }
      class pC extends kC {
        append() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          for (let IC of FC) {
            let CC = this.normalize(IC, this.last);
            for (let FC of CC) this.proxyOf.nodes.push(FC)
          }
          return this.markDirty(), this
        }
        cleanRaws(CC) {
          if (super.cleanRaws(CC), this.nodes)
            for (let FC of this.nodes) FC.cleanRaws(CC)
        }
        each(CC) {
          if (!this.proxyOf.nodes) return;
          let FC, zC, IC = this.getIterator();
          for (; this.indexes[IC] < this.proxyOf.nodes.length && (FC = this.indexes[IC], zC = CC(this.proxyOf.nodes[FC], FC), !1 !== zC);) this.indexes[IC] += 1;
          return delete this.indexes[IC], zC
        }
        every(CC) {
          return this.nodes.every(CC)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let CC = this.lastEach;
          return this.indexes[CC] = 0, CC
        }
        getProxyProcessor() {
          return {
            get: (CC, FC) => "proxyOf" === FC ? CC : CC[FC] ? "each" === FC || "string" === typeof FC && FC.startsWith("walk") ? function() {
              for (var zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
              return CC[FC](...IC.map((CC => "function" === typeof CC ? (FC, zC) => CC(FC.toProxy(), zC) : CC)))
            } : "every" === FC || "some" === FC ? zC => CC[FC]((function(CC) {
              for (var FC = arguments.length, IC = new Array(FC > 1 ? FC - 1 : 0), wC = 1; wC < FC; wC++) IC[wC - 1] = arguments[wC];
              return zC(CC.toProxy(), ...IC)
            })) : "root" === FC ? () => CC.root().toProxy() : "nodes" === FC ? CC.nodes.map((CC => CC.toProxy())) : "first" === FC || "last" === FC ? CC[FC].toProxy() : CC[FC] : CC[FC],
            set: (CC, FC, zC) => (CC[FC] === zC || (CC[FC] = zC, "name" !== FC && "params" !== FC && "selector" !== FC || CC.markDirty()), !0)
          }
        }
        index(CC) {
          return "number" === typeof CC ? CC : (CC.proxyOf && (CC = CC.proxyOf), this.proxyOf.nodes.indexOf(CC))
        }
        insertAfter(CC, FC) {
          let zC, IC = this.index(CC),
            wC = this.normalize(FC, this.proxyOf.nodes[IC]).reverse();
          IC = this.index(CC);
          for (let cC of wC) this.proxyOf.nodes.splice(IC + 1, 0, cC);
          for (let cC in this.indexes) zC = this.indexes[cC], IC < zC && (this.indexes[cC] = zC + wC.length);
          return this.markDirty(), this
        }
        insertBefore(CC, FC) {
          let zC, IC = this.index(CC),
            wC = 0 === IC && "prepend",
            cC = this.normalize(FC, this.proxyOf.nodes[IC], wC).reverse();
          IC = this.index(CC);
          for (let gC of cC) this.proxyOf.nodes.splice(IC, 0, gC);
          for (let gC in this.indexes) zC = this.indexes[gC], IC <= zC && (this.indexes[gC] = zC + cC.length);
          return this.markDirty(), this
        }
        normalize(IC, kC) {
          if ("string" === typeof IC) IC = GC(CC(IC).nodes);
          else if ("undefined" === typeof IC) IC = [];
          else if (Array.isArray(IC)) {
            IC = IC.slice(0);
            for (let CC of IC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if ("root" === IC.type && "document" !== this.type) {
            IC = IC.nodes.slice(0);
            for (let CC of IC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if (IC.type) IC = [IC];
          else if (IC.prop) {
            if ("undefined" === typeof IC.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof IC.value && (IC.value = String(IC.value)), IC = [new gC(IC)]
          } else if (IC.selector) IC = [new FC(IC)];
          else if (IC.name) IC = [new zC(IC)];
          else {
            if (!IC.text) throw new Error("Unknown node type in node creation");
            IC = [new yC(IC)]
          }
          return IC.map((CC => (CC[cC] || pC.rebuild(CC), (CC = CC.proxyOf).parent && CC.parent.removeChild(CC), CC[wC] && vC(CC), "undefined" === typeof CC.raws.before && kC && "undefined" !== typeof kC.raws.before && (CC.raws.before = kC.raws.before.replace(/\S/g, "")), CC.parent = this.proxyOf, CC)))
        }
        prepend() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          FC = FC.reverse();
          for (let IC of FC) {
            let CC = this.normalize(IC, this.first, "prepend").reverse();
            for (let FC of CC) this.proxyOf.nodes.unshift(FC);
            for (let FC in this.indexes) this.indexes[FC] = this.indexes[FC] + CC.length
          }
          return this.markDirty(), this
        }
        push(CC) {
          return CC.parent = this, this.proxyOf.nodes.push(CC), this
        }
        removeAll() {
          for (let CC of this.proxyOf.nodes) CC.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(CC) {
          let FC;
          CC = this.index(CC), this.proxyOf.nodes[CC].parent = void 0, this.proxyOf.nodes.splice(CC, 1);
          for (let zC in this.indexes) FC = this.indexes[zC], FC >= CC && (this.indexes[zC] = FC - 1);
          return this.markDirty(), this
        }
        replaceValues(CC, FC, zC) {
          return zC || (zC = FC, FC = {}), this.walkDecls((IC => {
            FC.props && !FC.props.includes(IC.prop) || FC.fast && !IC.value.includes(FC.fast) || (IC.value = IC.value.replace(CC, zC))
          })), this.markDirty(), this
        }
        some(CC) {
          return this.nodes.some(CC)
        }
        walk(CC) {
          return this.each(((FC, zC) => {
            let IC;
            try {
              IC = CC(FC, zC)
            } catch (wC) {
              throw FC.addToError(wC)
            }
            return !1 !== IC && FC.walk && (IC = FC.walk(CC)), IC
          }))
        }
        walkAtRules(CC, FC) {
          return FC ? CC instanceof RegExp ? this.walk(((zC, IC) => {
            if ("atrule" === zC.type && CC.test(zC.name)) return FC(zC, IC)
          })) : this.walk(((zC, IC) => {
            if ("atrule" === zC.type && zC.name === CC) return FC(zC, IC)
          })) : (FC = CC, this.walk(((CC, zC) => {
            if ("atrule" === CC.type) return FC(CC, zC)
          })))
        }
        walkComments(CC) {
          return this.walk(((FC, zC) => {
            if ("comment" === FC.type) return CC(FC, zC)
          }))
        }
        walkDecls(CC, FC) {
          return FC ? CC instanceof RegExp ? this.walk(((zC, IC) => {
            if ("decl" === zC.type && CC.test(zC.prop)) return FC(zC, IC)
          })) : this.walk(((zC, IC) => {
            if ("decl" === zC.type && zC.prop === CC) return FC(zC, IC)
          })) : (FC = CC, this.walk(((CC, zC) => {
            if ("decl" === CC.type) return FC(CC, zC)
          })))
        }
        walkRules(CC, FC) {
          return FC ? CC instanceof RegExp ? this.walk(((zC, IC) => {
            if ("rule" === zC.type && CC.test(zC.selector)) return FC(zC, IC)
          })) : this.walk(((zC, IC) => {
            if ("rule" === zC.type && zC.selector === CC) return FC(zC, IC)
          })) : (FC = CC, this.walk(((CC, zC) => {
            if ("rule" === CC.type) return FC(CC, zC)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return pC.registerParse = FC => {
        CC = FC
      }, pC.registerRule = CC => {
        FC = CC
      }, pC.registerAtRule = CC => {
        zC = CC
      }, pC.registerRoot = CC => {
        IC = CC
      }, gz = pC, pC.default = pC, pC.rebuild = CC => {
        "atrule" === CC.type ? Object.setPrototypeOf(CC, zC.prototype) : "rule" === CC.type ? Object.setPrototypeOf(CC, FC.prototype) : "decl" === CC.type ? Object.setPrototypeOf(CC, gC.prototype) : "comment" === CC.type ? Object.setPrototypeOf(CC, yC.prototype) : "root" === CC.type && Object.setPrototypeOf(CC, IC.prototype), CC[cC] = !0, CC.nodes && CC.nodes.forEach((CC => {
          pC.rebuild(CC)
        }))
      }, gz
    }

    function CI() {
      if (Gz) return kz;
      Gz = 1;
      let CC, FC, zC = oz();
      class IC extends zC {
        constructor(CC) {
          super({
            type: "document",
            ...CC
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new FC, this, zC).stringify()
        }
      }
      return IC.registerLazyResult = FC => {
        CC = FC
      }, IC.registerProcessor = CC => {
        FC = CC
      }, kz = IC, IC.default = IC, kz
    }

    function FI() {
      if (pz) return vz;
      pz = 1;
      let CC = {};
      return vz = function(FC) {
        CC[FC] || (CC[FC] = !0, "undefined" !== typeof console && console.warn && console.warn(FC))
      }
    }

    function zI() {
      if (Mz) return nz;
      Mz = 1;
      class CC {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = CC, FC.node && FC.node.source) {
            let CC = FC.node.rangeBy(FC);
            this.line = CC.start.line, this.column = CC.start.column, this.endLine = CC.end.line, this.endColumn = CC.end.column
          }
          for (let zC in FC) this[zC] = FC[zC]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return nz = CC, CC.default = CC, nz
    }

    function II() {
      if (iz) return Nz;
      iz = 1;
      let CC = zI();
      class FC {
        constructor(CC, FC, zC) {
          this.processor = CC, this.messages = [], this.root = FC, this.opts = zC, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(FC) {
          let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          zC.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (zC.plugin = this.lastPlugin.postcssPlugin);
          let IC = new CC(FC, zC);
          return this.messages.push(IC), IC
        }
        warnings() {
          return this.messages.filter((CC => "warning" === CC.type))
        }
        get content() {
          return this.css
        }
      }
      return Nz = FC, FC.default = FC, Nz
    }

    function wI() {
      if (Jz) return tz;
      Jz = 1;
      const CC = "'".charCodeAt(0),
        FC = '"'.charCodeAt(0),
        zC = "\\".charCodeAt(0),
        IC = "/".charCodeAt(0),
        wC = "\n".charCodeAt(0),
        cC = " ".charCodeAt(0),
        gC = "\f".charCodeAt(0),
        yC = "\t".charCodeAt(0),
        kC = "\r".charCodeAt(0),
        GC = "[".charCodeAt(0),
        vC = "]".charCodeAt(0),
        pC = "(".charCodeAt(0),
        nC = ")".charCodeAt(0),
        MC = "{".charCodeAt(0),
        NC = "}".charCodeAt(0),
        iC = ";".charCodeAt(0),
        tC = "*".charCodeAt(0),
        JC = ":".charCodeAt(0),
        fC = "@".charCodeAt(0),
        UC = /[\t\n\f\r "#'()/;[\\\]{}]/g,
        SC = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
        PC = /.[\r\n"'(/\\]/,
        WC = /[\da-f]/i;
      return tz = function(VC) {
        let aC, HC, RC, OC, bC, xC, ZC, EC, QC, DC, uC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qC = VC.css.valueOf(),
          dC = uC.ignoreErrors,
          hC = qC.length,
          TC = 0,
          BC = [],
          XC = [];

        function mC(CC) {
          throw VC.error("Unclosed " + CC, TC)
        }
        return {
          back: function(CC) {
            XC.push(CC)
          },
          endOfFile: function() {
            return 0 === XC.length && TC >= hC
          },
          nextToken: function(VC) {
            if (XC.length) return XC.pop();
            if (TC >= hC) return;
            let uC = !!VC && VC.ignoreUnclosed;
            switch (aC = qC.charCodeAt(TC), aC) {
              case wC:
              case cC:
              case yC:
              case kC:
              case gC:
                HC = TC;
                do {
                  HC += 1, aC = qC.charCodeAt(HC)
                } while (aC === cC || aC === wC || aC === yC || aC === kC || aC === gC);
                DC = ["space", qC.slice(TC, HC)], TC = HC - 1;
                break;
              case GC:
              case vC:
              case MC:
              case NC:
              case JC:
              case iC:
              case nC: {
                let CC = String.fromCharCode(aC);
                DC = [CC, CC, TC];
                break
              }
              case pC:
                if (EC = BC.length ? BC.pop()[1] : "", QC = qC.charCodeAt(TC + 1), "url" === EC && QC !== CC && QC !== FC && QC !== cC && QC !== wC && QC !== yC && QC !== gC && QC !== kC) {
                  HC = TC;
                  do {
                    if (xC = !1, HC = qC.indexOf(")", HC + 1), -1 === HC) {
                      if (dC || uC) {
                        HC = TC;
                        break
                      }
                      mC("bracket")
                    }
                    for (ZC = HC; qC.charCodeAt(ZC - 1) === zC;) ZC -= 1, xC = !xC
                  } while (xC);
                  DC = ["brackets", qC.slice(TC, HC + 1), TC, HC], TC = HC
                } else HC = qC.indexOf(")", TC + 1), OC = qC.slice(TC, HC + 1), -1 === HC || PC.test(OC) ? DC = ["(", "(", TC] : (DC = ["brackets", OC, TC, HC], TC = HC);
                break;
              case CC:
              case FC:
                RC = aC === CC ? "'" : '"', HC = TC;
                do {
                  if (xC = !1, HC = qC.indexOf(RC, HC + 1), -1 === HC) {
                    if (dC || uC) {
                      HC = TC + 1;
                      break
                    }
                    mC("string")
                  }
                  for (ZC = HC; qC.charCodeAt(ZC - 1) === zC;) ZC -= 1, xC = !xC
                } while (xC);
                DC = ["string", qC.slice(TC, HC + 1), TC, HC], TC = HC;
                break;
              case fC:
                UC.lastIndex = TC + 1, UC.test(qC), HC = 0 === UC.lastIndex ? qC.length - 1 : UC.lastIndex - 2, DC = ["at-word", qC.slice(TC, HC + 1), TC, HC], TC = HC;
                break;
              case zC:
                for (HC = TC, bC = !0; qC.charCodeAt(HC + 1) === zC;) HC += 1, bC = !bC;
                if (aC = qC.charCodeAt(HC + 1), bC && aC !== IC && aC !== cC && aC !== wC && aC !== yC && aC !== kC && aC !== gC && (HC += 1, WC.test(qC.charAt(HC)))) {
                  for (; WC.test(qC.charAt(HC + 1));) HC += 1;
                  qC.charCodeAt(HC + 1) === cC && (HC += 1)
                }
                DC = ["word", qC.slice(TC, HC + 1), TC, HC], TC = HC;
                break;
              default:
                aC === IC && qC.charCodeAt(TC + 1) === tC ? (HC = qC.indexOf("*/", TC + 2) + 1, 0 === HC && (dC || uC ? HC = qC.length : mC("comment")), DC = ["comment", qC.slice(TC, HC + 1), TC, HC], TC = HC) : (SC.lastIndex = TC + 1, SC.test(qC), HC = 0 === SC.lastIndex ? qC.length - 1 : SC.lastIndex - 2, DC = ["word", qC.slice(TC, HC + 1), TC, HC], BC.push(DC), TC = HC)
            }
            return TC++, DC
          },
          position: function() {
            return TC
          }
        }
      }, tz
    }

    function cI() {
      if (Uz) return fz;
      Uz = 1;
      let CC = oz();
      class FC extends CC {
        constructor(CC) {
          super(CC), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return fz = FC, FC.default = FC, CC.registerAtRule(FC), fz
    }

    function gI() {
      if (Pz) return Sz;
      Pz = 1;
      let CC, FC, zC = oz();
      class IC extends zC {
        constructor(CC) {
          super(CC), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(CC, FC, zC) {
          let IC = super.normalize(CC);
          if (FC)
            if ("prepend" === zC) this.nodes.length > 1 ? FC.raws.before = this.nodes[1].raws.before : delete FC.raws.before;
            else if (this.first !== FC)
            for (let wC of IC) wC.raws.before = FC.raws.before;
          return IC
        }
        removeChild(CC, FC) {
          let zC = this.index(CC);
          return !FC && 0 === zC && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[zC].raws.before), super.removeChild(CC)
        }
        toResult() {
          let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new FC, this, zC).stringify()
        }
      }
      return IC.registerLazyResult = FC => {
        CC = FC
      }, IC.registerProcessor = CC => {
        FC = CC
      }, Sz = IC, IC.default = IC, zC.registerRoot(IC), Sz
    }

    function yI() {
      if (Vz) return Wz;
      Vz = 1;
      let CC = {
        comma: FC => CC.split(FC, [","], !0),
        space: FC => CC.split(FC, [" ", "\n", "\t"]),
        split(CC, FC, zC) {
          let IC = [],
            wC = "",
            cC = !1,
            gC = 0,
            yC = !1,
            kC = "",
            GC = !1;
          for (let vC of CC) GC ? GC = !1 : "\\" === vC ? GC = !0 : yC ? vC === kC && (yC = !1) : '"' === vC || "'" === vC ? (yC = !0, kC = vC) : "(" === vC ? gC += 1 : ")" === vC ? gC > 0 && (gC -= 1) : 0 === gC && FC.includes(vC) && (cC = !0), cC ? ("" !== wC && IC.push(wC.trim()), wC = "", cC = !1) : wC += vC;
          return (zC || "" !== wC) && IC.push(wC.trim()), IC
        }
      };
      return Wz = CC, CC.default = CC, Wz
    }

    function kI() {
      if (Hz) return az;
      Hz = 1;
      let CC = oz(),
        FC = yI();
      class zC extends CC {
        constructor(CC) {
          super(CC), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return FC.comma(this.selector)
        }
        set selectors(CC) {
          let FC = this.selector ? this.selector.match(/,\s*/) : null,
            zC = FC ? FC[0] : "," + this.raw("between", "beforeOpen");
          this.selector = CC.join(zC)
        }
      }
      return az = zC, zC.default = zC, CC.registerRule(zC), az
    }

    function GI() {
      if (Oz) return Rz;
      Oz = 1;
      let CC = sz(),
        FC = wI(),
        zC = Az(),
        IC = cI(),
        wC = gI(),
        cC = kI();
      const gC = {
        empty: !0,
        space: !0
      };

      function yC(CC) {
        for (let FC = CC.length - 1; FC >= 0; FC--) {
          let zC = CC[FC],
            IC = zC[3] || zC[2];
          if (IC) return IC
        }
      }
      return Rz = class {
        constructor(CC) {
          this.input = CC, this.root = new wC, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: CC,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(CC) {
          let FC, zC, wC, cC = new IC;
          cC.name = CC[1].slice(1), "" === cC.name && this.unnamedAtrule(cC, CC), this.init(cC, CC[2]);
          let gC = !1,
            yC = !1,
            kC = [],
            GC = [];
          for (; !this.tokenizer.endOfFile();) {
            if (FC = (CC = this.tokenizer.nextToken())[0], "(" === FC || "[" === FC ? GC.push("(" === FC ? ")" : "]") : "{" === FC && GC.length > 0 ? GC.push("}") : FC === GC[GC.length - 1] && GC.pop(), 0 === GC.length) {
              if (";" === FC) {
                cC.source.end = this.wW(CC[2]), cC.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === FC) {
                yC = !0;
                break
              }
              if ("}" === FC) {
                if (kC.length > 0) {
                  for (wC = kC.length - 1, zC = kC[wC]; zC && "space" === zC[0];) zC = kC[--wC];
                  zC && (cC.source.end = this.wW(zC[3] || zC[2]), cC.source.end.offset++)
                }
                this.end(CC);
                break
              }
              kC.push(CC)
            } else kC.push(CC);
            if (this.tokenizer.endOfFile()) {
              gC = !0;
              break
            }
          }
          cC.raws.between = this.spacesAndCommentsFromEnd(kC), kC.length ? (cC.raws.afterName = this.spacesAndCommentsFromStart(kC), this.raw(cC, "params", kC), gC && (CC = kC[kC.length - 1], cC.source.end = this.wW(CC[3] || CC[2]), cC.source.end.offset++, this.spaces = cC.raws.between, cC.raws.between = "")) : (cC.raws.afterName = "", cC.params = ""), yC && (cC.nodes = [], this.current = cC)
        }
        checkMissedSemicolon(CC) {
          let FC = this.colon(CC);
          if (!1 === FC) return;
          let zC, IC = 0;
          for (let wC = FC - 1; wC >= 0 && (zC = CC[wC], "space" === zC[0] || (IC += 1, 2 !== IC)); wC--);
          throw this.input.error("Missed semicolon", "word" === zC[0] ? zC[3] + 1 : zC[2])
        }
        colon(CC) {
          let FC, zC, IC, wC = 0;
          for (let [cC, gC] of CC.entries()) {
            if (FC = gC, zC = FC[0], "(" === zC && (wC += 1), ")" === zC && (wC -= 1), 0 === wC && ":" === zC) {
              if (IC) {
                if ("word" === IC[0] && "progid" === IC[1]) continue;
                return cC
              }
              this.doubleColon(FC)
            }
            IC = FC
          }
          return !1
        }
        comment(CC) {
          let FC = new zC;
          this.init(FC, CC[2]), FC.source.end = this.wW(CC[3] || CC[2]), FC.source.end.offset++;
          let IC = CC[1].slice(2, -2);
          if (/^\s*$/.test(IC)) FC.text = "", FC.raws.left = IC, FC.raws.right = "";
          else {
            let CC = IC.match(/^(\s*)([^]*\S)(\s*)$/);
            FC.text = CC[2], FC.raws.left = CC[1], FC.raws.right = CC[3]
          }
        }
        createTokenizer() {
          this.tokenizer = FC(this.input)
        }
        decl(FC, zC) {
          let IC = new CC;
          this.init(IC, FC[0][2]);
          let wC, cC = FC[FC.length - 1];
          for (";" === cC[0] && (this.semicolon = !0, FC.pop()), IC.source.end = this.wW(cC[3] || cC[2] || yC(FC)), IC.source.end.offset++;
            "word" !== FC[0][0];) 1 === FC.length && this.unknownWord(FC), IC.raws.before += FC.shift()[1];
          for (IC.source.start = this.wW(FC[0][2]), IC.prop = ""; FC.length;) {
            let CC = FC[0][0];
            if (":" === CC || "space" === CC || "comment" === CC) break;
            IC.prop += FC.shift()[1]
          }
          for (IC.raws.between = ""; FC.length;) {
            if (wC = FC.shift(), ":" === wC[0]) {
              IC.raws.between += wC[1];
              break
            }
            "word" === wC[0] && /\w/.test(wC[1]) && this.unknownWord([wC]), IC.raws.between += wC[1]
          }
          "_" !== IC.prop[0] && "*" !== IC.prop[0] || (IC.raws.before += IC.prop[0], IC.prop = IC.prop.slice(1));
          let gC, kC = [];
          for (; FC.length && (gC = FC[0][0], "space" === gC || "comment" === gC);) kC.push(FC.shift());
          this.precheckMissedSemicolon(FC);
          for (let CC = FC.length - 1; CC >= 0; CC--) {
            if (wC = FC[CC], "!important" === wC[1].toLowerCase()) {
              IC.important = !0;
              let zC = this.stringFrom(FC, CC);
              zC = this.spacesFromEnd(FC) + zC, " !important" !== zC && (IC.raws.important = zC);
              break
            }
            if ("important" === wC[1].toLowerCase()) {
              let zC = FC.slice(0),
                wC = "";
              for (let FC = CC; FC > 0; FC--) {
                let CC = zC[FC][0];
                if (0 === wC.trim().indexOf("!") && "space" !== CC) break;
                wC = zC.pop()[1] + wC
              }
              0 === wC.trim().indexOf("!") && (IC.important = !0, IC.raws.important = wC, FC = zC)
            }
            if ("space" !== wC[0] && "comment" !== wC[0]) break
          }
          FC.some((CC => "space" !== CC[0] && "comment" !== CC[0])) && (IC.raws.between += kC.map((CC => CC[1])).join(""), kC = []), this.raw(IC, "value", kC.concat(FC), zC), IC.value.includes(":") && !zC && this.checkMissedSemicolon(FC)
        }
        doubleColon(CC) {
          throw this.input.error("Double colon", {
            offset: CC[2]
          }, {
            offset: CC[2] + CC[1].length
          })
        }
        emptyRule(CC) {
          let FC = new cC;
          this.init(FC, CC[2]), FC.selector = "", FC.raws.between = "", this.current = FC
        }
        end(CC) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wW(CC[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(CC)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wW(this.tokenizer.position())
        }
        freeSemicolon(CC) {
          if (this.spaces += CC[1], this.current.nodes) {
            let CC = this.current.nodes[this.current.nodes.length - 1];
            CC && "rule" === CC.type && !CC.raws.ownSemicolon && (CC.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wW(CC) {
          let FC = this.input.fromOffset(CC);
          return {
            column: FC.col,
            line: FC.line,
            offset: CC
          }
        }
        init(CC, FC) {
          this.current.push(CC), CC.source = {
            input: this.input,
            start: this.wW(FC)
          }, CC.raws.before = this.spaces, this.spaces = "", "comment" !== CC.type && (this.semicolon = !1)
        }
        other(CC) {
          let FC = !1,
            zC = null,
            IC = !1,
            wC = null,
            cC = [],
            gC = CC[1].startsWith("--"),
            yC = [],
            kC = CC;
          for (; kC;) {
            if (zC = kC[0], yC.push(kC), "(" === zC || "[" === zC) wC || (wC = kC), cC.push("(" === zC ? ")" : "]");
            else if (gC && IC && "{" === zC) wC || (wC = kC), cC.push("}");
            else if (0 === cC.length) {
              if (";" === zC) {
                if (IC) return void this.decl(yC, gC);
                break
              }
              if ("{" === zC) return void this.rule(yC);
              if ("}" === zC) {
                this.tokenizer.back(yC.pop()), FC = !0;
                break
              }
              ":" === zC && (IC = !0)
            } else zC === cC[cC.length - 1] && (cC.pop(), 0 === cC.length && (wC = null));
            kC = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (FC = !0), cC.length > 0 && this.unclosedBracket(wC), FC && IC) {
            if (!gC)
              for (; yC.length && (kC = yC[yC.length - 1][0], "space" === kC || "comment" === kC);) this.tokenizer.back(yC.pop());
            this.decl(yC, gC)
          } else this.unknownWord(yC)
        }
        parse() {
          let CC;
          for (; !this.tokenizer.endOfFile();) switch (CC = this.tokenizer.nextToken(), CC[0]) {
            case "space":
              this.spaces += CC[1];
              break;
            case ";":
              this.freeSemicolon(CC);
              break;
            case "}":
              this.end(CC);
              break;
            case "comment":
              this.comment(CC);
              break;
            case "at-word":
              this.atrule(CC);
              break;
            case "{":
              this.emptyRule(CC);
              break;
            default:
              this.other(CC)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(CC, FC, zC, IC) {
          let wC, cC, yC, kC, GC = zC.length,
            vC = "",
            pC = !0;
          for (let nC = 0; nC < GC; nC += 1) wC = zC[nC], cC = wC[0], "space" !== cC || nC !== GC - 1 || IC ? "comment" === cC ? (kC = zC[nC - 1] ? zC[nC - 1][0] : "empty", yC = zC[nC + 1] ? zC[nC + 1][0] : "empty", gC[kC] || gC[yC] || "," === vC.slice(-1) ? pC = !1 : vC += wC[1]) : vC += wC[1] : pC = !1;
          if (!pC) {
            let IC = zC.reduce(((CC, FC) => CC + FC[1]), "");
            CC.raws[FC] = {
              raw: IC,
              value: vC
            }
          }
          CC[FC] = vC
        }
        rule(CC) {
          CC.pop();
          let FC = new cC;
          this.init(FC, CC[0][2]), FC.raws.between = this.spacesAndCommentsFromEnd(CC), this.raw(FC, "selector", CC), this.current = FC
        }
        spacesAndCommentsFromEnd(CC) {
          let FC, zC = "";
          for (; CC.length && (FC = CC[CC.length - 1][0], "space" === FC || "comment" === FC);) zC = CC.pop()[1] + zC;
          return zC
        }
        spacesAndCommentsFromStart(CC) {
          let FC, zC = "";
          for (; CC.length && (FC = CC[0][0], "space" === FC || "comment" === FC);) zC += CC.shift()[1];
          return zC
        }
        spacesFromEnd(CC) {
          let FC, zC = "";
          for (; CC.length && (FC = CC[CC.length - 1][0], "space" === FC);) zC = CC.pop()[1] + zC;
          return zC
        }
        stringFrom(CC, FC) {
          let zC = "";
          for (let IC = FC; IC < CC.length; IC++) zC += CC[IC][1];
          return CC.splice(FC, CC.length - FC), zC
        }
        unclosedBlock() {
          let CC = this.current.source.start;
          throw this.input.error("Unclosed block", CC.line, CC.column)
        }
        unclosedBracket(CC) {
          throw this.input.error("Unclosed bracket", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unexpectedClose(CC) {
          throw this.input.error("Unexpected }", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unknownWord(CC) {
          throw this.input.error("Unknown word", {
            offset: CC[0][2]
          }, {
            offset: CC[0][2] + CC[0][1].length
          })
        }
        unnamedAtrule(CC, FC) {
          throw this.input.error("At-rule without name", {
            offset: FC[2]
          }, {
            offset: FC[2] + FC[1].length
          })
        }
      }
    }

    function vI() {
      if (xz) return bz;
      xz = 1;
      let CC = oz(),
        FC = GI(),
        zC = Yz();

      function IC(CC, IC) {
        let wC = new zC(CC, IC),
          cC = new FC(wC);
        try {
          cC.parse()
        } catch (gC) {
          throw gC
        }
        return cC.root
      }
      return bz = IC, IC.default = IC, CC.registerParse(IC), bz
    }

    function pI() {
      if (Ez) return Zz;
      Ez = 1;
      let {
        isClean: CC,
        my: FC
      } = mz(), zC = rz(), IC = lz(), wC = oz(), cC = CI(), gC = (FI(), II()), yC = vI(), kC = gI();
      const GC = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        vC = {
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
        pC = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function nC(CC) {
        return "object" === typeof CC && "function" === typeof CC.then
      }

      function MC(CC) {
        let FC = !1,
          zC = GC[CC.type];
        return "decl" === CC.type ? FC = CC.prop.toLowerCase() : "atrule" === CC.type && (FC = CC.name.toLowerCase()), FC && CC.append ? [zC, zC + "-" + FC, 0, zC + "Exit", zC + "Exit-" + FC] : FC ? [zC, zC + "-" + FC, zC + "Exit", zC + "Exit-" + FC] : CC.append ? [zC, 0, zC + "Exit"] : [zC, zC + "Exit"]
      }

      function NC(CC) {
        let FC;
        return FC = "document" === CC.type ? ["Document", 0, "DocumentExit"] : "root" === CC.type ? ["Root", 0, "RootExit"] : MC(CC), {
          eventIndex: 0,
          events: FC,
          iterator: 0,
          node: CC,
          visitorIndex: 0,
          visitors: []
        }
      }

      function iC(FC) {
        return FC[CC] = !1, FC.nodes && FC.nodes.forEach((CC => iC(CC))), FC
      }
      let tC = {};
      class JC {
        constructor(CC, zC, IC) {
          let cC;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof zC || null === zC || "root" !== zC.type && "document" !== zC.type)
            if (zC instanceof JC || zC instanceof gC) cC = iC(zC.root), zC.map && ("undefined" === typeof IC.map && (IC.map = {}), IC.map.inline || (IC.map.inline = !1), IC.map.prev = zC.map);
            else {
              let CC = yC;
              IC.syntax && (CC = IC.syntax.parse), IC.parser && (CC = IC.parser), CC.parse && (CC = CC.parse);
              try {
                cC = CC(zC, IC)
              } catch (kC) {
                this.processed = !0, this.error = kC
              }
              cC && !cC[FC] && wC.rebuild(cC)
            }
          else cC = iC(zC);
          this.result = new gC(CC, cC, IC), this.helpers = {
            ...tC,
            postcss: tC,
            result: this.result
          }, this.plugins = this.processor.plugins.map((CC => "object" === typeof CC && CC.prepare ? {
            ...CC,
            ...CC.prepare(this.result)
          } : CC))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (CC) {
          return this.async().catch(CC)
        } finally(CC) {
          return this.async().then(CC, CC)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(CC, FC) {
          let zC = this.result.lastPlugin;
          try {
            FC && FC.addToError(CC), this.error = CC, "CssSyntaxError" !== CC.name || CC.plugin ? zC.postcssVersion : (CC.plugin = zC.postcssPlugin, CC.setMessage())
          } catch (IC) {
            console && console.error && console.error(IC)
          }
          return CC
        }
        prepareVisitors() {
          this.listeners = {};
          let CC = (CC, FC, zC) => {
            this.listeners[FC] || (this.listeners[FC] = []), this.listeners[FC].push([CC, zC])
          };
          for (let FC of this.plugins)
            if ("object" === typeof FC)
              for (let zC in FC) {
                if (!vC[zC] && /^[A-Z]/.test(zC)) throw new Error(`Unknown event ${zC} in ${FC.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!pC[zC])
                  if ("object" === typeof FC[zC])
                    for (let IC in FC[zC]) CC(FC, "*" === IC ? zC : zC + "-" + IC.toLowerCase(), FC[zC][IC]);
                  else "function" === typeof FC[zC] && CC(FC, zC, FC[zC])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let CC = 0; CC < this.plugins.length; CC++) {
            let zC = this.plugins[CC],
              IC = this.runOnRoot(zC);
            if (nC(IC)) try {
              await IC
            } catch (FC) {
              throw this.handleError(FC)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let FC = this.result.root;
            for (; !FC[CC];) {
              FC[CC] = !0;
              let IC = [NC(FC)];
              for (; IC.length > 0;) {
                let CC = this.visitTick(IC);
                if (nC(CC)) try {
                  await CC
                } catch (zC) {
                  let CC = IC[IC.length - 1].node;
                  throw this.handleError(zC, CC)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [CC, IC] of this.listeners.OnceExit) {
                this.result.lastPlugin = CC;
                try {
                  if ("document" === FC.type) {
                    let CC = FC.nodes.map((CC => IC(CC, this.helpers)));
                    await Promise.all(CC)
                  } else await IC(FC, this.helpers)
                } catch (zC) {
                  throw this.handleError(zC)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(CC) {
          this.result.lastPlugin = CC;
          try {
            if ("object" === typeof CC && CC.Once) {
              if ("document" === this.result.root.type) {
                let FC = this.result.root.nodes.map((FC => CC.Once(FC, this.helpers)));
                return nC(FC[0]) ? Promise.all(FC) : FC
              }
              return CC.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof CC) return CC(this.result.root, this.result)
          } catch (FC) {
            throw this.handleError(FC)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let CC = this.result.opts,
            FC = IC;
          CC.syntax && (FC = CC.syntax.stringify), CC.stringifier && (FC = CC.stringifier), FC.stringify && (FC = FC.stringify);
          let wC = new zC(FC, this.result.root, this.result.opts).generate();
          return this.result.css = wC[0], this.result.map = wC[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let CC of this.plugins) {
            if (nC(this.runOnRoot(CC))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let FC = this.result.root;
            for (; !FC[CC];) FC[CC] = !0, this.walkSync(FC);
            if (this.listeners.OnceExit)
              if ("document" === FC.type)
                for (let CC of FC.nodes) this.visitSync(this.listeners.OnceExit, CC);
              else this.visitSync(this.listeners.OnceExit, FC)
          }
          return this.result
        }
        then(CC, FC) {
          return this.async().then(CC, FC)
        }
        toString() {
          return this.css
        }
        visitSync(CC, FC) {
          for (let [IC, wC] of CC) {
            let CC;
            this.result.lastPlugin = IC;
            try {
              CC = wC(FC, this.helpers)
            } catch (zC) {
              throw this.handleError(zC, FC.proxyOf)
            }
            if ("root" !== FC.type && "document" !== FC.type && !FC.parent) return !0;
            if (nC(CC)) throw this.getAsyncError()
          }
        }
        visitTick(FC) {
          let zC = FC[FC.length - 1],
            {
              node: IC,
              visitors: wC
            } = zC;
          if ("root" !== IC.type && "document" !== IC.type && !IC.parent) return void FC.pop();
          if (wC.length > 0 && zC.visitorIndex < wC.length) {
            let [CC, FC] = wC[zC.visitorIndex];
            zC.visitorIndex += 1, zC.visitorIndex === wC.length && (zC.visitors = [], zC.visitorIndex = 0), this.result.lastPlugin = CC;
            try {
              return FC(IC.toProxy(), this.helpers)
            } catch (gC) {
              throw this.handleError(gC, IC)
            }
          }
          if (0 !== zC.iterator) {
            let wC, cC = zC.iterator;
            for (; wC = IC.nodes[IC.indexes[cC]];)
              if (IC.indexes[cC] += 1, !wC[CC]) return wC[CC] = !0, void FC.push(NC(wC));
            zC.iterator = 0, delete IC.indexes[cC]
          }
          let cC = zC.events;
          for (; zC.eventIndex < cC.length;) {
            let FC = cC[zC.eventIndex];
            if (zC.eventIndex += 1, 0 === FC) return void(IC.nodes && IC.nodes.length && (IC[CC] = !0, zC.iterator = IC.getIterator()));
            if (this.listeners[FC]) return void(zC.visitors = this.listeners[FC])
          }
          FC.pop()
        }
        walkSync(FC) {
          FC[CC] = !0;
          let zC = MC(FC);
          for (let IC of zC)
            if (0 === IC) FC.nodes && FC.each((FC => {
              FC[CC] || this.walkSync(FC)
            }));
            else {
              let CC = this.listeners[IC];
              if (CC && this.visitSync(CC, FC.toProxy())) return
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
      return JC.registerPostcss = CC => {
        tC = CC
      }, Zz = JC, JC.default = JC, kC.registerLazyResult(JC), cC.registerLazyResult(JC), Zz
    }

    function nI() {
      if (Dz) return Qz;
      Dz = 1;
      let CC = rz(),
        FC = lz(),
        zC = (FI(), vI());
      const IC = II();
      class wC {
        constructor(zC, wC, cC) {
          let gC;
          wC = wC.toString(), this.stringified = !1, this._processor = zC, this._css = wC, this._opts = cC, this._map = void 0;
          let yC = FC;
          this.result = new IC(this._processor, gC, this._opts), this.result.css = wC;
          let kC = this;
          Object.defineProperty(this.result, "root", {
            get: () => kC.root
          });
          let GC = new CC(yC, gC, this._opts, wC);
          if (GC.isMap()) {
            let [CC, FC] = GC.generate();
            CC && (this.result.css = CC), FC && (this.result.map = FC)
          } else GC.clearAnnotation(), this.result.css = GC.css
        }
        async () {
          return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
        } catch (CC) {
          return this.async().catch(CC)
        } finally(CC) {
          return this.async().then(CC, CC)
        }
        sync() {
          if (this.error) throw this.error;
          return this.result
        }
        then(CC, FC) {
          return this.async().then(CC, FC)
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
          let CC, FC = zC;
          try {
            CC = FC(this._css, this._opts)
          } catch (IC) {
            this.error = IC
          }
          if (this.error) throw this.error;
          return this._root = CC, CC
        }
        get[Symbol.toStringTag]() {
          return "NoWorkResult"
        }
      }
      return Qz = wC, wC.default = wC, Qz
    }

    function MI() {
      if (qz) return uz;
      qz = 1;
      let CC = nI(),
        FC = pI(),
        zC = CI(),
        IC = gI();
      class wC {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(CC)
        }
        normalize(CC) {
          let FC = [];
          for (let zC of CC)
            if (!0 === zC.postcss ? zC = zC() : zC.postcss && (zC = zC.postcss), "object" === typeof zC && Array.isArray(zC.plugins)) FC = FC.concat(zC.plugins);
            else if ("object" === typeof zC && zC.postcssPlugin) FC.push(zC);
          else if ("function" === typeof zC) FC.push(zC);
          else {
            if ("object" !== typeof zC || !zC.parse && !zC.stringify) throw new Error(zC + " is not a PostCSS plugin")
          }
          return FC
        }
        process(zC) {
          let IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || IC.parser || IC.stringifier || IC.syntax ? new FC(this, zC, IC) : new CC(this, zC, IC)
        }
        use(CC) {
          return this.plugins = this.plugins.concat(this.normalize([CC])), this
        }
      }
      return uz = wC, wC.default = wC, IC.registerProcessor(wC), zC.registerProcessor(wC), uz
    }

    function NI() {
      if (hz) return dz;
      hz = 1;
      let CC = sz(),
        FC = Kz(),
        zC = Az(),
        IC = cI(),
        wC = Yz(),
        cC = gI(),
        gC = kI();

      function yC(kC, GC) {
        if (Array.isArray(kC)) return kC.map((CC => yC(CC)));
        let {
          inputs: vC,
          ...pC
        } = kC;
        if (vC) {
          GC = [];
          for (let CC of vC) {
            let zC = {
              ...CC,
              __proto__: wC.prototype
            };
            zC.map && (zC.map = {
              ...zC.map,
              __proto__: FC.prototype
            }), GC.push(zC)
          }
        }
        if (pC.nodes && (pC.nodes = kC.nodes.map((CC => yC(CC, GC)))), pC.source) {
          let {
            inputId: CC,
            ...FC
          } = pC.source;
          pC.source = FC, null != CC && (pC.source.input = GC[CC])
        }
        if ("root" === pC.type) return new cC(pC);
        if ("decl" === pC.type) return new CC(pC);
        if ("rule" === pC.type) return new gC(pC);
        if ("comment" === pC.type) return new zC(pC);
        if ("atrule" === pC.type) return new IC(pC);
        throw new Error("Unknown node type: " + kC.type)
      }
      return dz = yC, yC.default = yC, dz
    }
    const iI = ZF(function() {
      if (Bz) return Tz;
      Bz = 1;
      let CC = TF(),
        FC = sz(),
        zC = pI(),
        IC = oz(),
        wC = MI(),
        cC = lz(),
        gC = NI(),
        yC = CI(),
        kC = zI(),
        GC = Az(),
        vC = cI(),
        pC = II(),
        nC = Yz(),
        MC = vI(),
        NC = yI(),
        iC = kI(),
        tC = gI(),
        JC = ez();

      function fC() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return 1 === FC.length && Array.isArray(FC[0]) && (FC = FC[0]), new wC(FC)
      }
      return fC.plugin = function(CC, FC) {
        let zC, IC = !1;

        function cC() {
          console && console.warn && !IC && (IC = !0, console.warn(CC + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(CC + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let zC = FC(...arguments);
          return zC.postcssPlugin = CC, zC.postcssVersion = (new wC).version, zC
        }
        return Object.defineProperty(cC, "postcss", {
          get: () => (zC || (zC = cC()), zC)
        }), cC.process = function(CC, FC, zC) {
          return fC([cC(zC)]).process(CC, FC)
        }, cC
      }, fC.stringify = cC, fC.parse = MC, fC.fromJSON = gC, fC.list = NC, fC.comment = CC => new GC(CC), fC.atRule = CC => new vC(CC), fC.decl = CC => new FC(CC), fC.rule = CC => new iC(CC), fC.root = CC => new tC(CC), fC.document = CC => new yC(CC), fC.CssSyntaxError = CC, fC.Declaration = FC, fC.Container = IC, fC.Processor = wC, fC.Document = yC, fC.Comment = GC, fC.Warning = kC, fC.AtRule = vC, fC.Result = pC, fC.Input = nC, fC.Rule = iC, fC.Root = tC, fC.Node = JC, zC.registerPostcss(fC), Tz = fC, fC.default = fC, Tz
    }());
    iI.stringify, iI.fromJSON, iI.plugin, iI.parse, iI.list, iI.document, iI.comment, iI.atRule, iI.rule, iI.decl, iI.root, iI.CssSyntaxError, iI.Declaration, iI.Container, iI.Processor, iI.Document, iI.Comment, iI.Warning, iI.AtRule, iI.Result, iI.Input, iI.Rule, iI.Root, iI.Node;
    const tI = {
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

    function JI(CC) {
      let FC = tI[CC.tagName] ? tI[CC.tagName] : CC.tagName;
      return "link" === FC && CC.attributes._cssText && (FC = "style"), FC
    }

    function fI(CC, FC) {
      const zC = null == FC ? void 0 : FC.stylesWithHoverClass.get(CC);
      if (zC) return zC;
      let IC = CC;
      try {
        IC = iI([bF, xF]).process(CC).css
      } catch (wC) {
        console.warn("Failed to adapt css for replay", wC)
      }
      return null == FC || FC.stylesWithHoverClass.set(CC, IC), IC
    }

    function UI() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const SI = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      PI = new WeakSet;

    function WI(CC) {
      if (!CC || "IFRAME" !== CC.tagName) return !1;
      if (!("sandbox" in CC)) return !1;
      const FC = Array.from(CC.sandbox);
      return 1 === FC.length && "allow-same-origin" === FC[0]
    }

    function VI(CC) {
      if (CC.UNSAFE_allowUnprotectedRebuild) return;
      const FC = CC.doc.defaultView;
      if (FC && (!PI.has(CC.doc) || !WI(FC.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function aI(CC, FC, zC, IC) {
      const wC = [];
      for (const GC of CC.childNodes) GC.type === vC.Text && wC.push(GC);
      const cC = FC.split("/* rr_split */");
      for (; cC.length > 1 && cC.length > wC.length;) cC.splice(-2, 2, cC.slice(-2).join(""));
      let gC = "";
      zC && (gC = fI(cC.join(""), IC));
      let yC = 0,
        kC = -1;
      for (let GC = 0; GC < wC.length && GC !== cC.length; GC++) {
        const CC = wC[GC];
        let FC = cC[GC];
        const IC = GC < cC.length - 1 ? cC[GC + 1] : null;
        if (zC && IC) {
          let CC = yC,
            zC = IC.length;
          zC = Math.min(zC, 30);
          let wC = !1;
          for (; zC > 2; zC--) {
            const FC = IC.substring(0, zC),
              cC = gC.substring(yC).indexOf(FC);
            if (wC = -1 !== cC, wC) {
              CC += cC;
              break
            }
          }
          wC || (CC += FC.length), FC = gC.substring(yC, CC), yC = CC
        } else zC && (FC = gC.substring(yC)); - 1 !== kC && (FC = FC.substring(kC)), IC && (-1 !== kC || FC.endsWith("0p") && IC.startsWith("x")) && (kC = IC.indexOf("}"), -1 !== kC && (kC += 1, FC += IC.substring(0, kC))), CC.textContent = FC
      }
    }

    function HI(CC, FC, zC, IC) {
      const {
        doc: wC,
        hackCss: cC,
        cache: gC
      } = IC;
      CC.childNodes.length ? aI(CC, zC, cC, gC) : (cC && (zC = fI(zC, gC)), FC.appendChild(wC.createTextNode(zC)))
    }

    function RI(CC, FC) {
      var zC;
      const {
        doc: IC,
        hackCss: wC,
        cache: cC
      } = FC;
      switch (CC.type) {
        case vC.Document:
          return IC.implementation.createDocument(null, "", null);
        case vC.DocumentType:
          return IC.implementation.createDocumentType(CC.name || "html", CC.publicId, CC.systemId);
        case vC.Element: {
          const wC = JI(CC);
          let cC;
          CC.isSVG ? cC = IC.createElementNS("http://www.w3.org/2000/svg", wC) : (CC.isCustom && (null == (zC = IC.defaultView) ? void 0 : zC.customElements) && !IC.defaultView.customElements.get(CC.tagName) && IC.defaultView.customElements.define(CC.tagName, class extends IC.defaultView.HTMLElement {}), cC = IC.createElement(wC));
          const yC = {};
          for (const zC in CC.attributes) {
            if (!Object.prototype.hasOwnProperty.call(CC.attributes, zC)) continue;
            let kC = CC.attributes[zC];
            if (("option" !== wC || "selected" !== zC || !1 !== kC) && null !== kC)
              if (!0 === kC && (kC = ""), zC.startsWith("rr_")) yC[zC] = kC;
              else {
                if ("string" !== typeof kC);
                else {
                  if ("style" === wC && "_cssText" === zC) {
                    HI(CC, cC, kC, FC);
                    continue
                  }
                  if ("textarea" === wC && "value" === zC) {
                    cC.appendChild(IC.createTextNode(kC)), CC.childNodes = [];
                    continue
                  }
                }
                try {
                  if (CC.isSVG && "xlink:href" === zC) cC.setAttributeNS("http://www.w3.org/1999/xlink", zC, kC.toString());
                  else if ("onload" === zC || "onclick" === zC || "onmouse" === zC.substring(0, 7)) cC.setAttribute("_" + zC, kC.toString());
                  else {
                    if ("meta" === wC && "Content-Security-Policy" === CC.attributes["http-equiv"] && "content" === zC) {
                      cC.setAttribute("csp-content", kC.toString());
                      continue
                    }
                    "link" === wC && ("preload" === CC.attributes.rel && "script" === CC.attributes.as || "modulepreload" === CC.attributes.rel) || "link" === wC && "prefetch" === CC.attributes.rel && "string" === typeof CC.attributes.href && "js" === TC(CC.attributes.href) || ("img" === wC && CC.attributes.srcset && CC.attributes.rr_dataURL ? cC.setAttribute("rrweb-original-srcset", CC.attributes.srcset) : cC.setAttribute(zC, kC.toString()))
                  }
                } catch (gC) {}
              }
          }
          for (const FC in yC) {
            const zC = yC[FC];
            if ("canvas" === wC && "rr_dataURL" === FC) {
              const CC = IC.createElement("img");
              CC.onload = () => {
                const FC = cC.getContext("2d");
                FC && FC.drawImage(CC, 0, 0, CC.width, CC.height)
              }, CC.src = zC.toString(), cC.RRNodeType && (cC.rr_dataURL = zC.toString())
            } else if ("img" === wC && "rr_dataURL" === FC) {
              const FC = cC;
              FC.currentSrc.startsWith("data:") || (FC.setAttribute("rrweb-original-src", CC.attributes.src), FC.src = zC.toString())
            }
            if ("rr_width" === FC) cC.style.setProperty("width", zC.toString());
            else if ("rr_height" === FC) cC.style.setProperty("height", zC.toString());
            else if ("rr_mediaCurrentTime" === FC && "number" === typeof zC) cC.currentTime = zC;
            else if ("rr_mediaState" === FC) switch (zC) {
              case "played":
                cC.play().catch((CC => console.warn("media playback error", CC)));
                break;
              case "paused":
                cC.pause()
            } else "rr_mediaPlaybackRate" === FC && "number" === typeof zC ? cC.playbackRate = zC : "rr_mediaMuted" === FC && "boolean" === typeof zC ? cC.muted = zC : "rr_mediaLoop" === FC && "boolean" === typeof zC ? cC.loop = zC : "rr_mediaVolume" === FC && "number" === typeof zC ? cC.volume = zC : "rr_open_mode" === FC && cC.setAttribute("rr_open_mode", zC)
          }
          if (CC.isShadowHost)
            if (cC.shadowRoot)
              for (; cC.shadowRoot.firstChild;) cC.shadowRoot.removeChild(cC.shadowRoot.firstChild);
            else cC.attachShadow({
              mode: "open"
            });
          return "input" !== wC && "textarea" !== wC || cC.setAttribute("autocomplete", "off"), cC
        }
        case vC.Text:
          return CC.isStyle && wC ? IC.createTextNode(fI(CC.textContent, cC)) : IC.createTextNode(CC.textContent);
        case vC.CDATA:
          return IC.createCDATASection(CC.textContent);
        case vC.Comment:
          return IC.createComment(CC.textContent);
        default:
          return null
      }
    }

    function OI(CC, FC) {
      const {
        doc: zC,
        mirror: IC,
        skipChild: wC = !1,
        hackCss: cC = !0,
        afterAppend: gC,
        cache: yC
      } = FC;
      if (IC.has(CC.id)) {
        const FC = IC.getNode(CC.id),
          zC = IC.getMeta(FC);
        if (GC = CC, (kC = zC) && GC && kC.type === GC.type && (kC.type === vC.Document ? kC.compatMode === GC.compatMode : kC.type === vC.DocumentType ? kC.name === GC.name && kC.publicId === GC.publicId && kC.systemId === GC.systemId : kC.type === vC.Comment || kC.type === vC.Text || kC.type === vC.CDATA ? kC.textContent === GC.textContent : kC.type === vC.Element && kC.tagName === GC.tagName && JSON.stringify(kC.attributes) === JSON.stringify(GC.attributes) && kC.isSVG === GC.isSVG && kC.needBlock === GC.needBlock)) return IC.getNode(CC.id)
      }
      var kC, GC;
      let pC = RI(CC, {
        doc: zC,
        hackCss: cC,
        cache: yC
      });
      if (!pC) return null;
      if (CC.rootId && IC.getNode(CC.rootId) !== zC && IC.replace(CC.rootId, zC), CC.type === vC.Document && (zC.close(), zC.open(), "BackCompat" === CC.compatMode && CC.childNodes && CC.childNodes[0].type !== vC.DocumentType && (CC.childNodes[0].type === vC.Element && "xmlns" in CC.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === CC.childNodes[0].attributes.xmlns ? zC.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : zC.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), pC = zC), IC.add(pC, CC), (CC.type === vC.Document || CC.type === vC.Element) && !wC)
        for (const nC of CC.childNodes) {
          const FC = OI(nC, {
            doc: zC,
            mirror: IC,
            skipChild: !1,
            hackCss: cC,
            afterAppend: gC,
            cache: yC
          });
          if (FC) {
            if (nC.isShadow && WC(pC) && pC.shadowRoot) pC.shadowRoot.appendChild(FC);
            else if (CC.type === vC.Document && nC.type == vC.Element) {
              const CC = FC;
              let zC = null;
              CC.childNodes.forEach((CC => {
                "BODY" === CC.nodeName && (zC = CC)
              })), zC ? (CC.removeChild(zC), pC.appendChild(FC), CC.appendChild(zC)) : pC.appendChild(FC)
            } else pC.appendChild(FC);
            gC && gC(FC, nC.id)
          } else console.warn("Failed to rebuild", nC)
        }
      return pC
    }

    function bI(CC, FC) {
      for (const IC of CC.getIds()) CC.has(IC) && (zC = CC.getNode(IC), FC(zC));
      var zC
    }

    function xI(CC, FC) {
      const zC = FC.getMeta(CC);
      if ((null == zC ? void 0 : zC.type) !== vC.Element) return;
      const IC = CC;
      for (const wC in zC.attributes) {
        if (!Object.prototype.hasOwnProperty.call(zC.attributes, wC) || !wC.startsWith("rr_")) continue;
        const CC = zC.attributes[wC];
        "rr_scrollLeft" === wC && (IC.scrollLeft = CC), "rr_scrollTop" === wC && (IC.scrollTop = CC)
      }
    }

    function ZI(CC, FC) {
      VI(FC);
      const {
        doc: zC,
        onVisit: IC,
        hackCss: wC = !0,
        afterAppend: cC,
        cache: gC,
        mirror: yC = new EC
      } = FC, kC = OI(CC, {
        doc: zC,
        mirror: yC,
        skipChild: !1,
        hackCss: wC,
        afterAppend: cC,
        cache: gC
      });
      return bI(yC, (CC => {
        IC && IC(CC), xI(CC, yC)
      })), kC
    }

    function EI(CC) {
      var FC;
      if (!CC.root.isConnected) throw new Error(SI);
      const zC = CC.root.ownerDocument.createElement("iframe");
      for (const [wC, cC] of Object.entries(CC.iframeAttributes || {})) "sandbox" !== wC && zC.setAttribute(wC, cC);
      zC.setAttribute("sandbox", "allow-same-origin"), CC.root.appendChild(zC);
      const IC = zC.contentDocument;
      if (!IC || !zC.contentWindow) throw null == (FC = zC.parentNode) || FC.removeChild(zC), new Error(SI);
      return PI.add(IC), zC
    }
    var QI = Object.defineProperty,
      DI = (CC, FC, zC) => FC in CC ? QI(CC, FC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: zC
      }) : CC[FC] = zC,
      uI = (CC, FC, zC) => DI(CC, "symbol" !== typeof FC ? FC + "" : FC, zC),
      qI = Object.defineProperty,
      dI = (CC, FC, zC) => FC in CC ? qI(CC, FC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: zC
      }) : CC[FC] = zC,
      hI = (CC, FC, zC) => dI(CC, "symbol" !== typeof FC ? FC + "" : FC, zC);
    Date.now().toString();
    let TI = class {
      constructor() {
        hI(this, "idNodeMap", new Map), hI(this, "nodeMetaMap", new WeakMap)
      }
      getId(CC) {
        var FC;
        if (!CC) return -1;
        return (null == (FC = this.getMeta(CC)) ? void 0 : FC.id) ?? -1
      }
      getNode(CC) {
        return this.idNodeMap.get(CC) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(CC) {
        return this.nodeMetaMap.get(CC) || null
      }
      removeNodeFromMap(CC) {
        const FC = this.getId(CC);
        this.idNodeMap.delete(FC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
      }
      has(CC) {
        return this.idNodeMap.has(CC)
      }
      hasNode(CC) {
        return this.nodeMetaMap.has(CC)
      }
      add(CC, FC) {
        const zC = FC.id;
        this.idNodeMap.set(zC, CC), this.nodeMetaMap.set(CC, FC)
      }
      replace(CC, FC) {
        const zC = this.getNode(CC);
        if (zC) {
          const CC = this.nodeMetaMap.get(zC);
          CC && this.nodeMetaMap.set(FC, CC)
        }
        this.idNodeMap.set(CC, FC)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function BI(CC) {
      return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
    }

    function XI(CC) {
      if (CC.__esModule) return CC;
      var FC = CC.default;
      if ("function" == typeof FC) {
        var zC = function CC() {
          return this instanceof CC ? Reflect.construct(FC, arguments, this.constructor) : FC.apply(this, arguments)
        };
        zC.prototype = FC.prototype
      } else zC = {};
      return Object.defineProperty(zC, "__esModule", {
        value: !0
      }), Object.keys(CC).forEach((function(FC) {
        var IC = Object.getOwnPropertyDescriptor(CC, FC);
        Object.defineProperty(zC, FC, IC.get ? IC : {
          enumerable: !0,
          get: function() {
            return CC[FC]
          }
        })
      })), zC
    }
    var mI, LI = {
      exports: {}
    };

    function lI() {
      if (mI) return LI.exports;
      mI = 1;
      var CC = String,
        FC = function() {
          return {
            isColorSupported: !1,
            reset: CC,
            bold: CC,
            dim: CC,
            italic: CC,
            underline: CC,
            inverse: CC,
            hidden: CC,
            strikethrough: CC,
            black: CC,
            red: CC,
            green: CC,
            yellow: CC,
            blue: CC,
            magenta: CC,
            cyan: CC,
            white: CC,
            gray: CC,
            bgBlack: CC,
            bgRed: CC,
            bgGreen: CC,
            bgYellow: CC,
            bgBlue: CC,
            bgMagenta: CC,
            bgCyan: CC,
            bgWhite: CC
          }
        };
      return LI.exports = FC(), LI.exports.createColors = FC, LI.exports
    }
    const eI = XI(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var sI, jI;

    function KI() {
      if (jI) return sI;
      jI = 1;
      let CC = lI(),
        FC = eI;
      class zC extends Error {
        constructor(CC, FC, IC, wC, cC, gC) {
          super(CC), this.name = "CssSyntaxError", this.reason = CC, cC && (this.file = cC), wC && (this.source = wC), gC && (this.plugin = gC), "undefined" !== typeof FC && "undefined" !== typeof IC && ("number" === typeof FC ? (this.line = FC, this.column = IC) : (this.line = FC.line, this.column = FC.column, this.endLine = IC.line, this.endColumn = IC.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, zC)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(zC) {
          if (!this.source) return "";
          let IC = this.source;
          null == zC && (zC = CC.isColorSupported), FC && zC && (IC = FC(IC));
          let wC, cC, gC = IC.split(/\r?\n/),
            yC = Math.max(this.line - 3, 0),
            kC = Math.min(this.line + 2, gC.length),
            GC = String(kC).length;
          if (zC) {
            let {
              bold: FC,
              gray: zC,
              red: IC
            } = CC.createColors(!0);
            wC = CC => FC(IC(CC)), cC = CC => zC(CC)
          } else wC = cC = CC => CC;
          return gC.slice(yC, kC).map(((CC, FC) => {
            let zC = yC + 1 + FC,
              IC = " " + (" " + zC).slice(-GC) + " | ";
            if (zC === this.line) {
              let FC = cC(IC.replace(/\d/g, " ")) + CC.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return wC(">") + cC(IC) + CC + "\n " + FC + wC("^")
            }
            return " " + cC(IC) + CC
          })).join("\n")
        }
        toString() {
          let CC = this.showSourceCode();
          return CC && (CC = "\n\n" + CC + "\n"), this.name + ": " + this.message + CC
        }
      }
      return sI = zC, zC.default = zC, sI
    }
    var YI, rI, AI, oI, Cw, Fw, zw, Iw, ww, gw, yw, kw, Gw, vw, pw, nw, Mw, Nw, iw, tw, Jw, fw, Uw, Sw, Pw, Ww, Vw, aw, Hw, Rw, Ow, bw, xw, Zw, Ew, Qw, Dw, uw, qw, dw, hw, Tw, Bw, Xw, mw, Lw, lw, ew, sw, jw, Kw, Yw, rw, Aw = {};

    function ow() {
      return YI || (YI = 1, Aw.isClean = Symbol("isClean"), Aw.my = Symbol("my")), Aw
    }

    function Cc() {
      if (AI) return rI;
      AI = 1;
      const CC = {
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
      class FC {
        constructor(CC) {
          this.builder = CC
        }
        atrule(CC, FC) {
          let zC = "@" + CC.name,
            IC = CC.params ? this.rawValue(CC, "params") : "";
          if ("undefined" !== typeof CC.raws.afterName ? zC += CC.raws.afterName : IC && (zC += " "), CC.nodes) this.block(CC, zC + IC);
          else {
            let wC = (CC.raws.between || "") + (FC ? ";" : "");
            this.builder(zC + IC + wC, CC)
          }
        }
        beforeAfter(CC, FC) {
          let zC;
          zC = "decl" === CC.type ? this.raw(CC, null, "beforeDecl") : "comment" === CC.type ? this.raw(CC, null, "beforeComment") : "before" === FC ? this.raw(CC, null, "beforeRule") : this.raw(CC, null, "beforeClose");
          let IC = CC.parent,
            wC = 0;
          for (; IC && "root" !== IC.type;) wC += 1, IC = IC.parent;
          if (zC.includes("\n")) {
            let FC = this.raw(CC, null, "indent");
            if (FC.length)
              for (let CC = 0; CC < wC; CC++) zC += FC
          }
          return zC
        }
        block(CC, FC) {
          let zC, IC = this.raw(CC, "between", "beforeOpen");
          this.builder(FC + IC + "{", CC, "start"), CC.nodes && CC.nodes.length ? (this.body(CC), zC = this.raw(CC, "after")) : zC = this.raw(CC, "after", "emptyBody"), zC && this.builder(zC), this.builder("}", CC, "end")
        }
        body(CC) {
          let FC = CC.nodes.length - 1;
          for (; FC > 0 && "comment" === CC.nodes[FC].type;) FC -= 1;
          let zC = this.raw(CC, "semicolon");
          for (let IC = 0; IC < CC.nodes.length; IC++) {
            let wC = CC.nodes[IC],
              cC = this.raw(wC, "before");
            cC && this.builder(cC), this.stringify(wC, FC !== IC || zC)
          }
        }
        comment(CC) {
          let FC = this.raw(CC, "left", "commentLeft"),
            zC = this.raw(CC, "right", "commentRight");
          this.builder("/*" + FC + CC.text + zC + "*/", CC)
        }
        decl(CC, FC) {
          let zC = this.raw(CC, "between", "colon"),
            IC = CC.prop + zC + this.rawValue(CC, "value");
          CC.important && (IC += CC.raws.important || " !important"), FC && (IC += ";"), this.builder(IC, CC)
        }
        document(CC) {
          this.body(CC)
        }
        raw(FC, zC, IC) {
          let wC;
          if (IC || (IC = zC), zC && (wC = FC.raws[zC], "undefined" !== typeof wC)) return wC;
          let cC = FC.parent;
          if ("before" === IC) {
            if (!cC || "root" === cC.type && cC.first === FC) return "";
            if (cC && "document" === cC.type) return ""
          }
          if (!cC) return CC[IC];
          let gC = FC.root();
          if (gC.rawCache || (gC.rawCache = {}), "undefined" !== typeof gC.rawCache[IC]) return gC.rawCache[IC];
          if ("before" === IC || "after" === IC) return this.beforeAfter(FC, IC);
          {
            let CC = "raw" + ((yC = IC)[0].toUpperCase() + yC.slice(1));
            this[CC] ? wC = this[CC](gC, FC) : gC.walk((CC => {
              if (wC = CC.raws[zC], "undefined" !== typeof wC) return !1
            }))
          }
          var yC;
          return "undefined" === typeof wC && (wC = CC[IC]), gC.rawCache[IC] = wC, wC
        }
        rawBeforeClose(CC) {
          let FC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length > 0 && "undefined" !== typeof CC.raws.after) return FC = CC.raws.after, FC.includes("\n") && (FC = FC.replace(/[^\n]+$/, "")), !1
          })), FC && (FC = FC.replace(/\S/g, "")), FC
        }
        rawBeforeComment(CC, FC) {
          let zC;
          return CC.walkComments((CC => {
            if ("undefined" !== typeof CC.raws.before) return zC = CC.raws.before, zC.includes("\n") && (zC = zC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof zC ? zC = this.raw(FC, null, "beforeDecl") : zC && (zC = zC.replace(/\S/g, "")), zC
        }
        rawBeforeDecl(CC, FC) {
          let zC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.before) return zC = CC.raws.before, zC.includes("\n") && (zC = zC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof zC ? zC = this.raw(FC, null, "beforeRule") : zC && (zC = zC.replace(/\S/g, "")), zC
        }
        rawBeforeOpen(CC) {
          let FC;
          return CC.walk((CC => {
            if ("decl" !== CC.type && (FC = CC.raws.between, "undefined" !== typeof FC)) return !1
          })), FC
        }
        rawBeforeRule(CC) {
          let FC;
          return CC.walk((zC => {
            if (zC.nodes && (zC.parent !== CC || CC.first !== zC) && "undefined" !== typeof zC.raws.before) return FC = zC.raws.before, FC.includes("\n") && (FC = FC.replace(/[^\n]+$/, "")), !1
          })), FC && (FC = FC.replace(/\S/g, "")), FC
        }
        rawColon(CC) {
          let FC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.between) return FC = CC.raws.between.replace(/[^\s:]/g, ""), !1
          })), FC
        }
        rawEmptyBody(CC) {
          let FC;
          return CC.walk((CC => {
            if (CC.nodes && 0 === CC.nodes.length && (FC = CC.raws.after, "undefined" !== typeof FC)) return !1
          })), FC
        }
        rawIndent(CC) {
          if (CC.raws.indent) return CC.raws.indent;
          let FC;
          return CC.walk((zC => {
            let IC = zC.parent;
            if (IC && IC !== CC && IC.parent && IC.parent === CC && "undefined" !== typeof zC.raws.before) {
              let CC = zC.raws.before.split("\n");
              return FC = CC[CC.length - 1], FC = FC.replace(/\S/g, ""), !1
            }
          })), FC
        }
        rawSemicolon(CC) {
          let FC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length && "decl" === CC.last.type && (FC = CC.raws.semicolon, "undefined" !== typeof FC)) return !1
          })), FC
        }
        rawValue(CC, FC) {
          let zC = CC[FC],
            IC = CC.raws[FC];
          return IC && IC.value === zC ? IC.raw : zC
        }
        root(CC) {
          this.body(CC), CC.raws.after && this.builder(CC.raws.after)
        }
        rule(CC) {
          this.block(CC, this.rawValue(CC, "selector")), CC.raws.ownSemicolon && this.builder(CC.raws.ownSemicolon, CC, "end")
        }
        stringify(CC, FC) {
          if (!this[CC.type]) throw new Error("Unknown AST node type " + CC.type + ". Maybe you need to change PostCSS stringifier.");
          this[CC.type](CC, FC)
        }
      }
      return rI = FC, FC.default = FC, rI
    }

    function Fc() {
      if (Cw) return oI;
      Cw = 1;
      let CC = Cc();

      function FC(FC, zC) {
        new CC(zC).stringify(FC)
      }
      return oI = FC, FC.default = FC, oI
    }

    function zc() {
      if (zw) return Fw;
      zw = 1;
      let {
        isClean: CC,
        my: FC
      } = ow(), zC = KI(), IC = Cc(), wC = Fc();

      function cC(CC, FC) {
        let zC = new CC.constructor;
        for (let IC in CC) {
          if (!Object.prototype.hasOwnProperty.call(CC, IC)) continue;
          if ("proxyCache" === IC) continue;
          let wC = CC[IC],
            gC = typeof wC;
          "parent" === IC && "object" === gC ? FC && (zC[IC] = FC) : "source" === IC ? zC[IC] = wC : Array.isArray(wC) ? zC[IC] = wC.map((CC => cC(CC, zC))) : ("object" === gC && null !== wC && (wC = cC(wC)), zC[IC] = wC)
        }
        return zC
      }
      class gC {
        constructor() {
          let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[CC] = !1, this[FC] = !0;
          for (let CC in zC)
            if ("nodes" === CC) {
              this.nodes = [];
              for (let FC of zC[CC]) "function" === typeof FC.clone ? this.append(FC.clone()) : this.append(FC)
            } else this[CC] = zC[CC]
        }
        addToError(CC) {
          if (CC.postcssNode = this, CC.stack && this.source && /\n\s{4}at /.test(CC.stack)) {
            let FC = this.source;
            CC.stack = CC.stack.replace(/\n\s{4}at /, `$&${FC.input.from}:${FC.start.line}:${FC.start.column}$&`)
          }
          return CC
        }
        after(CC) {
          return this.parent.insertAfter(this, CC), this
        }
        assign() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let FC in CC) this[FC] = CC[FC];
          return this
        }
        before(CC) {
          return this.parent.insertBefore(this, CC), this
        }
        cleanRaws(CC) {
          delete this.raws.before, delete this.raws.after, CC || delete this.raws.between
        }
        clone() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FC = cC(this);
          for (let zC in CC) FC[zC] = CC[zC];
          return FC
        }
        cloneAfter() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FC = this.clone(CC);
          return this.parent.insertAfter(this, FC), FC
        }
        cloneBefore() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FC = this.clone(CC);
          return this.parent.insertBefore(this, FC), FC
        }
        error(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: zC,
              start: IC
            } = this.rangeBy(FC);
            return this.source.input.error(CC, {
              column: IC.column,
              line: IC.line
            }, {
              column: zC.column,
              line: zC.line
            }, FC)
          }
          return new zC(CC)
        }
        getProxyProcessor() {
          return {
            get: (CC, FC) => "proxyOf" === FC ? CC : "root" === FC ? () => CC.root().toProxy() : CC[FC],
            set: (CC, FC, zC) => (CC[FC] === zC || (CC[FC] = zC, "prop" !== FC && "value" !== FC && "name" !== FC && "params" !== FC && "important" !== FC && "text" !== FC || CC.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[CC]) {
            this[CC] = !1;
            let FC = this;
            for (; FC = FC.parent;) FC[CC] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC + 1]
        }
        positionBy(CC, FC) {
          let zC = this.source.start;
          if (CC.index) zC = this.positionInside(CC.index, FC);
          else if (CC.word) {
            let IC = (FC = this.toString()).indexOf(CC.word); - 1 !== IC && (zC = this.positionInside(IC, FC))
          }
          return zC
        }
        positionInside(CC, FC) {
          let zC = FC || this.toString(),
            IC = this.source.start.column,
            wC = this.source.start.line;
          for (let cC = 0; cC < CC; cC++) "\n" === zC[cC] ? (IC = 1, wC += 1) : IC += 1;
          return {
            column: IC,
            line: wC
          }
        }
        prev() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC - 1]
        }
        rangeBy(CC) {
          let FC = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            zC = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: FC.column + 1,
              line: FC.line
            };
          if (CC.word) {
            let IC = this.toString(),
              wC = IC.indexOf(CC.word); - 1 !== wC && (FC = this.positionInside(wC, IC), zC = this.positionInside(wC + CC.word.length, IC))
          } else CC.start ? FC = {
            column: CC.start.column,
            line: CC.start.line
          } : CC.index && (FC = this.positionInside(CC.index)), CC.end ? zC = {
            column: CC.end.column,
            line: CC.end.line
          } : "number" === typeof CC.endIndex ? zC = this.positionInside(CC.endIndex) : CC.index && (zC = this.positionInside(CC.index + 1));
          return (zC.line < FC.line || zC.line === FC.line && zC.column <= FC.column) && (zC = {
            column: FC.column + 1,
            line: FC.line
          }), {
            end: zC,
            start: FC
          }
        }
        raw(CC, FC) {
          return (new IC).raw(this, CC, FC)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let IC = this,
              wC = !1;
            for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
            for (let CC of FC) CC === this ? wC = !0 : wC ? (this.parent.insertAfter(IC, CC), IC = CC) : this.parent.insertBefore(IC, CC);
            wC || this.remove()
          }
          return this
        }
        root() {
          let CC = this;
          for (; CC.parent && "document" !== CC.parent.type;) CC = CC.parent;
          return CC
        }
        toJSON(CC, FC) {
          let zC = {},
            IC = null == FC;
          FC = FC || new Map;
          let wC = 0;
          for (let cC in this) {
            if (!Object.prototype.hasOwnProperty.call(this, cC)) continue;
            if ("parent" === cC || "proxyCache" === cC) continue;
            let CC = this[cC];
            if (Array.isArray(CC)) zC[cC] = CC.map((CC => "object" === typeof CC && CC.toJSON ? CC.toJSON(null, FC) : CC));
            else if ("object" === typeof CC && CC.toJSON) zC[cC] = CC.toJSON(null, FC);
            else if ("source" === cC) {
              let IC = FC.get(CC.input);
              null == IC && (IC = wC, FC.set(CC.input, wC), wC++), zC[cC] = {
                end: CC.end,
                inputId: IC,
                start: CC.start
              }
            } else zC[cC] = CC
          }
          return IC && (zC.inputs = [...FC.keys()].map((CC => CC.toJSON()))), zC
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC;
          CC.stringify && (CC = CC.stringify);
          let FC = "";
          return CC(this, (CC => {
            FC += CC
          })), FC
        }
        warn(CC, FC, zC) {
          let IC = {
            node: this
          };
          for (let wC in zC) IC[wC] = zC[wC];
          return CC.warn(FC, IC)
        }
        get proxyOf() {
          return this
        }
      }
      return Fw = gC, gC.default = gC, Fw
    }

    function Ic() {
      if (ww) return Iw;
      ww = 1;
      let CC = zc();
      class FC extends CC {
        constructor(CC) {
          CC && "undefined" !== typeof CC.value && "string" !== typeof CC.value && (CC = {
            ...CC,
            value: String(CC.value)
          }), super(CC), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Iw = FC, FC.default = FC, Iw
    }

    function wc() {
      if (yw) return gw;
      yw = 1;
      return gw = {
        nanoid: function() {
          let CC = "",
            FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; FC--;) CC += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return CC
        },
        customAlphabet: function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let zC = "",
              IC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FC;
            for (; IC--;) zC += CC[Math.random() * CC.length | 0];
            return zC
          }
        }
      }, gw
    }

    function cc() {
      if (Gw) return kw;
      Gw = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: FC
      } = eI, {
        existsSync: zC,
        readFileSync: IC
      } = eI, {
        dirname: wC,
        join: cC
      } = eI;
      class gC {
        constructor(CC, FC) {
          if (!1 === FC.map) return;
          this.loadAnnotation(CC), this.inline = this.startWith(this.annotation, "data:");
          let zC = FC.map ? FC.map.prev : void 0,
            IC = this.loadMap(FC.from, zC);
          !this.mapFile && FC.from && (this.mapFile = FC.from), this.mapFile && (this.root = wC(this.mapFile)), IC && (this.text = IC)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new CC(this.text)), this.consumerCache
        }
        decodeInline(CC) {
          if (/^data:application\/json;charset=utf-?8,/.test(CC) || /^data:application\/json,/.test(CC)) return decodeURIComponent(CC.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(CC) || /^data:application\/json;base64,/.test(CC)) return FC = CC.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(FC, "base64").toString() : window.atob(FC);
          var FC;
          let zC = CC.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + zC)
        }
        getAnnotationURL(CC) {
          return CC.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(CC) {
          return "object" === typeof CC && ("string" === typeof CC.mappings || "string" === typeof CC._mappings || Array.isArray(CC.sections))
        }
        loadAnnotation(CC) {
          let FC = CC.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!FC) return;
          let zC = CC.lastIndexOf(FC.pop()),
            IC = CC.indexOf("*/", zC);
          zC > -1 && IC > -1 && (this.annotation = this.getAnnotationURL(CC.substring(zC, IC)))
        }
        loadFile(CC) {
          if (this.root = wC(CC), zC(CC)) return this.mapFile = CC, IC(CC, "utf-8").toString().trim()
        }
        loadMap(zC, IC) {
          if (!1 === IC) return !1;
          if (IC) {
            if ("string" === typeof IC) return IC;
            if ("function" !== typeof IC) {
              if (IC instanceof CC) return FC.fromSourceMap(IC).toString();
              if (IC instanceof FC) return IC.toString();
              if (this.isMap(IC)) return JSON.stringify(IC);
              throw new Error("Unsupported previous source map format: " + IC.toString())
            } {
              let CC = IC(zC);
              if (CC) {
                let FC = this.loadFile(CC);
                if (!FC) throw new Error("Unable to load previous source map: " + CC.toString());
                return FC
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let CC = this.annotation;
              return zC && (CC = cC(wC(zC), CC)), this.loadFile(CC)
            }
          }
        }
        startWith(CC, FC) {
          return !!CC && CC.substr(0, FC.length) === FC
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return kw = gC, gC.default = gC, kw
    }

    function gc() {
      if (pw) return vw;
      pw = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: FC
      } = eI, {
        fileURLToPath: zC,
        pathToFileURL: IC
      } = eI, {
        isAbsolute: wC,
        resolve: cC
      } = eI, {
        nanoid: gC
      } = wc(), yC = eI, kC = KI(), GC = cc(), vC = Symbol("fromOffsetCache"), pC = Boolean(CC && FC), nC = Boolean(cC && wC);
      class MC {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === CC || "undefined" === typeof CC || "object" === typeof CC && !CC.toString) throw new Error(`PostCSS received ${CC} instead of CSS string`);
          if (this.css = CC.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, FC.from && (!nC || /^\w+:\/\//.test(FC.from) || wC(FC.from) ? this.file = FC.from : this.file = cC(FC.from)), nC && pC) {
            let CC = new GC(this.css, FC);
            if (CC.text) {
              this.map = CC;
              let FC = CC.consumer().file;
              !this.file && FC && (this.file = this.mapResolve(FC))
            }
          }
          this.file || (this.id = "<input css " + gC(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(CC, FC, zC) {
          let wC, cC, gC, yC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (FC && "object" === typeof FC) {
            let CC = FC,
              IC = zC;
            if ("number" === typeof CC.offset) {
              let IC = this.fromOffset(CC.offset);
              FC = IC.line, zC = IC.col
            } else FC = CC.line, zC = CC.column;
            if ("number" === typeof IC.offset) {
              let CC = this.fromOffset(IC.offset);
              cC = CC.line, gC = CC.col
            } else cC = IC.line, gC = IC.column
          } else if (!zC) {
            let CC = this.fromOffset(FC);
            FC = CC.line, zC = CC.col
          }
          let GC = this.origin(FC, zC, cC, gC);
          return wC = GC ? new kC(CC, void 0 === GC.endLine ? GC.line : {
            column: GC.column,
            line: GC.line
          }, void 0 === GC.endLine ? GC.column : {
            column: GC.endColumn,
            line: GC.endLine
          }, GC.source, GC.file, yC.plugin) : new kC(CC, void 0 === cC ? FC : {
            column: zC,
            line: FC
          }, void 0 === cC ? zC : {
            column: gC,
            line: cC
          }, this.css, this.file, yC.plugin), wC.input = {
            column: zC,
            endColumn: gC,
            endLine: cC,
            line: FC,
            source: this.css
          }, this.file && (IC && (wC.input.url = IC(this.file).toString()), wC.input.file = this.file), wC
        }
        fromOffset(CC) {
          let FC, zC;
          if (this[vC]) zC = this[vC];
          else {
            let CC = this.css.split("\n");
            zC = new Array(CC.length);
            let FC = 0;
            for (let IC = 0, wC = CC.length; IC < wC; IC++) zC[IC] = FC, FC += CC[IC].length + 1;
            this[vC] = zC
          }
          FC = zC[zC.length - 1];
          let IC = 0;
          if (CC >= FC) IC = zC.length - 1;
          else {
            let FC, wC = zC.length - 2;
            for (; IC < wC;)
              if (FC = IC + (wC - IC >> 1), CC < zC[FC]) wC = FC - 1;
              else {
                if (!(CC >= zC[FC + 1])) {
                  IC = FC;
                  break
                }
                IC = FC + 1
              }
          }
          return {
            col: CC - zC[IC] + 1,
            line: IC + 1
          }
        }
        mapResolve(CC) {
          return /^\w+:\/\//.test(CC) ? CC : cC(this.map.consumer().sourceRoot || this.map.root || ".", CC)
        }
        origin(CC, FC, cC, gC) {
          if (!this.map) return !1;
          let yC, kC, GC = this.map.consumer(),
            vC = GC.originalPositionFor({
              column: FC,
              line: CC
            });
          if (!vC.source) return !1;
          "number" === typeof cC && (yC = GC.originalPositionFor({
            column: gC,
            line: cC
          })), kC = wC(vC.source) ? IC(vC.source) : new URL(vC.source, this.map.consumer().sourceRoot || IC(this.map.mapFile));
          let pC = {
            column: vC.column,
            endColumn: yC && yC.column,
            endLine: yC && yC.line,
            line: vC.line,
            url: kC.toString()
          };
          if ("file:" === kC.protocol) {
            if (!zC) throw new Error("file: protocol is not available in this PostCSS build");
            pC.file = zC(kC)
          }
          let nC = GC.sourceContentFor(vC.source);
          return nC && (pC.source = nC), pC
        }
        toJSON() {
          let CC = {};
          for (let FC of ["hasBOM", "css", "file", "id"]) null != this[FC] && (CC[FC] = this[FC]);
          return this.map && (CC.map = {
            ...this.map
          }, CC.map.consumerCache && (CC.map.consumerCache = void 0)), CC
        }
        get from() {
          return this.file || this.id
        }
      }
      return vw = MC, MC.default = MC, yC && yC.registerInput && yC.registerInput(MC), vw
    }

    function yc() {
      if (Mw) return nw;
      Mw = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: FC
      } = eI, {
        dirname: zC,
        relative: IC,
        resolve: wC,
        sep: cC
      } = eI, {
        pathToFileURL: gC
      } = eI, yC = gc(), kC = Boolean(CC && FC), GC = Boolean(zC && wC && IC && cC);
      return nw = class {
        constructor(CC, FC, zC, IC) {
          this.stringify = CC, this.mapOpts = zC.map || {}, this.root = FC, this.opts = zC, this.css = IC, this.originalCSS = IC, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let CC;
          CC = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let FC = "\n";
          this.css.includes("\r\n") && (FC = "\r\n"), this.css += FC + "/*# sourceMappingURL=" + CC + " */"
        }
        applyPrevMaps() {
          for (let FC of this.previous()) {
            let IC, wC = this.toUrl(this.path(FC.file)),
              cC = FC.root || zC(FC.file);
            !1 === this.mapOpts.sourcesContent ? (IC = new CC(FC.text), IC.sourcesContent && (IC.sourcesContent = null)) : IC = FC.consumer(), this.map.applySourceMap(IC, wC, this.toUrl(this.path(cC)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let CC;
              for (let FC = this.root.nodes.length - 1; FC >= 0; FC--) CC = this.root.nodes[FC], "comment" === CC.type && 0 === CC.text.indexOf("# sourceMappingURL=") && this.root.removeChild(FC)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), GC && kC && this.isMap()) return this.generateMap();
          {
            let CC = "";
            return this.stringify(this.root, (FC => {
              CC += FC
            })), [CC]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let CC = this.previous()[0].consumer();
            CC.file = this.outputFile(), this.map = FC.fromSourceMap(CC, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new FC({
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
          this.css = "", this.map = new FC({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let CC, zC, IC = 1,
            wC = 1,
            cC = "<no source>",
            gC = {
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
          this.stringify(this.root, ((FC, yC, kC) => {
            if (this.css += FC, yC && "end" !== kC && (gC.generated.line = IC, gC.generated.column = wC - 1, yC.source && yC.source.start ? (gC.source = this.sourcePath(yC), gC.original.line = yC.source.start.line, gC.original.column = yC.source.start.column - 1, this.map.addMapping(gC)) : (gC.source = cC, gC.original.line = 1, gC.original.column = 0, this.map.addMapping(gC))), CC = FC.match(/\n/g), CC ? (IC += CC.length, zC = FC.lastIndexOf("\n"), wC = FC.length - zC) : wC += FC.length, yC && "start" !== kC) {
              let CC = yC.parent || {
                raws: {}
              };
              ("decl" === yC.type || "atrule" === yC.type && !yC.nodes) && yC === CC.last && !CC.raws.semicolon || (yC.source && yC.source.end ? (gC.source = this.sourcePath(yC), gC.original.line = yC.source.end.line, gC.original.column = yC.source.end.column - 1, gC.generated.line = IC, gC.generated.column = wC - 2, this.map.addMapping(gC)) : (gC.source = cC, gC.original.line = 1, gC.original.column = 0, gC.generated.line = IC, gC.generated.column = wC - 1, this.map.addMapping(gC)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((CC => CC.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let CC = this.mapOpts.annotation;
          return ("undefined" === typeof CC || !0 === CC) && (!this.previous().length || this.previous().some((CC => CC.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((CC => CC.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(CC) {
          if (this.mapOpts.absolute) return CC;
          if (60 === CC.charCodeAt(0)) return CC;
          if (/^\w+:\/\//.test(CC)) return CC;
          let FC = this.memoizedPaths.get(CC);
          if (FC) return FC;
          let cC = this.opts.to ? zC(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (cC = zC(wC(cC, this.mapOpts.annotation)));
          let gC = IC(cC, CC);
          return this.memoizedPaths.set(CC, gC), gC
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((CC => {
              if (CC.source && CC.source.input.map) {
                let FC = CC.source.input.map;
                this.previousMaps.includes(FC) || this.previousMaps.push(FC)
              }
            }));
            else {
              let CC = new yC(this.originalCSS, this.opts);
              CC.map && this.previousMaps.push(CC.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let CC = {};
          if (this.root) this.root.walk((FC => {
            if (FC.source) {
              let zC = FC.source.input.from;
              if (zC && !CC[zC]) {
                CC[zC] = !0;
                let IC = this.usesFileUrls ? this.toFileUrl(zC) : this.toUrl(this.path(zC));
                this.map.setSourceContent(IC, FC.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let CC = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(CC, this.css)
          }
        }
        sourcePath(CC) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(CC.source.input.from) : this.toUrl(this.path(CC.source.input.from))
        }
        toBase64(CC) {
          return Buffer ? Buffer.from(CC).toString("base64") : window.btoa(unescape(encodeURIComponent(CC)))
        }
        toFileUrl(CC) {
          let FC = this.memoizedFileURLs.get(CC);
          if (FC) return FC;
          if (gC) {
            let FC = gC(CC).toString();
            return this.memoizedFileURLs.set(CC, FC), FC
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(CC) {
          let FC = this.memoizedURLs.get(CC);
          if (FC) return FC;
          "\\" === cC && (CC = CC.replace(/\\/g, "/"));
          let zC = encodeURI(CC).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(CC, zC), zC
        }
      }
    }

    function kc() {
      if (iw) return Nw;
      iw = 1;
      let CC = zc();
      class FC extends CC {
        constructor(CC) {
          super(CC), this.type = "comment"
        }
      }
      return Nw = FC, FC.default = FC, Nw
    }

    function Gc() {
      if (Jw) return tw;
      Jw = 1;
      let CC, FC, zC, IC, {
          isClean: wC,
          my: cC
        } = ow(),
        gC = Ic(),
        yC = kc(),
        kC = zc();

      function GC(CC) {
        return CC.map((CC => (CC.nodes && (CC.nodes = GC(CC.nodes)), delete CC.source, CC)))
      }

      function vC(CC) {
        if (CC[wC] = !1, CC.proxyOf.nodes)
          for (let FC of CC.proxyOf.nodes) vC(FC)
      }
      class pC extends kC {
        append() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          for (let IC of FC) {
            let CC = this.normalize(IC, this.last);
            for (let FC of CC) this.proxyOf.nodes.push(FC)
          }
          return this.markDirty(), this
        }
        cleanRaws(CC) {
          if (super.cleanRaws(CC), this.nodes)
            for (let FC of this.nodes) FC.cleanRaws(CC)
        }
        each(CC) {
          if (!this.proxyOf.nodes) return;
          let FC, zC, IC = this.getIterator();
          for (; this.indexes[IC] < this.proxyOf.nodes.length && (FC = this.indexes[IC], zC = CC(this.proxyOf.nodes[FC], FC), !1 !== zC);) this.indexes[IC] += 1;
          return delete this.indexes[IC], zC
        }
        every(CC) {
          return this.nodes.every(CC)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let CC = this.lastEach;
          return this.indexes[CC] = 0, CC
        }
        getProxyProcessor() {
          return {
            get: (CC, FC) => "proxyOf" === FC ? CC : CC[FC] ? "each" === FC || "string" === typeof FC && FC.startsWith("walk") ? function() {
              for (var zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
              return CC[FC](...IC.map((CC => "function" === typeof CC ? (FC, zC) => CC(FC.toProxy(), zC) : CC)))
            } : "every" === FC || "some" === FC ? zC => CC[FC]((function(CC) {
              for (var FC = arguments.length, IC = new Array(FC > 1 ? FC - 1 : 0), wC = 1; wC < FC; wC++) IC[wC - 1] = arguments[wC];
              return zC(CC.toProxy(), ...IC)
            })) : "root" === FC ? () => CC.root().toProxy() : "nodes" === FC ? CC.nodes.map((CC => CC.toProxy())) : "first" === FC || "last" === FC ? CC[FC].toProxy() : CC[FC] : CC[FC],
            set: (CC, FC, zC) => (CC[FC] === zC || (CC[FC] = zC, "name" !== FC && "params" !== FC && "selector" !== FC || CC.markDirty()), !0)
          }
        }
        index(CC) {
          return "number" === typeof CC ? CC : (CC.proxyOf && (CC = CC.proxyOf), this.proxyOf.nodes.indexOf(CC))
        }
        insertAfter(CC, FC) {
          let zC, IC = this.index(CC),
            wC = this.normalize(FC, this.proxyOf.nodes[IC]).reverse();
          IC = this.index(CC);
          for (let cC of wC) this.proxyOf.nodes.splice(IC + 1, 0, cC);
          for (let cC in this.indexes) zC = this.indexes[cC], IC < zC && (this.indexes[cC] = zC + wC.length);
          return this.markDirty(), this
        }
        insertBefore(CC, FC) {
          let zC, IC = this.index(CC),
            wC = 0 === IC && "prepend",
            cC = this.normalize(FC, this.proxyOf.nodes[IC], wC).reverse();
          IC = this.index(CC);
          for (let gC of cC) this.proxyOf.nodes.splice(IC, 0, gC);
          for (let gC in this.indexes) zC = this.indexes[gC], IC <= zC && (this.indexes[gC] = zC + cC.length);
          return this.markDirty(), this
        }
        normalize(IC, kC) {
          if ("string" === typeof IC) IC = GC(CC(IC).nodes);
          else if ("undefined" === typeof IC) IC = [];
          else if (Array.isArray(IC)) {
            IC = IC.slice(0);
            for (let CC of IC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if ("root" === IC.type && "document" !== this.type) {
            IC = IC.nodes.slice(0);
            for (let CC of IC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if (IC.type) IC = [IC];
          else if (IC.prop) {
            if ("undefined" === typeof IC.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof IC.value && (IC.value = String(IC.value)), IC = [new gC(IC)]
          } else if (IC.selector) IC = [new FC(IC)];
          else if (IC.name) IC = [new zC(IC)];
          else {
            if (!IC.text) throw new Error("Unknown node type in node creation");
            IC = [new yC(IC)]
          }
          return IC.map((CC => (CC[cC] || pC.rebuild(CC), (CC = CC.proxyOf).parent && CC.parent.removeChild(CC), CC[wC] && vC(CC), "undefined" === typeof CC.raws.before && kC && "undefined" !== typeof kC.raws.before && (CC.raws.before = kC.raws.before.replace(/\S/g, "")), CC.parent = this.proxyOf, CC)))
        }
        prepend() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          FC = FC.reverse();
          for (let IC of FC) {
            let CC = this.normalize(IC, this.first, "prepend").reverse();
            for (let FC of CC) this.proxyOf.nodes.unshift(FC);
            for (let FC in this.indexes) this.indexes[FC] = this.indexes[FC] + CC.length
          }
          return this.markDirty(), this
        }
        push(CC) {
          return CC.parent = this, this.proxyOf.nodes.push(CC), this
        }
        removeAll() {
          for (let CC of this.proxyOf.nodes) CC.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(CC) {
          let FC;
          CC = this.index(CC), this.proxyOf.nodes[CC].parent = void 0, this.proxyOf.nodes.splice(CC, 1);
          for (let zC in this.indexes) FC = this.indexes[zC], FC >= CC && (this.indexes[zC] = FC - 1);
          return this.markDirty(), this
        }
        replaceValues(CC, FC, zC) {
          return zC || (zC = FC, FC = {}), this.walkDecls((IC => {
            FC.props && !FC.props.includes(IC.prop) || FC.fast && !IC.value.includes(FC.fast) || (IC.value = IC.value.replace(CC, zC))
          })), this.markDirty(), this
        }
        some(CC) {
          return this.nodes.some(CC)
        }
        walk(CC) {
          return this.each(((FC, zC) => {
            let IC;
            try {
              IC = CC(FC, zC)
            } catch (wC) {
              throw FC.addToError(wC)
            }
            return !1 !== IC && FC.walk && (IC = FC.walk(CC)), IC
          }))
        }
        walkAtRules(CC, FC) {
          return FC ? CC instanceof RegExp ? this.walk(((zC, IC) => {
            if ("atrule" === zC.type && CC.test(zC.name)) return FC(zC, IC)
          })) : this.walk(((zC, IC) => {
            if ("atrule" === zC.type && zC.name === CC) return FC(zC, IC)
          })) : (FC = CC, this.walk(((CC, zC) => {
            if ("atrule" === CC.type) return FC(CC, zC)
          })))
        }
        walkComments(CC) {
          return this.walk(((FC, zC) => {
            if ("comment" === FC.type) return CC(FC, zC)
          }))
        }
        walkDecls(CC, FC) {
          return FC ? CC instanceof RegExp ? this.walk(((zC, IC) => {
            if ("decl" === zC.type && CC.test(zC.prop)) return FC(zC, IC)
          })) : this.walk(((zC, IC) => {
            if ("decl" === zC.type && zC.prop === CC) return FC(zC, IC)
          })) : (FC = CC, this.walk(((CC, zC) => {
            if ("decl" === CC.type) return FC(CC, zC)
          })))
        }
        walkRules(CC, FC) {
          return FC ? CC instanceof RegExp ? this.walk(((zC, IC) => {
            if ("rule" === zC.type && CC.test(zC.selector)) return FC(zC, IC)
          })) : this.walk(((zC, IC) => {
            if ("rule" === zC.type && zC.selector === CC) return FC(zC, IC)
          })) : (FC = CC, this.walk(((CC, zC) => {
            if ("rule" === CC.type) return FC(CC, zC)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return pC.registerParse = FC => {
        CC = FC
      }, pC.registerRule = CC => {
        FC = CC
      }, pC.registerAtRule = CC => {
        zC = CC
      }, pC.registerRoot = CC => {
        IC = CC
      }, tw = pC, pC.default = pC, pC.rebuild = CC => {
        "atrule" === CC.type ? Object.setPrototypeOf(CC, zC.prototype) : "rule" === CC.type ? Object.setPrototypeOf(CC, FC.prototype) : "decl" === CC.type ? Object.setPrototypeOf(CC, gC.prototype) : "comment" === CC.type ? Object.setPrototypeOf(CC, yC.prototype) : "root" === CC.type && Object.setPrototypeOf(CC, IC.prototype), CC[cC] = !0, CC.nodes && CC.nodes.forEach((CC => {
          pC.rebuild(CC)
        }))
      }, tw
    }

    function vc() {
      if (Uw) return fw;
      Uw = 1;
      let CC, FC, zC = Gc();
      class IC extends zC {
        constructor(CC) {
          super({
            type: "document",
            ...CC
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new FC, this, zC).stringify()
        }
      }
      return IC.registerLazyResult = FC => {
        CC = FC
      }, IC.registerProcessor = CC => {
        FC = CC
      }, fw = IC, IC.default = IC, fw
    }

    function pc() {
      if (Pw) return Sw;
      Pw = 1;
      let CC = {};
      return Sw = function(FC) {
        CC[FC] || (CC[FC] = !0, "undefined" !== typeof console && console.warn && console.warn(FC))
      }
    }

    function nc() {
      if (Vw) return Ww;
      Vw = 1;
      class CC {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = CC, FC.node && FC.node.source) {
            let CC = FC.node.rangeBy(FC);
            this.line = CC.start.line, this.column = CC.start.column, this.endLine = CC.end.line, this.endColumn = CC.end.column
          }
          for (let zC in FC) this[zC] = FC[zC]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Ww = CC, CC.default = CC, Ww
    }

    function Mc() {
      if (Hw) return aw;
      Hw = 1;
      let CC = nc();
      class FC {
        constructor(CC, FC, zC) {
          this.processor = CC, this.messages = [], this.root = FC, this.opts = zC, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(FC) {
          let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          zC.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (zC.plugin = this.lastPlugin.postcssPlugin);
          let IC = new CC(FC, zC);
          return this.messages.push(IC), IC
        }
        warnings() {
          return this.messages.filter((CC => "warning" === CC.type))
        }
        get content() {
          return this.css
        }
      }
      return aw = FC, FC.default = FC, aw
    }

    function Nc() {
      if (Ow) return Rw;
      Ow = 1;
      const CC = "'".charCodeAt(0),
        FC = '"'.charCodeAt(0),
        zC = "\\".charCodeAt(0),
        IC = "/".charCodeAt(0),
        wC = "\n".charCodeAt(0),
        cC = " ".charCodeAt(0),
        gC = "\f".charCodeAt(0),
        yC = "\t".charCodeAt(0),
        kC = "\r".charCodeAt(0),
        GC = "[".charCodeAt(0),
        vC = "]".charCodeAt(0),
        pC = "(".charCodeAt(0),
        nC = ")".charCodeAt(0),
        MC = "{".charCodeAt(0),
        NC = "}".charCodeAt(0),
        iC = ";".charCodeAt(0),
        tC = "*".charCodeAt(0),
        JC = ":".charCodeAt(0),
        fC = "@".charCodeAt(0),
        UC = /[\t\n\f\r "#'()/;[\\\]{}]/g,
        SC = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
        PC = /.[\r\n"'(/\\]/,
        WC = /[\da-f]/i;
      return Rw = function(VC) {
        let aC, HC, RC, OC, bC, xC, ZC, EC, QC, DC, uC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qC = VC.css.valueOf(),
          dC = uC.ignoreErrors,
          hC = qC.length,
          TC = 0,
          BC = [],
          XC = [];

        function mC(CC) {
          throw VC.error("Unclosed " + CC, TC)
        }
        return {
          back: function(CC) {
            XC.push(CC)
          },
          endOfFile: function() {
            return 0 === XC.length && TC >= hC
          },
          nextToken: function(VC) {
            if (XC.length) return XC.pop();
            if (TC >= hC) return;
            let uC = !!VC && VC.ignoreUnclosed;
            switch (aC = qC.charCodeAt(TC), aC) {
              case wC:
              case cC:
              case yC:
              case kC:
              case gC:
                HC = TC;
                do {
                  HC += 1, aC = qC.charCodeAt(HC)
                } while (aC === cC || aC === wC || aC === yC || aC === kC || aC === gC);
                DC = ["space", qC.slice(TC, HC)], TC = HC - 1;
                break;
              case GC:
              case vC:
              case MC:
              case NC:
              case JC:
              case iC:
              case nC: {
                let CC = String.fromCharCode(aC);
                DC = [CC, CC, TC];
                break
              }
              case pC:
                if (EC = BC.length ? BC.pop()[1] : "", QC = qC.charCodeAt(TC + 1), "url" === EC && QC !== CC && QC !== FC && QC !== cC && QC !== wC && QC !== yC && QC !== gC && QC !== kC) {
                  HC = TC;
                  do {
                    if (xC = !1, HC = qC.indexOf(")", HC + 1), -1 === HC) {
                      if (dC || uC) {
                        HC = TC;
                        break
                      }
                      mC("bracket")
                    }
                    for (ZC = HC; qC.charCodeAt(ZC - 1) === zC;) ZC -= 1, xC = !xC
                  } while (xC);
                  DC = ["brackets", qC.slice(TC, HC + 1), TC, HC], TC = HC
                } else HC = qC.indexOf(")", TC + 1), OC = qC.slice(TC, HC + 1), -1 === HC || PC.test(OC) ? DC = ["(", "(", TC] : (DC = ["brackets", OC, TC, HC], TC = HC);
                break;
              case CC:
              case FC:
                RC = aC === CC ? "'" : '"', HC = TC;
                do {
                  if (xC = !1, HC = qC.indexOf(RC, HC + 1), -1 === HC) {
                    if (dC || uC) {
                      HC = TC + 1;
                      break
                    }
                    mC("string")
                  }
                  for (ZC = HC; qC.charCodeAt(ZC - 1) === zC;) ZC -= 1, xC = !xC
                } while (xC);
                DC = ["string", qC.slice(TC, HC + 1), TC, HC], TC = HC;
                break;
              case fC:
                UC.lastIndex = TC + 1, UC.test(qC), HC = 0 === UC.lastIndex ? qC.length - 1 : UC.lastIndex - 2, DC = ["at-word", qC.slice(TC, HC + 1), TC, HC], TC = HC;
                break;
              case zC:
                for (HC = TC, bC = !0; qC.charCodeAt(HC + 1) === zC;) HC += 1, bC = !bC;
                if (aC = qC.charCodeAt(HC + 1), bC && aC !== IC && aC !== cC && aC !== wC && aC !== yC && aC !== kC && aC !== gC && (HC += 1, WC.test(qC.charAt(HC)))) {
                  for (; WC.test(qC.charAt(HC + 1));) HC += 1;
                  qC.charCodeAt(HC + 1) === cC && (HC += 1)
                }
                DC = ["word", qC.slice(TC, HC + 1), TC, HC], TC = HC;
                break;
              default:
                aC === IC && qC.charCodeAt(TC + 1) === tC ? (HC = qC.indexOf("*/", TC + 2) + 1, 0 === HC && (dC || uC ? HC = qC.length : mC("comment")), DC = ["comment", qC.slice(TC, HC + 1), TC, HC], TC = HC) : (SC.lastIndex = TC + 1, SC.test(qC), HC = 0 === SC.lastIndex ? qC.length - 1 : SC.lastIndex - 2, DC = ["word", qC.slice(TC, HC + 1), TC, HC], BC.push(DC), TC = HC)
            }
            return TC++, DC
          },
          position: function() {
            return TC
          }
        }
      }, Rw
    }

    function ic() {
      if (xw) return bw;
      xw = 1;
      let CC = Gc();
      class FC extends CC {
        constructor(CC) {
          super(CC), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return bw = FC, FC.default = FC, CC.registerAtRule(FC), bw
    }

    function tc() {
      if (Ew) return Zw;
      Ew = 1;
      let CC, FC, zC = Gc();
      class IC extends zC {
        constructor(CC) {
          super(CC), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(CC, FC, zC) {
          let IC = super.normalize(CC);
          if (FC)
            if ("prepend" === zC) this.nodes.length > 1 ? FC.raws.before = this.nodes[1].raws.before : delete FC.raws.before;
            else if (this.first !== FC)
            for (let wC of IC) wC.raws.before = FC.raws.before;
          return IC
        }
        removeChild(CC, FC) {
          let zC = this.index(CC);
          return !FC && 0 === zC && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[zC].raws.before), super.removeChild(CC)
        }
        toResult() {
          let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new FC, this, zC).stringify()
        }
      }
      return IC.registerLazyResult = FC => {
        CC = FC
      }, IC.registerProcessor = CC => {
        FC = CC
      }, Zw = IC, IC.default = IC, zC.registerRoot(IC), Zw
    }

    function Jc() {
      if (Dw) return Qw;
      Dw = 1;
      let CC = {
        comma: FC => CC.split(FC, [","], !0),
        space: FC => CC.split(FC, [" ", "\n", "\t"]),
        split(CC, FC, zC) {
          let IC = [],
            wC = "",
            cC = !1,
            gC = 0,
            yC = !1,
            kC = "",
            GC = !1;
          for (let vC of CC) GC ? GC = !1 : "\\" === vC ? GC = !0 : yC ? vC === kC && (yC = !1) : '"' === vC || "'" === vC ? (yC = !0, kC = vC) : "(" === vC ? gC += 1 : ")" === vC ? gC > 0 && (gC -= 1) : 0 === gC && FC.includes(vC) && (cC = !0), cC ? ("" !== wC && IC.push(wC.trim()), wC = "", cC = !1) : wC += vC;
          return (zC || "" !== wC) && IC.push(wC.trim()), IC
        }
      };
      return Qw = CC, CC.default = CC, Qw
    }

    function fc() {
      if (qw) return uw;
      qw = 1;
      let CC = Gc(),
        FC = Jc();
      class zC extends CC {
        constructor(CC) {
          super(CC), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return FC.comma(this.selector)
        }
        set selectors(CC) {
          let FC = this.selector ? this.selector.match(/,\s*/) : null,
            zC = FC ? FC[0] : "," + this.raw("between", "beforeOpen");
          this.selector = CC.join(zC)
        }
      }
      return uw = zC, zC.default = zC, CC.registerRule(zC), uw
    }

    function Uc() {
      if (hw) return dw;
      hw = 1;
      let CC = Ic(),
        FC = Nc(),
        zC = kc(),
        IC = ic(),
        wC = tc(),
        cC = fc();
      const gC = {
        empty: !0,
        space: !0
      };

      function yC(CC) {
        for (let FC = CC.length - 1; FC >= 0; FC--) {
          let zC = CC[FC],
            IC = zC[3] || zC[2];
          if (IC) return IC
        }
      }
      return dw = class {
        constructor(CC) {
          this.input = CC, this.root = new wC, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: CC,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(CC) {
          let FC, zC, wC, cC = new IC;
          cC.name = CC[1].slice(1), "" === cC.name && this.unnamedAtrule(cC, CC), this.init(cC, CC[2]);
          let gC = !1,
            yC = !1,
            kC = [],
            GC = [];
          for (; !this.tokenizer.endOfFile();) {
            if (FC = (CC = this.tokenizer.nextToken())[0], "(" === FC || "[" === FC ? GC.push("(" === FC ? ")" : "]") : "{" === FC && GC.length > 0 ? GC.push("}") : FC === GC[GC.length - 1] && GC.pop(), 0 === GC.length) {
              if (";" === FC) {
                cC.source.end = this.wW(CC[2]), cC.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === FC) {
                yC = !0;
                break
              }
              if ("}" === FC) {
                if (kC.length > 0) {
                  for (wC = kC.length - 1, zC = kC[wC]; zC && "space" === zC[0];) zC = kC[--wC];
                  zC && (cC.source.end = this.wW(zC[3] || zC[2]), cC.source.end.offset++)
                }
                this.end(CC);
                break
              }
              kC.push(CC)
            } else kC.push(CC);
            if (this.tokenizer.endOfFile()) {
              gC = !0;
              break
            }
          }
          cC.raws.between = this.spacesAndCommentsFromEnd(kC), kC.length ? (cC.raws.afterName = this.spacesAndCommentsFromStart(kC), this.raw(cC, "params", kC), gC && (CC = kC[kC.length - 1], cC.source.end = this.wW(CC[3] || CC[2]), cC.source.end.offset++, this.spaces = cC.raws.between, cC.raws.between = "")) : (cC.raws.afterName = "", cC.params = ""), yC && (cC.nodes = [], this.current = cC)
        }
        checkMissedSemicolon(CC) {
          let FC = this.colon(CC);
          if (!1 === FC) return;
          let zC, IC = 0;
          for (let wC = FC - 1; wC >= 0 && (zC = CC[wC], "space" === zC[0] || (IC += 1, 2 !== IC)); wC--);
          throw this.input.error("Missed semicolon", "word" === zC[0] ? zC[3] + 1 : zC[2])
        }
        colon(CC) {
          let FC, zC, IC, wC = 0;
          for (let [cC, gC] of CC.entries()) {
            if (FC = gC, zC = FC[0], "(" === zC && (wC += 1), ")" === zC && (wC -= 1), 0 === wC && ":" === zC) {
              if (IC) {
                if ("word" === IC[0] && "progid" === IC[1]) continue;
                return cC
              }
              this.doubleColon(FC)
            }
            IC = FC
          }
          return !1
        }
        comment(CC) {
          let FC = new zC;
          this.init(FC, CC[2]), FC.source.end = this.wW(CC[3] || CC[2]), FC.source.end.offset++;
          let IC = CC[1].slice(2, -2);
          if (/^\s*$/.test(IC)) FC.text = "", FC.raws.left = IC, FC.raws.right = "";
          else {
            let CC = IC.match(/^(\s*)([^]*\S)(\s*)$/);
            FC.text = CC[2], FC.raws.left = CC[1], FC.raws.right = CC[3]
          }
        }
        createTokenizer() {
          this.tokenizer = FC(this.input)
        }
        decl(FC, zC) {
          let IC = new CC;
          this.init(IC, FC[0][2]);
          let wC, cC = FC[FC.length - 1];
          for (";" === cC[0] && (this.semicolon = !0, FC.pop()), IC.source.end = this.wW(cC[3] || cC[2] || yC(FC)), IC.source.end.offset++;
            "word" !== FC[0][0];) 1 === FC.length && this.unknownWord(FC), IC.raws.before += FC.shift()[1];
          for (IC.source.start = this.wW(FC[0][2]), IC.prop = ""; FC.length;) {
            let CC = FC[0][0];
            if (":" === CC || "space" === CC || "comment" === CC) break;
            IC.prop += FC.shift()[1]
          }
          for (IC.raws.between = ""; FC.length;) {
            if (wC = FC.shift(), ":" === wC[0]) {
              IC.raws.between += wC[1];
              break
            }
            "word" === wC[0] && /\w/.test(wC[1]) && this.unknownWord([wC]), IC.raws.between += wC[1]
          }
          "_" !== IC.prop[0] && "*" !== IC.prop[0] || (IC.raws.before += IC.prop[0], IC.prop = IC.prop.slice(1));
          let gC, kC = [];
          for (; FC.length && (gC = FC[0][0], "space" === gC || "comment" === gC);) kC.push(FC.shift());
          this.precheckMissedSemicolon(FC);
          for (let CC = FC.length - 1; CC >= 0; CC--) {
            if (wC = FC[CC], "!important" === wC[1].toLowerCase()) {
              IC.important = !0;
              let zC = this.stringFrom(FC, CC);
              zC = this.spacesFromEnd(FC) + zC, " !important" !== zC && (IC.raws.important = zC);
              break
            }
            if ("important" === wC[1].toLowerCase()) {
              let zC = FC.slice(0),
                wC = "";
              for (let FC = CC; FC > 0; FC--) {
                let CC = zC[FC][0];
                if (0 === wC.trim().indexOf("!") && "space" !== CC) break;
                wC = zC.pop()[1] + wC
              }
              0 === wC.trim().indexOf("!") && (IC.important = !0, IC.raws.important = wC, FC = zC)
            }
            if ("space" !== wC[0] && "comment" !== wC[0]) break
          }
          FC.some((CC => "space" !== CC[0] && "comment" !== CC[0])) && (IC.raws.between += kC.map((CC => CC[1])).join(""), kC = []), this.raw(IC, "value", kC.concat(FC), zC), IC.value.includes(":") && !zC && this.checkMissedSemicolon(FC)
        }
        doubleColon(CC) {
          throw this.input.error("Double colon", {
            offset: CC[2]
          }, {
            offset: CC[2] + CC[1].length
          })
        }
        emptyRule(CC) {
          let FC = new cC;
          this.init(FC, CC[2]), FC.selector = "", FC.raws.between = "", this.current = FC
        }
        end(CC) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wW(CC[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(CC)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wW(this.tokenizer.position())
        }
        freeSemicolon(CC) {
          if (this.spaces += CC[1], this.current.nodes) {
            let CC = this.current.nodes[this.current.nodes.length - 1];
            CC && "rule" === CC.type && !CC.raws.ownSemicolon && (CC.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wW(CC) {
          let FC = this.input.fromOffset(CC);
          return {
            column: FC.col,
            line: FC.line,
            offset: CC
          }
        }
        init(CC, FC) {
          this.current.push(CC), CC.source = {
            input: this.input,
            start: this.wW(FC)
          }, CC.raws.before = this.spaces, this.spaces = "", "comment" !== CC.type && (this.semicolon = !1)
        }
        other(CC) {
          let FC = !1,
            zC = null,
            IC = !1,
            wC = null,
            cC = [],
            gC = CC[1].startsWith("--"),
            yC = [],
            kC = CC;
          for (; kC;) {
            if (zC = kC[0], yC.push(kC), "(" === zC || "[" === zC) wC || (wC = kC), cC.push("(" === zC ? ")" : "]");
            else if (gC && IC && "{" === zC) wC || (wC = kC), cC.push("}");
            else if (0 === cC.length) {
              if (";" === zC) {
                if (IC) return void this.decl(yC, gC);
                break
              }
              if ("{" === zC) return void this.rule(yC);
              if ("}" === zC) {
                this.tokenizer.back(yC.pop()), FC = !0;
                break
              }
              ":" === zC && (IC = !0)
            } else zC === cC[cC.length - 1] && (cC.pop(), 0 === cC.length && (wC = null));
            kC = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (FC = !0), cC.length > 0 && this.unclosedBracket(wC), FC && IC) {
            if (!gC)
              for (; yC.length && (kC = yC[yC.length - 1][0], "space" === kC || "comment" === kC);) this.tokenizer.back(yC.pop());
            this.decl(yC, gC)
          } else this.unknownWord(yC)
        }
        parse() {
          let CC;
          for (; !this.tokenizer.endOfFile();) switch (CC = this.tokenizer.nextToken(), CC[0]) {
            case "space":
              this.spaces += CC[1];
              break;
            case ";":
              this.freeSemicolon(CC);
              break;
            case "}":
              this.end(CC);
              break;
            case "comment":
              this.comment(CC);
              break;
            case "at-word":
              this.atrule(CC);
              break;
            case "{":
              this.emptyRule(CC);
              break;
            default:
              this.other(CC)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(CC, FC, zC, IC) {
          let wC, cC, yC, kC, GC = zC.length,
            vC = "",
            pC = !0;
          for (let nC = 0; nC < GC; nC += 1) wC = zC[nC], cC = wC[0], "space" !== cC || nC !== GC - 1 || IC ? "comment" === cC ? (kC = zC[nC - 1] ? zC[nC - 1][0] : "empty", yC = zC[nC + 1] ? zC[nC + 1][0] : "empty", gC[kC] || gC[yC] || "," === vC.slice(-1) ? pC = !1 : vC += wC[1]) : vC += wC[1] : pC = !1;
          if (!pC) {
            let IC = zC.reduce(((CC, FC) => CC + FC[1]), "");
            CC.raws[FC] = {
              raw: IC,
              value: vC
            }
          }
          CC[FC] = vC
        }
        rule(CC) {
          CC.pop();
          let FC = new cC;
          this.init(FC, CC[0][2]), FC.raws.between = this.spacesAndCommentsFromEnd(CC), this.raw(FC, "selector", CC), this.current = FC
        }
        spacesAndCommentsFromEnd(CC) {
          let FC, zC = "";
          for (; CC.length && (FC = CC[CC.length - 1][0], "space" === FC || "comment" === FC);) zC = CC.pop()[1] + zC;
          return zC
        }
        spacesAndCommentsFromStart(CC) {
          let FC, zC = "";
          for (; CC.length && (FC = CC[0][0], "space" === FC || "comment" === FC);) zC += CC.shift()[1];
          return zC
        }
        spacesFromEnd(CC) {
          let FC, zC = "";
          for (; CC.length && (FC = CC[CC.length - 1][0], "space" === FC);) zC = CC.pop()[1] + zC;
          return zC
        }
        stringFrom(CC, FC) {
          let zC = "";
          for (let IC = FC; IC < CC.length; IC++) zC += CC[IC][1];
          return CC.splice(FC, CC.length - FC), zC
        }
        unclosedBlock() {
          let CC = this.current.source.start;
          throw this.input.error("Unclosed block", CC.line, CC.column)
        }
        unclosedBracket(CC) {
          throw this.input.error("Unclosed bracket", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unexpectedClose(CC) {
          throw this.input.error("Unexpected }", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unknownWord(CC) {
          throw this.input.error("Unknown word", {
            offset: CC[0][2]
          }, {
            offset: CC[0][2] + CC[0][1].length
          })
        }
        unnamedAtrule(CC, FC) {
          throw this.input.error("At-rule without name", {
            offset: FC[2]
          }, {
            offset: FC[2] + FC[1].length
          })
        }
      }
    }

    function Sc() {
      if (Bw) return Tw;
      Bw = 1;
      let CC = Gc(),
        FC = Uc(),
        zC = gc();

      function IC(CC, IC) {
        let wC = new zC(CC, IC),
          cC = new FC(wC);
        try {
          cC.parse()
        } catch (gC) {
          throw gC
        }
        return cC.root
      }
      return Tw = IC, IC.default = IC, CC.registerParse(IC), Tw
    }

    function Pc() {
      if (mw) return Xw;
      mw = 1;
      let {
        isClean: CC,
        my: FC
      } = ow(), zC = yc(), IC = Fc(), wC = Gc(), cC = vc(), gC = (pc(), Mc()), yC = Sc(), kC = tc();
      const GC = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        vC = {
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
        pC = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function nC(CC) {
        return "object" === typeof CC && "function" === typeof CC.then
      }

      function MC(CC) {
        let FC = !1,
          zC = GC[CC.type];
        return "decl" === CC.type ? FC = CC.prop.toLowerCase() : "atrule" === CC.type && (FC = CC.name.toLowerCase()), FC && CC.append ? [zC, zC + "-" + FC, 0, zC + "Exit", zC + "Exit-" + FC] : FC ? [zC, zC + "-" + FC, zC + "Exit", zC + "Exit-" + FC] : CC.append ? [zC, 0, zC + "Exit"] : [zC, zC + "Exit"]
      }

      function NC(CC) {
        let FC;
        return FC = "document" === CC.type ? ["Document", 0, "DocumentExit"] : "root" === CC.type ? ["Root", 0, "RootExit"] : MC(CC), {
          eventIndex: 0,
          events: FC,
          iterator: 0,
          node: CC,
          visitorIndex: 0,
          visitors: []
        }
      }

      function iC(FC) {
        return FC[CC] = !1, FC.nodes && FC.nodes.forEach((CC => iC(CC))), FC
      }
      let tC = {};
      class JC {
        constructor(CC, zC, IC) {
          let cC;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof zC || null === zC || "root" !== zC.type && "document" !== zC.type)
            if (zC instanceof JC || zC instanceof gC) cC = iC(zC.root), zC.map && ("undefined" === typeof IC.map && (IC.map = {}), IC.map.inline || (IC.map.inline = !1), IC.map.prev = zC.map);
            else {
              let CC = yC;
              IC.syntax && (CC = IC.syntax.parse), IC.parser && (CC = IC.parser), CC.parse && (CC = CC.parse);
              try {
                cC = CC(zC, IC)
              } catch (kC) {
                this.processed = !0, this.error = kC
              }
              cC && !cC[FC] && wC.rebuild(cC)
            }
          else cC = iC(zC);
          this.result = new gC(CC, cC, IC), this.helpers = {
            ...tC,
            postcss: tC,
            result: this.result
          }, this.plugins = this.processor.plugins.map((CC => "object" === typeof CC && CC.prepare ? {
            ...CC,
            ...CC.prepare(this.result)
          } : CC))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (CC) {
          return this.async().catch(CC)
        } finally(CC) {
          return this.async().then(CC, CC)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(CC, FC) {
          let zC = this.result.lastPlugin;
          try {
            FC && FC.addToError(CC), this.error = CC, "CssSyntaxError" !== CC.name || CC.plugin ? zC.postcssVersion : (CC.plugin = zC.postcssPlugin, CC.setMessage())
          } catch (IC) {
            console && console.error && console.error(IC)
          }
          return CC
        }
        prepareVisitors() {
          this.listeners = {};
          let CC = (CC, FC, zC) => {
            this.listeners[FC] || (this.listeners[FC] = []), this.listeners[FC].push([CC, zC])
          };
          for (let FC of this.plugins)
            if ("object" === typeof FC)
              for (let zC in FC) {
                if (!vC[zC] && /^[A-Z]/.test(zC)) throw new Error(`Unknown event ${zC} in ${FC.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!pC[zC])
                  if ("object" === typeof FC[zC])
                    for (let IC in FC[zC]) CC(FC, "*" === IC ? zC : zC + "-" + IC.toLowerCase(), FC[zC][IC]);
                  else "function" === typeof FC[zC] && CC(FC, zC, FC[zC])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let CC = 0; CC < this.plugins.length; CC++) {
            let zC = this.plugins[CC],
              IC = this.runOnRoot(zC);
            if (nC(IC)) try {
              await IC
            } catch (FC) {
              throw this.handleError(FC)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let FC = this.result.root;
            for (; !FC[CC];) {
              FC[CC] = !0;
              let IC = [NC(FC)];
              for (; IC.length > 0;) {
                let CC = this.visitTick(IC);
                if (nC(CC)) try {
                  await CC
                } catch (zC) {
                  let CC = IC[IC.length - 1].node;
                  throw this.handleError(zC, CC)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [CC, IC] of this.listeners.OnceExit) {
                this.result.lastPlugin = CC;
                try {
                  if ("document" === FC.type) {
                    let CC = FC.nodes.map((CC => IC(CC, this.helpers)));
                    await Promise.all(CC)
                  } else await IC(FC, this.helpers)
                } catch (zC) {
                  throw this.handleError(zC)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(CC) {
          this.result.lastPlugin = CC;
          try {
            if ("object" === typeof CC && CC.Once) {
              if ("document" === this.result.root.type) {
                let FC = this.result.root.nodes.map((FC => CC.Once(FC, this.helpers)));
                return nC(FC[0]) ? Promise.all(FC) : FC
              }
              return CC.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof CC) return CC(this.result.root, this.result)
          } catch (FC) {
            throw this.handleError(FC)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let CC = this.result.opts,
            FC = IC;
          CC.syntax && (FC = CC.syntax.stringify), CC.stringifier && (FC = CC.stringifier), FC.stringify && (FC = FC.stringify);
          let wC = new zC(FC, this.result.root, this.result.opts).generate();
          return this.result.css = wC[0], this.result.map = wC[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let CC of this.plugins) {
            if (nC(this.runOnRoot(CC))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let FC = this.result.root;
            for (; !FC[CC];) FC[CC] = !0, this.walkSync(FC);
            if (this.listeners.OnceExit)
              if ("document" === FC.type)
                for (let CC of FC.nodes) this.visitSync(this.listeners.OnceExit, CC);
              else this.visitSync(this.listeners.OnceExit, FC)
          }
          return this.result
        }
        then(CC, FC) {
          return this.async().then(CC, FC)
        }
        toString() {
          return this.css
        }
        visitSync(CC, FC) {
          for (let [IC, wC] of CC) {
            let CC;
            this.result.lastPlugin = IC;
            try {
              CC = wC(FC, this.helpers)
            } catch (zC) {
              throw this.handleError(zC, FC.proxyOf)
            }
            if ("root" !== FC.type && "document" !== FC.type && !FC.parent) return !0;
            if (nC(CC)) throw this.getAsyncError()
          }
        }
        visitTick(FC) {
          let zC = FC[FC.length - 1],
            {
              node: IC,
              visitors: wC
            } = zC;
          if ("root" !== IC.type && "document" !== IC.type && !IC.parent) return void FC.pop();
          if (wC.length > 0 && zC.visitorIndex < wC.length) {
            let [CC, FC] = wC[zC.visitorIndex];
            zC.visitorIndex += 1, zC.visitorIndex === wC.length && (zC.visitors = [], zC.visitorIndex = 0), this.result.lastPlugin = CC;
            try {
              return FC(IC.toProxy(), this.helpers)
            } catch (gC) {
              throw this.handleError(gC, IC)
            }
          }
          if (0 !== zC.iterator) {
            let wC, cC = zC.iterator;
            for (; wC = IC.nodes[IC.indexes[cC]];)
              if (IC.indexes[cC] += 1, !wC[CC]) return wC[CC] = !0, void FC.push(NC(wC));
            zC.iterator = 0, delete IC.indexes[cC]
          }
          let cC = zC.events;
          for (; zC.eventIndex < cC.length;) {
            let FC = cC[zC.eventIndex];
            if (zC.eventIndex += 1, 0 === FC) return void(IC.nodes && IC.nodes.length && (IC[CC] = !0, zC.iterator = IC.getIterator()));
            if (this.listeners[FC]) return void(zC.visitors = this.listeners[FC])
          }
          FC.pop()
        }
        walkSync(FC) {
          FC[CC] = !0;
          let zC = MC(FC);
          for (let IC of zC)
            if (0 === IC) FC.nodes && FC.each((FC => {
              FC[CC] || this.walkSync(FC)
            }));
            else {
              let CC = this.listeners[IC];
              if (CC && this.visitSync(CC, FC.toProxy())) return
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
      return JC.registerPostcss = CC => {
        tC = CC
      }, Xw = JC, JC.default = JC, kC.registerLazyResult(JC), cC.registerLazyResult(JC), Xw
    }

    function Wc() {
      if (lw) return Lw;
      lw = 1;
      let CC = yc(),
        FC = Fc(),
        zC = (pc(), Sc());
      const IC = Mc();
      class wC {
        constructor(zC, wC, cC) {
          let gC;
          wC = wC.toString(), this.stringified = !1, this._processor = zC, this._css = wC, this._opts = cC, this._map = void 0;
          let yC = FC;
          this.result = new IC(this._processor, gC, this._opts), this.result.css = wC;
          let kC = this;
          Object.defineProperty(this.result, "root", {
            get: () => kC.root
          });
          let GC = new CC(yC, gC, this._opts, wC);
          if (GC.isMap()) {
            let [CC, FC] = GC.generate();
            CC && (this.result.css = CC), FC && (this.result.map = FC)
          } else GC.clearAnnotation(), this.result.css = GC.css
        }
        async () {
          return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
        } catch (CC) {
          return this.async().catch(CC)
        } finally(CC) {
          return this.async().then(CC, CC)
        }
        sync() {
          if (this.error) throw this.error;
          return this.result
        }
        then(CC, FC) {
          return this.async().then(CC, FC)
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
          let CC, FC = zC;
          try {
            CC = FC(this._css, this._opts)
          } catch (IC) {
            this.error = IC
          }
          if (this.error) throw this.error;
          return this._root = CC, CC
        }
        get[Symbol.toStringTag]() {
          return "NoWorkResult"
        }
      }
      return Lw = wC, wC.default = wC, Lw
    }

    function Vc() {
      if (sw) return ew;
      sw = 1;
      let CC = Wc(),
        FC = Pc(),
        zC = vc(),
        IC = tc();
      class wC {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(CC)
        }
        normalize(CC) {
          let FC = [];
          for (let zC of CC)
            if (!0 === zC.postcss ? zC = zC() : zC.postcss && (zC = zC.postcss), "object" === typeof zC && Array.isArray(zC.plugins)) FC = FC.concat(zC.plugins);
            else if ("object" === typeof zC && zC.postcssPlugin) FC.push(zC);
          else if ("function" === typeof zC) FC.push(zC);
          else {
            if ("object" !== typeof zC || !zC.parse && !zC.stringify) throw new Error(zC + " is not a PostCSS plugin")
          }
          return FC
        }
        process(zC) {
          let IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || IC.parser || IC.stringifier || IC.syntax ? new FC(this, zC, IC) : new CC(this, zC, IC)
        }
        use(CC) {
          return this.plugins = this.plugins.concat(this.normalize([CC])), this
        }
      }
      return ew = wC, wC.default = wC, IC.registerProcessor(wC), zC.registerProcessor(wC), ew
    }

    function ac() {
      if (Kw) return jw;
      Kw = 1;
      let CC = Ic(),
        FC = cc(),
        zC = kc(),
        IC = ic(),
        wC = gc(),
        cC = tc(),
        gC = fc();

      function yC(kC, GC) {
        if (Array.isArray(kC)) return kC.map((CC => yC(CC)));
        let {
          inputs: vC,
          ...pC
        } = kC;
        if (vC) {
          GC = [];
          for (let CC of vC) {
            let zC = {
              ...CC,
              __proto__: wC.prototype
            };
            zC.map && (zC.map = {
              ...zC.map,
              __proto__: FC.prototype
            }), GC.push(zC)
          }
        }
        if (pC.nodes && (pC.nodes = kC.nodes.map((CC => yC(CC, GC)))), pC.source) {
          let {
            inputId: CC,
            ...FC
          } = pC.source;
          pC.source = FC, null != CC && (pC.source.input = GC[CC])
        }
        if ("root" === pC.type) return new cC(pC);
        if ("decl" === pC.type) return new CC(pC);
        if ("rule" === pC.type) return new gC(pC);
        if ("comment" === pC.type) return new zC(pC);
        if ("atrule" === pC.type) return new IC(pC);
        throw new Error("Unknown node type: " + kC.type)
      }
      return jw = yC, yC.default = yC, jw
    }
    const Hc = BI(function() {
      if (rw) return Yw;
      rw = 1;
      let CC = KI(),
        FC = Ic(),
        zC = Pc(),
        IC = Gc(),
        wC = Vc(),
        cC = Fc(),
        gC = ac(),
        yC = vc(),
        kC = nc(),
        GC = kc(),
        vC = ic(),
        pC = Mc(),
        nC = gc(),
        MC = Sc(),
        NC = Jc(),
        iC = fc(),
        tC = tc(),
        JC = zc();

      function fC() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return 1 === FC.length && Array.isArray(FC[0]) && (FC = FC[0]), new wC(FC)
      }
      return fC.plugin = function(CC, FC) {
        let zC, IC = !1;

        function cC() {
          console && console.warn && !IC && (IC = !0, console.warn(CC + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(CC + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let zC = FC(...arguments);
          return zC.postcssPlugin = CC, zC.postcssVersion = (new wC).version, zC
        }
        return Object.defineProperty(cC, "postcss", {
          get: () => (zC || (zC = cC()), zC)
        }), cC.process = function(CC, FC, zC) {
          return fC([cC(zC)]).process(CC, FC)
        }, cC
      }, fC.stringify = cC, fC.parse = MC, fC.fromJSON = gC, fC.list = NC, fC.comment = CC => new GC(CC), fC.atRule = CC => new vC(CC), fC.decl = CC => new FC(CC), fC.rule = CC => new iC(CC), fC.root = CC => new tC(CC), fC.document = CC => new yC(CC), fC.CssSyntaxError = CC, fC.Declaration = FC, fC.Container = IC, fC.Processor = wC, fC.Document = yC, fC.Comment = GC, fC.Warning = kC, fC.AtRule = vC, fC.Result = pC, fC.Input = nC, fC.Rule = iC, fC.Root = tC, fC.Node = JC, zC.registerPostcss(fC), Yw = fC, fC.default = fC, Yw
    }());
    Hc.stringify, Hc.fromJSON, Hc.plugin, Hc.parse, Hc.list, Hc.document, Hc.comment, Hc.atRule, Hc.rule, Hc.decl, Hc.root, Hc.CssSyntaxError, Hc.Declaration, Hc.Container, Hc.Processor, Hc.Document, Hc.Comment, Hc.Warning, Hc.AtRule, Hc.Result, Hc.Input, Hc.Rule, Hc.Root, Hc.Node;
    var Rc = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(Rc || {});

    function Oc(CC) {
      const FC = {},
        zC = /:(.+)/;
      return CC.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(CC) {
        if (CC) {
          const IC = CC.split(zC);
          IC.length > 1 && (FC[Ec(IC[0].trim())] = IC[1].trim())
        }
      })), FC
    }

    function bc(CC) {
      const FC = [];
      for (const zC in CC) {
        const IC = CC[zC];
        if ("string" !== typeof IC) continue;
        const wC = Dc(zC);
        FC.push(`${wC}: ${IC};`)
      }
      return FC.join(" ")
    }
    const xc = /-([a-z])/g,
      Zc = /^--[a-zA-Z0-9-]+$/,
      Ec = CC => Zc.test(CC) ? CC : CC.replace(xc, ((CC, FC) => FC ? FC.toUpperCase() : "")),
      Qc = /\B([A-Z])/g,
      Dc = CC => CC.replace(Qc, "-$1").toLowerCase();
    class uc {
      constructor() {
        uI(this, "parentElement", null), uI(this, "parentNode", null), uI(this, "ownerDocument"), uI(this, "firstChild", null), uI(this, "lastChild", null), uI(this, "previousSibling", null), uI(this, "nextSibling", null), uI(this, "ELEMENT_NODE", 1), uI(this, "TEXT_NODE", 3), uI(this, "nodeType"), uI(this, "nodeName"), uI(this, "RRNodeType")
      }
      get childNodes() {
        const CC = [];
        let FC = this.firstChild;
        for (; FC;) CC.push(FC), FC = FC.nextSibling;
        return CC
      }
      contains(CC) {
        if (!(CC instanceof uc)) return !1;
        if (CC.ownerDocument !== this.ownerDocument) return !1;
        if (CC === this) return !0;
        for (; CC.parentNode;) {
          if (CC.parentNode === this) return !0;
          CC = CC.parentNode
        }
        return !1
      }
      appendChild(CC) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(CC, FC) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(CC) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class qc extends uc {
      constructor() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        super(FC), uI(this, "nodeType", 9), uI(this, "nodeName", "#document"), uI(this, "compatMode", "CSS1Compat"), uI(this, "RRNodeType", Rc.Document), uI(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((CC => CC.RRNodeType === Rc.Element && "HTML" === CC.tagName)) || null
      }
      get body() {
        var CC;
        return (null == (CC = this.documentElement) ? void 0 : CC.childNodes.find((CC => CC.RRNodeType === Rc.Element && "BODY" === CC.tagName))) || null
      }
      get head() {
        var CC;
        return (null == (CC = this.documentElement) ? void 0 : CC.childNodes.find((CC => CC.RRNodeType === Rc.Element && "HEAD" === CC.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(CC) {
        const FC = CC.RRNodeType;
        if ((FC === Rc.Element || FC === Rc.DocumentType) && this.childNodes.some((CC => CC.RRNodeType === FC))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${FC===Rc.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const zC = ec(this, CC);
        return zC.parentElement = null, zC
      }
      insertBefore(CC, FC) {
        const zC = CC.RRNodeType;
        if ((zC === Rc.Element || zC === Rc.DocumentType) && this.childNodes.some((CC => CC.RRNodeType === zC))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${zC===Rc.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const IC = sc(this, CC, FC);
        return IC.parentElement = null, IC
      }
      removeChild(CC) {
        return jc(this, CC)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(CC) {
        let FC;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === CC ? FC = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === CC && (FC = "-//W3C//DTD HTML 4.0 Transitional//EN"), FC) {
          const CC = this.createDocumentType("html", FC, "");
          this.open(), this.appendChild(CC)
        }
      }
      createDocument(CC, FC, zC) {
        return new qc
      }
      createDocumentType(CC, FC, zC) {
        const IC = new dc(CC, FC, zC);
        return IC.ownerDocument = this, IC
      }
      createElement(CC) {
        const FC = new hc(CC);
        return FC.ownerDocument = this, FC
      }
      createElementNS(CC, FC) {
        return this.createElement(FC)
      }
      createTextNode(CC) {
        const FC = new Xc(CC);
        return FC.ownerDocument = this, FC
      }
      createComment(CC) {
        const FC = new mc(CC);
        return FC.ownerDocument = this, FC
      }
      createCDATASection(CC) {
        const FC = new Lc(CC);
        return FC.ownerDocument = this, FC
      }
      toString() {
        return "RRDocument"
      }
    }
    class dc extends uc {
      constructor(CC, FC, zC) {
        super(), uI(this, "nodeType", 10), uI(this, "RRNodeType", Rc.DocumentType), uI(this, "name"), uI(this, "publicId"), uI(this, "systemId"), uI(this, "textContent", null), this.name = CC, this.publicId = FC, this.systemId = zC, this.nodeName = CC
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class hc extends uc {
      constructor(CC) {
        super(), uI(this, "nodeType", 1), uI(this, "RRNodeType", Rc.Element), uI(this, "tagName"), uI(this, "attributes", {}), uI(this, "shadowRoot", null), uI(this, "scrollLeft"), uI(this, "scrollTop"), this.tagName = CC.toUpperCase(), this.nodeName = CC.toUpperCase()
      }
      get textContent() {
        let CC = "";
        return this.childNodes.forEach((FC => CC += FC.textContent)), CC
      }
      set textContent(CC) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(CC))
      }
      get classList() {
        return new lc(this.attributes.class, (CC => {
          this.attributes.class = CC
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const CC = this.attributes.style ? Oc(this.attributes.style) : {},
          FC = /\B([A-Z])/g;
        return CC.setProperty = (zC, IC, wC) => {
          if (FC.test(zC)) return;
          const cC = Ec(zC);
          IC ? CC[cC] = IC : delete CC[cC], "important" === wC && (CC[cC] += " !important"), this.attributes.style = bc(CC)
        }, CC.removeProperty = zC => {
          if (FC.test(zC)) return "";
          const IC = Ec(zC),
            wC = CC[IC] || "";
          return delete CC[IC], this.attributes.style = bc(CC), wC
        }, CC
      }
      getAttribute(CC) {
        return void 0 === this.attributes[CC] ? null : this.attributes[CC]
      }
      setAttribute(CC, FC) {
        this.attributes[CC] = FC
      }
      setAttributeNS(CC, FC, zC) {
        this.setAttribute(FC, zC)
      }
      removeAttribute(CC) {
        delete this.attributes[CC]
      }
      appendChild(CC) {
        return ec(this, CC)
      }
      insertBefore(CC, FC) {
        return sc(this, CC, FC)
      }
      removeChild(CC) {
        return jc(this, CC)
      }
      attachShadow(CC) {
        const FC = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = FC, FC
      }
      dispatchEvent(CC) {
        return !0
      }
      toString() {
        let CC = "";
        for (const FC in this.attributes) CC += `${FC}="${this.attributes[FC]}" `;
        return `${this.tagName} ${CC}`
      }
    }
    class Tc extends hc {
      constructor() {
        super(...arguments), uI(this, "currentTime"), uI(this, "volume"), uI(this, "paused"), uI(this, "muted"), uI(this, "playbackRate"), uI(this, "loop")
      }
      attachShadow(CC) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Bc extends hc {
      constructor() {
        super(...arguments), uI(this, "tagName", "DIALOG"), uI(this, "nodeName", "DIALOG")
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
    class Xc extends uc {
      constructor(CC) {
        super(), uI(this, "nodeType", 3), uI(this, "nodeName", "#text"), uI(this, "RRNodeType", Rc.Text), uI(this, "data"), this.data = CC
      }
      get textContent() {
        return this.data
      }
      set textContent(CC) {
        this.data = CC
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class mc extends uc {
      constructor(CC) {
        super(), uI(this, "nodeType", 8), uI(this, "nodeName", "#comment"), uI(this, "RRNodeType", Rc.Comment), uI(this, "data"), this.data = CC
      }
      get textContent() {
        return this.data
      }
      set textContent(CC) {
        this.data = CC
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Lc extends uc {
      constructor(CC) {
        super(), uI(this, "nodeName", "#cdata-section"), uI(this, "nodeType", 4), uI(this, "RRNodeType", Rc.CDATA), uI(this, "data"), this.data = CC
      }
      get textContent() {
        return this.data
      }
      set textContent(CC) {
        this.data = CC
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class lc {
      constructor(CC, FC) {
        var zC = this;
        if (uI(this, "onChange"), uI(this, "classes", []), uI(this, "add", (function() {
            for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
            for (const wC of FC) {
              const CC = String(wC);
              zC.classes.indexOf(CC) >= 0 || zC.classes.push(CC)
            }
            zC.onChange && zC.onChange(zC.classes.join(" "))
          })), uI(this, "remove", (function() {
            for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
            zC.classes = zC.classes.filter((CC => -1 === FC.indexOf(CC))), zC.onChange && zC.onChange(zC.classes.join(" "))
          })), CC) {
          const FC = CC.trim().split(/\s+/);
          this.classes.push(...FC)
        }
        this.onChange = FC
      }
    }

    function ec(CC, FC) {
      return FC.parentNode && FC.parentNode.removeChild(FC), CC.lastChild ? (CC.lastChild.nextSibling = FC, FC.previousSibling = CC.lastChild) : (CC.firstChild = FC, FC.previousSibling = null), CC.lastChild = FC, FC.nextSibling = null, FC.parentNode = CC, FC.parentElement = CC, FC.ownerDocument = CC.ownerDocument, FC
    }

    function sc(CC, FC, zC) {
      if (!zC) return ec(CC, FC);
      if (zC.parentNode !== CC) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return FC === zC || (FC.parentNode && FC.parentNode.removeChild(FC), FC.previousSibling = zC.previousSibling, zC.previousSibling = FC, FC.nextSibling = zC, FC.previousSibling ? FC.previousSibling.nextSibling = FC : CC.firstChild = FC, FC.parentElement = CC, FC.parentNode = CC, FC.ownerDocument = CC.ownerDocument), FC
    }

    function jc(CC, FC) {
      if (FC.parentNode !== CC) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return FC.previousSibling ? FC.previousSibling.nextSibling = FC.nextSibling : CC.firstChild = FC.nextSibling, FC.nextSibling ? FC.nextSibling.previousSibling = FC.previousSibling : CC.lastChild = FC.previousSibling, FC.previousSibling = null, FC.nextSibling = null, FC.parentElement = null, FC.parentNode = null, FC
    }
    var Kc = (CC => (CC[CC.PLACEHOLDER = 0] = "PLACEHOLDER", CC[CC.ELEMENT_NODE = 1] = "ELEMENT_NODE", CC[CC.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", CC[CC.TEXT_NODE = 3] = "TEXT_NODE", CC[CC.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", CC[CC.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", CC[CC.ENTITY_NODE = 6] = "ENTITY_NODE", CC[CC.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", CC[CC.COMMENT_NODE = 8] = "COMMENT_NODE", CC[CC.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", CC[CC.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", CC[CC.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", CC))(Kc || {});
    const Yc = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      rc = {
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
    let Ac = null;

    function oc(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC.mirror || FC.ownerDocument.mirror;
      Ig(CC = Cg(CC, FC, zC, IC), FC, zC, IC), Fg(CC, FC, zC)
    }

    function Cg(CC, FC, zC, IC) {
      var wC;
      if (zC.afterAppend && !Ac && (Ac = new WeakSet, setTimeout((() => {
          Ac = null
        }), 0)), !cg(CC, FC)) {
        const cC = wg(FC, zC.mirror, IC);
        null == (wC = CC.parentNode) || wC.replaceChild(cC, CC), CC = cC
      }
      switch (FC.RRNodeType) {
        case Rc.Document:
          if (!gg(CC, FC, zC.mirror, IC)) {
            const wC = IC.getMeta(FC);
            wC && (zC.mirror.removeNodeFromMap(CC), CC.close(), CC.open(), zC.mirror.add(CC, wC), null == Ac || Ac.add(CC))
          }
          break;
        case Rc.Element: {
          const wC = CC,
            cC = FC;
          switch (cC.tagName) {
            case "IFRAME": {
              const wC = CC.contentDocument;
              if (!wC) break;
              oc(wC, FC.contentDocument, zC, IC);
              break
            }
          }
          cC.shadowRoot && (wC.shadowRoot || wC.attachShadow({
            mode: "open"
          }), Ig(wC.shadowRoot, cC.shadowRoot, zC, IC)), zg(wC, cC, IC);
          break
        }
      }
      return CC
    }

    function Fg(CC, FC, zC) {
      var IC;
      switch (FC.RRNodeType) {
        case Rc.Document: {
          const CC = FC.scrollData;
          CC && zC.applyScroll(CC, !0);
          break
        }
        case Rc.Element: {
          const IC = CC,
            cC = FC;
          switch (cC.scrollData && zC.applyScroll(cC.scrollData, !0), cC.inputData && zC.applyInput(cC.inputData), cC.tagName) {
            case "AUDIO":
            case "VIDEO": {
              const FC = CC,
                zC = cC;
              void 0 !== zC.paused && (zC.paused ? FC.pause() : FC.play()), void 0 !== zC.muted && (FC.muted = zC.muted), void 0 !== zC.volume && (FC.volume = zC.volume), void 0 !== zC.currentTime && (FC.currentTime = zC.currentTime), void 0 !== zC.playbackRate && (FC.playbackRate = zC.playbackRate), void 0 !== zC.loop && (FC.loop = zC.loop);
              break
            }
            case "CANVAS": {
              const wC = FC;
              if (null !== wC.rr_dataURL) {
                const CC = document.createElement("img");
                CC.onload = () => {
                  const FC = IC.getContext("2d");
                  FC && FC.drawImage(CC, 0, 0, CC.width, CC.height)
                }, CC.src = wC.rr_dataURL
              }
              wC.canvasMutations.forEach((FC => zC.applyCanvas(FC.event, FC.mutation, CC)));
              break
            }
            case "STYLE": {
              const CC = IC.sheet;
              CC && FC.rules.forEach((FC => zC.applyStyleSheetMutation(FC, CC)));
              break
            }
            case "DIALOG": {
              const CC = IC,
                FC = cC,
                zC = CC.open,
                gC = CC.matches("dialog:modal"),
                yC = FC.open,
                kC = FC.isModal,
                GC = gC !== kC,
                vC = zC !== yC;
              if ((GC || zC && vC) && CC.close(), yC && (vC || GC)) try {
                kC ? CC.showModal() : CC.show()
              } catch (wC) {
                console.warn(wC)
              }
              break
            }
          }
          break
        }
        case Rc.Text:
        case Rc.Comment:
        case Rc.CDATA:
          CC.textContent !== FC.data && (CC.textContent = FC.data)
      }(null == Ac ? void 0 : Ac.has(CC)) && (Ac.delete(CC), null == (IC = zC.afterAppend) || IC.call(zC, CC, zC.mirror.getId(CC)))
    }

    function zg(CC, FC, zC) {
      const IC = CC.attributes,
        wC = FC.attributes;
      for (const gC in wC) {
        const IC = wC[gC],
          yC = zC.getMeta(FC);
        if ((null == yC ? void 0 : yC.isSVG) && Yc[gC]) CC.setAttributeNS(Yc[gC], gC, IC);
        else if ("CANVAS" === FC.tagName && "rr_dataURL" === gC) {
          const FC = document.createElement("img");
          FC.src = IC, FC.onload = () => {
            const zC = CC.getContext("2d");
            zC && zC.drawImage(FC, 0, 0, FC.width, FC.height)
          }
        } else {
          if ("IFRAME" === FC.tagName && "srcdoc" === gC) continue;
          try {
            CC.setAttribute(gC, IC)
          } catch (cC) {
            console.warn(cC)
          }
        }
      }
      for (const {
          name: gC
        }
        of Array.from(IC)) gC in wC || CC.removeAttribute(gC);
      FC.scrollLeft && (CC.scrollLeft = FC.scrollLeft), FC.scrollTop && (CC.scrollTop = FC.scrollTop)
    }

    function Ig(CC, FC, zC, IC) {
      const wC = Array.from(CC.childNodes),
        cC = FC.childNodes;
      if (0 === wC.length && 0 === cC.length) return;
      let gC, yC, kC = 0,
        GC = wC.length - 1,
        vC = 0,
        pC = cC.length - 1,
        nC = wC[kC],
        MC = wC[GC],
        NC = cC[vC],
        iC = cC[pC];
      for (; kC <= GC && vC <= pC;)
        if (void 0 === nC) nC = wC[++kC];
        else if (void 0 === MC) MC = wC[--GC];
      else if (gg(nC, NC, zC.mirror, IC)) nC = wC[++kC], NC = cC[++vC];
      else if (gg(MC, iC, zC.mirror, IC)) MC = wC[--GC], iC = cC[--pC];
      else if (gg(nC, iC, zC.mirror, IC)) {
        try {
          CC.insertBefore(nC, MC.nextSibling)
        } catch (fC) {
          console.warn(fC)
        }
        nC = wC[++kC], iC = cC[--pC]
      } else if (gg(MC, NC, zC.mirror, IC)) {
        try {
          CC.insertBefore(MC, nC)
        } catch (fC) {
          console.warn(fC)
        }
        MC = wC[--GC], NC = cC[++vC]
      } else {
        if (!gC) {
          gC = {};
          for (let CC = kC; CC <= GC; CC++) {
            const FC = wC[CC];
            FC && zC.mirror.hasNode(FC) && (gC[zC.mirror.getId(FC)] = CC)
          }
        }
        yC = gC[IC.getId(NC)];
        const FC = wC[yC];
        if (void 0 !== yC && FC && gg(FC, NC, zC.mirror, IC)) {
          try {
            CC.insertBefore(FC, nC)
          } catch (fC) {
            console.warn(fC)
          }
          wC[yC] = void 0
        } else {
          const FC = wg(NC, zC.mirror, IC);
          "#document" === CC.nodeName && nC && (FC.nodeType === FC.DOCUMENT_TYPE_NODE && nC.nodeType === nC.DOCUMENT_TYPE_NODE || FC.nodeType === FC.ELEMENT_NODE && nC.nodeType === nC.ELEMENT_NODE) && (CC.removeChild(nC), zC.mirror.removeNodeFromMap(nC), nC = wC[++kC]);
          try {
            CC.insertBefore(FC, nC || null)
          } catch (fC) {
            console.warn(fC)
          }
        }
        NC = cC[++vC]
      }
      if (kC > GC) {
        const FC = cC[pC + 1];
        let wC = null;
        for (FC && (wC = zC.mirror.getNode(IC.getId(FC))); vC <= pC; ++vC) {
          const FC = wg(cC[vC], zC.mirror, IC);
          try {
            CC.insertBefore(FC, wC)
          } catch (fC) {
            console.warn(fC)
          }
        }
      } else if (vC > pC)
        for (; kC <= GC; kC++) {
          const FC = wC[kC];
          if (FC && FC.parentNode === CC) try {
            CC.removeChild(FC), zC.mirror.removeNodeFromMap(FC)
          } catch (fC) {
            console.warn(fC)
          }
        }
      let tC = CC.firstChild,
        JC = FC.firstChild;
      for (; null !== tC && null !== JC;) oc(tC, JC, zC, IC), tC = tC.nextSibling, JC = JC.nextSibling
    }

    function wg(CC, FC, zC) {
      const IC = zC.getId(CC),
        wC = zC.getMeta(CC);
      let cC = null;
      if (IC > -1 && (cC = FC.getNode(IC)), null !== cC && cg(cC, CC)) return cC;
      switch (CC.RRNodeType) {
        case Rc.Document:
          cC = new Document;
          break;
        case Rc.DocumentType:
          cC = document.implementation.createDocumentType(CC.name, CC.publicId, CC.systemId);
          break;
        case Rc.Element: {
          let FC = CC.tagName.toLowerCase();
          FC = rc[FC] || FC, cC = wC && "isSVG" in wC && (null == wC ? void 0 : wC.isSVG) ? document.createElementNS(Yc.svg, FC) : document.createElement(CC.tagName);
          break
        }
        case Rc.Text:
          cC = document.createTextNode(CC.data);
          break;
        case Rc.Comment:
          cC = document.createComment(CC.data);
          break;
        case Rc.CDATA:
          cC = document.createCDATASection(CC.data)
      }
      wC && FC.add(cC, {
        ...wC
      });
      try {
        null == Ac || Ac.add(cC)
      } catch (gC) {}
      return cC
    }

    function cg(CC, FC) {
      return CC.nodeType === FC.nodeType && (CC.nodeType !== CC.ELEMENT_NODE || CC.tagName.toUpperCase() === FC.tagName)
    }

    function gg(CC, FC, zC, IC) {
      const wC = zC.getId(CC),
        cC = IC.getId(FC);
      return -1 !== wC && wC === cC && cg(CC, FC)
    }
    class yg extends qc {
      constructor(CC) {
        super(), uI(this, "UNSERIALIZED_STARTING_ID", -2), uI(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), uI(this, "mirror", new Sg), uI(this, "scrollData", null), CC && (this.mirror = CC)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(CC, FC, zC) {
        return new yg
      }
      createDocumentType(CC, FC, zC) {
        const IC = new kg(CC, FC, zC);
        return IC.ownerDocument = this, IC
      }
      createElement(CC) {
        const FC = CC.toUpperCase();
        let zC;
        switch (FC) {
          case "AUDIO":
          case "VIDEO":
            zC = new vg(FC);
            break;
          case "IFRAME":
            zC = new Ng(FC, this.mirror);
            break;
          case "CANVAS":
            zC = new ng(FC);
            break;
          case "STYLE":
            zC = new Mg(FC);
            break;
          case "DIALOG":
            zC = new pg(FC);
            break;
          default:
            zC = new Gg(FC)
        }
        return zC.ownerDocument = this, zC
      }
      createComment(CC) {
        const FC = new tg(CC);
        return FC.ownerDocument = this, FC
      }
      createCDATASection(CC) {
        const FC = new Jg(CC);
        return FC.ownerDocument = this, FC
      }
      createTextNode(CC) {
        const FC = new ig(CC);
        return FC.ownerDocument = this, FC
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const kg = dc;
    class Gg extends hc {
      constructor() {
        super(...arguments), uI(this, "inputData", null), uI(this, "scrollData", null)
      }
    }
    class vg extends Tc {}
    class pg extends Bc {}
    class ng extends Gg {
      constructor() {
        super(...arguments), uI(this, "rr_dataURL", null), uI(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Mg extends Gg {
      constructor() {
        super(...arguments), uI(this, "rules", [])
      }
    }
    class Ng extends Gg {
      constructor(CC, FC) {
        super(CC), uI(this, "contentDocument", new yg), this.contentDocument.mirror = FC
      }
    }
    const ig = Xc,
      tg = mc,
      Jg = Lc;

    function fg(CC, FC, zC, IC) {
      let wC;
      switch (CC.nodeType) {
        case Kc.DOCUMENT_NODE:
          IC && "IFRAME" === IC.nodeName ? wC = IC.contentDocument : (wC = FC, wC.compatMode = CC.compatMode);
          break;
        case Kc.DOCUMENT_TYPE_NODE: {
          const zC = CC;
          wC = FC.createDocumentType(zC.name, zC.publicId, zC.systemId);
          break
        }
        case Kc.ELEMENT_NODE: {
          const zC = CC,
            IC = (cC = zC) instanceof HTMLFormElement ? "FORM" : cC.tagName.toUpperCase();
          wC = FC.createElement(IC);
          const gC = wC;
          for (const {
              name: CC,
              value: FC
            }
            of Array.from(zC.attributes)) gC.attributes[CC] = FC;
          zC.scrollLeft && (gC.scrollLeft = zC.scrollLeft), zC.scrollTop && (gC.scrollTop = zC.scrollTop);
          break
        }
        case Kc.TEXT_NODE:
          wC = FC.createTextNode(CC.textContent || "");
          break;
        case Kc.CDATA_SECTION_NODE:
          wC = FC.createCDATASection(CC.data);
          break;
        case Kc.COMMENT_NODE:
          wC = FC.createComment(CC.textContent || "");
          break;
        case Kc.DOCUMENT_FRAGMENT_NODE:
          wC = IC.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var cC;
      let gC = zC.getMeta(CC);
      return FC instanceof yg && (gC || (gC = Pg(wC, FC.unserializedId), zC.add(CC, gC)), FC.mirror.add(wC, {
        ...gC
      })), wC
    }

    function Ug(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new TI,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new yg;
      return function CC(IC, wC) {
        const cC = fg(IC, zC, FC, wC);
        if (null !== cC)
          if ("IFRAME" !== (null == wC ? void 0 : wC.nodeName) && IC.nodeType !== Kc.DOCUMENT_FRAGMENT_NODE && (null == wC || wC.appendChild(cC), cC.parentNode = wC, cC.parentElement = wC), "IFRAME" === IC.nodeName) {
            const FC = IC.contentDocument;
            FC && CC(FC, cC)
          } else IC.nodeType !== Kc.DOCUMENT_NODE && IC.nodeType !== Kc.ELEMENT_NODE && IC.nodeType !== Kc.DOCUMENT_FRAGMENT_NODE || (IC.nodeType === Kc.ELEMENT_NODE && IC.shadowRoot && CC(IC.shadowRoot, cC), IC.childNodes.forEach((FC => CC(FC, cC))))
      }(CC, null), zC
    }
    class Sg {
      constructor() {
        uI(this, "idNodeMap", new Map), uI(this, "nodeMetaMap", new WeakMap)
      }
      getId(CC) {
        var FC;
        if (!CC) return -1;
        return (null == (FC = this.getMeta(CC)) ? void 0 : FC.id) ?? -1
      }
      getNode(CC) {
        return this.idNodeMap.get(CC) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(CC) {
        return this.nodeMetaMap.get(CC) || null
      }
      removeNodeFromMap(CC) {
        const FC = this.getId(CC);
        this.idNodeMap.delete(FC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
      }
      has(CC) {
        return this.idNodeMap.has(CC)
      }
      hasNode(CC) {
        return this.nodeMetaMap.has(CC)
      }
      add(CC, FC) {
        const zC = FC.id;
        this.idNodeMap.set(zC, CC), this.nodeMetaMap.set(CC, FC)
      }
      replace(CC, FC) {
        const zC = this.getNode(CC);
        if (zC) {
          const CC = this.nodeMetaMap.get(zC);
          CC && this.nodeMetaMap.set(FC, CC)
        }
        this.idNodeMap.set(CC, FC)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Pg(CC, FC) {
      switch (CC.RRNodeType) {
        case Rc.Document:
          return {
            id: FC, type: CC.RRNodeType, childNodes: []
          };
        case Rc.DocumentType: {
          const zC = CC;
          return {
            id: FC,
            type: CC.RRNodeType,
            name: zC.name,
            publicId: zC.publicId,
            systemId: zC.systemId
          }
        }
        case Rc.Element:
          return {
            id: FC, type: CC.RRNodeType, tagName: CC.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Rc.Text:
        case Rc.Comment:
          return {
            id: FC, type: CC.RRNodeType, textContent: CC.textContent || ""
          };
        case Rc.CDATA:
          return {
            id: FC, type: CC.RRNodeType, textContent: ""
          }
      }
    }
    const Wg = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Vg = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ag = {},
      Hg = {};

    function Rg(CC) {
      if (ag[CC]) return ag[CC];
      const FC = globalThis[CC],
        zC = FC.prototype,
        IC = CC in Wg ? Wg[CC] : void 0,
        wC = Boolean(IC && IC.every((CC => {
          var FC, IC;
          return Boolean(null == (IC = null == (FC = Object.getOwnPropertyDescriptor(zC, CC)) ? void 0 : FC.get) ? void 0 : IC.toString().includes("[native code]"))
        }))),
        cC = CC in Vg ? Vg[CC] : void 0,
        gC = Boolean(cC && cC.every((CC => {
          var FC;
          return "function" === typeof zC[CC] && (null == (FC = zC[CC]) ? void 0 : FC.toString().includes("[native code]"))
        })));
      if (wC && gC && !globalThis.Zone) return ag[CC] = FC.prototype, FC.prototype;
      try {
        const IC = document.createElement("iframe");
        IC.style.display = "none", document.body.appendChild(IC);
        const wC = IC.contentWindow;
        if (!wC) return FC.prototype;
        const cC = wC[CC].prototype;
        if (!cC) return IC.remove(), zC;
        const gC = navigator.userAgent;
        return gC.includes("Safari") && !gC.includes("Chrome") ? (IC.classList.add("rr-block"), IC.setAttribute("__rrwebUntaintedMutationObserver", ""), Hg[CC] = () => IC.remove()) : IC.remove(), ag[CC] = cC
      } catch {
        return zC
      }
    }
    const Og = {};

    function bg(CC, FC, zC) {
      var IC, wC;
      const cC = null == (IC = Og[CC]) ? void 0 : IC[zC];
      if (cC) return cC.call(FC);
      const gC = Rg(CC),
        yC = null == (wC = Object.getOwnPropertyDescriptor(gC, zC)) ? void 0 : wC.get;
      return yC ? ((Og[CC] || (Og[CC] = {}))[zC] = yC, yC.call(FC)) : FC[zC]
    }
    const xg = {};

    function Zg(CC, FC, zC) {
      const IC = `${CC}.${String(zC)}`;
      if (xg[IC]) return xg[IC].bind(FC);
      const wC = Rg(CC)[zC];
      return "function" !== typeof wC ? FC[zC] : (xg[IC] = wC, wC.bind(FC))
    }

    function Eg() {
      return [Rg("MutationObserver").constructor, Hg.MutationObserver ?? (() => {})]
    }
    let Qg = Date.now;

    function Dg(CC, FC, zC) {
      try {
        if (!(FC in CC)) return () => {};
        const IC = CC[FC],
          wC = zC(IC);
        return "function" === typeof wC && (wC.prototype = wC.prototype || {}, Object.defineProperties(wC, {
          __rrweb_original__: {
            enumerable: !1,
            value: IC
          }
        })), CC[FC] = wC, () => {
          CC[FC] = IC
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Qg = () => (new Date).getTime());
    const ug = {
      ownerDocument: function(CC) {
        return bg("Node", CC, "ownerDocument")
      },
      childNodes: function(CC) {
        return bg("Node", CC, "childNodes")
      },
      parentNode: function(CC) {
        return bg("Node", CC, "parentNode")
      },
      parentElement: function(CC) {
        return bg("Node", CC, "parentElement")
      },
      textContent: function(CC) {
        return bg("Node", CC, "textContent")
      },
      firstChild: function(CC) {
        return bg("Node", CC, "firstChild")
      },
      lastChild: function(CC) {
        return bg("Node", CC, "lastChild")
      },
      nextSibling: function(CC) {
        return bg("Node", CC, "nextSibling")
      },
      previousSibling: function(CC) {
        return bg("Node", CC, "previousSibling")
      },
      contains: function(CC, FC) {
        return Zg("Node", CC, "contains")(FC)
      },
      getRootNode: function(CC) {
        return Zg("Node", CC, "getRootNode")()
      },
      host: function(CC) {
        return CC && "host" in CC ? bg("ShadowRoot", CC, "host") : null
      },
      styleSheets: function(CC) {
        return CC.styleSheets
      },
      shadowRoot: function(CC) {
        return CC && "shadowRoot" in CC ? bg("Element", CC, "shadowRoot") : null
      },
      querySelector: function(CC, FC) {
        return bg("Element", CC, "querySelector")(FC)
      },
      querySelectorAll: function(CC, FC) {
        return bg("Element", CC, "querySelectorAll")(FC)
      },
      nowTimestamp: Qg,
      mutationObserverCtor: Eg,
      patch: Dg
    };

    function qg(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const IC = {
        capture: !0,
        passive: !0
      };
      return zC.addEventListener(CC, FC, IC), () => zC.removeEventListener(CC, FC, IC)
    }
    const dg = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let hg = {
      map: {},
      getId: () => (console.error(dg), -1),
      getNode: () => (console.error(dg), null),
      removeNodeFromMap() {
        console.error(dg)
      },
      has: () => (console.error(dg), !1),
      reset() {
        console.error(dg)
      }
    };

    function Tg(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        IC = null,
        wC = 0;
      return function() {
        for (var cC = arguments.length, gC = new Array(cC), yC = 0; yC < cC; yC++) gC[yC] = arguments[yC];
        const kC = Date.now();
        wC || !1 !== zC.leading || (wC = kC);
        const GC = FC - (kC - wC),
          vC = this;
        GC <= 0 || GC > FC ? (IC && (clearTimeout(IC), IC = null), wC = kC, CC.apply(vC, gC)) : IC || !1 === zC.trailing || (IC = setTimeout((() => {
          wC = !1 === zC.leading ? 0 : Date.now(), IC = null, CC.apply(vC, gC)
        }), GC))
      }
    }

    function Bg(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const cC = wC.Object.getOwnPropertyDescriptor(CC, FC);
      return wC.Object.defineProperty(CC, FC, IC ? zC : {
        set(CC) {
          setTimeout((() => {
            zC.set.call(this, CC)
          }), 0), cC && cC.set && cC.set.call(this, CC)
        }
      }), () => Bg(CC, FC, cC || {}, !0)
    }

    function Xg(CC) {
      var FC, zC, IC, wC;
      const cC = CC.document;
      return {
        left: cC.scrollingElement ? cC.scrollingElement.scrollLeft : void 0 !== CC.pageXOffset ? CC.pageXOffset : cC.documentElement.scrollLeft || (null == cC ? void 0 : cC.body) && (null == (FC = ug.parentElement(cC.body)) ? void 0 : FC.scrollLeft) || (null == (zC = null == cC ? void 0 : cC.body) ? void 0 : zC.scrollLeft) || 0,
        top: cC.scrollingElement ? cC.scrollingElement.scrollTop : void 0 !== CC.pageYOffset ? CC.pageYOffset : (null == cC ? void 0 : cC.documentElement.scrollTop) || (null == cC ? void 0 : cC.body) && (null == (IC = ug.parentElement(cC.body)) ? void 0 : IC.scrollTop) || (null == (wC = null == cC ? void 0 : cC.body) ? void 0 : wC.scrollTop) || 0
      }
    }

    function mg() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Lg() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function lg(CC) {
      if (!CC) return null;
      return CC.nodeType === CC.ELEMENT_NODE ? CC : ug.parentElement(CC)
    }

    function eg(CC, FC, zC, IC) {
      if (!CC) return !1;
      const wC = lg(CC);
      if (!wC) return !1;
      try {
        if ("string" === typeof FC) {
          if (wC.classList.contains(FC)) return !0;
          if (IC && null !== wC.closest("." + FC)) return !0
        } else if (NF(wC, FC, IC)) return !0
      } catch (cC) {}
      if (zC) {
        if (wC.matches(zC)) return !0;
        if (IC && null !== wC.closest(zC)) return !0
      }
      return !1
    }

    function sg(CC, FC) {
      return -1 !== FC.getId(CC)
    }

    function jg(CC, FC, zC) {
      return !("TITLE" !== CC.tagName || !zC.headTitleMutations) || -2 === FC.getId(CC)
    }

    function Kg(CC, FC) {
      if (VC(CC)) return !1;
      const zC = FC.getId(CC);
      if (!FC.has(zC)) return !0;
      const IC = ug.parentNode(CC);
      return (!IC || IC.nodeType !== CC.DOCUMENT_NODE) && (!IC || Kg(IC, FC))
    }

    function Yg(CC) {
      return Boolean(CC.changedTouches)
    }

    function rg() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in CC && !CC.NodeList.prototype.forEach && (CC.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in CC && !CC.DOMTokenList.prototype.forEach && (CC.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Ag(CC) {
      const FC = {},
        zC = (CC, zC) => {
          const IC = {
            value: CC,
            parent: zC,
            children: []
          };
          return FC[CC.node.id] = IC, IC
        },
        IC = [];
      for (const wC of CC) {
        const {
          nextId: CC,
          parentId: cC
        } = wC;
        if (CC && CC in FC) {
          const cC = FC[CC];
          if (cC.parent) {
            const CC = cC.parent.children.indexOf(cC);
            cC.parent.children.splice(CC, 0, zC(wC, cC.parent))
          } else {
            const CC = IC.indexOf(cC);
            IC.splice(CC, 0, zC(wC, null))
          }
        } else if (cC in FC) {
          const CC = FC[cC];
          CC.children.push(zC(wC, CC))
        } else IC.push(zC(wC, null))
      }
      return IC
    }

    function og(CC, FC) {
      FC(CC.value);
      for (let zC = CC.children.length - 1; zC >= 0; zC--) og(CC.children[zC], FC)
    }

    function Cy(CC, FC) {
      return Boolean("IFRAME" === CC.nodeName && FC.getMeta(CC))
    }

    function Fy(CC, FC) {
      return Boolean("LINK" === CC.nodeName && CC.nodeType === CC.ELEMENT_NODE && CC.getAttribute && "stylesheet" === CC.getAttribute("rel") && FC.getMeta(CC))
    }

    function zy(CC, FC) {
      var zC, IC;
      const wC = null == (IC = null == (zC = CC.ownerDocument) ? void 0 : zC.defaultView) ? void 0 : IC.frameElement;
      if (!wC || wC === FC) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const cC = wC.getBoundingClientRect(),
        gC = zy(wC, FC),
        yC = cC.height / wC.clientHeight;
      return {
        x: cC.x * gC.relativeScale + gC.x,
        y: cC.y * gC.relativeScale + gC.y,
        relativeScale: yC,
        absoluteScale: gC.absoluteScale * yC
      }
    }

    function Iy(CC) {
      return !!CC && (CC instanceof uc && "shadowRoot" in CC ? Boolean(CC.shadowRoot) : Boolean(ug.shadowRoot(CC)))
    }

    function wy(CC, FC) {
      const zC = null == CC ? void 0 : CC[FC[0]];
      return zC ? 1 === FC.length ? zC : wy(zC.cssRules, FC.slice(1)) : null
    }

    function cy(CC) {
      const FC = [...CC],
        zC = FC.pop();
      return {
        positions: FC,
        index: zC
      }
    }

    function gy(CC) {
      const FC = new Set,
        zC = [];
      for (let IC = CC.length; IC--;) {
        const wC = CC[IC];
        FC.has(wC.id) || (zC.push(wC), FC.add(wC.id))
      }
      return zC
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (hg = new Proxy(hg, {
      get: (CC, FC, zC) => ("map" === FC && console.error(dg), Reflect.get(CC, FC, zC))
    }));
    class yy {
      constructor() {
        gC(this, "id", 1), gC(this, "styleIDMap", new WeakMap), gC(this, "idStyleMap", new Map)
      }
      getId(CC) {
        return this.styleIDMap.get(CC) ?? -1
      }
      has(CC) {
        return this.styleIDMap.has(CC)
      }
      add(CC, FC) {
        if (this.has(CC)) return this.getId(CC);
        let zC;
        return zC = void 0 === FC ? this.id++ : FC, this.styleIDMap.set(CC, zC), this.idStyleMap.set(zC, CC), zC
      }
      getStyle(CC) {
        return this.idStyleMap.get(CC) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function ky(CC) {
      var FC;
      let zC = null;
      return "getRootNode" in CC && (null == (FC = ug.getRootNode(CC)) ? void 0 : FC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ug.host(ug.getRootNode(CC)) && (zC = ug.host(ug.getRootNode(CC))), zC
    }

    function Gy(CC) {
      let FC, zC = CC;
      for (; FC = ky(zC);) zC = FC;
      return zC
    }

    function vy(CC) {
      const FC = ug.ownerDocument(CC);
      if (!FC) return !1;
      const zC = Gy(CC);
      return ug.contains(FC, zC)
    }

    function py(CC) {
      const FC = ug.ownerDocument(CC);
      return !!FC && (ug.contains(FC, CC) || vy(CC))
    }
    Symbol.toStringTag;
    var ny = (CC => (CC[CC.DomContentLoaded = 0] = "DomContentLoaded", CC[CC.Load = 1] = "Load", CC[CC.FullSnapshot = 2] = "FullSnapshot", CC[CC.IncrementalSnapshot = 3] = "IncrementalSnapshot", CC[CC.Meta = 4] = "Meta", CC[CC.Custom = 5] = "Custom", CC[CC.Plugin = 6] = "Plugin", CC[CC.Asset = 7] = "Asset", CC))(ny || {}),
      My = (CC => (CC[CC.Mutation = 0] = "Mutation", CC[CC.MouseMove = 1] = "MouseMove", CC[CC.MouseInteraction = 2] = "MouseInteraction", CC[CC.Scroll = 3] = "Scroll", CC[CC.ViewportResize = 4] = "ViewportResize", CC[CC.Input = 5] = "Input", CC[CC.TouchMove = 6] = "TouchMove", CC[CC.MediaInteraction = 7] = "MediaInteraction", CC[CC.StyleSheetRule = 8] = "StyleSheetRule", CC[CC.CanvasMutation = 9] = "CanvasMutation", CC[CC.Font = 10] = "Font", CC[CC.Log = 11] = "Log", CC[CC.Drag = 12] = "Drag", CC[CC.StyleDeclaration = 13] = "StyleDeclaration", CC[CC.Selection = 14] = "Selection", CC[CC.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", CC[CC.CustomElement = 16] = "CustomElement", CC))(My || {}),
      Ny = (CC => (CC[CC.MouseUp = 0] = "MouseUp", CC[CC.MouseDown = 1] = "MouseDown", CC[CC.Click = 2] = "Click", CC[CC.ContextMenu = 3] = "ContextMenu", CC[CC.DblClick = 4] = "DblClick", CC[CC.Focus = 5] = "Focus", CC[CC.Blur = 6] = "Blur", CC[CC.TouchStart = 7] = "TouchStart", CC[CC.TouchMove_Departed = 8] = "TouchMove_Departed", CC[CC.TouchEnd = 9] = "TouchEnd", CC[CC.TouchCancel = 10] = "TouchCancel", CC))(Ny || {}),
      iy = (CC => (CC[CC.Mouse = 0] = "Mouse", CC[CC.Pen = 1] = "Pen", CC[CC.Touch = 2] = "Touch", CC))(iy || {}),
      ty = (CC => (CC[CC["2D"] = 0] = "2D", CC[CC.WebGL = 1] = "WebGL", CC[CC.WebGL2 = 2] = "WebGL2", CC))(ty || {}),
      Jy = (CC => (CC[CC.Play = 0] = "Play", CC[CC.Pause = 1] = "Pause", CC[CC.Seeked = 2] = "Seeked", CC[CC.VolumeChange = 3] = "VolumeChange", CC[CC.RateChange = 4] = "RateChange", CC))(Jy || {}),
      fy = (CC => (CC.Start = "start", CC.Pause = "pause", CC.Resume = "resume", CC.Resize = "resize", CC.Finish = "finish", CC.FullsnapshotRebuilded = "fullsnapshot-rebuilded", CC.LoadStylesheetStart = "load-stylesheet-start", CC.LoadStylesheetEnd = "load-stylesheet-end", CC.SkipStart = "skip-start", CC.SkipEnd = "skip-end", CC.MouseInteraction = "mouse-interaction", CC.EventCast = "event-cast", CC.CustomEvent = "custom-event", CC.Flush = "flush", CC.StateChange = "state-change", CC.PlayBack = "play-back", CC.Destroy = "destroy", CC))(fy || {}),
      Uy = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(Uy || {});
    const Sy = (CC, FC) => `${CC}@${FC}`;
    class Py {
      constructor() {
        gC(this, "frozen", !1), gC(this, "locked", !1), gC(this, "texts", []), gC(this, "attributes", []), gC(this, "attributeMap", new WeakMap), gC(this, "removes", []), gC(this, "mapRemoves", []), gC(this, "movedMap", {}), gC(this, "addedSet", new Set), gC(this, "movedSet", new Set), gC(this, "droppedSet", new Set), gC(this, "removesSubTreeCache", new Set), gC(this, "mutationCb"), gC(this, "blockClass"), gC(this, "blockSelector"), gC(this, "maskTextClass"), gC(this, "maskTextSelector"), gC(this, "inlineStylesheet"), gC(this, "maskInputOptions"), gC(this, "maskTextFn"), gC(this, "maskInputFn"), gC(this, "keepIframeSrcFn"), gC(this, "recordCanvas"), gC(this, "inlineImages"), gC(this, "slimDOMOptions"), gC(this, "dataURLOptions"), gC(this, "doc"), gC(this, "mirror"), gC(this, "iframeManager"), gC(this, "stylesheetManager"), gC(this, "shadowDomManager"), gC(this, "canvasManager"), gC(this, "processedNodeManager"), gC(this, "unattachedDoc"), gC(this, "processMutations", (CC => {
          CC.forEach(this.processMutation), this.emit()
        })), gC(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const CC = [],
            FC = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const pC of this.movedSet) {
            const CC = ug.parentNode(pC);
            this.removesSubTreeCache.has(CC) && !this.movedSet.has(CC) || this.addedSet.add(pC)
          }
          let zC = null,
            IC = null,
            wC = -1,
            cC = null,
            gC = !1;
          const yC = new Set,
            kC = this.addedSet.values();
          let GC = kC.next();
          for (; this.addedSet.size;) {
            if (null !== zC && this.addedSet.has(ug.previousSibling(zC))) cC = zC, zC = ug.previousSibling(zC);
            else {
              for (this.addedSet.has(GC.value) || (GC = kC.next()), zC = GC.value; IC = ug.parentNode(zC), this.addedSet.has(IC);) zC = IC;
              if (yC.has(IC)) IC = null;
              else if (IC) {
                if (py(IC) ? (gC = ay(this.droppedSet, IC) || this.removesSubTreeCache.has(IC), gC && ay(this.movedSet, zC) && (gC = !1)) : gC = !0, this.addedSet.has(ug.lastChild(IC))) zC = ug.lastChild(IC), cC = null;
                else
                  for (; cC = ug.nextSibling(zC), this.addedSet.has(cC);) zC = cC;
                if (wC = VC(IC) ? this.mirror.getId(ky(zC)) : this.mirror.getId(IC), -1 === wC && IC.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const CC = ug.host(IC);
                  wC = this.mirror.getId(CC)
                }
              }
            }
            if (this.addedSet.delete(zC), !IC || -1 === wC) {
              yC.add(zC);
              continue
            }
            if (gC) {
              this.droppedSet.add(zC);
              continue
            }
            let vC = !1;
            if (zC.nodeType === Node.TEXT_NODE) {
              const CC = IC.tagName;
              if ("TEXTAREA" === CC) continue;
              "STYLE" === CC && FC.has(wC) && (vC = !0)
            }
            let pC = cC ? this.mirror.getId(cC) : null;
            for (; - 2 === pC;) cC = cC && ug.nextSibling(cC), pC = cC && this.mirror.getId(cC);
            if (-1 === pC) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", cC), zC = null;
              continue
            }
            const nC = HF(zC, {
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
              onSerialize: CC => {
                Cy(CC, this.mirror) && this.iframeManager.addIframe(CC), Fy(CC, this.mirror) && this.stylesheetManager.trackLinkElement(CC), Iy(zC) && this.shadowDomManager.addShadowRoot(ug.shadowRoot(zC), this.doc)
              },
              onIframeLoad: (CC, FC) => {
                this.iframeManager.attachIframe(CC, FC), this.shadowDomManager.observeAttachShadow(CC)
              },
              onStylesheetLoad: (CC, FC) => {
                this.stylesheetManager.attachLinkElement(CC, FC)
              },
              cssCaptured: vC
            });
            nC && (CC.push({
              parentId: wC,
              nextId: pC,
              node: nC
            }), FC.add(nC.id))
          }
          const vC = {
            texts: this.texts.map((CC => {
              const FC = CC.node,
                zC = ug.parentNode(FC);
              return zC && "TEXTAREA" === zC.tagName && this.genTextAreaValueMutation(zC), {
                id: this.mirror.getId(FC),
                value: CC.value
              }
            })).filter((CC => !FC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
            attributes: this.attributes.map((CC => {
              const {
                attributes: FC
              } = CC;
              if ("string" === typeof FC.style) {
                const zC = JSON.stringify(CC.styleDiff),
                  IC = JSON.stringify(CC._unchangedStyles);
                zC.length < FC.style.length && (zC + IC).split("var(").length === FC.style.split("var(").length && (FC.style = CC.styleDiff)
              }
              return {
                id: this.mirror.getId(CC.node),
                attributes: FC
              }
            })).filter((CC => !FC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
            removes: this.removes,
            adds: CC
          };
          (vC.texts.length || vC.attributes.length || vC.removes.length || vC.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(vC))
        })), gC(this, "genTextAreaValueMutation", (CC => {
          let FC = this.attributeMap.get(CC);
          FC || (FC = {
            node: CC,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(FC), this.attributeMap.set(CC, FC));
          const zC = Array.from(ug.childNodes(CC), (CC => ug.textContent(CC) || "")).join("");
          FC.attributes.value = DC({
            element: CC,
            maskInputOptions: this.maskInputOptions,
            tagName: CC.tagName,
            type: hC(CC),
            value: zC,
            maskInputFn: this.maskInputFn
          })
        })), gC(this, "processMutation", (CC => {
          if (!jg(CC.target, this.mirror, this.slimDOMOptions)) switch (CC.type) {
            case "characterData": {
              const FC = ug.textContent(CC.target);
              eg(CC.target, this.blockClass, this.blockSelector, !1) || FC === CC.oldValue || this.texts.push({
                value: iF(CC.target, this.maskTextClass, this.maskTextSelector, !0) && FC ? this.maskTextFn ? this.maskTextFn(FC, lg(CC.target)) : FC.replace(/[\S]/g, "*") : FC,
                node: CC.target
              });
              break
            }
            case "attributes": {
              const zC = CC.target,
                IC = uC(zC.tagName);
              let wC = CC.attributeName,
                cC = CC.target.getAttribute(wC);
              if ("value" === wC) {
                const CC = hC(zC);
                cC = DC({
                  element: zC,
                  maskInputOptions: this.maskInputOptions,
                  tagName: zC.tagName,
                  type: CC,
                  value: cC,
                  maskInputFn: this.maskInputFn
                })
              }
              if (eg(CC.target, this.blockClass, this.blockSelector, !1) || cC === CC.oldValue) return;
              let gC = this.attributeMap.get(CC.target);
              if ("iframe" === IC && "src" === wC && !this.keepIframeSrcFn(cC)) {
                if (zC.contentDocument) return;
                wC = "rr_src"
              }
              if (gC || (gC = {
                  node: CC.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(gC), this.attributeMap.set(CC.target, gC)), "type" === wC && "input" === IC && "password" === (CC.oldValue || "").toLowerCase() && zC.setAttribute("data-rr-is-password", "true"), !nF(IC, wC))
                if (gC.attributes[wC] = pF(this.doc, IC, uC(wC), cC), "style" === wC) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (FC) {
                    this.unattachedDoc = this.doc
                  }
                  const IC = this.unattachedDoc.createElement("span");
                  CC.oldValue && IC.setAttribute("style", CC.oldValue);
                  for (const CC of Array.from(zC.style)) {
                    const FC = zC.style.getPropertyValue(CC),
                      wC = zC.style.getPropertyPriority(CC);
                    FC !== IC.style.getPropertyValue(CC) || wC !== IC.style.getPropertyPriority(CC) ? gC.styleDiff[CC] = "" === wC ? FC : [FC, wC] : gC._unchangedStyles[CC] = [FC, wC]
                  }
                  for (const CC of Array.from(IC.style)) "" === zC.style.getPropertyValue(CC) && (gC.styleDiff[CC] = !1)
                } else "open" === wC && "DIALOG" === zC.tagName && (zC.matches("dialog:modal") ? gC.attributes.rr_open_mode = "modal" : gC.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (eg(CC.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === CC.target.tagName) return void this.genTextAreaValueMutation(CC.target);
              CC.addedNodes.forEach((FC => this.genAdds(FC, CC.target))), CC.removedNodes.forEach((FC => {
                const zC = this.mirror.getId(FC),
                  IC = VC(CC.target) ? this.mirror.getId(ug.host(CC.target)) : this.mirror.getId(CC.target);
                eg(CC.target, this.blockClass, this.blockSelector, !1) || jg(FC, this.mirror, this.slimDOMOptions) || !sg(FC, this.mirror) || (this.addedSet.has(FC) ? (Wy(this.addedSet, FC), this.droppedSet.add(FC)) : this.addedSet.has(CC.target) && -1 === zC || Kg(CC.target, this.mirror) || (this.movedSet.has(FC) && this.movedMap[Sy(zC, IC)] ? Wy(this.movedSet, FC) : (this.removes.push({
                  parentId: IC,
                  id: zC,
                  isShadow: !(!VC(CC.target) || !aC(CC.target)) || void 0
                }), Vy(FC, this.removesSubTreeCache))), this.mapRemoves.push(FC))
              }))
          }
        })), gC(this, "genAdds", ((CC, FC) => {
          if (!this.processedNodeManager.inOtherBuffer(CC, this) && !this.addedSet.has(CC) && !this.movedSet.has(CC)) {
            if (this.mirror.hasNode(CC)) {
              if (jg(CC, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(CC);
              let zC = null;
              FC && this.mirror.hasNode(FC) && (zC = this.mirror.getId(FC)), zC && -1 !== zC && (this.movedMap[Sy(this.mirror.getId(CC), zC)] = !0)
            } else this.addedSet.add(CC), this.droppedSet.delete(CC);
            eg(CC, this.blockClass, this.blockSelector, !1) || (ug.childNodes(CC).forEach((CC => this.genAdds(CC))), Iy(CC) && ug.childNodes(ug.shadowRoot(CC)).forEach((FC => {
              this.processedNodeManager.add(FC, this), this.genAdds(FC, CC)
            })))
          }
        }))
      }
      init(CC) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((FC => {
          this[FC] = CC[FC]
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

    function Wy(CC, FC) {
      CC.delete(FC), ug.childNodes(FC).forEach((FC => Wy(CC, FC)))
    }

    function Vy(CC, FC) {
      const zC = [CC];
      for (; zC.length;) {
        const CC = zC.pop();
        FC.has(CC) || (FC.add(CC), ug.childNodes(CC).forEach((CC => zC.push(CC))))
      }
    }

    function ay(CC, FC) {
      return 0 !== CC.size && Hy(CC, FC)
    }

    function Hy(CC, FC) {
      if (CC.has(FC)) return !0;
      const zC = ug.parentNode(FC);
      return !!zC && Hy(CC, zC)
    }
    let Ry;
    const Oy = CC => {
        if (!Ry) return CC;
        return function() {
          try {
            return CC(...arguments)
          } catch (FC) {
            if (Ry && !0 === Ry(FC)) return;
            throw FC
          }
        }
      },
      by = [];

    function xy(CC) {
      try {
        if ("composedPath" in CC) {
          const FC = CC.composedPath();
          if (FC.length) return FC[0]
        } else if ("path" in CC && CC.path.length) return CC.path[0]
      } catch {}
      return CC && CC.target
    }

    function Zy(CC, FC) {
      const zC = new Py;
      by.push(zC), zC.init(CC);
      const [IC, wC] = Eg(), cC = new IC(Oy(zC.processMutations.bind(zC)));
      return cC.observe(FC, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [cC, wC]
    }

    function Ey(CC) {
      let {
        mousemoveCb: FC,
        sampling: zC,
        doc: IC,
        mirror: wC
      } = CC;
      if (!1 === zC.mousemove) return () => {};
      const cC = "number" === typeof zC.mousemove ? zC.mousemove : 50,
        gC = "number" === typeof zC.mousemoveCallback ? zC.mousemoveCallback : 500;
      let yC, kC = [];
      const GC = Tg(Oy((CC => {
          const zC = Date.now() - yC;
          FC(kC.map((CC => (CC.timeOffset -= zC, CC))), CC), kC = [], yC = null
        })), gC),
        vC = Oy(Tg(Oy((CC => {
          const FC = xy(CC),
            {
              clientX: zC,
              clientY: IC
            } = Yg(CC) ? CC.changedTouches[0] : CC;
          yC || (yC = Qg()), kC.push({
            x: zC,
            y: IC,
            id: wC.getId(FC),
            timeOffset: Qg() - yC
          }), GC("undefined" !== typeof DragEvent && CC instanceof DragEvent ? My.Drag : CC instanceof MouseEvent ? My.MouseMove : My.TouchMove)
        })), cC, {
          trailing: !1
        })),
        pC = [qg("mousemove", vC, IC), qg("touchmove", vC, IC), qg("drag", vC, IC)];
      return Oy((() => {
        pC.forEach((CC => CC()))
      }))
    }

    function Qy(CC) {
      let {
        mouseInteractionCb: FC,
        doc: zC,
        mirror: IC,
        blockClass: wC,
        blockSelector: cC,
        sampling: gC
      } = CC;
      if (!1 === gC.mouseInteraction) return () => {};
      const yC = !0 === gC.mouseInteraction || void 0 === gC.mouseInteraction ? {} : gC.mouseInteraction,
        kC = [];
      let GC = null;
      const vC = CC => zC => {
        const gC = xy(zC);
        if (eg(gC, wC, cC, !0)) return;
        let yC = null,
          kC = CC;
        if ("pointerType" in zC) {
          switch (zC.pointerType) {
            case "mouse":
              yC = iy.Mouse;
              break;
            case "touch":
              yC = iy.Touch;
              break;
            case "pen":
              yC = iy.Pen
          }
          yC === iy.Touch ? Ny[CC] === Ny.MouseDown ? kC = "TouchStart" : Ny[CC] === Ny.MouseUp && (kC = "TouchEnd") : iy.Pen
        } else Yg(zC) && (yC = iy.Touch);
        null !== yC ? (GC = yC, (kC.startsWith("Touch") && yC === iy.Touch || kC.startsWith("Mouse") && yC === iy.Mouse) && (yC = null)) : Ny[CC] === Ny.Click && (yC = GC, GC = null);
        const vC = Yg(zC) ? zC.changedTouches[0] : zC;
        if (!vC) return;
        const pC = IC.getId(gC),
          {
            clientX: nC,
            clientY: MC
          } = vC;
        Oy(FC)({
          type: Ny[kC],
          id: pC,
          x: nC,
          y: MC,
          ...null !== yC && {
            pointerType: yC
          }
        })
      };
      return Object.keys(Ny).filter((CC => Number.isNaN(Number(CC)) && !CC.endsWith("_Departed") && !1 !== yC[CC])).forEach((CC => {
        let FC = uC(CC);
        const IC = vC(CC);
        if (window.PointerEvent) switch (Ny[CC]) {
          case Ny.MouseDown:
          case Ny.MouseUp:
            FC = FC.replace("mouse", "pointer");
            break;
          case Ny.TouchStart:
          case Ny.TouchEnd:
            return
        }
        kC.push(qg(FC, IC, zC))
      })), Oy((() => {
        kC.forEach((CC => CC()))
      }))
    }

    function Dy(CC) {
      let {
        scrollCb: FC,
        doc: zC,
        mirror: IC,
        blockClass: wC,
        blockSelector: cC,
        sampling: gC
      } = CC;
      const yC = Oy(Tg(Oy((CC => {
        const gC = xy(CC);
        if (!gC || eg(gC, wC, cC, !0)) return;
        const yC = IC.getId(gC);
        if (gC === zC && zC.defaultView) {
          const CC = Xg(zC.defaultView);
          FC({
            id: yC,
            x: CC.left,
            y: CC.top
          })
        } else FC({
          id: yC,
          x: gC.scrollLeft,
          y: gC.scrollTop
        })
      })), gC.scroll || 100));
      return qg("scroll", yC, zC)
    }

    function uy(CC, FC) {
      let {
        viewportResizeCb: zC
      } = CC, {
        win: IC
      } = FC, wC = -1, cC = -1;
      return qg("resize", Oy(Tg(Oy((() => {
        const CC = mg(),
          FC = Lg();
        wC === CC && cC === FC || (zC({
          width: Number(FC),
          height: Number(CC)
        }), wC = CC, cC = FC)
      })), 200)), IC)
    }
    const qy = ["INPUT", "TEXTAREA", "SELECT"],
      dy = new WeakMap;

    function hy(CC) {
      let {
        inputCb: FC,
        doc: zC,
        mirror: IC,
        blockClass: wC,
        blockSelector: cC,
        ignoreClass: gC,
        ignoreSelector: yC,
        maskInputOptions: kC,
        maskInputFn: GC,
        sampling: vC,
        userTriggeredOnInput: pC
      } = CC;

      function nC(CC) {
        let FC = xy(CC);
        const IC = CC.isTrusted,
          vC = FC && FC.tagName;
        if (FC && "OPTION" === vC && (FC = ug.parentElement(FC)), !FC || !vC || qy.indexOf(vC) < 0 || eg(FC, wC, cC, !0)) return;
        if (FC.classList.contains(gC) || yC && FC.matches(yC)) return;
        let nC = FC.value,
          NC = !1;
        const iC = hC(FC) || "";
        "radio" === iC || "checkbox" === iC ? NC = FC.checked : (kC[vC.toLowerCase()] || kC[iC]) && (nC = DC({
          element: FC,
          maskInputOptions: kC,
          tagName: vC,
          type: iC,
          value: nC,
          maskInputFn: GC
        })), MC(FC, pC ? {
          text: nC,
          isChecked: NC,
          userTriggered: IC
        } : {
          text: nC,
          isChecked: NC
        });
        const tC = FC.name;
        "radio" === iC && tC && NC && zC.querySelectorAll(`input[type="radio"][name="${tC}"]`).forEach((CC => {
          if (CC !== FC) {
            const FC = CC.value;
            MC(CC, pC ? {
              text: FC,
              isChecked: !NC,
              userTriggered: !1
            } : {
              text: FC,
              isChecked: !NC
            })
          }
        }))
      }

      function MC(CC, zC) {
        const wC = dy.get(CC);
        if (!wC || wC.text !== zC.text || wC.isChecked !== zC.isChecked) {
          dy.set(CC, zC);
          const wC = IC.getId(CC);
          Oy(FC)({
            ...zC,
            id: wC
          })
        }
      }
      const NC = ("last" === vC.input ? ["change"] : ["input", "change"]).map((CC => qg(CC, Oy(nC), zC))),
        iC = zC.defaultView;
      if (!iC) return () => {
        NC.forEach((CC => CC()))
      };
      const tC = iC.Object.getOwnPropertyDescriptor(iC.HTMLInputElement.prototype, "value"),
        JC = [
          [iC.HTMLInputElement.prototype, "value"],
          [iC.HTMLInputElement.prototype, "checked"],
          [iC.HTMLSelectElement.prototype, "value"],
          [iC.HTMLTextAreaElement.prototype, "value"],
          [iC.HTMLSelectElement.prototype, "selectedIndex"],
          [iC.HTMLOptionElement.prototype, "selected"]
        ];
      return tC && tC.set && NC.push(...JC.map((CC => Bg(CC[0], CC[1], {
        set() {
          Oy(nC)({
            target: this,
            isTrusted: !1
          })
        }
      }, !1, iC)))), Oy((() => {
        NC.forEach((CC => CC()))
      }))
    }

    function Ty(CC) {
      return function CC(FC, zC) {
        if (ry("CSSGroupingRule") && FC.parentRule instanceof CSSGroupingRule || ry("CSSMediaRule") && FC.parentRule instanceof CSSMediaRule || ry("CSSSupportsRule") && FC.parentRule instanceof CSSSupportsRule || ry("CSSConditionRule") && FC.parentRule instanceof CSSConditionRule) {
          const IC = Array.from(FC.parentRule.cssRules).indexOf(FC);
          return zC.unshift(IC), CC(FC.parentRule, zC)
        }
        if (FC.parentStyleSheet) {
          const CC = Array.from(FC.parentStyleSheet.cssRules).indexOf(FC);
          zC.unshift(CC)
        }
        return zC
      }(CC, [])
    }

    function By(CC, FC, zC) {
      let IC, wC;
      return CC ? (CC.ownerNode ? IC = FC.getId(CC.ownerNode) : wC = zC.getId(CC), {
        styleId: wC,
        id: IC
      }) : {}
    }

    function Xy(CC, FC) {
      let {
        styleSheetRuleCb: zC,
        mirror: IC,
        stylesheetManager: wC
      } = CC, {
        win: cC
      } = FC;
      if (!cC.CSSStyleSheet || !cC.CSSStyleSheet.prototype) return () => {};
      const gC = cC.CSSStyleSheet.prototype.insertRule;
      cC.CSSStyleSheet.prototype.insertRule = new Proxy(gC, {
        apply: Oy(((CC, FC, cC) => {
          const [gC, yC] = cC, {
            id: kC,
            styleId: GC
          } = By(FC, IC, wC.styleMirror);
          return (kC && -1 !== kC || GC && -1 !== GC) && zC({
            id: kC,
            styleId: GC,
            adds: [{
              rule: gC,
              index: yC
            }]
          }), CC.apply(FC, cC)
        }))
      }), cC.CSSStyleSheet.prototype.addRule = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
        const IC = `${CC} { ${FC} }`;
        return cC.CSSStyleSheet.prototype.insertRule.apply(this, [IC, zC])
      };
      const yC = cC.CSSStyleSheet.prototype.deleteRule;
      let kC, GC;
      cC.CSSStyleSheet.prototype.deleteRule = new Proxy(yC, {
        apply: Oy(((CC, FC, cC) => {
          const [gC] = cC, {
            id: yC,
            styleId: kC
          } = By(FC, IC, wC.styleMirror);
          return (yC && -1 !== yC || kC && -1 !== kC) && zC({
            id: yC,
            styleId: kC,
            removes: [{
              index: gC
            }]
          }), CC.apply(FC, cC)
        }))
      }), cC.CSSStyleSheet.prototype.removeRule = function(CC) {
        return cC.CSSStyleSheet.prototype.deleteRule.apply(this, [CC])
      }, cC.CSSStyleSheet.prototype.replace && (kC = cC.CSSStyleSheet.prototype.replace, cC.CSSStyleSheet.prototype.replace = new Proxy(kC, {
        apply: Oy(((CC, FC, cC) => {
          const [gC] = cC, {
            id: yC,
            styleId: kC
          } = By(FC, IC, wC.styleMirror);
          return (yC && -1 !== yC || kC && -1 !== kC) && zC({
            id: yC,
            styleId: kC,
            replace: gC
          }), CC.apply(FC, cC)
        }))
      })), cC.CSSStyleSheet.prototype.replaceSync && (GC = cC.CSSStyleSheet.prototype.replaceSync, cC.CSSStyleSheet.prototype.replaceSync = new Proxy(GC, {
        apply: Oy(((CC, FC, cC) => {
          const [gC] = cC, {
            id: yC,
            styleId: kC
          } = By(FC, IC, wC.styleMirror);
          return (yC && -1 !== yC || kC && -1 !== kC) && zC({
            id: yC,
            styleId: kC,
            replaceSync: gC
          }), CC.apply(FC, cC)
        }))
      }));
      const vC = {};
      Ay("CSSGroupingRule") ? vC.CSSGroupingRule = cC.CSSGroupingRule : (Ay("CSSMediaRule") && (vC.CSSMediaRule = cC.CSSMediaRule), Ay("CSSConditionRule") && (vC.CSSConditionRule = cC.CSSConditionRule), Ay("CSSSupportsRule") && (vC.CSSSupportsRule = cC.CSSSupportsRule));
      const pC = {};
      return Object.entries(vC).forEach((CC => {
        let [FC, cC] = CC;
        pC[FC] = {
          insertRule: cC.prototype.insertRule,
          deleteRule: cC.prototype.deleteRule
        }, cC.prototype.insertRule = new Proxy(pC[FC].insertRule, {
          apply: Oy(((CC, FC, cC) => {
            const [gC, yC] = cC, {
              id: kC,
              styleId: GC
            } = By(FC.parentStyleSheet, IC, wC.styleMirror);
            return (kC && -1 !== kC || GC && -1 !== GC) && zC({
              id: kC,
              styleId: GC,
              adds: [{
                rule: gC,
                index: [...Ty(FC), yC || 0]
              }]
            }), CC.apply(FC, cC)
          }))
        }), cC.prototype.deleteRule = new Proxy(pC[FC].deleteRule, {
          apply: Oy(((CC, FC, cC) => {
            const [gC] = cC, {
              id: yC,
              styleId: kC
            } = By(FC.parentStyleSheet, IC, wC.styleMirror);
            return (yC && -1 !== yC || kC && -1 !== kC) && zC({
              id: yC,
              styleId: kC,
              removes: [{
                index: [...Ty(FC), gC]
              }]
            }), CC.apply(FC, cC)
          }))
        })
      })), Oy((() => {
        cC.CSSStyleSheet.prototype.insertRule = gC, cC.CSSStyleSheet.prototype.deleteRule = yC, kC && (cC.CSSStyleSheet.prototype.replace = kC), GC && (cC.CSSStyleSheet.prototype.replaceSync = GC), Object.entries(vC).forEach((CC => {
          let [FC, zC] = CC;
          zC.prototype.insertRule = pC[FC].insertRule, zC.prototype.deleteRule = pC[FC].deleteRule
        }))
      }))
    }

    function my(CC, FC) {
      let {
        mirror: zC,
        stylesheetManager: IC
      } = CC;
      var wC, cC, gC;
      let yC = null;
      yC = "#document" === FC.nodeName ? zC.getId(FC) : zC.getId(ug.host(FC));
      const kC = "#document" === FC.nodeName ? null == (wC = FC.defaultView) ? void 0 : wC.Document : null == (gC = null == (cC = FC.ownerDocument) ? void 0 : cC.defaultView) ? void 0 : gC.ShadowRoot,
        GC = (null == kC ? void 0 : kC.prototype) ? Object.getOwnPropertyDescriptor(null == kC ? void 0 : kC.prototype, "adoptedStyleSheets") : void 0;
      return null !== yC && -1 !== yC && kC && GC ? (Object.defineProperty(FC, "adoptedStyleSheets", {
        configurable: GC.configurable,
        enumerable: GC.enumerable,
        get() {
          var CC;
          return null == (CC = GC.get) ? void 0 : CC.call(this)
        },
        set(CC) {
          var FC;
          const zC = null == (FC = GC.set) ? void 0 : FC.call(this, CC);
          if (null !== yC && -1 !== yC) try {
            IC.adoptStyleSheets(CC, yC)
          } catch (wC) {}
          return zC
        }
      }), Oy((() => {
        Object.defineProperty(FC, "adoptedStyleSheets", {
          configurable: GC.configurable,
          enumerable: GC.enumerable,
          get: GC.get,
          set: GC.set
        })
      }))) : () => {}
    }

    function Ly(CC, FC) {
      let {
        styleDeclarationCb: zC,
        mirror: IC,
        ignoreCSSAttributes: wC,
        stylesheetManager: cC
      } = CC, {
        win: gC
      } = FC;
      const yC = gC.CSSStyleDeclaration.prototype.setProperty;
      gC.CSSStyleDeclaration.prototype.setProperty = new Proxy(yC, {
        apply: Oy(((CC, FC, gC) => {
          var kC;
          const [GC, vC, pC] = gC;
          if (wC.has(GC)) return yC.apply(FC, [GC, vC, pC]);
          const {
            id: nC,
            styleId: MC
          } = By(null == (kC = FC.parentRule) ? void 0 : kC.parentStyleSheet, IC, cC.styleMirror);
          return (nC && -1 !== nC || MC && -1 !== MC) && zC({
            id: nC,
            styleId: MC,
            set: {
              property: GC,
              value: vC,
              priority: pC
            },
            index: Ty(FC.parentRule)
          }), CC.apply(FC, gC)
        }))
      });
      const kC = gC.CSSStyleDeclaration.prototype.removeProperty;
      return gC.CSSStyleDeclaration.prototype.removeProperty = new Proxy(kC, {
        apply: Oy(((CC, FC, gC) => {
          var yC;
          const [GC] = gC;
          if (wC.has(GC)) return kC.apply(FC, [GC]);
          const {
            id: vC,
            styleId: pC
          } = By(null == (yC = FC.parentRule) ? void 0 : yC.parentStyleSheet, IC, cC.styleMirror);
          return (vC && -1 !== vC || pC && -1 !== pC) && zC({
            id: vC,
            styleId: pC,
            remove: {
              property: GC
            },
            index: Ty(FC.parentRule)
          }), CC.apply(FC, gC)
        }))
      }), Oy((() => {
        gC.CSSStyleDeclaration.prototype.setProperty = yC, gC.CSSStyleDeclaration.prototype.removeProperty = kC
      }))
    }

    function ly(CC) {
      let {
        mediaInteractionCb: FC,
        blockClass: zC,
        blockSelector: IC,
        mirror: wC,
        sampling: cC,
        doc: gC
      } = CC;
      const yC = Oy((CC => Tg(Oy((cC => {
          const gC = xy(cC);
          if (!gC || eg(gC, zC, IC, !0)) return;
          const {
            currentTime: yC,
            volume: kC,
            muted: GC,
            playbackRate: vC,
            loop: pC
          } = gC;
          FC({
            type: CC,
            id: wC.getId(gC),
            currentTime: yC,
            volume: kC,
            muted: GC,
            playbackRate: vC,
            loop: pC
          })
        })), cC.media || 500))),
        kC = [qg("play", yC(Jy.Play), gC), qg("pause", yC(Jy.Pause), gC), qg("seeked", yC(Jy.Seeked), gC), qg("volumechange", yC(Jy.VolumeChange), gC), qg("ratechange", yC(Jy.RateChange), gC)];
      return Oy((() => {
        kC.forEach((CC => CC()))
      }))
    }

    function ey(CC) {
      let {
        fontCb: FC,
        doc: zC
      } = CC;
      const IC = zC.defaultView;
      if (!IC) return () => {};
      const wC = [],
        cC = new WeakMap,
        gC = IC.FontFace;
      IC.FontFace = function(CC, FC, zC) {
        const IC = new gC(CC, FC, zC);
        return cC.set(IC, {
          family: CC,
          buffer: "string" !== typeof FC,
          descriptors: zC,
          fontSource: "string" === typeof FC ? FC : JSON.stringify(Array.from(new Uint8Array(FC)))
        }), IC
      };
      const yC = Dg(zC.fonts, "add", (function(CC) {
        return function(zC) {
          return setTimeout(Oy((() => {
            const CC = cC.get(zC);
            CC && (FC(CC), cC.delete(zC))
          })), 0), CC.apply(this, [zC])
        }
      }));
      return wC.push((() => {
        IC.FontFace = gC
      })), wC.push(yC), Oy((() => {
        wC.forEach((CC => CC()))
      }))
    }

    function sy(CC) {
      const {
        doc: FC,
        mirror: zC,
        blockClass: IC,
        blockSelector: wC,
        selectionCb: cC
      } = CC;
      let gC = !0;
      const yC = Oy((() => {
        const CC = FC.getSelection();
        if (!CC || gC && (null == CC ? void 0 : CC.isCollapsed)) return;
        gC = CC.isCollapsed || !1;
        const yC = [],
          kC = CC.rangeCount || 0;
        for (let FC = 0; FC < kC; FC++) {
          const cC = CC.getRangeAt(FC),
            {
              startContainer: gC,
              startOffset: kC,
              endContainer: GC,
              endOffset: vC
            } = cC;
          eg(gC, IC, wC, !0) || eg(GC, IC, wC, !0) || yC.push({
            start: zC.getId(gC),
            startOffset: kC,
            end: zC.getId(GC),
            endOffset: vC
          })
        }
        cC({
          Tn: yC
        })
      }));
      return yC(), qg("selectionchange", yC)
    }

    function jy(CC) {
      let {
        doc: FC,
        customElementCb: zC
      } = CC;
      const IC = FC.defaultView;
      if (!IC || !IC.customElements) return () => {};
      return Dg(IC.customElements, "define", (function(CC) {
        return function(FC, IC, wC) {
          try {
            zC({
              define: {
                name: FC
              }
            })
          } catch (cC) {
            console.warn(`Custom element callback failed for ${FC}`)
          }
          return CC.apply(this, [FC, IC, wC])
        }
      }))
    }

    function Ky(CC, FC) {
      const {
        mutationCb: zC,
        mousemoveCb: IC,
        mouseInteractionCb: wC,
        scrollCb: cC,
        viewportResizeCb: gC,
        inputCb: yC,
        mediaInteractionCb: kC,
        styleSheetRuleCb: GC,
        styleDeclarationCb: vC,
        canvasMutationCb: pC,
        fontCb: nC,
        selectionCb: MC,
        customElementCb: NC
      } = CC;
      CC.mutationCb = function() {
        FC.mutation && FC.mutation(...arguments), zC(...arguments)
      }, CC.mousemoveCb = function() {
        FC.mousemove && FC.mousemove(...arguments), IC(...arguments)
      }, CC.mouseInteractionCb = function() {
        FC.mouseInteraction && FC.mouseInteraction(...arguments), wC(...arguments)
      }, CC.scrollCb = function() {
        FC.scroll && FC.scroll(...arguments), cC(...arguments)
      }, CC.viewportResizeCb = function() {
        FC.viewportResize && FC.viewportResize(...arguments), gC(...arguments)
      }, CC.inputCb = function() {
        FC.input && FC.input(...arguments), yC(...arguments)
      }, CC.mediaInteractionCb = function() {
        FC.mediaInteaction && FC.mediaInteaction(...arguments), kC(...arguments)
      }, CC.styleSheetRuleCb = function() {
        FC.styleSheetRule && FC.styleSheetRule(...arguments), GC(...arguments)
      }, CC.styleDeclarationCb = function() {
        FC.styleDeclaration && FC.styleDeclaration(...arguments), vC(...arguments)
      }, CC.canvasMutationCb = function() {
        FC.canvasMutation && FC.canvasMutation(...arguments), pC(...arguments)
      }, CC.fontCb = function() {
        FC.font && FC.font(...arguments), nC(...arguments)
      }, CC.selectionCb = function() {
        FC.selection && FC.selection(...arguments), MC(...arguments)
      }, CC.customElementCb = function() {
        FC.customElement && FC.customElement(...arguments), NC(...arguments)
      }
    }

    function Yy(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const zC = CC.doc.defaultView;
      if (!zC) return () => {};
      let IC;
      Ky(CC, FC);
      let wC = () => {};
      CC.recordDOM && ([IC, wC] = Zy(CC, CC.doc));
      const cC = Ey(CC),
        gC = Qy(CC),
        yC = Dy(CC),
        kC = uy(CC, {
          win: zC
        }),
        GC = hy(CC),
        vC = ly(CC);
      let pC = () => {},
        nC = () => {},
        MC = () => {},
        NC = () => {};
      CC.recordDOM && (pC = Xy(CC, {
        win: zC
      }), nC = my(CC, CC.doc), MC = Ly(CC, {
        win: zC
      }), CC.collectFonts && (NC = ey(CC)));
      const iC = sy(CC),
        tC = jy(CC),
        JC = [];
      for (const fC of CC.plugins) JC.push(fC.observer(fC.callback, zC, fC.options));
      return Oy((() => {
        by.forEach((CC => CC.reset())), null == IC || IC.disconnect(), wC(), cC(), gC(), yC(), kC(), GC(), vC(), pC(), nC(), MC(), NC(), iC(), tC(), JC.forEach((CC => CC()))
      }))
    }

    function ry(CC) {
      return "undefined" !== typeof window[CC]
    }

    function Ay(CC) {
      return Boolean("undefined" !== typeof window[CC] && window[CC].prototype && "insertRule" in window[CC].prototype && "deleteRule" in window[CC].prototype)
    }
    class oy {
      constructor(CC) {
        gC(this, "iframeIdToRemoteIdMap", new WeakMap), gC(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = CC
      }
      getId(CC, FC, zC, IC) {
        const wC = zC || this.getIdToRemoteIdMap(CC),
          cC = IC || this.getRemoteIdToIdMap(CC);
        let gC = wC.get(FC);
        return gC || (gC = this.generateIdFn(), wC.set(FC, gC), cC.set(gC, FC)), gC
      }
      getIds(CC, FC) {
        const zC = this.getIdToRemoteIdMap(CC),
          IC = this.getRemoteIdToIdMap(CC);
        return FC.map((FC => this.getId(CC, FC, zC, IC)))
      }
      getRemoteId(CC, FC, zC) {
        const IC = zC || this.getRemoteIdToIdMap(CC);
        if ("number" !== typeof FC) return FC;
        const wC = IC.get(FC);
        return wC || -1
      }
      getRemoteIds(CC, FC) {
        const zC = this.getRemoteIdToIdMap(CC);
        return FC.map((FC => this.getRemoteId(CC, FC, zC)))
      }
      reset(CC) {
        if (!CC) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(CC), this.iframeRemoteIdToIdMap.delete(CC)
      }
      getIdToRemoteIdMap(CC) {
        let FC = this.iframeIdToRemoteIdMap.get(CC);
        return FC || (FC = new Map, this.iframeIdToRemoteIdMap.set(CC, FC)), FC
      }
      getRemoteIdToIdMap(CC) {
        let FC = this.iframeRemoteIdToIdMap.get(CC);
        return FC || (FC = new Map, this.iframeRemoteIdToIdMap.set(CC, FC)), FC
      }
    }
    class Ck {
      constructor(CC) {
        gC(this, "iframes", new WeakMap), gC(this, "crossOriginIframeMap", new WeakMap), gC(this, "crossOriginIframeMirror", new oy(FF)), gC(this, "crossOriginIframeStyleMirror"), gC(this, "crossOriginIframeRootIdMap", new WeakMap), gC(this, "mirror"), gC(this, "mutationCb"), gC(this, "wrappedEmit"), gC(this, "loadListener"), gC(this, "stylesheetManager"), gC(this, "recordCrossOriginIframes"), this.mutationCb = CC.mutationCb, this.wrappedEmit = CC.wrappedEmit, this.stylesheetManager = CC.stylesheetManager, this.recordCrossOriginIframes = CC.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new oy(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = CC.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(CC) {
        this.iframes.set(CC, !0), CC.contentWindow && this.crossOriginIframeMap.set(CC.contentWindow, CC)
      }
      addLoadListener(CC) {
        this.loadListener = CC
      }
      attachIframe(CC, FC) {
        var zC, IC;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(CC),
            nextId: null,
            node: FC
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (zC = CC.contentWindow) || zC.addEventListener("message", this.handleMessage.bind(this))), null == (IC = this.loadListener) || IC.call(this, CC), CC.contentDocument && CC.contentDocument.adoptedStyleSheets && CC.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(CC.contentDocument.adoptedStyleSheets, this.mirror.getId(CC.contentDocument))
      }
      handleMessage(CC) {
        const FC = CC;
        if ("rrweb" !== FC.data.type || FC.origin !== FC.data.origin) return;
        if (!CC.source) return;
        const zC = this.crossOriginIframeMap.get(CC.source);
        if (!zC) return;
        const IC = this.transformCrossOriginEvent(zC, FC.data.event);
        IC && this.wrappedEmit(IC, FC.data.isCheckout)
      }
      transformCrossOriginEvent(CC, FC) {
        var zC;
        switch (FC.type) {
          case ny.FullSnapshot: {
            this.crossOriginIframeMirror.reset(CC), this.crossOriginIframeStyleMirror.reset(CC), this.replaceIdOnNode(FC.data.node, CC);
            const zC = FC.data.node.id;
            return this.crossOriginIframeRootIdMap.set(CC, zC), this.patchRootIdOnNode(FC.data.node, zC), {
              timestamp: FC.timestamp,
              type: ny.IncrementalSnapshot,
              data: {
                source: My.Mutation,
                adds: [{
                  parentId: this.mirror.getId(CC),
                  nextId: null,
                  node: FC.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case ny.Meta:
          case ny.Load:
          case ny.DomContentLoaded:
            return !1;
          case ny.Plugin:
            return FC;
          case ny.Custom:
            return this.replaceIds(FC.data.payload, CC, ["id", "parentId", "previousId", "nextId"]), FC;
          case ny.IncrementalSnapshot:
            switch (FC.data.source) {
              case My.Mutation:
                return FC.data.adds.forEach((FC => {
                  this.replaceIds(FC, CC, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(FC.node, CC);
                  const zC = this.crossOriginIframeRootIdMap.get(CC);
                  zC && this.patchRootIdOnNode(FC.node, zC)
                })), FC.data.removes.forEach((FC => {
                  this.replaceIds(FC, CC, ["parentId", "id"])
                })), FC.data.attributes.forEach((FC => {
                  this.replaceIds(FC, CC, ["id"])
                })), FC.data.texts.forEach((FC => {
                  this.replaceIds(FC, CC, ["id"])
                })), FC;
              case My.Drag:
              case My.TouchMove:
              case My.MouseMove:
                return FC.data.positions.forEach((FC => {
                  this.replaceIds(FC, CC, ["id"])
                })), FC;
              case My.ViewportResize:
                return !1;
              case My.MediaInteraction:
              case My.MouseInteraction:
              case My.Scroll:
              case My.CanvasMutation:
              case My.Input:
                return this.replaceIds(FC.data, CC, ["id"]), FC;
              case My.StyleSheetRule:
              case My.StyleDeclaration:
                return this.replaceIds(FC.data, CC, ["id"]), this.replaceStyleIds(FC.data, CC, ["styleId"]), FC;
              case My.Font:
                return FC;
              case My.Selection:
                return FC.data.Tn.forEach((FC => {
                  this.replaceIds(FC, CC, ["start", "end"])
                })), FC;
              case My.AdoptedStyleSheet:
                return this.replaceIds(FC.data, CC, ["id"]), this.replaceStyleIds(FC.data, CC, ["styleIds"]), null == (zC = FC.data.styles) || zC.forEach((FC => {
                  this.replaceStyleIds(FC, CC, ["styleId"])
                })), FC
            }
        }
        return !1
      }
      replace(CC, FC, zC, IC) {
        for (const wC of IC)(Array.isArray(FC[wC]) || "number" === typeof FC[wC]) && (Array.isArray(FC[wC]) ? FC[wC] = CC.getIds(zC, FC[wC]) : FC[wC] = CC.getId(zC, FC[wC]));
        return FC
      }
      replaceIds(CC, FC, zC) {
        return this.replace(this.crossOriginIframeMirror, CC, FC, zC)
      }
      replaceStyleIds(CC, FC, zC) {
        return this.replace(this.crossOriginIframeStyleMirror, CC, FC, zC)
      }
      replaceIdOnNode(CC, FC) {
        this.replaceIds(CC, FC, ["id", "rootId"]), "childNodes" in CC && CC.childNodes.forEach((CC => {
          this.replaceIdOnNode(CC, FC)
        }))
      }
      patchRootIdOnNode(CC, FC) {
        CC.type === Uy.Document || CC.rootId || (CC.rootId = FC), "childNodes" in CC && CC.childNodes.forEach((CC => {
          this.patchRootIdOnNode(CC, FC)
        }))
      }
    }
    class Fk {
      constructor(CC) {
        gC(this, "shadowDoms", new WeakSet), gC(this, "mutationCb"), gC(this, "scrollCb"), gC(this, "bypassOptions"), gC(this, "mirror"), gC(this, "restoreHandlers", []), this.mutationCb = CC.mutationCb, this.scrollCb = CC.scrollCb, this.bypassOptions = CC.bypassOptions, this.mirror = CC.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(CC, FC) {
        if (!aC(CC)) return;
        if (this.shadowDoms.has(CC)) return;
        this.shadowDoms.add(CC);
        const [zC] = Zy({
          ...this.bypassOptions,
          doc: FC,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, CC);
        this.restoreHandlers.push((() => zC.disconnect())), this.restoreHandlers.push(Dy({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: CC,
          mirror: this.mirror
        })), setTimeout((() => {
          CC.adoptedStyleSheets && CC.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(CC.adoptedStyleSheets, this.mirror.getId(ug.host(CC))), this.restoreHandlers.push(my({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, CC))
        }), 0)
      }
      observeAttachShadow(CC) {
        CC.contentWindow && CC.contentDocument && this.patchAttachShadow(CC.contentWindow.Element, CC.contentDocument)
      }
      patchAttachShadow(CC, FC) {
        const zC = this;
        this.restoreHandlers.push(Dg(CC.prototype, "attachShadow", (function(CC) {
          return function(IC) {
            const wC = CC.call(this, IC),
              cC = ug.shadowRoot(this);
            return cC && py(this) && zC.addShadowRoot(cC, FC), wC
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((CC => {
          try {
            CC()
          } catch (FC) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var zk = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ik = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), wk = 0; wk < 64; wk++) Ik[zk.charCodeAt(wk)] = wk;
    var ck = function(CC) {
        var FC, zC = new Uint8Array(CC),
          IC = zC.length,
          wC = "";
        for (FC = 0; FC < IC; FC += 3) wC += zk[zC[FC] >> 2], wC += zk[(3 & zC[FC]) << 4 | zC[FC + 1] >> 4], wC += zk[(15 & zC[FC + 1]) << 2 | zC[FC + 2] >> 6], wC += zk[63 & zC[FC + 2]];
        return IC % 3 === 2 ? wC = wC.substring(0, wC.length - 1) + "=" : IC % 3 === 1 && (wC = wC.substring(0, wC.length - 2) + "=="), wC
      },
      gk = function(CC) {
        var FC, zC, IC, wC, cC, gC = .75 * CC.length,
          yC = CC.length,
          kC = 0;
        "=" === CC[CC.length - 1] && (gC--, "=" === CC[CC.length - 2] && gC--);
        var GC = new ArrayBuffer(gC),
          vC = new Uint8Array(GC);
        for (FC = 0; FC < yC; FC += 4) zC = Ik[CC.charCodeAt(FC)], IC = Ik[CC.charCodeAt(FC + 1)], wC = Ik[CC.charCodeAt(FC + 2)], cC = Ik[CC.charCodeAt(FC + 3)], vC[kC++] = zC << 2 | IC >> 4, vC[kC++] = (15 & IC) << 4 | wC >> 2, vC[kC++] = (3 & wC) << 6 | 63 & cC;
        return GC
      };
    const yk = new Map;

    function kk(CC, FC) {
      let zC = yk.get(CC);
      return zC || (zC = new Map, yk.set(CC, zC)), zC.has(FC) || zC.set(FC, []), zC.get(FC)
    }
    const Gk = (CC, FC, zC) => {
      if (!CC || !nk(CC, FC) && "object" !== typeof CC) return;
      const IC = kk(zC, CC.constructor.name);
      let wC = IC.indexOf(CC);
      return -1 === wC && (wC = IC.length, IC.push(CC)), wC
    };

    function vk(CC, FC, zC) {
      if (CC instanceof Array) return CC.map((CC => vk(CC, FC, zC)));
      if (null === CC) return CC;
      if (CC instanceof Float32Array || CC instanceof Float64Array || CC instanceof Int32Array || CC instanceof Uint32Array || CC instanceof Uint8Array || CC instanceof Uint16Array || CC instanceof Int16Array || CC instanceof Int8Array || CC instanceof Uint8ClampedArray) {
        return {
          rr_type: CC.constructor.name,
          args: [Object.values(CC)]
        }
      }
      if (CC instanceof ArrayBuffer) {
        return {
          rr_type: CC.constructor.name,
          base64: ck(CC)
        }
      }
      if (CC instanceof DataView) {
        return {
          rr_type: CC.constructor.name,
          args: [vk(CC.buffer, FC, zC), CC.byteOffset, CC.byteLength]
        }
      }
      if (CC instanceof HTMLImageElement) {
        const FC = CC.constructor.name,
          {
            src: zC
          } = CC;
        return {
          rr_type: FC,
          src: zC
        }
      }
      if (CC instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: CC.toDataURL()
        }
      }
      if (CC instanceof ImageData) {
        return {
          rr_type: CC.constructor.name,
          args: [vk(CC.data, FC, zC), CC.width, CC.height]
        }
      }
      if (nk(CC, FC) || "object" === typeof CC) {
        return {
          rr_type: CC.constructor.name,
          index: Gk(CC, FC, zC)
        }
      }
      return CC
    }
    const pk = (CC, FC, zC) => CC.map((CC => vk(CC, FC, zC))),
      nk = (CC, FC) => {
        const zC = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((CC => "function" === typeof FC[CC]));
        return Boolean(zC.find((zC => CC instanceof FC[zC])))
      };

    function Mk(CC, FC, zC, IC) {
      const wC = [],
        cC = Object.getOwnPropertyNames(FC.CanvasRenderingContext2D.prototype);
      for (const gC of cC) try {
        if ("function" !== typeof FC.CanvasRenderingContext2D.prototype[gC]) continue;
        const cC = Dg(FC.CanvasRenderingContext2D.prototype, gC, (function(wC) {
          return function() {
            for (var cC = arguments.length, yC = new Array(cC), kC = 0; kC < cC; kC++) yC[kC] = arguments[kC];
            return eg(this.canvas, zC, IC, !0) || setTimeout((() => {
              const zC = pk(yC, FC, this);
              CC(this.canvas, {
                type: ty["2D"],
                property: gC,
                args: zC
              })
            }), 0), wC.apply(this, yC)
          }
        }));
        wC.push(cC)
      } catch {
        const zC = Bg(FC.CanvasRenderingContext2D.prototype, gC, {
          set(FC) {
            CC(this.canvas, {
              type: ty["2D"],
              property: gC,
              args: [FC],
              setter: !0
            })
          }
        });
        wC.push(zC)
      }
      return () => {
        wC.forEach((CC => CC()))
      }
    }

    function Nk(CC) {
      return "experimental-webgl" === CC ? "webgl" : CC
    }

    function ik(CC, FC, zC, IC) {
      const wC = [];
      try {
        const cC = Dg(CC.HTMLCanvasElement.prototype, "getContext", (function(CC) {
          return function(wC) {
            for (var cC = arguments.length, gC = new Array(cC > 1 ? cC - 1 : 0), yC = 1; yC < cC; yC++) gC[yC - 1] = arguments[yC];
            if (!eg(this, FC, zC, !0)) {
              const CC = Nk(wC);
              if ("__context" in this || (this.__context = CC), IC && ["webgl", "webgl2"].includes(CC))
                if (gC[0] && "object" === typeof gC[0]) {
                  const CC = gC[0];
                  CC.preserveDrawingBuffer || (CC.preserveDrawingBuffer = !0)
                } else gC.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return CC.apply(this, [wC, ...gC])
          }
        }));
        wC.push(cC)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        wC.forEach((CC => CC()))
      }
    }

    function tk(CC, FC, zC, IC, wC, cC) {
      const gC = [],
        yC = Object.getOwnPropertyNames(CC);
      for (const kC of yC)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(kC)) try {
          if ("function" !== typeof CC[kC]) continue;
          const yC = Dg(CC, kC, (function(CC) {
            return function() {
              for (var gC = arguments.length, yC = new Array(gC), GC = 0; GC < gC; GC++) yC[GC] = arguments[GC];
              const vC = CC.apply(this, yC);
              if (Gk(vC, cC, this), "tagName" in this.canvas && !eg(this.canvas, IC, wC, !0)) {
                const CC = pk(yC, cC, this),
                  IC = {
                    type: FC,
                    property: kC,
                    args: CC
                  };
                zC(this.canvas, IC)
              }
              return vC
            }
          }));
          gC.push(yC)
        } catch {
          const IC = Bg(CC, kC, {
            set(CC) {
              zC(this.canvas, {
                type: FC,
                property: kC,
                args: [CC],
                setter: !0
              })
            }
          });
          gC.push(IC)
        }
      return gC
    }

    function Jk(CC, FC, zC, IC) {
      const wC = [];
      return "undefined" !== typeof FC.WebGLRenderingContext && wC.push(...tk(FC.WebGLRenderingContext.prototype, ty.WebGL, CC, zC, IC, FC)), "undefined" !== typeof FC.WebGL2RenderingContext && wC.push(...tk(FC.WebGL2RenderingContext.prototype, ty.WebGL2, CC, zC, IC, FC)), () => {
        wC.forEach((CC => CC()))
      }
    }
    const fk = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Uk = "undefined" !== typeof self && self.Blob && new Blob([fk], {
        type: "text/javascript;charset=utf-8"
      });

    function Sk(CC) {
      let FC;
      try {
        if (FC = Uk && (self.URL || self.webkitURL).createObjectURL(Uk), !FC) throw "";
        const zC = new Worker(FC, {
          name: null == CC ? void 0 : CC.name
        });
        return zC.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(FC)
        })), zC
      } catch (zC) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(fk), {
          name: null == CC ? void 0 : CC.name
        })
      } finally {
        FC && (self.URL || self.webkitURL).revokeObjectURL(FC)
      }
    }
    class Pk {
      constructor(CC) {
        gC(this, "pendingCanvasMutations", new Map), gC(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), gC(this, "mirror"), gC(this, "mutationCb"), gC(this, "resetObservers"), gC(this, "frozen", !1), gC(this, "locked", !1), gC(this, "processMutation", ((CC, FC) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(CC) || this.pendingCanvasMutations.set(CC, []), this.pendingCanvasMutations.get(CC).push(FC)
        }));
        const {
          sampling: FC = "all",
          win: zC,
          blockClass: IC,
          blockSelector: wC,
          recordCanvas: cC,
          dataURLOptions: yC
        } = CC;
        this.mutationCb = CC.mutationCb, this.mirror = CC.mirror, cC && "all" === FC && this.initCanvasMutationObserver(zC, IC, wC), cC && "number" === typeof FC && this.initCanvasFPSObserver(FC, zC, IC, wC, {
          dataURLOptions: yC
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
      initCanvasFPSObserver(CC, FC, zC, IC, wC) {
        const cC = ik(FC, zC, IC, !0),
          gC = new Map,
          yC = new Sk;
        yC.onmessage = CC => {
          const {
            id: FC
          } = CC.data;
          if (gC.set(FC, !1), !("base64" in CC.data)) return;
          const {
            base64: zC,
            type: IC,
            width: wC,
            height: cC
          } = CC.data;
          this.mutationCb({
            id: FC,
            type: ty["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, wC, cC]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: zC
                  }],
                  type: IC
                }]
              }, 0, 0]
            }]
          })
        };
        const kC = 1e3 / CC;
        let GC, vC = 0;
        const pC = () => {
            const CC = [];
            return FC.document.querySelectorAll("canvas").forEach((FC => {
              eg(FC, zC, IC, !0) || CC.push(FC)
            })), CC
          },
          nC = CC => {
            vC && CC - vC < kC || (vC = CC, pC().forEach((async CC => {
              var FC;
              const zC = this.mirror.getId(CC);
              if (gC.get(zC)) return;
              if (0 === CC.width || 0 === CC.height) return;
              if (gC.set(zC, !0), ["webgl", "webgl2"].includes(CC.__context)) {
                const zC = CC.getContext(CC.__context);
                !1 === (null == (FC = null == zC ? void 0 : zC.getContextAttributes()) ? void 0 : FC.preserveDrawingBuffer) && zC.clear(zC.COLOR_BUFFER_BIT)
              }
              const IC = await createImageBitmap(CC);
              yC.postMessage({
                id: zC,
                bitmap: IC,
                width: CC.width,
                height: CC.height,
                dataURLOptions: wC.dataURLOptions
              }, [IC])
            }))), GC = requestAnimationFrame(nC)
          };
        GC = requestAnimationFrame(nC), this.resetObservers = () => {
          cC(), cancelAnimationFrame(GC)
        }
      }
      initCanvasMutationObserver(CC, FC, zC) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const IC = ik(CC, FC, zC, !1),
          wC = Mk(this.processMutation.bind(this), CC, FC, zC),
          cC = Jk(this.processMutation.bind(this), CC, FC, zC);
        this.resetObservers = () => {
          IC(), wC(), cC()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const CC = FC => {
          this.rafStamps.latestId = FC, requestAnimationFrame(CC)
        };
        requestAnimationFrame(CC)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((CC, FC) => {
          const zC = this.mirror.getId(FC);
          this.flushPendingCanvasMutationFor(FC, zC)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(CC, FC) {
        if (this.frozen || this.locked) return;
        const zC = this.pendingCanvasMutations.get(CC);
        if (!zC || -1 === FC) return;
        const IC = zC.map((CC => {
            const {
              type: FC,
              ...zC
            } = CC;
            return zC
          })),
          {
            type: wC
          } = zC[0];
        this.mutationCb({
          id: FC,
          type: wC,
          commands: IC
        }), this.pendingCanvasMutations.delete(CC)
      }
    }
    class Wk {
      constructor(CC) {
        gC(this, "trackedLinkElements", new WeakSet), gC(this, "mutationCb"), gC(this, "adoptedStyleSheetCb"), gC(this, "styleMirror", new yy), this.mutationCb = CC.mutationCb, this.adoptedStyleSheetCb = CC.adoptedStyleSheetCb
      }
      attachLinkElement(CC, FC) {
        "_cssText" in FC.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: FC.id,
            attributes: FC.attributes
          }]
        }), this.trackLinkElement(CC)
      }
      trackLinkElement(CC) {
        this.trackedLinkElements.has(CC) || (this.trackedLinkElements.add(CC), this.trackStylesheetInLinkElement(CC))
      }
      adoptStyleSheets(CC, FC) {
        if (0 === CC.length) return;
        const zC = {
            id: FC,
            styleIds: []
          },
          IC = [];
        for (const wC of CC) {
          let CC;
          this.styleMirror.has(wC) ? CC = this.styleMirror.getId(wC) : (CC = this.styleMirror.add(wC), IC.push({
            styleId: CC,
            rules: Array.from(wC.rules || CSSRule, ((CC, FC) => ({
              rule: OC(CC, wC.href),
              index: FC
            })))
          })), zC.styleIds.push(CC)
        }
        IC.length > 0 && (zC.styles = IC), this.adoptedStyleSheetCb(zC)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(CC) {}
    }
    class Vk {
      constructor() {
        gC(this, "nodeMap", new WeakMap), gC(this, "active", !1)
      }
      inOtherBuffer(CC, FC) {
        const zC = this.nodeMap.get(CC);
        return zC && Array.from(zC).some((CC => CC !== FC))
      }
      add(CC, FC) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(CC, (this.nodeMap.get(CC) || new Set).add(FC))
      }
      destroy() {}
    }
    let ak, Hk, Rk, Ok = !1;
    try {
      if (2 !== Array.from([1], (CC => 2 * CC))[0]) {
        const CC = document.createElement("iframe");
        document.body.appendChild(CC), Array.from = (null == (IC = CC.contentWindow) ? void 0 : IC.Array.from) || Array.from, document.body.removeChild(CC)
      }
    } catch (fG) {
      console.debug("Unable to override Array.from", fG)
    }
    const bk = QC();

    function xk() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: FC,
        checkoutEveryNms: zC,
        checkoutEveryNth: IC,
        blockClass: wC = "rr-block",
        blockSelector: cC = null,
        ignoreClass: gC = "rr-ignore",
        ignoreSelector: yC = null,
        maskTextClass: kC = "rr-mask",
        maskTextSelector: GC = null,
        inlineStylesheet: vC = !0,
        maskAllInputs: pC,
        maskInputOptions: nC,
        slimDOMOptions: MC,
        maskInputFn: NC,
        maskTextFn: iC,
        hooks: tC,
        packFn: JC,
        sampling: fC = {},
        dataURLOptions: UC = {},
        mousemoveWait: SC,
        recordDOM: PC = !0,
        recordCanvas: WC = !1,
        recordCrossOriginIframes: VC = !1,
        recordAfter: aC = ("DOMContentLoaded" === CC.recordAfter ? CC.recordAfter : "load"),
        userTriggeredOnInput: HC = !1,
        collectFonts: RC = !1,
        inlineImages: OC = !1,
        plugins: bC,
        keepIframeSrcFn: xC = () => !1,
        ignoreCSSAttributes: ZC = new Set([]),
        errorHandler: EC
      } = CC;
      Ry = EC;
      const QC = !VC || window.parent === window;
      let DC = !1;
      if (!QC) try {
        window.parent.document && (DC = !1)
      } catch (jC) {
        DC = !0
      }
      if (QC && !FC) throw new Error("emit function is required");
      if (!QC && !DC) return () => {};
      void 0 !== SC && void 0 === fC.mousemove && (fC.mousemove = SC), bk.reset();
      const uC = !0 === pC ? {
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
        } : void 0 !== nC ? nC : {
          password: !0
        },
        qC = VF(MC);
      let dC;
      rg();
      let hC = 0;
      const TC = CC => {
        for (const FC of bC || []) FC.eventProcessor && (CC = FC.eventProcessor(CC));
        return JC && !DC && (CC = JC(CC)), CC
      };
      ak = (CC, wC) => {
        var cC;
        const gC = CC;
        if (gC.timestamp = Qg(), !(null == (cC = by[0]) ? void 0 : cC.isFrozen()) || gC.type === ny.FullSnapshot || gC.type === ny.IncrementalSnapshot && gC.data.source === My.Mutation || by.forEach((CC => CC.unfreeze())), QC) null == FC || FC(TC(gC), wC);
        else if (DC) {
          const CC = {
            type: "rrweb",
            event: TC(gC),
            origin: window.location.origin,
            isCheckout: wC
          };
          window.parent.postMessage(CC, "*")
        }
        if (gC.type === ny.FullSnapshot) dC = gC, hC = 0;
        else if (gC.type === ny.IncrementalSnapshot) {
          if (gC.data.source === My.Mutation && gC.data.isAttachIframe) return;
          hC++;
          const CC = IC && hC >= IC,
            FC = zC && gC.timestamp - dC.timestamp > zC;
          (CC || FC) && Hk(!0)
        }
      };
      const BC = CC => {
          ak({
            type: ny.IncrementalSnapshot,
            data: {
              source: My.Mutation,
              ...CC
            }
          })
        },
        XC = CC => ak({
          type: ny.IncrementalSnapshot,
          data: {
            source: My.Scroll,
            ...CC
          }
        }),
        mC = CC => ak({
          type: ny.IncrementalSnapshot,
          data: {
            source: My.CanvasMutation,
            ...CC
          }
        }),
        LC = new Wk({
          mutationCb: BC,
          adoptedStyleSheetCb: CC => ak({
            type: ny.IncrementalSnapshot,
            data: {
              source: My.AdoptedStyleSheet,
              ...CC
            }
          })
        }),
        lC = new Ck({
          mirror: bk,
          mutationCb: BC,
          stylesheetManager: LC,
          recordCrossOriginIframes: VC,
          wrappedEmit: ak
        });
      for (const YC of bC || []) YC.getMirror && YC.getMirror({
        nodeMirror: bk,
        crossOriginIframeMirror: lC.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: lC.crossOriginIframeStyleMirror
      });
      const eC = new Vk;
      Rk = new Pk({
        recordCanvas: WC,
        mutationCb: mC,
        win: window,
        blockClass: wC,
        blockSelector: cC,
        mirror: bk,
        sampling: fC.canvas,
        dataURLOptions: UC
      });
      const sC = new Fk({
        mutationCb: BC,
        scrollCb: XC,
        bypassOptions: {
          blockClass: wC,
          blockSelector: cC,
          maskTextClass: kC,
          maskTextSelector: GC,
          inlineStylesheet: vC,
          maskInputOptions: uC,
          dataURLOptions: UC,
          maskTextFn: iC,
          maskInputFn: NC,
          recordCanvas: WC,
          inlineImages: OC,
          sampling: fC,
          slimDOMOptions: qC,
          iframeManager: lC,
          stylesheetManager: LC,
          canvasManager: Rk,
          keepIframeSrcFn: xC,
          processedNodeManager: eC
        },
        mirror: bk
      });
      Hk = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!PC) return;
        ak({
          type: ny.Meta,
          data: {
            href: window.location.href,
            width: Lg(),
            height: mg()
          }
        }, CC), LC.reset(), sC.init(), by.forEach((CC => CC.lock()));
        const FC = RF(document, {
          mirror: bk,
          blockClass: wC,
          blockSelector: cC,
          maskTextClass: kC,
          maskTextSelector: GC,
          inlineStylesheet: vC,
          maskAllInputs: uC,
          maskTextFn: iC,
          maskInputFn: NC,
          slimDOM: qC,
          dataURLOptions: UC,
          recordCanvas: WC,
          inlineImages: OC,
          onSerialize: CC => {
            Cy(CC, bk) && lC.addIframe(CC), Fy(CC, bk) && LC.trackLinkElement(CC), Iy(CC) && sC.addShadowRoot(ug.shadowRoot(CC), document)
          },
          onIframeLoad: (CC, FC) => {
            lC.attachIframe(CC, FC), sC.observeAttachShadow(CC)
          },
          onStylesheetLoad: (CC, FC) => {
            LC.attachLinkElement(CC, FC)
          },
          keepIframeSrcFn: xC
        });
        if (!FC) return console.warn("Failed to snapshot the document");
        ak({
          type: ny.FullSnapshot,
          data: {
            node: FC,
            initialOffset: Xg(window)
          }
        }, CC), by.forEach((CC => CC.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && LC.adoptStyleSheets(document.adoptedStyleSheets, bk.getId(document))
      };
      try {
        const CC = [],
          FC = CC => {
            var FC;
            return Oy(Yy)({
              mutationCb: BC,
              mousemoveCb: (CC, FC) => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: FC,
                  positions: CC
                }
              }),
              mouseInteractionCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.MouseInteraction,
                  ...CC
                }
              }),
              scrollCb: XC,
              viewportResizeCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.ViewportResize,
                  ...CC
                }
              }),
              inputCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.Input,
                  ...CC
                }
              }),
              mediaInteractionCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.MediaInteraction,
                  ...CC
                }
              }),
              styleSheetRuleCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.StyleSheetRule,
                  ...CC
                }
              }),
              styleDeclarationCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.StyleDeclaration,
                  ...CC
                }
              }),
              canvasMutationCb: mC,
              fontCb: CC => ak({
                type: ny.IncrementalSnapshot,
                data: {
                  source: My.Font,
                  ...CC
                }
              }),
              selectionCb: CC => {
                ak({
                  type: ny.IncrementalSnapshot,
                  data: {
                    source: My.Selection,
                    ...CC
                  }
                })
              },
              customElementCb: CC => {
                ak({
                  type: ny.IncrementalSnapshot,
                  data: {
                    source: My.CustomElement,
                    ...CC
                  }
                })
              },
              blockClass: wC,
              ignoreClass: gC,
              ignoreSelector: yC,
              maskTextClass: kC,
              maskTextSelector: GC,
              maskInputOptions: uC,
              inlineStylesheet: vC,
              sampling: fC,
              recordDOM: PC,
              recordCanvas: WC,
              inlineImages: OC,
              userTriggeredOnInput: HC,
              collectFonts: RC,
              doc: CC,
              maskInputFn: NC,
              maskTextFn: iC,
              keepIframeSrcFn: xC,
              blockSelector: cC,
              slimDOMOptions: qC,
              dataURLOptions: UC,
              mirror: bk,
              iframeManager: lC,
              stylesheetManager: LC,
              shadowDomManager: sC,
              processedNodeManager: eC,
              canvasManager: Rk,
              ignoreCSSAttributes: ZC,
              plugins: (null == (FC = null == bC ? void 0 : bC.filter((CC => CC.observer))) ? void 0 : FC.map((CC => ({
                observer: CC.observer,
                options: CC.options,
                callback: FC => ak({
                  type: ny.Plugin,
                  data: {
                    plugin: CC.name,
                    payload: FC
                  }
                })
              })))) || []
            }, tC)
          };
        lC.addLoadListener((zC => {
          try {
            CC.push(FC(zC.contentDocument))
          } catch (IC) {
            console.warn(IC)
          }
        }));
        const zC = () => {
          Hk(), CC.push(FC(document)), Ok = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? zC() : (CC.push(qg("DOMContentLoaded", (() => {
          ak({
            type: ny.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === aC && zC()
        }))), CC.push(qg("load", (() => {
          ak({
            type: ny.Load,
            data: {}
          }), "load" === aC && zC()
        }), window))), () => {
          CC.forEach((CC => {
            try {
              CC()
            } catch (FC) {
              String(FC).toLowerCase().includes("cross-origin") || console.warn(FC)
            }
          })), eC.destroy(), Ok = !1, Ry = void 0
        }
      } catch (KC) {
        console.warn(KC)
      }
    }

    function Zk() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in FC.documentElement.style && !0 !== CC.__forceSmoothScrollPolyfill__) return;
      const zC = CC.HTMLElement || CC.Element,
        IC = {
          scroll: CC.scroll || CC.scrollTo,
          scrollBy: CC.scrollBy,
          elementScroll: zC.prototype.scroll || yC,
          scrollIntoView: zC.prototype.scrollIntoView
        },
        wC = CC.performance && CC.performance.now ? CC.performance.now.bind(CC.performance) : Date.now;
      const cC = (gC = CC.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(gC) ? 1 : 0);
      var gC;

      function yC(CC, FC) {
        this.scrollLeft = CC, this.scrollTop = FC
      }

      function kC(CC) {
        if (null === CC || "object" !== typeof CC || void 0 === CC.behavior || "auto" === CC.behavior || "instant" === CC.behavior) return !0;
        if ("object" === typeof CC && "smooth" === CC.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + CC.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function GC(CC, FC) {
        return "Y" === FC ? CC.clientHeight + cC < CC.scrollHeight : "X" === FC ? CC.clientWidth + cC < CC.scrollWidth : void 0
      }

      function vC(FC, zC) {
        const IC = CC.getComputedStyle(FC, null)["overflow" + zC];
        return "auto" === IC || "scroll" === IC
      }

      function pC(CC) {
        const FC = GC(CC, "Y") && vC(CC, "Y"),
          zC = GC(CC, "X") && vC(CC, "X");
        return FC || zC
      }

      function nC(CC) {
        for (; CC !== FC.body && !1 === pC(CC);) CC = CC.parentNode || CC.host;
        return CC
      }

      function MC(FC) {
        let zC, IC, cC, gC = (wC() - FC.startTime) / 468;
        var yC;
        gC = gC > 1 ? 1 : gC, yC = gC, zC = .5 * (1 - Math.cos(Math.PI * yC)), IC = FC.startX + (FC.x - FC.startX) * zC, cC = FC.startY + (FC.y - FC.startY) * zC, FC.method.call(FC.scrollable, IC, cC), IC === FC.x && cC === FC.y || CC.requestAnimationFrame(MC.bind(CC, FC))
      }

      function NC(zC, cC, gC) {
        let kC, GC, vC, pC;
        const nC = wC();
        zC === FC.body ? (kC = CC, GC = CC.scrollX || CC.pageXOffset, vC = CC.scrollY || CC.pageYOffset, pC = IC.scroll) : (kC = zC, GC = zC.scrollLeft, vC = zC.scrollTop, pC = yC), MC({
          scrollable: kC,
          method: pC,
          startTime: nC,
          startX: GC,
          startY: vC,
          x: cC,
          y: gC
        })
      }
      CC.scroll = CC.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== kC(arguments[0]) ? NC.call(CC, FC.body, void 0 !== arguments[0].left ? ~~arguments[0].left : CC.scrollX || CC.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : CC.scrollY || CC.pageYOffset) : IC.scroll.call(CC, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : CC.scrollX || CC.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : CC.scrollY || CC.pageYOffset))
      }, CC.scrollBy = function() {
        void 0 !== arguments[0] && (kC(arguments[0]) ? IC.scrollBy.call(CC, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : NC.call(CC, FC.body, ~~arguments[0].left + (CC.scrollX || CC.pageXOffset), ~~arguments[0].top + (CC.scrollY || CC.pageYOffset)))
      }, zC.prototype.scroll = zC.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === kC(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void IC.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const CC = arguments[0].left,
          FC = arguments[0].top;
        NC.call(this, this, "undefined" === typeof CC ? this.scrollLeft : ~~CC, "undefined" === typeof FC ? this.scrollTop : ~~FC)
      }, zC.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== kC(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : IC.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, zC.prototype.scrollIntoView = function() {
        if (!0 === kC(arguments[0])) return void IC.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const zC = nC(this),
          wC = zC.getBoundingClientRect(),
          cC = this.getBoundingClientRect();
        zC !== FC.body ? (NC.call(this, zC, zC.scrollLeft + cC.left - wC.left, zC.scrollTop + cC.top - wC.top), "fixed" !== CC.getComputedStyle(zC).position && CC.scrollBy({
          left: wC.left,
          top: wC.top,
          behavior: "smooth"
        })) : CC.scrollBy({
          left: cC.left,
          top: cC.top,
          behavior: "smooth"
        })
      }
    }
    xk.addCustomEvent = (CC, FC) => {
      if (!Ok) throw new Error("please add custom event after start recording");
      ak({
        type: ny.Custom,
        data: {
          tag: CC,
          payload: FC
        }
      })
    }, xk.freezePage = () => {
      by.forEach((CC => CC.freeze()))
    }, xk.takeFullSnapshot = CC => {
      if (!Ok) throw new Error("please take full snapshot after start recording");
      Hk(CC)
    }, xk.mirror = bk;
    class Ek {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          FC = arguments.length > 1 ? arguments[1] : void 0;
        gC(this, "timeOffset", 0), gC(this, "speed"), gC(this, "actions"), gC(this, "raf", null), gC(this, "lastTimestamp"), this.actions = CC, this.speed = FC.speed
      }
      addAction(CC) {
        const FC = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= CC.delay) this.actions.push(CC);
        else {
          const FC = this.findActionIndex(CC);
          this.actions.splice(FC, 0, CC)
        }
        FC && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const CC = performance.now();
        for (this.timeOffset += (CC - this.lastTimestamp) * this.speed, this.lastTimestamp = CC; this.actions.length;) {
          const CC = this.actions[0];
          if (!(this.timeOffset >= CC.delay)) break;
          this.actions.shift(), CC.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(CC) {
        this.speed = CC
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(CC) {
        let FC = 0,
          zC = this.actions.length - 1;
        for (; FC <= zC;) {
          const IC = Math.floor((FC + zC) / 2);
          if (this.actions[IC].delay < CC.delay) FC = IC + 1;
          else {
            if (!(this.actions[IC].delay > CC.delay)) return IC + 1;
            zC = IC - 1
          }
        }
        return FC
      }
    }

    function Qk(CC, FC) {
      if (CC.type === ny.IncrementalSnapshot && CC.data.source === My.MouseMove && CC.data.positions && CC.data.positions.length) {
        const zC = CC.data.positions[0].timeOffset,
          IC = CC.timestamp + zC;
        return CC.delay = IC - FC, IC - FC
      }
      return CC.delay = CC.timestamp - FC, CC.delay
    }

    function Dk(CC, FC) {
      var zC = "function" == typeof Symbol && CC[Symbol.iterator];
      if (!zC) return CC;
      var IC, wC, cC = zC.call(CC),
        gC = [];
      try {
        for (;
          (void 0 === FC || FC-- > 0) && !(IC = cC.next()).done;) gC.push(IC.value)
      } catch (yC) {
        wC = {
          error: yC
        }
      } finally {
        try {
          IC && !IC.done && (zC = cC.return) && zC.call(cC)
        } finally {
          if (wC) throw wC.error
        }
      }
      return gC
    }
    var uk, qk;
    (qk = uk || (uk = {}))[qk.NotStarted = 0] = "NotStarted", qk[qk.Running = 1] = "Running", qk[qk.Stopped = 2] = "Stopped";
    var dk = {
      type: "xstate.init"
    };

    function hk(CC) {
      return void 0 === CC ? [] : [].concat(CC)
    }

    function Tk(CC) {
      return {
        type: "xstate.assign",
        assignment: CC
      }
    }

    function Bk(CC, FC) {
      return "string" == typeof(CC = "string" == typeof CC && FC && FC[CC] ? FC[CC] : CC) ? {
        type: CC
      } : "function" == typeof CC ? {
        type: CC.name,
        exec: CC
      } : CC
    }

    function Xk(CC) {
      return function(FC) {
        return CC === FC
      }
    }

    function mk(CC) {
      return "string" == typeof CC ? {
        type: CC
      } : CC
    }

    function Lk(CC, FC) {
      return {
        value: CC,
        context: FC,
        actions: [],
        changed: !1,
        matches: Xk(CC)
      }
    }

    function lk(CC, FC, zC) {
      var IC = FC,
        wC = !1;
      return [CC.filter((function(CC) {
        if ("xstate.assign" === CC.type) {
          wC = !0;
          var FC = Object.assign({}, IC);
          return "function" == typeof CC.assignment ? FC = CC.assignment(IC, zC) : Object.keys(CC.assignment).forEach((function(wC) {
            FC[wC] = "function" == typeof CC.assignment[wC] ? CC.assignment[wC](IC, zC) : CC.assignment[wC]
          })), IC = FC, !1
        }
        return !0
      })), IC, wC]
    }

    function ek(CC, FC) {
      void 0 === FC && (FC = {});
      var zC = Dk(lk(hk(CC.states[CC.initial].entry).map((function(CC) {
          return Bk(CC, FC.actions)
        })), CC.context, dk), 2),
        IC = zC[0],
        wC = zC[1],
        cC = {
          config: CC,
          _options: FC,
          initialState: {
            value: CC.initial,
            actions: IC,
            context: wC,
            matches: Xk(CC.initial)
          },
          transition: function(FC, zC) {
            var IC, wC, gC = "string" == typeof FC ? {
                value: FC,
                context: CC.context
              } : FC,
              yC = gC.value,
              kC = gC.context,
              GC = mk(zC),
              vC = CC.states[yC];
            if (vC.on) {
              var pC = hk(vC.on[GC.type]);
              try {
                for (var nC = function(CC) {
                    var FC = "function" == typeof Symbol && Symbol.iterator,
                      zC = FC && CC[FC],
                      IC = 0;
                    if (zC) return zC.call(CC);
                    if (CC && "number" == typeof CC.length) return {
                      next: function() {
                        return CC && IC >= CC.length && (CC = void 0), {
                          value: CC && CC[IC++],
                          done: !CC
                        }
                      }
                    };
                    throw new TypeError(FC ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(pC), MC = nC.next(); !MC.done; MC = nC.next()) {
                  var NC = MC.value;
                  if (void 0 === NC) return Lk(yC, kC);
                  var iC = "string" == typeof NC ? {
                      target: NC
                    } : NC,
                    tC = iC.target,
                    JC = iC.actions,
                    fC = void 0 === JC ? [] : JC,
                    UC = iC.cond,
                    SC = void 0 === UC ? function() {
                      return !0
                    } : UC,
                    PC = void 0 === tC,
                    WC = null != tC ? tC : yC,
                    VC = CC.states[WC];
                  if (SC(kC, GC)) {
                    var aC = Dk(lk((PC ? hk(fC) : [].concat(vC.exit, fC, VC.entry).filter((function(CC) {
                        return CC
                      }))).map((function(CC) {
                        return Bk(CC, cC._options.actions)
                      })), kC, GC), 3),
                      HC = aC[0],
                      RC = aC[1],
                      OC = aC[2],
                      bC = null != tC ? tC : yC;
                    return {
                      value: bC,
                      context: RC,
                      actions: HC,
                      changed: tC !== yC || HC.length > 0 || OC,
                      matches: Xk(bC)
                    }
                  }
                }
              } catch (qk) {
                IC = {
                  error: qk
                }
              } finally {
                try {
                  MC && !MC.done && (wC = nC.return) && wC.call(nC)
                } finally {
                  if (IC) throw IC.error
                }
              }
            }
            return Lk(yC, kC)
          }
        };
      return cC
    }
    var sk = function(CC, FC) {
      return CC.actions.forEach((function(zC) {
        var IC = zC.exec;
        return IC && IC(CC.context, FC)
      }))
    };

    function jk(CC) {
      var FC = CC.initialState,
        zC = uk.NotStarted,
        IC = new Set,
        wC = {
          _machine: CC,
          send: function(wC) {
            zC === uk.Running && (FC = CC.transition(FC, wC), sk(FC, mk(wC)), IC.forEach((function(CC) {
              return CC(FC)
            })))
          },
          subscribe: function(CC) {
            return IC.add(CC), CC(FC), {
              unsubscribe: function() {
                return IC.delete(CC)
              }
            }
          },
          start: function(IC) {
            if (IC) {
              var cC = "object" == typeof IC ? IC : {
                context: CC.config.context,
                value: IC
              };
              FC = {
                value: cC.value,
                actions: [],
                context: cC.context,
                matches: Xk(cC.value)
              }
            }
            return zC = uk.Running, sk(FC, dk), wC
          },
          stop: function() {
            return zC = uk.Stopped, IC.clear(), wC
          },
          get state() {
            return FC
          },
          get status() {
            return zC
          }
        };
      return wC
    }

    function Kk(CC, FC) {
      for (let zC = CC.length - 1; zC >= 0; zC--) {
        const IC = CC[zC];
        if (IC.type === ny.Meta && IC.timestamp <= FC) return CC.slice(zC)
      }
      return CC
    }

    function Yk(CC, FC) {
      let {
        getCastFn: zC,
        applyEventsSynchronously: IC,
        emitter: wC
      } = FC;
      return jk(ek({
        id: "player",
        context: CC,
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
          castEvent: Tk({
            lastPlayedEvent: (CC, FC) => "CAST_EVENT" === FC.type ? FC.payload.event : CC.lastPlayedEvent
          }),
          recordTimeOffset: Tk(((CC, FC) => {
            let zC = CC.timeOffset;
            return "payload" in FC && "timeOffset" in FC.payload && (zC = FC.payload.timeOffset), {
              ...CC,
              timeOffset: zC,
              baselineTime: CC.events[0].timestamp + zC
            }
          })),
          play(CC) {
            var FC;
            const {
              timer: cC,
              events: gC,
              baselineTime: yC,
              lastPlayedEvent: kC
            } = CC;
            cC.clear();
            for (const zC of gC) Qk(zC, yC);
            const GC = Kk(gC, yC);
            let vC = null == kC ? void 0 : kC.timestamp;
            (null == kC ? void 0 : kC.type) === ny.IncrementalSnapshot && kC.data.source === My.MouseMove && (vC = kC.timestamp + (null == (FC = kC.data.positions[0]) ? void 0 : FC.timeOffset)), yC < (vC || 0) && wC.emit(fy.PlayBack);
            const pC = new Array;
            for (const IC of GC)
              if (!(vC && vC < yC && (IC.timestamp <= vC || IC === kC)))
                if (IC.timestamp < yC) pC.push(IC);
                else {
                  const CC = zC(IC, !1);
                  cC.addAction({
                    doAction: () => {
                      CC()
                    },
                    delay: IC.delay
                  })
                } IC(pC), wC.emit(fy.Flush), cC.start()
          },
          pause(CC) {
            CC.timer.clear()
          },
          resetLastPlayedEvent: Tk((CC => ({
            ...CC,
            lastPlayedEvent: null
          }))),
          startLive: Tk({
            baselineTime: (CC, FC) => (CC.timer.start(), "TO_LIVE" === FC.type && FC.payload.baselineTime ? FC.payload.baselineTime : Date.now())
          }),
          addEvent: Tk(((CC, FC) => {
            const {
              baselineTime: IC,
              timer: wC,
              events: cC
            } = CC;
            if ("ADD_EVENT" === FC.type) {
              const {
                event: CC
              } = FC.payload;
              Qk(CC, IC);
              let gC = cC.length - 1;
              if (!cC[gC] || cC[gC].timestamp <= CC.timestamp) cC.push(CC);
              else {
                let FC = -1,
                  zC = 0;
                for (; zC <= gC;) {
                  const FC = Math.floor((zC + gC) / 2);
                  cC[FC].timestamp <= CC.timestamp ? zC = FC + 1 : gC = FC - 1
                } - 1 === FC && (FC = zC), cC.splice(FC, 0, CC)
              }
              const yC = CC.timestamp < IC,
                kC = zC(CC, yC);
              yC ? kC() : wC.isActive() && wC.addAction({
                doAction: () => {
                  kC()
                },
                delay: CC.delay
              })
            }
            return {
              ...CC,
              events: cC
            }
          }))
        }
      }))
    }
    const rk = new Map;

    function Ak(CC, FC) {
      let zC = rk.get(CC);
      return zC || (zC = new Map, rk.set(CC, zC)), zC.has(FC) || zC.set(FC, []), zC.get(FC)
    }

    function CG(CC, FC, zC) {
      return async IC => {
        if (IC && "object" === typeof IC && "rr_type" in IC) {
          if (zC && (zC.isUnchanged = !1), "ImageBitmap" === IC.rr_type && "args" in IC) {
            const wC = await CG(CC, FC, zC)(IC.args);
            return await createImageBitmap.apply(null, wC)
          }
          if ("index" in IC) {
            if (zC || null === FC) return IC;
            const {
              rr_type: CC,
              index: wC
            } = IC;
            return Ak(FC, CC)[wC]
          }
          if ("args" in IC) {
            const {
              rr_type: wC,
              args: cC
            } = IC;
            return new(0, window[wC])(...await Promise.all(cC.map(CG(CC, FC, zC))))
          }
          if ("base64" in IC) return gk(IC.base64);
          if ("src" in IC) {
            const FC = CC.get(IC.src);
            if (FC) return FC;
            {
              const FC = new Image;
              return FC.src = IC.src, CC.set(IC.src, FC), FC
            }
          }
          if ("data" in IC && "Blob" === IC.rr_type) {
            const wC = await Promise.all(IC.data.map(CG(CC, FC, zC)));
            return new Blob(wC, {
              type: IC.type
            })
          }
        } else if (Array.isArray(IC)) {
          return await Promise.all(IC.map(CG(CC, FC, zC)))
        }
        return IC
      }
    }

    function FG(CC, FC) {
      try {
        return FC === ty.WebGL ? CC.getContext("webgl") || CC.getContext("experimental-webgl") : CC.getContext("webgl2")
      } catch (zC) {
        return null
      }
    }
    const zG = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];

    function IG(CC, FC) {
      if (!(null == FC ? void 0 : FC.constructor)) return;
      const {
        name: zC
      } = FC.constructor;
      if (!zG.includes(zC)) return;
      const IC = Ak(CC, zC);
      IC.includes(FC) || IC.push(FC)
    }
    async function wG(CC) {
      let {
        mutation: FC,
        target: zC,
        type: IC,
        imageMap: wC,
        errorHandler: cC
      } = CC;
      try {
        const CC = FG(zC, IC);
        if (!CC) return;
        if (FC.setter) return void(CC[FC.property] = FC.args[0]);
        const cC = CC[FC.property],
          gC = await Promise.all(FC.args.map(CG(wC, CC)));
        IG(CC, cC.apply(CC, gC))
      } catch (gC) {
        cC(FC, gC)
      }
    }
    async function cG(CC) {
      let {
        event: FC,
        mutations: zC,
        target: IC,
        imageMap: wC,
        errorHandler: cC
      } = CC;
      const gC = IC.getContext("2d");
      if (!gC) return void cC(zC[0], new Error("Canvas context is null"));
      const yC = zC.map((async CC => Promise.all(CC.args.map(CG(wC, gC)))));
      (await Promise.all(yC)).forEach(((CC, IC) => {
        const yC = zC[IC];
        try {
          if (yC.setter) return void(gC[yC.property] = yC.args[0]);
          const zC = gC[yC.property];
          "drawImage" === yC.property && "string" === typeof yC.args[0] ? (wC.get(FC), zC.apply(gC, yC.args)) : zC.apply(gC, CC)
        } catch (kC) {
          cC(yC, kC)
        }
      }))
    }
    async function gG(CC) {
      let {
        event: FC,
        mutation: zC,
        target: IC,
        imageMap: wC,
        canvasEventMap: cC,
        errorHandler: gC
      } = CC;
      try {
        const CC = cC.get(FC) || zC,
          yC = "commands" in CC ? CC.commands : [CC];
        if ([ty.WebGL, ty.WebGL2].includes(zC.type)) {
          for (let CC = 0; CC < yC.length; CC++) {
            const FC = yC[CC];
            await wG({
              mutation: FC,
              type: zC.type,
              target: IC,
              imageMap: wC,
              errorHandler: gC
            })
          }
          return
        }
        await cG({
          event: FC,
          mutations: yC,
          target: IC,
          imageMap: wC,
          errorHandler: gC
        })
      } catch (yC) {
        gC(zC, yC)
      }
    }
    class yG {
      constructor(CC) {
        gC(this, "mediaMap", new Map), gC(this, "warn"), gC(this, "service"), gC(this, "speedService"), gC(this, "emitter"), gC(this, "getCurrentTime"), gC(this, "metadataCallbackMap", new Map), this.warn = CC.warn, this.service = CC.service, this.speedService = CC.speedService, this.emitter = CC.emitter, this.getCurrentTime = CC.getCurrentTime, this.emitter.on(fy.Start, this.start.bind(this)), this.emitter.on(fy.SkipStart, this.start.bind(this)), this.emitter.on(fy.Pause, this.pause.bind(this)), this.emitter.on(fy.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((FC, zC) => {
          this.syncTargetWithState(zC), CC.pause && zC.pause()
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
      seekTo(CC) {
        let {
          time: FC,
          target: zC,
          mediaState: IC
        } = CC;
        if (IC.isPlaying) {
          const CC = (FC - IC.lastInteractionTimeOffset) / 1e3 * IC.playbackRate,
            wC = "duration" in zC && zC.duration;
          if (Number.isNaN(wC)) return void this.waitForMetadata(zC);
          let cC = IC.currentTimeAtLastInteraction + CC;
          zC.loop && !1 !== wC && (cC %= wC), zC.currentTime = cC
        } else zC.pause(), zC.currentTime = IC.currentTimeAtLastInteraction
      }
      waitForMetadata(CC) {
        if (this.metadataCallbackMap.has(CC)) return;
        if (!("addEventListener" in CC)) return;
        const FC = () => {
          this.metadataCallbackMap.delete(CC);
          const FC = this.mediaMap.get(CC);
          FC && this.seekTo({
            time: this.getCurrentTime(),
            target: CC,
            mediaState: FC
          })
        };
        this.metadataCallbackMap.set(CC, FC), CC.addEventListener("loadedmetadata", FC, {
          once: !0
        })
      }
      getMediaStateFromMutation(CC) {
        let {
          target: FC,
          timeOffset: zC,
          mutation: IC
        } = CC;
        const wC = this.mediaMap.get(FC),
          {
            type: cC,
            playbackRate: gC,
            currentTime: yC,
            muted: kC,
            volume: GC,
            loop: vC
          } = IC;
        return {
          isPlaying: cC === Jy.Play || cC !== Jy.Pause && ((null == wC ? void 0 : wC.isPlaying) || null !== FC.getAttribute("autoplay")),
          currentTimeAtLastInteraction: yC ?? (null == wC ? void 0 : wC.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: zC,
          playbackRate: gC ?? (null == wC ? void 0 : wC.playbackRate) ?? 1,
          volume: GC ?? (null == wC ? void 0 : wC.volume) ?? 1,
          muted: kC ?? (null == wC ? void 0 : wC.muted) ?? null === FC.getAttribute("muted"),
          loop: vC ?? (null == wC ? void 0 : wC.loop) ?? null === FC.getAttribute("loop")
        }
      }
      syncTargetWithState(CC) {
        const FC = this.mediaMap.get(CC);
        if (!FC) return;
        const {
          muted: zC,
          loop: IC,
          volume: wC,
          isPlaying: cC
        } = FC, gC = this.service.state.matches("paused"), yC = FC.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: CC,
            mediaState: FC
          }), CC.volume !== wC && (CC.volume = wC), CC.muted = zC, CC.loop = IC, CC.playbackRate !== yC && (CC.playbackRate = yC), cC && !gC ? CC.play() : CC.pause()
        } catch (kC) {
          this.warn(`Failed to replay media interactions: ${kC.message||kC}`)
        }
      }
      addMediaElements(CC, FC, zC) {
        if (!["AUDIO", "VIDEO"].includes(CC.nodeName)) return;
        const IC = CC,
          wC = zC.getMeta(IC);
        if (!wC || !("attributes" in wC)) return;
        const cC = this.service.state.matches("paused"),
          gC = wC.attributes;
        let yC = !1;
        yC = gC.rr_mediaState ? "played" === gC.rr_mediaState : null !== IC.getAttribute("autoplay"), yC && cC && IC.pause();
        let kC = 1;
        "number" === typeof gC.rr_mediaPlaybackRate && (kC = gC.rr_mediaPlaybackRate);
        let GC = !1;
        GC = "boolean" === typeof gC.rr_mediaMuted ? gC.rr_mediaMuted : null !== IC.getAttribute("muted");
        let vC = !1;
        vC = "boolean" === typeof gC.rr_mediaLoop ? gC.rr_mediaLoop : null !== IC.getAttribute("loop");
        let pC = 1;
        "number" === typeof gC.rr_mediaVolume && (pC = gC.rr_mediaVolume);
        let nC = 0;
        "number" === typeof gC.rr_mediaCurrentTime && (nC = gC.rr_mediaCurrentTime), this.mediaMap.set(IC, {
          isPlaying: yC,
          currentTimeAtLastInteraction: nC,
          lastInteractionTimeOffset: FC,
          playbackRate: kC,
          volume: pC,
          muted: GC,
          loop: vC
        }), this.syncTargetWithState(IC)
      }
      mediaMutation(CC) {
        let {
          target: FC,
          timeOffset: zC,
          mutation: IC
        } = CC;
        this.mediaMap.set(FC, this.getMediaStateFromMutation({
          target: FC,
          timeOffset: zC,
          mutation: IC
        })), this.syncTargetWithState(FC)
      }
      isSupportedMediaElement(CC) {
        return ["AUDIO", "VIDEO"].includes(CC.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function kG(CC, FC) {
      if ("DIALOG" !== CC.nodeName || CC instanceof uc) return;
      const zC = CC,
        IC = zC.open,
        wC = IC && zC.matches("dialog:modal"),
        cC = zC.getAttribute("rr_open_mode"),
        gC = "string" === typeof(null == FC ? void 0 : FC.attributes.open) || "string" === typeof zC.getAttribute("open"),
        yC = "modal" === cC;
      IC && !(wC && "non-modal" === cC || !wC && yC) || (zC.isConnected ? (IC && zC.close(), gC && (yC ? zC.showModal() : zC.show())) : console.warn("dialog is not attached to the dom", zC))
    }

    function GG(CC, FC) {
      if ("DIALOG" !== CC.nodeName || CC instanceof uc) return;
      const zC = CC;
      zC.isConnected ? null === FC.attributes.open && (zC.removeAttribute("open"), zC.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", zC)
    }
    const vG = function(CC) {
        return {
          all: CC = CC || new Map,
          on: function(FC, zC) {
            var IC = CC.get(FC);
            IC ? IC.push(zC) : CC.set(FC, [zC])
          },
          off: function(FC, zC) {
            var IC = CC.get(FC);
            IC && (zC ? IC.splice(IC.indexOf(zC) >>> 0, 1) : CC.set(FC, []))
          },
          emit: function(FC, zC) {
            var IC = CC.get(FC);
            IC && IC.slice().map((function(CC) {
              CC(zC)
            })), (IC = CC.get("*")) && IC.slice().map((function(CC) {
              CC(FC, zC)
            }))
          }
        }
      },
      pG = "[replayer]",
      nG = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function MG(CC) {
      return CC.type == ny.IncrementalSnapshot && (CC.data.source == My.TouchMove || CC.data.source == My.MouseInteraction && CC.data.type == Ny.TouchStart)
    }
    class NG {
      constructor(CC, FC) {
        var zC = this;
        if (gC(this, "wrapper"), gC(this, "iframe"), gC(this, "UNSAFE_replayCanvas", !1), gC(this, "service"), gC(this, "speedService"), gC(this, "config"), gC(this, "usingVirtualDom", !1), gC(this, "virtualDom", new yg), gC(this, "mouse"), gC(this, "mouseTail", null), gC(this, "tailPositions", []), gC(this, "emitter", vG()), gC(this, "nextUserInteractionEvent"), gC(this, "legacy_missingNodeRetryMap", {}), gC(this, "cache", UI()), gC(this, "imageMap", new Map), gC(this, "canvasEventMap", new Map), gC(this, "mirror", QC()), gC(this, "styleMirror", new yy), gC(this, "mediaManager"), gC(this, "firstFullSnapshot", null), gC(this, "newDocumentQueue", []), gC(this, "mousePos", null), gC(this, "touchActive", null), gC(this, "lastMouseDownEvent", null), gC(this, "lastHoveredRootNode"), gC(this, "lastSelectionData", null), gC(this, "constructedStyleMutations", []), gC(this, "adoptedStyleSheets", []), gC(this, "handleResize", (CC => {
            this.iframe.style.display = "inherit";
            for (const FC of [this.mouseTail, this.iframe]) FC && (FC.setAttribute("width", String(CC.width)), FC.setAttribute("height", String(CC.height)))
          })), gC(this, "applyEventsSynchronously", (CC => {
            for (const FC of CC) {
              switch (FC.type) {
                case ny.DomContentLoaded:
                case ny.Load:
                  continue;
                case ny.FullSnapshot:
                case ny.Meta:
                case ny.Plugin:
                case ny.IncrementalSnapshot:
              }
              this.getCastFn(FC, !0)()
            }
          })), gC(this, "getCastFn", (function(CC) {
            let FC, IC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (CC.type) {
              case ny.DomContentLoaded:
              case ny.Load:
                break;
              case ny.Custom:
                FC = () => {
                  zC.emitter.emit(fy.CustomEvent, CC)
                };
                break;
              case ny.Meta:
                FC = () => zC.emitter.emit(fy.Resize, {
                  width: CC.data.width,
                  height: CC.data.height
                });
                break;
              case ny.FullSnapshot:
                FC = () => {
                  var FC;
                  if (zC.firstFullSnapshot) {
                    if (zC.firstFullSnapshot === CC) return void(zC.firstFullSnapshot = !0)
                  } else zC.firstFullSnapshot = !0;
                  zC.mediaManager.reset(), zC.styleMirror.reset(), zC.rebuildFullSnapshot(CC, IC), null == (FC = zC.iframe.contentWindow) || FC.scrollTo(CC.data.initialOffset)
                };
                break;
              case ny.IncrementalSnapshot:
                FC = () => {
                  if (zC.applyIncremental(CC, IC), !IC && (CC === zC.nextUserInteractionEvent && (zC.nextUserInteractionEvent = null, zC.backToNormal()), zC.config.skipInactive && !zC.nextUserInteractionEvent)) {
                    for (const FC of zC.service.state.context.events)
                      if (!(FC.timestamp <= CC.timestamp) && zC.isUserInteraction(FC)) {
                        FC.delay - CC.delay > zC.config.inactivePeriodThreshold * zC.speedService.state.context.timer.speed && (zC.nextUserInteractionEvent = FC);
                        break
                      } if (zC.nextUserInteractionEvent) {
                      const FC = zC.nextUserInteractionEvent.delay - CC.delay,
                        IC = {
                          speed: Math.min(Math.round(FC / 5e3), zC.config.maxSpeed)
                        };
                      zC.speedService.send({
                        type: "FAST_FORWARD",
                        payload: IC
                      }), zC.emitter.emit(fy.SkipStart, IC)
                    }
                  }
                }
            }
            return () => {
              FC && FC();
              for (const FC of zC.config.plugins || []) FC.handler && FC.handler(CC, IC, {
                replayer: zC
              });
              zC.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: CC
                }
              });
              const wC = zC.service.state.context.events.length - 1;
              if (!zC.config.liveMode && CC === zC.service.state.context.events[wC]) {
                const FC = () => {
                  wC < zC.service.state.context.events.length - 1 || (zC.backToNormal(), zC.service.send("END"), zC.emitter.emit(fy.Finish))
                };
                let IC = 50;
                CC.type === ny.IncrementalSnapshot && CC.data.source === My.MouseMove && CC.data.positions.length && (IC += Math.max(0, -CC.data.positions[0].timeOffset)), setTimeout(FC, IC)
              }
              zC.emitter.emit(fy.EventCast, CC)
            }
          })), !(null == FC ? void 0 : FC.liveMode) && CC.length < 2) throw new Error("Replayer need at least 2 events.");
        const IC = {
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
          mouseTail: nG,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, IC, FC), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(fy.Resize, this.handleResize), this.setupDom();
        for (const gC of this.config.plugins || []) gC.getMirror && gC.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(fy.Flush, (() => {
          if (this.usingVirtualDom) {
            const zC = {
              mirror: this.mirror,
              applyCanvas: (CC, FC, zC) => {
                gG({
                  event: CC,
                  mutation: FC,
                  target: zC,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (CC, FC) => {
                CC.source === My.StyleSheetRule ? this.applyStyleSheetRule(CC, FC) : CC.source === My.StyleDeclaration && this.applyStyleDeclaration(CC, FC)
              },
              afterAppend: (CC, FC) => {
                for (const zC of this.config.plugins || []) zC.onBuild && zC.onBuild(CC, {
                  id: FC,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              oc(this.iframe.contentDocument, this.virtualDom, zC, this.virtualDom.mirror)
            } catch (CC) {
              this.warn(CC)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const CC in this.legacy_missingNodeRetryMap) try {
                const FC = this.legacy_missingNodeRetryMap[CC],
                  IC = wg(FC.node, this.mirror, this.virtualDom.mirror);
                oc(IC, FC.node, zC, this.virtualDom.mirror), FC.node = IC
              } catch (FC) {
                this.warn(FC)
              }
            this.constructedStyleMutations.forEach((CC => {
              this.applyStyleSheetMutation(CC)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((CC => {
              this.applyAdoptedStyleSheet(CC)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [CC, FC] = this.lastMouseDownEvent;
            CC.dispatchEvent(FC)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(fy.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const wC = new Ek([], {
          speed: this.config.speed
        });
        this.service = Yk({
          events: CC.map((CC => FC && FC.unpackFn ? FC.unpackFn(CC) : CC)).sort(((CC, FC) => CC.timestamp - FC.timestamp)),
          timer: wC,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((CC => {
          this.emitter.emit(fy.StateChange, {
            player: CC
          })
        })), this.speedService = jk(ek({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: wC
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
            setSpeed: (CC, FC) => {
              "payload" in FC && CC.timer.setSpeed(FC.payload.speed)
            },
            recordSpeed: Tk({
              normalSpeed: CC => CC.timer.speed
            }),
            restoreSpeed: CC => {
              CC.timer.setSpeed(CC.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((CC => {
          this.emitter.emit(fy.StateChange, {
            speed: CC
          })
        })), this.mediaManager = new yG({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const cC = this.service.state.context.events.find((CC => CC.type === ny.Meta)),
          yC = this.service.state.context.events.find((CC => CC.type === ny.FullSnapshot));
        if (cC) {
          const {
            width: CC,
            height: FC
          } = cC.data;
          setTimeout((() => {
            this.emitter.emit(fy.Resize, {
              width: CC,
              height: FC
            })
          }), 0)
        }
        yC && setTimeout((() => {
          var CC;
          this.firstFullSnapshot || (this.firstFullSnapshot = yC, this.rebuildFullSnapshot(yC), null == (CC = this.iframe.contentWindow) || CC.scrollTo(yC.data.initialOffset))
        }), 1), this.service.state.context.events.find(MG) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(CC, FC) {
        return this.emitter.on(CC, FC), this
      }
      off(CC, FC) {
        return this.emitter.off(CC, FC), this
      }
      setConfig(CC) {
        Object.keys(CC).forEach((FC => {
          CC[FC], this.config[FC] = CC[FC]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof CC.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: CC.speed
          }
        }), "undefined" !== typeof CC.mouseTail && (!1 === CC.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const CC = this.service.state.context.events[0],
          FC = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: CC.timestamp,
          endTime: FC.timestamp,
          totalTime: FC.timestamp - CC.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: CC,
          events: FC
        } = this.service.state.context;
        return CC - FC[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var FC, zC;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: CC
          }
        }), null == (zC = null == (FC = this.iframe.contentDocument) ? void 0 : FC.getElementsByTagName("html")[0]) || zC.classList.remove("rrweb-paused"), this.emitter.emit(fy.Start)
      }
      pause(CC) {
        var FC, zC;
        void 0 === CC && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof CC && (this.play(CC), this.service.send({
          type: "PAUSE"
        })), null == (zC = null == (FC = this.iframe.contentDocument) ? void 0 : FC.getElementsByTagName("html")[0]) || zC.classList.add("rrweb-paused"), this.emitter.emit(fy.Pause)
      }
      resume() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(CC), this.emitter.emit(fy.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(fy.Destroy)
      }
      startLive(CC) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: CC
          }
        })
      }
      addEvent(CC) {
        const FC = this.config.unpackFn ? this.config.unpackFn(CC) : CC;
        MG(FC) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: FC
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
        this.cache = UI()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = EI({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Zk(this.iframe.contentWindow, this.iframe.contentDocument), rg(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const zC = [],
          IC = new Set,
          wC = (FC, wC) => {
            if ("DIALOG" === FC.nodeName && IC.add(FC), this.collectIframeAndAttachDocument(zC, FC), this.mediaManager.isSupportedMediaElement(FC)) {
              const {
                events: zC
              } = this.service.state.context;
              this.mediaManager.addMediaElements(FC, CC.timestamp - zC[0].timestamp, this.mirror)
            }
            for (const CC of this.config.plugins || []) CC.onBuild && CC.onBuild(FC, {
              id: wC,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), ZI(CC.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: wC,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), wC(this.iframe.contentDocument, CC.data.node.id);
        for (const {
            mutationInQueue: yC,
            builtNode: kC
          }
          of zC) this.attachDocumentToIframe(yC, kC), this.newDocumentQueue = this.newDocumentQueue.filter((CC => CC !== yC));
        const {
          documentElement: cC,
          head: gC
        } = this.iframe.contentDocument;
        this.insertStyleRules(cC, gC), IC.forEach((CC => kG(CC))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(fy.FullsnapshotRebuilded, CC), FC || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(CC, FC) {
        var zC;
        const IC = (wC = this.config.blockClass, [`.${wC} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var wC;
        if (this.config.pauseAnimation && IC.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), IC.length)
          if (this.usingVirtualDom) {
            const zC = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(zC, Pg(zC, this.virtualDom.unserializedId)), CC.insertBefore(zC, FC), zC.rules.push({
              source: My.StyleSheetRule,
              adds: IC.map(((CC, FC) => ({
                rule: CC,
                index: FC
              })))
            })
          } else {
            const wC = document.createElement("style");
            CC.insertBefore(wC, FC);
            for (let CC = 0; CC < IC.length; CC++) null == (zC = wC.sheet) || zC.insertRule(IC[CC], CC)
          }
      }
      attachDocumentToIframe(CC, FC) {
        const zC = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          IC = [],
          wC = new Set,
          cC = (CC, cC) => {
            "DIALOG" === CC.nodeName && wC.add(CC), this.collectIframeAndAttachDocument(IC, CC);
            const gC = zC.getMeta(CC);
            if ((null == gC ? void 0 : gC.type) === Uy.Element && "HTML" === (null == gC ? void 0 : gC.tagName.toUpperCase())) {
              const {
                documentElement: CC,
                head: zC
              } = FC.contentDocument;
              this.insertStyleRules(CC, zC)
            }
            if (!this.usingVirtualDom)
              for (const FC of this.config.plugins || []) FC.onBuild && FC.onBuild(CC, {
                id: cC,
                replayer: this
              })
          };
        OI(CC.node, {
          doc: FC.contentDocument,
          mirror: zC,
          hackCss: !0,
          skipChild: !1,
          afterAppend: cC,
          cache: this.cache
        }), cC(FC.contentDocument, CC.node.id);
        for (const {
            mutationInQueue: gC,
            builtNode: yC
          }
          of IC) this.attachDocumentToIframe(gC, yC), this.newDocumentQueue = this.newDocumentQueue.filter((CC => CC !== gC));
        wC.forEach((CC => kG(CC)))
      }
      collectIframeAndAttachDocument(CC, FC) {
        if (Cy(FC, this.mirror)) {
          const zC = this.newDocumentQueue.find((CC => CC.parentId === this.mirror.getId(FC)));
          zC && CC.push({
            mutationInQueue: zC,
            builtNode: FC
          })
        }
      }
      waitForStylesheetLoad() {
        var CC;
        const FC = null == (CC = this.iframe.contentDocument) ? void 0 : CC.head;
        if (FC) {
          const CC = new Set;
          let zC, IC = this.service.state;
          const wC = () => {
            IC = this.service.state
          };
          this.emitter.on(fy.Start, wC), this.emitter.on(fy.Pause, wC);
          const cC = () => {
            this.emitter.off(fy.Start, wC), this.emitter.off(fy.Pause, wC)
          };
          FC.querySelectorAll('link[rel="stylesheet"]').forEach((FC => {
            FC.sheet || (CC.add(FC), FC.addEventListener("load", (() => {
              CC.delete(FC), 0 === CC.size && -1 !== zC && (IC.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(fy.LoadStylesheetEnd), zC && clearTimeout(zC), cC())
            })))
          })), CC.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(fy.LoadStylesheetStart), zC = setTimeout((() => {
            IC.matches("playing") && this.play(this.getCurrentTime()), zC = -1, cC()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const CC = [];
        for (const FC of this.service.state.context.events)
          if (FC.type === ny.IncrementalSnapshot && FC.data.source === My.CanvasMutation) {
            CC.push(this.deserializeAndPreloadCanvasEvents(FC.data, FC));
            ("commands" in FC.data ? FC.data.commands : [FC.data]).forEach((CC => {
              this.preloadImages(CC, FC)
            }))
          } return Promise.all(CC)
      }
      preloadImages(CC, FC) {
        if ("drawImage" === CC.property && "string" === typeof CC.args[0] && !this.imageMap.has(FC)) {
          const CC = document.createElement("canvas"),
            FC = CC.getContext("2d"),
            zC = null == FC ? void 0 : FC.createImageData(CC.width, CC.height);
          null == FC || FC.putImageData(zC, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(CC, FC) {
        if (!this.canvasEventMap.has(FC)) {
          const zC = {
            isUnchanged: !0
          };
          if ("commands" in CC) {
            const IC = await Promise.all(CC.commands.map((async CC => {
              const FC = await Promise.all(CC.args.map(CG(this.imageMap, null, zC)));
              return {
                ...CC,
                args: FC
              }
            })));
            !1 === zC.isUnchanged && this.canvasEventMap.set(FC, {
              ...CC,
              commands: IC
            })
          } else {
            const IC = await Promise.all(CC.args.map(CG(this.imageMap, null, zC)));
            !1 === zC.isUnchanged && this.canvasEventMap.set(FC, {
              ...CC,
              args: IC
            })
          }
        }
      }
      applyIncremental(CC, FC) {
        var zC, IC, wC;
        const {
          data: cC
        } = CC;
        switch (cC.source) {
          case My.Mutation:
            try {
              this.applyMutation(cC, FC)
            } catch (gC) {
              this.warn(`Exception in mutation ${gC.message||gC}`, cC)
            }
            break;
          case My.Drag:
          case My.TouchMove:
          case My.MouseMove:
            if (FC) {
              const CC = cC.positions[cC.positions.length - 1];
              this.mousePos = {
                x: CC.x,
                y: CC.y,
                id: CC.id,
                debugData: cC
              }
            } else cC.positions.forEach((zC => {
              const IC = {
                doAction: () => {
                  this.moveAndHover(zC.x, zC.y, zC.id, FC, cC)
                },
                delay: zC.timeOffset + CC.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(IC)
            })), this.timer.addAction({
              doAction() {},
              delay: CC.delay - (null == (zC = cC.positions[0]) ? void 0 : zC.timeOffset)
            });
            break;
          case My.MouseInteraction: {
            if (-1 === cC.id) break;
            const CC = new Event(uC(Ny[cC.type])),
              zC = this.mirror.getNode(cC.id);
            if (!zC) return this.debugNodeNotFound(cC, cC.id);
            this.emitter.emit(fy.MouseInteraction, {
              type: cC.type,
              target: zC
            });
            const {
              triggerFocus: IC
            } = this.config;
            switch (cC.type) {
              case Ny.Blur:
                "blur" in zC && zC.blur();
                break;
              case Ny.Focus:
                IC && zC.focus && zC.focus({
                  preventScroll: !0
                });
                break;
              case Ny.Click:
              case Ny.TouchStart:
              case Ny.TouchEnd:
              case Ny.MouseDown:
              case Ny.MouseUp:
                FC ? (cC.type === Ny.TouchStart ? this.touchActive = !0 : cC.type === Ny.TouchEnd && (this.touchActive = !1), cC.type === Ny.MouseDown ? this.lastMouseDownEvent = [zC, CC] : cC.type === Ny.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: cC.x || 0,
                  y: cC.y || 0,
                  id: cC.id,
                  debugData: cC
                }) : (cC.type === Ny.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(cC.x || 0, cC.y || 0, cC.id, FC, cC), cC.type === Ny.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : cC.type === Ny.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : cC.type === Ny.TouchEnd ? this.mouse.classList.remove("touch-active") : zC.dispatchEvent(CC));
                break;
              case Ny.TouchCancel:
                FC ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                zC.dispatchEvent(CC)
            }
            break
          }
          case My.Scroll:
            if (-1 === cC.id) break;
            if (this.usingVirtualDom) {
              const CC = this.virtualDom.mirror.getNode(cC.id);
              if (!CC) return this.debugNodeNotFound(cC, cC.id);
              CC.scrollData = cC;
              break
            }
            this.applyScroll(cC, FC);
            break;
          case My.ViewportResize:
            this.emitter.emit(fy.Resize, {
              width: cC.width,
              height: cC.height
            });
            break;
          case My.Input:
            if (-1 === cC.id) break;
            if (this.usingVirtualDom) {
              const CC = this.virtualDom.mirror.getNode(cC.id);
              if (!CC) return this.debugNodeNotFound(cC, cC.id);
              CC.inputData = cC;
              break
            }
            this.applyInput(cC);
            break;
          case My.MediaInteraction: {
            const FC = this.usingVirtualDom ? this.virtualDom.mirror.getNode(cC.id) : this.mirror.getNode(cC.id);
            if (!FC) return this.debugNodeNotFound(cC, cC.id);
            const zC = FC,
              {
                events: IC
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: zC,
              timeOffset: CC.timestamp - IC[0].timestamp,
              mutation: cC
            });
            break
          }
          case My.StyleSheetRule:
          case My.StyleDeclaration:
            this.usingVirtualDom ? cC.styleId ? this.constructedStyleMutations.push(cC) : cC.id && (null == (IC = this.virtualDom.mirror.getNode(cC.id)) || IC.rules.push(cC)) : this.applyStyleSheetMutation(cC);
            break;
          case My.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const FC = this.virtualDom.mirror.getNode(cC.id);
              if (!FC) return this.debugNodeNotFound(cC, cC.id);
              FC.canvasMutations.push({
                event: CC,
                mutation: cC
              })
            } else {
              const FC = this.mirror.getNode(cC.id);
              if (!FC) return this.debugNodeNotFound(cC, cC.id);
              gG({
                event: CC,
                mutation: cC,
                target: FC,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case My.Font:
            try {
              const CC = new FontFace(cC.family, cC.buffer ? new Uint8Array(JSON.parse(cC.fontSource)) : cC.fontSource, cC.descriptors);
              null == (wC = this.iframe.contentDocument) || wC.fonts.add(CC)
            } catch (gC) {
              this.warn(gC)
            }
            break;
          case My.Selection:
            if (FC) {
              this.lastSelectionData = cC;
              break
            }
            this.applySelection(cC);
            break;
          case My.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(cC) : this.applyAdoptedStyleSheet(cC)
        }
      }
      applyMutation(CC, FC) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && FC && (this.usingVirtualDom = !0, Ug(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const GC in this.legacy_missingNodeRetryMap) try {
            const CC = this.legacy_missingNodeRetryMap[GC],
              FC = fg(CC.node, this.virtualDom, this.mirror);
            FC && (CC.node = FC)
          } catch (kC) {
            this.warn(kC)
          }
        const zC = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        CC.removes = CC.removes.filter((FC => !!zC.getNode(FC.id) || (this.warnNodeNotFound(CC, FC.id), !1))), CC.removes.forEach((FC => {
          var IC;
          const wC = zC.getNode(FC.id);
          if (!wC) return;
          let cC = zC.getNode(FC.parentId);
          if (!cC) return this.warnNodeNotFound(CC, FC.parentId);
          if (FC.isShadow && Iy(cC) && (cC = cC.shadowRoot), zC.removeNodeFromMap(wC), cC) try {
            cC.removeChild(wC), this.usingVirtualDom && "#text" === wC.nodeName && "STYLE" === cC.nodeName && (null == (IC = cC.rules) ? void 0 : IC.length) > 0 && (cC.rules = [])
          } catch (kC) {
            if (!(kC instanceof DOMException)) throw kC;
            this.warn("parent could not remove child in mutation", cC, wC, CC)
          }
        }));
        const IC = {
            ...this.legacy_missingNodeRetryMap
          },
          wC = [],
          cC = CC => {
            let FC = null;
            return CC.nextId && (FC = zC.getNode(CC.nextId)), null !== CC.nextId && void 0 !== CC.nextId && -1 !== CC.nextId && !FC
          },
          gC = CC => {
            var FC, gC;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let yC = zC.getNode(CC.parentId);
            if (!yC) return CC.node.type === Uy.Document ? this.newDocumentQueue.push(CC) : wC.push(CC);
            CC.node.isShadow && (Iy(yC) || yC.attachShadow({
              mode: "open"
            }), yC = yC.shadowRoot);
            let kC = null,
              GC = null;
            if (CC.previousId && (kC = zC.getNode(CC.previousId)), CC.nextId && (GC = zC.getNode(CC.nextId)), cC(CC)) return wC.push(CC);
            if (CC.node.rootId && !zC.getNode(CC.node.rootId)) return;
            const vC = CC.node.rootId ? zC.getNode(CC.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Cy(yC, zC)) return void this.attachDocumentToIframe(CC, yC);
            const pC = (CC, FC) => {
                if (!this.usingVirtualDom) {
                  kG(CC);
                  for (const zC of this.config.plugins || []) zC.onBuild && zC.onBuild(CC, {
                    id: FC,
                    replayer: this
                  })
                }
              },
              nC = OI(CC.node, {
                doc: vC,
                mirror: zC,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: pC
              });
            if (-1 === CC.previousId || -1 === CC.nextId) return void(IC[CC.node.id] = {
              node: nC,
              mutation: CC
            });
            const MC = zC.getMeta(yC);
            if (MC && MC.type === Uy.Element && CC.node.type === Uy.Text) {
              const CC = Array.isArray(yC.childNodes) ? yC.childNodes : Array.from(yC.childNodes);
              if ("textarea" === MC.tagName)
                for (const FC of CC) FC.nodeType === yC.TEXT_NODE && yC.removeChild(FC);
              else if ("style" === MC.tagName && 1 === CC.length)
                for (const FC of CC) FC.nodeType !== yC.TEXT_NODE || zC.hasNode(FC) || (nC.textContent = FC.textContent, yC.removeChild(FC))
            } else if ((null == MC ? void 0 : MC.type) === Uy.Document) {
              const zC = yC;
              CC.node.type === Uy.DocumentType && (null == (FC = zC.childNodes[0]) ? void 0 : FC.nodeType) === Node.DOCUMENT_TYPE_NODE && zC.removeChild(zC.childNodes[0]), "HTML" === nC.nodeName && zC.documentElement && zC.removeChild(zC.documentElement)
            }
            if (kC && kC.nextSibling && kC.nextSibling.parentNode ? yC.insertBefore(nC, kC.nextSibling) : GC && GC.parentNode ? yC.contains(GC) ? yC.insertBefore(nC, GC) : yC.insertBefore(nC, null) : yC.appendChild(nC), pC(nC, CC.node.id), this.usingVirtualDom && "#text" === nC.nodeName && "STYLE" === yC.nodeName && (null == (gC = yC.rules) ? void 0 : gC.length) > 0 && (yC.rules = []), Cy(nC, this.mirror)) {
              const CC = this.mirror.getId(nC),
                FC = this.newDocumentQueue.find((FC => FC.parentId === CC));
              FC && (this.attachDocumentToIframe(FC, nC), this.newDocumentQueue = this.newDocumentQueue.filter((CC => CC !== FC)))
            }(CC.previousId || CC.nextId) && this.legacy_resolveMissingNode(IC, yC, nC, CC)
          };
        CC.adds.forEach((CC => {
          gC(CC)
        }));
        const yC = Date.now();
        for (; wC.length;) {
          const CC = Ag(wC);
          if (wC.length = 0, Date.now() - yC > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", CC);
            break
          }
          for (const FC of CC) {
            zC.getNode(FC.value.parentId) ? og(FC, (CC => {
              gC(CC)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", FC)
          }
        }
        Object.keys(IC).length && Object.assign(this.legacy_missingNodeRetryMap, IC), gy(CC.texts).forEach((FC => {
          var IC;
          const wC = zC.getNode(FC.id);
          if (!wC) {
            if (CC.removes.find((CC => CC.id === FC.id))) return;
            return this.warnNodeNotFound(CC, FC.id)
          }
          const cC = wC.parentElement;
          if (FC.value && cC && "STYLE" === cC.tagName ? wC.textContent = fI(FC.value, this.cache) : wC.textContent = FC.value, this.usingVirtualDom) {
            const CC = wC.parentNode;
            (null == (IC = null == CC ? void 0 : CC.rules) ? void 0 : IC.length) > 0 && (CC.rules = [])
          }
        })), CC.attributes.forEach((FC => {
          var IC;
          const wC = zC.getNode(FC.id);
          if (!wC) {
            if (CC.removes.find((CC => CC.id === FC.id))) return;
            return this.warnNodeNotFound(CC, FC.id)
          }
          for (const CC in FC.attributes)
            if ("string" === typeof CC) {
              const gC = FC.attributes[CC];
              if (null === gC) wC.removeAttribute(CC), "open" === CC && GG(wC, FC);
              else if ("string" === typeof gC) try {
                if ("_cssText" === CC && ("LINK" === wC.nodeName || "STYLE" === wC.nodeName)) try {
                  const CC = zC.getMeta(wC),
                    IC = OI({
                      ...CC,
                      attributes: {
                        ...CC.attributes,
                        ...FC.attributes
                      }
                    }, {
                      doc: wC.ownerDocument,
                      mirror: zC,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(CC.attributes, FC.attributes);
                  const cC = wC.nextSibling,
                    gC = wC.parentNode;
                  if (IC && gC) {
                    gC.removeChild(wC), gC.insertBefore(IC, cC), zC.replace(FC.id, IC);
                    break
                  }
                } catch (cC) {}
                if ("value" === CC && "TEXTAREA" === wC.nodeName) {
                  const CC = wC;
                  CC.childNodes.forEach((FC => CC.removeChild(FC)));
                  const FC = null == (IC = wC.ownerDocument) ? void 0 : IC.createTextNode(gC);
                  FC && CC.appendChild(FC)
                } else wC.setAttribute(CC, gC);
                "rr_open_mode" === CC && "DIALOG" === wC.nodeName && kG(wC, FC)
              } catch (kC) {
                this.warn("An error occurred may due to the checkout feature.", kC)
              } else if ("style" === CC) {
                const CC = gC,
                  FC = wC;
                for (const zC in CC)
                  if (!1 === CC[zC]) FC.style.removeProperty(zC);
                  else if (CC[zC] instanceof Array) {
                  const IC = CC[zC];
                  FC.style.setProperty(zC, IC[0], IC[1])
                } else {
                  const IC = CC[zC];
                  FC.style.setProperty(zC, IC)
                }
              }
            }
        }))
      }
      applyScroll(CC, FC) {
        var zC, IC;
        const wC = this.mirror.getNode(CC.id);
        if (!wC) return this.debugNodeNotFound(CC, CC.id);
        const cC = this.mirror.getMeta(wC);
        if (wC === this.iframe.contentDocument) null == (zC = this.iframe.contentWindow) || zC.scrollTo({
          top: CC.y,
          left: CC.x,
          behavior: FC ? "auto" : "smooth"
        });
        else if ((null == cC ? void 0 : cC.type) === Uy.Document) null == (IC = wC.defaultView) || IC.scrollTo({
          top: CC.y,
          left: CC.x,
          behavior: FC ? "auto" : "smooth"
        });
        else try {
          wC.scrollTo({
            top: CC.y,
            left: CC.x,
            behavior: FC ? "auto" : "smooth"
          })
        } catch (gC) {}
      }
      applyInput(CC) {
        const FC = this.mirror.getNode(CC.id);
        if (!FC) return this.debugNodeNotFound(CC, CC.id);
        try {
          FC.checked = CC.isChecked, FC.value = CC.text
        } catch (zC) {}
      }
      applySelection(CC) {
        try {
          const FC = new Set,
            zC = CC.Tn.map((CC => {
              let {
                start: zC,
                startOffset: IC,
                end: wC,
                endOffset: cC
              } = CC;
              const gC = this.mirror.getNode(zC),
                yC = this.mirror.getNode(wC);
              if (!gC || !yC) return;
              const kC = new Range;
              kC.setStart(gC, IC), kC.setEnd(yC, cC);
              const GC = gC.ownerDocument,
                vC = null == GC ? void 0 : GC.getSelection();
              return vC && FC.add(vC), {
                range: kC,
                selection: vC
              }
            }));
          FC.forEach((CC => CC.removeAllRanges())), zC.forEach((CC => {
            var FC;
            return CC && (null == (FC = CC.selection) ? void 0 : FC.addRange(CC.range))
          }))
        } catch (FC) {}
      }
      applyStyleSheetMutation(CC) {
        var FC;
        let zC = null;
        CC.styleId ? zC = this.styleMirror.getStyle(CC.styleId) : CC.id && (zC = (null == (FC = this.mirror.getNode(CC.id)) ? void 0 : FC.sheet) || null), zC && (CC.source === My.StyleSheetRule ? this.applyStyleSheetRule(CC, zC) : CC.source === My.StyleDeclaration && this.applyStyleDeclaration(CC, zC))
      }
      applyStyleSheetRule(CC, FC) {
        var zC, IC, wC, cC;
        if (null == (zC = CC.adds) || zC.forEach((CC => {
            let {
              rule: zC,
              index: IC
            } = CC;
            try {
              if (Array.isArray(IC)) {
                const {
                  positions: CC,
                  index: wC
                } = cy(IC), cC = wy(FC.cssRules, CC);
                null == cC || cC.insertRule(zC, wC)
              } else {
                const CC = void 0 === IC ? void 0 : Math.min(IC, FC.cssRules.length);
                null == FC || FC.insertRule(zC, CC)
              }
            } catch (wC) {}
          })), null == (IC = CC.removes) || IC.forEach((CC => {
            let {
              index: zC
            } = CC;
            try {
              if (Array.isArray(zC)) {
                const {
                  positions: CC,
                  index: IC
                } = cy(zC), wC = wy(FC.cssRules, CC);
                null == wC || wC.deleteRule(IC || 0)
              } else null == FC || FC.deleteRule(zC)
            } catch (IC) {}
          })), "string" === typeof CC.replace) try {
          null == (wC = FC.replace) || wC.call(FC, CC.replace)
        } catch (gC) {}
        if ("string" === typeof CC.replaceSync) try {
          null == (cC = FC.replaceSync) || cC.call(FC, CC.replaceSync)
        } catch (gC) {}
      }
      applyStyleDeclaration(CC, FC) {
        if (CC.set) {
          const zC = wy(FC.rules, CC.index);
          (null == zC ? void 0 : zC.style) && zC.style.setProperty(CC.set.property, CC.set.value, CC.set.priority)
        }
        if (CC.remove) {
          const zC = wy(FC.rules, CC.index);
          (null == zC ? void 0 : zC.style) && zC.style.removeProperty(CC.remove.property)
        }
      }
      applyAdoptedStyleSheet(CC) {
        var FC;
        const zC = this.mirror.getNode(CC.id);
        if (!zC) return;
        null == (FC = CC.styles) || FC.forEach((CC => {
          var FC;
          let IC = null,
            wC = null;
          if (Iy(zC) ? wC = (null == (FC = zC.ownerDocument) ? void 0 : FC.defaultView) || null : "#document" === zC.nodeName && (wC = zC.defaultView), wC) try {
            IC = new wC.CSSStyleSheet, this.styleMirror.add(IC, CC.styleId), this.applyStyleSheetRule({
              source: My.StyleSheetRule,
              adds: CC.rules
            }, IC)
          } catch (cC) {}
        }));
        let IC = 0;
        const wC = (CC, FC) => {
          const zC = FC.map((CC => this.styleMirror.getStyle(CC))).filter((CC => null !== CC));
          Iy(CC) ? CC.shadowRoot.adoptedStyleSheets = zC : "#document" === CC.nodeName && (CC.adoptedStyleSheets = zC), zC.length !== FC.length && IC < 10 && (setTimeout((() => wC(CC, FC)), 0 + 100 * IC), IC++)
        };
        wC(zC, CC.styleIds)
      }
      legacy_resolveMissingNode(CC, FC, zC, IC) {
        const {
          previousId: wC,
          nextId: cC
        } = IC, gC = wC && CC[wC], yC = cC && CC[cC];
        if (gC) {
          const {
            node: IC,
            mutation: wC
          } = gC;
          FC.insertBefore(IC, zC), delete CC[wC.node.id], delete this.legacy_missingNodeRetryMap[wC.node.id], (wC.previousId || wC.nextId) && this.legacy_resolveMissingNode(CC, FC, IC, wC)
        }
        if (yC) {
          const {
            node: IC,
            mutation: wC
          } = yC;
          FC.insertBefore(IC, zC.nextSibling), delete CC[wC.node.id], delete this.legacy_missingNodeRetryMap[wC.node.id], (wC.previousId || wC.nextId) && this.legacy_resolveMissingNode(CC, FC, IC, wC)
        }
      }
      moveAndHover(CC, FC, zC, IC, wC) {
        const cC = this.mirror.getNode(zC);
        if (!cC) return this.debugNodeNotFound(wC, zC);
        const gC = zy(cC, this.iframe),
          yC = CC * gC.absoluteScale + gC.x,
          kC = FC * gC.absoluteScale + gC.y;
        this.mouse.style.left = `${yC}px`, this.mouse.style.top = `${kC}px`, IC || this.drawMouseTail({
          x: yC,
          y: kC
        }), this.hoverElements(cC)
      }
      drawMouseTail(CC) {
        if (!this.mouseTail) return;
        const {
          lineCap: FC,
          lineWidth: zC,
          strokeStyle: IC,
          duration: wC
        } = !0 === this.config.mouseTail ? nG : Object.assign({}, nG, this.config.mouseTail), cC = () => {
          if (!this.mouseTail) return;
          const CC = this.mouseTail.getContext("2d");
          CC && this.tailPositions.length && (CC.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), CC.beginPath(), CC.lineWidth = zC, CC.lineCap = FC, CC.strokeStyle = IC, CC.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((FC => CC.lineTo(FC.x, FC.y))), CC.stroke())
        };
        this.tailPositions.push(CC), cC(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((FC => FC !== CC)), cC()
        }), wC / this.speedService.state.context.timer.speed)
      }
      hoverElements(CC) {
        var FC;
        null == (FC = this.lastHoveredRootNode || this.iframe.contentDocument) || FC.querySelectorAll(".\\:hover").forEach((CC => {
          CC.classList.remove(":hover")
        })), this.lastHoveredRootNode = CC.getRootNode();
        let zC = CC;
        for (; zC;) zC.classList && zC.classList.add(":hover"), zC = zC.parentElement
      }
      isUserInteraction(CC) {
        return CC.type === ny.IncrementalSnapshot && (CC.data.source > My.Mutation && CC.data.source <= My.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(fy.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(CC, FC) {
        this.warn(`Node with id '${FC}' not found. `, CC)
      }
      warnCanvasMutationFailed(CC, FC) {
        this.warn("Has error on canvas update", FC, "canvas mutation:", CC)
      }
      debugNodeNotFound(CC, FC) {
        this.debug(`Node with id '${FC}' not found. `, CC)
      }
      warn() {
        if (this.config.showWarning) {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          this.config.logger.warn(pG, ...FC)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          this.config.logger.log(pG, ...FC)
        }
      }
    }
    const {
      addCustomEvent: iG
    } = xk, {
      freezePage: tG
    } = xk, {
      takeFullSnapshot: JG
    } = xk
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);