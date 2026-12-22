/*! For license information please see txy4so.336.18538cb8.chunk.js.LICENSE.txt */
export const id = 336;
export const ids = [336];
export const modules = {
  43963: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => tZ,
      e: () => XZ,
      h: () => kZ,
      i: () => uu
    });
    var EF, VF = Object.defineProperty,
      UF = (FF, LF, yF) => ((FF, LF, yF) => LF in FF ? VF(FF, LF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: yF
      }) : FF[LF] = yF)(FF, "symbol" !== typeof LF ? LF + "" : LF, yF),
      ZF = Object.defineProperty,
      pF = (FF, LF, yF) => ((FF, LF, yF) => LF in FF ? ZF(FF, LF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: yF
      }) : FF[LF] = yF)(FF, "symbol" !== typeof LF ? LF + "" : LF, yF),
      uF = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(uF || {});
    const HF = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      NF = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      rF = {},
      AF = {};

    function CF(FF) {
      if (rF[FF]) return rF[FF];
      const LF = globalThis[FF],
        yF = LF.prototype,
        EF = FF in HF ? HF[FF] : void 0,
        VF = Boolean(EF && EF.every((FF => {
          var LF, EF;
          return Boolean(null == (EF = null == (LF = Object.getOwnPropertyDescriptor(yF, FF)) ? void 0 : LF.get) ? void 0 : EF.toString().includes("[native code]"))
        }))),
        UF = FF in NF ? NF[FF] : void 0,
        ZF = Boolean(UF && UF.every((FF => {
          var LF;
          return "function" === typeof yF[FF] && (null == (LF = yF[FF]) ? void 0 : LF.toString().includes("[native code]"))
        })));
      if (VF && ZF && !globalThis.Zone) return rF[FF] = LF.prototype, LF.prototype;
      try {
        const EF = document.createElement("iframe");
        EF.style.display = "none", document.body.appendChild(EF);
        const VF = EF.contentWindow;
        if (!VF) return LF.prototype;
        const UF = VF[FF].prototype;
        if (!UF) return EF.remove(), yF;
        const ZF = navigator.userAgent;
        return ZF.includes("Safari") && !ZF.includes("Chrome") ? (EF.classList.add("rr-block"), EF.setAttribute("__rrwebUntaintedMutationObserver", ""), AF[FF] = () => EF.remove()) : EF.remove(), rF[FF] = UF
      } catch {
        return yF
      }
    }
    const JF = {};

    function GF(FF, LF, yF) {
      var EF, VF;
      const UF = null == (EF = JF[FF]) ? void 0 : EF[yF];
      if (UF) return UF.call(LF);
      const ZF = CF(FF),
        pF = null == (VF = Object.getOwnPropertyDescriptor(ZF, yF)) ? void 0 : VF.get;
      return pF ? ((JF[FF] || (JF[FF] = {}))[yF] = pF, pF.call(LF)) : LF[yF]
    }
    const eF = {};

    function bF(FF, LF, yF) {
      const EF = `${FF}.${String(yF)}`;
      if (eF[EF]) return eF[EF].bind(LF);
      const VF = CF(FF)[yF];
      return "function" !== typeof VF ? LF[yF] : (eF[EF] = VF, VF.bind(LF))
    }
    let vF = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (vF = () => (new Date).getTime());
    const QF = {
      ownerDocument: function(FF) {
        return GF("Node", FF, "ownerDocument")
      },
      childNodes: function(FF) {
        return GF("Node", FF, "childNodes")
      },
      parentNode: function(FF) {
        return GF("Node", FF, "parentNode")
      },
      parentElement: function(FF) {
        return GF("Node", FF, "parentElement")
      },
      textContent: function(FF) {
        return GF("Node", FF, "textContent")
      },
      firstChild: function(FF) {
        return GF("Node", FF, "firstChild")
      },
      lastChild: function(FF) {
        return GF("Node", FF, "lastChild")
      },
      nextSibling: function(FF) {
        return GF("Node", FF, "nextSibling")
      },
      previousSibling: function(FF) {
        return GF("Node", FF, "previousSibling")
      },
      contains: function(FF, LF) {
        return bF("Node", FF, "contains")(LF)
      },
      getRootNode: function(FF) {
        return bF("Node", FF, "getRootNode")()
      },
      host: function(FF) {
        return FF && "host" in FF ? GF("ShadowRoot", FF, "host") : null
      },
      styleSheets: function(FF) {
        return FF.styleSheets
      },
      shadowRoot: function(FF) {
        return FF && "shadowRoot" in FF ? GF("Element", FF, "shadowRoot") : null
      },
      querySelector: function(FF, LF) {
        return GF("Element", FF, "querySelector")(LF)
      },
      querySelectorAll: function(FF, LF) {
        return GF("Element", FF, "querySelectorAll")(LF)
      },
      nowTimestamp: vF,
      mutationObserverCtor: function() {
        return [CF("MutationObserver").constructor, AF.MutationObserver ?? (() => {})]
      },
      patch: function(FF, LF, yF) {
        try {
          if (!(LF in FF)) return () => {};
          const EF = FF[LF],
            VF = yF(EF);
          return "function" === typeof VF && (VF.prototype = VF.prototype || {}, Object.defineProperties(VF, {
            __rrweb_original__: {
              enumerable: !1,
              value: EF
            }
          })), FF[LF] = VF, () => {
            FF[LF] = EF
          }
        } catch {
          return () => {}
        }
      }
    };

    function MF(FF) {
      return FF.nodeType === FF.ELEMENT_NODE
    }

    function wF(FF) {
      const LF = FF && "host" in FF && "mode" in FF && QF.host(FF) || null;
      return Boolean(LF && "shadowRoot" in LF && QF.shadowRoot(LF) === FF)
    }

    function aF(FF) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(FF)
    }

    function RF(FF) {
      try {
        const yF = FF.rules || FF.cssRules;
        if (!yF) return null;
        let EF = FF.href;
        !EF && FF.ownerNode && (EF = FF.ownerNode.baseURI);
        const VF = Array.from(yF, (FF => qF(FF, EF))).join("");
        return (LF = VF).includes(" background-clip: text;") && !LF.includes(" -webkit-background-clip: text;") && (LF = LF.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), LF
      } catch (yF) {
        return null
      }
      var LF
    }

    function qF(FF, LF) {
      if (function(FF) {
          return "styleSheet" in FF
        }(FF)) {
        let LF;
        try {
          LF = RF(FF.styleSheet) || function(FF) {
            const {
              cssText: LF
            } = FF;
            if (LF.split('"').length < 3) return LF;
            const yF = ["@import", `url(${JSON.stringify(FF.href)})`];
            return "" === FF.layerName ? yF.push("layer") : FF.layerName && yF.push(`layer(${FF.layerName})`), FF.supportsText && yF.push(`supports(${FF.supportsText})`), FF.media.length && yF.push(FF.media.mediaText), yF.join(" ") + ";"
          }(FF)
        } catch (yF) {
          LF = FF.cssText
        }
        return FF.styleSheet.href ? cF(LF, FF.styleSheet.href) : LF
      } {
        let yF = FF.cssText;
        return function(FF) {
          return "selectorText" in FF
        }(FF) && FF.selectorText.includes(":") && (yF = function(FF) {
          const LF = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return FF.replace(LF, "$1\\$2")
        }(yF)), LF ? cF(yF, LF) : yF
      }
    }
    class gF {
      constructor() {
        pF(this, "idNodeMap", new Map), pF(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var LF;
        if (!FF) return -1;
        return (null == (LF = this.getMeta(FF)) ? void 0 : LF.id) ?? -1
      }
      Cz(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const LF = this.getId(FF);
        this.idNodeMap.delete(LF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, LF) {
        const yF = LF.id;
        this.idNodeMap.set(yF, FF), this.nodeMetaMap.set(FF, LF)
      }
      replace(FF, LF) {
        const yF = this.Cz(FF);
        if (yF) {
          const FF = this.nodeMetaMap.get(yF);
          FF && this.nodeMetaMap.set(LF, FF)
        }
        this.idNodeMap.set(FF, LF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function fF() {
      return new gF
    }

    function tF(FF) {
      let {
        element: LF,
        maskInputOptions: yF,
        tagName: EF,
        type: VF,
        value: UF,
        maskInputFn: ZF
      } = FF, pF = UF || "";
      const uF = VF && XF(VF);
      return (yF[EF.toLowerCase()] || uF && yF[uF]) && (pF = ZF ? ZF(pF, LF) : "*".repeat(pF.length)), pF
    }

    function XF(FF) {
      return FF.toLowerCase()
    }
    const kF = "__rrweb_original__";

    function PF(FF) {
      const LF = FF.type;
      return FF.hasAttribute("data-rr-is-password") ? "password" : LF ? XF(LF) : null
    }

    function nF(FF, LF) {
      let yF;
      try {
        yF = new URL(FF, LF ?? window.location.href)
      } catch (VF) {
        return null
      }
      const EF = yF.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == EF ? void 0 : EF[1]) ?? null
    }
    const IF = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      DF = /^(?:[a-z+]+:)?\/\//i,
      WF = /^www\..*/i,
      KF = /^(data:)([^,]*),(.*)/i;

    function cF(FF, LF) {
      return (FF || "").replace(IF, ((FF, yF, EF, VF, UF, ZF) => {
        const pF = EF || UF || ZF,
          uF = yF || VF || "";
        if (!pF) return FF;
        if (DF.test(pF) || WF.test(pF)) return `url(${uF}${pF}${uF})`;
        if (KF.test(pF)) return `url(${uF}${pF}${uF})`;
        if ("/" === pF[0]) return `url(${uF}${function(FF){let LF="";return LF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],LF=LF.split("?")[0],LF}(LF)+pF}${uF})`;
        const HF = pF.split("#")[0],
          NF = pF.substring(HF.length),
          rF = LF.split("#")[0].split("/"),
          AF = HF.split("/");
        rF.pop();
        for (const LF of AF) "." !== LF && (".." === LF ? rF.pop() : rF.push(LF));
        return `url(${uF}${rF.join("/")}${NF}${uF})`
      }))
    }
    const mF = "(?:/\\*[^*]*\\*/)|[\\s;]",
      hF = new RegExp(`${mF}|\\b(0)px?`, "g"),
      zF = new RegExp(mF, "g");

    function BF(FF) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? FF.replace(zF, "") : FF.replace(hF, "$1")
    }

    function oF(FF, LF) {
      return function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EF = Array.from(LF.childNodes),
          VF = [];
        let UF = 0;
        if (EF.length > 1 && FF && "string" === typeof FF) {
          let LF = BF(FF, yF);
          const ZF = LF.length / FF.length;
          for (let pF = 1; pF < EF.length; pF++)
            if (EF[pF].textContent && "string" === typeof EF[pF].textContent) {
              const uF = BF(EF[pF].textContent, yF),
                HF = 100;
              let NF = 3;
              for (; NF < uF.length && (uF[NF].match(/[a-zA-Z0-9]/) || -1 !== uF.indexOf(uF.substring(0, NF), 1)); NF++);
              for (; NF < uF.length; NF++) {
                let rF = uF.substring(0, NF),
                  AF = LF.split(rF),
                  CF = -1;
                if (2 === AF.length) CF = AF[0].length;
                else if (AF.length > 2 && "" === AF[0] && "" !== EF[pF - 1].textContent) CF = LF.indexOf(rF, 1);
                else if (1 === AF.length) {
                  if (rF = rF.substring(0, rF.length - 1), AF = LF.split(rF), AF.length <= 1) return VF.push(FF), VF;
                  NF = HF + 1
                } else NF === uF.length - 1 && (CF = LF.indexOf(rF));
                if (AF.length >= 2 && NF > HF) {
                  const FF = EF[pF - 1].textContent;
                  if (FF && "string" === typeof FF) {
                    const yF = BF(FF).length;
                    CF = LF.indexOf(rF, yF)
                  } - 1 === CF && (CF = AF[0].length)
                }
                if (-1 !== CF) {
                  let pF = Math.floor(CF / ZF);
                  for (; pF > 0 && pF < FF.length;) {
                    if (UF += 1, UF > 50 * EF.length) return VF.push(FF), VF;
                    const uF = BF(FF.substring(0, pF), yF);
                    if (uF.length === CF) {
                      VF.push(FF.substring(0, pF)), FF = FF.substring(pF), LF = LF.substring(CF);
                      break
                    }
                    uF.length < CF ? pF += Math.max(1, Math.floor((CF - uF.length) / ZF)) : pF -= Math.max(1, Math.floor((uF.length - CF) * ZF))
                  }
                  break
                }
              }
            }
        }
        return VF.push(FF), VF
      }(FF, LF).join("/* rr_split */")
    }
    let sF = 1;
    const SF = new RegExp("[^a-z0-9-_:]");

    function lF() {
      return sF++
    }
    let OF, jF;
    const YF = /^[^ \t\n\r\u000c]+/,
      xF = /^[, \t\n\r\u000c]+/;
    const TF = new WeakMap;

    function iF(FF, LF) {
      return LF && "" !== LF.trim() ? FL(FF, LF) : LF
    }

    function dF(FF) {
      return Boolean("svg" === FF.tagName || FF.ownerSVGElement)
    }

    function FL(FF, LF) {
      let yF = TF.get(FF);
      if (yF || (yF = FF.createElement("a"), TF.set(FF, yF)), LF) {
        if (LF.startsWith("blob:") || LF.startsWith("data:")) return LF
      } else LF = "";
      return yF.setAttribute("href", LF), yF.href
    }

    function LL(FF, LF, yF, EF) {
      return EF ? "src" === yF || "href" === yF && ("use" !== LF || "#" !== EF[0]) || "xlink:href" === yF && "#" !== EF[0] || "background" === yF && ["table", "td", "th"].includes(LF) ? iF(FF, EF) : "srcset" === yF ? function(FF, LF) {
        if ("" === LF.trim()) return LF;
        let yF = 0;

        function EF(FF) {
          let EF;
          const VF = FF.exec(LF.substring(yF));
          return VF ? (EF = VF[0], yF += EF.length, EF) : ""
        }
        const VF = [];
        for (; EF(xF), !(yF >= LF.length);) {
          let UF = EF(YF);
          if ("," === UF.slice(-1)) UF = iF(FF, UF.substring(0, UF.length - 1)), VF.push(UF);
          else {
            let EF = "";
            UF = iF(FF, UF);
            let ZF = !1;
            for (;;) {
              const FF = LF.charAt(yF);
              if ("" === FF) {
                VF.push((UF + EF).trim());
                break
              }
              if (ZF) ")" === FF && (ZF = !1);
              else {
                if ("," === FF) {
                  yF += 1, VF.push((UF + EF).trim());
                  break
                }
                "(" === FF && (ZF = !0)
              }
              EF += FF, yF += 1
            }
          }
        }
        return VF.join(", ")
      }(FF, EF) : "style" === yF ? cF(EF, FL(FF)) : "object" === LF && "data" === yF ? iF(FF, EF) : EF : EF
    }

    function yL(FF, LF, yF) {
      return ["video", "audio"].includes(FF) && "autoplay" === XF(LF)
    }

    function EL(FF, LF, yF) {
      if (!FF) return !1;
      if (FF.nodeType !== FF.ELEMENT_NODE) return !!yF && EL(QF.parentNode(FF), LF, yF);
      for (let EF = FF.classList.length; EF--;) {
        const yF = FF.classList[EF];
        if (LF.test(yF)) return !0
      }
      return !!yF && EL(QF.parentNode(FF), LF, yF)
    }

    function VL(FF, LF, yF, EF) {
      let VF;
      if (MF(FF)) {
        if (VF = FF, !QF.childNodes(VF).length) return !1
      } else {
        if (null === QF.parentElement(FF)) return !1;
        VF = QF.parentElement(FF)
      }
      try {
        if ("string" === typeof LF) {
          if (EF) {
            if (VF.closest(`.${LF}`)) return !0
          } else if (VF.classList.contains(LF)) return !0
        } else if (EL(VF, LF, EF)) return !0;
        if (yF)
          if (EF) {
            if (VF.closest(yF)) return !0
          } else if (VF.matches(yF)) return !0
      } catch (UF) {}
      return !1
    }

    function UL(FF, LF) {
      const {
        doc: yF,
        mirror: EF,
        blockClass: VF,
        blockSelector: UF,
        needsMask: ZF,
        inlineStylesheet: pF,
        maskInputOptions: HF = {},
        maskTextFn: NF,
        maskInputFn: rF,
        dataURLOptions: AF = {},
        inlineImages: CF,
        recordCanvas: JF,
        keepIframeSrcFn: GF,
        newlyAddedElement: eF = !1,
        cssCaptured: bF = !1
      } = LF, vF = function(FF, LF) {
        if (!LF.hasNode(FF)) return;
        const yF = LF.getId(FF);
        return 1 === yF ? void 0 : yF
      }(yF, EF);
      switch (FF.nodeType) {
        case FF.DOCUMENT_NODE:
          return "CSS1Compat" !== FF.compatMode ? {
            type: uF.Document,
            childNodes: [],
            compatMode: FF.compatMode
          } : {
            type: uF.Document,
            childNodes: []
          };
        case FF.DOCUMENT_TYPE_NODE:
          return {
            type: uF.DocumentType, name: FF.name, publicId: FF.publicId, systemId: FF.systemId, rootId: vF
          };
        case FF.ELEMENT_NODE:
          return function(FF, LF) {
            const {
              doc: yF,
              blockClass: EF,
              blockSelector: VF,
              inlineStylesheet: UF,
              maskInputOptions: ZF = {},
              maskInputFn: pF,
              dataURLOptions: HF = {},
              inlineImages: NF,
              recordCanvas: rF,
              keepIframeSrcFn: AF,
              newlyAddedElement: CF = !1,
              rootId: JF
            } = LF, GF = function(FF, LF, yF) {
              try {
                if ("string" === typeof LF) {
                  if (FF.classList.contains(LF)) return !0
                } else
                  for (let yF = FF.classList.length; yF--;) {
                    const EF = FF.classList[yF];
                    if (LF.test(EF)) return !0
                  }
                if (yF) return FF.matches(yF)
              } catch (EF) {}
              return !1
            }(FF, EF, VF), eF = function(FF) {
              if (FF instanceof HTMLFormElement) return "form";
              const LF = XF(FF.tagName);
              return SF.test(LF) ? "div" : LF
            }(FF);
            let bF = {};
            const vF = FF.attributes.length;
            for (let uF = 0; uF < vF; uF++) {
              const LF = FF.attributes[uF];
              yL(eF, LF.name, LF.value) || (bF[LF.name] = LL(yF, eF, XF(LF.name), LF.value))
            }
            if ("link" === eF && UF) {
              const LF = Array.from(yF.styleSheets).find((LF => LF.href === FF.href));
              let EF = null;
              LF && (EF = RF(LF)), EF && (delete bF.rel, delete bF.href, bF._cssText = EF)
            }
            if ("style" === eF && FF.sheet) {
              let LF = RF(FF.sheet);
              LF && (FF.childNodes.length > 1 && (LF = oF(LF, FF)), bF._cssText = LF)
            }
            if (["input", "textarea", "select"].includes(eF)) {
              const LF = FF.value,
                yF = FF.checked;
              "radio" !== bF.type && "checkbox" !== bF.type && "submit" !== bF.type && "button" !== bF.type && LF ? bF.value = tF({
                element: FF,
                type: PF(FF),
                tagName: eF,
                value: LF,
                maskInputOptions: ZF,
                maskInputFn: pF
              }) : yF && (bF.checked = yF)
            }
            "option" === eF && (FF.selected && !ZF.select ? bF.selected = !0 : delete bF.selected);
            "dialog" === eF && FF.open && (bF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === eF && rF)
              if ("2d" === FF.__context)(function(FF) {
                const LF = FF.getContext("2d");
                if (!LF) return !0;
                for (let yF = 0; yF < FF.width; yF += 50)
                  for (let EF = 0; EF < FF.height; EF += 50) {
                    const VF = LF.getImageData,
                      UF = kF in VF ? VF[kF] : VF;
                    if (new Uint32Array(UF.call(LF, yF, EF, Math.min(50, FF.width - yF), Math.min(50, FF.height - EF)).data.buffer).some((FF => 0 !== FF))) return !1
                  }
                return !0
              })(FF) || (bF.rr_dataURL = FF.toDataURL(HF.type, HF.quality));
              else if (!("__context" in FF)) {
              const LF = FF.toDataURL(HF.type, HF.quality),
                EF = yF.createElement("canvas");
              EF.width = FF.width, EF.height = FF.height;
              LF !== EF.toDataURL(HF.type, HF.quality) && (bF.rr_dataURL = LF)
            }
            if ("img" === eF && NF) {
              OF || (OF = yF.createElement("canvas"), jF = OF.getContext("2d"));
              const LF = FF,
                EF = LF.currentSrc || LF.getAttribute("src") || "<unknown-src>",
                VF = LF.crossOrigin,
                UF = () => {
                  LF.removeEventListener("load", UF);
                  try {
                    OF.width = LF.naturalWidth, OF.height = LF.naturalHeight, jF.drawImage(LF, 0, 0), bF.rr_dataURL = OF.toDataURL(HF.type, HF.quality)
                  } catch (FF) {
                    if ("anonymous" !== LF.crossOrigin) return LF.crossOrigin = "anonymous", void(LF.complete && 0 !== LF.naturalWidth ? UF() : LF.addEventListener("load", UF));
                    console.warn(`Cannot inline img src=${EF}! Error: ${FF}`)
                  }
                  "anonymous" === LF.crossOrigin && (VF ? bF.crossOrigin = VF : LF.removeAttribute("crossorigin"))
                };
              LF.complete && 0 !== LF.naturalWidth ? UF() : LF.addEventListener("load", UF)
            }
            if (["audio", "video"].includes(eF)) {
              const LF = bF;
              LF.rr_mediaState = FF.paused ? "paused" : "played", LF.rr_mediaCurrentTime = FF.currentTime, LF.rr_mediaPlaybackRate = FF.playbackRate, LF.rr_mediaMuted = FF.muted, LF.rr_mediaLoop = FF.loop, LF.rr_mediaVolume = FF.volume
            }
            CF || (FF.scrollLeft && (bF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (bF.rr_scrollTop = FF.scrollTop));
            if (GF) {
              const {
                width: LF,
                height: yF
              } = FF.getBoundingClientRect();
              bF = {
                class: bF.class,
                rr_width: `${LF}px`,
                rr_height: `${yF}px`
              }
            }
            "iframe" !== eF || AF(bF.src) || (FF.contentDocument || (bF.rr_src = bF.src), delete bF.src);
            let QF;
            try {
              customElements.get(eF) && (QF = !0)
            } catch (MF) {}
            return {
              type: uF.Element,
              tagName: eF,
              attributes: bF,
              childNodes: [],
              isSVG: dF(FF) || void 0,
              needBlock: GF,
              rootId: JF,
              isCustom: QF
            }
          }(FF, {
            doc: yF,
            blockClass: VF,
            blockSelector: UF,
            inlineStylesheet: pF,
            maskInputOptions: HF,
            maskInputFn: rF,
            dataURLOptions: AF,
            inlineImages: CF,
            recordCanvas: JF,
            keepIframeSrcFn: GF,
            newlyAddedElement: eF,
            rootId: vF
          });
        case FF.TEXT_NODE:
          return function(FF, LF) {
            const {
              needsMask: yF,
              maskTextFn: EF,
              rootId: VF,
              cssCaptured: UF
            } = LF, ZF = QF.parentNode(FF), pF = ZF && ZF.tagName;
            let HF = "";
            const NF = "STYLE" === pF || void 0,
              rF = "SCRIPT" === pF || void 0;
            rF ? HF = "SCRIPT_PLACEHOLDER" : UF || (HF = QF.textContent(FF), NF && HF && (HF = cF(HF, FL(LF.doc))));
            !NF && !rF && HF && yF && (HF = EF ? EF(HF, QF.parentElement(FF)) : HF.replace(/[\S]/g, "*"));
            return {
              type: uF.Text,
              textContent: HF || "",
              rootId: VF
            }
          }(FF, {
            doc: yF,
            needsMask: ZF,
            maskTextFn: NF,
            rootId: vF,
            cssCaptured: bF
          });
        case FF.CDATA_SECTION_NODE:
          return {
            type: uF.CDATA, textContent: "", rootId: vF
          };
        case FF.COMMENT_NODE:
          return {
            type: uF.Comment, textContent: QF.textContent(FF) || "", rootId: vF
          };
        default:
          return !1
      }
    }

    function ZL(FF) {
      return void 0 === FF || null === FF ? "" : FF.toLowerCase()
    }

    function pL(FF) {
      return !0 === FF || "all" === FF ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === FF,
        headMetaDescKeywords: "all" === FF,
        headTitleMutations: "all" === FF
      } : FF || {}
    }

    function uL(FF, LF) {
      const {
        doc: yF,
        mirror: EF,
        blockClass: VF,
        blockSelector: UF,
        maskTextClass: ZF,
        maskTextSelector: pF,
        skipChild: HF = !1,
        inlineStylesheet: NF = !0,
        maskInputOptions: rF = {},
        maskTextFn: AF,
        maskInputFn: CF,
        slimDOMOptions: JF,
        dataURLOptions: GF = {},
        inlineImages: eF = !1,
        recordCanvas: bF = !1,
        onSerialize: vF,
        onIframeLoad: RF,
        iframeLoadTimeout: qF = 5e3,
        onStylesheetLoad: gF,
        stylesheetLoadTimeout: fF = 5e3,
        keepIframeSrcFn: tF = () => !1,
        newlyAddedElement: XF = !1,
        cssCaptured: kF = !1
      } = LF;
      let {
        needsMask: PF
      } = LF, {
        preserveWhiteSpace: IF = !0
      } = LF;
      if (!PF) {
        PF = VL(FF, ZF, pF, void 0 === PF)
      }
      const DF = UL(FF, {
        doc: yF,
        mirror: EF,
        blockClass: VF,
        blockSelector: UF,
        needsMask: PF,
        inlineStylesheet: NF,
        maskInputOptions: rF,
        maskTextFn: AF,
        maskInputFn: CF,
        dataURLOptions: GF,
        inlineImages: eF,
        recordCanvas: bF,
        keepIframeSrcFn: tF,
        newlyAddedElement: XF,
        cssCaptured: kF
      });
      if (!DF) return console.warn(FF, "not serialized"), null;
      let WF;
      WF = EF.hasNode(FF) ? EF.getId(FF) : function(FF, LF) {
        if (LF.comment && FF.type === uF.Comment) return !0;
        if (FF.type === uF.Element) {
          if (LF.script && ("script" === FF.tagName || "link" === FF.tagName && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === FF.tagName && "prefetch" === FF.attributes.rel && "string" === typeof FF.attributes.href && "js" === nF(FF.attributes.href))) return !0;
          if (LF.headFavicon && ("link" === FF.tagName && "shortcut icon" === FF.attributes.rel || "meta" === FF.tagName && (ZL(FF.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ZL(FF.attributes.name) || "icon" === ZL(FF.attributes.rel) || "apple-touch-icon" === ZL(FF.attributes.rel) || "shortcut icon" === ZL(FF.attributes.rel)))) return !0;
          if ("meta" === FF.tagName) {
            if (LF.headMetaDescKeywords && ZL(FF.attributes.name).match(/^description|keywords$/)) return !0;
            if (LF.headMetaSocial && (ZL(FF.attributes.property).match(/^(og|twitter|fb):/) || ZL(FF.attributes.name).match(/^(og|twitter):/) || "pinterest" === ZL(FF.attributes.name))) return !0;
            if (LF.headMetaRobots && ("robots" === ZL(FF.attributes.name) || "googlebot" === ZL(FF.attributes.name) || "bingbot" === ZL(FF.attributes.name))) return !0;
            if (LF.headMetaHttpEquiv && void 0 !== FF.attributes["http-equiv"]) return !0;
            if (LF.headMetaAuthorship && ("author" === ZL(FF.attributes.name) || "generator" === ZL(FF.attributes.name) || "framework" === ZL(FF.attributes.name) || "publisher" === ZL(FF.attributes.name) || "progid" === ZL(FF.attributes.name) || ZL(FF.attributes.property).match(/^article:/) || ZL(FF.attributes.property).match(/^product:/))) return !0;
            if (LF.headMetaVerification && ("google-site-verification" === ZL(FF.attributes.name) || "yandex-verification" === ZL(FF.attributes.name) || "csrf-token" === ZL(FF.attributes.name) || "p:domain_verify" === ZL(FF.attributes.name) || "verify-v1" === ZL(FF.attributes.name) || "verification" === ZL(FF.attributes.name) || "shopify-checkout-api-token" === ZL(FF.attributes.name))) return !0
          }
        }
        return !1
      }(DF, JF) || !IF && DF.type === uF.Text && !DF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : lF();
      const KF = Object.assign(DF, {
        id: WF
      });
      if (EF.add(FF, KF), -2 === WF) return null;
      vF && vF(FF);
      let cF = !HF;
      if (KF.type === uF.Element) {
        cF = cF && !KF.needBlock, delete KF.needBlock;
        const LF = QF.shadowRoot(FF);
        LF && aF(LF) && (KF.isShadowHost = !0)
      }
      if ((KF.type === uF.Document || KF.type === uF.Element) && cF) {
        JF.headWhitespace && KF.type === uF.Element && "head" === KF.tagName && (IF = !1);
        const LF = {
          doc: yF,
          mirror: EF,
          blockClass: VF,
          blockSelector: UF,
          needsMask: PF,
          maskTextClass: ZF,
          maskTextSelector: pF,
          skipChild: HF,
          inlineStylesheet: NF,
          maskInputOptions: rF,
          maskTextFn: AF,
          maskInputFn: CF,
          slimDOMOptions: JF,
          dataURLOptions: GF,
          inlineImages: eF,
          recordCanvas: bF,
          preserveWhiteSpace: IF,
          onSerialize: vF,
          onIframeLoad: RF,
          iframeLoadTimeout: qF,
          onStylesheetLoad: gF,
          stylesheetLoadTimeout: fF,
          keepIframeSrcFn: tF,
          cssCaptured: !1
        };
        if (KF.type === uF.Element && "textarea" === KF.tagName && void 0 !== KF.attributes.value);
        else {
          KF.type === uF.Element && void 0 !== KF.attributes._cssText && "string" === typeof KF.attributes._cssText && (LF.cssCaptured = !0);
          for (const yF of Array.from(QF.childNodes(FF))) {
            const FF = uL(yF, LF);
            FF && KF.childNodes.push(FF)
          }
        }
        let wF = null;
        if (MF(FF) && (wF = QF.shadowRoot(FF)))
          for (const FF of Array.from(QF.childNodes(wF))) {
            const yF = uL(FF, LF);
            yF && (aF(wF) && (yF.isShadow = !0), KF.childNodes.push(yF))
          }
      }
      const mF = QF.parentNode(FF);
      return mF && wF(mF) && aF(mF) && (KF.isShadow = !0), KF.type === uF.Element && "iframe" === KF.tagName && function(FF, LF, yF) {
        const EF = FF.contentWindow;
        if (!EF) return;
        let VF, UF = !1;
        try {
          VF = EF.document.readyState
        } catch (pF) {
          return
        }
        if ("complete" !== VF) {
          const EF = setTimeout((() => {
            UF || (LF(), UF = !0)
          }), yF);
          return void FF.addEventListener("load", (() => {
            clearTimeout(EF), UF = !0, LF()
          }))
        }
        const ZF = "about:blank";
        if (EF.location.href !== ZF || FF.src === ZF || "" === FF.src) return setTimeout(LF, 0), FF.addEventListener("load", LF);
        FF.addEventListener("load", LF)
      }(FF, (() => {
        const LF = FF.contentDocument;
        if (LF && RF) {
          const yF = uL(LF, {
            doc: LF,
            mirror: EF,
            blockClass: VF,
            blockSelector: UF,
            needsMask: PF,
            maskTextClass: ZF,
            maskTextSelector: pF,
            skipChild: !1,
            inlineStylesheet: NF,
            maskInputOptions: rF,
            maskTextFn: AF,
            maskInputFn: CF,
            slimDOMOptions: JF,
            dataURLOptions: GF,
            inlineImages: eF,
            recordCanvas: bF,
            preserveWhiteSpace: IF,
            onSerialize: vF,
            onIframeLoad: RF,
            iframeLoadTimeout: qF,
            onStylesheetLoad: gF,
            stylesheetLoadTimeout: fF,
            keepIframeSrcFn: tF
          });
          yF && RF(FF, yF)
        }
      }), qF), KF.type === uF.Element && "link" === KF.tagName && "string" === typeof KF.attributes.rel && ("stylesheet" === KF.attributes.rel || "preload" === KF.attributes.rel && "string" === typeof KF.attributes.href && "css" === nF(KF.attributes.href)) && function(FF, LF, yF) {
        let EF, VF = !1;
        try {
          EF = FF.sheet
        } catch (ZF) {
          return
        }
        if (EF) return;
        const UF = setTimeout((() => {
          VF || (LF(), VF = !0)
        }), yF);
        FF.addEventListener("load", (() => {
          clearTimeout(UF), VF = !0, LF()
        }))
      }(FF, (() => {
        if (gF) {
          const LF = uL(FF, {
            doc: yF,
            mirror: EF,
            blockClass: VF,
            blockSelector: UF,
            needsMask: PF,
            maskTextClass: ZF,
            maskTextSelector: pF,
            skipChild: !1,
            inlineStylesheet: NF,
            maskInputOptions: rF,
            maskTextFn: AF,
            maskInputFn: CF,
            slimDOMOptions: JF,
            dataURLOptions: GF,
            inlineImages: eF,
            recordCanvas: bF,
            preserveWhiteSpace: IF,
            onSerialize: vF,
            onIframeLoad: RF,
            iframeLoadTimeout: qF,
            onStylesheetLoad: gF,
            stylesheetLoadTimeout: fF,
            keepIframeSrcFn: tF
          });
          LF && gF(FF, LF)
        }
      }), fF), KF
    }
    const HL = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      NL = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(FF) {
            FF.params.match(HL) && (FF.params = FF.params.replace(HL, "$1-$2"))
          }
        })
      },
      rL = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const FF = [];
          return {
            Rule: function(LF) {
              -1 === FF.indexOf(LF) && (FF.push(LF), LF.selectors.forEach((function(FF) {
                FF.includes(":hover") && (LF.selector += ",\n" + FF.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function AL(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }

    function CL(FF) {
      if (FF.__esModule) return FF;
      var LF = FF.default;
      if ("function" == typeof LF) {
        var yF = function FF() {
          return this instanceof FF ? Reflect.construct(LF, arguments, this.constructor) : LF.apply(this, arguments)
        };
        yF.prototype = LF.prototype
      } else yF = {};
      return Object.defineProperty(yF, "__esModule", {
        value: !0
      }), Object.keys(FF).forEach((function(LF) {
        var EF = Object.getOwnPropertyDescriptor(FF, LF);
        Object.defineProperty(yF, LF, EF.get ? EF : {
          enumerable: !0,
          get: function() {
            return FF[LF]
          }
        })
      })), yF
    }
    var JL, GL = {
      exports: {}
    };

    function eL() {
      if (JL) return GL.exports;
      JL = 1;
      var FF = String,
        LF = function() {
          return {
            isColorSupported: !1,
            reset: FF,
            bold: FF,
            dim: FF,
            italic: FF,
            underline: FF,
            inverse: FF,
            hidden: FF,
            strikethrough: FF,
            black: FF,
            red: FF,
            green: FF,
            yellow: FF,
            blue: FF,
            magenta: FF,
            cyan: FF,
            white: FF,
            gray: FF,
            bgBlack: FF,
            bgRed: FF,
            bgGreen: FF,
            bgYellow: FF,
            bgBlue: FF,
            bgMagenta: FF,
            bgCyan: FF,
            bgWhite: FF
          }
        };
      return GL.exports = LF(), GL.exports.createColors = LF, GL.exports
    }
    const bL = CL(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var vL, QL;

    function ML() {
      if (QL) return vL;
      QL = 1;
      let FF = eL(),
        LF = bL;
      class yF extends Error {
        constructor(FF, LF, EF, VF, UF, ZF) {
          super(FF), this.name = "CssSyntaxError", this.reason = FF, UF && (this.file = UF), VF && (this.source = VF), ZF && (this.plugin = ZF), "undefined" !== typeof LF && "undefined" !== typeof EF && ("number" === typeof LF ? (this.line = LF, this.column = EF) : (this.line = LF.line, this.column = LF.column, this.endLine = EF.line, this.endColumn = EF.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, yF)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(yF) {
          if (!this.source) return "";
          let EF = this.source;
          null == yF && (yF = FF.isColorSupported), LF && yF && (EF = LF(EF));
          let VF, UF, ZF = EF.split(/\r?\n/),
            pF = Math.max(this.line - 3, 0),
            uF = Math.min(this.line + 2, ZF.length),
            HF = String(uF).length;
          if (yF) {
            let {
              bold: LF,
              gray: yF,
              red: EF
            } = FF.createColors(!0);
            VF = FF => LF(EF(FF)), UF = FF => yF(FF)
          } else VF = UF = FF => FF;
          return ZF.slice(pF, uF).map(((FF, LF) => {
            let yF = pF + 1 + LF,
              EF = " " + (" " + yF).slice(-HF) + " | ";
            if (yF === this.line) {
              let LF = UF(EF.replace(/\d/g, " ")) + FF.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return VF(">") + UF(EF) + FF + "\n " + LF + VF("^")
            }
            return " " + UF(EF) + FF
          })).join("\n")
        }
        toString() {
          let FF = this.showSourceCode();
          return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
        }
      }
      return vL = yF, yF.default = yF, vL
    }
    var wL, aL, RL, qL, gL, fL, tL, XL, kL, PL, nL, IL, DL, WL, KL, cL, mL, hL, zL, BL, oL, sL, SL, lL, OL, jL, YL, xL, TL, iL, dL, Fy, Ly, yy, Ey, Vy, Uy, Zy, py, uy, Hy, Ny, ry, Ay, Cy, Jy, Gy, ey, by, vy, Qy, My, wy, ay = {};

    function Ry() {
      return wL || (wL = 1, ay.isClean = Symbol("isClean"), ay.my = Symbol("my")), ay
    }

    function qy() {
      if (RL) return aL;
      RL = 1;
      const FF = {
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
      class LF {
        constructor(FF) {
          this.builder = FF
        }
        atrule(FF, LF) {
          let yF = "@" + FF.name,
            EF = FF.params ? this.rawValue(FF, "params") : "";
          if ("undefined" !== typeof FF.raws.afterName ? yF += FF.raws.afterName : EF && (yF += " "), FF.nodes) this.block(FF, yF + EF);
          else {
            let VF = (FF.raws.between || "") + (LF ? ";" : "");
            this.builder(yF + EF + VF, FF)
          }
        }
        beforeAfter(FF, LF) {
          let yF;
          yF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === LF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
          let EF = FF.parent,
            VF = 0;
          for (; EF && "root" !== EF.type;) VF += 1, EF = EF.parent;
          if (yF.includes("\n")) {
            let LF = this.raw(FF, null, "indent");
            if (LF.length)
              for (let FF = 0; FF < VF; FF++) yF += LF
          }
          return yF
        }
        block(FF, LF) {
          let yF, EF = this.raw(FF, "between", "beforeOpen");
          this.builder(LF + EF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), yF = this.raw(FF, "after")) : yF = this.raw(FF, "after", "emptyBody"), yF && this.builder(yF), this.builder("}", FF, "end")
        }
        body(FF) {
          let LF = FF.nodes.length - 1;
          for (; LF > 0 && "comment" === FF.nodes[LF].type;) LF -= 1;
          let yF = this.raw(FF, "semicolon");
          for (let EF = 0; EF < FF.nodes.length; EF++) {
            let VF = FF.nodes[EF],
              UF = this.raw(VF, "before");
            UF && this.builder(UF), this.stringify(VF, LF !== EF || yF)
          }
        }
        comment(FF) {
          let LF = this.raw(FF, "left", "commentLeft"),
            yF = this.raw(FF, "right", "commentRight");
          this.builder("/*" + LF + FF.text + yF + "*/", FF)
        }
        decl(FF, LF) {
          let yF = this.raw(FF, "between", "colon"),
            EF = FF.prop + yF + this.rawValue(FF, "value");
          FF.important && (EF += FF.raws.important || " !important"), LF && (EF += ";"), this.builder(EF, FF)
        }
        document(FF) {
          this.body(FF)
        }
        raw(LF, yF, EF) {
          let VF;
          if (EF || (EF = yF), yF && (VF = LF.raws[yF], "undefined" !== typeof VF)) return VF;
          let UF = LF.parent;
          if ("before" === EF) {
            if (!UF || "root" === UF.type && UF.first === LF) return "";
            if (UF && "document" === UF.type) return ""
          }
          if (!UF) return FF[EF];
          let ZF = LF.root();
          if (ZF.rawCache || (ZF.rawCache = {}), "undefined" !== typeof ZF.rawCache[EF]) return ZF.rawCache[EF];
          if ("before" === EF || "after" === EF) return this.beforeAfter(LF, EF);
          {
            let FF = "raw" + ((pF = EF)[0].toUpperCase() + pF.slice(1));
            this[FF] ? VF = this[FF](ZF, LF) : ZF.walk((FF => {
              if (VF = FF.raws[yF], "undefined" !== typeof VF) return !1
            }))
          }
          var pF;
          return "undefined" === typeof VF && (VF = FF[EF]), ZF.rawCache[EF] = VF, VF
        }
        rawBeforeClose(FF) {
          let LF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return LF = FF.raws.after, LF.includes("\n") && (LF = LF.replace(/[^\n]+$/, "")), !1
          })), LF && (LF = LF.replace(/\S/g, "")), LF
        }
        rawBeforeComment(FF, LF) {
          let yF;
          return FF.walkComments((FF => {
            if ("undefined" !== typeof FF.raws.before) return yF = FF.raws.before, yF.includes("\n") && (yF = yF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof yF ? yF = this.raw(LF, null, "beforeDecl") : yF && (yF = yF.replace(/\S/g, "")), yF
        }
        rawBeforeDecl(FF, LF) {
          let yF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.before) return yF = FF.raws.before, yF.includes("\n") && (yF = yF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof yF ? yF = this.raw(LF, null, "beforeRule") : yF && (yF = yF.replace(/\S/g, "")), yF
        }
        rawBeforeOpen(FF) {
          let LF;
          return FF.walk((FF => {
            if ("decl" !== FF.type && (LF = FF.raws.between, "undefined" !== typeof LF)) return !1
          })), LF
        }
        rawBeforeRule(FF) {
          let LF;
          return FF.walk((yF => {
            if (yF.nodes && (yF.parent !== FF || FF.first !== yF) && "undefined" !== typeof yF.raws.before) return LF = yF.raws.before, LF.includes("\n") && (LF = LF.replace(/[^\n]+$/, "")), !1
          })), LF && (LF = LF.replace(/\S/g, "")), LF
        }
        rawColon(FF) {
          let LF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.between) return LF = FF.raws.between.replace(/[^\s:]/g, ""), !1
          })), LF
        }
        rawEmptyBody(FF) {
          let LF;
          return FF.walk((FF => {
            if (FF.nodes && 0 === FF.nodes.length && (LF = FF.raws.after, "undefined" !== typeof LF)) return !1
          })), LF
        }
        rawIndent(FF) {
          if (FF.raws.indent) return FF.raws.indent;
          let LF;
          return FF.walk((yF => {
            let EF = yF.parent;
            if (EF && EF !== FF && EF.parent && EF.parent === FF && "undefined" !== typeof yF.raws.before) {
              let FF = yF.raws.before.split("\n");
              return LF = FF[FF.length - 1], LF = LF.replace(/\S/g, ""), !1
            }
          })), LF
        }
        rawSemicolon(FF) {
          let LF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (LF = FF.raws.semicolon, "undefined" !== typeof LF)) return !1
          })), LF
        }
        rawValue(FF, LF) {
          let yF = FF[LF],
            EF = FF.raws[LF];
          return EF && EF.value === yF ? EF.raw : yF
        }
        root(FF) {
          this.body(FF), FF.raws.after && this.builder(FF.raws.after)
        }
        rule(FF) {
          this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
        }
        stringify(FF, LF) {
          if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
          this[FF.type](FF, LF)
        }
      }
      return aL = LF, LF.default = LF, aL
    }

    function gy() {
      if (gL) return qL;
      gL = 1;
      let FF = qy();

      function LF(LF, yF) {
        new FF(yF).stringify(LF)
      }
      return qL = LF, LF.default = LF, qL
    }

    function fy() {
      if (tL) return fL;
      tL = 1;
      let {
        isClean: FF,
        my: LF
      } = Ry(), yF = ML(), EF = qy(), VF = gy();

      function UF(FF, LF) {
        let yF = new FF.constructor;
        for (let EF in FF) {
          if (!Object.prototype.hasOwnProperty.call(FF, EF)) continue;
          if ("proxyCache" === EF) continue;
          let VF = FF[EF],
            ZF = typeof VF;
          "parent" === EF && "object" === ZF ? LF && (yF[EF] = LF) : "source" === EF ? yF[EF] = VF : Array.isArray(VF) ? yF[EF] = VF.map((FF => UF(FF, yF))) : ("object" === ZF && null !== VF && (VF = UF(VF)), yF[EF] = VF)
        }
        return yF
      }
      class ZF {
        constructor() {
          let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[FF] = !1, this[LF] = !0;
          for (let FF in yF)
            if ("nodes" === FF) {
              this.nodes = [];
              for (let LF of yF[FF]) "function" === typeof LF.clone ? this.append(LF.clone()) : this.append(LF)
            } else this[FF] = yF[FF]
        }
        addToError(FF) {
          if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
            let LF = this.source;
            FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${LF.input.from}:${LF.start.line}:${LF.start.column}$&`)
          }
          return FF
        }
        after(FF) {
          return this.parent.insertAfter(this, FF), this
        }
        assign() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let LF in FF) this[LF] = FF[LF];
          return this
        }
        before(FF) {
          return this.parent.insertBefore(this, FF), this
        }
        cleanRaws(FF) {
          delete this.raws.before, delete this.raws.after, FF || delete this.raws.between
        }
        clone() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LF = UF(this);
          for (let yF in FF) LF[yF] = FF[yF];
          return LF
        }
        cloneAfter() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LF = this.clone(FF);
          return this.parent.insertAfter(this, LF), LF
        }
        cloneBefore() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LF = this.clone(FF);
          return this.parent.insertBefore(this, LF), LF
        }
        error(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: yF,
              start: EF
            } = this.rangeBy(LF);
            return this.source.input.error(FF, {
              column: EF.column,
              line: EF.line
            }, {
              column: yF.column,
              line: yF.line
            }, LF)
          }
          return new yF(FF)
        }
        getProxyProcessor() {
          return {
            get: (FF, LF) => "proxyOf" === LF ? FF : "root" === LF ? () => FF.root().toProxy() : FF[LF],
            set: (FF, LF, yF) => (FF[LF] === yF || (FF[LF] = yF, "prop" !== LF && "value" !== LF && "name" !== LF && "params" !== LF && "important" !== LF && "text" !== LF || FF.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[FF]) {
            this[FF] = !1;
            let LF = this;
            for (; LF = LF.parent;) LF[FF] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF + 1]
        }
        positionBy(FF, LF) {
          let yF = this.source.start;
          if (FF.index) yF = this.positionInside(FF.index, LF);
          else if (FF.word) {
            let EF = (LF = this.toString()).indexOf(FF.word); - 1 !== EF && (yF = this.positionInside(EF, LF))
          }
          return yF
        }
        positionInside(FF, LF) {
          let yF = LF || this.toString(),
            EF = this.source.start.column,
            VF = this.source.start.line;
          for (let UF = 0; UF < FF; UF++) "\n" === yF[UF] ? (EF = 1, VF += 1) : EF += 1;
          return {
            column: EF,
            line: VF
          }
        }
        prev() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF - 1]
        }
        rangeBy(FF) {
          let LF = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            yF = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: LF.column + 1,
              line: LF.line
            };
          if (FF.word) {
            let EF = this.toString(),
              VF = EF.indexOf(FF.word); - 1 !== VF && (LF = this.positionInside(VF, EF), yF = this.positionInside(VF + FF.word.length, EF))
          } else FF.start ? LF = {
            column: FF.start.column,
            line: FF.start.line
          } : FF.index && (LF = this.positionInside(FF.index)), FF.end ? yF = {
            column: FF.end.column,
            line: FF.end.line
          } : "number" === typeof FF.endIndex ? yF = this.positionInside(FF.endIndex) : FF.index && (yF = this.positionInside(FF.index + 1));
          return (yF.line < LF.line || yF.line === LF.line && yF.column <= LF.column) && (yF = {
            column: LF.column + 1,
            line: LF.line
          }), {
            end: yF,
            start: LF
          }
        }
        raw(FF, LF) {
          return (new EF).raw(this, FF, LF)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let EF = this,
              VF = !1;
            for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
            for (let FF of LF) FF === this ? VF = !0 : VF ? (this.parent.insertAfter(EF, FF), EF = FF) : this.parent.insertBefore(EF, FF);
            VF || this.remove()
          }
          return this
        }
        root() {
          let FF = this;
          for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
          return FF
        }
        toJSON(FF, LF) {
          let yF = {},
            EF = null == LF;
          LF = LF || new Map;
          let VF = 0;
          for (let UF in this) {
            if (!Object.prototype.hasOwnProperty.call(this, UF)) continue;
            if ("parent" === UF || "proxyCache" === UF) continue;
            let FF = this[UF];
            if (Array.isArray(FF)) yF[UF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, LF) : FF));
            else if ("object" === typeof FF && FF.toJSON) yF[UF] = FF.toJSON(null, LF);
            else if ("source" === UF) {
              let EF = LF.get(FF.input);
              null == EF && (EF = VF, LF.set(FF.input, VF), VF++), yF[UF] = {
                end: FF.end,
                inputId: EF,
                start: FF.start
              }
            } else yF[UF] = FF
          }
          return EF && (yF.inputs = [...LF.keys()].map((FF => FF.toJSON()))), yF
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF;
          FF.stringify && (FF = FF.stringify);
          let LF = "";
          return FF(this, (FF => {
            LF += FF
          })), LF
        }
        warn(FF, LF, yF) {
          let EF = {
            node: this
          };
          for (let VF in yF) EF[VF] = yF[VF];
          return FF.warn(LF, EF)
        }
        get proxyOf() {
          return this
        }
      }
      return fL = ZF, ZF.default = ZF, fL
    }

    function ty() {
      if (kL) return XL;
      kL = 1;
      let FF = fy();
      class LF extends FF {
        constructor(FF) {
          FF && "undefined" !== typeof FF.value && "string" !== typeof FF.value && (FF = {
            ...FF,
            value: String(FF.value)
          }), super(FF), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return XL = LF, LF.default = LF, XL
    }

    function Xy() {
      if (nL) return PL;
      nL = 1;
      return PL = {
        nanoid: function() {
          let FF = "",
            LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; LF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return FF
        },
        customAlphabet: function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let yF = "",
              EF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LF;
            for (; EF--;) yF += FF[Math.random() * FF.length | 0];
            return yF
          }
        }
      }, PL
    }

    function ky() {
      if (DL) return IL;
      DL = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: LF
      } = bL, {
        existsSync: yF,
        readFileSync: EF
      } = bL, {
        dirname: VF,
        join: UF
      } = bL;
      class ZF {
        constructor(FF, LF) {
          if (!1 === LF.map) return;
          this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
          let yF = LF.map ? LF.map.prev : void 0,
            EF = this.loadMap(LF.from, yF);
          !this.mapFile && LF.from && (this.mapFile = LF.from), this.mapFile && (this.root = VF(this.mapFile)), EF && (this.text = EF)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
        }
        decodeInline(FF) {
          if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return LF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(LF, "base64").toString() : window.atob(LF);
          var LF;
          let yF = FF.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + yF)
        }
        getAnnotationURL(FF) {
          return FF.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(FF) {
          return "object" === typeof FF && ("string" === typeof FF.mappings || "string" === typeof FF._mappings || Array.isArray(FF.sections))
        }
        loadAnnotation(FF) {
          let LF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!LF) return;
          let yF = FF.lastIndexOf(LF.pop()),
            EF = FF.indexOf("*/", yF);
          yF > -1 && EF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(yF, EF)))
        }
        loadFile(FF) {
          if (this.root = VF(FF), yF(FF)) return this.mapFile = FF, EF(FF, "utf-8").toString().trim()
        }
        loadMap(yF, EF) {
          if (!1 === EF) return !1;
          if (EF) {
            if ("string" === typeof EF) return EF;
            if ("function" !== typeof EF) {
              if (EF instanceof FF) return LF.fromSourceMap(EF).toString();
              if (EF instanceof LF) return EF.toString();
              if (this.isMap(EF)) return JSON.stringify(EF);
              throw new Error("Unsupported previous source map format: " + EF.toString())
            } {
              let FF = EF(yF);
              if (FF) {
                let LF = this.loadFile(FF);
                if (!LF) throw new Error("Unable to load previous source map: " + FF.toString());
                return LF
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let FF = this.annotation;
              return yF && (FF = UF(VF(yF), FF)), this.loadFile(FF)
            }
          }
        }
        startWith(FF, LF) {
          return !!FF && FF.substr(0, LF.length) === LF
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return IL = ZF, ZF.default = ZF, IL
    }

    function Py() {
      if (KL) return WL;
      KL = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: LF
      } = bL, {
        fileURLToPath: yF,
        pathToFileURL: EF
      } = bL, {
        isAbsolute: VF,
        resolve: UF
      } = bL, {
        nanoid: ZF
      } = Xy(), pF = bL, uF = ML(), HF = ky(), NF = Symbol("fromOffsetCache"), rF = Boolean(FF && LF), AF = Boolean(UF && VF);
      class CF {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
          if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, LF.from && (!AF || /^\w+:\/\//.test(LF.from) || VF(LF.from) ? this.file = LF.from : this.file = UF(LF.from)), AF && rF) {
            let FF = new HF(this.css, LF);
            if (FF.text) {
              this.map = FF;
              let LF = FF.consumer().file;
              !this.file && LF && (this.file = this.mapResolve(LF))
            }
          }
          this.file || (this.id = "<input css " + ZF(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(FF, LF, yF) {
          let VF, UF, ZF, pF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (LF && "object" === typeof LF) {
            let FF = LF,
              EF = yF;
            if ("number" === typeof FF.offset) {
              let EF = this.fromOffset(FF.offset);
              LF = EF.line, yF = EF.col
            } else LF = FF.line, yF = FF.column;
            if ("number" === typeof EF.offset) {
              let FF = this.fromOffset(EF.offset);
              UF = FF.line, ZF = FF.col
            } else UF = EF.line, ZF = EF.column
          } else if (!yF) {
            let FF = this.fromOffset(LF);
            LF = FF.line, yF = FF.col
          }
          let HF = this.origin(LF, yF, UF, ZF);
          return VF = HF ? new uF(FF, void 0 === HF.endLine ? HF.line : {
            column: HF.column,
            line: HF.line
          }, void 0 === HF.endLine ? HF.column : {
            column: HF.endColumn,
            line: HF.endLine
          }, HF.source, HF.file, pF.plugin) : new uF(FF, void 0 === UF ? LF : {
            column: yF,
            line: LF
          }, void 0 === UF ? yF : {
            column: ZF,
            line: UF
          }, this.css, this.file, pF.plugin), VF.input = {
            column: yF,
            endColumn: ZF,
            endLine: UF,
            line: LF,
            source: this.css
          }, this.file && (EF && (VF.input.url = EF(this.file).toString()), VF.input.file = this.file), VF
        }
        fromOffset(FF) {
          let LF, yF;
          if (this[NF]) yF = this[NF];
          else {
            let FF = this.css.split("\n");
            yF = new Array(FF.length);
            let LF = 0;
            for (let EF = 0, VF = FF.length; EF < VF; EF++) yF[EF] = LF, LF += FF[EF].length + 1;
            this[NF] = yF
          }
          LF = yF[yF.length - 1];
          let EF = 0;
          if (FF >= LF) EF = yF.length - 1;
          else {
            let LF, VF = yF.length - 2;
            for (; EF < VF;)
              if (LF = EF + (VF - EF >> 1), FF < yF[LF]) VF = LF - 1;
              else {
                if (!(FF >= yF[LF + 1])) {
                  EF = LF;
                  break
                }
                EF = LF + 1
              }
          }
          return {
            col: FF - yF[EF] + 1,
            line: EF + 1
          }
        }
        mapResolve(FF) {
          return /^\w+:\/\//.test(FF) ? FF : UF(this.map.consumer().sourceRoot || this.map.root || ".", FF)
        }
        origin(FF, LF, UF, ZF) {
          if (!this.map) return !1;
          let pF, uF, HF = this.map.consumer(),
            NF = HF.originalPositionFor({
              column: LF,
              line: FF
            });
          if (!NF.source) return !1;
          "number" === typeof UF && (pF = HF.originalPositionFor({
            column: ZF,
            line: UF
          })), uF = VF(NF.source) ? EF(NF.source) : new URL(NF.source, this.map.consumer().sourceRoot || EF(this.map.mapFile));
          let rF = {
            column: NF.column,
            endColumn: pF && pF.column,
            endLine: pF && pF.line,
            line: NF.line,
            url: uF.toString()
          };
          if ("file:" === uF.protocol) {
            if (!yF) throw new Error("file: protocol is not available in this PostCSS build");
            rF.file = yF(uF)
          }
          let AF = HF.sourceContentFor(NF.source);
          return AF && (rF.source = AF), rF
        }
        toJSON() {
          let FF = {};
          for (let LF of ["hasBOM", "css", "file", "id"]) null != this[LF] && (FF[LF] = this[LF]);
          return this.map && (FF.map = {
            ...this.map
          }, FF.map.consumerCache && (FF.map.consumerCache = void 0)), FF
        }
        get from() {
          return this.file || this.id
        }
      }
      return WL = CF, CF.default = CF, pF && pF.registerInput && pF.registerInput(CF), WL
    }

    function ny() {
      if (mL) return cL;
      mL = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: LF
      } = bL, {
        dirname: yF,
        relative: EF,
        resolve: VF,
        sep: UF
      } = bL, {
        pathToFileURL: ZF
      } = bL, pF = Py(), uF = Boolean(FF && LF), HF = Boolean(yF && VF && EF && UF);
      return cL = class {
        constructor(FF, LF, yF, EF) {
          this.stringify = FF, this.mapOpts = yF.map || {}, this.root = LF, this.opts = yF, this.css = EF, this.originalCSS = EF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let FF;
          FF = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let LF = "\n";
          this.css.includes("\r\n") && (LF = "\r\n"), this.css += LF + "/*# sourceMappingURL=" + FF + " */"
        }
        applyPrevMaps() {
          for (let LF of this.previous()) {
            let EF, VF = this.toUrl(this.path(LF.file)),
              UF = LF.root || yF(LF.file);
            !1 === this.mapOpts.sourcesContent ? (EF = new FF(LF.text), EF.sourcesContent && (EF.sourcesContent = null)) : EF = LF.consumer(), this.map.applySourceMap(EF, VF, this.toUrl(this.path(UF)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let FF;
              for (let LF = this.root.nodes.length - 1; LF >= 0; LF--) FF = this.root.nodes[LF], "comment" === FF.type && 0 === FF.text.indexOf("# sourceMappingURL=") && this.root.removeChild(LF)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), HF && uF && this.isMap()) return this.generateMap();
          {
            let FF = "";
            return this.stringify(this.root, (LF => {
              FF += LF
            })), [FF]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let FF = this.previous()[0].consumer();
            FF.file = this.outputFile(), this.map = LF.fromSourceMap(FF, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new LF({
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
          this.css = "", this.map = new LF({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let FF, yF, EF = 1,
            VF = 1,
            UF = "<no source>",
            ZF = {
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
          this.stringify(this.root, ((LF, pF, uF) => {
            if (this.css += LF, pF && "end" !== uF && (ZF.generated.line = EF, ZF.generated.column = VF - 1, pF.source && pF.source.start ? (ZF.source = this.sourcePath(pF), ZF.original.line = pF.source.start.line, ZF.original.column = pF.source.start.column - 1, this.map.addMapping(ZF)) : (ZF.source = UF, ZF.original.line = 1, ZF.original.column = 0, this.map.addMapping(ZF))), FF = LF.match(/\n/g), FF ? (EF += FF.length, yF = LF.lastIndexOf("\n"), VF = LF.length - yF) : VF += LF.length, pF && "start" !== uF) {
              let FF = pF.parent || {
                raws: {}
              };
              ("decl" === pF.type || "atrule" === pF.type && !pF.nodes) && pF === FF.last && !FF.raws.semicolon || (pF.source && pF.source.end ? (ZF.source = this.sourcePath(pF), ZF.original.line = pF.source.end.line, ZF.original.column = pF.source.end.column - 1, ZF.generated.line = EF, ZF.generated.column = VF - 2, this.map.addMapping(ZF)) : (ZF.source = UF, ZF.original.line = 1, ZF.original.column = 0, ZF.generated.line = EF, ZF.generated.column = VF - 1, this.map.addMapping(ZF)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((FF => FF.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let FF = this.mapOpts.annotation;
          return ("undefined" === typeof FF || !0 === FF) && (!this.previous().length || this.previous().some((FF => FF.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((FF => FF.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(FF) {
          if (this.mapOpts.absolute) return FF;
          if (60 === FF.charCodeAt(0)) return FF;
          if (/^\w+:\/\//.test(FF)) return FF;
          let LF = this.memoizedPaths.get(FF);
          if (LF) return LF;
          let UF = this.opts.to ? yF(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (UF = yF(VF(UF, this.mapOpts.annotation)));
          let ZF = EF(UF, FF);
          return this.memoizedPaths.set(FF, ZF), ZF
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((FF => {
              if (FF.source && FF.source.input.map) {
                let LF = FF.source.input.map;
                this.previousMaps.includes(LF) || this.previousMaps.push(LF)
              }
            }));
            else {
              let FF = new pF(this.originalCSS, this.opts);
              FF.map && this.previousMaps.push(FF.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let FF = {};
          if (this.root) this.root.walk((LF => {
            if (LF.source) {
              let yF = LF.source.input.from;
              if (yF && !FF[yF]) {
                FF[yF] = !0;
                let EF = this.usesFileUrls ? this.toFileUrl(yF) : this.toUrl(this.path(yF));
                this.map.setSourceContent(EF, LF.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let FF = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(FF, this.css)
          }
        }
        sourcePath(FF) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(FF.source.input.from) : this.toUrl(this.path(FF.source.input.from))
        }
        toBase64(FF) {
          return Buffer ? Buffer.from(FF).toString("base64") : window.btoa(unescape(encodeURIComponent(FF)))
        }
        toFileUrl(FF) {
          let LF = this.memoizedFileURLs.get(FF);
          if (LF) return LF;
          if (ZF) {
            let LF = ZF(FF).toString();
            return this.memoizedFileURLs.set(FF, LF), LF
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(FF) {
          let LF = this.memoizedURLs.get(FF);
          if (LF) return LF;
          "\\" === UF && (FF = FF.replace(/\\/g, "/"));
          let yF = encodeURI(FF).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(FF, yF), yF
        }
      }
    }

    function Iy() {
      if (zL) return hL;
      zL = 1;
      let FF = fy();
      class LF extends FF {
        constructor(FF) {
          super(FF), this.type = "comment"
        }
      }
      return hL = LF, LF.default = LF, hL
    }

    function Dy() {
      if (oL) return BL;
      oL = 1;
      let FF, LF, yF, EF, {
          isClean: VF,
          my: UF
        } = Ry(),
        ZF = ty(),
        pF = Iy(),
        uF = fy();

      function HF(FF) {
        return FF.map((FF => (FF.nodes && (FF.nodes = HF(FF.nodes)), delete FF.source, FF)))
      }

      function NF(FF) {
        if (FF[VF] = !1, FF.proxyOf.nodes)
          for (let LF of FF.proxyOf.nodes) NF(LF)
      }
      class rF extends uF {
        append() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          for (let EF of LF) {
            let FF = this.normalize(EF, this.last);
            for (let LF of FF) this.proxyOf.nodes.push(LF)
          }
          return this.markDirty(), this
        }
        cleanRaws(FF) {
          if (super.cleanRaws(FF), this.nodes)
            for (let LF of this.nodes) LF.cleanRaws(FF)
        }
        each(FF) {
          if (!this.proxyOf.nodes) return;
          let LF, yF, EF = this.getIterator();
          for (; this.indexes[EF] < this.proxyOf.nodes.length && (LF = this.indexes[EF], yF = FF(this.proxyOf.nodes[LF], LF), !1 !== yF);) this.indexes[EF] += 1;
          return delete this.indexes[EF], yF
        }
        every(FF) {
          return this.nodes.every(FF)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let FF = this.lastEach;
          return this.indexes[FF] = 0, FF
        }
        getProxyProcessor() {
          return {
            get: (FF, LF) => "proxyOf" === LF ? FF : FF[LF] ? "each" === LF || "string" === typeof LF && LF.startsWith("walk") ? function() {
              for (var yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
              return FF[LF](...EF.map((FF => "function" === typeof FF ? (LF, yF) => FF(LF.toProxy(), yF) : FF)))
            } : "every" === LF || "some" === LF ? yF => FF[LF]((function(FF) {
              for (var LF = arguments.length, EF = new Array(LF > 1 ? LF - 1 : 0), VF = 1; VF < LF; VF++) EF[VF - 1] = arguments[VF];
              return yF(FF.toProxy(), ...EF)
            })) : "root" === LF ? () => FF.root().toProxy() : "nodes" === LF ? FF.nodes.map((FF => FF.toProxy())) : "first" === LF || "last" === LF ? FF[LF].toProxy() : FF[LF] : FF[LF],
            set: (FF, LF, yF) => (FF[LF] === yF || (FF[LF] = yF, "name" !== LF && "params" !== LF && "selector" !== LF || FF.markDirty()), !0)
          }
        }
        index(FF) {
          return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
        }
        insertAfter(FF, LF) {
          let yF, EF = this.index(FF),
            VF = this.normalize(LF, this.proxyOf.nodes[EF]).reverse();
          EF = this.index(FF);
          for (let UF of VF) this.proxyOf.nodes.splice(EF + 1, 0, UF);
          for (let UF in this.indexes) yF = this.indexes[UF], EF < yF && (this.indexes[UF] = yF + VF.length);
          return this.markDirty(), this
        }
        insertBefore(FF, LF) {
          let yF, EF = this.index(FF),
            VF = 0 === EF && "prepend",
            UF = this.normalize(LF, this.proxyOf.nodes[EF], VF).reverse();
          EF = this.index(FF);
          for (let ZF of UF) this.proxyOf.nodes.splice(EF, 0, ZF);
          for (let ZF in this.indexes) yF = this.indexes[ZF], EF <= yF && (this.indexes[ZF] = yF + UF.length);
          return this.markDirty(), this
        }
        normalize(EF, uF) {
          if ("string" === typeof EF) EF = HF(FF(EF).nodes);
          else if ("undefined" === typeof EF) EF = [];
          else if (Array.isArray(EF)) {
            EF = EF.slice(0);
            for (let FF of EF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if ("root" === EF.type && "document" !== this.type) {
            EF = EF.nodes.slice(0);
            for (let FF of EF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if (EF.type) EF = [EF];
          else if (EF.prop) {
            if ("undefined" === typeof EF.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof EF.value && (EF.value = String(EF.value)), EF = [new ZF(EF)]
          } else if (EF.selector) EF = [new LF(EF)];
          else if (EF.name) EF = [new yF(EF)];
          else {
            if (!EF.text) throw new Error("Unknown node type in node creation");
            EF = [new pF(EF)]
          }
          return EF.map((FF => (FF[UF] || rF.rebuild(FF), (FF = FF.proxyOf).parent && FF.parent.removeChild(FF), FF[VF] && NF(FF), "undefined" === typeof FF.raws.before && uF && "undefined" !== typeof uF.raws.before && (FF.raws.before = uF.raws.before.replace(/\S/g, "")), FF.parent = this.proxyOf, FF)))
        }
        prepend() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          LF = LF.reverse();
          for (let EF of LF) {
            let FF = this.normalize(EF, this.first, "prepend").reverse();
            for (let LF of FF) this.proxyOf.nodes.unshift(LF);
            for (let LF in this.indexes) this.indexes[LF] = this.indexes[LF] + FF.length
          }
          return this.markDirty(), this
        }
        push(FF) {
          return FF.parent = this, this.proxyOf.nodes.push(FF), this
        }
        removeAll() {
          for (let FF of this.proxyOf.nodes) FF.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(FF) {
          let LF;
          FF = this.index(FF), this.proxyOf.nodes[FF].parent = void 0, this.proxyOf.nodes.splice(FF, 1);
          for (let yF in this.indexes) LF = this.indexes[yF], LF >= FF && (this.indexes[yF] = LF - 1);
          return this.markDirty(), this
        }
        replaceValues(FF, LF, yF) {
          return yF || (yF = LF, LF = {}), this.walkDecls((EF => {
            LF.props && !LF.props.includes(EF.prop) || LF.fast && !EF.value.includes(LF.fast) || (EF.value = EF.value.replace(FF, yF))
          })), this.markDirty(), this
        }
        some(FF) {
          return this.nodes.some(FF)
        }
        walk(FF) {
          return this.each(((LF, yF) => {
            let EF;
            try {
              EF = FF(LF, yF)
            } catch (VF) {
              throw LF.addToError(VF)
            }
            return !1 !== EF && LF.walk && (EF = LF.walk(FF)), EF
          }))
        }
        walkAtRules(FF, LF) {
          return LF ? FF instanceof RegExp ? this.walk(((yF, EF) => {
            if ("atrule" === yF.type && FF.test(yF.name)) return LF(yF, EF)
          })) : this.walk(((yF, EF) => {
            if ("atrule" === yF.type && yF.name === FF) return LF(yF, EF)
          })) : (LF = FF, this.walk(((FF, yF) => {
            if ("atrule" === FF.type) return LF(FF, yF)
          })))
        }
        walkComments(FF) {
          return this.walk(((LF, yF) => {
            if ("comment" === LF.type) return FF(LF, yF)
          }))
        }
        walkDecls(FF, LF) {
          return LF ? FF instanceof RegExp ? this.walk(((yF, EF) => {
            if ("decl" === yF.type && FF.test(yF.prop)) return LF(yF, EF)
          })) : this.walk(((yF, EF) => {
            if ("decl" === yF.type && yF.prop === FF) return LF(yF, EF)
          })) : (LF = FF, this.walk(((FF, yF) => {
            if ("decl" === FF.type) return LF(FF, yF)
          })))
        }
        walkRules(FF, LF) {
          return LF ? FF instanceof RegExp ? this.walk(((yF, EF) => {
            if ("rule" === yF.type && FF.test(yF.selector)) return LF(yF, EF)
          })) : this.walk(((yF, EF) => {
            if ("rule" === yF.type && yF.selector === FF) return LF(yF, EF)
          })) : (LF = FF, this.walk(((FF, yF) => {
            if ("rule" === FF.type) return LF(FF, yF)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return rF.registerParse = LF => {
        FF = LF
      }, rF.registerRule = FF => {
        LF = FF
      }, rF.registerAtRule = FF => {
        yF = FF
      }, rF.registerRoot = FF => {
        EF = FF
      }, BL = rF, rF.default = rF, rF.rebuild = FF => {
        "atrule" === FF.type ? Object.setPrototypeOf(FF, yF.prototype) : "rule" === FF.type ? Object.setPrototypeOf(FF, LF.prototype) : "decl" === FF.type ? Object.setPrototypeOf(FF, ZF.prototype) : "comment" === FF.type ? Object.setPrototypeOf(FF, pF.prototype) : "root" === FF.type && Object.setPrototypeOf(FF, EF.prototype), FF[UF] = !0, FF.nodes && FF.nodes.forEach((FF => {
          rF.rebuild(FF)
        }))
      }, BL
    }

    function Wy() {
      if (SL) return sL;
      SL = 1;
      let FF, LF, yF = Dy();
      class EF extends yF {
        constructor(FF) {
          super({
            type: "document",
            ...FF
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new LF, this, yF).stringify()
        }
      }
      return EF.registerLazyResult = LF => {
        FF = LF
      }, EF.registerProcessor = FF => {
        LF = FF
      }, sL = EF, EF.default = EF, sL
    }

    function Ky() {
      if (OL) return lL;
      OL = 1;
      let FF = {};
      return lL = function(LF) {
        FF[LF] || (FF[LF] = !0, "undefined" !== typeof console && console.warn && console.warn(LF))
      }
    }

    function cy() {
      if (YL) return jL;
      YL = 1;
      class FF {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = FF, LF.node && LF.node.source) {
            let FF = LF.node.rangeBy(LF);
            this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
          }
          for (let yF in LF) this[yF] = LF[yF]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return jL = FF, FF.default = FF, jL
    }

    function my() {
      if (TL) return xL;
      TL = 1;
      let FF = cy();
      class LF {
        constructor(FF, LF, yF) {
          this.processor = FF, this.messages = [], this.root = LF, this.opts = yF, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(LF) {
          let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          yF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (yF.plugin = this.lastPlugin.postcssPlugin);
          let EF = new FF(LF, yF);
          return this.messages.push(EF), EF
        }
        warnings() {
          return this.messages.filter((FF => "warning" === FF.type))
        }
        get content() {
          return this.css
        }
      }
      return xL = LF, LF.default = LF, xL
    }

    function hy() {
      if (Ly) return Fy;
      Ly = 1;
      let FF = Dy();
      class LF extends FF {
        constructor(FF) {
          super(FF), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Fy = LF, LF.default = LF, FF.registerAtRule(LF), Fy
    }

    function zy() {
      if (Ey) return yy;
      Ey = 1;
      let FF, LF, yF = Dy();
      class EF extends yF {
        constructor(FF) {
          super(FF), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(FF, LF, yF) {
          let EF = super.normalize(FF);
          if (LF)
            if ("prepend" === yF) this.nodes.length > 1 ? LF.raws.before = this.nodes[1].raws.before : delete LF.raws.before;
            else if (this.first !== LF)
            for (let VF of EF) VF.raws.before = LF.raws.before;
          return EF
        }
        removeChild(FF, LF) {
          let yF = this.index(FF);
          return !LF && 0 === yF && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[yF].raws.before), super.removeChild(FF)
        }
        toResult() {
          let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new LF, this, yF).stringify()
        }
      }
      return EF.registerLazyResult = LF => {
        FF = LF
      }, EF.registerProcessor = FF => {
        LF = FF
      }, yy = EF, EF.default = EF, yF.registerRoot(EF), yy
    }

    function By() {
      if (Uy) return Vy;
      Uy = 1;
      let FF = {
        comma: LF => FF.split(LF, [","], !0),
        space: LF => FF.split(LF, [" ", "\n", "\t"]),
        split(FF, LF, yF) {
          let EF = [],
            VF = "",
            UF = !1,
            ZF = 0,
            pF = !1,
            uF = "",
            HF = !1;
          for (let NF of FF) HF ? HF = !1 : "\\" === NF ? HF = !0 : pF ? NF === uF && (pF = !1) : '"' === NF || "'" === NF ? (pF = !0, uF = NF) : "(" === NF ? ZF += 1 : ")" === NF ? ZF > 0 && (ZF -= 1) : 0 === ZF && LF.includes(NF) && (UF = !0), UF ? ("" !== VF && EF.push(VF.trim()), VF = "", UF = !1) : VF += NF;
          return (yF || "" !== VF) && EF.push(VF.trim()), EF
        }
      };
      return Vy = FF, FF.default = FF, Vy
    }

    function oy() {
      if (py) return Zy;
      py = 1;
      let FF = Dy(),
        LF = By();
      class yF extends FF {
        constructor(FF) {
          super(FF), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return LF.comma(this.selector)
        }
        set selectors(FF) {
          let LF = this.selector ? this.selector.match(/,\s*/) : null,
            yF = LF ? LF[0] : "," + this.raw("between", "beforeOpen");
          this.selector = FF.join(yF)
        }
      }
      return Zy = yF, yF.default = yF, FF.registerRule(yF), Zy
    }

    function sy() {
      if (Hy) return uy;
      Hy = 1;
      let FF = ty(),
        LF = function() {
          if (dL) return iL;
          dL = 1;
          const FF = "'".charCodeAt(0),
            LF = '"'.charCodeAt(0),
            yF = "\\".charCodeAt(0),
            EF = "/".charCodeAt(0),
            VF = "\n".charCodeAt(0),
            UF = " ".charCodeAt(0),
            ZF = "\f".charCodeAt(0),
            pF = "\t".charCodeAt(0),
            uF = "\r".charCodeAt(0),
            HF = "[".charCodeAt(0),
            NF = "]".charCodeAt(0),
            rF = "(".charCodeAt(0),
            AF = ")".charCodeAt(0),
            CF = "{".charCodeAt(0),
            JF = "}".charCodeAt(0),
            GF = ";".charCodeAt(0),
            eF = "*".charCodeAt(0),
            bF = ":".charCodeAt(0),
            vF = "@".charCodeAt(0),
            QF = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            MF = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            wF = /.[\r\n"'(/\\]/,
            aF = /[\da-f]/i;
          return iL = function(RF) {
            let qF, gF, fF, tF, XF, kF, PF, nF, IF, DF, WF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              KF = RF.css.valueOf(),
              cF = WF.ignoreErrors,
              mF = KF.length,
              hF = 0,
              zF = [],
              BF = [];

            function oF(FF) {
              throw RF.error("Unclosed " + FF, hF)
            }
            return {
              back: function(FF) {
                BF.push(FF)
              },
              endOfFile: function() {
                return 0 === BF.length && hF >= mF
              },
              nextToken: function(RF) {
                if (BF.length) return BF.pop();
                if (hF >= mF) return;
                let WF = !!RF && RF.ignoreUnclosed;
                switch (qF = KF.charCodeAt(hF), qF) {
                  case VF:
                  case UF:
                  case pF:
                  case uF:
                  case ZF:
                    gF = hF;
                    do {
                      gF += 1, qF = KF.charCodeAt(gF)
                    } while (qF === UF || qF === VF || qF === pF || qF === uF || qF === ZF);
                    DF = ["space", KF.slice(hF, gF)], hF = gF - 1;
                    break;
                  case HF:
                  case NF:
                  case CF:
                  case JF:
                  case bF:
                  case GF:
                  case AF: {
                    let FF = String.fromCharCode(qF);
                    DF = [FF, FF, hF];
                    break
                  }
                  case rF:
                    if (nF = zF.length ? zF.pop()[1] : "", IF = KF.charCodeAt(hF + 1), "url" === nF && IF !== FF && IF !== LF && IF !== UF && IF !== VF && IF !== pF && IF !== ZF && IF !== uF) {
                      gF = hF;
                      do {
                        if (kF = !1, gF = KF.indexOf(")", gF + 1), -1 === gF) {
                          if (cF || WF) {
                            gF = hF;
                            break
                          }
                          oF("bracket")
                        }
                        for (PF = gF; KF.charCodeAt(PF - 1) === yF;) PF -= 1, kF = !kF
                      } while (kF);
                      DF = ["brackets", KF.slice(hF, gF + 1), hF, gF], hF = gF
                    } else gF = KF.indexOf(")", hF + 1), tF = KF.slice(hF, gF + 1), -1 === gF || wF.test(tF) ? DF = ["(", "(", hF] : (DF = ["brackets", tF, hF, gF], hF = gF);
                    break;
                  case FF:
                  case LF:
                    fF = qF === FF ? "'" : '"', gF = hF;
                    do {
                      if (kF = !1, gF = KF.indexOf(fF, gF + 1), -1 === gF) {
                        if (cF || WF) {
                          gF = hF + 1;
                          break
                        }
                        oF("string")
                      }
                      for (PF = gF; KF.charCodeAt(PF - 1) === yF;) PF -= 1, kF = !kF
                    } while (kF);
                    DF = ["string", KF.slice(hF, gF + 1), hF, gF], hF = gF;
                    break;
                  case vF:
                    QF.lastIndex = hF + 1, QF.test(KF), gF = 0 === QF.lastIndex ? KF.length - 1 : QF.lastIndex - 2, DF = ["at-word", KF.slice(hF, gF + 1), hF, gF], hF = gF;
                    break;
                  case yF:
                    for (gF = hF, XF = !0; KF.charCodeAt(gF + 1) === yF;) gF += 1, XF = !XF;
                    if (qF = KF.charCodeAt(gF + 1), XF && qF !== EF && qF !== UF && qF !== VF && qF !== pF && qF !== uF && qF !== ZF && (gF += 1, aF.test(KF.charAt(gF)))) {
                      for (; aF.test(KF.charAt(gF + 1));) gF += 1;
                      KF.charCodeAt(gF + 1) === UF && (gF += 1)
                    }
                    DF = ["word", KF.slice(hF, gF + 1), hF, gF], hF = gF;
                    break;
                  default:
                    qF === EF && KF.charCodeAt(hF + 1) === eF ? (gF = KF.indexOf("*/", hF + 2) + 1, 0 === gF && (cF || WF ? gF = KF.length : oF("comment")), DF = ["comment", KF.slice(hF, gF + 1), hF, gF], hF = gF) : (MF.lastIndex = hF + 1, MF.test(KF), gF = 0 === MF.lastIndex ? KF.length - 1 : MF.lastIndex - 2, DF = ["word", KF.slice(hF, gF + 1), hF, gF], zF.push(DF), hF = gF)
                }
                return hF++, DF
              },
              position: function() {
                return hF
              }
            }
          }, iL
        }(),
        yF = Iy(),
        EF = hy(),
        VF = zy(),
        UF = oy();
      const ZF = {
        empty: !0,
        space: !0
      };
      return uy = class {
        constructor(FF) {
          this.input = FF, this.root = new VF, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: FF,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(FF) {
          let LF, yF, VF, UF = new EF;
          UF.name = FF[1].slice(1), "" === UF.name && this.unnamedAtrule(UF, FF), this.init(UF, FF[2]);
          let ZF = !1,
            pF = !1,
            uF = [],
            HF = [];
          for (; !this.tokenizer.endOfFile();) {
            if (LF = (FF = this.tokenizer.nextToken())[0], "(" === LF || "[" === LF ? HF.push("(" === LF ? ")" : "]") : "{" === LF && HF.length > 0 ? HF.push("}") : LF === HF[HF.length - 1] && HF.pop(), 0 === HF.length) {
              if (";" === LF) {
                UF.source.end = this.YM(FF[2]), UF.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === LF) {
                pF = !0;
                break
              }
              if ("}" === LF) {
                if (uF.length > 0) {
                  for (VF = uF.length - 1, yF = uF[VF]; yF && "space" === yF[0];) yF = uF[--VF];
                  yF && (UF.source.end = this.YM(yF[3] || yF[2]), UF.source.end.offset++)
                }
                this.end(FF);
                break
              }
              uF.push(FF)
            } else uF.push(FF);
            if (this.tokenizer.endOfFile()) {
              ZF = !0;
              break
            }
          }
          UF.raws.between = this.spacesAndCommentsFromEnd(uF), uF.length ? (UF.raws.afterName = this.spacesAndCommentsFromStart(uF), this.raw(UF, "params", uF), ZF && (FF = uF[uF.length - 1], UF.source.end = this.YM(FF[3] || FF[2]), UF.source.end.offset++, this.spaces = UF.raws.between, UF.raws.between = "")) : (UF.raws.afterName = "", UF.params = ""), pF && (UF.nodes = [], this.current = UF)
        }
        checkMissedSemicolon(FF) {
          let LF = this.colon(FF);
          if (!1 === LF) return;
          let yF, EF = 0;
          for (let VF = LF - 1; VF >= 0 && (yF = FF[VF], "space" === yF[0] || (EF += 1, 2 !== EF)); VF--);
          throw this.input.error("Missed semicolon", "word" === yF[0] ? yF[3] + 1 : yF[2])
        }
        colon(FF) {
          let LF, yF, EF, VF = 0;
          for (let [UF, ZF] of FF.entries()) {
            if (LF = ZF, yF = LF[0], "(" === yF && (VF += 1), ")" === yF && (VF -= 1), 0 === VF && ":" === yF) {
              if (EF) {
                if ("word" === EF[0] && "progid" === EF[1]) continue;
                return UF
              }
              this.doubleColon(LF)
            }
            EF = LF
          }
          return !1
        }
        comment(FF) {
          let LF = new yF;
          this.init(LF, FF[2]), LF.source.end = this.YM(FF[3] || FF[2]), LF.source.end.offset++;
          let EF = FF[1].slice(2, -2);
          if (/^\s*$/.test(EF)) LF.text = "", LF.raws.left = EF, LF.raws.right = "";
          else {
            let FF = EF.match(/^(\s*)([^]*\S)(\s*)$/);
            LF.text = FF[2], LF.raws.left = FF[1], LF.raws.right = FF[3]
          }
        }
        createTokenizer() {
          this.tokenizer = LF(this.input)
        }
        decl(LF, yF) {
          let EF = new FF;
          this.init(EF, LF[0][2]);
          let VF, UF = LF[LF.length - 1];
          for (";" === UF[0] && (this.semicolon = !0, LF.pop()), EF.source.end = this.YM(UF[3] || UF[2] || function(FF) {
              for (let LF = FF.length - 1; LF >= 0; LF--) {
                let yF = FF[LF],
                  EF = yF[3] || yF[2];
                if (EF) return EF
              }
            }(LF)), EF.source.end.offset++;
            "word" !== LF[0][0];) 1 === LF.length && this.unknownWord(LF), EF.raws.before += LF.shift()[1];
          for (EF.source.start = this.YM(LF[0][2]), EF.prop = ""; LF.length;) {
            let FF = LF[0][0];
            if (":" === FF || "space" === FF || "comment" === FF) break;
            EF.prop += LF.shift()[1]
          }
          for (EF.raws.between = ""; LF.length;) {
            if (VF = LF.shift(), ":" === VF[0]) {
              EF.raws.between += VF[1];
              break
            }
            "word" === VF[0] && /\w/.test(VF[1]) && this.unknownWord([VF]), EF.raws.between += VF[1]
          }
          "_" !== EF.prop[0] && "*" !== EF.prop[0] || (EF.raws.before += EF.prop[0], EF.prop = EF.prop.slice(1));
          let ZF, pF = [];
          for (; LF.length && (ZF = LF[0][0], "space" === ZF || "comment" === ZF);) pF.push(LF.shift());
          this.precheckMissedSemicolon(LF);
          for (let FF = LF.length - 1; FF >= 0; FF--) {
            if (VF = LF[FF], "!important" === VF[1].toLowerCase()) {
              EF.important = !0;
              let yF = this.stringFrom(LF, FF);
              yF = this.spacesFromEnd(LF) + yF, " !important" !== yF && (EF.raws.important = yF);
              break
            }
            if ("important" === VF[1].toLowerCase()) {
              let yF = LF.slice(0),
                VF = "";
              for (let LF = FF; LF > 0; LF--) {
                let FF = yF[LF][0];
                if (0 === VF.trim().indexOf("!") && "space" !== FF) break;
                VF = yF.pop()[1] + VF
              }
              0 === VF.trim().indexOf("!") && (EF.important = !0, EF.raws.important = VF, LF = yF)
            }
            if ("space" !== VF[0] && "comment" !== VF[0]) break
          }
          LF.some((FF => "space" !== FF[0] && "comment" !== FF[0])) && (EF.raws.between += pF.map((FF => FF[1])).join(""), pF = []), this.raw(EF, "value", pF.concat(LF), yF), EF.value.includes(":") && !yF && this.checkMissedSemicolon(LF)
        }
        doubleColon(FF) {
          throw this.input.error("Double colon", {
            offset: FF[2]
          }, {
            offset: FF[2] + FF[1].length
          })
        }
        emptyRule(FF) {
          let LF = new UF;
          this.init(LF, FF[2]), LF.selector = "", LF.raws.between = "", this.current = LF
        }
        end(FF) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.YM(FF[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(FF)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.YM(this.tokenizer.position())
        }
        freeSemicolon(FF) {
          if (this.spaces += FF[1], this.current.nodes) {
            let FF = this.current.nodes[this.current.nodes.length - 1];
            FF && "rule" === FF.type && !FF.raws.ownSemicolon && (FF.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        YM(FF) {
          let LF = this.input.fromOffset(FF);
          return {
            column: LF.col,
            line: LF.line,
            offset: FF
          }
        }
        init(FF, LF) {
          this.current.push(FF), FF.source = {
            input: this.input,
            start: this.YM(LF)
          }, FF.raws.before = this.spaces, this.spaces = "", "comment" !== FF.type && (this.semicolon = !1)
        }
        other(FF) {
          let LF = !1,
            yF = null,
            EF = !1,
            VF = null,
            UF = [],
            ZF = FF[1].startsWith("--"),
            pF = [],
            uF = FF;
          for (; uF;) {
            if (yF = uF[0], pF.push(uF), "(" === yF || "[" === yF) VF || (VF = uF), UF.push("(" === yF ? ")" : "]");
            else if (ZF && EF && "{" === yF) VF || (VF = uF), UF.push("}");
            else if (0 === UF.length) {
              if (";" === yF) {
                if (EF) return void this.decl(pF, ZF);
                break
              }
              if ("{" === yF) return void this.rule(pF);
              if ("}" === yF) {
                this.tokenizer.back(pF.pop()), LF = !0;
                break
              }
              ":" === yF && (EF = !0)
            } else yF === UF[UF.length - 1] && (UF.pop(), 0 === UF.length && (VF = null));
            uF = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (LF = !0), UF.length > 0 && this.unclosedBracket(VF), LF && EF) {
            if (!ZF)
              for (; pF.length && (uF = pF[pF.length - 1][0], "space" === uF || "comment" === uF);) this.tokenizer.back(pF.pop());
            this.decl(pF, ZF)
          } else this.unknownWord(pF)
        }
        parse() {
          let FF;
          for (; !this.tokenizer.endOfFile();) switch (FF = this.tokenizer.nextToken(), FF[0]) {
            case "space":
              this.spaces += FF[1];
              break;
            case ";":
              this.freeSemicolon(FF);
              break;
            case "}":
              this.end(FF);
              break;
            case "comment":
              this.comment(FF);
              break;
            case "at-word":
              this.atrule(FF);
              break;
            case "{":
              this.emptyRule(FF);
              break;
            default:
              this.other(FF)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(FF, LF, yF, EF) {
          let VF, UF, pF, uF, HF = yF.length,
            NF = "",
            rF = !0;
          for (let AF = 0; AF < HF; AF += 1) VF = yF[AF], UF = VF[0], "space" !== UF || AF !== HF - 1 || EF ? "comment" === UF ? (uF = yF[AF - 1] ? yF[AF - 1][0] : "empty", pF = yF[AF + 1] ? yF[AF + 1][0] : "empty", ZF[uF] || ZF[pF] || "," === NF.slice(-1) ? rF = !1 : NF += VF[1]) : NF += VF[1] : rF = !1;
          if (!rF) {
            let EF = yF.reduce(((FF, LF) => FF + LF[1]), "");
            FF.raws[LF] = {
              raw: EF,
              value: NF
            }
          }
          FF[LF] = NF
        }
        rule(FF) {
          FF.pop();
          let LF = new UF;
          this.init(LF, FF[0][2]), LF.raws.between = this.spacesAndCommentsFromEnd(FF), this.raw(LF, "selector", FF), this.current = LF
        }
        spacesAndCommentsFromEnd(FF) {
          let LF, yF = "";
          for (; FF.length && (LF = FF[FF.length - 1][0], "space" === LF || "comment" === LF);) yF = FF.pop()[1] + yF;
          return yF
        }
        spacesAndCommentsFromStart(FF) {
          let LF, yF = "";
          for (; FF.length && (LF = FF[0][0], "space" === LF || "comment" === LF);) yF += FF.shift()[1];
          return yF
        }
        spacesFromEnd(FF) {
          let LF, yF = "";
          for (; FF.length && (LF = FF[FF.length - 1][0], "space" === LF);) yF = FF.pop()[1] + yF;
          return yF
        }
        stringFrom(FF, LF) {
          let yF = "";
          for (let EF = LF; EF < FF.length; EF++) yF += FF[EF][1];
          return FF.splice(LF, FF.length - LF), yF
        }
        unclosedBlock() {
          let FF = this.current.source.start;
          throw this.input.error("Unclosed block", FF.line, FF.column)
        }
        unclosedBracket(FF) {
          throw this.input.error("Unclosed bracket", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unexpectedClose(FF) {
          throw this.input.error("Unexpected }", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unknownWord(FF) {
          throw this.input.error("Unknown word", {
            offset: FF[0][2]
          }, {
            offset: FF[0][2] + FF[0][1].length
          })
        }
        unnamedAtrule(FF, LF) {
          throw this.input.error("At-rule without name", {
            offset: LF[2]
          }, {
            offset: LF[2] + LF[1].length
          })
        }
      }
    }

    function Sy() {
      if (ry) return Ny;
      ry = 1;
      let FF = Dy(),
        LF = sy(),
        yF = Py();

      function EF(FF, EF) {
        let VF = new yF(FF, EF),
          UF = new LF(VF);
        try {
          UF.parse()
        } catch (ZF) {
          throw ZF
        }
        return UF.root
      }
      return Ny = EF, EF.default = EF, FF.registerParse(EF), Ny
    }

    function ly() {
      if (Cy) return Ay;
      Cy = 1;
      let {
        isClean: FF,
        my: LF
      } = Ry(), yF = ny(), EF = gy(), VF = Dy(), UF = Wy(), ZF = (Ky(), my()), pF = Sy(), uF = zy();
      const HF = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        NF = {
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
        rF = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function AF(FF) {
        return "object" === typeof FF && "function" === typeof FF.then
      }

      function CF(FF) {
        let LF = !1,
          yF = HF[FF.type];
        return "decl" === FF.type ? LF = FF.prop.toLowerCase() : "atrule" === FF.type && (LF = FF.name.toLowerCase()), LF && FF.append ? [yF, yF + "-" + LF, 0, yF + "Exit", yF + "Exit-" + LF] : LF ? [yF, yF + "-" + LF, yF + "Exit", yF + "Exit-" + LF] : FF.append ? [yF, 0, yF + "Exit"] : [yF, yF + "Exit"]
      }

      function JF(FF) {
        let LF;
        return LF = "document" === FF.type ? ["Document", 0, "DocumentExit"] : "root" === FF.type ? ["Root", 0, "RootExit"] : CF(FF), {
          eventIndex: 0,
          events: LF,
          iterator: 0,
          node: FF,
          visitorIndex: 0,
          visitors: []
        }
      }

      function GF(LF) {
        return LF[FF] = !1, LF.nodes && LF.nodes.forEach((FF => GF(FF))), LF
      }
      let eF = {};
      class bF {
        constructor(FF, yF, EF) {
          let UF;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof yF || null === yF || "root" !== yF.type && "document" !== yF.type)
            if (yF instanceof bF || yF instanceof ZF) UF = GF(yF.root), yF.map && ("undefined" === typeof EF.map && (EF.map = {}), EF.map.inline || (EF.map.inline = !1), EF.map.prev = yF.map);
            else {
              let FF = pF;
              EF.syntax && (FF = EF.syntax.parse), EF.parser && (FF = EF.parser), FF.parse && (FF = FF.parse);
              try {
                UF = FF(yF, EF)
              } catch (uF) {
                this.processed = !0, this.error = uF
              }
              UF && !UF[LF] && VF.rebuild(UF)
            }
          else UF = GF(yF);
          this.result = new ZF(FF, UF, EF), this.helpers = {
            ...eF,
            postcss: eF,
            result: this.result
          }, this.plugins = this.processor.plugins.map((FF => "object" === typeof FF && FF.prepare ? {
            ...FF,
            ...FF.prepare(this.result)
          } : FF))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (FF) {
          return this.async().catch(FF)
        } finally(FF) {
          return this.async().then(FF, FF)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(FF, LF) {
          let yF = this.result.lastPlugin;
          try {
            LF && LF.addToError(FF), this.error = FF, "CssSyntaxError" !== FF.name || FF.plugin ? yF.postcssVersion : (FF.plugin = yF.postcssPlugin, FF.setMessage())
          } catch (EF) {
            console && console.error && console.error(EF)
          }
          return FF
        }
        prepareVisitors() {
          this.listeners = {};
          let FF = (FF, LF, yF) => {
            this.listeners[LF] || (this.listeners[LF] = []), this.listeners[LF].push([FF, yF])
          };
          for (let LF of this.plugins)
            if ("object" === typeof LF)
              for (let yF in LF) {
                if (!NF[yF] && /^[A-Z]/.test(yF)) throw new Error(`Unknown event ${yF} in ${LF.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!rF[yF])
                  if ("object" === typeof LF[yF])
                    for (let EF in LF[yF]) FF(LF, "*" === EF ? yF : yF + "-" + EF.toLowerCase(), LF[yF][EF]);
                  else "function" === typeof LF[yF] && FF(LF, yF, LF[yF])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let FF = 0; FF < this.plugins.length; FF++) {
            let yF = this.plugins[FF],
              EF = this.runOnRoot(yF);
            if (AF(EF)) try {
              await EF
            } catch (LF) {
              throw this.handleError(LF)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LF = this.result.root;
            for (; !LF[FF];) {
              LF[FF] = !0;
              let EF = [JF(LF)];
              for (; EF.length > 0;) {
                let FF = this.visitTick(EF);
                if (AF(FF)) try {
                  await FF
                } catch (yF) {
                  let FF = EF[EF.length - 1].node;
                  throw this.handleError(yF, FF)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [FF, EF] of this.listeners.OnceExit) {
                this.result.lastPlugin = FF;
                try {
                  if ("document" === LF.type) {
                    let FF = LF.nodes.map((FF => EF(FF, this.helpers)));
                    await Promise.all(FF)
                  } else await EF(LF, this.helpers)
                } catch (yF) {
                  throw this.handleError(yF)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(FF) {
          this.result.lastPlugin = FF;
          try {
            if ("object" === typeof FF && FF.Once) {
              if ("document" === this.result.root.type) {
                let LF = this.result.root.nodes.map((LF => FF.Once(LF, this.helpers)));
                return AF(LF[0]) ? Promise.all(LF) : LF
              }
              return FF.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof FF) return FF(this.result.root, this.result)
          } catch (LF) {
            throw this.handleError(LF)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let FF = this.result.opts,
            LF = EF;
          FF.syntax && (LF = FF.syntax.stringify), FF.stringifier && (LF = FF.stringifier), LF.stringify && (LF = LF.stringify);
          let VF = new yF(LF, this.result.root, this.result.opts).generate();
          return this.result.css = VF[0], this.result.map = VF[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let FF of this.plugins) {
            if (AF(this.runOnRoot(FF))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LF = this.result.root;
            for (; !LF[FF];) LF[FF] = !0, this.walkSync(LF);
            if (this.listeners.OnceExit)
              if ("document" === LF.type)
                for (let FF of LF.nodes) this.visitSync(this.listeners.OnceExit, FF);
              else this.visitSync(this.listeners.OnceExit, LF)
          }
          return this.result
        }
        then(FF, LF) {
          return this.async().then(FF, LF)
        }
        toString() {
          return this.css
        }
        visitSync(FF, LF) {
          for (let [EF, VF] of FF) {
            let FF;
            this.result.lastPlugin = EF;
            try {
              FF = VF(LF, this.helpers)
            } catch (yF) {
              throw this.handleError(yF, LF.proxyOf)
            }
            if ("root" !== LF.type && "document" !== LF.type && !LF.parent) return !0;
            if (AF(FF)) throw this.getAsyncError()
          }
        }
        visitTick(LF) {
          let yF = LF[LF.length - 1],
            {
              node: EF,
              visitors: VF
            } = yF;
          if ("root" !== EF.type && "document" !== EF.type && !EF.parent) return void LF.pop();
          if (VF.length > 0 && yF.visitorIndex < VF.length) {
            let [FF, LF] = VF[yF.visitorIndex];
            yF.visitorIndex += 1, yF.visitorIndex === VF.length && (yF.visitors = [], yF.visitorIndex = 0), this.result.lastPlugin = FF;
            try {
              return LF(EF.toProxy(), this.helpers)
            } catch (ZF) {
              throw this.handleError(ZF, EF)
            }
          }
          if (0 !== yF.iterator) {
            let VF, UF = yF.iterator;
            for (; VF = EF.nodes[EF.indexes[UF]];)
              if (EF.indexes[UF] += 1, !VF[FF]) return VF[FF] = !0, void LF.push(JF(VF));
            yF.iterator = 0, delete EF.indexes[UF]
          }
          let UF = yF.events;
          for (; yF.eventIndex < UF.length;) {
            let LF = UF[yF.eventIndex];
            if (yF.eventIndex += 1, 0 === LF) return void(EF.nodes && EF.nodes.length && (EF[FF] = !0, yF.iterator = EF.getIterator()));
            if (this.listeners[LF]) return void(yF.visitors = this.listeners[LF])
          }
          LF.pop()
        }
        walkSync(LF) {
          LF[FF] = !0;
          let yF = CF(LF);
          for (let EF of yF)
            if (0 === EF) LF.nodes && LF.each((LF => {
              LF[FF] || this.walkSync(LF)
            }));
            else {
              let FF = this.listeners[EF];
              if (FF && this.visitSync(FF, LF.toProxy())) return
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
      return bF.registerPostcss = FF => {
        eF = FF
      }, Ay = bF, bF.default = bF, uF.registerLazyResult(bF), UF.registerLazyResult(bF), Ay
    }

    function Oy() {
      if (by) return ey;
      by = 1;
      let FF = function() {
          if (Gy) return Jy;
          Gy = 1;
          let FF = ny(),
            LF = gy(),
            yF = (Ky(), Sy());
          const EF = my();
          class VF {
            constructor(yF, VF, UF) {
              let ZF;
              VF = VF.toString(), this.stringified = !1, this._processor = yF, this._css = VF, this._opts = UF, this._map = void 0;
              let pF = LF;
              this.result = new EF(this._processor, ZF, this._opts), this.result.css = VF;
              let uF = this;
              Object.defineProperty(this.result, "root", {
                get: () => uF.root
              });
              let HF = new FF(pF, ZF, this._opts, VF);
              if (HF.isMap()) {
                let [FF, LF] = HF.generate();
                FF && (this.result.css = FF), LF && (this.result.map = LF)
              } else HF.clearAnnotation(), this.result.css = HF.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (FF) {
              return this.async().catch(FF)
            } finally(FF) {
              return this.async().then(FF, FF)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(FF, LF) {
              return this.async().then(FF, LF)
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
              let FF, LF = yF;
              try {
                FF = LF(this._css, this._opts)
              } catch (EF) {
                this.error = EF
              }
              if (this.error) throw this.error;
              return this._root = FF, FF
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Jy = VF, VF.default = VF, Jy
        }(),
        LF = ly(),
        yF = Wy(),
        EF = zy();
      class VF {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(FF)
        }
        normalize(FF) {
          let LF = [];
          for (let yF of FF)
            if (!0 === yF.postcss ? yF = yF() : yF.postcss && (yF = yF.postcss), "object" === typeof yF && Array.isArray(yF.plugins)) LF = LF.concat(yF.plugins);
            else if ("object" === typeof yF && yF.postcssPlugin) LF.push(yF);
          else if ("function" === typeof yF) LF.push(yF);
          else {
            if ("object" !== typeof yF || !yF.parse && !yF.stringify) throw new Error(yF + " is not a PostCSS plugin")
          }
          return LF
        }
        process(yF) {
          let EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || EF.parser || EF.stringifier || EF.syntax ? new LF(this, yF, EF) : new FF(this, yF, EF)
        }
        use(FF) {
          return this.plugins = this.plugins.concat(this.normalize([FF])), this
        }
      }
      return ey = VF, VF.default = VF, EF.registerProcessor(VF), yF.registerProcessor(VF), ey
    }
    const jy = AL(function() {
      if (wy) return My;
      wy = 1;
      let FF = ML(),
        LF = ty(),
        yF = ly(),
        EF = Dy(),
        VF = Oy(),
        UF = gy(),
        ZF = function() {
          if (Qy) return vy;
          Qy = 1;
          let FF = ty(),
            LF = ky(),
            yF = Iy(),
            EF = hy(),
            VF = Py(),
            UF = zy(),
            ZF = oy();

          function pF(uF, HF) {
            if (Array.isArray(uF)) return uF.map((FF => pF(FF)));
            let {
              inputs: NF,
              ...rF
            } = uF;
            if (NF) {
              HF = [];
              for (let FF of NF) {
                let yF = {
                  ...FF,
                  __proto__: VF.prototype
                };
                yF.map && (yF.map = {
                  ...yF.map,
                  __proto__: LF.prototype
                }), HF.push(yF)
              }
            }
            if (rF.nodes && (rF.nodes = uF.nodes.map((FF => pF(FF, HF)))), rF.source) {
              let {
                inputId: FF,
                ...LF
              } = rF.source;
              rF.source = LF, null != FF && (rF.source.input = HF[FF])
            }
            if ("root" === rF.type) return new UF(rF);
            if ("decl" === rF.type) return new FF(rF);
            if ("rule" === rF.type) return new ZF(rF);
            if ("comment" === rF.type) return new yF(rF);
            if ("atrule" === rF.type) return new EF(rF);
            throw new Error("Unknown node type: " + uF.type)
          }
          return vy = pF, pF.default = pF, vy
        }(),
        pF = Wy(),
        uF = cy(),
        HF = Iy(),
        NF = hy(),
        rF = my(),
        AF = Py(),
        CF = Sy(),
        JF = By(),
        GF = oy(),
        eF = zy(),
        bF = fy();

      function vF() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return 1 === LF.length && Array.isArray(LF[0]) && (LF = LF[0]), new VF(LF)
      }
      return vF.plugin = function(FF, LF) {
        let yF, EF = !1;

        function UF() {
          console && console.warn && !EF && (EF = !0, console.warn(FF + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(FF + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let yF = LF(...arguments);
          return yF.postcssPlugin = FF, yF.postcssVersion = (new VF).version, yF
        }
        return Object.defineProperty(UF, "postcss", {
          get: () => (yF || (yF = UF()), yF)
        }), UF.process = function(FF, LF, yF) {
          return vF([UF(yF)]).process(FF, LF)
        }, UF
      }, vF.stringify = UF, vF.parse = CF, vF.fromJSON = ZF, vF.list = JF, vF.comment = FF => new HF(FF), vF.atRule = FF => new NF(FF), vF.decl = FF => new LF(FF), vF.rule = FF => new GF(FF), vF.root = FF => new eF(FF), vF.document = FF => new pF(FF), vF.CssSyntaxError = FF, vF.Declaration = LF, vF.UEF = EF, vF.Processor = VF, vF.Document = pF, vF.Comment = HF, vF.Warning = uF, vF.AtRule = NF, vF.Result = rF, vF.Input = AF, vF.Rule = GF, vF.Root = eF, vF.Node = bF, yF.registerPostcss(vF), My = vF, vF.default = vF, My
    }());
    jy.stringify, jy.fromJSON, jy.plugin, jy.parse, jy.list, jy.document, jy.comment, jy.atRule, jy.rule, jy.decl, jy.root, jy.CssSyntaxError, jy.Declaration, jy.UEF, jy.Processor, jy.Document, jy.Comment, jy.Warning, jy.AtRule, jy.Result, jy.Input, jy.Rule, jy.Root, jy.Node;
    const Yy = {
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

    function xy(FF, LF) {
      const yF = null == LF ? void 0 : LF.stylesWithHoverClass.get(FF);
      if (yF) return yF;
      let EF = FF;
      try {
        EF = jy([NL, rL]).process(FF).css
      } catch (VF) {
        console.warn("Failed to adapt css for replay", VF)
      }
      return null == LF || LF.stylesWithHoverClass.set(FF, EF), EF
    }

    function Ty() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const iy = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      dy = new WeakSet;

    function FE(FF) {
      if (FF.UNSAFE_allowUnprotectedRebuild) return;
      const LF = FF.doc.defaultView;
      if (LF && (!dy.has(FF.doc) || ! function(FF) {
          if (!FF || "IFRAME" !== FF.tagName) return !1;
          if (!("sandbox" in FF)) return !1;
          const LF = Array.from(FF.sandbox);
          return 1 === LF.length && "allow-same-origin" === LF[0]
        }(LF.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function LE(FF, LF, yF, EF) {
      const {
        doc: VF,
        hackCss: UF,
        cache: ZF
      } = EF;
      FF.childNodes.length ? function(FF, LF, yF, EF) {
        const VF = [];
        for (const NF of FF.childNodes) NF.type === uF.Text && VF.push(NF);
        const UF = LF.split("/* rr_split */");
        for (; UF.length > 1 && UF.length > VF.length;) UF.splice(-2, 2, UF.slice(-2).join(""));
        let ZF = "";
        yF && (ZF = xy(UF.join(""), EF));
        let pF = 0,
          HF = -1;
        for (let uF = 0; uF < VF.length && uF !== UF.length; uF++) {
          const FF = VF[uF];
          let LF = UF[uF];
          const EF = uF < UF.length - 1 ? UF[uF + 1] : null;
          if (yF && EF) {
            let FF = pF,
              yF = EF.length;
            yF = Math.min(yF, 30);
            let VF = !1;
            for (; yF > 2; yF--) {
              const LF = EF.substring(0, yF),
                UF = ZF.substring(pF).indexOf(LF);
              if (VF = -1 !== UF, VF) {
                FF += UF;
                break
              }
            }
            VF || (FF += LF.length), LF = ZF.substring(pF, FF), pF = FF
          } else yF && (LF = ZF.substring(pF)); - 1 !== HF && (LF = LF.substring(HF)), EF && (-1 !== HF || LF.endsWith("0p") && EF.startsWith("x")) && (HF = EF.indexOf("}"), -1 !== HF && (HF += 1, LF += EF.substring(0, HF))), FF.textContent = LF
        }
      }(FF, yF, UF, ZF) : (UF && (yF = xy(yF, ZF)), LF.appendChild(VF.createTextNode(yF)))
    }

    function yE(FF, LF) {
      var yF;
      const {
        doc: EF,
        hackCss: VF,
        cache: UF
      } = LF;
      switch (FF.type) {
        case uF.Document:
          return EF.implementation.createDocument(null, "", null);
        case uF.DocumentType:
          return EF.implementation.createDocumentType(FF.name || "html", FF.publicId, FF.systemId);
        case uF.Element: {
          const VF = function(FF) {
            let LF = Yy[FF.tagName] ? Yy[FF.tagName] : FF.tagName;
            return "link" === LF && FF.attributes._cssText && (LF = "style"), LF
          }(FF);
          let UF;
          FF.isSVG ? UF = EF.createElementNS("http://www.w3.org/2000/svg", VF) : (FF.isCustom && (null == (yF = EF.defaultView) ? void 0 : yF.customElements) && !EF.defaultView.customElements.get(FF.tagName) && EF.defaultView.customElements.define(FF.tagName, class extends EF.defaultView.HTMLElement {}), UF = EF.createElement(VF));
          const pF = {};
          for (const yF in FF.attributes) {
            if (!Object.prototype.hasOwnProperty.call(FF.attributes, yF)) continue;
            let uF = FF.attributes[yF];
            if (("option" !== VF || "selected" !== yF || !1 !== uF) && null !== uF)
              if (!0 === uF && (uF = ""), yF.startsWith("rr_")) pF[yF] = uF;
              else {
                if ("string" !== typeof uF);
                else {
                  if ("style" === VF && "_cssText" === yF) {
                    LE(FF, UF, uF, LF);
                    continue
                  }
                  if ("textarea" === VF && "value" === yF) {
                    UF.appendChild(EF.createTextNode(uF)), FF.childNodes = [];
                    continue
                  }
                }
                try {
                  if (FF.isSVG && "xlink:href" === yF) UF.setAttributeNS("http://www.w3.org/1999/xlink", yF, uF.toString());
                  else if ("onload" === yF || "onclick" === yF || "onmouse" === yF.substring(0, 7)) UF.setAttribute("_" + yF, uF.toString());
                  else {
                    if ("meta" === VF && "Content-Security-Policy" === FF.attributes["http-equiv"] && "content" === yF) {
                      UF.setAttribute("csp-content", uF.toString());
                      continue
                    }
                    "link" === VF && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === VF && "prefetch" === FF.attributes.rel && "string" === typeof FF.attributes.href && "js" === nF(FF.attributes.href) || ("img" === VF && FF.attributes.srcset && FF.attributes.rr_dataURL ? UF.setAttribute("rrweb-original-srcset", FF.attributes.srcset) : UF.setAttribute(yF, uF.toString()))
                  }
                } catch (ZF) {}
              }
          }
          for (const LF in pF) {
            const yF = pF[LF];
            if ("canvas" === VF && "rr_dataURL" === LF) {
              const FF = EF.createElement("img");
              FF.onload = () => {
                const LF = UF.getContext("2d");
                LF && LF.drawImage(FF, 0, 0, FF.width, FF.height)
              }, FF.src = yF.toString(), UF.RRNodeType && (UF.rr_dataURL = yF.toString())
            } else if ("img" === VF && "rr_dataURL" === LF) {
              const LF = UF;
              LF.currentSrc.startsWith("data:") || (LF.setAttribute("rrweb-original-src", FF.attributes.src), LF.src = yF.toString())
            }
            if ("rr_width" === LF) UF.style.setProperty("width", yF.toString());
            else if ("rr_height" === LF) UF.style.setProperty("height", yF.toString());
            else if ("rr_mediaCurrentTime" === LF && "number" === typeof yF) UF.currentTime = yF;
            else if ("rr_mediaState" === LF) switch (yF) {
              case "played":
                UF.play().catch((FF => console.warn("media playback error", FF)));
                break;
              case "paused":
                UF.pause()
            } else "rr_mediaPlaybackRate" === LF && "number" === typeof yF ? UF.playbackRate = yF : "rr_mediaMuted" === LF && "boolean" === typeof yF ? UF.muted = yF : "rr_mediaLoop" === LF && "boolean" === typeof yF ? UF.loop = yF : "rr_mediaVolume" === LF && "number" === typeof yF ? UF.volume = yF : "rr_open_mode" === LF && UF.setAttribute("rr_open_mode", yF)
          }
          if (FF.isShadowHost)
            if (UF.shadowRoot)
              for (; UF.shadowRoot.firstChild;) UF.shadowRoot.removeChild(UF.shadowRoot.firstChild);
            else UF.attachShadow({
              mode: "open"
            });
          return "input" !== VF && "textarea" !== VF || UF.setAttribute("autocomplete", "off"), UF
        }
        case uF.Text:
          return FF.isStyle && VF ? EF.createTextNode(xy(FF.textContent, UF)) : EF.createTextNode(FF.textContent);
        case uF.CDATA:
          return EF.createCDATASection(FF.textContent);
        case uF.Comment:
          return EF.createComment(FF.textContent);
        default:
          return null
      }
    }

    function EE(FF, LF) {
      const {
        doc: yF,
        mirror: EF,
        skipChild: VF = !1,
        hackCss: UF = !0,
        afterAppend: ZF,
        cache: pF
      } = LF;
      if (EF.has(FF.id)) {
        const LF = EF.Cz(FF.id),
          yF = EF.getMeta(LF);
        if (NF = FF, (HF = yF) && NF && HF.type === NF.type && (HF.type === uF.Document ? HF.compatMode === NF.compatMode : HF.type === uF.DocumentType ? HF.name === NF.name && HF.publicId === NF.publicId && HF.systemId === NF.systemId : HF.type === uF.Comment || HF.type === uF.Text || HF.type === uF.CDATA ? HF.textContent === NF.textContent : HF.type === uF.Element && HF.tagName === NF.tagName && JSON.stringify(HF.attributes) === JSON.stringify(NF.attributes) && HF.isSVG === NF.isSVG && HF.needBlock === NF.needBlock)) return EF.Cz(FF.id)
      }
      var HF, NF;
      let rF = yE(FF, {
        doc: yF,
        hackCss: UF,
        cache: pF
      });
      if (!rF) return null;
      if (FF.rootId && EF.Cz(FF.rootId) !== yF && EF.replace(FF.rootId, yF), FF.type === uF.Document && (yF.close(), yF.open(), "BackCompat" === FF.compatMode && FF.childNodes && FF.childNodes[0].type !== uF.DocumentType && (FF.childNodes[0].type === uF.Element && "xmlns" in FF.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === FF.childNodes[0].attributes.xmlns ? yF.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : yF.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), rF = yF), EF.add(rF, FF), (FF.type === uF.Document || FF.type === uF.Element) && !VF)
        for (const AF of FF.childNodes) {
          const LF = EE(AF, {
            doc: yF,
            mirror: EF,
            skipChild: !1,
            hackCss: UF,
            afterAppend: ZF,
            cache: pF
          });
          if (LF) {
            if (AF.isShadow && MF(rF) && rF.shadowRoot) rF.shadowRoot.appendChild(LF);
            else if (FF.type === uF.Document && AF.type == uF.Element) {
              const FF = LF;
              let yF = null;
              FF.childNodes.forEach((FF => {
                "BODY" === FF.nodeName && (yF = FF)
              })), yF ? (FF.removeChild(yF), rF.appendChild(LF), FF.appendChild(yF)) : rF.appendChild(LF)
            } else rF.appendChild(LF);
            ZF && ZF(LF, AF.id)
          } else console.warn("Failed to rebuild", AF)
        }
      return rF
    }

    function VE(FF, LF) {
      FE(LF);
      const {
        doc: yF,
        onVisit: EF,
        hackCss: VF = !0,
        afterAppend: UF,
        cache: ZF,
        mirror: pF = new gF
      } = LF, HF = EE(FF, {
        doc: yF,
        mirror: pF,
        skipChild: !1,
        hackCss: VF,
        afterAppend: UF,
        cache: ZF
      });
      return function(FF, LF) {
        for (const EF of FF.getIds()) FF.has(EF) && (yF = FF.Cz(EF), LF(yF));
        var yF
      }(pF, (FF => {
        EF && EF(FF),
          function(FF, LF) {
            const yF = LF.getMeta(FF);
            if ((null == yF ? void 0 : yF.type) !== uF.Element) return;
            const EF = FF;
            for (const VF in yF.attributes) {
              if (!Object.prototype.hasOwnProperty.call(yF.attributes, VF) || !VF.startsWith("rr_")) continue;
              const FF = yF.attributes[VF];
              "rr_scrollLeft" === VF && (EF.scrollLeft = FF), "rr_scrollTop" === VF && (EF.scrollTop = FF)
            }
          }(FF, pF)
      })), HF
    }
    var UE = Object.defineProperty,
      ZE = (FF, LF, yF) => ((FF, LF, yF) => LF in FF ? UE(FF, LF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: yF
      }) : FF[LF] = yF)(FF, "symbol" !== typeof LF ? LF + "" : LF, yF),
      pE = Object.defineProperty,
      uE = (FF, LF, yF) => ((FF, LF, yF) => LF in FF ? pE(FF, LF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: yF
      }) : FF[LF] = yF)(FF, "symbol" !== typeof LF ? LF + "" : LF, yF);
    Date.now().toString();
    let HE = class {
      constructor() {
        uE(this, "idNodeMap", new Map), uE(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var LF;
        if (!FF) return -1;
        return (null == (LF = this.getMeta(FF)) ? void 0 : LF.id) ?? -1
      }
      Cz(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const LF = this.getId(FF);
        this.idNodeMap.delete(LF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, LF) {
        const yF = LF.id;
        this.idNodeMap.set(yF, FF), this.nodeMetaMap.set(FF, LF)
      }
      replace(FF, LF) {
        const yF = this.Cz(FF);
        if (yF) {
          const FF = this.nodeMetaMap.get(yF);
          FF && this.nodeMetaMap.set(LF, FF)
        }
        this.idNodeMap.set(FF, LF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function NE(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }

    function rE(FF) {
      if (FF.__esModule) return FF;
      var LF = FF.default;
      if ("function" == typeof LF) {
        var yF = function FF() {
          return this instanceof FF ? Reflect.construct(LF, arguments, this.constructor) : LF.apply(this, arguments)
        };
        yF.prototype = LF.prototype
      } else yF = {};
      return Object.defineProperty(yF, "__esModule", {
        value: !0
      }), Object.keys(FF).forEach((function(LF) {
        var EF = Object.getOwnPropertyDescriptor(FF, LF);
        Object.defineProperty(yF, LF, EF.get ? EF : {
          enumerable: !0,
          get: function() {
            return FF[LF]
          }
        })
      })), yF
    }
    var AE, CE = {
      exports: {}
    };

    function JE() {
      if (AE) return CE.exports;
      AE = 1;
      var FF = String,
        LF = function() {
          return {
            isColorSupported: !1,
            reset: FF,
            bold: FF,
            dim: FF,
            italic: FF,
            underline: FF,
            inverse: FF,
            hidden: FF,
            strikethrough: FF,
            black: FF,
            red: FF,
            green: FF,
            yellow: FF,
            blue: FF,
            magenta: FF,
            cyan: FF,
            white: FF,
            gray: FF,
            bgBlack: FF,
            bgRed: FF,
            bgGreen: FF,
            bgYellow: FF,
            bgBlue: FF,
            bgMagenta: FF,
            bgCyan: FF,
            bgWhite: FF
          }
        };
      return CE.exports = LF(), CE.exports.createColors = LF, CE.exports
    }
    const GE = rE(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var eE, bE;

    function vE() {
      if (bE) return eE;
      bE = 1;
      let FF = JE(),
        LF = GE;
      class yF extends Error {
        constructor(FF, LF, EF, VF, UF, ZF) {
          super(FF), this.name = "CssSyntaxError", this.reason = FF, UF && (this.file = UF), VF && (this.source = VF), ZF && (this.plugin = ZF), "undefined" !== typeof LF && "undefined" !== typeof EF && ("number" === typeof LF ? (this.line = LF, this.column = EF) : (this.line = LF.line, this.column = LF.column, this.endLine = EF.line, this.endColumn = EF.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, yF)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(yF) {
          if (!this.source) return "";
          let EF = this.source;
          null == yF && (yF = FF.isColorSupported), LF && yF && (EF = LF(EF));
          let VF, UF, ZF = EF.split(/\r?\n/),
            pF = Math.max(this.line - 3, 0),
            uF = Math.min(this.line + 2, ZF.length),
            HF = String(uF).length;
          if (yF) {
            let {
              bold: LF,
              gray: yF,
              red: EF
            } = FF.createColors(!0);
            VF = FF => LF(EF(FF)), UF = FF => yF(FF)
          } else VF = UF = FF => FF;
          return ZF.slice(pF, uF).map(((FF, LF) => {
            let yF = pF + 1 + LF,
              EF = " " + (" " + yF).slice(-HF) + " | ";
            if (yF === this.line) {
              let LF = UF(EF.replace(/\d/g, " ")) + FF.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return VF(">") + UF(EF) + FF + "\n " + LF + VF("^")
            }
            return " " + UF(EF) + FF
          })).join("\n")
        }
        toString() {
          let FF = this.showSourceCode();
          return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
        }
      }
      return eE = yF, yF.default = yF, eE
    }
    var QE, ME, wE, aE, RE, qE, gE, fE, tE, XE, kE, PE, nE, IE, DE, WE, KE, cE, mE, hE, zE, BE, oE, sE, SE, lE, OE, jE, YE, xE, TE, iE, dE, FV, LV, yV, EV, VV, UV, ZV, pV, uV, HV, NV, rV, AV, CV, JV, GV, eV, bV, vV, QV, MV = {};

    function wV() {
      return QE || (QE = 1, MV.isClean = Symbol("isClean"), MV.my = Symbol("my")), MV
    }

    function aV() {
      if (wE) return ME;
      wE = 1;
      const FF = {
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
      class LF {
        constructor(FF) {
          this.builder = FF
        }
        atrule(FF, LF) {
          let yF = "@" + FF.name,
            EF = FF.params ? this.rawValue(FF, "params") : "";
          if ("undefined" !== typeof FF.raws.afterName ? yF += FF.raws.afterName : EF && (yF += " "), FF.nodes) this.block(FF, yF + EF);
          else {
            let VF = (FF.raws.between || "") + (LF ? ";" : "");
            this.builder(yF + EF + VF, FF)
          }
        }
        beforeAfter(FF, LF) {
          let yF;
          yF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === LF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
          let EF = FF.parent,
            VF = 0;
          for (; EF && "root" !== EF.type;) VF += 1, EF = EF.parent;
          if (yF.includes("\n")) {
            let LF = this.raw(FF, null, "indent");
            if (LF.length)
              for (let FF = 0; FF < VF; FF++) yF += LF
          }
          return yF
        }
        block(FF, LF) {
          let yF, EF = this.raw(FF, "between", "beforeOpen");
          this.builder(LF + EF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), yF = this.raw(FF, "after")) : yF = this.raw(FF, "after", "emptyBody"), yF && this.builder(yF), this.builder("}", FF, "end")
        }
        body(FF) {
          let LF = FF.nodes.length - 1;
          for (; LF > 0 && "comment" === FF.nodes[LF].type;) LF -= 1;
          let yF = this.raw(FF, "semicolon");
          for (let EF = 0; EF < FF.nodes.length; EF++) {
            let VF = FF.nodes[EF],
              UF = this.raw(VF, "before");
            UF && this.builder(UF), this.stringify(VF, LF !== EF || yF)
          }
        }
        comment(FF) {
          let LF = this.raw(FF, "left", "commentLeft"),
            yF = this.raw(FF, "right", "commentRight");
          this.builder("/*" + LF + FF.text + yF + "*/", FF)
        }
        decl(FF, LF) {
          let yF = this.raw(FF, "between", "colon"),
            EF = FF.prop + yF + this.rawValue(FF, "value");
          FF.important && (EF += FF.raws.important || " !important"), LF && (EF += ";"), this.builder(EF, FF)
        }
        document(FF) {
          this.body(FF)
        }
        raw(LF, yF, EF) {
          let VF;
          if (EF || (EF = yF), yF && (VF = LF.raws[yF], "undefined" !== typeof VF)) return VF;
          let UF = LF.parent;
          if ("before" === EF) {
            if (!UF || "root" === UF.type && UF.first === LF) return "";
            if (UF && "document" === UF.type) return ""
          }
          if (!UF) return FF[EF];
          let ZF = LF.root();
          if (ZF.rawCache || (ZF.rawCache = {}), "undefined" !== typeof ZF.rawCache[EF]) return ZF.rawCache[EF];
          if ("before" === EF || "after" === EF) return this.beforeAfter(LF, EF);
          {
            let FF = "raw" + ((pF = EF)[0].toUpperCase() + pF.slice(1));
            this[FF] ? VF = this[FF](ZF, LF) : ZF.walk((FF => {
              if (VF = FF.raws[yF], "undefined" !== typeof VF) return !1
            }))
          }
          var pF;
          return "undefined" === typeof VF && (VF = FF[EF]), ZF.rawCache[EF] = VF, VF
        }
        rawBeforeClose(FF) {
          let LF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return LF = FF.raws.after, LF.includes("\n") && (LF = LF.replace(/[^\n]+$/, "")), !1
          })), LF && (LF = LF.replace(/\S/g, "")), LF
        }
        rawBeforeComment(FF, LF) {
          let yF;
          return FF.walkComments((FF => {
            if ("undefined" !== typeof FF.raws.before) return yF = FF.raws.before, yF.includes("\n") && (yF = yF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof yF ? yF = this.raw(LF, null, "beforeDecl") : yF && (yF = yF.replace(/\S/g, "")), yF
        }
        rawBeforeDecl(FF, LF) {
          let yF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.before) return yF = FF.raws.before, yF.includes("\n") && (yF = yF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof yF ? yF = this.raw(LF, null, "beforeRule") : yF && (yF = yF.replace(/\S/g, "")), yF
        }
        rawBeforeOpen(FF) {
          let LF;
          return FF.walk((FF => {
            if ("decl" !== FF.type && (LF = FF.raws.between, "undefined" !== typeof LF)) return !1
          })), LF
        }
        rawBeforeRule(FF) {
          let LF;
          return FF.walk((yF => {
            if (yF.nodes && (yF.parent !== FF || FF.first !== yF) && "undefined" !== typeof yF.raws.before) return LF = yF.raws.before, LF.includes("\n") && (LF = LF.replace(/[^\n]+$/, "")), !1
          })), LF && (LF = LF.replace(/\S/g, "")), LF
        }
        rawColon(FF) {
          let LF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.between) return LF = FF.raws.between.replace(/[^\s:]/g, ""), !1
          })), LF
        }
        rawEmptyBody(FF) {
          let LF;
          return FF.walk((FF => {
            if (FF.nodes && 0 === FF.nodes.length && (LF = FF.raws.after, "undefined" !== typeof LF)) return !1
          })), LF
        }
        rawIndent(FF) {
          if (FF.raws.indent) return FF.raws.indent;
          let LF;
          return FF.walk((yF => {
            let EF = yF.parent;
            if (EF && EF !== FF && EF.parent && EF.parent === FF && "undefined" !== typeof yF.raws.before) {
              let FF = yF.raws.before.split("\n");
              return LF = FF[FF.length - 1], LF = LF.replace(/\S/g, ""), !1
            }
          })), LF
        }
        rawSemicolon(FF) {
          let LF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (LF = FF.raws.semicolon, "undefined" !== typeof LF)) return !1
          })), LF
        }
        rawValue(FF, LF) {
          let yF = FF[LF],
            EF = FF.raws[LF];
          return EF && EF.value === yF ? EF.raw : yF
        }
        root(FF) {
          this.body(FF), FF.raws.after && this.builder(FF.raws.after)
        }
        rule(FF) {
          this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
        }
        stringify(FF, LF) {
          if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
          this[FF.type](FF, LF)
        }
      }
      return ME = LF, LF.default = LF, ME
    }

    function RV() {
      if (RE) return aE;
      RE = 1;
      let FF = aV();

      function LF(LF, yF) {
        new FF(yF).stringify(LF)
      }
      return aE = LF, LF.default = LF, aE
    }

    function qV() {
      if (gE) return qE;
      gE = 1;
      let {
        isClean: FF,
        my: LF
      } = wV(), yF = vE(), EF = aV(), VF = RV();

      function UF(FF, LF) {
        let yF = new FF.constructor;
        for (let EF in FF) {
          if (!Object.prototype.hasOwnProperty.call(FF, EF)) continue;
          if ("proxyCache" === EF) continue;
          let VF = FF[EF],
            ZF = typeof VF;
          "parent" === EF && "object" === ZF ? LF && (yF[EF] = LF) : "source" === EF ? yF[EF] = VF : Array.isArray(VF) ? yF[EF] = VF.map((FF => UF(FF, yF))) : ("object" === ZF && null !== VF && (VF = UF(VF)), yF[EF] = VF)
        }
        return yF
      }
      class ZF {
        constructor() {
          let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[FF] = !1, this[LF] = !0;
          for (let FF in yF)
            if ("nodes" === FF) {
              this.nodes = [];
              for (let LF of yF[FF]) "function" === typeof LF.clone ? this.append(LF.clone()) : this.append(LF)
            } else this[FF] = yF[FF]
        }
        addToError(FF) {
          if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
            let LF = this.source;
            FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${LF.input.from}:${LF.start.line}:${LF.start.column}$&`)
          }
          return FF
        }
        after(FF) {
          return this.parent.insertAfter(this, FF), this
        }
        assign() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let LF in FF) this[LF] = FF[LF];
          return this
        }
        before(FF) {
          return this.parent.insertBefore(this, FF), this
        }
        cleanRaws(FF) {
          delete this.raws.before, delete this.raws.after, FF || delete this.raws.between
        }
        clone() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LF = UF(this);
          for (let yF in FF) LF[yF] = FF[yF];
          return LF
        }
        cloneAfter() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LF = this.clone(FF);
          return this.parent.insertAfter(this, LF), LF
        }
        cloneBefore() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LF = this.clone(FF);
          return this.parent.insertBefore(this, LF), LF
        }
        error(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: yF,
              start: EF
            } = this.rangeBy(LF);
            return this.source.input.error(FF, {
              column: EF.column,
              line: EF.line
            }, {
              column: yF.column,
              line: yF.line
            }, LF)
          }
          return new yF(FF)
        }
        getProxyProcessor() {
          return {
            get: (FF, LF) => "proxyOf" === LF ? FF : "root" === LF ? () => FF.root().toProxy() : FF[LF],
            set: (FF, LF, yF) => (FF[LF] === yF || (FF[LF] = yF, "prop" !== LF && "value" !== LF && "name" !== LF && "params" !== LF && "important" !== LF && "text" !== LF || FF.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[FF]) {
            this[FF] = !1;
            let LF = this;
            for (; LF = LF.parent;) LF[FF] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF + 1]
        }
        positionBy(FF, LF) {
          let yF = this.source.start;
          if (FF.index) yF = this.positionInside(FF.index, LF);
          else if (FF.word) {
            let EF = (LF = this.toString()).indexOf(FF.word); - 1 !== EF && (yF = this.positionInside(EF, LF))
          }
          return yF
        }
        positionInside(FF, LF) {
          let yF = LF || this.toString(),
            EF = this.source.start.column,
            VF = this.source.start.line;
          for (let UF = 0; UF < FF; UF++) "\n" === yF[UF] ? (EF = 1, VF += 1) : EF += 1;
          return {
            column: EF,
            line: VF
          }
        }
        prev() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF - 1]
        }
        rangeBy(FF) {
          let LF = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            yF = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: LF.column + 1,
              line: LF.line
            };
          if (FF.word) {
            let EF = this.toString(),
              VF = EF.indexOf(FF.word); - 1 !== VF && (LF = this.positionInside(VF, EF), yF = this.positionInside(VF + FF.word.length, EF))
          } else FF.start ? LF = {
            column: FF.start.column,
            line: FF.start.line
          } : FF.index && (LF = this.positionInside(FF.index)), FF.end ? yF = {
            column: FF.end.column,
            line: FF.end.line
          } : "number" === typeof FF.endIndex ? yF = this.positionInside(FF.endIndex) : FF.index && (yF = this.positionInside(FF.index + 1));
          return (yF.line < LF.line || yF.line === LF.line && yF.column <= LF.column) && (yF = {
            column: LF.column + 1,
            line: LF.line
          }), {
            end: yF,
            start: LF
          }
        }
        raw(FF, LF) {
          return (new EF).raw(this, FF, LF)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let EF = this,
              VF = !1;
            for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
            for (let FF of LF) FF === this ? VF = !0 : VF ? (this.parent.insertAfter(EF, FF), EF = FF) : this.parent.insertBefore(EF, FF);
            VF || this.remove()
          }
          return this
        }
        root() {
          let FF = this;
          for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
          return FF
        }
        toJSON(FF, LF) {
          let yF = {},
            EF = null == LF;
          LF = LF || new Map;
          let VF = 0;
          for (let UF in this) {
            if (!Object.prototype.hasOwnProperty.call(this, UF)) continue;
            if ("parent" === UF || "proxyCache" === UF) continue;
            let FF = this[UF];
            if (Array.isArray(FF)) yF[UF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, LF) : FF));
            else if ("object" === typeof FF && FF.toJSON) yF[UF] = FF.toJSON(null, LF);
            else if ("source" === UF) {
              let EF = LF.get(FF.input);
              null == EF && (EF = VF, LF.set(FF.input, VF), VF++), yF[UF] = {
                end: FF.end,
                inputId: EF,
                start: FF.start
              }
            } else yF[UF] = FF
          }
          return EF && (yF.inputs = [...LF.keys()].map((FF => FF.toJSON()))), yF
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF;
          FF.stringify && (FF = FF.stringify);
          let LF = "";
          return FF(this, (FF => {
            LF += FF
          })), LF
        }
        warn(FF, LF, yF) {
          let EF = {
            node: this
          };
          for (let VF in yF) EF[VF] = yF[VF];
          return FF.warn(LF, EF)
        }
        get proxyOf() {
          return this
        }
      }
      return qE = ZF, ZF.default = ZF, qE
    }

    function gV() {
      if (tE) return fE;
      tE = 1;
      let FF = qV();
      class LF extends FF {
        constructor(FF) {
          FF && "undefined" !== typeof FF.value && "string" !== typeof FF.value && (FF = {
            ...FF,
            value: String(FF.value)
          }), super(FF), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return fE = LF, LF.default = LF, fE
    }

    function fV() {
      if (kE) return XE;
      kE = 1;
      return XE = {
        nanoid: function() {
          let FF = "",
            LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; LF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return FF
        },
        customAlphabet: function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let yF = "",
              EF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LF;
            for (; EF--;) yF += FF[Math.random() * FF.length | 0];
            return yF
          }
        }
      }, XE
    }

    function tV() {
      if (nE) return PE;
      nE = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: LF
      } = GE, {
        existsSync: yF,
        readFileSync: EF
      } = GE, {
        dirname: VF,
        join: UF
      } = GE;
      class ZF {
        constructor(FF, LF) {
          if (!1 === LF.map) return;
          this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
          let yF = LF.map ? LF.map.prev : void 0,
            EF = this.loadMap(LF.from, yF);
          !this.mapFile && LF.from && (this.mapFile = LF.from), this.mapFile && (this.root = VF(this.mapFile)), EF && (this.text = EF)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
        }
        decodeInline(FF) {
          if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return LF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(LF, "base64").toString() : window.atob(LF);
          var LF;
          let yF = FF.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + yF)
        }
        getAnnotationURL(FF) {
          return FF.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(FF) {
          return "object" === typeof FF && ("string" === typeof FF.mappings || "string" === typeof FF._mappings || Array.isArray(FF.sections))
        }
        loadAnnotation(FF) {
          let LF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!LF) return;
          let yF = FF.lastIndexOf(LF.pop()),
            EF = FF.indexOf("*/", yF);
          yF > -1 && EF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(yF, EF)))
        }
        loadFile(FF) {
          if (this.root = VF(FF), yF(FF)) return this.mapFile = FF, EF(FF, "utf-8").toString().trim()
        }
        loadMap(yF, EF) {
          if (!1 === EF) return !1;
          if (EF) {
            if ("string" === typeof EF) return EF;
            if ("function" !== typeof EF) {
              if (EF instanceof FF) return LF.fromSourceMap(EF).toString();
              if (EF instanceof LF) return EF.toString();
              if (this.isMap(EF)) return JSON.stringify(EF);
              throw new Error("Unsupported previous source map format: " + EF.toString())
            } {
              let FF = EF(yF);
              if (FF) {
                let LF = this.loadFile(FF);
                if (!LF) throw new Error("Unable to load previous source map: " + FF.toString());
                return LF
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let FF = this.annotation;
              return yF && (FF = UF(VF(yF), FF)), this.loadFile(FF)
            }
          }
        }
        startWith(FF, LF) {
          return !!FF && FF.substr(0, LF.length) === LF
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return PE = ZF, ZF.default = ZF, PE
    }

    function XV() {
      if (DE) return IE;
      DE = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: LF
      } = GE, {
        fileURLToPath: yF,
        pathToFileURL: EF
      } = GE, {
        isAbsolute: VF,
        resolve: UF
      } = GE, {
        nanoid: ZF
      } = fV(), pF = GE, uF = vE(), HF = tV(), NF = Symbol("fromOffsetCache"), rF = Boolean(FF && LF), AF = Boolean(UF && VF);
      class CF {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
          if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, LF.from && (!AF || /^\w+:\/\//.test(LF.from) || VF(LF.from) ? this.file = LF.from : this.file = UF(LF.from)), AF && rF) {
            let FF = new HF(this.css, LF);
            if (FF.text) {
              this.map = FF;
              let LF = FF.consumer().file;
              !this.file && LF && (this.file = this.mapResolve(LF))
            }
          }
          this.file || (this.id = "<input css " + ZF(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(FF, LF, yF) {
          let VF, UF, ZF, pF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (LF && "object" === typeof LF) {
            let FF = LF,
              EF = yF;
            if ("number" === typeof FF.offset) {
              let EF = this.fromOffset(FF.offset);
              LF = EF.line, yF = EF.col
            } else LF = FF.line, yF = FF.column;
            if ("number" === typeof EF.offset) {
              let FF = this.fromOffset(EF.offset);
              UF = FF.line, ZF = FF.col
            } else UF = EF.line, ZF = EF.column
          } else if (!yF) {
            let FF = this.fromOffset(LF);
            LF = FF.line, yF = FF.col
          }
          let HF = this.origin(LF, yF, UF, ZF);
          return VF = HF ? new uF(FF, void 0 === HF.endLine ? HF.line : {
            column: HF.column,
            line: HF.line
          }, void 0 === HF.endLine ? HF.column : {
            column: HF.endColumn,
            line: HF.endLine
          }, HF.source, HF.file, pF.plugin) : new uF(FF, void 0 === UF ? LF : {
            column: yF,
            line: LF
          }, void 0 === UF ? yF : {
            column: ZF,
            line: UF
          }, this.css, this.file, pF.plugin), VF.input = {
            column: yF,
            endColumn: ZF,
            endLine: UF,
            line: LF,
            source: this.css
          }, this.file && (EF && (VF.input.url = EF(this.file).toString()), VF.input.file = this.file), VF
        }
        fromOffset(FF) {
          let LF, yF;
          if (this[NF]) yF = this[NF];
          else {
            let FF = this.css.split("\n");
            yF = new Array(FF.length);
            let LF = 0;
            for (let EF = 0, VF = FF.length; EF < VF; EF++) yF[EF] = LF, LF += FF[EF].length + 1;
            this[NF] = yF
          }
          LF = yF[yF.length - 1];
          let EF = 0;
          if (FF >= LF) EF = yF.length - 1;
          else {
            let LF, VF = yF.length - 2;
            for (; EF < VF;)
              if (LF = EF + (VF - EF >> 1), FF < yF[LF]) VF = LF - 1;
              else {
                if (!(FF >= yF[LF + 1])) {
                  EF = LF;
                  break
                }
                EF = LF + 1
              }
          }
          return {
            col: FF - yF[EF] + 1,
            line: EF + 1
          }
        }
        mapResolve(FF) {
          return /^\w+:\/\//.test(FF) ? FF : UF(this.map.consumer().sourceRoot || this.map.root || ".", FF)
        }
        origin(FF, LF, UF, ZF) {
          if (!this.map) return !1;
          let pF, uF, HF = this.map.consumer(),
            NF = HF.originalPositionFor({
              column: LF,
              line: FF
            });
          if (!NF.source) return !1;
          "number" === typeof UF && (pF = HF.originalPositionFor({
            column: ZF,
            line: UF
          })), uF = VF(NF.source) ? EF(NF.source) : new URL(NF.source, this.map.consumer().sourceRoot || EF(this.map.mapFile));
          let rF = {
            column: NF.column,
            endColumn: pF && pF.column,
            endLine: pF && pF.line,
            line: NF.line,
            url: uF.toString()
          };
          if ("file:" === uF.protocol) {
            if (!yF) throw new Error("file: protocol is not available in this PostCSS build");
            rF.file = yF(uF)
          }
          let AF = HF.sourceContentFor(NF.source);
          return AF && (rF.source = AF), rF
        }
        toJSON() {
          let FF = {};
          for (let LF of ["hasBOM", "css", "file", "id"]) null != this[LF] && (FF[LF] = this[LF]);
          return this.map && (FF.map = {
            ...this.map
          }, FF.map.consumerCache && (FF.map.consumerCache = void 0)), FF
        }
        get from() {
          return this.file || this.id
        }
      }
      return IE = CF, CF.default = CF, pF && pF.registerInput && pF.registerInput(CF), IE
    }

    function kV() {
      if (KE) return WE;
      KE = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: LF
      } = GE, {
        dirname: yF,
        relative: EF,
        resolve: VF,
        sep: UF
      } = GE, {
        pathToFileURL: ZF
      } = GE, pF = XV(), uF = Boolean(FF && LF), HF = Boolean(yF && VF && EF && UF);
      return WE = class {
        constructor(FF, LF, yF, EF) {
          this.stringify = FF, this.mapOpts = yF.map || {}, this.root = LF, this.opts = yF, this.css = EF, this.originalCSS = EF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let FF;
          FF = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let LF = "\n";
          this.css.includes("\r\n") && (LF = "\r\n"), this.css += LF + "/*# sourceMappingURL=" + FF + " */"
        }
        applyPrevMaps() {
          for (let LF of this.previous()) {
            let EF, VF = this.toUrl(this.path(LF.file)),
              UF = LF.root || yF(LF.file);
            !1 === this.mapOpts.sourcesContent ? (EF = new FF(LF.text), EF.sourcesContent && (EF.sourcesContent = null)) : EF = LF.consumer(), this.map.applySourceMap(EF, VF, this.toUrl(this.path(UF)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let FF;
              for (let LF = this.root.nodes.length - 1; LF >= 0; LF--) FF = this.root.nodes[LF], "comment" === FF.type && 0 === FF.text.indexOf("# sourceMappingURL=") && this.root.removeChild(LF)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), HF && uF && this.isMap()) return this.generateMap();
          {
            let FF = "";
            return this.stringify(this.root, (LF => {
              FF += LF
            })), [FF]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let FF = this.previous()[0].consumer();
            FF.file = this.outputFile(), this.map = LF.fromSourceMap(FF, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new LF({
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
          this.css = "", this.map = new LF({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let FF, yF, EF = 1,
            VF = 1,
            UF = "<no source>",
            ZF = {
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
          this.stringify(this.root, ((LF, pF, uF) => {
            if (this.css += LF, pF && "end" !== uF && (ZF.generated.line = EF, ZF.generated.column = VF - 1, pF.source && pF.source.start ? (ZF.source = this.sourcePath(pF), ZF.original.line = pF.source.start.line, ZF.original.column = pF.source.start.column - 1, this.map.addMapping(ZF)) : (ZF.source = UF, ZF.original.line = 1, ZF.original.column = 0, this.map.addMapping(ZF))), FF = LF.match(/\n/g), FF ? (EF += FF.length, yF = LF.lastIndexOf("\n"), VF = LF.length - yF) : VF += LF.length, pF && "start" !== uF) {
              let FF = pF.parent || {
                raws: {}
              };
              ("decl" === pF.type || "atrule" === pF.type && !pF.nodes) && pF === FF.last && !FF.raws.semicolon || (pF.source && pF.source.end ? (ZF.source = this.sourcePath(pF), ZF.original.line = pF.source.end.line, ZF.original.column = pF.source.end.column - 1, ZF.generated.line = EF, ZF.generated.column = VF - 2, this.map.addMapping(ZF)) : (ZF.source = UF, ZF.original.line = 1, ZF.original.column = 0, ZF.generated.line = EF, ZF.generated.column = VF - 1, this.map.addMapping(ZF)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((FF => FF.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let FF = this.mapOpts.annotation;
          return ("undefined" === typeof FF || !0 === FF) && (!this.previous().length || this.previous().some((FF => FF.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((FF => FF.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(FF) {
          if (this.mapOpts.absolute) return FF;
          if (60 === FF.charCodeAt(0)) return FF;
          if (/^\w+:\/\//.test(FF)) return FF;
          let LF = this.memoizedPaths.get(FF);
          if (LF) return LF;
          let UF = this.opts.to ? yF(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (UF = yF(VF(UF, this.mapOpts.annotation)));
          let ZF = EF(UF, FF);
          return this.memoizedPaths.set(FF, ZF), ZF
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((FF => {
              if (FF.source && FF.source.input.map) {
                let LF = FF.source.input.map;
                this.previousMaps.includes(LF) || this.previousMaps.push(LF)
              }
            }));
            else {
              let FF = new pF(this.originalCSS, this.opts);
              FF.map && this.previousMaps.push(FF.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let FF = {};
          if (this.root) this.root.walk((LF => {
            if (LF.source) {
              let yF = LF.source.input.from;
              if (yF && !FF[yF]) {
                FF[yF] = !0;
                let EF = this.usesFileUrls ? this.toFileUrl(yF) : this.toUrl(this.path(yF));
                this.map.setSourceContent(EF, LF.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let FF = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(FF, this.css)
          }
        }
        sourcePath(FF) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(FF.source.input.from) : this.toUrl(this.path(FF.source.input.from))
        }
        toBase64(FF) {
          return Buffer ? Buffer.from(FF).toString("base64") : window.btoa(unescape(encodeURIComponent(FF)))
        }
        toFileUrl(FF) {
          let LF = this.memoizedFileURLs.get(FF);
          if (LF) return LF;
          if (ZF) {
            let LF = ZF(FF).toString();
            return this.memoizedFileURLs.set(FF, LF), LF
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(FF) {
          let LF = this.memoizedURLs.get(FF);
          if (LF) return LF;
          "\\" === UF && (FF = FF.replace(/\\/g, "/"));
          let yF = encodeURI(FF).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(FF, yF), yF
        }
      }
    }

    function PV() {
      if (mE) return cE;
      mE = 1;
      let FF = qV();
      class LF extends FF {
        constructor(FF) {
          super(FF), this.type = "comment"
        }
      }
      return cE = LF, LF.default = LF, cE
    }

    function nV() {
      if (zE) return hE;
      zE = 1;
      let FF, LF, yF, EF, {
          isClean: VF,
          my: UF
        } = wV(),
        ZF = gV(),
        pF = PV(),
        uF = qV();

      function HF(FF) {
        return FF.map((FF => (FF.nodes && (FF.nodes = HF(FF.nodes)), delete FF.source, FF)))
      }

      function NF(FF) {
        if (FF[VF] = !1, FF.proxyOf.nodes)
          for (let LF of FF.proxyOf.nodes) NF(LF)
      }
      class rF extends uF {
        append() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          for (let EF of LF) {
            let FF = this.normalize(EF, this.last);
            for (let LF of FF) this.proxyOf.nodes.push(LF)
          }
          return this.markDirty(), this
        }
        cleanRaws(FF) {
          if (super.cleanRaws(FF), this.nodes)
            for (let LF of this.nodes) LF.cleanRaws(FF)
        }
        each(FF) {
          if (!this.proxyOf.nodes) return;
          let LF, yF, EF = this.getIterator();
          for (; this.indexes[EF] < this.proxyOf.nodes.length && (LF = this.indexes[EF], yF = FF(this.proxyOf.nodes[LF], LF), !1 !== yF);) this.indexes[EF] += 1;
          return delete this.indexes[EF], yF
        }
        every(FF) {
          return this.nodes.every(FF)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let FF = this.lastEach;
          return this.indexes[FF] = 0, FF
        }
        getProxyProcessor() {
          return {
            get: (FF, LF) => "proxyOf" === LF ? FF : FF[LF] ? "each" === LF || "string" === typeof LF && LF.startsWith("walk") ? function() {
              for (var yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
              return FF[LF](...EF.map((FF => "function" === typeof FF ? (LF, yF) => FF(LF.toProxy(), yF) : FF)))
            } : "every" === LF || "some" === LF ? yF => FF[LF]((function(FF) {
              for (var LF = arguments.length, EF = new Array(LF > 1 ? LF - 1 : 0), VF = 1; VF < LF; VF++) EF[VF - 1] = arguments[VF];
              return yF(FF.toProxy(), ...EF)
            })) : "root" === LF ? () => FF.root().toProxy() : "nodes" === LF ? FF.nodes.map((FF => FF.toProxy())) : "first" === LF || "last" === LF ? FF[LF].toProxy() : FF[LF] : FF[LF],
            set: (FF, LF, yF) => (FF[LF] === yF || (FF[LF] = yF, "name" !== LF && "params" !== LF && "selector" !== LF || FF.markDirty()), !0)
          }
        }
        index(FF) {
          return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
        }
        insertAfter(FF, LF) {
          let yF, EF = this.index(FF),
            VF = this.normalize(LF, this.proxyOf.nodes[EF]).reverse();
          EF = this.index(FF);
          for (let UF of VF) this.proxyOf.nodes.splice(EF + 1, 0, UF);
          for (let UF in this.indexes) yF = this.indexes[UF], EF < yF && (this.indexes[UF] = yF + VF.length);
          return this.markDirty(), this
        }
        insertBefore(FF, LF) {
          let yF, EF = this.index(FF),
            VF = 0 === EF && "prepend",
            UF = this.normalize(LF, this.proxyOf.nodes[EF], VF).reverse();
          EF = this.index(FF);
          for (let ZF of UF) this.proxyOf.nodes.splice(EF, 0, ZF);
          for (let ZF in this.indexes) yF = this.indexes[ZF], EF <= yF && (this.indexes[ZF] = yF + UF.length);
          return this.markDirty(), this
        }
        normalize(EF, uF) {
          if ("string" === typeof EF) EF = HF(FF(EF).nodes);
          else if ("undefined" === typeof EF) EF = [];
          else if (Array.isArray(EF)) {
            EF = EF.slice(0);
            for (let FF of EF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if ("root" === EF.type && "document" !== this.type) {
            EF = EF.nodes.slice(0);
            for (let FF of EF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if (EF.type) EF = [EF];
          else if (EF.prop) {
            if ("undefined" === typeof EF.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof EF.value && (EF.value = String(EF.value)), EF = [new ZF(EF)]
          } else if (EF.selector) EF = [new LF(EF)];
          else if (EF.name) EF = [new yF(EF)];
          else {
            if (!EF.text) throw new Error("Unknown node type in node creation");
            EF = [new pF(EF)]
          }
          return EF.map((FF => (FF[UF] || rF.rebuild(FF), (FF = FF.proxyOf).parent && FF.parent.removeChild(FF), FF[VF] && NF(FF), "undefined" === typeof FF.raws.before && uF && "undefined" !== typeof uF.raws.before && (FF.raws.before = uF.raws.before.replace(/\S/g, "")), FF.parent = this.proxyOf, FF)))
        }
        prepend() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          LF = LF.reverse();
          for (let EF of LF) {
            let FF = this.normalize(EF, this.first, "prepend").reverse();
            for (let LF of FF) this.proxyOf.nodes.unshift(LF);
            for (let LF in this.indexes) this.indexes[LF] = this.indexes[LF] + FF.length
          }
          return this.markDirty(), this
        }
        push(FF) {
          return FF.parent = this, this.proxyOf.nodes.push(FF), this
        }
        removeAll() {
          for (let FF of this.proxyOf.nodes) FF.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(FF) {
          let LF;
          FF = this.index(FF), this.proxyOf.nodes[FF].parent = void 0, this.proxyOf.nodes.splice(FF, 1);
          for (let yF in this.indexes) LF = this.indexes[yF], LF >= FF && (this.indexes[yF] = LF - 1);
          return this.markDirty(), this
        }
        replaceValues(FF, LF, yF) {
          return yF || (yF = LF, LF = {}), this.walkDecls((EF => {
            LF.props && !LF.props.includes(EF.prop) || LF.fast && !EF.value.includes(LF.fast) || (EF.value = EF.value.replace(FF, yF))
          })), this.markDirty(), this
        }
        some(FF) {
          return this.nodes.some(FF)
        }
        walk(FF) {
          return this.each(((LF, yF) => {
            let EF;
            try {
              EF = FF(LF, yF)
            } catch (VF) {
              throw LF.addToError(VF)
            }
            return !1 !== EF && LF.walk && (EF = LF.walk(FF)), EF
          }))
        }
        walkAtRules(FF, LF) {
          return LF ? FF instanceof RegExp ? this.walk(((yF, EF) => {
            if ("atrule" === yF.type && FF.test(yF.name)) return LF(yF, EF)
          })) : this.walk(((yF, EF) => {
            if ("atrule" === yF.type && yF.name === FF) return LF(yF, EF)
          })) : (LF = FF, this.walk(((FF, yF) => {
            if ("atrule" === FF.type) return LF(FF, yF)
          })))
        }
        walkComments(FF) {
          return this.walk(((LF, yF) => {
            if ("comment" === LF.type) return FF(LF, yF)
          }))
        }
        walkDecls(FF, LF) {
          return LF ? FF instanceof RegExp ? this.walk(((yF, EF) => {
            if ("decl" === yF.type && FF.test(yF.prop)) return LF(yF, EF)
          })) : this.walk(((yF, EF) => {
            if ("decl" === yF.type && yF.prop === FF) return LF(yF, EF)
          })) : (LF = FF, this.walk(((FF, yF) => {
            if ("decl" === FF.type) return LF(FF, yF)
          })))
        }
        walkRules(FF, LF) {
          return LF ? FF instanceof RegExp ? this.walk(((yF, EF) => {
            if ("rule" === yF.type && FF.test(yF.selector)) return LF(yF, EF)
          })) : this.walk(((yF, EF) => {
            if ("rule" === yF.type && yF.selector === FF) return LF(yF, EF)
          })) : (LF = FF, this.walk(((FF, yF) => {
            if ("rule" === FF.type) return LF(FF, yF)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return rF.registerParse = LF => {
        FF = LF
      }, rF.registerRule = FF => {
        LF = FF
      }, rF.registerAtRule = FF => {
        yF = FF
      }, rF.registerRoot = FF => {
        EF = FF
      }, hE = rF, rF.default = rF, rF.rebuild = FF => {
        "atrule" === FF.type ? Object.setPrototypeOf(FF, yF.prototype) : "rule" === FF.type ? Object.setPrototypeOf(FF, LF.prototype) : "decl" === FF.type ? Object.setPrototypeOf(FF, ZF.prototype) : "comment" === FF.type ? Object.setPrototypeOf(FF, pF.prototype) : "root" === FF.type && Object.setPrototypeOf(FF, EF.prototype), FF[UF] = !0, FF.nodes && FF.nodes.forEach((FF => {
          rF.rebuild(FF)
        }))
      }, hE
    }

    function IV() {
      if (oE) return BE;
      oE = 1;
      let FF, LF, yF = nV();
      class EF extends yF {
        constructor(FF) {
          super({
            type: "document",
            ...FF
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new LF, this, yF).stringify()
        }
      }
      return EF.registerLazyResult = LF => {
        FF = LF
      }, EF.registerProcessor = FF => {
        LF = FF
      }, BE = EF, EF.default = EF, BE
    }

    function DV() {
      if (SE) return sE;
      SE = 1;
      let FF = {};
      return sE = function(LF) {
        FF[LF] || (FF[LF] = !0, "undefined" !== typeof console && console.warn && console.warn(LF))
      }
    }

    function WV() {
      if (OE) return lE;
      OE = 1;
      class FF {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = FF, LF.node && LF.node.source) {
            let FF = LF.node.rangeBy(LF);
            this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
          }
          for (let yF in LF) this[yF] = LF[yF]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return lE = FF, FF.default = FF, lE
    }

    function KV() {
      if (YE) return jE;
      YE = 1;
      let FF = WV();
      class LF {
        constructor(FF, LF, yF) {
          this.processor = FF, this.messages = [], this.root = LF, this.opts = yF, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(LF) {
          let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          yF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (yF.plugin = this.lastPlugin.postcssPlugin);
          let EF = new FF(LF, yF);
          return this.messages.push(EF), EF
        }
        warnings() {
          return this.messages.filter((FF => "warning" === FF.type))
        }
        get content() {
          return this.css
        }
      }
      return jE = LF, LF.default = LF, jE
    }

    function cV() {
      if (dE) return iE;
      dE = 1;
      let FF = nV();
      class LF extends FF {
        constructor(FF) {
          super(FF), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return iE = LF, LF.default = LF, FF.registerAtRule(LF), iE
    }

    function mV() {
      if (LV) return FV;
      LV = 1;
      let FF, LF, yF = nV();
      class EF extends yF {
        constructor(FF) {
          super(FF), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(FF, LF, yF) {
          let EF = super.normalize(FF);
          if (LF)
            if ("prepend" === yF) this.nodes.length > 1 ? LF.raws.before = this.nodes[1].raws.before : delete LF.raws.before;
            else if (this.first !== LF)
            for (let VF of EF) VF.raws.before = LF.raws.before;
          return EF
        }
        removeChild(FF, LF) {
          let yF = this.index(FF);
          return !LF && 0 === yF && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[yF].raws.before), super.removeChild(FF)
        }
        toResult() {
          let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new LF, this, yF).stringify()
        }
      }
      return EF.registerLazyResult = LF => {
        FF = LF
      }, EF.registerProcessor = FF => {
        LF = FF
      }, FV = EF, EF.default = EF, yF.registerRoot(EF), FV
    }

    function hV() {
      if (EV) return yV;
      EV = 1;
      let FF = {
        comma: LF => FF.split(LF, [","], !0),
        space: LF => FF.split(LF, [" ", "\n", "\t"]),
        split(FF, LF, yF) {
          let EF = [],
            VF = "",
            UF = !1,
            ZF = 0,
            pF = !1,
            uF = "",
            HF = !1;
          for (let NF of FF) HF ? HF = !1 : "\\" === NF ? HF = !0 : pF ? NF === uF && (pF = !1) : '"' === NF || "'" === NF ? (pF = !0, uF = NF) : "(" === NF ? ZF += 1 : ")" === NF ? ZF > 0 && (ZF -= 1) : 0 === ZF && LF.includes(NF) && (UF = !0), UF ? ("" !== VF && EF.push(VF.trim()), VF = "", UF = !1) : VF += NF;
          return (yF || "" !== VF) && EF.push(VF.trim()), EF
        }
      };
      return yV = FF, FF.default = FF, yV
    }

    function zV() {
      if (UV) return VV;
      UV = 1;
      let FF = nV(),
        LF = hV();
      class yF extends FF {
        constructor(FF) {
          super(FF), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return LF.comma(this.selector)
        }
        set selectors(FF) {
          let LF = this.selector ? this.selector.match(/,\s*/) : null,
            yF = LF ? LF[0] : "," + this.raw("between", "beforeOpen");
          this.selector = FF.join(yF)
        }
      }
      return VV = yF, yF.default = yF, FF.registerRule(yF), VV
    }

    function BV() {
      if (pV) return ZV;
      pV = 1;
      let FF = gV(),
        LF = function() {
          if (TE) return xE;
          TE = 1;
          const FF = "'".charCodeAt(0),
            LF = '"'.charCodeAt(0),
            yF = "\\".charCodeAt(0),
            EF = "/".charCodeAt(0),
            VF = "\n".charCodeAt(0),
            UF = " ".charCodeAt(0),
            ZF = "\f".charCodeAt(0),
            pF = "\t".charCodeAt(0),
            uF = "\r".charCodeAt(0),
            HF = "[".charCodeAt(0),
            NF = "]".charCodeAt(0),
            rF = "(".charCodeAt(0),
            AF = ")".charCodeAt(0),
            CF = "{".charCodeAt(0),
            JF = "}".charCodeAt(0),
            GF = ";".charCodeAt(0),
            eF = "*".charCodeAt(0),
            bF = ":".charCodeAt(0),
            vF = "@".charCodeAt(0),
            QF = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            MF = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            wF = /.[\r\n"'(/\\]/,
            aF = /[\da-f]/i;
          return xE = function(RF) {
            let qF, gF, fF, tF, XF, kF, PF, nF, IF, DF, WF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              KF = RF.css.valueOf(),
              cF = WF.ignoreErrors,
              mF = KF.length,
              hF = 0,
              zF = [],
              BF = [];

            function oF(FF) {
              throw RF.error("Unclosed " + FF, hF)
            }
            return {
              back: function(FF) {
                BF.push(FF)
              },
              endOfFile: function() {
                return 0 === BF.length && hF >= mF
              },
              nextToken: function(RF) {
                if (BF.length) return BF.pop();
                if (hF >= mF) return;
                let WF = !!RF && RF.ignoreUnclosed;
                switch (qF = KF.charCodeAt(hF), qF) {
                  case VF:
                  case UF:
                  case pF:
                  case uF:
                  case ZF:
                    gF = hF;
                    do {
                      gF += 1, qF = KF.charCodeAt(gF)
                    } while (qF === UF || qF === VF || qF === pF || qF === uF || qF === ZF);
                    DF = ["space", KF.slice(hF, gF)], hF = gF - 1;
                    break;
                  case HF:
                  case NF:
                  case CF:
                  case JF:
                  case bF:
                  case GF:
                  case AF: {
                    let FF = String.fromCharCode(qF);
                    DF = [FF, FF, hF];
                    break
                  }
                  case rF:
                    if (nF = zF.length ? zF.pop()[1] : "", IF = KF.charCodeAt(hF + 1), "url" === nF && IF !== FF && IF !== LF && IF !== UF && IF !== VF && IF !== pF && IF !== ZF && IF !== uF) {
                      gF = hF;
                      do {
                        if (kF = !1, gF = KF.indexOf(")", gF + 1), -1 === gF) {
                          if (cF || WF) {
                            gF = hF;
                            break
                          }
                          oF("bracket")
                        }
                        for (PF = gF; KF.charCodeAt(PF - 1) === yF;) PF -= 1, kF = !kF
                      } while (kF);
                      DF = ["brackets", KF.slice(hF, gF + 1), hF, gF], hF = gF
                    } else gF = KF.indexOf(")", hF + 1), tF = KF.slice(hF, gF + 1), -1 === gF || wF.test(tF) ? DF = ["(", "(", hF] : (DF = ["brackets", tF, hF, gF], hF = gF);
                    break;
                  case FF:
                  case LF:
                    fF = qF === FF ? "'" : '"', gF = hF;
                    do {
                      if (kF = !1, gF = KF.indexOf(fF, gF + 1), -1 === gF) {
                        if (cF || WF) {
                          gF = hF + 1;
                          break
                        }
                        oF("string")
                      }
                      for (PF = gF; KF.charCodeAt(PF - 1) === yF;) PF -= 1, kF = !kF
                    } while (kF);
                    DF = ["string", KF.slice(hF, gF + 1), hF, gF], hF = gF;
                    break;
                  case vF:
                    QF.lastIndex = hF + 1, QF.test(KF), gF = 0 === QF.lastIndex ? KF.length - 1 : QF.lastIndex - 2, DF = ["at-word", KF.slice(hF, gF + 1), hF, gF], hF = gF;
                    break;
                  case yF:
                    for (gF = hF, XF = !0; KF.charCodeAt(gF + 1) === yF;) gF += 1, XF = !XF;
                    if (qF = KF.charCodeAt(gF + 1), XF && qF !== EF && qF !== UF && qF !== VF && qF !== pF && qF !== uF && qF !== ZF && (gF += 1, aF.test(KF.charAt(gF)))) {
                      for (; aF.test(KF.charAt(gF + 1));) gF += 1;
                      KF.charCodeAt(gF + 1) === UF && (gF += 1)
                    }
                    DF = ["word", KF.slice(hF, gF + 1), hF, gF], hF = gF;
                    break;
                  default:
                    qF === EF && KF.charCodeAt(hF + 1) === eF ? (gF = KF.indexOf("*/", hF + 2) + 1, 0 === gF && (cF || WF ? gF = KF.length : oF("comment")), DF = ["comment", KF.slice(hF, gF + 1), hF, gF], hF = gF) : (MF.lastIndex = hF + 1, MF.test(KF), gF = 0 === MF.lastIndex ? KF.length - 1 : MF.lastIndex - 2, DF = ["word", KF.slice(hF, gF + 1), hF, gF], zF.push(DF), hF = gF)
                }
                return hF++, DF
              },
              position: function() {
                return hF
              }
            }
          }, xE
        }(),
        yF = PV(),
        EF = cV(),
        VF = mV(),
        UF = zV();
      const ZF = {
        empty: !0,
        space: !0
      };
      return ZV = class {
        constructor(FF) {
          this.input = FF, this.root = new VF, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: FF,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(FF) {
          let LF, yF, VF, UF = new EF;
          UF.name = FF[1].slice(1), "" === UF.name && this.unnamedAtrule(UF, FF), this.init(UF, FF[2]);
          let ZF = !1,
            pF = !1,
            uF = [],
            HF = [];
          for (; !this.tokenizer.endOfFile();) {
            if (LF = (FF = this.tokenizer.nextToken())[0], "(" === LF || "[" === LF ? HF.push("(" === LF ? ")" : "]") : "{" === LF && HF.length > 0 ? HF.push("}") : LF === HF[HF.length - 1] && HF.pop(), 0 === HF.length) {
              if (";" === LF) {
                UF.source.end = this.YM(FF[2]), UF.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === LF) {
                pF = !0;
                break
              }
              if ("}" === LF) {
                if (uF.length > 0) {
                  for (VF = uF.length - 1, yF = uF[VF]; yF && "space" === yF[0];) yF = uF[--VF];
                  yF && (UF.source.end = this.YM(yF[3] || yF[2]), UF.source.end.offset++)
                }
                this.end(FF);
                break
              }
              uF.push(FF)
            } else uF.push(FF);
            if (this.tokenizer.endOfFile()) {
              ZF = !0;
              break
            }
          }
          UF.raws.between = this.spacesAndCommentsFromEnd(uF), uF.length ? (UF.raws.afterName = this.spacesAndCommentsFromStart(uF), this.raw(UF, "params", uF), ZF && (FF = uF[uF.length - 1], UF.source.end = this.YM(FF[3] || FF[2]), UF.source.end.offset++, this.spaces = UF.raws.between, UF.raws.between = "")) : (UF.raws.afterName = "", UF.params = ""), pF && (UF.nodes = [], this.current = UF)
        }
        checkMissedSemicolon(FF) {
          let LF = this.colon(FF);
          if (!1 === LF) return;
          let yF, EF = 0;
          for (let VF = LF - 1; VF >= 0 && (yF = FF[VF], "space" === yF[0] || (EF += 1, 2 !== EF)); VF--);
          throw this.input.error("Missed semicolon", "word" === yF[0] ? yF[3] + 1 : yF[2])
        }
        colon(FF) {
          let LF, yF, EF, VF = 0;
          for (let [UF, ZF] of FF.entries()) {
            if (LF = ZF, yF = LF[0], "(" === yF && (VF += 1), ")" === yF && (VF -= 1), 0 === VF && ":" === yF) {
              if (EF) {
                if ("word" === EF[0] && "progid" === EF[1]) continue;
                return UF
              }
              this.doubleColon(LF)
            }
            EF = LF
          }
          return !1
        }
        comment(FF) {
          let LF = new yF;
          this.init(LF, FF[2]), LF.source.end = this.YM(FF[3] || FF[2]), LF.source.end.offset++;
          let EF = FF[1].slice(2, -2);
          if (/^\s*$/.test(EF)) LF.text = "", LF.raws.left = EF, LF.raws.right = "";
          else {
            let FF = EF.match(/^(\s*)([^]*\S)(\s*)$/);
            LF.text = FF[2], LF.raws.left = FF[1], LF.raws.right = FF[3]
          }
        }
        createTokenizer() {
          this.tokenizer = LF(this.input)
        }
        decl(LF, yF) {
          let EF = new FF;
          this.init(EF, LF[0][2]);
          let VF, UF = LF[LF.length - 1];
          for (";" === UF[0] && (this.semicolon = !0, LF.pop()), EF.source.end = this.YM(UF[3] || UF[2] || function(FF) {
              for (let LF = FF.length - 1; LF >= 0; LF--) {
                let yF = FF[LF],
                  EF = yF[3] || yF[2];
                if (EF) return EF
              }
            }(LF)), EF.source.end.offset++;
            "word" !== LF[0][0];) 1 === LF.length && this.unknownWord(LF), EF.raws.before += LF.shift()[1];
          for (EF.source.start = this.YM(LF[0][2]), EF.prop = ""; LF.length;) {
            let FF = LF[0][0];
            if (":" === FF || "space" === FF || "comment" === FF) break;
            EF.prop += LF.shift()[1]
          }
          for (EF.raws.between = ""; LF.length;) {
            if (VF = LF.shift(), ":" === VF[0]) {
              EF.raws.between += VF[1];
              break
            }
            "word" === VF[0] && /\w/.test(VF[1]) && this.unknownWord([VF]), EF.raws.between += VF[1]
          }
          "_" !== EF.prop[0] && "*" !== EF.prop[0] || (EF.raws.before += EF.prop[0], EF.prop = EF.prop.slice(1));
          let ZF, pF = [];
          for (; LF.length && (ZF = LF[0][0], "space" === ZF || "comment" === ZF);) pF.push(LF.shift());
          this.precheckMissedSemicolon(LF);
          for (let FF = LF.length - 1; FF >= 0; FF--) {
            if (VF = LF[FF], "!important" === VF[1].toLowerCase()) {
              EF.important = !0;
              let yF = this.stringFrom(LF, FF);
              yF = this.spacesFromEnd(LF) + yF, " !important" !== yF && (EF.raws.important = yF);
              break
            }
            if ("important" === VF[1].toLowerCase()) {
              let yF = LF.slice(0),
                VF = "";
              for (let LF = FF; LF > 0; LF--) {
                let FF = yF[LF][0];
                if (0 === VF.trim().indexOf("!") && "space" !== FF) break;
                VF = yF.pop()[1] + VF
              }
              0 === VF.trim().indexOf("!") && (EF.important = !0, EF.raws.important = VF, LF = yF)
            }
            if ("space" !== VF[0] && "comment" !== VF[0]) break
          }
          LF.some((FF => "space" !== FF[0] && "comment" !== FF[0])) && (EF.raws.between += pF.map((FF => FF[1])).join(""), pF = []), this.raw(EF, "value", pF.concat(LF), yF), EF.value.includes(":") && !yF && this.checkMissedSemicolon(LF)
        }
        doubleColon(FF) {
          throw this.input.error("Double colon", {
            offset: FF[2]
          }, {
            offset: FF[2] + FF[1].length
          })
        }
        emptyRule(FF) {
          let LF = new UF;
          this.init(LF, FF[2]), LF.selector = "", LF.raws.between = "", this.current = LF
        }
        end(FF) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.YM(FF[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(FF)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.YM(this.tokenizer.position())
        }
        freeSemicolon(FF) {
          if (this.spaces += FF[1], this.current.nodes) {
            let FF = this.current.nodes[this.current.nodes.length - 1];
            FF && "rule" === FF.type && !FF.raws.ownSemicolon && (FF.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        YM(FF) {
          let LF = this.input.fromOffset(FF);
          return {
            column: LF.col,
            line: LF.line,
            offset: FF
          }
        }
        init(FF, LF) {
          this.current.push(FF), FF.source = {
            input: this.input,
            start: this.YM(LF)
          }, FF.raws.before = this.spaces, this.spaces = "", "comment" !== FF.type && (this.semicolon = !1)
        }
        other(FF) {
          let LF = !1,
            yF = null,
            EF = !1,
            VF = null,
            UF = [],
            ZF = FF[1].startsWith("--"),
            pF = [],
            uF = FF;
          for (; uF;) {
            if (yF = uF[0], pF.push(uF), "(" === yF || "[" === yF) VF || (VF = uF), UF.push("(" === yF ? ")" : "]");
            else if (ZF && EF && "{" === yF) VF || (VF = uF), UF.push("}");
            else if (0 === UF.length) {
              if (";" === yF) {
                if (EF) return void this.decl(pF, ZF);
                break
              }
              if ("{" === yF) return void this.rule(pF);
              if ("}" === yF) {
                this.tokenizer.back(pF.pop()), LF = !0;
                break
              }
              ":" === yF && (EF = !0)
            } else yF === UF[UF.length - 1] && (UF.pop(), 0 === UF.length && (VF = null));
            uF = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (LF = !0), UF.length > 0 && this.unclosedBracket(VF), LF && EF) {
            if (!ZF)
              for (; pF.length && (uF = pF[pF.length - 1][0], "space" === uF || "comment" === uF);) this.tokenizer.back(pF.pop());
            this.decl(pF, ZF)
          } else this.unknownWord(pF)
        }
        parse() {
          let FF;
          for (; !this.tokenizer.endOfFile();) switch (FF = this.tokenizer.nextToken(), FF[0]) {
            case "space":
              this.spaces += FF[1];
              break;
            case ";":
              this.freeSemicolon(FF);
              break;
            case "}":
              this.end(FF);
              break;
            case "comment":
              this.comment(FF);
              break;
            case "at-word":
              this.atrule(FF);
              break;
            case "{":
              this.emptyRule(FF);
              break;
            default:
              this.other(FF)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(FF, LF, yF, EF) {
          let VF, UF, pF, uF, HF = yF.length,
            NF = "",
            rF = !0;
          for (let AF = 0; AF < HF; AF += 1) VF = yF[AF], UF = VF[0], "space" !== UF || AF !== HF - 1 || EF ? "comment" === UF ? (uF = yF[AF - 1] ? yF[AF - 1][0] : "empty", pF = yF[AF + 1] ? yF[AF + 1][0] : "empty", ZF[uF] || ZF[pF] || "," === NF.slice(-1) ? rF = !1 : NF += VF[1]) : NF += VF[1] : rF = !1;
          if (!rF) {
            let EF = yF.reduce(((FF, LF) => FF + LF[1]), "");
            FF.raws[LF] = {
              raw: EF,
              value: NF
            }
          }
          FF[LF] = NF
        }
        rule(FF) {
          FF.pop();
          let LF = new UF;
          this.init(LF, FF[0][2]), LF.raws.between = this.spacesAndCommentsFromEnd(FF), this.raw(LF, "selector", FF), this.current = LF
        }
        spacesAndCommentsFromEnd(FF) {
          let LF, yF = "";
          for (; FF.length && (LF = FF[FF.length - 1][0], "space" === LF || "comment" === LF);) yF = FF.pop()[1] + yF;
          return yF
        }
        spacesAndCommentsFromStart(FF) {
          let LF, yF = "";
          for (; FF.length && (LF = FF[0][0], "space" === LF || "comment" === LF);) yF += FF.shift()[1];
          return yF
        }
        spacesFromEnd(FF) {
          let LF, yF = "";
          for (; FF.length && (LF = FF[FF.length - 1][0], "space" === LF);) yF = FF.pop()[1] + yF;
          return yF
        }
        stringFrom(FF, LF) {
          let yF = "";
          for (let EF = LF; EF < FF.length; EF++) yF += FF[EF][1];
          return FF.splice(LF, FF.length - LF), yF
        }
        unclosedBlock() {
          let FF = this.current.source.start;
          throw this.input.error("Unclosed block", FF.line, FF.column)
        }
        unclosedBracket(FF) {
          throw this.input.error("Unclosed bracket", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unexpectedClose(FF) {
          throw this.input.error("Unexpected }", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unknownWord(FF) {
          throw this.input.error("Unknown word", {
            offset: FF[0][2]
          }, {
            offset: FF[0][2] + FF[0][1].length
          })
        }
        unnamedAtrule(FF, LF) {
          throw this.input.error("At-rule without name", {
            offset: LF[2]
          }, {
            offset: LF[2] + LF[1].length
          })
        }
      }
    }

    function oV() {
      if (HV) return uV;
      HV = 1;
      let FF = nV(),
        LF = BV(),
        yF = XV();

      function EF(FF, EF) {
        let VF = new yF(FF, EF),
          UF = new LF(VF);
        try {
          UF.parse()
        } catch (ZF) {
          throw ZF
        }
        return UF.root
      }
      return uV = EF, EF.default = EF, FF.registerParse(EF), uV
    }

    function sV() {
      if (rV) return NV;
      rV = 1;
      let {
        isClean: FF,
        my: LF
      } = wV(), yF = kV(), EF = RV(), VF = nV(), UF = IV(), ZF = (DV(), KV()), pF = oV(), uF = mV();
      const HF = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        NF = {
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
        rF = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function AF(FF) {
        return "object" === typeof FF && "function" === typeof FF.then
      }

      function CF(FF) {
        let LF = !1,
          yF = HF[FF.type];
        return "decl" === FF.type ? LF = FF.prop.toLowerCase() : "atrule" === FF.type && (LF = FF.name.toLowerCase()), LF && FF.append ? [yF, yF + "-" + LF, 0, yF + "Exit", yF + "Exit-" + LF] : LF ? [yF, yF + "-" + LF, yF + "Exit", yF + "Exit-" + LF] : FF.append ? [yF, 0, yF + "Exit"] : [yF, yF + "Exit"]
      }

      function JF(FF) {
        let LF;
        return LF = "document" === FF.type ? ["Document", 0, "DocumentExit"] : "root" === FF.type ? ["Root", 0, "RootExit"] : CF(FF), {
          eventIndex: 0,
          events: LF,
          iterator: 0,
          node: FF,
          visitorIndex: 0,
          visitors: []
        }
      }

      function GF(LF) {
        return LF[FF] = !1, LF.nodes && LF.nodes.forEach((FF => GF(FF))), LF
      }
      let eF = {};
      class bF {
        constructor(FF, yF, EF) {
          let UF;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof yF || null === yF || "root" !== yF.type && "document" !== yF.type)
            if (yF instanceof bF || yF instanceof ZF) UF = GF(yF.root), yF.map && ("undefined" === typeof EF.map && (EF.map = {}), EF.map.inline || (EF.map.inline = !1), EF.map.prev = yF.map);
            else {
              let FF = pF;
              EF.syntax && (FF = EF.syntax.parse), EF.parser && (FF = EF.parser), FF.parse && (FF = FF.parse);
              try {
                UF = FF(yF, EF)
              } catch (uF) {
                this.processed = !0, this.error = uF
              }
              UF && !UF[LF] && VF.rebuild(UF)
            }
          else UF = GF(yF);
          this.result = new ZF(FF, UF, EF), this.helpers = {
            ...eF,
            postcss: eF,
            result: this.result
          }, this.plugins = this.processor.plugins.map((FF => "object" === typeof FF && FF.prepare ? {
            ...FF,
            ...FF.prepare(this.result)
          } : FF))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (FF) {
          return this.async().catch(FF)
        } finally(FF) {
          return this.async().then(FF, FF)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(FF, LF) {
          let yF = this.result.lastPlugin;
          try {
            LF && LF.addToError(FF), this.error = FF, "CssSyntaxError" !== FF.name || FF.plugin ? yF.postcssVersion : (FF.plugin = yF.postcssPlugin, FF.setMessage())
          } catch (EF) {
            console && console.error && console.error(EF)
          }
          return FF
        }
        prepareVisitors() {
          this.listeners = {};
          let FF = (FF, LF, yF) => {
            this.listeners[LF] || (this.listeners[LF] = []), this.listeners[LF].push([FF, yF])
          };
          for (let LF of this.plugins)
            if ("object" === typeof LF)
              for (let yF in LF) {
                if (!NF[yF] && /^[A-Z]/.test(yF)) throw new Error(`Unknown event ${yF} in ${LF.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!rF[yF])
                  if ("object" === typeof LF[yF])
                    for (let EF in LF[yF]) FF(LF, "*" === EF ? yF : yF + "-" + EF.toLowerCase(), LF[yF][EF]);
                  else "function" === typeof LF[yF] && FF(LF, yF, LF[yF])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let FF = 0; FF < this.plugins.length; FF++) {
            let yF = this.plugins[FF],
              EF = this.runOnRoot(yF);
            if (AF(EF)) try {
              await EF
            } catch (LF) {
              throw this.handleError(LF)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LF = this.result.root;
            for (; !LF[FF];) {
              LF[FF] = !0;
              let EF = [JF(LF)];
              for (; EF.length > 0;) {
                let FF = this.visitTick(EF);
                if (AF(FF)) try {
                  await FF
                } catch (yF) {
                  let FF = EF[EF.length - 1].node;
                  throw this.handleError(yF, FF)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [FF, EF] of this.listeners.OnceExit) {
                this.result.lastPlugin = FF;
                try {
                  if ("document" === LF.type) {
                    let FF = LF.nodes.map((FF => EF(FF, this.helpers)));
                    await Promise.all(FF)
                  } else await EF(LF, this.helpers)
                } catch (yF) {
                  throw this.handleError(yF)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(FF) {
          this.result.lastPlugin = FF;
          try {
            if ("object" === typeof FF && FF.Once) {
              if ("document" === this.result.root.type) {
                let LF = this.result.root.nodes.map((LF => FF.Once(LF, this.helpers)));
                return AF(LF[0]) ? Promise.all(LF) : LF
              }
              return FF.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof FF) return FF(this.result.root, this.result)
          } catch (LF) {
            throw this.handleError(LF)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let FF = this.result.opts,
            LF = EF;
          FF.syntax && (LF = FF.syntax.stringify), FF.stringifier && (LF = FF.stringifier), LF.stringify && (LF = LF.stringify);
          let VF = new yF(LF, this.result.root, this.result.opts).generate();
          return this.result.css = VF[0], this.result.map = VF[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let FF of this.plugins) {
            if (AF(this.runOnRoot(FF))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LF = this.result.root;
            for (; !LF[FF];) LF[FF] = !0, this.walkSync(LF);
            if (this.listeners.OnceExit)
              if ("document" === LF.type)
                for (let FF of LF.nodes) this.visitSync(this.listeners.OnceExit, FF);
              else this.visitSync(this.listeners.OnceExit, LF)
          }
          return this.result
        }
        then(FF, LF) {
          return this.async().then(FF, LF)
        }
        toString() {
          return this.css
        }
        visitSync(FF, LF) {
          for (let [EF, VF] of FF) {
            let FF;
            this.result.lastPlugin = EF;
            try {
              FF = VF(LF, this.helpers)
            } catch (yF) {
              throw this.handleError(yF, LF.proxyOf)
            }
            if ("root" !== LF.type && "document" !== LF.type && !LF.parent) return !0;
            if (AF(FF)) throw this.getAsyncError()
          }
        }
        visitTick(LF) {
          let yF = LF[LF.length - 1],
            {
              node: EF,
              visitors: VF
            } = yF;
          if ("root" !== EF.type && "document" !== EF.type && !EF.parent) return void LF.pop();
          if (VF.length > 0 && yF.visitorIndex < VF.length) {
            let [FF, LF] = VF[yF.visitorIndex];
            yF.visitorIndex += 1, yF.visitorIndex === VF.length && (yF.visitors = [], yF.visitorIndex = 0), this.result.lastPlugin = FF;
            try {
              return LF(EF.toProxy(), this.helpers)
            } catch (ZF) {
              throw this.handleError(ZF, EF)
            }
          }
          if (0 !== yF.iterator) {
            let VF, UF = yF.iterator;
            for (; VF = EF.nodes[EF.indexes[UF]];)
              if (EF.indexes[UF] += 1, !VF[FF]) return VF[FF] = !0, void LF.push(JF(VF));
            yF.iterator = 0, delete EF.indexes[UF]
          }
          let UF = yF.events;
          for (; yF.eventIndex < UF.length;) {
            let LF = UF[yF.eventIndex];
            if (yF.eventIndex += 1, 0 === LF) return void(EF.nodes && EF.nodes.length && (EF[FF] = !0, yF.iterator = EF.getIterator()));
            if (this.listeners[LF]) return void(yF.visitors = this.listeners[LF])
          }
          LF.pop()
        }
        walkSync(LF) {
          LF[FF] = !0;
          let yF = CF(LF);
          for (let EF of yF)
            if (0 === EF) LF.nodes && LF.each((LF => {
              LF[FF] || this.walkSync(LF)
            }));
            else {
              let FF = this.listeners[EF];
              if (FF && this.visitSync(FF, LF.toProxy())) return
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
      return bF.registerPostcss = FF => {
        eF = FF
      }, NV = bF, bF.default = bF, uF.registerLazyResult(bF), UF.registerLazyResult(bF), NV
    }

    function SV() {
      if (GV) return JV;
      GV = 1;
      let FF = function() {
          if (CV) return AV;
          CV = 1;
          let FF = kV(),
            LF = RV(),
            yF = (DV(), oV());
          const EF = KV();
          class VF {
            constructor(yF, VF, UF) {
              let ZF;
              VF = VF.toString(), this.stringified = !1, this._processor = yF, this._css = VF, this._opts = UF, this._map = void 0;
              let pF = LF;
              this.result = new EF(this._processor, ZF, this._opts), this.result.css = VF;
              let uF = this;
              Object.defineProperty(this.result, "root", {
                get: () => uF.root
              });
              let HF = new FF(pF, ZF, this._opts, VF);
              if (HF.isMap()) {
                let [FF, LF] = HF.generate();
                FF && (this.result.css = FF), LF && (this.result.map = LF)
              } else HF.clearAnnotation(), this.result.css = HF.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (FF) {
              return this.async().catch(FF)
            } finally(FF) {
              return this.async().then(FF, FF)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(FF, LF) {
              return this.async().then(FF, LF)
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
              let FF, LF = yF;
              try {
                FF = LF(this._css, this._opts)
              } catch (EF) {
                this.error = EF
              }
              if (this.error) throw this.error;
              return this._root = FF, FF
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return AV = VF, VF.default = VF, AV
        }(),
        LF = sV(),
        yF = IV(),
        EF = mV();
      class VF {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(FF)
        }
        normalize(FF) {
          let LF = [];
          for (let yF of FF)
            if (!0 === yF.postcss ? yF = yF() : yF.postcss && (yF = yF.postcss), "object" === typeof yF && Array.isArray(yF.plugins)) LF = LF.concat(yF.plugins);
            else if ("object" === typeof yF && yF.postcssPlugin) LF.push(yF);
          else if ("function" === typeof yF) LF.push(yF);
          else {
            if ("object" !== typeof yF || !yF.parse && !yF.stringify) throw new Error(yF + " is not a PostCSS plugin")
          }
          return LF
        }
        process(yF) {
          let EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || EF.parser || EF.stringifier || EF.syntax ? new LF(this, yF, EF) : new FF(this, yF, EF)
        }
        use(FF) {
          return this.plugins = this.plugins.concat(this.normalize([FF])), this
        }
      }
      return JV = VF, VF.default = VF, EF.registerProcessor(VF), yF.registerProcessor(VF), JV
    }
    const lV = NE(function() {
      if (QV) return vV;
      QV = 1;
      let FF = vE(),
        LF = gV(),
        yF = sV(),
        EF = nV(),
        VF = SV(),
        UF = RV(),
        ZF = function() {
          if (bV) return eV;
          bV = 1;
          let FF = gV(),
            LF = tV(),
            yF = PV(),
            EF = cV(),
            VF = XV(),
            UF = mV(),
            ZF = zV();

          function pF(uF, HF) {
            if (Array.isArray(uF)) return uF.map((FF => pF(FF)));
            let {
              inputs: NF,
              ...rF
            } = uF;
            if (NF) {
              HF = [];
              for (let FF of NF) {
                let yF = {
                  ...FF,
                  __proto__: VF.prototype
                };
                yF.map && (yF.map = {
                  ...yF.map,
                  __proto__: LF.prototype
                }), HF.push(yF)
              }
            }
            if (rF.nodes && (rF.nodes = uF.nodes.map((FF => pF(FF, HF)))), rF.source) {
              let {
                inputId: FF,
                ...LF
              } = rF.source;
              rF.source = LF, null != FF && (rF.source.input = HF[FF])
            }
            if ("root" === rF.type) return new UF(rF);
            if ("decl" === rF.type) return new FF(rF);
            if ("rule" === rF.type) return new ZF(rF);
            if ("comment" === rF.type) return new yF(rF);
            if ("atrule" === rF.type) return new EF(rF);
            throw new Error("Unknown node type: " + uF.type)
          }
          return eV = pF, pF.default = pF, eV
        }(),
        pF = IV(),
        uF = WV(),
        HF = PV(),
        NF = cV(),
        rF = KV(),
        AF = XV(),
        CF = oV(),
        JF = hV(),
        GF = zV(),
        eF = mV(),
        bF = qV();

      function vF() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return 1 === LF.length && Array.isArray(LF[0]) && (LF = LF[0]), new VF(LF)
      }
      return vF.plugin = function(FF, LF) {
        let yF, EF = !1;

        function UF() {
          console && console.warn && !EF && (EF = !0, console.warn(FF + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(FF + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let yF = LF(...arguments);
          return yF.postcssPlugin = FF, yF.postcssVersion = (new VF).version, yF
        }
        return Object.defineProperty(UF, "postcss", {
          get: () => (yF || (yF = UF()), yF)
        }), UF.process = function(FF, LF, yF) {
          return vF([UF(yF)]).process(FF, LF)
        }, UF
      }, vF.stringify = UF, vF.parse = CF, vF.fromJSON = ZF, vF.list = JF, vF.comment = FF => new HF(FF), vF.atRule = FF => new NF(FF), vF.decl = FF => new LF(FF), vF.rule = FF => new GF(FF), vF.root = FF => new eF(FF), vF.document = FF => new pF(FF), vF.CssSyntaxError = FF, vF.Declaration = LF, vF.UEF = EF, vF.Processor = VF, vF.Document = pF, vF.Comment = HF, vF.Warning = uF, vF.AtRule = NF, vF.Result = rF, vF.Input = AF, vF.Rule = GF, vF.Root = eF, vF.Node = bF, yF.registerPostcss(vF), vV = vF, vF.default = vF, vV
    }());
    lV.stringify, lV.fromJSON, lV.plugin, lV.parse, lV.list, lV.document, lV.comment, lV.atRule, lV.rule, lV.decl, lV.root, lV.CssSyntaxError, lV.Declaration, lV.UEF, lV.Processor, lV.Document, lV.Comment, lV.Warning, lV.AtRule, lV.Result, lV.Input, lV.Rule, lV.Root, lV.Node;
    var OV = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(OV || {});

    function jV(FF) {
      const LF = [];
      for (const yF in FF) {
        const EF = FF[yF];
        if ("string" !== typeof EF) continue;
        const VF = dV(yF);
        LF.push(`${VF}: ${EF};`)
      }
      return LF.join(" ")
    }
    const YV = /-([a-z])/g,
      xV = /^--[a-zA-Z0-9-]+$/,
      TV = FF => xV.test(FF) ? FF : FF.replace(YV, ((FF, LF) => LF ? LF.toUpperCase() : "")),
      iV = /\B([A-Z])/g,
      dV = FF => FF.replace(iV, "-$1").toLowerCase();
    class FU {
      constructor() {
        ZE(this, "parentElement", null), ZE(this, "parentNode", null), ZE(this, "ownerDocument"), ZE(this, "firstChild", null), ZE(this, "lastChild", null), ZE(this, "previousSibling", null), ZE(this, "nextSibling", null), ZE(this, "ELEMENT_NODE", 1), ZE(this, "TEXT_NODE", 3), ZE(this, "nodeType"), ZE(this, "nodeName"), ZE(this, "RRNodeType")
      }
      get childNodes() {
        const FF = [];
        let LF = this.firstChild;
        for (; LF;) FF.push(LF), LF = LF.nextSibling;
        return FF
      }
      contains(FF) {
        if (!(FF instanceof FU)) return !1;
        if (FF.ownerDocument !== this.ownerDocument) return !1;
        if (FF === this) return !0;
        for (; FF.parentNode;) {
          if (FF.parentNode === this) return !0;
          FF = FF.parentNode
        }
        return !1
      }
      appendChild(FF) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(FF, LF) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(FF) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class LU extends FU {
      constructor() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        super(LF), ZE(this, "nodeType", 9), ZE(this, "nodeName", "#document"), ZE(this, "compatMode", "CSS1Compat"), ZE(this, "RRNodeType", OV.Document), ZE(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((FF => FF.RRNodeType === OV.Element && "HTML" === FF.tagName)) || null
      }
      get body() {
        var FF;
        return (null == (FF = this.documentElement) ? void 0 : FF.childNodes.find((FF => FF.RRNodeType === OV.Element && "BODY" === FF.tagName))) || null
      }
      get head() {
        var FF;
        return (null == (FF = this.documentElement) ? void 0 : FF.childNodes.find((FF => FF.RRNodeType === OV.Element && "HEAD" === FF.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(FF) {
        const LF = FF.RRNodeType;
        if ((LF === OV.Element || LF === OV.DocumentType) && this.childNodes.some((FF => FF.RRNodeType === LF))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${LF===OV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const yF = NU(this, FF);
        return yF.parentElement = null, yF
      }
      insertBefore(FF, LF) {
        const yF = FF.RRNodeType;
        if ((yF === OV.Element || yF === OV.DocumentType) && this.childNodes.some((FF => FF.RRNodeType === yF))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${yF===OV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const EF = rU(this, FF, LF);
        return EF.parentElement = null, EF
      }
      removeChild(FF) {
        return AU(this, FF)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(FF) {
        let LF;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === FF ? LF = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === FF && (LF = "-//W3C//DTD HTML 4.0 Transitional//EN"), LF) {
          const FF = this.createDocumentType("html", LF, "");
          this.open(), this.appendChild(FF)
        }
      }
      createDocument(FF, LF, yF) {
        return new LU
      }
      createDocumentType(FF, LF, yF) {
        const EF = new yU(FF, LF, yF);
        return EF.ownerDocument = this, EF
      }
      createElement(FF) {
        const LF = new EU(FF);
        return LF.ownerDocument = this, LF
      }
      createElementNS(FF, LF) {
        return this.createElement(LF)
      }
      createTextNode(FF) {
        const LF = new ZU(FF);
        return LF.ownerDocument = this, LF
      }
      createComment(FF) {
        const LF = new pU(FF);
        return LF.ownerDocument = this, LF
      }
      createCDATASection(FF) {
        const LF = new uU(FF);
        return LF.ownerDocument = this, LF
      }
      toString() {
        return "RRDocument"
      }
    }
    class yU extends FU {
      constructor(FF, LF, yF) {
        super(), ZE(this, "nodeType", 10), ZE(this, "RRNodeType", OV.DocumentType), ZE(this, "name"), ZE(this, "publicId"), ZE(this, "systemId"), ZE(this, "textContent", null), this.name = FF, this.publicId = LF, this.systemId = yF, this.nodeName = FF
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class EU extends FU {
      constructor(FF) {
        super(), ZE(this, "nodeType", 1), ZE(this, "RRNodeType", OV.Element), ZE(this, "tagName"), ZE(this, "attributes", {}), ZE(this, "shadowRoot", null), ZE(this, "scrollLeft"), ZE(this, "scrollTop"), this.tagName = FF.toUpperCase(), this.nodeName = FF.toUpperCase()
      }
      get textContent() {
        let FF = "";
        return this.childNodes.forEach((LF => FF += LF.textContent)), FF
      }
      set textContent(FF) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(FF))
      }
      get classList() {
        return new HU(this.attributes.class, (FF => {
          this.attributes.class = FF
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const FF = this.attributes.style ? function(FF) {
            const LF = {},
              yF = /:(.+)/;
            return FF.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(FF) {
              if (FF) {
                const EF = FF.split(yF);
                EF.length > 1 && (LF[TV(EF[0].trim())] = EF[1].trim())
              }
            })), LF
          }(this.attributes.style) : {},
          LF = /\B([A-Z])/g;
        return FF.setProperty = (yF, EF, VF) => {
          if (LF.test(yF)) return;
          const UF = TV(yF);
          EF ? FF[UF] = EF : delete FF[UF], "important" === VF && (FF[UF] += " !important"), this.attributes.style = jV(FF)
        }, FF.removeProperty = yF => {
          if (LF.test(yF)) return "";
          const EF = TV(yF),
            VF = FF[EF] || "";
          return delete FF[EF], this.attributes.style = jV(FF), VF
        }, FF
      }
      getAttribute(FF) {
        return void 0 === this.attributes[FF] ? null : this.attributes[FF]
      }
      setAttribute(FF, LF) {
        this.attributes[FF] = LF
      }
      setAttributeNS(FF, LF, yF) {
        this.setAttribute(LF, yF)
      }
      removeAttribute(FF) {
        delete this.attributes[FF]
      }
      appendChild(FF) {
        return NU(this, FF)
      }
      insertBefore(FF, LF) {
        return rU(this, FF, LF)
      }
      removeChild(FF) {
        return AU(this, FF)
      }
      attachShadow(FF) {
        const LF = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = LF, LF
      }
      dispatchEvent(FF) {
        return !0
      }
      toString() {
        let FF = "";
        for (const LF in this.attributes) FF += `${LF}="${this.attributes[LF]}" `;
        return `${this.tagName} ${FF}`
      }
    }
    class VU extends EU {
      constructor() {
        super(...arguments), ZE(this, "currentTime"), ZE(this, "volume"), ZE(this, "paused"), ZE(this, "muted"), ZE(this, "playbackRate"), ZE(this, "loop")
      }
      attachShadow(FF) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class UU extends EU {
      constructor() {
        super(...arguments), ZE(this, "tagName", "DIALOG"), ZE(this, "nodeName", "DIALOG")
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
    class ZU extends FU {
      constructor(FF) {
        super(), ZE(this, "nodeType", 3), ZE(this, "nodeName", "#text"), ZE(this, "RRNodeType", OV.Text), ZE(this, "data"), this.data = FF
      }
      get textContent() {
        return this.data
      }
      set textContent(FF) {
        this.data = FF
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class pU extends FU {
      constructor(FF) {
        super(), ZE(this, "nodeType", 8), ZE(this, "nodeName", "#comment"), ZE(this, "RRNodeType", OV.Comment), ZE(this, "data"), this.data = FF
      }
      get textContent() {
        return this.data
      }
      set textContent(FF) {
        this.data = FF
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class uU extends FU {
      constructor(FF) {
        super(), ZE(this, "nodeName", "#cdata-section"), ZE(this, "nodeType", 4), ZE(this, "RRNodeType", OV.CDATA), ZE(this, "data"), this.data = FF
      }
      get textContent() {
        return this.data
      }
      set textContent(FF) {
        this.data = FF
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class HU {
      constructor(FF, LF) {
        var yF = this;
        if (ZE(this, "onChange"), ZE(this, "classes", []), ZE(this, "add", (function() {
            for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
            for (const VF of LF) {
              const FF = String(VF);
              yF.classes.indexOf(FF) >= 0 || yF.classes.push(FF)
            }
            yF.onChange && yF.onChange(yF.classes.join(" "))
          })), ZE(this, "remove", (function() {
            for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
            yF.classes = yF.classes.filter((FF => -1 === LF.indexOf(FF))), yF.onChange && yF.onChange(yF.classes.join(" "))
          })), FF) {
          const LF = FF.trim().split(/\s+/);
          this.classes.push(...LF)
        }
        this.onChange = LF
      }
    }

    function NU(FF, LF) {
      return LF.parentNode && LF.parentNode.removeChild(LF), FF.lastChild ? (FF.lastChild.nextSibling = LF, LF.previousSibling = FF.lastChild) : (FF.firstChild = LF, LF.previousSibling = null), FF.lastChild = LF, LF.nextSibling = null, LF.parentNode = FF, LF.parentElement = FF, LF.ownerDocument = FF.ownerDocument, LF
    }

    function rU(FF, LF, yF) {
      if (!yF) return NU(FF, LF);
      if (yF.parentNode !== FF) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return LF === yF || (LF.parentNode && LF.parentNode.removeChild(LF), LF.previousSibling = yF.previousSibling, yF.previousSibling = LF, LF.nextSibling = yF, LF.previousSibling ? LF.previousSibling.nextSibling = LF : FF.firstChild = LF, LF.parentElement = FF, LF.parentNode = FF, LF.ownerDocument = FF.ownerDocument), LF
    }

    function AU(FF, LF) {
      if (LF.parentNode !== FF) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return LF.previousSibling ? LF.previousSibling.nextSibling = LF.nextSibling : FF.firstChild = LF.nextSibling, LF.nextSibling ? LF.nextSibling.previousSibling = LF.previousSibling : FF.lastChild = LF.previousSibling, LF.previousSibling = null, LF.nextSibling = null, LF.parentElement = null, LF.parentNode = null, LF
    }
    var CU = (FF => (FF[FF.PLACEHOLDER = 0] = "PLACEHOLDER", FF[FF.ELEMENT_NODE = 1] = "ELEMENT_NODE", FF[FF.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", FF[FF.TEXT_NODE = 3] = "TEXT_NODE", FF[FF.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", FF[FF.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", FF[FF.ENTITY_NODE = 6] = "ENTITY_NODE", FF[FF.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", FF[FF.COMMENT_NODE = 8] = "COMMENT_NODE", FF[FF.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", FF[FF.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", FF[FF.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", FF))(CU || {});
    const JU = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      GU = {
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
    let eU = null;

    function bU(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF.mirror || LF.ownerDocument.mirror;
      FF = function(FF, LF, yF, EF) {
          var VF;
          yF.afterAppend && !eU && (eU = new WeakSet, setTimeout((() => {
            eU = null
          }), 0));
          if (!MU(FF, LF)) {
            const UF = QU(LF, yF.mirror, EF);
            null == (VF = FF.parentNode) || VF.replaceChild(UF, FF), FF = UF
          }
          switch (LF.RRNodeType) {
            case OV.Document:
              if (!wU(FF, LF, yF.mirror, EF)) {
                const VF = EF.getMeta(LF);
                VF && (yF.mirror.removeNodeFromMap(FF), FF.close(), FF.open(), yF.mirror.add(FF, VF), null == eU || eU.add(FF))
              }
              break;
            case OV.Element: {
              const VF = FF,
                UF = LF;
              switch (UF.tagName) {
                case "IFRAME": {
                  const VF = FF.contentDocument;
                  if (!VF) break;
                  bU(VF, LF.contentDocument, yF, EF);
                  break
                }
              }
              UF.shadowRoot && (VF.shadowRoot || VF.attachShadow({
                  mode: "open"
                }), vU(VF.shadowRoot, UF.shadowRoot, yF, EF)),
                function(FF, LF, yF) {
                  const EF = FF.attributes,
                    VF = LF.attributes;
                  for (const ZF in VF) {
                    const EF = VF[ZF],
                      pF = yF.getMeta(LF);
                    if ((null == pF ? void 0 : pF.isSVG) && JU[ZF]) FF.setAttributeNS(JU[ZF], ZF, EF);
                    else if ("CANVAS" === LF.tagName && "rr_dataURL" === ZF) {
                      const LF = document.createElement("img");
                      LF.src = EF, LF.onload = () => {
                        const yF = FF.getContext("2d");
                        yF && yF.drawImage(LF, 0, 0, LF.width, LF.height)
                      }
                    } else {
                      if ("IFRAME" === LF.tagName && "srcdoc" === ZF) continue;
                      try {
                        FF.setAttribute(ZF, EF)
                      } catch (UF) {
                        console.warn(UF)
                      }
                    }
                  }
                  for (const {
                      name: ZF
                    }
                    of Array.from(EF)) ZF in VF || FF.removeAttribute(ZF);
                  LF.scrollLeft && (FF.scrollLeft = LF.scrollLeft), LF.scrollTop && (FF.scrollTop = LF.scrollTop)
                }(VF, UF, EF);
              break
            }
          }
          return FF
        }(FF, LF, yF, EF), vU(FF, LF, yF, EF),
        function(FF, LF, yF) {
          var EF;
          switch (LF.RRNodeType) {
            case OV.Document: {
              const FF = LF.scrollData;
              FF && yF.applyScroll(FF, !0);
              break
            }
            case OV.Element: {
              const EF = FF,
                UF = LF;
              switch (UF.scrollData && yF.applyScroll(UF.scrollData, !0), UF.inputData && yF.applyInput(UF.inputData), UF.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const LF = FF,
                    yF = UF;
                  void 0 !== yF.paused && (yF.paused ? LF.pause() : LF.play()), void 0 !== yF.muted && (LF.muted = yF.muted), void 0 !== yF.volume && (LF.volume = yF.volume), void 0 !== yF.currentTime && (LF.currentTime = yF.currentTime), void 0 !== yF.playbackRate && (LF.playbackRate = yF.playbackRate), void 0 !== yF.loop && (LF.loop = yF.loop);
                  break
                }
                case "CANVAS": {
                  const VF = LF;
                  if (null !== VF.rr_dataURL) {
                    const FF = document.createElement("img");
                    FF.onload = () => {
                      const LF = EF.getContext("2d");
                      LF && LF.drawImage(FF, 0, 0, FF.width, FF.height)
                    }, FF.src = VF.rr_dataURL
                  }
                  VF.canvasMutations.forEach((LF => yF.applyCanvas(LF.event, LF.mutation, FF)));
                  break
                }
                case "STYLE": {
                  const FF = EF.sheet;
                  FF && LF.rules.forEach((LF => yF.applyStyleSheetMutation(LF, FF)));
                  break
                }
                case "DIALOG": {
                  const FF = EF,
                    LF = UF,
                    yF = FF.open,
                    ZF = FF.matches("dialog:modal"),
                    pF = LF.open,
                    uF = LF.isModal,
                    HF = ZF !== uF,
                    NF = yF !== pF;
                  if ((HF || yF && NF) && FF.close(), pF && (NF || HF)) try {
                    uF ? FF.showModal() : FF.show()
                  } catch (VF) {
                    console.warn(VF)
                  }
                  break
                }
              }
              break
            }
            case OV.Text:
            case OV.Comment:
            case OV.CDATA:
              FF.textContent !== LF.data && (FF.textContent = LF.data)
          }(null == eU ? void 0 : eU.has(FF)) && (eU.delete(FF), null == (EF = yF.afterAppend) || EF.call(yF, FF, yF.mirror.getId(FF)))
        }(FF, LF, yF)
    }

    function vU(FF, LF, yF, EF) {
      const VF = Array.from(FF.childNodes),
        UF = LF.childNodes;
      if (0 === VF.length && 0 === UF.length) return;
      let ZF, pF, uF = 0,
        HF = VF.length - 1,
        NF = 0,
        rF = UF.length - 1,
        AF = VF[uF],
        CF = VF[HF],
        JF = UF[NF],
        GF = UF[rF];
      for (; uF <= HF && NF <= rF;)
        if (void 0 === AF) AF = VF[++uF];
        else if (void 0 === CF) CF = VF[--HF];
      else if (wU(AF, JF, yF.mirror, EF)) AF = VF[++uF], JF = UF[++NF];
      else if (wU(CF, GF, yF.mirror, EF)) CF = VF[--HF], GF = UF[--rF];
      else if (wU(AF, GF, yF.mirror, EF)) {
        try {
          FF.insertBefore(AF, CF.nextSibling)
        } catch (vF) {
          console.warn(vF)
        }
        AF = VF[++uF], GF = UF[--rF]
      } else if (wU(CF, JF, yF.mirror, EF)) {
        try {
          FF.insertBefore(CF, AF)
        } catch (vF) {
          console.warn(vF)
        }
        CF = VF[--HF], JF = UF[++NF]
      } else {
        if (!ZF) {
          ZF = {};
          for (let FF = uF; FF <= HF; FF++) {
            const LF = VF[FF];
            LF && yF.mirror.hasNode(LF) && (ZF[yF.mirror.getId(LF)] = FF)
          }
        }
        pF = ZF[EF.getId(JF)];
        const LF = VF[pF];
        if (void 0 !== pF && LF && wU(LF, JF, yF.mirror, EF)) {
          try {
            FF.insertBefore(LF, AF)
          } catch (vF) {
            console.warn(vF)
          }
          VF[pF] = void 0
        } else {
          const LF = QU(JF, yF.mirror, EF);
          "#document" === FF.nodeName && AF && (LF.nodeType === LF.DOCUMENT_TYPE_NODE && AF.nodeType === AF.DOCUMENT_TYPE_NODE || LF.nodeType === LF.ELEMENT_NODE && AF.nodeType === AF.ELEMENT_NODE) && (FF.removeChild(AF), yF.mirror.removeNodeFromMap(AF), AF = VF[++uF]);
          try {
            FF.insertBefore(LF, AF || null)
          } catch (vF) {
            console.warn(vF)
          }
        }
        JF = UF[++NF]
      }
      if (uF > HF) {
        const LF = UF[rF + 1];
        let VF = null;
        for (LF && (VF = yF.mirror.Cz(EF.getId(LF))); NF <= rF; ++NF) {
          const LF = QU(UF[NF], yF.mirror, EF);
          try {
            FF.insertBefore(LF, VF)
          } catch (vF) {
            console.warn(vF)
          }
        }
      } else if (NF > rF)
        for (; uF <= HF; uF++) {
          const LF = VF[uF];
          if (LF && LF.parentNode === FF) try {
            FF.removeChild(LF), yF.mirror.removeNodeFromMap(LF)
          } catch (vF) {
            console.warn(vF)
          }
        }
      let eF = FF.firstChild,
        bF = LF.firstChild;
      for (; null !== eF && null !== bF;) bU(eF, bF, yF, EF), eF = eF.nextSibling, bF = bF.nextSibling
    }

    function QU(FF, LF, yF) {
      const EF = yF.getId(FF),
        VF = yF.getMeta(FF);
      let UF = null;
      if (EF > -1 && (UF = LF.Cz(EF)), null !== UF && MU(UF, FF)) return UF;
      switch (FF.RRNodeType) {
        case OV.Document:
          UF = new Document;
          break;
        case OV.DocumentType:
          UF = document.implementation.createDocumentType(FF.name, FF.publicId, FF.systemId);
          break;
        case OV.Element: {
          let LF = FF.tagName.toLowerCase();
          LF = GU[LF] || LF, UF = VF && "isSVG" in VF && (null == VF ? void 0 : VF.isSVG) ? document.createElementNS(JU.svg, LF) : document.createElement(FF.tagName);
          break
        }
        case OV.Text:
          UF = document.createTextNode(FF.data);
          break;
        case OV.Comment:
          UF = document.createComment(FF.data);
          break;
        case OV.CDATA:
          UF = document.createCDATASection(FF.data)
      }
      VF && LF.add(UF, {
        ...VF
      });
      try {
        null == eU || eU.add(UF)
      } catch (ZF) {}
      return UF
    }

    function MU(FF, LF) {
      return FF.nodeType === LF.nodeType && (FF.nodeType !== FF.ELEMENT_NODE || FF.tagName.toUpperCase() === LF.tagName)
    }

    function wU(FF, LF, yF, EF) {
      const VF = yF.getId(FF),
        UF = EF.getId(LF);
      return -1 !== VF && VF === UF && MU(FF, LF)
    }
    class aU extends LU {
      constructor(FF) {
        super(), ZE(this, "UNSERIALIZED_STARTING_ID", -2), ZE(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), ZE(this, "mirror", new KU), ZE(this, "scrollData", null), FF && (this.mirror = FF)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(FF, LF, yF) {
        return new aU
      }
      createDocumentType(FF, LF, yF) {
        const EF = new RU(FF, LF, yF);
        return EF.ownerDocument = this, EF
      }
      createElement(FF) {
        const LF = FF.toUpperCase();
        let yF;
        switch (LF) {
          case "AUDIO":
          case "VIDEO":
            yF = new gU(LF);
            break;
          case "IFRAME":
            yF = new kU(LF, this.mirror);
            break;
          case "CANVAS":
            yF = new tU(LF);
            break;
          case "STYLE":
            yF = new XU(LF);
            break;
          case "DIALOG":
            yF = new fU(LF);
            break;
          default:
            yF = new qU(LF)
        }
        return yF.ownerDocument = this, yF
      }
      createComment(FF) {
        const LF = new nU(FF);
        return LF.ownerDocument = this, LF
      }
      createCDATASection(FF) {
        const LF = new IU(FF);
        return LF.ownerDocument = this, LF
      }
      createTextNode(FF) {
        const LF = new PU(FF);
        return LF.ownerDocument = this, LF
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const RU = yU;
    class qU extends EU {
      constructor() {
        super(...arguments), ZE(this, "inputData", null), ZE(this, "scrollData", null)
      }
    }
    class gU extends VU {}
    class fU extends UU {}
    class tU extends qU {
      constructor() {
        super(...arguments), ZE(this, "rr_dataURL", null), ZE(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class XU extends qU {
      constructor() {
        super(...arguments), ZE(this, "rules", [])
      }
    }
    class kU extends qU {
      constructor(FF, LF) {
        super(FF), ZE(this, "contentDocument", new aU), this.contentDocument.mirror = LF
      }
    }
    const PU = ZU,
      nU = pU,
      IU = uU;

    function DU(FF, LF, yF, EF) {
      let VF;
      switch (FF.nodeType) {
        case CU.DOCUMENT_NODE:
          EF && "IFRAME" === EF.nodeName ? VF = EF.contentDocument : (VF = LF, VF.compatMode = FF.compatMode);
          break;
        case CU.DOCUMENT_TYPE_NODE: {
          const yF = FF;
          VF = LF.createDocumentType(yF.name, yF.publicId, yF.systemId);
          break
        }
        case CU.ELEMENT_NODE: {
          const yF = FF,
            EF = (UF = yF) instanceof HTMLFormElement ? "FORM" : UF.tagName.toUpperCase();
          VF = LF.createElement(EF);
          const ZF = VF;
          for (const {
              name: FF,
              value: LF
            }
            of Array.from(yF.attributes)) ZF.attributes[FF] = LF;
          yF.scrollLeft && (ZF.scrollLeft = yF.scrollLeft), yF.scrollTop && (ZF.scrollTop = yF.scrollTop);
          break
        }
        case CU.TEXT_NODE:
          VF = LF.createTextNode(FF.textContent || "");
          break;
        case CU.CDATA_SECTION_NODE:
          VF = LF.createCDATASection(FF.data);
          break;
        case CU.COMMENT_NODE:
          VF = LF.createComment(FF.textContent || "");
          break;
        case CU.DOCUMENT_FRAGMENT_NODE:
          VF = EF.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var UF;
      let ZF = yF.getMeta(FF);
      return LF instanceof aU && (ZF || (ZF = cU(VF, LF.unserializedId), yF.add(FF, ZF)), LF.mirror.add(VF, {
        ...ZF
      })), VF
    }

    function WU(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new HE,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new aU;
      return function FF(EF, VF) {
        const UF = DU(EF, yF, LF, VF);
        if (null !== UF)
          if ("IFRAME" !== (null == VF ? void 0 : VF.nodeName) && EF.nodeType !== CU.DOCUMENT_FRAGMENT_NODE && (null == VF || VF.appendChild(UF), UF.parentNode = VF, UF.parentElement = VF), "IFRAME" === EF.nodeName) {
            const LF = EF.contentDocument;
            LF && FF(LF, UF)
          } else EF.nodeType !== CU.DOCUMENT_NODE && EF.nodeType !== CU.ELEMENT_NODE && EF.nodeType !== CU.DOCUMENT_FRAGMENT_NODE || (EF.nodeType === CU.ELEMENT_NODE && EF.shadowRoot && FF(EF.shadowRoot, UF), EF.childNodes.forEach((LF => FF(LF, UF))))
      }(FF, null), yF
    }
    class KU {
      constructor() {
        ZE(this, "idNodeMap", new Map), ZE(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var LF;
        if (!FF) return -1;
        return (null == (LF = this.getMeta(FF)) ? void 0 : LF.id) ?? -1
      }
      Cz(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const LF = this.getId(FF);
        this.idNodeMap.delete(LF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, LF) {
        const yF = LF.id;
        this.idNodeMap.set(yF, FF), this.nodeMetaMap.set(FF, LF)
      }
      replace(FF, LF) {
        const yF = this.Cz(FF);
        if (yF) {
          const FF = this.nodeMetaMap.get(yF);
          FF && this.nodeMetaMap.set(LF, FF)
        }
        this.idNodeMap.set(FF, LF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function cU(FF, LF) {
      switch (FF.RRNodeType) {
        case OV.Document:
          return {
            id: LF, type: FF.RRNodeType, childNodes: []
          };
        case OV.DocumentType: {
          const yF = FF;
          return {
            id: LF,
            type: FF.RRNodeType,
            name: yF.name,
            publicId: yF.publicId,
            systemId: yF.systemId
          }
        }
        case OV.Element:
          return {
            id: LF, type: FF.RRNodeType, tagName: FF.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case OV.Text:
        case OV.Comment:
          return {
            id: LF, type: FF.RRNodeType, textContent: FF.textContent || ""
          };
        case OV.CDATA:
          return {
            id: LF, type: FF.RRNodeType, textContent: ""
          }
      }
    }
    const mU = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      hU = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      zU = {},
      BU = {};

    function oU(FF) {
      if (zU[FF]) return zU[FF];
      const LF = globalThis[FF],
        yF = LF.prototype,
        EF = FF in mU ? mU[FF] : void 0,
        VF = Boolean(EF && EF.every((FF => {
          var LF, EF;
          return Boolean(null == (EF = null == (LF = Object.getOwnPropertyDescriptor(yF, FF)) ? void 0 : LF.get) ? void 0 : EF.toString().includes("[native code]"))
        }))),
        UF = FF in hU ? hU[FF] : void 0,
        ZF = Boolean(UF && UF.every((FF => {
          var LF;
          return "function" === typeof yF[FF] && (null == (LF = yF[FF]) ? void 0 : LF.toString().includes("[native code]"))
        })));
      if (VF && ZF && !globalThis.Zone) return zU[FF] = LF.prototype, LF.prototype;
      try {
        const EF = document.createElement("iframe");
        EF.style.display = "none", document.body.appendChild(EF);
        const VF = EF.contentWindow;
        if (!VF) return LF.prototype;
        const UF = VF[FF].prototype;
        if (!UF) return EF.remove(), yF;
        const ZF = navigator.userAgent;
        return ZF.includes("Safari") && !ZF.includes("Chrome") ? (EF.classList.add("rr-block"), EF.setAttribute("__rrwebUntaintedMutationObserver", ""), BU[FF] = () => EF.remove()) : EF.remove(), zU[FF] = UF
      } catch {
        return yF
      }
    }
    const sU = {};

    function SU(FF, LF, yF) {
      var EF, VF;
      const UF = null == (EF = sU[FF]) ? void 0 : EF[yF];
      if (UF) return UF.call(LF);
      const ZF = oU(FF),
        pF = null == (VF = Object.getOwnPropertyDescriptor(ZF, yF)) ? void 0 : VF.get;
      return pF ? ((sU[FF] || (sU[FF] = {}))[yF] = pF, pF.call(LF)) : LF[yF]
    }
    const lU = {};

    function OU(FF, LF, yF) {
      const EF = `${FF}.${String(yF)}`;
      if (lU[EF]) return lU[EF].bind(LF);
      const VF = oU(FF)[yF];
      return "function" !== typeof VF ? LF[yF] : (lU[EF] = VF, VF.bind(LF))
    }

    function jU() {
      return [oU("MutationObserver").constructor, BU.MutationObserver ?? (() => {})]
    }
    let YU = Date.now;

    function xU(FF, LF, yF) {
      try {
        if (!(LF in FF)) return () => {};
        const EF = FF[LF],
          VF = yF(EF);
        return "function" === typeof VF && (VF.prototype = VF.prototype || {}, Object.defineProperties(VF, {
          __rrweb_original__: {
            enumerable: !1,
            value: EF
          }
        })), FF[LF] = VF, () => {
          FF[LF] = EF
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (YU = () => (new Date).getTime());
    const TU = {
      ownerDocument: function(FF) {
        return SU("Node", FF, "ownerDocument")
      },
      childNodes: function(FF) {
        return SU("Node", FF, "childNodes")
      },
      parentNode: function(FF) {
        return SU("Node", FF, "parentNode")
      },
      parentElement: function(FF) {
        return SU("Node", FF, "parentElement")
      },
      textContent: function(FF) {
        return SU("Node", FF, "textContent")
      },
      firstChild: function(FF) {
        return SU("Node", FF, "firstChild")
      },
      lastChild: function(FF) {
        return SU("Node", FF, "lastChild")
      },
      nextSibling: function(FF) {
        return SU("Node", FF, "nextSibling")
      },
      previousSibling: function(FF) {
        return SU("Node", FF, "previousSibling")
      },
      contains: function(FF, LF) {
        return OU("Node", FF, "contains")(LF)
      },
      getRootNode: function(FF) {
        return OU("Node", FF, "getRootNode")()
      },
      host: function(FF) {
        return FF && "host" in FF ? SU("ShadowRoot", FF, "host") : null
      },
      styleSheets: function(FF) {
        return FF.styleSheets
      },
      shadowRoot: function(FF) {
        return FF && "shadowRoot" in FF ? SU("Element", FF, "shadowRoot") : null
      },
      querySelector: function(FF, LF) {
        return SU("Element", FF, "querySelector")(LF)
      },
      querySelectorAll: function(FF, LF) {
        return SU("Element", FF, "querySelectorAll")(LF)
      },
      nowTimestamp: YU,
      mutationObserverCtor: jU,
      patch: xU
    };

    function iU(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const EF = {
        capture: !0,
        passive: !0
      };
      return yF.addEventListener(FF, LF, EF), () => yF.removeEventListener(FF, LF, EF)
    }
    const dU = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let FZ = {
      map: {},
      getId: () => (console.error(dU), -1),
      Cz: () => (console.error(dU), null),
      removeNodeFromMap() {
        console.error(dU)
      },
      has: () => (console.error(dU), !1),
      reset() {
        console.error(dU)
      }
    };

    function LZ(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        EF = null,
        VF = 0;
      return function() {
        for (var UF = arguments.length, ZF = new Array(UF), pF = 0; pF < UF; pF++) ZF[pF] = arguments[pF];
        const uF = Date.now();
        VF || !1 !== yF.leading || (VF = uF);
        const HF = LF - (uF - VF),
          NF = this;
        HF <= 0 || HF > LF ? (EF && (clearTimeout(EF), EF = null), VF = uF, FF.apply(NF, ZF)) : EF || !1 === yF.trailing || (EF = setTimeout((() => {
          VF = !1 === yF.leading ? 0 : Date.now(), EF = null, FF.apply(NF, ZF)
        }), HF))
      }
    }

    function yZ(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const UF = VF.Object.getOwnPropertyDescriptor(FF, LF);
      return VF.Object.defineProperty(FF, LF, EF ? yF : {
        set(FF) {
          setTimeout((() => {
            yF.set.call(this, FF)
          }), 0), UF && UF.set && UF.set.call(this, FF)
        }
      }), () => yZ(FF, LF, UF || {}, !0)
    }

    function EZ(FF) {
      var LF, yF, EF, VF;
      const UF = FF.document;
      return {
        left: UF.scrollingElement ? UF.scrollingElement.scrollLeft : void 0 !== FF.pageXOffset ? FF.pageXOffset : UF.documentElement.scrollLeft || (null == UF ? void 0 : UF.body) && (null == (LF = TU.parentElement(UF.body)) ? void 0 : LF.scrollLeft) || (null == (yF = null == UF ? void 0 : UF.body) ? void 0 : yF.scrollLeft) || 0,
        top: UF.scrollingElement ? UF.scrollingElement.scrollTop : void 0 !== FF.pageYOffset ? FF.pageYOffset : (null == UF ? void 0 : UF.documentElement.scrollTop) || (null == UF ? void 0 : UF.body) && (null == (EF = TU.parentElement(UF.body)) ? void 0 : EF.scrollTop) || (null == (VF = null == UF ? void 0 : UF.body) ? void 0 : VF.scrollTop) || 0
      }
    }

    function VZ() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function UZ() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function ZZ(FF) {
      if (!FF) return null;
      return FF.nodeType === FF.ELEMENT_NODE ? FF : TU.parentElement(FF)
    }

    function pZ(FF, LF, yF, EF) {
      if (!FF) return !1;
      const VF = ZZ(FF);
      if (!VF) return !1;
      try {
        if ("string" === typeof LF) {
          if (VF.classList.contains(LF)) return !0;
          if (EF && null !== VF.closest("." + LF)) return !0
        } else if (EL(VF, LF, EF)) return !0
      } catch (UF) {}
      if (yF) {
        if (VF.matches(yF)) return !0;
        if (EF && null !== VF.closest(yF)) return !0
      }
      return !1
    }

    function uZ(FF, LF) {
      return -1 !== LF.getId(FF)
    }

    function HZ(FF, LF, yF) {
      return !("TITLE" !== FF.tagName || !yF.headTitleMutations) || -2 === LF.getId(FF)
    }

    function NZ(FF, LF) {
      if (wF(FF)) return !1;
      const yF = LF.getId(FF);
      if (!LF.has(yF)) return !0;
      const EF = TU.parentNode(FF);
      return (!EF || EF.nodeType !== FF.DOCUMENT_NODE) && (!EF || NZ(EF, LF))
    }

    function rZ(FF) {
      return Boolean(FF.changedTouches)
    }

    function AZ() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in FF && !FF.NodeList.prototype.forEach && (FF.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in FF && !FF.DOMTokenList.prototype.forEach && (FF.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function CZ(FF) {
      const LF = {},
        yF = (FF, yF) => {
          const EF = {
            value: FF,
            parent: yF,
            children: []
          };
          return LF[FF.node.id] = EF, EF
        },
        EF = [];
      for (const VF of FF) {
        const {
          nextId: FF,
          parentId: UF
        } = VF;
        if (FF && FF in LF) {
          const UF = LF[FF];
          if (UF.parent) {
            const FF = UF.parent.children.indexOf(UF);
            UF.parent.children.splice(FF, 0, yF(VF, UF.parent))
          } else {
            const FF = EF.indexOf(UF);
            EF.splice(FF, 0, yF(VF, null))
          }
        } else if (UF in LF) {
          const FF = LF[UF];
          FF.children.push(yF(VF, FF))
        } else EF.push(yF(VF, null))
      }
      return EF
    }

    function JZ(FF, LF) {
      LF(FF.value);
      for (let yF = FF.children.length - 1; yF >= 0; yF--) JZ(FF.children[yF], LF)
    }

    function GZ(FF, LF) {
      return Boolean("IFRAME" === FF.nodeName && LF.getMeta(FF))
    }

    function eZ(FF, LF) {
      return Boolean("LINK" === FF.nodeName && FF.nodeType === FF.ELEMENT_NODE && FF.getAttribute && "stylesheet" === FF.getAttribute("rel") && LF.getMeta(FF))
    }

    function bZ(FF, LF) {
      var yF, EF;
      const VF = null == (EF = null == (yF = FF.ownerDocument) ? void 0 : yF.defaultView) ? void 0 : EF.frameElement;
      if (!VF || VF === LF) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const UF = VF.getBoundingClientRect(),
        ZF = bZ(VF, LF),
        pF = UF.height / VF.clientHeight;
      return {
        x: UF.x * ZF.relativeScale + ZF.x,
        y: UF.y * ZF.relativeScale + ZF.y,
        relativeScale: pF,
        absoluteScale: ZF.absoluteScale * pF
      }
    }

    function vZ(FF) {
      return !!FF && (FF instanceof FU && "shadowRoot" in FF ? Boolean(FF.shadowRoot) : Boolean(TU.shadowRoot(FF)))
    }

    function QZ(FF, LF) {
      const yF = null == FF ? void 0 : FF[LF[0]];
      return yF ? 1 === LF.length ? yF : QZ(yF.cssRules, LF.slice(1)) : null
    }

    function MZ(FF) {
      const LF = [...FF],
        yF = LF.pop();
      return {
        positions: LF,
        index: yF
      }
    }

    function wZ(FF) {
      const LF = new Set,
        yF = [];
      for (let EF = FF.length; EF--;) {
        const VF = FF[EF];
        LF.has(VF.id) || (yF.push(VF), LF.add(VF.id))
      }
      return yF
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (FZ = new Proxy(FZ, {
      get: (FF, LF, yF) => ("map" === LF && console.error(dU), Reflect.get(FF, LF, yF))
    }));
    class aZ {
      constructor() {
        UF(this, "id", 1), UF(this, "styleIDMap", new WeakMap), UF(this, "idStyleMap", new Map)
      }
      getId(FF) {
        return this.styleIDMap.get(FF) ?? -1
      }
      has(FF) {
        return this.styleIDMap.has(FF)
      }
      add(FF, LF) {
        if (this.has(FF)) return this.getId(FF);
        let yF;
        return yF = void 0 === LF ? this.id++ : LF, this.styleIDMap.set(FF, yF), this.idStyleMap.set(yF, FF), yF
      }
      getStyle(FF) {
        return this.idStyleMap.get(FF) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function RZ(FF) {
      var LF;
      let yF = null;
      return "getRootNode" in FF && (null == (LF = TU.getRootNode(FF)) ? void 0 : LF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && TU.host(TU.getRootNode(FF)) && (yF = TU.host(TU.getRootNode(FF))), yF
    }

    function qZ(FF) {
      let LF, yF = FF;
      for (; LF = RZ(yF);) yF = LF;
      return yF
    }

    function gZ(FF) {
      const LF = TU.ownerDocument(FF);
      if (!LF) return !1;
      const yF = qZ(FF);
      return TU.contains(LF, yF)
    }

    function fZ(FF) {
      const LF = TU.ownerDocument(FF);
      return !!LF && (TU.contains(LF, FF) || gZ(FF))
    }
    Symbol.toStringTag;
    var tZ = (FF => (FF[FF.DomContentLoaded = 0] = "DomContentLoaded", FF[FF.Load = 1] = "Load", FF[FF.FullSnapshot = 2] = "FullSnapshot", FF[FF.IncrementalSnapshot = 3] = "IncrementalSnapshot", FF[FF.Meta = 4] = "Meta", FF[FF.Custom = 5] = "Custom", FF[FF.Plugin = 6] = "Plugin", FF[FF.Asset = 7] = "Asset", FF))(tZ || {}),
      XZ = (FF => (FF[FF.Mutation = 0] = "Mutation", FF[FF.MouseMove = 1] = "MouseMove", FF[FF.MouseInteraction = 2] = "MouseInteraction", FF[FF.Scroll = 3] = "Scroll", FF[FF.ViewportResize = 4] = "ViewportResize", FF[FF.Input = 5] = "Input", FF[FF.TouchMove = 6] = "TouchMove", FF[FF.MediaInteraction = 7] = "MediaInteraction", FF[FF.StyleSheetRule = 8] = "StyleSheetRule", FF[FF.CanvasMutation = 9] = "CanvasMutation", FF[FF.Font = 10] = "Font", FF[FF.Log = 11] = "Log", FF[FF.Drag = 12] = "Drag", FF[FF.StyleDeclaration = 13] = "StyleDeclaration", FF[FF.Selection = 14] = "Selection", FF[FF.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", FF[FF.CustomElement = 16] = "CustomElement", FF))(XZ || {}),
      kZ = (FF => (FF[FF.MouseUp = 0] = "MouseUp", FF[FF.MouseDown = 1] = "MouseDown", FF[FF.Click = 2] = "Click", FF[FF.ContextMenu = 3] = "ContextMenu", FF[FF.DblClick = 4] = "DblClick", FF[FF.Focus = 5] = "Focus", FF[FF.Blur = 6] = "Blur", FF[FF.TouchStart = 7] = "TouchStart", FF[FF.TouchMove_Departed = 8] = "TouchMove_Departed", FF[FF.TouchEnd = 9] = "TouchEnd", FF[FF.TouchCancel = 10] = "TouchCancel", FF))(kZ || {}),
      PZ = (FF => (FF[FF.Mouse = 0] = "Mouse", FF[FF.Pen = 1] = "Pen", FF[FF.Touch = 2] = "Touch", FF))(PZ || {}),
      nZ = (FF => (FF[FF["2D"] = 0] = "2D", FF[FF.WebGL = 1] = "WebGL", FF[FF.WebGL2 = 2] = "WebGL2", FF))(nZ || {}),
      IZ = (FF => (FF[FF.Play = 0] = "Play", FF[FF.Pause = 1] = "Pause", FF[FF.Seeked = 2] = "Seeked", FF[FF.VolumeChange = 3] = "VolumeChange", FF[FF.RateChange = 4] = "RateChange", FF))(IZ || {}),
      DZ = (FF => (FF.Start = "start", FF.Pause = "pause", FF.Resume = "resume", FF.Resize = "resize", FF.Finish = "finish", FF.FullsnapshotRebuilded = "fullsnapshot-rebuilded", FF.LoadStylesheetStart = "load-stylesheet-start", FF.LoadStylesheetEnd = "load-stylesheet-end", FF.SkipStart = "skip-start", FF.SkipEnd = "skip-end", FF.MouseInteraction = "mouse-interaction", FF.EventCast = "event-cast", FF.CustomEvent = "custom-event", FF.Flush = "flush", FF.StateChange = "state-change", FF.PlayBack = "play-back", FF.Destroy = "destroy", FF))(DZ || {}),
      WZ = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(WZ || {});
    const KZ = (FF, LF) => `${FF}@${LF}`;
    class cZ {
      constructor() {
        UF(this, "frozen", !1), UF(this, "locked", !1), UF(this, "texts", []), UF(this, "attributes", []), UF(this, "attributeMap", new WeakMap), UF(this, "removes", []), UF(this, "mapRemoves", []), UF(this, "movedMap", {}), UF(this, "addedSet", new Set), UF(this, "movedSet", new Set), UF(this, "droppedSet", new Set), UF(this, "removesSubTreeCache", new Set), UF(this, "mutationCb"), UF(this, "blockClass"), UF(this, "blockSelector"), UF(this, "maskTextClass"), UF(this, "maskTextSelector"), UF(this, "inlineStylesheet"), UF(this, "maskInputOptions"), UF(this, "maskTextFn"), UF(this, "maskInputFn"), UF(this, "keepIframeSrcFn"), UF(this, "recordCanvas"), UF(this, "inlineImages"), UF(this, "slimDOMOptions"), UF(this, "dataURLOptions"), UF(this, "doc"), UF(this, "mirror"), UF(this, "iframeManager"), UF(this, "stylesheetManager"), UF(this, "shadowDomManager"), UF(this, "canvasManager"), UF(this, "processedNodeManager"), UF(this, "unattachedDoc"), UF(this, "processMutations", (FF => {
          FF.forEach(this.processMutation), this.emit()
        })), UF(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const FF = [],
            LF = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const rF of this.movedSet) {
            const FF = TU.parentNode(rF);
            this.removesSubTreeCache.has(FF) && !this.movedSet.has(FF) || this.addedSet.add(rF)
          }
          let yF = null,
            EF = null,
            VF = -1,
            UF = null,
            ZF = !1;
          const pF = new Set,
            uF = this.addedSet.values();
          let HF = uF.next();
          for (; this.addedSet.size;) {
            if (null !== yF && this.addedSet.has(TU.previousSibling(yF))) UF = yF, yF = TU.previousSibling(yF);
            else {
              for (this.addedSet.has(HF.value) || (HF = uF.next()), yF = HF.value; EF = TU.parentNode(yF), this.addedSet.has(EF);) yF = EF;
              if (pF.has(EF)) EF = null;
              else if (EF) {
                if (fZ(EF) ? (ZF = hZ(this.droppedSet, EF) || this.removesSubTreeCache.has(EF), ZF && hZ(this.movedSet, yF) && (ZF = !1)) : ZF = !0, this.addedSet.has(TU.lastChild(EF))) yF = TU.lastChild(EF), UF = null;
                else
                  for (; UF = TU.nextSibling(yF), this.addedSet.has(UF);) yF = UF;
                if (VF = wF(EF) ? this.mirror.getId(RZ(yF)) : this.mirror.getId(EF), -1 === VF && EF.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const FF = TU.host(EF);
                  VF = this.mirror.getId(FF)
                }
              }
            }
            if (this.addedSet.delete(yF), !EF || -1 === VF) {
              pF.add(yF);
              continue
            }
            if (ZF) {
              this.droppedSet.add(yF);
              continue
            }
            let NF = !1;
            if (yF.nodeType === Node.TEXT_NODE) {
              const FF = EF.tagName;
              if ("TEXTAREA" === FF) continue;
              "STYLE" === FF && LF.has(VF) && (NF = !0)
            }
            let rF = UF ? this.mirror.getId(UF) : null;
            for (; - 2 === rF;) UF = UF && TU.nextSibling(UF), rF = UF && this.mirror.getId(UF);
            if (-1 === rF) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", UF), yF = null;
              continue
            }
            const AF = uL(yF, {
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
              onSerialize: FF => {
                GZ(FF, this.mirror) && this.iframeManager.addIframe(FF), eZ(FF, this.mirror) && this.stylesheetManager.trackLinkElement(FF), vZ(yF) && this.shadowDomManager.addShadowRoot(TU.shadowRoot(yF), this.doc)
              },
              onIframeLoad: (FF, LF) => {
                this.iframeManager.attachIframe(FF, LF), this.shadowDomManager.observeAttachShadow(FF)
              },
              onStylesheetLoad: (FF, LF) => {
                this.stylesheetManager.attachLinkElement(FF, LF)
              },
              cssCaptured: NF
            });
            AF && (FF.push({
              parentId: VF,
              nextId: rF,
              node: AF
            }), LF.add(AF.id))
          }
          const NF = {
            texts: this.texts.map((FF => {
              const LF = FF.node,
                yF = TU.parentNode(LF);
              return yF && "TEXTAREA" === yF.tagName && this.genTextAreaValueMutation(yF), {
                id: this.mirror.getId(LF),
                value: FF.value
              }
            })).filter((FF => !LF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
            attributes: this.attributes.map((FF => {
              const {
                attributes: LF
              } = FF;
              if ("string" === typeof LF.style) {
                const yF = JSON.stringify(FF.styleDiff),
                  EF = JSON.stringify(FF._unchangedStyles);
                yF.length < LF.style.length && (yF + EF).split("var(").length === LF.style.split("var(").length && (LF.style = FF.styleDiff)
              }
              return {
                id: this.mirror.getId(FF.node),
                attributes: LF
              }
            })).filter((FF => !LF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
            removes: this.removes,
            adds: FF
          };
          (NF.texts.length || NF.attributes.length || NF.removes.length || NF.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(NF))
        })), UF(this, "genTextAreaValueMutation", (FF => {
          let LF = this.attributeMap.get(FF);
          LF || (LF = {
            node: FF,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(LF), this.attributeMap.set(FF, LF));
          const yF = Array.from(TU.childNodes(FF), (FF => TU.textContent(FF) || "")).join("");
          LF.attributes.value = tF({
            element: FF,
            maskInputOptions: this.maskInputOptions,
            tagName: FF.tagName,
            type: PF(FF),
            value: yF,
            maskInputFn: this.maskInputFn
          })
        })), UF(this, "processMutation", (FF => {
          if (!HZ(FF.target, this.mirror, this.slimDOMOptions)) switch (FF.type) {
            case "characterData": {
              const LF = TU.textContent(FF.target);
              pZ(FF.target, this.blockClass, this.blockSelector, !1) || LF === FF.oldValue || this.texts.push({
                value: VL(FF.target, this.maskTextClass, this.maskTextSelector, !0) && LF ? this.maskTextFn ? this.maskTextFn(LF, ZZ(FF.target)) : LF.replace(/[\S]/g, "*") : LF,
                node: FF.target
              });
              break
            }
            case "attributes": {
              const yF = FF.target,
                EF = XF(yF.tagName);
              let VF = FF.attributeName,
                UF = FF.target.getAttribute(VF);
              if ("value" === VF) {
                const FF = PF(yF);
                UF = tF({
                  element: yF,
                  maskInputOptions: this.maskInputOptions,
                  tagName: yF.tagName,
                  type: FF,
                  value: UF,
                  maskInputFn: this.maskInputFn
                })
              }
              if (pZ(FF.target, this.blockClass, this.blockSelector, !1) || UF === FF.oldValue) return;
              let ZF = this.attributeMap.get(FF.target);
              if ("iframe" === EF && "src" === VF && !this.keepIframeSrcFn(UF)) {
                if (yF.contentDocument) return;
                VF = "rr_src"
              }
              if (ZF || (ZF = {
                  node: FF.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(ZF), this.attributeMap.set(FF.target, ZF)), "type" === VF && "input" === EF && "password" === (FF.oldValue || "").toLowerCase() && yF.setAttribute("data-rr-is-password", "true"), !yL(EF, VF))
                if (ZF.attributes[VF] = LL(this.doc, EF, XF(VF), UF), "style" === VF) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (LF) {
                    this.unattachedDoc = this.doc
                  }
                  const EF = this.unattachedDoc.createElement("span");
                  FF.oldValue && EF.setAttribute("style", FF.oldValue);
                  for (const FF of Array.from(yF.style)) {
                    const LF = yF.style.getPropertyValue(FF),
                      VF = yF.style.getPropertyPriority(FF);
                    LF !== EF.style.getPropertyValue(FF) || VF !== EF.style.getPropertyPriority(FF) ? ZF.styleDiff[FF] = "" === VF ? LF : [LF, VF] : ZF._unchangedStyles[FF] = [LF, VF]
                  }
                  for (const FF of Array.from(EF.style)) "" === yF.style.getPropertyValue(FF) && (ZF.styleDiff[FF] = !1)
                } else "open" === VF && "DIALOG" === yF.tagName && (yF.matches("dialog:modal") ? ZF.attributes.rr_open_mode = "modal" : ZF.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (pZ(FF.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === FF.target.tagName) return void this.genTextAreaValueMutation(FF.target);
              FF.addedNodes.forEach((LF => this.genAdds(LF, FF.target))), FF.removedNodes.forEach((LF => {
                const yF = this.mirror.getId(LF),
                  EF = wF(FF.target) ? this.mirror.getId(TU.host(FF.target)) : this.mirror.getId(FF.target);
                pZ(FF.target, this.blockClass, this.blockSelector, !1) || HZ(LF, this.mirror, this.slimDOMOptions) || !uZ(LF, this.mirror) || (this.addedSet.has(LF) ? (mZ(this.addedSet, LF), this.droppedSet.add(LF)) : this.addedSet.has(FF.target) && -1 === yF || NZ(FF.target, this.mirror) || (this.movedSet.has(LF) && this.movedMap[KZ(yF, EF)] ? mZ(this.movedSet, LF) : (this.removes.push({
                  parentId: EF,
                  id: yF,
                  isShadow: !(!wF(FF.target) || !aF(FF.target)) || void 0
                }), function(FF, LF) {
                  const yF = [FF];
                  for (; yF.length;) {
                    const FF = yF.pop();
                    LF.has(FF) || (LF.add(FF), TU.childNodes(FF).forEach((FF => yF.push(FF))))
                  }
                }(LF, this.removesSubTreeCache))), this.mapRemoves.push(LF))
              }))
          }
        })), UF(this, "genAdds", ((FF, LF) => {
          if (!this.processedNodeManager.inOtherBuffer(FF, this) && !this.addedSet.has(FF) && !this.movedSet.has(FF)) {
            if (this.mirror.hasNode(FF)) {
              if (HZ(FF, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(FF);
              let yF = null;
              LF && this.mirror.hasNode(LF) && (yF = this.mirror.getId(LF)), yF && -1 !== yF && (this.movedMap[KZ(this.mirror.getId(FF), yF)] = !0)
            } else this.addedSet.add(FF), this.droppedSet.delete(FF);
            pZ(FF, this.blockClass, this.blockSelector, !1) || (TU.childNodes(FF).forEach((FF => this.genAdds(FF))), vZ(FF) && TU.childNodes(TU.shadowRoot(FF)).forEach((LF => {
              this.processedNodeManager.add(LF, this), this.genAdds(LF, FF)
            })))
          }
        }))
      }
      init(FF) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((LF => {
          this[LF] = FF[LF]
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

    function mZ(FF, LF) {
      FF.delete(LF), TU.childNodes(LF).forEach((LF => mZ(FF, LF)))
    }

    function hZ(FF, LF) {
      return 0 !== FF.size && zZ(FF, LF)
    }

    function zZ(FF, LF) {
      if (FF.has(LF)) return !0;
      const yF = TU.parentNode(LF);
      return !!yF && zZ(FF, yF)
    }
    let BZ;
    const oZ = FF => {
        if (!BZ) return FF;
        return function() {
          try {
            return FF(...arguments)
          } catch (LF) {
            if (BZ && !0 === BZ(LF)) return;
            throw LF
          }
        }
      },
      sZ = [];

    function SZ(FF) {
      try {
        if ("composedPath" in FF) {
          const LF = FF.composedPath();
          if (LF.length) return LF[0]
        } else if ("path" in FF && FF.path.length) return FF.path[0]
      } catch {}
      return FF && FF.target
    }

    function lZ(FF, LF) {
      const yF = new cZ;
      sZ.push(yF), yF.init(FF);
      const [EF, VF] = jU(), UF = new EF(oZ(yF.processMutations.bind(yF)));
      return UF.observe(LF, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [UF, VF]
    }

    function OZ(FF) {
      let {
        mouseInteractionCb: LF,
        doc: yF,
        mirror: EF,
        blockClass: VF,
        blockSelector: UF,
        sampling: ZF
      } = FF;
      if (!1 === ZF.mouseInteraction) return () => {};
      const pF = !0 === ZF.mouseInteraction || void 0 === ZF.mouseInteraction ? {} : ZF.mouseInteraction,
        uF = [];
      let HF = null;
      return Object.keys(kZ).filter((FF => Number.isNaN(Number(FF)) && !FF.endsWith("_Departed") && !1 !== pF[FF])).forEach((FF => {
        let ZF = XF(FF);
        const pF = (FF => yF => {
          const ZF = SZ(yF);
          if (pZ(ZF, VF, UF, !0)) return;
          let pF = null,
            uF = FF;
          if ("pointerType" in yF) {
            switch (yF.pointerType) {
              case "mouse":
                pF = PZ.Mouse;
                break;
              case "touch":
                pF = PZ.Touch;
                break;
              case "pen":
                pF = PZ.Pen
            }
            pF === PZ.Touch ? kZ[FF] === kZ.MouseDown ? uF = "TouchStart" : kZ[FF] === kZ.MouseUp && (uF = "TouchEnd") : PZ.Pen
          } else rZ(yF) && (pF = PZ.Touch);
          null !== pF ? (HF = pF, (uF.startsWith("Touch") && pF === PZ.Touch || uF.startsWith("Mouse") && pF === PZ.Mouse) && (pF = null)) : kZ[FF] === kZ.Click && (pF = HF, HF = null);
          const NF = rZ(yF) ? yF.changedTouches[0] : yF;
          if (!NF) return;
          const rF = EF.getId(ZF),
            {
              clientX: AF,
              clientY: CF
            } = NF;
          oZ(LF)({
            type: kZ[uF],
            id: rF,
            x: AF,
            y: CF,
            ...null !== pF && {
              pointerType: pF
            }
          })
        })(FF);
        if (window.PointerEvent) switch (kZ[FF]) {
          case kZ.MouseDown:
          case kZ.MouseUp:
            ZF = ZF.replace("mouse", "pointer");
            break;
          case kZ.TouchStart:
          case kZ.TouchEnd:
            return
        }
        uF.push(iU(ZF, pF, yF))
      })), oZ((() => {
        uF.forEach((FF => FF()))
      }))
    }

    function jZ(FF) {
      let {
        scrollCb: LF,
        doc: yF,
        mirror: EF,
        blockClass: VF,
        blockSelector: UF,
        sampling: ZF
      } = FF;
      const pF = oZ(LZ(oZ((FF => {
        const ZF = SZ(FF);
        if (!ZF || pZ(ZF, VF, UF, !0)) return;
        const pF = EF.getId(ZF);
        if (ZF === yF && yF.defaultView) {
          const FF = EZ(yF.defaultView);
          LF({
            id: pF,
            x: FF.left,
            y: FF.top
          })
        } else LF({
          id: pF,
          x: ZF.scrollLeft,
          y: ZF.scrollTop
        })
      })), ZF.scroll || 100));
      return iU("scroll", pF, yF)
    }
    const YZ = ["INPUT", "TEXTAREA", "SELECT"],
      xZ = new WeakMap;

    function TZ(FF) {
      return function FF(LF, yF) {
        if (Lp("CSSGroupingRule") && LF.parentRule instanceof CSSGroupingRule || Lp("CSSMediaRule") && LF.parentRule instanceof CSSMediaRule || Lp("CSSSupportsRule") && LF.parentRule instanceof CSSSupportsRule || Lp("CSSConditionRule") && LF.parentRule instanceof CSSConditionRule) {
          const EF = Array.from(LF.parentRule.cssRules).indexOf(LF);
          return yF.unshift(EF), FF(LF.parentRule, yF)
        }
        if (LF.parentStyleSheet) {
          const FF = Array.from(LF.parentStyleSheet.cssRules).indexOf(LF);
          yF.unshift(FF)
        }
        return yF
      }(FF, [])
    }

    function iZ(FF, LF, yF) {
      let EF, VF;
      return FF ? (FF.ownerNode ? EF = LF.getId(FF.ownerNode) : VF = yF.getId(FF), {
        styleId: VF,
        id: EF
      }) : {}
    }

    function dZ(FF, LF) {
      let {
        mirror: yF,
        stylesheetManager: EF
      } = FF;
      var VF, UF, ZF;
      let pF = null;
      pF = "#document" === LF.nodeName ? yF.getId(LF) : yF.getId(TU.host(LF));
      const uF = "#document" === LF.nodeName ? null == (VF = LF.defaultView) ? void 0 : VF.Document : null == (ZF = null == (UF = LF.ownerDocument) ? void 0 : UF.defaultView) ? void 0 : ZF.ShadowRoot,
        HF = (null == uF ? void 0 : uF.prototype) ? Object.getOwnPropertyDescriptor(null == uF ? void 0 : uF.prototype, "adoptedStyleSheets") : void 0;
      return null !== pF && -1 !== pF && uF && HF ? (Object.defineProperty(LF, "adoptedStyleSheets", {
        configurable: HF.configurable,
        enumerable: HF.enumerable,
        get() {
          var FF;
          return null == (FF = HF.get) ? void 0 : FF.call(this)
        },
        set(FF) {
          var LF;
          const yF = null == (LF = HF.set) ? void 0 : LF.call(this, FF);
          if (null !== pF && -1 !== pF) try {
            EF.adoptStyleSheets(FF, pF)
          } catch (VF) {}
          return yF
        }
      }), oZ((() => {
        Object.defineProperty(LF, "adoptedStyleSheets", {
          configurable: HF.configurable,
          enumerable: HF.enumerable,
          get: HF.get,
          set: HF.set
        })
      }))) : () => {}
    }

    function Fp(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const yF = FF.doc.defaultView;
      if (!yF) return () => {};
      let EF;
      ! function(FF, LF) {
        const {
          mutationCb: yF,
          mousemoveCb: EF,
          mouseInteractionCb: VF,
          scrollCb: UF,
          viewportResizeCb: ZF,
          inputCb: pF,
          mediaInteractionCb: uF,
          styleSheetRuleCb: HF,
          styleDeclarationCb: NF,
          canvasMutationCb: rF,
          fontCb: AF,
          selectionCb: CF,
          customElementCb: JF
        } = FF;
        FF.mutationCb = function() {
          LF.mutation && LF.mutation(...arguments), yF(...arguments)
        }, FF.mousemoveCb = function() {
          LF.mousemove && LF.mousemove(...arguments), EF(...arguments)
        }, FF.mouseInteractionCb = function() {
          LF.mouseInteraction && LF.mouseInteraction(...arguments), VF(...arguments)
        }, FF.scrollCb = function() {
          LF.scroll && LF.scroll(...arguments), UF(...arguments)
        }, FF.viewportResizeCb = function() {
          LF.viewportResize && LF.viewportResize(...arguments), ZF(...arguments)
        }, FF.inputCb = function() {
          LF.input && LF.input(...arguments), pF(...arguments)
        }, FF.mediaInteractionCb = function() {
          LF.mediaInteaction && LF.mediaInteaction(...arguments), uF(...arguments)
        }, FF.styleSheetRuleCb = function() {
          LF.styleSheetRule && LF.styleSheetRule(...arguments), HF(...arguments)
        }, FF.styleDeclarationCb = function() {
          LF.styleDeclaration && LF.styleDeclaration(...arguments), NF(...arguments)
        }, FF.canvasMutationCb = function() {
          LF.canvasMutation && LF.canvasMutation(...arguments), rF(...arguments)
        }, FF.fontCb = function() {
          LF.font && LF.font(...arguments), AF(...arguments)
        }, FF.selectionCb = function() {
          LF.selection && LF.selection(...arguments), CF(...arguments)
        }, FF.customElementCb = function() {
          LF.customElement && LF.customElement(...arguments), JF(...arguments)
        }
      }(FF, LF);
      let VF = () => {};
      FF.recordDOM && ([EF, VF] = lZ(FF, FF.doc));
      const UF = function(FF) {
          let {
            mousemoveCb: LF,
            sampling: yF,
            doc: EF,
            mirror: VF
          } = FF;
          if (!1 === yF.mousemove) return () => {};
          const UF = "number" === typeof yF.mousemove ? yF.mousemove : 50,
            ZF = "number" === typeof yF.mousemoveCallback ? yF.mousemoveCallback : 500;
          let pF, uF = [];
          const HF = LZ(oZ((FF => {
              const yF = Date.now() - pF;
              LF(uF.map((FF => (FF.timeOffset -= yF, FF))), FF), uF = [], pF = null
            })), ZF),
            NF = oZ(LZ(oZ((FF => {
              const LF = SZ(FF),
                {
                  clientX: yF,
                  clientY: EF
                } = rZ(FF) ? FF.changedTouches[0] : FF;
              pF || (pF = YU()), uF.push({
                x: yF,
                y: EF,
                id: VF.getId(LF),
                timeOffset: YU() - pF
              }), HF("undefined" !== typeof DragEvent && FF instanceof DragEvent ? XZ.Drag : FF instanceof MouseEvent ? XZ.MouseMove : XZ.TouchMove)
            })), UF, {
              trailing: !1
            })),
            rF = [iU("mousemove", NF, EF), iU("touchmove", NF, EF), iU("drag", NF, EF)];
          return oZ((() => {
            rF.forEach((FF => FF()))
          }))
        }(FF),
        ZF = OZ(FF),
        pF = jZ(FF),
        uF = function(FF, LF) {
          let {
            viewportResizeCb: yF
          } = FF, {
            win: EF
          } = LF, VF = -1, UF = -1;
          return iU("resize", oZ(LZ(oZ((() => {
            const FF = VZ(),
              LF = UZ();
            VF === FF && UF === LF || (yF({
              width: Number(LF),
              height: Number(FF)
            }), VF = FF, UF = LF)
          })), 200)), EF)
        }(FF, {
          win: yF
        }),
        HF = function(FF) {
          let {
            inputCb: LF,
            doc: yF,
            mirror: EF,
            blockClass: VF,
            blockSelector: UF,
            ignoreClass: ZF,
            ignoreSelector: pF,
            maskInputOptions: uF,
            maskInputFn: HF,
            sampling: NF,
            userTriggeredOnInput: rF
          } = FF;

          function AF(FF) {
            let LF = SZ(FF);
            const EF = FF.isTrusted,
              NF = LF && LF.tagName;
            if (LF && "OPTION" === NF && (LF = TU.parentElement(LF)), !LF || !NF || YZ.indexOf(NF) < 0 || pZ(LF, VF, UF, !0)) return;
            if (LF.classList.contains(ZF) || pF && LF.matches(pF)) return;
            let AF = LF.value,
              JF = !1;
            const GF = PF(LF) || "";
            "radio" === GF || "checkbox" === GF ? JF = LF.checked : (uF[NF.toLowerCase()] || uF[GF]) && (AF = tF({
              element: LF,
              maskInputOptions: uF,
              tagName: NF,
              type: GF,
              value: AF,
              maskInputFn: HF
            })), CF(LF, rF ? {
              text: AF,
              isChecked: JF,
              userTriggered: EF
            } : {
              text: AF,
              isChecked: JF
            });
            const eF = LF.name;
            "radio" === GF && eF && JF && yF.querySelectorAll(`input[type="radio"][name="${eF}"]`).forEach((FF => {
              if (FF !== LF) {
                const LF = FF.value;
                CF(FF, rF ? {
                  text: LF,
                  isChecked: !JF,
                  userTriggered: !1
                } : {
                  text: LF,
                  isChecked: !JF
                })
              }
            }))
          }

          function CF(FF, yF) {
            const VF = xZ.get(FF);
            if (!VF || VF.text !== yF.text || VF.isChecked !== yF.isChecked) {
              xZ.set(FF, yF);
              const VF = EF.getId(FF);
              oZ(LF)({
                ...yF,
                id: VF
              })
            }
          }
          const JF = ("last" === NF.input ? ["change"] : ["input", "change"]).map((FF => iU(FF, oZ(AF), yF))),
            GF = yF.defaultView;
          if (!GF) return () => {
            JF.forEach((FF => FF()))
          };
          const eF = GF.Object.getOwnPropertyDescriptor(GF.HTMLInputElement.prototype, "value"),
            bF = [
              [GF.HTMLInputElement.prototype, "value"],
              [GF.HTMLInputElement.prototype, "checked"],
              [GF.HTMLSelectElement.prototype, "value"],
              [GF.HTMLTextAreaElement.prototype, "value"],
              [GF.HTMLSelectElement.prototype, "selectedIndex"],
              [GF.HTMLOptionElement.prototype, "selected"]
            ];
          return eF && eF.set && JF.push(...bF.map((FF => yZ(FF[0], FF[1], {
            set() {
              oZ(AF)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, GF)))), oZ((() => {
            JF.forEach((FF => FF()))
          }))
        }(FF),
        NF = function(FF) {
          let {
            mediaInteractionCb: LF,
            blockClass: yF,
            blockSelector: EF,
            mirror: VF,
            sampling: UF,
            doc: ZF
          } = FF;
          const pF = oZ((FF => LZ(oZ((UF => {
              const ZF = SZ(UF);
              if (!ZF || pZ(ZF, yF, EF, !0)) return;
              const {
                currentTime: pF,
                volume: uF,
                muted: HF,
                playbackRate: NF,
                loop: rF
              } = ZF;
              LF({
                type: FF,
                id: VF.getId(ZF),
                currentTime: pF,
                volume: uF,
                muted: HF,
                playbackRate: NF,
                loop: rF
              })
            })), UF.media || 500))),
            uF = [iU("play", pF(IZ.Play), ZF), iU("pause", pF(IZ.Pause), ZF), iU("seeked", pF(IZ.Seeked), ZF), iU("volumechange", pF(IZ.VolumeChange), ZF), iU("ratechange", pF(IZ.RateChange), ZF)];
          return oZ((() => {
            uF.forEach((FF => FF()))
          }))
        }(FF);
      let rF = () => {},
        AF = () => {},
        CF = () => {},
        JF = () => {};
      FF.recordDOM && (rF = function(FF, LF) {
        let {
          styleSheetRuleCb: yF,
          mirror: EF,
          stylesheetManager: VF
        } = FF, {
          win: UF
        } = LF;
        if (!UF.CSSStyleSheet || !UF.CSSStyleSheet.prototype) return () => {};
        const ZF = UF.CSSStyleSheet.prototype.insertRule;
        UF.CSSStyleSheet.prototype.insertRule = new Proxy(ZF, {
          apply: oZ(((FF, LF, UF) => {
            const [ZF, pF] = UF, {
              id: uF,
              styleId: HF
            } = iZ(LF, EF, VF.styleMirror);
            return (uF && -1 !== uF || HF && -1 !== HF) && yF({
              id: uF,
              styleId: HF,
              adds: [{
                rule: ZF,
                index: pF
              }]
            }), FF.apply(LF, UF)
          }))
        }), UF.CSSStyleSheet.prototype.addRule = function(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const EF = `${FF} { ${LF} }`;
          return UF.CSSStyleSheet.prototype.insertRule.apply(this, [EF, yF])
        };
        const pF = UF.CSSStyleSheet.prototype.deleteRule;
        let uF, HF;
        UF.CSSStyleSheet.prototype.deleteRule = new Proxy(pF, {
          apply: oZ(((FF, LF, UF) => {
            const [ZF] = UF, {
              id: pF,
              styleId: uF
            } = iZ(LF, EF, VF.styleMirror);
            return (pF && -1 !== pF || uF && -1 !== uF) && yF({
              id: pF,
              styleId: uF,
              removes: [{
                index: ZF
              }]
            }), FF.apply(LF, UF)
          }))
        }), UF.CSSStyleSheet.prototype.removeRule = function(FF) {
          return UF.CSSStyleSheet.prototype.deleteRule.apply(this, [FF])
        }, UF.CSSStyleSheet.prototype.replace && (uF = UF.CSSStyleSheet.prototype.replace, UF.CSSStyleSheet.prototype.replace = new Proxy(uF, {
          apply: oZ(((FF, LF, UF) => {
            const [ZF] = UF, {
              id: pF,
              styleId: uF
            } = iZ(LF, EF, VF.styleMirror);
            return (pF && -1 !== pF || uF && -1 !== uF) && yF({
              id: pF,
              styleId: uF,
              replace: ZF
            }), FF.apply(LF, UF)
          }))
        })), UF.CSSStyleSheet.prototype.replaceSync && (HF = UF.CSSStyleSheet.prototype.replaceSync, UF.CSSStyleSheet.prototype.replaceSync = new Proxy(HF, {
          apply: oZ(((FF, LF, UF) => {
            const [ZF] = UF, {
              id: pF,
              styleId: uF
            } = iZ(LF, EF, VF.styleMirror);
            return (pF && -1 !== pF || uF && -1 !== uF) && yF({
              id: pF,
              styleId: uF,
              replaceSync: ZF
            }), FF.apply(LF, UF)
          }))
        }));
        const NF = {};
        yp("CSSGroupingRule") ? NF.CSSGroupingRule = UF.CSSGroupingRule : (yp("CSSMediaRule") && (NF.CSSMediaRule = UF.CSSMediaRule), yp("CSSConditionRule") && (NF.CSSConditionRule = UF.CSSConditionRule), yp("CSSSupportsRule") && (NF.CSSSupportsRule = UF.CSSSupportsRule));
        const rF = {};
        return Object.entries(NF).forEach((FF => {
          let [LF, UF] = FF;
          rF[LF] = {
            insertRule: UF.prototype.insertRule,
            deleteRule: UF.prototype.deleteRule
          }, UF.prototype.insertRule = new Proxy(rF[LF].insertRule, {
            apply: oZ(((FF, LF, UF) => {
              const [ZF, pF] = UF, {
                id: uF,
                styleId: HF
              } = iZ(LF.parentStyleSheet, EF, VF.styleMirror);
              return (uF && -1 !== uF || HF && -1 !== HF) && yF({
                id: uF,
                styleId: HF,
                adds: [{
                  rule: ZF,
                  index: [...TZ(LF), pF || 0]
                }]
              }), FF.apply(LF, UF)
            }))
          }), UF.prototype.deleteRule = new Proxy(rF[LF].deleteRule, {
            apply: oZ(((FF, LF, UF) => {
              const [ZF] = UF, {
                id: pF,
                styleId: uF
              } = iZ(LF.parentStyleSheet, EF, VF.styleMirror);
              return (pF && -1 !== pF || uF && -1 !== uF) && yF({
                id: pF,
                styleId: uF,
                removes: [{
                  index: [...TZ(LF), ZF]
                }]
              }), FF.apply(LF, UF)
            }))
          })
        })), oZ((() => {
          UF.CSSStyleSheet.prototype.insertRule = ZF, UF.CSSStyleSheet.prototype.deleteRule = pF, uF && (UF.CSSStyleSheet.prototype.replace = uF), HF && (UF.CSSStyleSheet.prototype.replaceSync = HF), Object.entries(NF).forEach((FF => {
            let [LF, yF] = FF;
            yF.prototype.insertRule = rF[LF].insertRule, yF.prototype.deleteRule = rF[LF].deleteRule
          }))
        }))
      }(FF, {
        win: yF
      }), AF = dZ(FF, FF.doc), CF = function(FF, LF) {
        let {
          styleDeclarationCb: yF,
          mirror: EF,
          ignoreCSSAttributes: VF,
          stylesheetManager: UF
        } = FF, {
          win: ZF
        } = LF;
        const pF = ZF.CSSStyleDeclaration.prototype.setProperty;
        ZF.CSSStyleDeclaration.prototype.setProperty = new Proxy(pF, {
          apply: oZ(((FF, LF, ZF) => {
            var uF;
            const [HF, NF, rF] = ZF;
            if (VF.has(HF)) return pF.apply(LF, [HF, NF, rF]);
            const {
              id: AF,
              styleId: CF
            } = iZ(null == (uF = LF.parentRule) ? void 0 : uF.parentStyleSheet, EF, UF.styleMirror);
            return (AF && -1 !== AF || CF && -1 !== CF) && yF({
              id: AF,
              styleId: CF,
              set: {
                property: HF,
                value: NF,
                priority: rF
              },
              index: TZ(LF.parentRule)
            }), FF.apply(LF, ZF)
          }))
        });
        const uF = ZF.CSSStyleDeclaration.prototype.removeProperty;
        return ZF.CSSStyleDeclaration.prototype.removeProperty = new Proxy(uF, {
          apply: oZ(((FF, LF, ZF) => {
            var pF;
            const [HF] = ZF;
            if (VF.has(HF)) return uF.apply(LF, [HF]);
            const {
              id: NF,
              styleId: rF
            } = iZ(null == (pF = LF.parentRule) ? void 0 : pF.parentStyleSheet, EF, UF.styleMirror);
            return (NF && -1 !== NF || rF && -1 !== rF) && yF({
              id: NF,
              styleId: rF,
              remove: {
                property: HF
              },
              index: TZ(LF.parentRule)
            }), FF.apply(LF, ZF)
          }))
        }), oZ((() => {
          ZF.CSSStyleDeclaration.prototype.setProperty = pF, ZF.CSSStyleDeclaration.prototype.removeProperty = uF
        }))
      }(FF, {
        win: yF
      }), FF.collectFonts && (JF = function(FF) {
        let {
          fontCb: LF,
          doc: yF
        } = FF;
        const EF = yF.defaultView;
        if (!EF) return () => {};
        const VF = [],
          UF = new WeakMap,
          ZF = EF.FontFace;
        EF.FontFace = function(FF, LF, yF) {
          const EF = new ZF(FF, LF, yF);
          return UF.set(EF, {
            family: FF,
            buffer: "string" !== typeof LF,
            descriptors: yF,
            fontSource: "string" === typeof LF ? LF : JSON.stringify(Array.from(new Uint8Array(LF)))
          }), EF
        };
        const pF = xU(yF.fonts, "add", (function(FF) {
          return function(yF) {
            return setTimeout(oZ((() => {
              const FF = UF.get(yF);
              FF && (LF(FF), UF.delete(yF))
            })), 0), FF.apply(this, [yF])
          }
        }));
        return VF.push((() => {
          EF.FontFace = ZF
        })), VF.push(pF), oZ((() => {
          VF.forEach((FF => FF()))
        }))
      }(FF)));
      const GF = function(FF) {
          const {
            doc: LF,
            mirror: yF,
            blockClass: EF,
            blockSelector: VF,
            selectionCb: UF
          } = FF;
          let ZF = !0;
          const pF = oZ((() => {
            const FF = LF.getSelection();
            if (!FF || ZF && (null == FF ? void 0 : FF.isCollapsed)) return;
            ZF = FF.isCollapsed || !1;
            const pF = [],
              uF = FF.rangeCount || 0;
            for (let LF = 0; LF < uF; LF++) {
              const UF = FF.getRangeAt(LF),
                {
                  startContainer: ZF,
                  startOffset: uF,
                  endContainer: HF,
                  endOffset: NF
                } = UF;
              pZ(ZF, EF, VF, !0) || pZ(HF, EF, VF, !0) || pF.push({
                start: yF.getId(ZF),
                startOffset: uF,
                end: yF.getId(HF),
                endOffset: NF
              })
            }
            UF({
              AA: pF
            })
          }));
          return pF(), iU("selectionchange", pF)
        }(FF),
        eF = function(FF) {
          let {
            doc: LF,
            customElementCb: yF
          } = FF;
          const EF = LF.defaultView;
          return EF && EF.customElements ? xU(EF.customElements, "define", (function(FF) {
            return function(LF, EF, VF) {
              try {
                yF({
                  define: {
                    name: LF
                  }
                })
              } catch (UF) {
                console.warn(`Custom element callback failed for ${LF}`)
              }
              return FF.apply(this, [LF, EF, VF])
            }
          })) : () => {}
        }(FF),
        bF = [];
      for (const vF of FF.plugins) bF.push(vF.observer(vF.callback, yF, vF.options));
      return oZ((() => {
        sZ.forEach((FF => FF.reset())), null == EF || EF.disconnect(), VF(), UF(), ZF(), pF(), uF(), HF(), NF(), rF(), AF(), CF(), JF(), GF(), eF(), bF.forEach((FF => FF()))
      }))
    }

    function Lp(FF) {
      return "undefined" !== typeof window[FF]
    }

    function yp(FF) {
      return Boolean("undefined" !== typeof window[FF] && window[FF].prototype && "insertRule" in window[FF].prototype && "deleteRule" in window[FF].prototype)
    }
    class Ep {
      constructor(FF) {
        UF(this, "iframeIdToRemoteIdMap", new WeakMap), UF(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = FF
      }
      getId(FF, LF, yF, EF) {
        const VF = yF || this.getIdToRemoteIdMap(FF),
          UF = EF || this.getRemoteIdToIdMap(FF);
        let ZF = VF.get(LF);
        return ZF || (ZF = this.generateIdFn(), VF.set(LF, ZF), UF.set(ZF, LF)), ZF
      }
      getIds(FF, LF) {
        const yF = this.getIdToRemoteIdMap(FF),
          EF = this.getRemoteIdToIdMap(FF);
        return LF.map((LF => this.getId(FF, LF, yF, EF)))
      }
      getRemoteId(FF, LF, yF) {
        const EF = yF || this.getRemoteIdToIdMap(FF);
        if ("number" !== typeof LF) return LF;
        const VF = EF.get(LF);
        return VF || -1
      }
      getRemoteIds(FF, LF) {
        const yF = this.getRemoteIdToIdMap(FF);
        return LF.map((LF => this.getRemoteId(FF, LF, yF)))
      }
      reset(FF) {
        if (!FF) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(FF), this.iframeRemoteIdToIdMap.delete(FF)
      }
      getIdToRemoteIdMap(FF) {
        let LF = this.iframeIdToRemoteIdMap.get(FF);
        return LF || (LF = new Map, this.iframeIdToRemoteIdMap.set(FF, LF)), LF
      }
      getRemoteIdToIdMap(FF) {
        let LF = this.iframeRemoteIdToIdMap.get(FF);
        return LF || (LF = new Map, this.iframeRemoteIdToIdMap.set(FF, LF)), LF
      }
    }
    class Vp {
      constructor(FF) {
        UF(this, "iframes", new WeakMap), UF(this, "crossOriginIframeMap", new WeakMap), UF(this, "crossOriginIframeMirror", new Ep(lF)), UF(this, "crossOriginIframeStyleMirror"), UF(this, "crossOriginIframeRootIdMap", new WeakMap), UF(this, "mirror"), UF(this, "mutationCb"), UF(this, "wrappedEmit"), UF(this, "loadListener"), UF(this, "stylesheetManager"), UF(this, "recordCrossOriginIframes"), this.mutationCb = FF.mutationCb, this.wrappedEmit = FF.wrappedEmit, this.stylesheetManager = FF.stylesheetManager, this.recordCrossOriginIframes = FF.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Ep(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = FF.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(FF) {
        this.iframes.set(FF, !0), FF.contentWindow && this.crossOriginIframeMap.set(FF.contentWindow, FF)
      }
      addLoadListener(FF) {
        this.loadListener = FF
      }
      attachIframe(FF, LF) {
        var yF, EF;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(FF),
            nextId: null,
            node: LF
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (yF = FF.contentWindow) || yF.addEventListener("message", this.handleMessage.bind(this))), null == (EF = this.loadListener) || EF.call(this, FF), FF.contentDocument && FF.contentDocument.adoptedStyleSheets && FF.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(FF.contentDocument.adoptedStyleSheets, this.mirror.getId(FF.contentDocument))
      }
      handleMessage(FF) {
        const LF = FF;
        if ("rrweb" !== LF.data.type || LF.origin !== LF.data.origin) return;
        if (!FF.source) return;
        const yF = this.crossOriginIframeMap.get(FF.source);
        if (!yF) return;
        const EF = this.transformCrossOriginEvent(yF, LF.data.event);
        EF && this.wrappedEmit(EF, LF.data.isCheckout)
      }
      transformCrossOriginEvent(FF, LF) {
        var yF;
        switch (LF.type) {
          case tZ.FullSnapshot: {
            this.crossOriginIframeMirror.reset(FF), this.crossOriginIframeStyleMirror.reset(FF), this.replaceIdOnNode(LF.data.node, FF);
            const yF = LF.data.node.id;
            return this.crossOriginIframeRootIdMap.set(FF, yF), this.patchRootIdOnNode(LF.data.node, yF), {
              timestamp: LF.timestamp,
              type: tZ.IncrementalSnapshot,
              data: {
                source: XZ.Mutation,
                adds: [{
                  parentId: this.mirror.getId(FF),
                  nextId: null,
                  node: LF.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case tZ.Meta:
          case tZ.Load:
          case tZ.DomContentLoaded:
            return !1;
          case tZ.Plugin:
            return LF;
          case tZ.Custom:
            return this.replaceIds(LF.data.payload, FF, ["id", "parentId", "previousId", "nextId"]), LF;
          case tZ.IncrementalSnapshot:
            switch (LF.data.source) {
              case XZ.Mutation:
                return LF.data.adds.forEach((LF => {
                  this.replaceIds(LF, FF, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(LF.node, FF);
                  const yF = this.crossOriginIframeRootIdMap.get(FF);
                  yF && this.patchRootIdOnNode(LF.node, yF)
                })), LF.data.removes.forEach((LF => {
                  this.replaceIds(LF, FF, ["parentId", "id"])
                })), LF.data.attributes.forEach((LF => {
                  this.replaceIds(LF, FF, ["id"])
                })), LF.data.texts.forEach((LF => {
                  this.replaceIds(LF, FF, ["id"])
                })), LF;
              case XZ.Drag:
              case XZ.TouchMove:
              case XZ.MouseMove:
                return LF.data.positions.forEach((LF => {
                  this.replaceIds(LF, FF, ["id"])
                })), LF;
              case XZ.ViewportResize:
                return !1;
              case XZ.MediaInteraction:
              case XZ.MouseInteraction:
              case XZ.Scroll:
              case XZ.CanvasMutation:
              case XZ.Input:
                return this.replaceIds(LF.data, FF, ["id"]), LF;
              case XZ.StyleSheetRule:
              case XZ.StyleDeclaration:
                return this.replaceIds(LF.data, FF, ["id"]), this.replaceStyleIds(LF.data, FF, ["styleId"]), LF;
              case XZ.Font:
                return LF;
              case XZ.Selection:
                return LF.data.AA.forEach((LF => {
                  this.replaceIds(LF, FF, ["start", "end"])
                })), LF;
              case XZ.AdoptedStyleSheet:
                return this.replaceIds(LF.data, FF, ["id"]), this.replaceStyleIds(LF.data, FF, ["styleIds"]), null == (yF = LF.data.styles) || yF.forEach((LF => {
                  this.replaceStyleIds(LF, FF, ["styleId"])
                })), LF
            }
        }
        return !1
      }
      replace(FF, LF, yF, EF) {
        for (const VF of EF)(Array.isArray(LF[VF]) || "number" === typeof LF[VF]) && (Array.isArray(LF[VF]) ? LF[VF] = FF.getIds(yF, LF[VF]) : LF[VF] = FF.getId(yF, LF[VF]));
        return LF
      }
      replaceIds(FF, LF, yF) {
        return this.replace(this.crossOriginIframeMirror, FF, LF, yF)
      }
      replaceStyleIds(FF, LF, yF) {
        return this.replace(this.crossOriginIframeStyleMirror, FF, LF, yF)
      }
      replaceIdOnNode(FF, LF) {
        this.replaceIds(FF, LF, ["id", "rootId"]), "childNodes" in FF && FF.childNodes.forEach((FF => {
          this.replaceIdOnNode(FF, LF)
        }))
      }
      patchRootIdOnNode(FF, LF) {
        FF.type === WZ.Document || FF.rootId || (FF.rootId = LF), "childNodes" in FF && FF.childNodes.forEach((FF => {
          this.patchRootIdOnNode(FF, LF)
        }))
      }
    }
    class Up {
      constructor(FF) {
        UF(this, "shadowDoms", new WeakSet), UF(this, "mutationCb"), UF(this, "scrollCb"), UF(this, "bypassOptions"), UF(this, "mirror"), UF(this, "restoreHandlers", []), this.mutationCb = FF.mutationCb, this.scrollCb = FF.scrollCb, this.bypassOptions = FF.bypassOptions, this.mirror = FF.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(FF, LF) {
        if (!aF(FF)) return;
        if (this.shadowDoms.has(FF)) return;
        this.shadowDoms.add(FF);
        const [yF] = lZ({
          ...this.bypassOptions,
          doc: LF,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, FF);
        this.restoreHandlers.push((() => yF.disconnect())), this.restoreHandlers.push(jZ({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: FF,
          mirror: this.mirror
        })), setTimeout((() => {
          FF.adoptedStyleSheets && FF.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(FF.adoptedStyleSheets, this.mirror.getId(TU.host(FF))), this.restoreHandlers.push(dZ({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, FF))
        }), 0)
      }
      observeAttachShadow(FF) {
        FF.contentWindow && FF.contentDocument && this.patchAttachShadow(FF.contentWindow.Element, FF.contentDocument)
      }
      patchAttachShadow(FF, LF) {
        const yF = this;
        this.restoreHandlers.push(xU(FF.prototype, "attachShadow", (function(FF) {
          return function(EF) {
            const VF = FF.call(this, EF),
              UF = TU.shadowRoot(this);
            return UF && fZ(this) && yF.addShadowRoot(UF, LF), VF
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((FF => {
          try {
            FF()
          } catch (LF) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Zp = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", pp = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Hp = 0; Hp < 64; Hp++) pp[Zp.charCodeAt(Hp)] = Hp;
    const Np = new Map;
    const rp = (FF, LF, yF) => {
      if (!FF || !Jp(FF, LF) && "object" !== typeof FF) return;
      const EF = function(FF, LF) {
        let yF = Np.get(FF);
        return yF || (yF = new Map, Np.set(FF, yF)), yF.has(LF) || yF.set(LF, []), yF.get(LF)
      }(yF, FF.constructor.name);
      let VF = EF.indexOf(FF);
      return -1 === VF && (VF = EF.length, EF.push(FF)), VF
    };

    function Ap(FF, LF, yF) {
      if (FF instanceof Array) return FF.map((FF => Ap(FF, LF, yF)));
      if (null === FF) return FF;
      if (FF instanceof Float32Array || FF instanceof Float64Array || FF instanceof Int32Array || FF instanceof Uint32Array || FF instanceof Uint8Array || FF instanceof Uint16Array || FF instanceof Int16Array || FF instanceof Int8Array || FF instanceof Uint8ClampedArray) {
        return {
          rr_type: FF.constructor.name,
          args: [Object.values(FF)]
        }
      }
      if (FF instanceof ArrayBuffer) {
        return {
          rr_type: FF.constructor.name,
          base64: function(FF) {
            var LF, yF = new Uint8Array(FF),
              EF = yF.length,
              VF = "";
            for (LF = 0; LF < EF; LF += 3) VF += Zp[yF[LF] >> 2], VF += Zp[(3 & yF[LF]) << 4 | yF[LF + 1] >> 4], VF += Zp[(15 & yF[LF + 1]) << 2 | yF[LF + 2] >> 6], VF += Zp[63 & yF[LF + 2]];
            return EF % 3 === 2 ? VF = VF.substring(0, VF.length - 1) + "=" : EF % 3 === 1 && (VF = VF.substring(0, VF.length - 2) + "=="), VF
          }(FF)
        }
      }
      if (FF instanceof DataView) {
        return {
          rr_type: FF.constructor.name,
          args: [Ap(FF.buffer, LF, yF), FF.byteOffset, FF.byteLength]
        }
      }
      if (FF instanceof HTMLImageElement) {
        const LF = FF.constructor.name,
          {
            src: yF
          } = FF;
        return {
          rr_type: LF,
          src: yF
        }
      }
      if (FF instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: FF.toDataURL()
        }
      }
      if (FF instanceof ImageData) {
        return {
          rr_type: FF.constructor.name,
          args: [Ap(FF.data, LF, yF), FF.width, FF.height]
        }
      }
      if (Jp(FF, LF) || "object" === typeof FF) {
        return {
          rr_type: FF.constructor.name,
          index: rp(FF, LF, yF)
        }
      }
      return FF
    }
    const Cp = (FF, LF, yF) => FF.map((FF => Ap(FF, LF, yF))),
      Jp = (FF, LF) => {
        const yF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((FF => "function" === typeof LF[FF]));
        return Boolean(yF.find((yF => FF instanceof LF[yF])))
      };

    function Gp(FF, LF, yF, EF) {
      const VF = [];
      try {
        const UF = xU(FF.HTMLCanvasElement.prototype, "getContext", (function(FF) {
          return function(VF) {
            for (var UF = arguments.length, ZF = new Array(UF > 1 ? UF - 1 : 0), pF = 1; pF < UF; pF++) ZF[pF - 1] = arguments[pF];
            if (!pZ(this, LF, yF, !0)) {
              const FF = function(FF) {
                return "experimental-webgl" === FF ? "webgl" : FF
              }(VF);
              if ("__context" in this || (this.__context = FF), EF && ["webgl", "webgl2"].includes(FF))
                if (ZF[0] && "object" === typeof ZF[0]) {
                  const FF = ZF[0];
                  FF.preserveDrawingBuffer || (FF.preserveDrawingBuffer = !0)
                } else ZF.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return FF.apply(this, [VF, ...ZF])
          }
        }));
        VF.push(UF)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        VF.forEach((FF => FF()))
      }
    }

    function ep(FF, LF, yF, EF, VF, UF) {
      const ZF = [],
        pF = Object.getOwnPropertyNames(FF);
      for (const uF of pF)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(uF)) try {
          if ("function" !== typeof FF[uF]) continue;
          const pF = xU(FF, uF, (function(FF) {
            return function() {
              for (var ZF = arguments.length, pF = new Array(ZF), HF = 0; HF < ZF; HF++) pF[HF] = arguments[HF];
              const NF = FF.apply(this, pF);
              if (rp(NF, UF, this), "tagName" in this.canvas && !pZ(this.canvas, EF, VF, !0)) {
                const FF = Cp(pF, UF, this),
                  EF = {
                    type: LF,
                    property: uF,
                    args: FF
                  };
                yF(this.canvas, EF)
              }
              return NF
            }
          }));
          ZF.push(pF)
        } catch {
          const EF = yZ(FF, uF, {
            set(FF) {
              yF(this.canvas, {
                type: LF,
                property: uF,
                args: [FF],
                setter: !0
              })
            }
          });
          ZF.push(EF)
        }
      return ZF
    }
    const bp = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      vp = "undefined" !== typeof self && self.Blob && new Blob([bp], {
        type: "text/javascript;charset=utf-8"
      });

    function Qp(FF) {
      let LF;
      try {
        if (LF = vp && (self.URL || self.webkitURL).createObjectURL(vp), !LF) throw "";
        const yF = new Worker(LF, {
          name: null == FF ? void 0 : FF.name
        });
        return yF.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(LF)
        })), yF
      } catch (yF) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(bp), {
          name: null == FF ? void 0 : FF.name
        })
      } finally {
        LF && (self.URL || self.webkitURL).revokeObjectURL(LF)
      }
    }
    class Mp {
      constructor(FF) {
        UF(this, "pendingCanvasMutations", new Map), UF(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), UF(this, "mirror"), UF(this, "mutationCb"), UF(this, "resetObservers"), UF(this, "frozen", !1), UF(this, "locked", !1), UF(this, "processMutation", ((FF, LF) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(FF) || this.pendingCanvasMutations.set(FF, []), this.pendingCanvasMutations.get(FF).push(LF)
        }));
        const {
          sampling: LF = "all",
          win: yF,
          blockClass: EF,
          blockSelector: VF,
          recordCanvas: ZF,
          dataURLOptions: pF
        } = FF;
        this.mutationCb = FF.mutationCb, this.mirror = FF.mirror, ZF && "all" === LF && this.initCanvasMutationObserver(yF, EF, VF), ZF && "number" === typeof LF && this.initCanvasFPSObserver(LF, yF, EF, VF, {
          dataURLOptions: pF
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
      initCanvasFPSObserver(FF, LF, yF, EF, VF) {
        const UF = Gp(LF, yF, EF, !0),
          ZF = new Map,
          pF = new Qp;
        pF.onmessage = FF => {
          const {
            id: LF
          } = FF.data;
          if (ZF.set(LF, !1), !("base64" in FF.data)) return;
          const {
            base64: yF,
            type: EF,
            width: VF,
            height: UF
          } = FF.data;
          this.mutationCb({
            id: LF,
            type: nZ["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, VF, UF]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: yF
                  }],
                  type: EF
                }]
              }, 0, 0]
            }]
          })
        };
        const uF = 1e3 / FF;
        let HF, NF = 0;
        const rF = FF => {
          NF && FF - NF < uF || (NF = FF, (() => {
            const FF = [];
            return LF.document.querySelectorAll("canvas").forEach((LF => {
              pZ(LF, yF, EF, !0) || FF.push(LF)
            })), FF
          })().forEach((async FF => {
            var LF;
            const yF = this.mirror.getId(FF);
            if (ZF.get(yF)) return;
            if (0 === FF.width || 0 === FF.height) return;
            if (ZF.set(yF, !0), ["webgl", "webgl2"].includes(FF.__context)) {
              const yF = FF.getContext(FF.__context);
              !1 === (null == (LF = null == yF ? void 0 : yF.getContextAttributes()) ? void 0 : LF.preserveDrawingBuffer) && yF.clear(yF.COLOR_BUFFER_BIT)
            }
            const EF = await createImageBitmap(FF);
            pF.postMessage({
              id: yF,
              bitmap: EF,
              width: FF.width,
              height: FF.height,
              dataURLOptions: VF.dataURLOptions
            }, [EF])
          }))), HF = requestAnimationFrame(rF)
        };
        HF = requestAnimationFrame(rF), this.resetObservers = () => {
          UF(), cancelAnimationFrame(HF)
        }
      }
      initCanvasMutationObserver(FF, LF, yF) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const EF = Gp(FF, LF, yF, !1),
          VF = function(FF, LF, yF, EF) {
            const VF = [],
              UF = Object.getOwnPropertyNames(LF.CanvasRenderingContext2D.prototype);
            for (const ZF of UF) try {
              if ("function" !== typeof LF.CanvasRenderingContext2D.prototype[ZF]) continue;
              const UF = xU(LF.CanvasRenderingContext2D.prototype, ZF, (function(VF) {
                return function() {
                  for (var UF = arguments.length, pF = new Array(UF), uF = 0; uF < UF; uF++) pF[uF] = arguments[uF];
                  return pZ(this.canvas, yF, EF, !0) || setTimeout((() => {
                    const yF = Cp(pF, LF, this);
                    FF(this.canvas, {
                      type: nZ["2D"],
                      property: ZF,
                      args: yF
                    })
                  }), 0), VF.apply(this, pF)
                }
              }));
              VF.push(UF)
            } catch {
              const yF = yZ(LF.CanvasRenderingContext2D.prototype, ZF, {
                set(LF) {
                  FF(this.canvas, {
                    type: nZ["2D"],
                    property: ZF,
                    args: [LF],
                    setter: !0
                  })
                }
              });
              VF.push(yF)
            }
            return () => {
              VF.forEach((FF => FF()))
            }
          }(this.processMutation.bind(this), FF, LF, yF),
          UF = function(FF, LF, yF, EF) {
            const VF = [];
            return "undefined" !== typeof LF.WebGLRenderingContext && VF.push(...ep(LF.WebGLRenderingContext.prototype, nZ.WebGL, FF, yF, EF, LF)), "undefined" !== typeof LF.WebGL2RenderingContext && VF.push(...ep(LF.WebGL2RenderingContext.prototype, nZ.WebGL2, FF, yF, EF, LF)), () => {
              VF.forEach((FF => FF()))
            }
          }(this.processMutation.bind(this), FF, LF, yF);
        this.resetObservers = () => {
          EF(), VF(), UF()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const FF = LF => {
          this.rafStamps.latestId = LF, requestAnimationFrame(FF)
        };
        requestAnimationFrame(FF)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((FF, LF) => {
          const yF = this.mirror.getId(LF);
          this.flushPendingCanvasMutationFor(LF, yF)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(FF, LF) {
        if (this.frozen || this.locked) return;
        const yF = this.pendingCanvasMutations.get(FF);
        if (!yF || -1 === LF) return;
        const EF = yF.map((FF => {
            const {
              type: LF,
              ...yF
            } = FF;
            return yF
          })),
          {
            type: VF
          } = yF[0];
        this.mutationCb({
          id: LF,
          type: VF,
          commands: EF
        }), this.pendingCanvasMutations.delete(FF)
      }
    }
    class wp {
      constructor(FF) {
        UF(this, "trackedLinkElements", new WeakSet), UF(this, "mutationCb"), UF(this, "adoptedStyleSheetCb"), UF(this, "styleMirror", new aZ), this.mutationCb = FF.mutationCb, this.adoptedStyleSheetCb = FF.adoptedStyleSheetCb
      }
      attachLinkElement(FF, LF) {
        "_cssText" in LF.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: LF.id,
            attributes: LF.attributes
          }]
        }), this.trackLinkElement(FF)
      }
      trackLinkElement(FF) {
        this.trackedLinkElements.has(FF) || (this.trackedLinkElements.add(FF), this.trackStylesheetInLinkElement(FF))
      }
      adoptStyleSheets(FF, LF) {
        if (0 === FF.length) return;
        const yF = {
            id: LF,
            styleIds: []
          },
          EF = [];
        for (const VF of FF) {
          let FF;
          this.styleMirror.has(VF) ? FF = this.styleMirror.getId(VF) : (FF = this.styleMirror.add(VF), EF.push({
            styleId: FF,
            rules: Array.from(VF.rules || CSSRule, ((FF, LF) => ({
              rule: qF(FF, VF.href),
              index: LF
            })))
          })), yF.styleIds.push(FF)
        }
        EF.length > 0 && (yF.styles = EF), this.adoptedStyleSheetCb(yF)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(FF) {}
    }
    class ap {
      constructor() {
        UF(this, "nodeMap", new WeakMap), UF(this, "active", !1)
      }
      inOtherBuffer(FF, LF) {
        const yF = this.nodeMap.get(FF);
        return yF && Array.from(yF).some((FF => FF !== LF))
      }
      add(FF, LF) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(FF, (this.nodeMap.get(FF) || new Set).add(LF))
      }
      destroy() {}
    }
    let Rp, qp, gp, fp = !1;
    try {
      if (2 !== Array.from([1], (FF => 2 * FF))[0]) {
        const FF = document.createElement("iframe");
        document.body.appendChild(FF), Array.from = (null == (EF = FF.contentWindow) ? void 0 : EF.Array.from) || Array.from, document.body.removeChild(FF)
      }
    } catch (Au) {
      console.debug("Unable to override Array.from", Au)
    }
    const tp = fF();

    function Xp() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: LF,
        checkoutEveryNms: yF,
        checkoutEveryNth: EF,
        blockClass: VF = "rr-block",
        blockSelector: UF = null,
        ignoreClass: ZF = "rr-ignore",
        ignoreSelector: pF = null,
        maskTextClass: uF = "rr-mask",
        maskTextSelector: HF = null,
        inlineStylesheet: NF = !0,
        maskAllInputs: rF,
        maskInputOptions: AF,
        slimDOMOptions: CF,
        maskInputFn: JF,
        maskTextFn: GF,
        hooks: eF,
        packFn: bF,
        sampling: vF = {},
        dataURLOptions: QF = {},
        mousemoveWait: MF,
        recordDOM: wF = !0,
        recordCanvas: aF = !1,
        recordCrossOriginIframes: RF = !1,
        recordAfter: qF = ("DOMContentLoaded" === FF.recordAfter ? FF.recordAfter : "load"),
        userTriggeredOnInput: fF = !1,
        collectFonts: tF = !1,
        inlineImages: XF = !1,
        plugins: kF,
        keepIframeSrcFn: PF = () => !1,
        ignoreCSSAttributes: nF = new Set([]),
        errorHandler: IF
      } = FF;
      BZ = IF;
      const DF = !RF || window.parent === window;
      let WF = !1;
      if (!DF) try {
        window.parent.document && (WF = !1)
      } catch (YF) {
        WF = !0
      }
      if (DF && !LF) throw new Error("emit function is required");
      if (!DF && !WF) return () => {};
      void 0 !== MF && void 0 === vF.mousemove && (vF.mousemove = MF), tp.reset();
      const KF = !0 === rF ? {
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
        } : void 0 !== AF ? AF : {
          password: !0
        },
        cF = pL(CF);
      let mF;
      AZ();
      let hF = 0;
      const zF = FF => {
        for (const LF of kF || []) LF.eventProcessor && (FF = LF.eventProcessor(FF));
        return bF && !WF && (FF = bF(FF)), FF
      };
      Rp = (FF, VF) => {
        var UF;
        const ZF = FF;
        if (ZF.timestamp = YU(), !(null == (UF = sZ[0]) ? void 0 : UF.isFrozen()) || ZF.type === tZ.FullSnapshot || ZF.type === tZ.IncrementalSnapshot && ZF.data.source === XZ.Mutation || sZ.forEach((FF => FF.unfreeze())), DF) null == LF || LF(zF(ZF), VF);
        else if (WF) {
          const FF = {
            type: "rrweb",
            event: zF(ZF),
            origin: window.location.origin,
            isCheckout: VF
          };
          window.parent.postMessage(FF, "*")
        }
        if (ZF.type === tZ.FullSnapshot) mF = ZF, hF = 0;
        else if (ZF.type === tZ.IncrementalSnapshot) {
          if (ZF.data.source === XZ.Mutation && ZF.data.isAttachIframe) return;
          hF++;
          const FF = EF && hF >= EF,
            LF = yF && ZF.timestamp - mF.timestamp > yF;
          (FF || LF) && qp(!0)
        }
      };
      const BF = FF => {
          Rp({
            type: tZ.IncrementalSnapshot,
            data: {
              source: XZ.Mutation,
              ...FF
            }
          })
        },
        oF = FF => Rp({
          type: tZ.IncrementalSnapshot,
          data: {
            source: XZ.Scroll,
            ...FF
          }
        }),
        sF = FF => Rp({
          type: tZ.IncrementalSnapshot,
          data: {
            source: XZ.CanvasMutation,
            ...FF
          }
        }),
        SF = new wp({
          mutationCb: BF,
          adoptedStyleSheetCb: FF => Rp({
            type: tZ.IncrementalSnapshot,
            data: {
              source: XZ.AdoptedStyleSheet,
              ...FF
            }
          })
        }),
        lF = new Vp({
          mirror: tp,
          mutationCb: BF,
          stylesheetManager: SF,
          recordCrossOriginIframes: RF,
          wrappedEmit: Rp
        });
      for (const gF of kF || []) gF.getMirror && gF.getMirror({
        nodeMirror: tp,
        crossOriginIframeMirror: lF.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: lF.crossOriginIframeStyleMirror
      });
      const OF = new ap;
      gp = new Mp({
        recordCanvas: aF,
        mutationCb: sF,
        win: window,
        blockClass: VF,
        blockSelector: UF,
        mirror: tp,
        sampling: vF.canvas,
        dataURLOptions: QF
      });
      const jF = new Up({
        mutationCb: BF,
        scrollCb: oF,
        bypassOptions: {
          blockClass: VF,
          blockSelector: UF,
          maskTextClass: uF,
          maskTextSelector: HF,
          inlineStylesheet: NF,
          maskInputOptions: KF,
          dataURLOptions: QF,
          maskTextFn: GF,
          maskInputFn: JF,
          recordCanvas: aF,
          inlineImages: XF,
          sampling: vF,
          slimDOMOptions: cF,
          iframeManager: lF,
          stylesheetManager: SF,
          canvasManager: gp,
          keepIframeSrcFn: PF,
          processedNodeManager: OF
        },
        mirror: tp
      });
      qp = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!wF) return;
        Rp({
          type: tZ.Meta,
          data: {
            href: window.location.href,
            width: UZ(),
            height: VZ()
          }
        }, FF), SF.reset(), jF.init(), sZ.forEach((FF => FF.lock()));
        const LF = function(FF, LF) {
          const {
            mirror: yF = new gF,
            blockClass: EF = "rr-block",
            blockSelector: VF = null,
            maskTextClass: UF = "rr-mask",
            maskTextSelector: ZF = null,
            inlineStylesheet: pF = !0,
            inlineImages: uF = !1,
            recordCanvas: HF = !1,
            maskAllInputs: NF = !1,
            maskTextFn: rF,
            maskInputFn: AF,
            slimDOM: CF = !1,
            dataURLOptions: JF,
            preserveWhiteSpace: GF,
            onSerialize: eF,
            onIframeLoad: bF,
            iframeLoadTimeout: vF,
            onStylesheetLoad: QF,
            stylesheetLoadTimeout: MF,
            keepIframeSrcFn: wF = () => !1
          } = LF;
          return uL(FF, {
            doc: FF,
            mirror: yF,
            blockClass: EF,
            blockSelector: VF,
            maskTextClass: UF,
            maskTextSelector: ZF,
            skipChild: !1,
            inlineStylesheet: pF,
            maskInputOptions: !0 === NF ? {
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
            } : !1 === NF ? {
              password: !0
            } : NF,
            maskTextFn: rF,
            maskInputFn: AF,
            slimDOMOptions: pL(CF),
            dataURLOptions: JF,
            inlineImages: uF,
            recordCanvas: HF,
            preserveWhiteSpace: GF,
            onSerialize: eF,
            onIframeLoad: bF,
            iframeLoadTimeout: vF,
            onStylesheetLoad: QF,
            stylesheetLoadTimeout: MF,
            keepIframeSrcFn: wF,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: tp,
          blockClass: VF,
          blockSelector: UF,
          maskTextClass: uF,
          maskTextSelector: HF,
          inlineStylesheet: NF,
          maskAllInputs: KF,
          maskTextFn: GF,
          maskInputFn: JF,
          slimDOM: cF,
          dataURLOptions: QF,
          recordCanvas: aF,
          inlineImages: XF,
          onSerialize: FF => {
            GZ(FF, tp) && lF.addIframe(FF), eZ(FF, tp) && SF.trackLinkElement(FF), vZ(FF) && jF.addShadowRoot(TU.shadowRoot(FF), document)
          },
          onIframeLoad: (FF, LF) => {
            lF.attachIframe(FF, LF), jF.observeAttachShadow(FF)
          },
          onStylesheetLoad: (FF, LF) => {
            SF.attachLinkElement(FF, LF)
          },
          keepIframeSrcFn: PF
        });
        if (!LF) return console.warn("Failed to snapshot the document");
        Rp({
          type: tZ.FullSnapshot,
          data: {
            node: LF,
            initialOffset: EZ(window)
          }
        }, FF), sZ.forEach((FF => FF.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && SF.adoptStyleSheets(document.adoptedStyleSheets, tp.getId(document))
      };
      try {
        const FF = [],
          LF = FF => {
            var LF;
            return oZ(Fp)({
              mutationCb: BF,
              mousemoveCb: (FF, LF) => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: LF,
                  positions: FF
                }
              }),
              mouseInteractionCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.MouseInteraction,
                  ...FF
                }
              }),
              scrollCb: oF,
              viewportResizeCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.ViewportResize,
                  ...FF
                }
              }),
              inputCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.Input,
                  ...FF
                }
              }),
              mediaInteractionCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.MediaInteraction,
                  ...FF
                }
              }),
              styleSheetRuleCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.StyleSheetRule,
                  ...FF
                }
              }),
              styleDeclarationCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.StyleDeclaration,
                  ...FF
                }
              }),
              canvasMutationCb: sF,
              fontCb: FF => Rp({
                type: tZ.IncrementalSnapshot,
                data: {
                  source: XZ.Font,
                  ...FF
                }
              }),
              selectionCb: FF => {
                Rp({
                  type: tZ.IncrementalSnapshot,
                  data: {
                    source: XZ.Selection,
                    ...FF
                  }
                })
              },
              customElementCb: FF => {
                Rp({
                  type: tZ.IncrementalSnapshot,
                  data: {
                    source: XZ.CustomElement,
                    ...FF
                  }
                })
              },
              blockClass: VF,
              ignoreClass: ZF,
              ignoreSelector: pF,
              maskTextClass: uF,
              maskTextSelector: HF,
              maskInputOptions: KF,
              inlineStylesheet: NF,
              sampling: vF,
              recordDOM: wF,
              recordCanvas: aF,
              inlineImages: XF,
              userTriggeredOnInput: fF,
              collectFonts: tF,
              doc: FF,
              maskInputFn: JF,
              maskTextFn: GF,
              keepIframeSrcFn: PF,
              blockSelector: UF,
              slimDOMOptions: cF,
              dataURLOptions: QF,
              mirror: tp,
              iframeManager: lF,
              stylesheetManager: SF,
              shadowDomManager: jF,
              processedNodeManager: OF,
              canvasManager: gp,
              ignoreCSSAttributes: nF,
              plugins: (null == (LF = null == kF ? void 0 : kF.filter((FF => FF.observer))) ? void 0 : LF.map((FF => ({
                observer: FF.observer,
                options: FF.options,
                callback: LF => Rp({
                  type: tZ.Plugin,
                  data: {
                    plugin: FF.name,
                    payload: LF
                  }
                })
              })))) || []
            }, eF)
          };
        lF.addLoadListener((yF => {
          try {
            FF.push(LF(yF.contentDocument))
          } catch (EF) {
            console.warn(EF)
          }
        }));
        const yF = () => {
          qp(), FF.push(LF(document)), fp = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? yF() : (FF.push(iU("DOMContentLoaded", (() => {
          Rp({
            type: tZ.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === qF && yF()
        }))), FF.push(iU("load", (() => {
          Rp({
            type: tZ.Load,
            data: {}
          }), "load" === qF && yF()
        }), window))), () => {
          FF.forEach((FF => {
            try {
              FF()
            } catch (LF) {
              String(LF).toLowerCase().includes("cross-origin") || console.warn(LF)
            }
          })), OF.destroy(), fp = !1, BZ = void 0
        }
      } catch (xF) {
        console.warn(xF)
      }
    }

    function kp() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in LF.documentElement.style && !0 !== FF.__forceSmoothScrollPolyfill__) return;
      const yF = FF.HTMLElement || FF.Element,
        EF = {
          scroll: FF.scroll || FF.scrollTo,
          scrollBy: FF.scrollBy,
          elementScroll: yF.prototype.scroll || pF,
          scrollIntoView: yF.prototype.scrollIntoView
        },
        VF = FF.performance && FF.performance.now ? FF.performance.now.bind(FF.performance) : Date.now;
      const UF = (ZF = FF.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(ZF) ? 1 : 0);
      var ZF;

      function pF(FF, LF) {
        this.scrollLeft = FF, this.scrollTop = LF
      }

      function uF(FF) {
        if (null === FF || "object" !== typeof FF || void 0 === FF.behavior || "auto" === FF.behavior || "instant" === FF.behavior) return !0;
        if ("object" === typeof FF && "smooth" === FF.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + FF.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function HF(FF, LF) {
        return "Y" === LF ? FF.clientHeight + UF < FF.scrollHeight : "X" === LF ? FF.clientWidth + UF < FF.scrollWidth : void 0
      }

      function NF(LF, yF) {
        const EF = FF.getComputedStyle(LF, null)["overflow" + yF];
        return "auto" === EF || "scroll" === EF
      }

      function rF(FF) {
        const LF = HF(FF, "Y") && NF(FF, "Y"),
          yF = HF(FF, "X") && NF(FF, "X");
        return LF || yF
      }

      function AF(LF) {
        let yF, EF, UF, ZF = (VF() - LF.startTime) / 468;
        var pF;
        ZF = ZF > 1 ? 1 : ZF, pF = ZF, yF = .5 * (1 - Math.cos(Math.PI * pF)), EF = LF.startX + (LF.x - LF.startX) * yF, UF = LF.startY + (LF.y - LF.startY) * yF, LF.method.call(LF.scrollable, EF, UF), EF === LF.x && UF === LF.y || FF.requestAnimationFrame(AF.bind(FF, LF))
      }

      function CF(yF, UF, ZF) {
        let uF, HF, NF, rF;
        const CF = VF();
        yF === LF.body ? (uF = FF, HF = FF.scrollX || FF.pageXOffset, NF = FF.scrollY || FF.pageYOffset, rF = EF.scroll) : (uF = yF, HF = yF.scrollLeft, NF = yF.scrollTop, rF = pF), AF({
          scrollable: uF,
          method: rF,
          startTime: CF,
          startX: HF,
          startY: NF,
          x: UF,
          y: ZF
        })
      }
      FF.scroll = FF.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== uF(arguments[0]) ? CF.call(FF, LF.body, void 0 !== arguments[0].left ? ~~arguments[0].left : FF.scrollX || FF.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : FF.scrollY || FF.pageYOffset) : EF.scroll.call(FF, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : FF.scrollX || FF.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : FF.scrollY || FF.pageYOffset))
      }, FF.scrollBy = function() {
        void 0 !== arguments[0] && (uF(arguments[0]) ? EF.scrollBy.call(FF, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : CF.call(FF, LF.body, ~~arguments[0].left + (FF.scrollX || FF.pageXOffset), ~~arguments[0].top + (FF.scrollY || FF.pageYOffset)))
      }, yF.prototype.scroll = yF.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === uF(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void EF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const FF = arguments[0].left,
          LF = arguments[0].top;
        CF.call(this, this, "undefined" === typeof FF ? this.scrollLeft : ~~FF, "undefined" === typeof LF ? this.scrollTop : ~~LF)
      }, yF.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== uF(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : EF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, yF.prototype.scrollIntoView = function() {
        if (!0 === uF(arguments[0])) return void EF.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const yF = function(FF) {
            for (; FF !== LF.body && !1 === rF(FF);) FF = FF.parentNode || FF.host;
            return FF
          }(this),
          VF = yF.getBoundingClientRect(),
          UF = this.getBoundingClientRect();
        yF !== LF.body ? (CF.call(this, yF, yF.scrollLeft + UF.left - VF.left, yF.scrollTop + UF.top - VF.top), "fixed" !== FF.getComputedStyle(yF).position && FF.scrollBy({
          left: VF.left,
          top: VF.top,
          behavior: "smooth"
        })) : FF.scrollBy({
          left: UF.left,
          top: UF.top,
          behavior: "smooth"
        })
      }
    }
    Xp.addCustomEvent = (FF, LF) => {
      if (!fp) throw new Error("please add custom event after start recording");
      Rp({
        type: tZ.Custom,
        data: {
          tag: FF,
          payload: LF
        }
      })
    }, Xp.freezePage = () => {
      sZ.forEach((FF => FF.freeze()))
    }, Xp.takeFullSnapshot = FF => {
      if (!fp) throw new Error("please take full snapshot after start recording");
      qp(FF)
    }, Xp.mirror = tp;
    class Pp {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          LF = arguments.length > 1 ? arguments[1] : void 0;
        UF(this, "timeOffset", 0), UF(this, "speed"), UF(this, "actions"), UF(this, "raf", null), UF(this, "lastTimestamp"), this.actions = FF, this.speed = LF.speed
      }
      addAction(FF) {
        const LF = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= FF.delay) this.actions.push(FF);
        else {
          const LF = this.findActionIndex(FF);
          this.actions.splice(LF, 0, FF)
        }
        LF && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const FF = performance.now();
        for (this.timeOffset += (FF - this.lastTimestamp) * this.speed, this.lastTimestamp = FF; this.actions.length;) {
          const FF = this.actions[0];
          if (!(this.timeOffset >= FF.delay)) break;
          this.actions.shift(), FF.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(FF) {
        this.speed = FF
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(FF) {
        let LF = 0,
          yF = this.actions.length - 1;
        for (; LF <= yF;) {
          const EF = Math.floor((LF + yF) / 2);
          if (this.actions[EF].delay < FF.delay) LF = EF + 1;
          else {
            if (!(this.actions[EF].delay > FF.delay)) return EF + 1;
            yF = EF - 1
          }
        }
        return LF
      }
    }

    function np(FF, LF) {
      if (FF.type === tZ.IncrementalSnapshot && FF.data.source === XZ.MouseMove && FF.data.positions && FF.data.positions.length) {
        const yF = FF.data.positions[0].timeOffset,
          EF = FF.timestamp + yF;
        return FF.delay = EF - LF, EF - LF
      }
      return FF.delay = FF.timestamp - LF, FF.delay
    }

    function Ip(FF, LF) {
      var yF = "function" == typeof Symbol && FF[Symbol.iterator];
      if (!yF) return FF;
      var EF, VF, UF = yF.call(FF),
        ZF = [];
      try {
        for (;
          (void 0 === LF || LF-- > 0) && !(EF = UF.next()).done;) ZF.push(EF.value)
      } catch (pF) {
        VF = {
          error: pF
        }
      } finally {
        try {
          EF && !EF.done && (yF = UF.return) && yF.call(UF)
        } finally {
          if (VF) throw VF.error
        }
      }
      return ZF
    }
    var Dp, Wp;
    (Wp = Dp || (Dp = {}))[Wp.NotStarted = 0] = "NotStarted", Wp[Wp.Running = 1] = "Running", Wp[Wp.Stopped = 2] = "Stopped";
    var Kp = {
      type: "xstate.init"
    };

    function cp(FF) {
      return void 0 === FF ? [] : [].concat(FF)
    }

    function mp(FF) {
      return {
        type: "xstate.assign",
        assignment: FF
      }
    }

    function hp(FF, LF) {
      return "string" == typeof(FF = "string" == typeof FF && LF && LF[FF] ? LF[FF] : FF) ? {
        type: FF
      } : "function" == typeof FF ? {
        type: FF.name,
        exec: FF
      } : FF
    }

    function zp(FF) {
      return function(LF) {
        return FF === LF
      }
    }

    function Bp(FF) {
      return "string" == typeof FF ? {
        type: FF
      } : FF
    }

    function op(FF, LF) {
      return {
        value: FF,
        context: LF,
        actions: [],
        changed: !1,
        matches: zp(FF)
      }
    }

    function sp(FF, LF, yF) {
      var EF = LF,
        VF = !1;
      return [FF.filter((function(FF) {
        if ("xstate.assign" === FF.type) {
          VF = !0;
          var LF = Object.assign({}, EF);
          return "function" == typeof FF.assignment ? LF = FF.assignment(EF, yF) : Object.keys(FF.assignment).forEach((function(VF) {
            LF[VF] = "function" == typeof FF.assignment[VF] ? FF.assignment[VF](EF, yF) : FF.assignment[VF]
          })), EF = LF, !1
        }
        return !0
      })), EF, VF]
    }

    function Sp(FF, LF) {
      void 0 === LF && (LF = {});
      var yF = Ip(sp(cp(FF.states[FF.initial].entry).map((function(FF) {
          return hp(FF, LF.actions)
        })), FF.context, Kp), 2),
        EF = yF[0],
        VF = yF[1],
        UF = {
          config: FF,
          _options: LF,
          initialState: {
            value: FF.initial,
            actions: EF,
            context: VF,
            matches: zp(FF.initial)
          },
          transition: function(LF, yF) {
            var EF, VF, ZF = "string" == typeof LF ? {
                value: LF,
                context: FF.context
              } : LF,
              pF = ZF.value,
              uF = ZF.context,
              HF = Bp(yF),
              NF = FF.states[pF];
            if (NF.on) {
              var rF = cp(NF.on[HF.type]);
              try {
                for (var AF = function(FF) {
                    var LF = "function" == typeof Symbol && Symbol.iterator,
                      yF = LF && FF[LF],
                      EF = 0;
                    if (yF) return yF.call(FF);
                    if (FF && "number" == typeof FF.length) return {
                      next: function() {
                        return FF && EF >= FF.length && (FF = void 0), {
                          value: FF && FF[EF++],
                          done: !FF
                        }
                      }
                    };
                    throw new TypeError(LF ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(rF), CF = AF.next(); !CF.done; CF = AF.next()) {
                  var JF = CF.value;
                  if (void 0 === JF) return op(pF, uF);
                  var GF = "string" == typeof JF ? {
                      target: JF
                    } : JF,
                    eF = GF.target,
                    bF = GF.actions,
                    vF = void 0 === bF ? [] : bF,
                    QF = GF.cond,
                    MF = void 0 === QF ? function() {
                      return !0
                    } : QF,
                    wF = void 0 === eF,
                    aF = null != eF ? eF : pF,
                    RF = FF.states[aF];
                  if (MF(uF, HF)) {
                    var qF = Ip(sp((wF ? cp(vF) : [].concat(NF.exit, vF, RF.entry).filter((function(FF) {
                        return FF
                      }))).map((function(FF) {
                        return hp(FF, UF._options.actions)
                      })), uF, HF), 3),
                      gF = qF[0],
                      fF = qF[1],
                      tF = qF[2],
                      XF = null != eF ? eF : pF;
                    return {
                      value: XF,
                      context: fF,
                      actions: gF,
                      changed: eF !== pF || gF.length > 0 || tF,
                      matches: zp(XF)
                    }
                  }
                }
              } catch (Wp) {
                EF = {
                  error: Wp
                }
              } finally {
                try {
                  CF && !CF.done && (VF = AF.return) && VF.call(AF)
                } finally {
                  if (EF) throw EF.error
                }
              }
            }
            return op(pF, uF)
          }
        };
      return UF
    }
    var lp = function(FF, LF) {
      return FF.actions.forEach((function(yF) {
        var EF = yF.exec;
        return EF && EF(FF.context, LF)
      }))
    };

    function Op(FF) {
      var LF = FF.initialState,
        yF = Dp.NotStarted,
        EF = new Set,
        VF = {
          _machine: FF,
          send: function(VF) {
            yF === Dp.Running && (LF = FF.transition(LF, VF), lp(LF, Bp(VF)), EF.forEach((function(FF) {
              return FF(LF)
            })))
          },
          subscribe: function(FF) {
            return EF.add(FF), FF(LF), {
              unsubscribe: function() {
                return EF.delete(FF)
              }
            }
          },
          start: function(EF) {
            if (EF) {
              var UF = "object" == typeof EF ? EF : {
                context: FF.config.context,
                value: EF
              };
              LF = {
                value: UF.value,
                actions: [],
                context: UF.context,
                matches: zp(UF.value)
              }
            }
            return yF = Dp.Running, lp(LF, Kp), VF
          },
          stop: function() {
            return yF = Dp.Stopped, EF.clear(), VF
          },
          get state() {
            return LF
          },
          get status() {
            return yF
          }
        };
      return VF
    }

    function jp(FF, LF) {
      let {
        getCastFn: yF,
        applyEventsSynchronously: EF,
        emitter: VF
      } = LF;
      return Op(Sp({
        id: "player",
        context: FF,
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
          castEvent: mp({
            lastPlayedEvent: (FF, LF) => "CAST_EVENT" === LF.type ? LF.payload.event : FF.lastPlayedEvent
          }),
          recordTimeOffset: mp(((FF, LF) => {
            let yF = FF.timeOffset;
            return "payload" in LF && "timeOffset" in LF.payload && (yF = LF.payload.timeOffset), {
              ...FF,
              timeOffset: yF,
              baselineTime: FF.events[0].timestamp + yF
            }
          })),
          play(FF) {
            var LF;
            const {
              timer: UF,
              events: ZF,
              baselineTime: pF,
              lastPlayedEvent: uF
            } = FF;
            UF.clear();
            for (const yF of ZF) np(yF, pF);
            const HF = function(FF, LF) {
              for (let yF = FF.length - 1; yF >= 0; yF--) {
                const EF = FF[yF];
                if (EF.type === tZ.Meta && EF.timestamp <= LF) return FF.slice(yF)
              }
              return FF
            }(ZF, pF);
            let NF = null == uF ? void 0 : uF.timestamp;
            (null == uF ? void 0 : uF.type) === tZ.IncrementalSnapshot && uF.data.source === XZ.MouseMove && (NF = uF.timestamp + (null == (LF = uF.data.positions[0]) ? void 0 : LF.timeOffset)), pF < (NF || 0) && VF.emit(DZ.PlayBack);
            const rF = new Array;
            for (const EF of HF)
              if (!(NF && NF < pF && (EF.timestamp <= NF || EF === uF)))
                if (EF.timestamp < pF) rF.push(EF);
                else {
                  const FF = yF(EF, !1);
                  UF.addAction({
                    doAction: () => {
                      FF()
                    },
                    delay: EF.delay
                  })
                } EF(rF), VF.emit(DZ.Flush), UF.start()
          },
          pause(FF) {
            FF.timer.clear()
          },
          resetLastPlayedEvent: mp((FF => ({
            ...FF,
            lastPlayedEvent: null
          }))),
          startLive: mp({
            baselineTime: (FF, LF) => (FF.timer.start(), "TO_LIVE" === LF.type && LF.payload.baselineTime ? LF.payload.baselineTime : Date.now())
          }),
          addEvent: mp(((FF, LF) => {
            const {
              baselineTime: EF,
              timer: VF,
              events: UF
            } = FF;
            if ("ADD_EVENT" === LF.type) {
              const {
                event: FF
              } = LF.payload;
              np(FF, EF);
              let ZF = UF.length - 1;
              if (!UF[ZF] || UF[ZF].timestamp <= FF.timestamp) UF.push(FF);
              else {
                let LF = -1,
                  yF = 0;
                for (; yF <= ZF;) {
                  const LF = Math.floor((yF + ZF) / 2);
                  UF[LF].timestamp <= FF.timestamp ? yF = LF + 1 : ZF = LF - 1
                } - 1 === LF && (LF = yF), UF.splice(LF, 0, FF)
              }
              const pF = FF.timestamp < EF,
                uF = yF(FF, pF);
              pF ? uF() : VF.isActive() && VF.addAction({
                doAction: () => {
                  uF()
                },
                delay: FF.delay
              })
            }
            return {
              ...FF,
              events: UF
            }
          }))
        }
      }))
    }
    const Yp = new Map;

    function xp(FF, LF) {
      let yF = Yp.get(FF);
      return yF || (yF = new Map, Yp.set(FF, yF)), yF.has(LF) || yF.set(LF, []), yF.get(LF)
    }

    function Tp(FF, LF, yF) {
      return async EF => {
        if (EF && "object" === typeof EF && "rr_type" in EF) {
          if (yF && (yF.isUnchanged = !1), "ImageBitmap" === EF.rr_type && "args" in EF) {
            const VF = await Tp(FF, LF, yF)(EF.args);
            return await createImageBitmap.apply(null, VF)
          }
          if ("index" in EF) {
            if (yF || null === LF) return EF;
            const {
              rr_type: FF,
              index: VF
            } = EF;
            return xp(LF, FF)[VF]
          }
          if ("args" in EF) {
            const {
              rr_type: VF,
              args: UF
            } = EF;
            return new(0, window[VF])(...await Promise.all(UF.map(Tp(FF, LF, yF))))
          }
          if ("base64" in EF) return function(FF) {
            var LF, yF, EF, VF, UF, ZF = .75 * FF.length,
              pF = FF.length,
              uF = 0;
            "=" === FF[FF.length - 1] && (ZF--, "=" === FF[FF.length - 2] && ZF--);
            var HF = new ArrayBuffer(ZF),
              NF = new Uint8Array(HF);
            for (LF = 0; LF < pF; LF += 4) yF = pp[FF.charCodeAt(LF)], EF = pp[FF.charCodeAt(LF + 1)], VF = pp[FF.charCodeAt(LF + 2)], UF = pp[FF.charCodeAt(LF + 3)], NF[uF++] = yF << 2 | EF >> 4, NF[uF++] = (15 & EF) << 4 | VF >> 2, NF[uF++] = (3 & VF) << 6 | 63 & UF;
            return HF
          }(EF.base64);
          if ("src" in EF) {
            const LF = FF.get(EF.src);
            if (LF) return LF;
            {
              const LF = new Image;
              return LF.src = EF.src, FF.set(EF.src, LF), LF
            }
          }
          if ("data" in EF && "Blob" === EF.rr_type) {
            const VF = await Promise.all(EF.data.map(Tp(FF, LF, yF)));
            return new Blob(VF, {
              type: EF.type
            })
          }
        } else if (Array.isArray(EF)) {
          return await Promise.all(EF.map(Tp(FF, LF, yF)))
        }
        return EF
      }
    }
    const ip = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function dp(FF) {
      let {
        mutation: LF,
        target: yF,
        type: EF,
        imageMap: VF,
        errorHandler: UF
      } = FF;
      try {
        const FF = function(FF, LF) {
          try {
            return LF === nZ.WebGL ? FF.getContext("webgl") || FF.getContext("experimental-webgl") : FF.getContext("webgl2")
          } catch (yF) {
            return null
          }
        }(yF, EF);
        if (!FF) return;
        if (LF.setter) return void(FF[LF.property] = LF.args[0]);
        const UF = FF[LF.property],
          ZF = await Promise.all(LF.args.map(Tp(VF, FF)));
        ! function(FF, LF) {
          if (!(null == LF ? void 0 : LF.constructor)) return;
          const {
            name: yF
          } = LF.constructor;
          if (!ip.includes(yF)) return;
          const EF = xp(FF, yF);
          EF.includes(LF) || EF.push(LF)
        }(FF, UF.apply(FF, ZF))
      } catch (ZF) {
        UF(LF, ZF)
      }
    }
    async function Fu(FF) {
      let {
        event: LF,
        mutation: yF,
        target: EF,
        imageMap: VF,
        canvasEventMap: UF,
        errorHandler: ZF
      } = FF;
      try {
        const FF = UF.get(LF) || yF,
          pF = "commands" in FF ? FF.commands : [FF];
        if ([nZ.WebGL, nZ.WebGL2].includes(yF.type)) {
          for (let FF = 0; FF < pF.length; FF++) {
            const LF = pF[FF];
            await dp({
              mutation: LF,
              type: yF.type,
              target: EF,
              imageMap: VF,
              errorHandler: ZF
            })
          }
          return
        }
        await async function(FF) {
          let {
            event: LF,
            mutations: yF,
            target: EF,
            imageMap: VF,
            errorHandler: UF
          } = FF;
          const ZF = EF.getContext("2d");
          if (!ZF) return void UF(yF[0], new Error("Canvas context is null"));
          const pF = yF.map((async FF => Promise.all(FF.args.map(Tp(VF, ZF)))));
          (await Promise.all(pF)).forEach(((FF, EF) => {
            const pF = yF[EF];
            try {
              if (pF.setter) return void(ZF[pF.property] = pF.args[0]);
              const yF = ZF[pF.property];
              "drawImage" === pF.property && "string" === typeof pF.args[0] ? (VF.get(LF), yF.apply(ZF, pF.args)) : yF.apply(ZF, FF)
            } catch (uF) {
              UF(pF, uF)
            }
          }))
        }({
          event: LF,
          mutations: pF,
          target: EF,
          imageMap: VF,
          errorHandler: ZF
        })
      } catch (pF) {
        ZF(yF, pF)
      }
    }
    class Lu {
      constructor(FF) {
        UF(this, "mediaMap", new Map), UF(this, "warn"), UF(this, "service"), UF(this, "speedService"), UF(this, "emitter"), UF(this, "getCurrentTime"), UF(this, "metadataCallbackMap", new Map), this.warn = FF.warn, this.service = FF.service, this.speedService = FF.speedService, this.emitter = FF.emitter, this.getCurrentTime = FF.getCurrentTime, this.emitter.on(DZ.Start, this.start.bind(this)), this.emitter.on(DZ.SkipStart, this.start.bind(this)), this.emitter.on(DZ.Pause, this.pause.bind(this)), this.emitter.on(DZ.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((LF, yF) => {
          this.syncTargetWithState(yF), FF.pause && yF.pause()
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
      seekTo(FF) {
        let {
          time: LF,
          target: yF,
          mediaState: EF
        } = FF;
        if (EF.isPlaying) {
          const FF = (LF - EF.lastInteractionTimeOffset) / 1e3 * EF.playbackRate,
            VF = "duration" in yF && yF.duration;
          if (Number.isNaN(VF)) return void this.waitForMetadata(yF);
          let UF = EF.currentTimeAtLastInteraction + FF;
          yF.loop && !1 !== VF && (UF %= VF), yF.currentTime = UF
        } else yF.pause(), yF.currentTime = EF.currentTimeAtLastInteraction
      }
      waitForMetadata(FF) {
        if (this.metadataCallbackMap.has(FF)) return;
        if (!("addEventListener" in FF)) return;
        const LF = () => {
          this.metadataCallbackMap.delete(FF);
          const LF = this.mediaMap.get(FF);
          LF && this.seekTo({
            time: this.getCurrentTime(),
            target: FF,
            mediaState: LF
          })
        };
        this.metadataCallbackMap.set(FF, LF), FF.addEventListener("loadedmetadata", LF, {
          once: !0
        })
      }
      getMediaStateFromMutation(FF) {
        let {
          target: LF,
          timeOffset: yF,
          mutation: EF
        } = FF;
        const VF = this.mediaMap.get(LF),
          {
            type: UF,
            playbackRate: ZF,
            currentTime: pF,
            muted: uF,
            volume: HF,
            loop: NF
          } = EF;
        return {
          isPlaying: UF === IZ.Play || UF !== IZ.Pause && ((null == VF ? void 0 : VF.isPlaying) || null !== LF.getAttribute("autoplay")),
          currentTimeAtLastInteraction: pF ?? (null == VF ? void 0 : VF.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: yF,
          playbackRate: ZF ?? (null == VF ? void 0 : VF.playbackRate) ?? 1,
          volume: HF ?? (null == VF ? void 0 : VF.volume) ?? 1,
          muted: uF ?? (null == VF ? void 0 : VF.muted) ?? null === LF.getAttribute("muted"),
          loop: NF ?? (null == VF ? void 0 : VF.loop) ?? null === LF.getAttribute("loop")
        }
      }
      syncTargetWithState(FF) {
        const LF = this.mediaMap.get(FF);
        if (!LF) return;
        const {
          muted: yF,
          loop: EF,
          volume: VF,
          isPlaying: UF
        } = LF, ZF = this.service.state.matches("paused"), pF = LF.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: FF,
            mediaState: LF
          }), FF.volume !== VF && (FF.volume = VF), FF.muted = yF, FF.loop = EF, FF.playbackRate !== pF && (FF.playbackRate = pF), UF && !ZF ? FF.play() : FF.pause()
        } catch (uF) {
          this.warn(`Failed to replay media interactions: ${uF.message||uF}`)
        }
      }
      addMediaElements(FF, LF, yF) {
        if (!["AUDIO", "VIDEO"].includes(FF.nodeName)) return;
        const EF = FF,
          VF = yF.getMeta(EF);
        if (!VF || !("attributes" in VF)) return;
        const UF = this.service.state.matches("paused"),
          ZF = VF.attributes;
        let pF = !1;
        pF = ZF.rr_mediaState ? "played" === ZF.rr_mediaState : null !== EF.getAttribute("autoplay"), pF && UF && EF.pause();
        let uF = 1;
        "number" === typeof ZF.rr_mediaPlaybackRate && (uF = ZF.rr_mediaPlaybackRate);
        let HF = !1;
        HF = "boolean" === typeof ZF.rr_mediaMuted ? ZF.rr_mediaMuted : null !== EF.getAttribute("muted");
        let NF = !1;
        NF = "boolean" === typeof ZF.rr_mediaLoop ? ZF.rr_mediaLoop : null !== EF.getAttribute("loop");
        let rF = 1;
        "number" === typeof ZF.rr_mediaVolume && (rF = ZF.rr_mediaVolume);
        let AF = 0;
        "number" === typeof ZF.rr_mediaCurrentTime && (AF = ZF.rr_mediaCurrentTime), this.mediaMap.set(EF, {
          isPlaying: pF,
          currentTimeAtLastInteraction: AF,
          lastInteractionTimeOffset: LF,
          playbackRate: uF,
          volume: rF,
          muted: HF,
          loop: NF
        }), this.syncTargetWithState(EF)
      }
      mediaMutation(FF) {
        let {
          target: LF,
          timeOffset: yF,
          mutation: EF
        } = FF;
        this.mediaMap.set(LF, this.getMediaStateFromMutation({
          target: LF,
          timeOffset: yF,
          mutation: EF
        })), this.syncTargetWithState(LF)
      }
      isSupportedMediaElement(FF) {
        return ["AUDIO", "VIDEO"].includes(FF.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function yu(FF, LF) {
      if ("DIALOG" !== FF.nodeName || FF instanceof FU) return;
      const yF = FF,
        EF = yF.open,
        VF = EF && yF.matches("dialog:modal"),
        UF = yF.getAttribute("rr_open_mode"),
        ZF = "string" === typeof(null == LF ? void 0 : LF.attributes.open) || "string" === typeof yF.getAttribute("open"),
        pF = "modal" === UF;
      EF && !(VF && "non-modal" === UF || !VF && pF) || (yF.isConnected ? (EF && yF.close(), ZF && (pF ? yF.showModal() : yF.show())) : console.warn("dialog is not attached to the dom", yF))
    }

    function Eu(FF, LF) {
      if ("DIALOG" !== FF.nodeName || FF instanceof FU) return;
      const yF = FF;
      yF.isConnected ? null === LF.attributes.open && (yF.removeAttribute("open"), yF.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", yF)
    }
    const Vu = function(FF) {
        return {
          all: FF = FF || new Map,
          on: function(LF, yF) {
            var EF = FF.get(LF);
            EF ? EF.push(yF) : FF.set(LF, [yF])
          },
          off: function(LF, yF) {
            var EF = FF.get(LF);
            EF && (yF ? EF.splice(EF.indexOf(yF) >>> 0, 1) : FF.set(LF, []))
          },
          emit: function(LF, yF) {
            var EF = FF.get(LF);
            EF && EF.slice().map((function(FF) {
              FF(yF)
            })), (EF = FF.get("*")) && EF.slice().map((function(FF) {
              FF(LF, yF)
            }))
          }
        }
      },
      Uu = "[replayer]",
      Zu = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function pu(FF) {
      return FF.type == tZ.IncrementalSnapshot && (FF.data.source == XZ.TouchMove || FF.data.source == XZ.MouseInteraction && FF.data.type == kZ.TouchStart)
    }
    class uu {
      constructor(FF, LF) {
        var yF = this;
        if (UF(this, "wrapper"), UF(this, "iframe"), UF(this, "UNSAFE_replayCanvas", !1), UF(this, "service"), UF(this, "speedService"), UF(this, "config"), UF(this, "usingVirtualDom", !1), UF(this, "virtualDom", new aU), UF(this, "mouse"), UF(this, "mouseTail", null), UF(this, "tailPositions", []), UF(this, "emitter", Vu()), UF(this, "nextUserInteractionEvent"), UF(this, "legacy_missingNodeRetryMap", {}), UF(this, "cache", Ty()), UF(this, "imageMap", new Map), UF(this, "canvasEventMap", new Map), UF(this, "mirror", fF()), UF(this, "styleMirror", new aZ), UF(this, "mediaManager"), UF(this, "firstFullSnapshot", null), UF(this, "newDocumentQueue", []), UF(this, "mousePos", null), UF(this, "touchActive", null), UF(this, "lastMouseDownEvent", null), UF(this, "lastHoveredRootNode"), UF(this, "lastSelectionData", null), UF(this, "constructedStyleMutations", []), UF(this, "adoptedStyleSheets", []), UF(this, "handleResize", (FF => {
            this.iframe.style.display = "inherit";
            for (const LF of [this.mouseTail, this.iframe]) LF && (LF.setAttribute("width", String(FF.width)), LF.setAttribute("height", String(FF.height)))
          })), UF(this, "applyEventsSynchronously", (FF => {
            for (const LF of FF) {
              switch (LF.type) {
                case tZ.DomContentLoaded:
                case tZ.Load:
                  continue;
                case tZ.FullSnapshot:
                case tZ.Meta:
                case tZ.Plugin:
                case tZ.IncrementalSnapshot:
              }
              this.getCastFn(LF, !0)()
            }
          })), UF(this, "getCastFn", (function(FF) {
            let LF, EF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (FF.type) {
              case tZ.DomContentLoaded:
              case tZ.Load:
                break;
              case tZ.Custom:
                LF = () => {
                  yF.emitter.emit(DZ.CustomEvent, FF)
                };
                break;
              case tZ.Meta:
                LF = () => yF.emitter.emit(DZ.Resize, {
                  width: FF.data.width,
                  height: FF.data.height
                });
                break;
              case tZ.FullSnapshot:
                LF = () => {
                  var LF;
                  if (yF.firstFullSnapshot) {
                    if (yF.firstFullSnapshot === FF) return void(yF.firstFullSnapshot = !0)
                  } else yF.firstFullSnapshot = !0;
                  yF.mediaManager.reset(), yF.styleMirror.reset(), yF.rebuildFullSnapshot(FF, EF), null == (LF = yF.iframe.contentWindow) || LF.scrollTo(FF.data.initialOffset)
                };
                break;
              case tZ.IncrementalSnapshot:
                LF = () => {
                  if (yF.applyIncremental(FF, EF), !EF && (FF === yF.nextUserInteractionEvent && (yF.nextUserInteractionEvent = null, yF.backToNormal()), yF.config.skipInactive && !yF.nextUserInteractionEvent)) {
                    for (const LF of yF.service.state.context.events)
                      if (!(LF.timestamp <= FF.timestamp) && yF.isUserInteraction(LF)) {
                        LF.delay - FF.delay > yF.config.inactivePeriodThreshold * yF.speedService.state.context.timer.speed && (yF.nextUserInteractionEvent = LF);
                        break
                      } if (yF.nextUserInteractionEvent) {
                      const LF = yF.nextUserInteractionEvent.delay - FF.delay,
                        EF = {
                          speed: Math.min(Math.round(LF / 5e3), yF.config.maxSpeed)
                        };
                      yF.speedService.send({
                        type: "FAST_FORWARD",
                        payload: EF
                      }), yF.emitter.emit(DZ.SkipStart, EF)
                    }
                  }
                }
            }
            return () => {
              LF && LF();
              for (const LF of yF.config.plugins || []) LF.handler && LF.handler(FF, EF, {
                replayer: yF
              });
              yF.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: FF
                }
              });
              const VF = yF.service.state.context.events.length - 1;
              if (!yF.config.liveMode && FF === yF.service.state.context.events[VF]) {
                const LF = () => {
                  VF < yF.service.state.context.events.length - 1 || (yF.backToNormal(), yF.service.send("END"), yF.emitter.emit(DZ.Finish))
                };
                let EF = 50;
                FF.type === tZ.IncrementalSnapshot && FF.data.source === XZ.MouseMove && FF.data.positions.length && (EF += Math.max(0, -FF.data.positions[0].timeOffset)), setTimeout(LF, EF)
              }
              yF.emitter.emit(DZ.EventCast, FF)
            }
          })), !(null == LF ? void 0 : LF.liveMode) && FF.length < 2) throw new Error("Replayer need at least 2 events.");
        const EF = {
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
          mouseTail: Zu,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, EF, LF), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(DZ.Resize, this.handleResize), this.setupDom();
        for (const UF of this.config.plugins || []) UF.getMirror && UF.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(DZ.Flush, (() => {
          if (this.usingVirtualDom) {
            const yF = {
              mirror: this.mirror,
              applyCanvas: (FF, LF, yF) => {
                Fu({
                  event: FF,
                  mutation: LF,
                  target: yF,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (FF, LF) => {
                FF.source === XZ.StyleSheetRule ? this.applyStyleSheetRule(FF, LF) : FF.source === XZ.StyleDeclaration && this.applyStyleDeclaration(FF, LF)
              },
              afterAppend: (FF, LF) => {
                for (const yF of this.config.plugins || []) yF.onBuild && yF.onBuild(FF, {
                  id: LF,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              bU(this.iframe.contentDocument, this.virtualDom, yF, this.virtualDom.mirror)
            } catch (FF) {
              this.warn(FF)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const FF in this.legacy_missingNodeRetryMap) try {
                const LF = this.legacy_missingNodeRetryMap[FF],
                  EF = QU(LF.node, this.mirror, this.virtualDom.mirror);
                bU(EF, LF.node, yF, this.virtualDom.mirror), LF.node = EF
              } catch (LF) {
                this.warn(LF)
              }
            this.constructedStyleMutations.forEach((FF => {
              this.applyStyleSheetMutation(FF)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((FF => {
              this.applyAdoptedStyleSheet(FF)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [FF, LF] = this.lastMouseDownEvent;
            FF.dispatchEvent(LF)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(DZ.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const VF = new Pp([], {
          speed: this.config.speed
        });
        this.service = jp({
          events: FF.map((FF => LF && LF.unpackFn ? LF.unpackFn(FF) : FF)).sort(((FF, LF) => FF.timestamp - LF.timestamp)),
          timer: VF,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((FF => {
          this.emitter.emit(DZ.StateChange, {
            player: FF
          })
        })), this.speedService = Op(Sp({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: VF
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
            setSpeed: (FF, LF) => {
              "payload" in LF && FF.timer.setSpeed(LF.payload.speed)
            },
            recordSpeed: mp({
              normalSpeed: FF => FF.timer.speed
            }),
            restoreSpeed: FF => {
              FF.timer.setSpeed(FF.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((FF => {
          this.emitter.emit(DZ.StateChange, {
            speed: FF
          })
        })), this.mediaManager = new Lu({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const ZF = this.service.state.context.events.find((FF => FF.type === tZ.Meta)),
          pF = this.service.state.context.events.find((FF => FF.type === tZ.FullSnapshot));
        if (ZF) {
          const {
            width: FF,
            height: LF
          } = ZF.data;
          setTimeout((() => {
            this.emitter.emit(DZ.Resize, {
              width: FF,
              height: LF
            })
          }), 0)
        }
        pF && setTimeout((() => {
          var FF;
          this.firstFullSnapshot || (this.firstFullSnapshot = pF, this.rebuildFullSnapshot(pF), null == (FF = this.iframe.contentWindow) || FF.scrollTo(pF.data.initialOffset))
        }), 1), this.service.state.context.events.find(pu) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(FF, LF) {
        return this.emitter.on(FF, LF), this
      }
      off(FF, LF) {
        return this.emitter.off(FF, LF), this
      }
      setConfig(FF) {
        Object.keys(FF).forEach((LF => {
          FF[LF], this.config[LF] = FF[LF]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof FF.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: FF.speed
          }
        }), "undefined" !== typeof FF.mouseTail && (!1 === FF.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const FF = this.service.state.context.events[0],
          LF = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: FF.timestamp,
          endTime: LF.timestamp,
          totalTime: LF.timestamp - FF.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: FF,
          events: LF
        } = this.service.state.context;
        return FF - LF[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var LF, yF;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: FF
          }
        }), null == (yF = null == (LF = this.iframe.contentDocument) ? void 0 : LF.getElementsByTagName("html")[0]) || yF.classList.remove("rrweb-paused"), this.emitter.emit(DZ.Start)
      }
      pause(FF) {
        var LF, yF;
        void 0 === FF && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof FF && (this.play(FF), this.service.send({
          type: "PAUSE"
        })), null == (yF = null == (LF = this.iframe.contentDocument) ? void 0 : LF.getElementsByTagName("html")[0]) || yF.classList.add("rrweb-paused"), this.emitter.emit(DZ.Pause)
      }
      resume() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(FF), this.emitter.emit(DZ.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(DZ.Destroy)
      }
      startLive(FF) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: FF
          }
        })
      }
      addEvent(FF) {
        const LF = this.config.unpackFn ? this.config.unpackFn(FF) : FF;
        pu(LF) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: LF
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
        this.cache = Ty()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(FF) {
          var LF;
          if (!FF.root.isConnected) throw new Error(iy);
          const yF = FF.root.ownerDocument.createElement("iframe");
          for (const [VF, UF] of Object.entries(FF.iframeAttributes || {})) "sandbox" !== VF && yF.setAttribute(VF, UF);
          yF.setAttribute("sandbox", "allow-same-origin"), FF.root.appendChild(yF);
          const EF = yF.contentDocument;
          if (!EF || !yF.contentWindow) throw null == (LF = yF.parentNode) || LF.removeChild(yF), new Error(iy);
          return dy.add(EF), yF
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (kp(this.iframe.contentWindow, this.iframe.contentDocument), AZ(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const yF = [],
          EF = new Set,
          VF = (LF, VF) => {
            if ("DIALOG" === LF.nodeName && EF.add(LF), this.collectIframeAndAttachDocument(yF, LF), this.mediaManager.isSupportedMediaElement(LF)) {
              const {
                events: yF
              } = this.service.state.context;
              this.mediaManager.addMediaElements(LF, FF.timestamp - yF[0].timestamp, this.mirror)
            }
            for (const FF of this.config.plugins || []) FF.onBuild && FF.onBuild(LF, {
              id: VF,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), VE(FF.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: VF,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), VF(this.iframe.contentDocument, FF.data.node.id);
        for (const {
            mutationInQueue: pF,
            builtNode: uF
          }
          of yF) this.attachDocumentToIframe(pF, uF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== pF));
        const {
          documentElement: UF,
          head: ZF
        } = this.iframe.contentDocument;
        this.insertStyleRules(UF, ZF), EF.forEach((FF => yu(FF))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(DZ.FullsnapshotRebuilded, FF), LF || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(FF, LF) {
        var yF;
        const EF = (VF = this.config.blockClass, [`.${VF} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var VF;
        if (this.config.pauseAnimation && EF.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), EF.length)
          if (this.usingVirtualDom) {
            const yF = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(yF, cU(yF, this.virtualDom.unserializedId)), FF.insertBefore(yF, LF), yF.rules.push({
              source: XZ.StyleSheetRule,
              adds: EF.map(((FF, LF) => ({
                rule: FF,
                index: LF
              })))
            })
          } else {
            const VF = document.createElement("style");
            FF.insertBefore(VF, LF);
            for (let FF = 0; FF < EF.length; FF++) null == (yF = VF.sheet) || yF.insertRule(EF[FF], FF)
          }
      }
      attachDocumentToIframe(FF, LF) {
        const yF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          EF = [],
          VF = new Set,
          UF = (FF, UF) => {
            "DIALOG" === FF.nodeName && VF.add(FF), this.collectIframeAndAttachDocument(EF, FF);
            const ZF = yF.getMeta(FF);
            if ((null == ZF ? void 0 : ZF.type) === WZ.Element && "HTML" === (null == ZF ? void 0 : ZF.tagName.toUpperCase())) {
              const {
                documentElement: FF,
                head: yF
              } = LF.contentDocument;
              this.insertStyleRules(FF, yF)
            }
            if (!this.usingVirtualDom)
              for (const LF of this.config.plugins || []) LF.onBuild && LF.onBuild(FF, {
                id: UF,
                replayer: this
              })
          };
        EE(FF.node, {
          doc: LF.contentDocument,
          mirror: yF,
          hackCss: !0,
          skipChild: !1,
          afterAppend: UF,
          cache: this.cache
        }), UF(LF.contentDocument, FF.node.id);
        for (const {
            mutationInQueue: ZF,
            builtNode: pF
          }
          of EF) this.attachDocumentToIframe(ZF, pF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== ZF));
        VF.forEach((FF => yu(FF)))
      }
      collectIframeAndAttachDocument(FF, LF) {
        if (GZ(LF, this.mirror)) {
          const yF = this.newDocumentQueue.find((FF => FF.parentId === this.mirror.getId(LF)));
          yF && FF.push({
            mutationInQueue: yF,
            builtNode: LF
          })
        }
      }
      waitForStylesheetLoad() {
        var FF;
        const LF = null == (FF = this.iframe.contentDocument) ? void 0 : FF.head;
        if (LF) {
          const FF = new Set;
          let yF, EF = this.service.state;
          const VF = () => {
            EF = this.service.state
          };
          this.emitter.on(DZ.Start, VF), this.emitter.on(DZ.Pause, VF);
          const UF = () => {
            this.emitter.off(DZ.Start, VF), this.emitter.off(DZ.Pause, VF)
          };
          LF.querySelectorAll('link[rel="stylesheet"]').forEach((LF => {
            LF.sheet || (FF.add(LF), LF.addEventListener("load", (() => {
              FF.delete(LF), 0 === FF.size && -1 !== yF && (EF.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(DZ.LoadStylesheetEnd), yF && clearTimeout(yF), UF())
            })))
          })), FF.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(DZ.LoadStylesheetStart), yF = setTimeout((() => {
            EF.matches("playing") && this.play(this.getCurrentTime()), yF = -1, UF()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const FF = [];
        for (const LF of this.service.state.context.events)
          if (LF.type === tZ.IncrementalSnapshot && LF.data.source === XZ.CanvasMutation) {
            FF.push(this.deserializeAndPreloadCanvasEvents(LF.data, LF));
            ("commands" in LF.data ? LF.data.commands : [LF.data]).forEach((FF => {
              this.preloadImages(FF, LF)
            }))
          } return Promise.all(FF)
      }
      preloadImages(FF, LF) {
        if ("drawImage" === FF.property && "string" === typeof FF.args[0] && !this.imageMap.has(LF)) {
          const FF = document.createElement("canvas"),
            LF = FF.getContext("2d"),
            yF = null == LF ? void 0 : LF.createImageData(FF.width, FF.height);
          null == LF || LF.putImageData(yF, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(FF, LF) {
        if (!this.canvasEventMap.has(LF)) {
          const yF = {
            isUnchanged: !0
          };
          if ("commands" in FF) {
            const EF = await Promise.all(FF.commands.map((async FF => {
              const LF = await Promise.all(FF.args.map(Tp(this.imageMap, null, yF)));
              return {
                ...FF,
                args: LF
              }
            })));
            !1 === yF.isUnchanged && this.canvasEventMap.set(LF, {
              ...FF,
              commands: EF
            })
          } else {
            const EF = await Promise.all(FF.args.map(Tp(this.imageMap, null, yF)));
            !1 === yF.isUnchanged && this.canvasEventMap.set(LF, {
              ...FF,
              args: EF
            })
          }
        }
      }
      applyIncremental(FF, LF) {
        var yF, EF, VF;
        const {
          data: UF
        } = FF;
        switch (UF.source) {
          case XZ.Mutation:
            try {
              this.applyMutation(UF, LF)
            } catch (ZF) {
              this.warn(`Exception in mutation ${ZF.message||ZF}`, UF)
            }
            break;
          case XZ.Drag:
          case XZ.TouchMove:
          case XZ.MouseMove:
            if (LF) {
              const FF = UF.positions[UF.positions.length - 1];
              this.mousePos = {
                x: FF.x,
                y: FF.y,
                id: FF.id,
                debugData: UF
              }
            } else UF.positions.forEach((yF => {
              const EF = {
                doAction: () => {
                  this.moveAndHover(yF.x, yF.y, yF.id, LF, UF)
                },
                delay: yF.timeOffset + FF.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(EF)
            })), this.timer.addAction({
              doAction() {},
              delay: FF.delay - (null == (yF = UF.positions[0]) ? void 0 : yF.timeOffset)
            });
            break;
          case XZ.MouseInteraction: {
            if (-1 === UF.id) break;
            const FF = new Event(XF(kZ[UF.type])),
              yF = this.mirror.Cz(UF.id);
            if (!yF) return this.debugNodeNotFound(UF, UF.id);
            this.emitter.emit(DZ.MouseInteraction, {
              type: UF.type,
              target: yF
            });
            const {
              triggerFocus: EF
            } = this.config;
            switch (UF.type) {
              case kZ.Blur:
                "blur" in yF && yF.blur();
                break;
              case kZ.Focus:
                EF && yF.focus && yF.focus({
                  preventScroll: !0
                });
                break;
              case kZ.Click:
              case kZ.TouchStart:
              case kZ.TouchEnd:
              case kZ.MouseDown:
              case kZ.MouseUp:
                LF ? (UF.type === kZ.TouchStart ? this.touchActive = !0 : UF.type === kZ.TouchEnd && (this.touchActive = !1), UF.type === kZ.MouseDown ? this.lastMouseDownEvent = [yF, FF] : UF.type === kZ.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: UF.x || 0,
                  y: UF.y || 0,
                  id: UF.id,
                  debugData: UF
                }) : (UF.type === kZ.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(UF.x || 0, UF.y || 0, UF.id, LF, UF), UF.type === kZ.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : UF.type === kZ.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : UF.type === kZ.TouchEnd ? this.mouse.classList.remove("touch-active") : yF.dispatchEvent(FF));
                break;
              case kZ.TouchCancel:
                LF ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                yF.dispatchEvent(FF)
            }
            break
          }
          case XZ.Scroll:
            if (-1 === UF.id) break;
            if (this.usingVirtualDom) {
              const FF = this.virtualDom.mirror.Cz(UF.id);
              if (!FF) return this.debugNodeNotFound(UF, UF.id);
              FF.scrollData = UF;
              break
            }
            this.applyScroll(UF, LF);
            break;
          case XZ.ViewportResize:
            this.emitter.emit(DZ.Resize, {
              width: UF.width,
              height: UF.height
            });
            break;
          case XZ.Input:
            if (-1 === UF.id) break;
            if (this.usingVirtualDom) {
              const FF = this.virtualDom.mirror.Cz(UF.id);
              if (!FF) return this.debugNodeNotFound(UF, UF.id);
              FF.inputData = UF;
              break
            }
            this.applyInput(UF);
            break;
          case XZ.MediaInteraction: {
            const LF = this.usingVirtualDom ? this.virtualDom.mirror.Cz(UF.id) : this.mirror.Cz(UF.id);
            if (!LF) return this.debugNodeNotFound(UF, UF.id);
            const yF = LF,
              {
                events: EF
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: yF,
              timeOffset: FF.timestamp - EF[0].timestamp,
              mutation: UF
            });
            break
          }
          case XZ.StyleSheetRule:
          case XZ.StyleDeclaration:
            this.usingVirtualDom ? UF.styleId ? this.constructedStyleMutations.push(UF) : UF.id && (null == (EF = this.virtualDom.mirror.Cz(UF.id)) || EF.rules.push(UF)) : this.applyStyleSheetMutation(UF);
            break;
          case XZ.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const LF = this.virtualDom.mirror.Cz(UF.id);
              if (!LF) return this.debugNodeNotFound(UF, UF.id);
              LF.canvasMutations.push({
                event: FF,
                mutation: UF
              })
            } else {
              const LF = this.mirror.Cz(UF.id);
              if (!LF) return this.debugNodeNotFound(UF, UF.id);
              Fu({
                event: FF,
                mutation: UF,
                target: LF,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case XZ.Font:
            try {
              const FF = new FontFace(UF.family, UF.buffer ? new Uint8Array(JSON.parse(UF.fontSource)) : UF.fontSource, UF.descriptors);
              null == (VF = this.iframe.contentDocument) || VF.fonts.add(FF)
            } catch (ZF) {
              this.warn(ZF)
            }
            break;
          case XZ.Selection:
            if (LF) {
              this.lastSelectionData = UF;
              break
            }
            this.applySelection(UF);
            break;
          case XZ.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(UF) : this.applyAdoptedStyleSheet(UF)
        }
      }
      applyMutation(FF, LF) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && LF && (this.usingVirtualDom = !0, WU(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const uF in this.legacy_missingNodeRetryMap) try {
            const FF = this.legacy_missingNodeRetryMap[uF],
              LF = DU(FF.node, this.virtualDom, this.mirror);
            LF && (FF.node = LF)
          } catch (pF) {
            this.warn(pF)
          }
        const yF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        FF.removes = FF.removes.filter((LF => !!yF.Cz(LF.id) || (this.warnNodeNotFound(FF, LF.id), !1))), FF.removes.forEach((LF => {
          var EF;
          const VF = yF.Cz(LF.id);
          if (!VF) return;
          let UF = yF.Cz(LF.parentId);
          if (!UF) return this.warnNodeNotFound(FF, LF.parentId);
          if (LF.isShadow && vZ(UF) && (UF = UF.shadowRoot), yF.removeNodeFromMap(VF), UF) try {
            UF.removeChild(VF), this.usingVirtualDom && "#text" === VF.nodeName && "STYLE" === UF.nodeName && (null == (EF = UF.rules) ? void 0 : EF.length) > 0 && (UF.rules = [])
          } catch (pF) {
            if (!(pF instanceof DOMException)) throw pF;
            this.warn("parent could not remove child in mutation", UF, VF, FF)
          }
        }));
        const EF = {
            ...this.legacy_missingNodeRetryMap
          },
          VF = [],
          UF = FF => {
            var LF, UF;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let ZF = yF.Cz(FF.parentId);
            if (!ZF) return FF.node.type === WZ.Document ? this.newDocumentQueue.push(FF) : VF.push(FF);
            FF.node.isShadow && (vZ(ZF) || ZF.attachShadow({
              mode: "open"
            }), ZF = ZF.shadowRoot);
            let pF = null,
              uF = null;
            if (FF.previousId && (pF = yF.Cz(FF.previousId)), FF.nextId && (uF = yF.Cz(FF.nextId)), (FF => {
                let LF = null;
                return FF.nextId && (LF = yF.Cz(FF.nextId)), null !== FF.nextId && void 0 !== FF.nextId && -1 !== FF.nextId && !LF
              })(FF)) return VF.push(FF);
            if (FF.node.rootId && !yF.Cz(FF.node.rootId)) return;
            const HF = FF.node.rootId ? yF.Cz(FF.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (GZ(ZF, yF)) return void this.attachDocumentToIframe(FF, ZF);
            const NF = (FF, LF) => {
                if (!this.usingVirtualDom) {
                  yu(FF);
                  for (const yF of this.config.plugins || []) yF.onBuild && yF.onBuild(FF, {
                    id: LF,
                    replayer: this
                  })
                }
              },
              rF = EE(FF.node, {
                doc: HF,
                mirror: yF,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: NF
              });
            if (-1 === FF.previousId || -1 === FF.nextId) return void(EF[FF.node.id] = {
              node: rF,
              mutation: FF
            });
            const AF = yF.getMeta(ZF);
            if (AF && AF.type === WZ.Element && FF.node.type === WZ.Text) {
              const FF = Array.isArray(ZF.childNodes) ? ZF.childNodes : Array.from(ZF.childNodes);
              if ("textarea" === AF.tagName)
                for (const LF of FF) LF.nodeType === ZF.TEXT_NODE && ZF.removeChild(LF);
              else if ("style" === AF.tagName && 1 === FF.length)
                for (const LF of FF) LF.nodeType !== ZF.TEXT_NODE || yF.hasNode(LF) || (rF.textContent = LF.textContent, ZF.removeChild(LF))
            } else if ((null == AF ? void 0 : AF.type) === WZ.Document) {
              const yF = ZF;
              FF.node.type === WZ.DocumentType && (null == (LF = yF.childNodes[0]) ? void 0 : LF.nodeType) === Node.DOCUMENT_TYPE_NODE && yF.removeChild(yF.childNodes[0]), "HTML" === rF.nodeName && yF.documentElement && yF.removeChild(yF.documentElement)
            }
            if (pF && pF.nextSibling && pF.nextSibling.parentNode ? ZF.insertBefore(rF, pF.nextSibling) : uF && uF.parentNode ? ZF.contains(uF) ? ZF.insertBefore(rF, uF) : ZF.insertBefore(rF, null) : ZF.appendChild(rF), NF(rF, FF.node.id), this.usingVirtualDom && "#text" === rF.nodeName && "STYLE" === ZF.nodeName && (null == (UF = ZF.rules) ? void 0 : UF.length) > 0 && (ZF.rules = []), GZ(rF, this.mirror)) {
              const FF = this.mirror.getId(rF),
                LF = this.newDocumentQueue.find((LF => LF.parentId === FF));
              LF && (this.attachDocumentToIframe(LF, rF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== LF)))
            }(FF.previousId || FF.nextId) && this.legacy_resolveMissingNode(EF, ZF, rF, FF)
          };
        FF.adds.forEach((FF => {
          UF(FF)
        }));
        const ZF = Date.now();
        for (; VF.length;) {
          const FF = CZ(VF);
          if (VF.length = 0, Date.now() - ZF > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", FF);
            break
          }
          for (const LF of FF) {
            yF.Cz(LF.value.parentId) ? JZ(LF, (FF => {
              UF(FF)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", LF)
          }
        }
        Object.keys(EF).length && Object.assign(this.legacy_missingNodeRetryMap, EF), wZ(FF.texts).forEach((LF => {
          var EF;
          const VF = yF.Cz(LF.id);
          if (!VF) {
            if (FF.removes.find((FF => FF.id === LF.id))) return;
            return this.warnNodeNotFound(FF, LF.id)
          }
          const UF = VF.parentElement;
          if (LF.value && UF && "STYLE" === UF.tagName ? VF.textContent = xy(LF.value, this.cache) : VF.textContent = LF.value, this.usingVirtualDom) {
            const FF = VF.parentNode;
            (null == (EF = null == FF ? void 0 : FF.rules) ? void 0 : EF.length) > 0 && (FF.rules = [])
          }
        })), FF.attributes.forEach((LF => {
          var EF;
          const VF = yF.Cz(LF.id);
          if (!VF) {
            if (FF.removes.find((FF => FF.id === LF.id))) return;
            return this.warnNodeNotFound(FF, LF.id)
          }
          for (const FF in LF.attributes)
            if ("string" === typeof FF) {
              const ZF = LF.attributes[FF];
              if (null === ZF) VF.removeAttribute(FF), "open" === FF && Eu(VF, LF);
              else if ("string" === typeof ZF) try {
                if ("_cssText" === FF && ("LINK" === VF.nodeName || "STYLE" === VF.nodeName)) try {
                  const FF = yF.getMeta(VF),
                    EF = EE({
                      ...FF,
                      attributes: {
                        ...FF.attributes,
                        ...LF.attributes
                      }
                    }, {
                      doc: VF.ownerDocument,
                      mirror: yF,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(FF.attributes, LF.attributes);
                  const UF = VF.nextSibling,
                    ZF = VF.parentNode;
                  if (EF && ZF) {
                    ZF.removeChild(VF), ZF.insertBefore(EF, UF), yF.replace(LF.id, EF);
                    break
                  }
                } catch (UF) {}
                if ("value" === FF && "TEXTAREA" === VF.nodeName) {
                  const FF = VF;
                  FF.childNodes.forEach((LF => FF.removeChild(LF)));
                  const LF = null == (EF = VF.ownerDocument) ? void 0 : EF.createTextNode(ZF);
                  LF && FF.appendChild(LF)
                } else VF.setAttribute(FF, ZF);
                "rr_open_mode" === FF && "DIALOG" === VF.nodeName && yu(VF, LF)
              } catch (pF) {
                this.warn("An error occurred may due to the checkout feature.", pF)
              } else if ("style" === FF) {
                const FF = ZF,
                  LF = VF;
                for (const yF in FF)
                  if (!1 === FF[yF]) LF.style.removeProperty(yF);
                  else if (FF[yF] instanceof Array) {
                  const EF = FF[yF];
                  LF.style.setProperty(yF, EF[0], EF[1])
                } else {
                  const EF = FF[yF];
                  LF.style.setProperty(yF, EF)
                }
              }
            }
        }))
      }
      applyScroll(FF, LF) {
        var yF, EF;
        const VF = this.mirror.Cz(FF.id);
        if (!VF) return this.debugNodeNotFound(FF, FF.id);
        const UF = this.mirror.getMeta(VF);
        if (VF === this.iframe.contentDocument) null == (yF = this.iframe.contentWindow) || yF.scrollTo({
          top: FF.y,
          left: FF.x,
          behavior: LF ? "auto" : "smooth"
        });
        else if ((null == UF ? void 0 : UF.type) === WZ.Document) null == (EF = VF.defaultView) || EF.scrollTo({
          top: FF.y,
          left: FF.x,
          behavior: LF ? "auto" : "smooth"
        });
        else try {
          VF.scrollTo({
            top: FF.y,
            left: FF.x,
            behavior: LF ? "auto" : "smooth"
          })
        } catch (ZF) {}
      }
      applyInput(FF) {
        const LF = this.mirror.Cz(FF.id);
        if (!LF) return this.debugNodeNotFound(FF, FF.id);
        try {
          LF.checked = FF.isChecked, LF.value = FF.text
        } catch (yF) {}
      }
      applySelection(FF) {
        try {
          const LF = new Set,
            yF = FF.AA.map((FF => {
              let {
                start: yF,
                startOffset: EF,
                end: VF,
                endOffset: UF
              } = FF;
              const ZF = this.mirror.Cz(yF),
                pF = this.mirror.Cz(VF);
              if (!ZF || !pF) return;
              const uF = new Range;
              uF.setStart(ZF, EF), uF.setEnd(pF, UF);
              const HF = ZF.ownerDocument,
                NF = null == HF ? void 0 : HF.getSelection();
              return NF && LF.add(NF), {
                range: uF,
                selection: NF
              }
            }));
          LF.forEach((FF => FF.removeAllRanges())), yF.forEach((FF => {
            var LF;
            return FF && (null == (LF = FF.selection) ? void 0 : LF.addRange(FF.range))
          }))
        } catch (LF) {}
      }
      applyStyleSheetMutation(FF) {
        var LF;
        let yF = null;
        FF.styleId ? yF = this.styleMirror.getStyle(FF.styleId) : FF.id && (yF = (null == (LF = this.mirror.Cz(FF.id)) ? void 0 : LF.sheet) || null), yF && (FF.source === XZ.StyleSheetRule ? this.applyStyleSheetRule(FF, yF) : FF.source === XZ.StyleDeclaration && this.applyStyleDeclaration(FF, yF))
      }
      applyStyleSheetRule(FF, LF) {
        var yF, EF, VF, UF;
        if (null == (yF = FF.adds) || yF.forEach((FF => {
            let {
              rule: yF,
              index: EF
            } = FF;
            try {
              if (Array.isArray(EF)) {
                const {
                  positions: FF,
                  index: VF
                } = MZ(EF), UF = QZ(LF.cssRules, FF);
                null == UF || UF.insertRule(yF, VF)
              } else {
                const FF = void 0 === EF ? void 0 : Math.min(EF, LF.cssRules.length);
                null == LF || LF.insertRule(yF, FF)
              }
            } catch (VF) {}
          })), null == (EF = FF.removes) || EF.forEach((FF => {
            let {
              index: yF
            } = FF;
            try {
              if (Array.isArray(yF)) {
                const {
                  positions: FF,
                  index: EF
                } = MZ(yF), VF = QZ(LF.cssRules, FF);
                null == VF || VF.deleteRule(EF || 0)
              } else null == LF || LF.deleteRule(yF)
            } catch (EF) {}
          })), "string" === typeof FF.replace) try {
          null == (VF = LF.replace) || VF.call(LF, FF.replace)
        } catch (ZF) {}
        if ("string" === typeof FF.replaceSync) try {
          null == (UF = LF.replaceSync) || UF.call(LF, FF.replaceSync)
        } catch (ZF) {}
      }
      applyStyleDeclaration(FF, LF) {
        if (FF.set) {
          const yF = QZ(LF.rules, FF.index);
          (null == yF ? void 0 : yF.style) && yF.style.setProperty(FF.set.property, FF.set.value, FF.set.priority)
        }
        if (FF.remove) {
          const yF = QZ(LF.rules, FF.index);
          (null == yF ? void 0 : yF.style) && yF.style.removeProperty(FF.remove.property)
        }
      }
      applyAdoptedStyleSheet(FF) {
        var LF;
        const yF = this.mirror.Cz(FF.id);
        if (!yF) return;
        null == (LF = FF.styles) || LF.forEach((FF => {
          var LF;
          let EF = null,
            VF = null;
          if (vZ(yF) ? VF = (null == (LF = yF.ownerDocument) ? void 0 : LF.defaultView) || null : "#document" === yF.nodeName && (VF = yF.defaultView), VF) try {
            EF = new VF.CSSStyleSheet, this.styleMirror.add(EF, FF.styleId), this.applyStyleSheetRule({
              source: XZ.StyleSheetRule,
              adds: FF.rules
            }, EF)
          } catch (UF) {}
        }));
        let EF = 0;
        const VF = (FF, LF) => {
          const yF = LF.map((FF => this.styleMirror.getStyle(FF))).filter((FF => null !== FF));
          vZ(FF) ? FF.shadowRoot.adoptedStyleSheets = yF : "#document" === FF.nodeName && (FF.adoptedStyleSheets = yF), yF.length !== LF.length && EF < 10 && (setTimeout((() => VF(FF, LF)), 0 + 100 * EF), EF++)
        };
        VF(yF, FF.styleIds)
      }
      legacy_resolveMissingNode(FF, LF, yF, EF) {
        const {
          previousId: VF,
          nextId: UF
        } = EF, ZF = VF && FF[VF], pF = UF && FF[UF];
        if (ZF) {
          const {
            node: EF,
            mutation: VF
          } = ZF;
          LF.insertBefore(EF, yF), delete FF[VF.node.id], delete this.legacy_missingNodeRetryMap[VF.node.id], (VF.previousId || VF.nextId) && this.legacy_resolveMissingNode(FF, LF, EF, VF)
        }
        if (pF) {
          const {
            node: EF,
            mutation: VF
          } = pF;
          LF.insertBefore(EF, yF.nextSibling), delete FF[VF.node.id], delete this.legacy_missingNodeRetryMap[VF.node.id], (VF.previousId || VF.nextId) && this.legacy_resolveMissingNode(FF, LF, EF, VF)
        }
      }
      moveAndHover(FF, LF, yF, EF, VF) {
        const UF = this.mirror.Cz(yF);
        if (!UF) return this.debugNodeNotFound(VF, yF);
        const ZF = bZ(UF, this.iframe),
          pF = FF * ZF.absoluteScale + ZF.x,
          uF = LF * ZF.absoluteScale + ZF.y;
        this.mouse.style.left = `${pF}px`, this.mouse.style.top = `${uF}px`, EF || this.drawMouseTail({
          x: pF,
          y: uF
        }), this.hoverElements(UF)
      }
      drawMouseTail(FF) {
        if (!this.mouseTail) return;
        const {
          lineCap: LF,
          lineWidth: yF,
          strokeStyle: EF,
          duration: VF
        } = !0 === this.config.mouseTail ? Zu : Object.assign({}, Zu, this.config.mouseTail), UF = () => {
          if (!this.mouseTail) return;
          const FF = this.mouseTail.getContext("2d");
          FF && this.tailPositions.length && (FF.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), FF.beginPath(), FF.lineWidth = yF, FF.lineCap = LF, FF.strokeStyle = EF, FF.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((LF => FF.lineTo(LF.x, LF.y))), FF.stroke())
        };
        this.tailPositions.push(FF), UF(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((LF => LF !== FF)), UF()
        }), VF / this.speedService.state.context.timer.speed)
      }
      hoverElements(FF) {
        var LF;
        null == (LF = this.lastHoveredRootNode || this.iframe.contentDocument) || LF.querySelectorAll(".\\:hover").forEach((FF => {
          FF.classList.remove(":hover")
        })), this.lastHoveredRootNode = FF.getRootNode();
        let yF = FF;
        for (; yF;) yF.classList && yF.classList.add(":hover"), yF = yF.parentElement
      }
      isUserInteraction(FF) {
        return FF.type === tZ.IncrementalSnapshot && (FF.data.source > XZ.Mutation && FF.data.source <= XZ.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(DZ.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(FF, LF) {
        this.warn(`Node with id '${LF}' not found. `, FF)
      }
      warnCanvasMutationFailed(FF, LF) {
        this.warn("Has error on canvas update", LF, "canvas mutation:", FF)
      }
      debugNodeNotFound(FF, LF) {
        this.debug(`Node with id '${LF}' not found. `, FF)
      }
      warn() {
        if (this.config.showWarning) {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          this.config.logger.warn(Uu, ...LF)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          this.config.logger.log(Uu, ...LF)
        }
      }
    }
    const {
      addCustomEvent: Hu
    } = Xp, {
      freezePage: Nu
    } = Xp, {
      takeFullSnapshot: ru
    } = Xp
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);