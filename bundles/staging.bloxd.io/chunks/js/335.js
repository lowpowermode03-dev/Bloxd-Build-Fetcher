/*! For license information please see teh2lt.335.90463ce1.chunk.js.LICENSE.txt */
export const id = 335;
export const ids = [335];
export const modules = {
  43854: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => Cf,
      g: () => Uf,
      i: () => Jf,
      m: () => My
    });
    var kV, iV = Object.defineProperty,
      lV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? iV(VV, GV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FV
      }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
      fV = Object.defineProperty,
      KV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? fV(VV, GV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FV
      }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
      yV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(yV || {});
    const IV = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      dV = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      XV = {},
      MV = {};

    function LV(VV) {
      if (XV[VV]) return XV[VV];
      const GV = globalThis[VV],
        FV = GV.prototype,
        kV = VV in IV ? IV[VV] : void 0,
        iV = Boolean(kV && kV.every((VV => {
          var GV, kV;
          return Boolean(null == (kV = null == (GV = Object.getOwnPropertyDescriptor(FV, VV)) ? void 0 : GV.get) ? void 0 : kV.toString().includes("[native code]"))
        }))),
        lV = VV in dV ? dV[VV] : void 0,
        fV = Boolean(lV && lV.every((VV => {
          var GV;
          return "function" === typeof FV[VV] && (null == (GV = FV[VV]) ? void 0 : GV.toString().includes("[native code]"))
        })));
      if (iV && fV && !globalThis.Zone) return XV[VV] = GV.prototype, GV.prototype;
      try {
        const kV = document.createElement("iframe");
        kV.style.display = "none", document.body.appendChild(kV);
        const iV = kV.contentWindow;
        if (!iV) return GV.prototype;
        const lV = iV[VV].prototype;
        if (!lV) return kV.remove(), FV;
        const fV = navigator.userAgent;
        return fV.includes("Safari") && !fV.includes("Chrome") ? (kV.classList.add("rr-block"), kV.setAttribute("__rrwebUntaintedMutationObserver", ""), MV[VV] = () => kV.remove()) : kV.remove(), XV[VV] = lV
      } catch {
        return FV
      }
    }
    const jV = {};

    function RV(VV, GV, FV) {
      var kV, iV;
      const lV = null == (kV = jV[VV]) ? void 0 : kV[FV];
      if (lV) return lV.call(GV);
      const fV = LV(VV),
        KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
      return KV ? ((jV[VV] || (jV[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
    }
    const eV = {};

    function gV(VV, GV, FV) {
      const kV = `${VV}.${String(FV)}`;
      if (eV[kV]) return eV[kV].bind(GV);
      const iV = LV(VV)[FV];
      return "function" !== typeof iV ? GV[FV] : (eV[kV] = iV, iV.bind(GV))
    }
    let YV = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (YV = () => (new Date).getTime());
    const wV = {
      ownerDocument: function(VV) {
        return RV("Node", VV, "ownerDocument")
      },
      childNodes: function(VV) {
        return RV("Node", VV, "childNodes")
      },
      parentNode: function(VV) {
        return RV("Node", VV, "parentNode")
      },
      parentElement: function(VV) {
        return RV("Node", VV, "parentElement")
      },
      textContent: function(VV) {
        return RV("Node", VV, "textContent")
      },
      firstChild: function(VV) {
        return RV("Node", VV, "firstChild")
      },
      lastChild: function(VV) {
        return RV("Node", VV, "lastChild")
      },
      nextSibling: function(VV) {
        return RV("Node", VV, "nextSibling")
      },
      previousSibling: function(VV) {
        return RV("Node", VV, "previousSibling")
      },
      contains: function(VV, GV) {
        return gV("Node", VV, "contains")(GV)
      },
      getRootNode: function(VV) {
        return gV("Node", VV, "getRootNode")()
      },
      host: function(VV) {
        return VV && "host" in VV ? RV("ShadowRoot", VV, "host") : null
      },
      styleSheets: function(VV) {
        return VV.styleSheets
      },
      shadowRoot: function(VV) {
        return VV && "shadowRoot" in VV ? RV("Element", VV, "shadowRoot") : null
      },
      querySelector: function(VV, GV) {
        return RV("Element", VV, "querySelector")(GV)
      },
      querySelectorAll: function(VV, GV) {
        return RV("Element", VV, "querySelectorAll")(GV)
      },
      nowTimestamp: YV,
      mutationObserverCtor: function() {
        return [LV("MutationObserver").constructor, MV.MutationObserver ?? (() => {})]
      },
      patch: function(VV, GV, FV) {
        try {
          if (!(GV in VV)) return () => {};
          const kV = VV[GV],
            iV = FV(kV);
          return "function" === typeof iV && (iV.prototype = iV.prototype || {}, Object.defineProperties(iV, {
            __rrweb_original__: {
              enumerable: !1,
              value: kV
            }
          })), VV[GV] = iV, () => {
            VV[GV] = kV
          }
        } catch {
          return () => {}
        }
      }
    };

    function oV(VV) {
      return VV.nodeType === VV.ELEMENT_NODE
    }

    function OV(VV) {
      const GV = VV && "host" in VV && "mode" in VV && wV.host(VV) || null;
      return Boolean(GV && "shadowRoot" in GV && wV.shadowRoot(GV) === VV)
    }

    function tV(VV) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
    }

    function qV(VV) {
      try {
        const FV = VV.rules || VV.cssRules;
        if (!FV) return null;
        let kV = VV.href;
        !kV && VV.ownerNode && (kV = VV.ownerNode.baseURI);
        const iV = Array.from(FV, (VV => AV(VV, kV))).join("");
        return (GV = iV).includes(" background-clip: text;") && !GV.includes(" -webkit-background-clip: text;") && (GV = GV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), GV
      } catch (FV) {
        return null
      }
      var GV
    }

    function AV(VV, GV) {
      if (function(VV) {
          return "styleSheet" in VV
        }(VV)) {
        let GV;
        try {
          GV = qV(VV.styleSheet) || function(VV) {
            const {
              cssText: GV
            } = VV;
            if (GV.split('"').length < 3) return GV;
            const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
            return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
          }(VV)
        } catch (FV) {
          GV = VV.cssText
        }
        return VV.styleSheet.href ? uV(GV, VV.styleSheet.href) : GV
      } {
        let FV = VV.cssText;
        return function(VV) {
          return "selectorText" in VV
        }(VV) && VV.selectorText.includes(":") && (FV = function(VV) {
          const GV = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return VV.replace(GV, "$1\\$2")
        }(FV)), GV ? uV(FV, GV) : FV
      }
    }
    class TV {
      constructor() {
        KV(this, "idNodeMap", new Map), KV(this, "nodeMetaMap", new WeakMap)
      }
      getId(VV) {
        var GV;
        if (!VV) return -1;
        return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
      }
      QJ(VV) {
        return this.idNodeMap.get(VV) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(VV) {
        return this.nodeMetaMap.get(VV) || null
      }
      removeNodeFromMap(VV) {
        const GV = this.getId(VV);
        this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
      }
      has(VV) {
        return this.idNodeMap.has(VV)
      }
      hasNode(VV) {
        return this.nodeMetaMap.has(VV)
      }
      add(VV, GV) {
        const FV = GV.id;
        this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
      }
      replace(VV, GV) {
        const FV = this.QJ(VV);
        if (FV) {
          const VV = this.nodeMetaMap.get(FV);
          VV && this.nodeMetaMap.set(GV, VV)
        }
        this.idNodeMap.set(VV, GV)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function cV() {
      return new TV
    }

    function pV(VV) {
      let {
        element: GV,
        maskInputOptions: FV,
        tagName: kV,
        type: iV,
        value: lV,
        maskInputFn: fV
      } = VV, KV = lV || "";
      const yV = iV && aV(iV);
      return (FV[kV.toLowerCase()] || yV && FV[yV]) && (KV = fV ? fV(KV, GV) : "*".repeat(KV.length)), KV
    }

    function aV(VV) {
      return VV.toLowerCase()
    }
    const BV = "__rrweb_original__";

    function mV(VV) {
      const GV = VV.type;
      return VV.hasAttribute("data-rr-is-password") ? "password" : GV ? aV(GV) : null
    }

    function DV(VV, GV) {
      let FV;
      try {
        FV = new URL(VV, GV ?? window.location.href)
      } catch (iV) {
        return null
      }
      const kV = FV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == kV ? void 0 : kV[1]) ?? null
    }
    const CV = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      UV = /^(?:[a-z+]+:)?\/\//i,
      JV = /^www\..*/i,
      EV = /^(data:)([^,]*),(.*)/i;

    function uV(VV, GV) {
      return (VV || "").replace(CV, ((VV, FV, kV, iV, lV, fV) => {
        const KV = kV || lV || fV,
          yV = FV || iV || "";
        if (!KV) return VV;
        if (UV.test(KV) || JV.test(KV)) return `url(${yV}${KV}${yV})`;
        if (EV.test(KV)) return `url(${yV}${KV}${yV})`;
        if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
        const IV = KV.split("#")[0],
          dV = KV.substring(IV.length),
          XV = GV.split("#")[0].split("/"),
          MV = IV.split("/");
        XV.pop();
        for (const GV of MV) "." !== GV && (".." === GV ? XV.pop() : XV.push(GV));
        return `url(${yV}${XV.join("/")}${dV}${yV})`
      }))
    }
    const rV = "(?:/\\*[^*]*\\*/)|[\\s;]",
      ZV = new RegExp(`${rV}|\\b(0)px?`, "g"),
      WV = new RegExp(rV, "g");

    function vV(VV) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(WV, "") : VV.replace(ZV, "$1")
    }

    function SV(VV, GV) {
      return function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = Array.from(GV.childNodes),
          iV = [];
        let lV = 0;
        if (kV.length > 1 && VV && "string" === typeof VV) {
          let GV = vV(VV, FV);
          const fV = GV.length / VV.length;
          for (let KV = 1; KV < kV.length; KV++)
            if (kV[KV].textContent && "string" === typeof kV[KV].textContent) {
              const yV = vV(kV[KV].textContent, FV),
                IV = 100;
              let dV = 3;
              for (; dV < yV.length && (yV[dV].match(/[a-zA-Z0-9]/) || -1 !== yV.indexOf(yV.substring(0, dV), 1)); dV++);
              for (; dV < yV.length; dV++) {
                let XV = yV.substring(0, dV),
                  MV = GV.split(XV),
                  LV = -1;
                if (2 === MV.length) LV = MV[0].length;
                else if (MV.length > 2 && "" === MV[0] && "" !== kV[KV - 1].textContent) LV = GV.indexOf(XV, 1);
                else if (1 === MV.length) {
                  if (XV = XV.substring(0, XV.length - 1), MV = GV.split(XV), MV.length <= 1) return iV.push(VV), iV;
                  dV = IV + 1
                } else dV === yV.length - 1 && (LV = GV.indexOf(XV));
                if (MV.length >= 2 && dV > IV) {
                  const VV = kV[KV - 1].textContent;
                  if (VV && "string" === typeof VV) {
                    const FV = vV(VV).length;
                    LV = GV.indexOf(XV, FV)
                  } - 1 === LV && (LV = MV[0].length)
                }
                if (-1 !== LV) {
                  let KV = Math.floor(LV / fV);
                  for (; KV > 0 && KV < VV.length;) {
                    if (lV += 1, lV > 50 * kV.length) return iV.push(VV), iV;
                    const yV = vV(VV.substring(0, KV), FV);
                    if (yV.length === LV) {
                      iV.push(VV.substring(0, KV)), VV = VV.substring(KV), GV = GV.substring(LV);
                      break
                    }
                    yV.length < LV ? KV += Math.max(1, Math.floor((LV - yV.length) / fV)) : KV -= Math.max(1, Math.floor((yV.length - LV) * fV))
                  }
                  break
                }
              }
            }
        }
        return iV.push(VV), iV
      }(VV, GV).join("/* rr_split */")
    }
    let PV = 1;
    const HV = new RegExp("[^a-z0-9-_:]");

    function nV() {
      return PV++
    }
    let xV, sV;
    const NV = /^[^ \t\n\r\u000c]+/,
      zV = /^[, \t\n\r\u000c]+/;
    const bV = new WeakMap;

    function hV(VV, GV) {
      return GV && "" !== GV.trim() ? VG(VV, GV) : GV
    }

    function QV(VV) {
      return Boolean("svg" === VV.tagName || VV.ownerSVGElement)
    }

    function VG(VV, GV) {
      let FV = bV.get(VV);
      if (FV || (FV = VV.createElement("a"), bV.set(VV, FV)), GV) {
        if (GV.startsWith("blob:") || GV.startsWith("data:")) return GV
      } else GV = "";
      return FV.setAttribute("href", GV), FV.href
    }

    function GG(VV, GV, FV, kV) {
      return kV ? "src" === FV || "href" === FV && ("use" !== GV || "#" !== kV[0]) || "xlink:href" === FV && "#" !== kV[0] || "background" === FV && ["table", "td", "th"].includes(GV) ? hV(VV, kV) : "srcset" === FV ? function(VV, GV) {
        if ("" === GV.trim()) return GV;
        let FV = 0;

        function kV(VV) {
          let kV;
          const iV = VV.exec(GV.substring(FV));
          return iV ? (kV = iV[0], FV += kV.length, kV) : ""
        }
        const iV = [];
        for (; kV(zV), !(FV >= GV.length);) {
          let lV = kV(NV);
          if ("," === lV.slice(-1)) lV = hV(VV, lV.substring(0, lV.length - 1)), iV.push(lV);
          else {
            let kV = "";
            lV = hV(VV, lV);
            let fV = !1;
            for (;;) {
              const VV = GV.charAt(FV);
              if ("" === VV) {
                iV.push((lV + kV).trim());
                break
              }
              if (fV) ")" === VV && (fV = !1);
              else {
                if ("," === VV) {
                  FV += 1, iV.push((lV + kV).trim());
                  break
                }
                "(" === VV && (fV = !0)
              }
              kV += VV, FV += 1
            }
          }
        }
        return iV.join(", ")
      }(VV, kV) : "style" === FV ? uV(kV, VG(VV)) : "object" === GV && "data" === FV ? hV(VV, kV) : kV : kV
    }

    function FG(VV, GV, FV) {
      return ["video", "audio"].includes(VV) && "autoplay" === aV(GV)
    }

    function kG(VV, GV, FV) {
      if (!VV) return !1;
      if (VV.nodeType !== VV.ELEMENT_NODE) return !!FV && kG(wV.parentNode(VV), GV, FV);
      for (let kV = VV.classList.length; kV--;) {
        const FV = VV.classList[kV];
        if (GV.test(FV)) return !0
      }
      return !!FV && kG(wV.parentNode(VV), GV, FV)
    }

    function iG(VV, GV, FV, kV) {
      let iV;
      if (oV(VV)) {
        if (iV = VV, !wV.childNodes(iV).length) return !1
      } else {
        if (null === wV.parentElement(VV)) return !1;
        iV = wV.parentElement(VV)
      }
      try {
        if ("string" === typeof GV) {
          if (kV) {
            if (iV.closest(`.${GV}`)) return !0
          } else if (iV.classList.contains(GV)) return !0
        } else if (kG(iV, GV, kV)) return !0;
        if (FV)
          if (kV) {
            if (iV.closest(FV)) return !0
          } else if (iV.matches(FV)) return !0
      } catch (lV) {}
      return !1
    }

    function lG(VV, GV) {
      const {
        doc: FV,
        mirror: kV,
        blockClass: iV,
        blockSelector: lV,
        needsMask: fV,
        inlineStylesheet: KV,
        maskInputOptions: IV = {},
        maskTextFn: dV,
        maskInputFn: XV,
        dataURLOptions: MV = {},
        inlineImages: LV,
        recordCanvas: jV,
        keepIframeSrcFn: RV,
        newlyAddedElement: eV = !1,
        cssCaptured: gV = !1
      } = GV, YV = function(VV, GV) {
        if (!GV.hasNode(VV)) return;
        const FV = GV.getId(VV);
        return 1 === FV ? void 0 : FV
      }(FV, kV);
      switch (VV.nodeType) {
        case VV.DOCUMENT_NODE:
          return "CSS1Compat" !== VV.compatMode ? {
            type: yV.Document,
            childNodes: [],
            compatMode: VV.compatMode
          } : {
            type: yV.Document,
            childNodes: []
          };
        case VV.DOCUMENT_TYPE_NODE:
          return {
            type: yV.DocumentType, name: VV.name, publicId: VV.publicId, systemId: VV.systemId, rootId: YV
          };
        case VV.ELEMENT_NODE:
          return function(VV, GV) {
            const {
              doc: FV,
              blockClass: kV,
              blockSelector: iV,
              inlineStylesheet: lV,
              maskInputOptions: fV = {},
              maskInputFn: KV,
              dataURLOptions: IV = {},
              inlineImages: dV,
              recordCanvas: XV,
              keepIframeSrcFn: MV,
              newlyAddedElement: LV = !1,
              rootId: jV
            } = GV, RV = function(VV, GV, FV) {
              try {
                if ("string" === typeof GV) {
                  if (VV.classList.contains(GV)) return !0
                } else
                  for (let FV = VV.classList.length; FV--;) {
                    const kV = VV.classList[FV];
                    if (GV.test(kV)) return !0
                  }
                if (FV) return VV.matches(FV)
              } catch (kV) {}
              return !1
            }(VV, kV, iV), eV = function(VV) {
              if (VV instanceof HTMLFormElement) return "form";
              const GV = aV(VV.tagName);
              return HV.test(GV) ? "div" : GV
            }(VV);
            let gV = {};
            const YV = VV.attributes.length;
            for (let yV = 0; yV < YV; yV++) {
              const GV = VV.attributes[yV];
              FG(eV, GV.name, GV.value) || (gV[GV.name] = GG(FV, eV, aV(GV.name), GV.value))
            }
            if ("link" === eV && lV) {
              const GV = Array.from(FV.styleSheets).find((GV => GV.href === VV.href));
              let kV = null;
              GV && (kV = qV(GV)), kV && (delete gV.rel, delete gV.href, gV._cssText = kV)
            }
            if ("style" === eV && VV.sheet) {
              let GV = qV(VV.sheet);
              GV && (VV.childNodes.length > 1 && (GV = SV(GV, VV)), gV._cssText = GV)
            }
            if (["input", "textarea", "select"].includes(eV)) {
              const GV = VV.value,
                FV = VV.checked;
              "radio" !== gV.type && "checkbox" !== gV.type && "submit" !== gV.type && "button" !== gV.type && GV ? gV.value = pV({
                element: VV,
                type: mV(VV),
                tagName: eV,
                value: GV,
                maskInputOptions: fV,
                maskInputFn: KV
              }) : FV && (gV.checked = FV)
            }
            "option" === eV && (VV.selected && !fV.select ? gV.selected = !0 : delete gV.selected);
            "dialog" === eV && VV.open && (gV.rr_open_mode = VV.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === eV && XV)
              if ("2d" === VV.__context)(function(VV) {
                const GV = VV.getContext("2d");
                if (!GV) return !0;
                for (let FV = 0; FV < VV.width; FV += 50)
                  for (let kV = 0; kV < VV.height; kV += 50) {
                    const iV = GV.getImageData,
                      lV = BV in iV ? iV[BV] : iV;
                    if (new Uint32Array(lV.call(GV, FV, kV, Math.min(50, VV.width - FV), Math.min(50, VV.height - kV)).data.buffer).some((VV => 0 !== VV))) return !1
                  }
                return !0
              })(VV) || (gV.rr_dataURL = VV.toDataURL(IV.type, IV.quality));
              else if (!("__context" in VV)) {
              const GV = VV.toDataURL(IV.type, IV.quality),
                kV = FV.createElement("canvas");
              kV.width = VV.width, kV.height = VV.height;
              GV !== kV.toDataURL(IV.type, IV.quality) && (gV.rr_dataURL = GV)
            }
            if ("img" === eV && dV) {
              xV || (xV = FV.createElement("canvas"), sV = xV.getContext("2d"));
              const GV = VV,
                kV = GV.currentSrc || GV.getAttribute("src") || "<unknown-src>",
                iV = GV.crossOrigin,
                lV = () => {
                  GV.removeEventListener("load", lV);
                  try {
                    xV.width = GV.naturalWidth, xV.height = GV.naturalHeight, sV.drawImage(GV, 0, 0), gV.rr_dataURL = xV.toDataURL(IV.type, IV.quality)
                  } catch (VV) {
                    if ("anonymous" !== GV.crossOrigin) return GV.crossOrigin = "anonymous", void(GV.complete && 0 !== GV.naturalWidth ? lV() : GV.addEventListener("load", lV));
                    console.warn(`Cannot inline img src=${kV}! Error: ${VV}`)
                  }
                  "anonymous" === GV.crossOrigin && (iV ? gV.crossOrigin = iV : GV.removeAttribute("crossorigin"))
                };
              GV.complete && 0 !== GV.naturalWidth ? lV() : GV.addEventListener("load", lV)
            }
            if (["audio", "video"].includes(eV)) {
              const GV = gV;
              GV.rr_mediaState = VV.paused ? "paused" : "played", GV.rr_mediaCurrentTime = VV.currentTime, GV.rr_mediaPlaybackRate = VV.playbackRate, GV.rr_mediaMuted = VV.muted, GV.rr_mediaLoop = VV.loop, GV.rr_mediaVolume = VV.volume
            }
            LV || (VV.scrollLeft && (gV.rr_scrollLeft = VV.scrollLeft), VV.scrollTop && (gV.rr_scrollTop = VV.scrollTop));
            if (RV) {
              const {
                width: GV,
                height: FV
              } = VV.getBoundingClientRect();
              gV = {
                class: gV.class,
                rr_width: `${GV}px`,
                rr_height: `${FV}px`
              }
            }
            "iframe" !== eV || MV(gV.src) || (VV.contentDocument || (gV.rr_src = gV.src), delete gV.src);
            let wV;
            try {
              customElements.get(eV) && (wV = !0)
            } catch (oV) {}
            return {
              type: yV.Element,
              tagName: eV,
              attributes: gV,
              childNodes: [],
              isSVG: QV(VV) || void 0,
              needBlock: RV,
              rootId: jV,
              isCustom: wV
            }
          }(VV, {
            doc: FV,
            blockClass: iV,
            blockSelector: lV,
            inlineStylesheet: KV,
            maskInputOptions: IV,
            maskInputFn: XV,
            dataURLOptions: MV,
            inlineImages: LV,
            recordCanvas: jV,
            keepIframeSrcFn: RV,
            newlyAddedElement: eV,
            rootId: YV
          });
        case VV.TEXT_NODE:
          return function(VV, GV) {
            const {
              needsMask: FV,
              maskTextFn: kV,
              rootId: iV,
              cssCaptured: lV
            } = GV, fV = wV.parentNode(VV), KV = fV && fV.tagName;
            let IV = "";
            const dV = "STYLE" === KV || void 0,
              XV = "SCRIPT" === KV || void 0;
            XV ? IV = "SCRIPT_PLACEHOLDER" : lV || (IV = wV.textContent(VV), dV && IV && (IV = uV(IV, VG(GV.doc))));
            !dV && !XV && IV && FV && (IV = kV ? kV(IV, wV.parentElement(VV)) : IV.replace(/[\S]/g, "*"));
            return {
              type: yV.Text,
              textContent: IV || "",
              rootId: iV
            }
          }(VV, {
            doc: FV,
            needsMask: fV,
            maskTextFn: dV,
            rootId: YV,
            cssCaptured: gV
          });
        case VV.CDATA_SECTION_NODE:
          return {
            type: yV.CDATA, textContent: "", rootId: YV
          };
        case VV.COMMENT_NODE:
          return {
            type: yV.Comment, textContent: wV.textContent(VV) || "", rootId: YV
          };
        default:
          return !1
      }
    }

    function fG(VV) {
      return void 0 === VV || null === VV ? "" : VV.toLowerCase()
    }

    function KG(VV) {
      return !0 === VV || "all" === VV ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === VV,
        headMetaDescKeywords: "all" === VV,
        headTitleMutations: "all" === VV
      } : VV || {}
    }

    function yG(VV, GV) {
      const {
        doc: FV,
        mirror: kV,
        blockClass: iV,
        blockSelector: lV,
        maskTextClass: fV,
        maskTextSelector: KV,
        skipChild: IV = !1,
        inlineStylesheet: dV = !0,
        maskInputOptions: XV = {},
        maskTextFn: MV,
        maskInputFn: LV,
        slimDOMOptions: jV,
        dataURLOptions: RV = {},
        inlineImages: eV = !1,
        recordCanvas: gV = !1,
        onSerialize: YV,
        onIframeLoad: qV,
        iframeLoadTimeout: AV = 5e3,
        onStylesheetLoad: TV,
        stylesheetLoadTimeout: cV = 5e3,
        keepIframeSrcFn: pV = () => !1,
        newlyAddedElement: aV = !1,
        cssCaptured: BV = !1
      } = GV;
      let {
        needsMask: mV
      } = GV, {
        preserveWhiteSpace: CV = !0
      } = GV;
      if (!mV) {
        mV = iG(VV, fV, KV, void 0 === mV)
      }
      const UV = lG(VV, {
        doc: FV,
        mirror: kV,
        blockClass: iV,
        blockSelector: lV,
        needsMask: mV,
        inlineStylesheet: dV,
        maskInputOptions: XV,
        maskTextFn: MV,
        maskInputFn: LV,
        dataURLOptions: RV,
        inlineImages: eV,
        recordCanvas: gV,
        keepIframeSrcFn: pV,
        newlyAddedElement: aV,
        cssCaptured: BV
      });
      if (!UV) return console.warn(VV, "not serialized"), null;
      let JV;
      JV = kV.hasNode(VV) ? kV.getId(VV) : function(VV, GV) {
        if (GV.comment && VV.type === yV.Comment) return !0;
        if (VV.type === yV.Element) {
          if (GV.script && ("script" === VV.tagName || "link" === VV.tagName && ("preload" === VV.attributes.rel && "script" === VV.attributes.as || "modulepreload" === VV.attributes.rel) || "link" === VV.tagName && "prefetch" === VV.attributes.rel && "string" === typeof VV.attributes.href && "js" === DV(VV.attributes.href))) return !0;
          if (GV.headFavicon && ("link" === VV.tagName && "shortcut icon" === VV.attributes.rel || "meta" === VV.tagName && (fG(VV.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === fG(VV.attributes.name) || "icon" === fG(VV.attributes.rel) || "apple-touch-icon" === fG(VV.attributes.rel) || "shortcut icon" === fG(VV.attributes.rel)))) return !0;
          if ("meta" === VV.tagName) {
            if (GV.headMetaDescKeywords && fG(VV.attributes.name).match(/^description|keywords$/)) return !0;
            if (GV.headMetaSocial && (fG(VV.attributes.property).match(/^(og|twitter|fb):/) || fG(VV.attributes.name).match(/^(og|twitter):/) || "pinterest" === fG(VV.attributes.name))) return !0;
            if (GV.headMetaRobots && ("robots" === fG(VV.attributes.name) || "googlebot" === fG(VV.attributes.name) || "bingbot" === fG(VV.attributes.name))) return !0;
            if (GV.headMetaHttpEquiv && void 0 !== VV.attributes["http-equiv"]) return !0;
            if (GV.headMetaAuthorship && ("author" === fG(VV.attributes.name) || "generator" === fG(VV.attributes.name) || "framework" === fG(VV.attributes.name) || "publisher" === fG(VV.attributes.name) || "progid" === fG(VV.attributes.name) || fG(VV.attributes.property).match(/^article:/) || fG(VV.attributes.property).match(/^product:/))) return !0;
            if (GV.headMetaVerification && ("google-site-verification" === fG(VV.attributes.name) || "yandex-verification" === fG(VV.attributes.name) || "csrf-token" === fG(VV.attributes.name) || "p:domain_verify" === fG(VV.attributes.name) || "verify-v1" === fG(VV.attributes.name) || "verification" === fG(VV.attributes.name) || "shopify-checkout-api-token" === fG(VV.attributes.name))) return !0
          }
        }
        return !1
      }(UV, jV) || !CV && UV.type === yV.Text && !UV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : nV();
      const EV = Object.assign(UV, {
        id: JV
      });
      if (kV.add(VV, EV), -2 === JV) return null;
      YV && YV(VV);
      let uV = !IV;
      if (EV.type === yV.Element) {
        uV = uV && !EV.needBlock, delete EV.needBlock;
        const GV = wV.shadowRoot(VV);
        GV && tV(GV) && (EV.isShadowHost = !0)
      }
      if ((EV.type === yV.Document || EV.type === yV.Element) && uV) {
        jV.headWhitespace && EV.type === yV.Element && "head" === EV.tagName && (CV = !1);
        const GV = {
          doc: FV,
          mirror: kV,
          blockClass: iV,
          blockSelector: lV,
          needsMask: mV,
          maskTextClass: fV,
          maskTextSelector: KV,
          skipChild: IV,
          inlineStylesheet: dV,
          maskInputOptions: XV,
          maskTextFn: MV,
          maskInputFn: LV,
          slimDOMOptions: jV,
          dataURLOptions: RV,
          inlineImages: eV,
          recordCanvas: gV,
          preserveWhiteSpace: CV,
          onSerialize: YV,
          onIframeLoad: qV,
          iframeLoadTimeout: AV,
          onStylesheetLoad: TV,
          stylesheetLoadTimeout: cV,
          keepIframeSrcFn: pV,
          cssCaptured: !1
        };
        if (EV.type === yV.Element && "textarea" === EV.tagName && void 0 !== EV.attributes.value);
        else {
          EV.type === yV.Element && void 0 !== EV.attributes._cssText && "string" === typeof EV.attributes._cssText && (GV.cssCaptured = !0);
          for (const FV of Array.from(wV.childNodes(VV))) {
            const VV = yG(FV, GV);
            VV && EV.childNodes.push(VV)
          }
        }
        let OV = null;
        if (oV(VV) && (OV = wV.shadowRoot(VV)))
          for (const VV of Array.from(wV.childNodes(OV))) {
            const FV = yG(VV, GV);
            FV && (tV(OV) && (FV.isShadow = !0), EV.childNodes.push(FV))
          }
      }
      const rV = wV.parentNode(VV);
      return rV && OV(rV) && tV(rV) && (EV.isShadow = !0), EV.type === yV.Element && "iframe" === EV.tagName && function(VV, GV, FV) {
        const kV = VV.contentWindow;
        if (!kV) return;
        let iV, lV = !1;
        try {
          iV = kV.document.readyState
        } catch (KV) {
          return
        }
        if ("complete" !== iV) {
          const kV = setTimeout((() => {
            lV || (GV(), lV = !0)
          }), FV);
          return void VV.addEventListener("load", (() => {
            clearTimeout(kV), lV = !0, GV()
          }))
        }
        const fV = "about:blank";
        if (kV.location.href !== fV || VV.src === fV || "" === VV.src) return setTimeout(GV, 0), VV.addEventListener("load", GV);
        VV.addEventListener("load", GV)
      }(VV, (() => {
        const GV = VV.contentDocument;
        if (GV && qV) {
          const FV = yG(GV, {
            doc: GV,
            mirror: kV,
            blockClass: iV,
            blockSelector: lV,
            needsMask: mV,
            maskTextClass: fV,
            maskTextSelector: KV,
            skipChild: !1,
            inlineStylesheet: dV,
            maskInputOptions: XV,
            maskTextFn: MV,
            maskInputFn: LV,
            slimDOMOptions: jV,
            dataURLOptions: RV,
            inlineImages: eV,
            recordCanvas: gV,
            preserveWhiteSpace: CV,
            onSerialize: YV,
            onIframeLoad: qV,
            iframeLoadTimeout: AV,
            onStylesheetLoad: TV,
            stylesheetLoadTimeout: cV,
            keepIframeSrcFn: pV
          });
          FV && qV(VV, FV)
        }
      }), AV), EV.type === yV.Element && "link" === EV.tagName && "string" === typeof EV.attributes.rel && ("stylesheet" === EV.attributes.rel || "preload" === EV.attributes.rel && "string" === typeof EV.attributes.href && "css" === DV(EV.attributes.href)) && function(VV, GV, FV) {
        let kV, iV = !1;
        try {
          kV = VV.sheet
        } catch (fV) {
          return
        }
        if (kV) return;
        const lV = setTimeout((() => {
          iV || (GV(), iV = !0)
        }), FV);
        VV.addEventListener("load", (() => {
          clearTimeout(lV), iV = !0, GV()
        }))
      }(VV, (() => {
        if (TV) {
          const GV = yG(VV, {
            doc: FV,
            mirror: kV,
            blockClass: iV,
            blockSelector: lV,
            needsMask: mV,
            maskTextClass: fV,
            maskTextSelector: KV,
            skipChild: !1,
            inlineStylesheet: dV,
            maskInputOptions: XV,
            maskTextFn: MV,
            maskInputFn: LV,
            slimDOMOptions: jV,
            dataURLOptions: RV,
            inlineImages: eV,
            recordCanvas: gV,
            preserveWhiteSpace: CV,
            onSerialize: YV,
            onIframeLoad: qV,
            iframeLoadTimeout: AV,
            onStylesheetLoad: TV,
            stylesheetLoadTimeout: cV,
            keepIframeSrcFn: pV
          });
          GV && TV(VV, GV)
        }
      }), cV), EV
    }
    const IG = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      dG = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(VV) {
            VV.params.match(IG) && (VV.params = VV.params.replace(IG, "$1-$2"))
          }
        })
      },
      XG = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const VV = [];
          return {
            Rule: function(GV) {
              -1 === VV.indexOf(GV) && (VV.push(GV), GV.selectors.forEach((function(VV) {
                VV.includes(":hover") && (GV.selector += ",\n" + VV.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function MG(VV) {
      return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
    }

    function LG(VV) {
      if (VV.__esModule) return VV;
      var GV = VV.default;
      if ("function" == typeof GV) {
        var FV = function VV() {
          return this instanceof VV ? Reflect.construct(GV, arguments, this.constructor) : GV.apply(this, arguments)
        };
        FV.prototype = GV.prototype
      } else FV = {};
      return Object.defineProperty(FV, "__esModule", {
        value: !0
      }), Object.keys(VV).forEach((function(GV) {
        var kV = Object.getOwnPropertyDescriptor(VV, GV);
        Object.defineProperty(FV, GV, kV.get ? kV : {
          enumerable: !0,
          get: function() {
            return VV[GV]
          }
        })
      })), FV
    }
    var jG, RG = {
      exports: {}
    };

    function eG() {
      if (jG) return RG.exports;
      jG = 1;
      var VV = String,
        GV = function() {
          return {
            isColorSupported: !1,
            reset: VV,
            bold: VV,
            dim: VV,
            italic: VV,
            underline: VV,
            inverse: VV,
            hidden: VV,
            strikethrough: VV,
            black: VV,
            red: VV,
            green: VV,
            yellow: VV,
            blue: VV,
            magenta: VV,
            cyan: VV,
            white: VV,
            gray: VV,
            bgBlack: VV,
            bgRed: VV,
            bgGreen: VV,
            bgYellow: VV,
            bgBlue: VV,
            bgMagenta: VV,
            bgCyan: VV,
            bgWhite: VV
          }
        };
      return RG.exports = GV(), RG.exports.createColors = GV, RG.exports
    }
    const gG = LG(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var YG, wG;

    function oG() {
      if (wG) return YG;
      wG = 1;
      let VV = eG(),
        GV = gG;
      class FV extends Error {
        constructor(VV, GV, kV, iV, lV, fV) {
          super(VV), this.name = "CssSyntaxError", this.reason = VV, lV && (this.file = lV), iV && (this.source = iV), fV && (this.plugin = fV), "undefined" !== typeof GV && "undefined" !== typeof kV && ("number" === typeof GV ? (this.line = GV, this.column = kV) : (this.line = GV.line, this.column = GV.column, this.endLine = kV.line, this.endColumn = kV.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, FV)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(FV) {
          if (!this.source) return "";
          let kV = this.source;
          null == FV && (FV = VV.isColorSupported), GV && FV && (kV = GV(kV));
          let iV, lV, fV = kV.split(/\r?\n/),
            KV = Math.max(this.line - 3, 0),
            yV = Math.min(this.line + 2, fV.length),
            IV = String(yV).length;
          if (FV) {
            let {
              bold: GV,
              gray: FV,
              red: kV
            } = VV.createColors(!0);
            iV = VV => GV(kV(VV)), lV = VV => FV(VV)
          } else iV = lV = VV => VV;
          return fV.slice(KV, yV).map(((VV, GV) => {
            let FV = KV + 1 + GV,
              kV = " " + (" " + FV).slice(-IV) + " | ";
            if (FV === this.line) {
              let GV = lV(kV.replace(/\d/g, " ")) + VV.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return iV(">") + lV(kV) + VV + "\n " + GV + iV("^")
            }
            return " " + lV(kV) + VV
          })).join("\n")
        }
        toString() {
          let VV = this.showSourceCode();
          return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
        }
      }
      return YG = FV, FV.default = FV, YG
    }
    var OG, tG, qG, AG, TG, cG, pG, aG, BG, mG, DG, CG, UG, JG, EG, uG, rG, ZG, WG, vG, SG, PG, HG, nG, xG, sG, NG, zG, bG, hG, QG, VF, GF, FF, kF, iF, lF, fF, KF, yF, IF, dF, XF, MF, LF, jF, RF, eF, gF, YF, wF, oF, OF, tF = {};

    function qF() {
      return OG || (OG = 1, tF.isClean = Symbol("isClean"), tF.my = Symbol("my")), tF
    }

    function AF() {
      if (qG) return tG;
      qG = 1;
      const VV = {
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
      class GV {
        constructor(VV) {
          this.builder = VV
        }
        atrule(VV, GV) {
          let FV = "@" + VV.name,
            kV = VV.params ? this.rawValue(VV, "params") : "";
          if ("undefined" !== typeof VV.raws.afterName ? FV += VV.raws.afterName : kV && (FV += " "), VV.nodes) this.block(VV, FV + kV);
          else {
            let iV = (VV.raws.between || "") + (GV ? ";" : "");
            this.builder(FV + kV + iV, VV)
          }
        }
        beforeAfter(VV, GV) {
          let FV;
          FV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === GV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
          let kV = VV.parent,
            iV = 0;
          for (; kV && "root" !== kV.type;) iV += 1, kV = kV.parent;
          if (FV.includes("\n")) {
            let GV = this.raw(VV, null, "indent");
            if (GV.length)
              for (let VV = 0; VV < iV; VV++) FV += GV
          }
          return FV
        }
        block(VV, GV) {
          let FV, kV = this.raw(VV, "between", "beforeOpen");
          this.builder(GV + kV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), FV = this.raw(VV, "after")) : FV = this.raw(VV, "after", "emptyBody"), FV && this.builder(FV), this.builder("}", VV, "end")
        }
        body(VV) {
          let GV = VV.nodes.length - 1;
          for (; GV > 0 && "comment" === VV.nodes[GV].type;) GV -= 1;
          let FV = this.raw(VV, "semicolon");
          for (let kV = 0; kV < VV.nodes.length; kV++) {
            let iV = VV.nodes[kV],
              lV = this.raw(iV, "before");
            lV && this.builder(lV), this.stringify(iV, GV !== kV || FV)
          }
        }
        comment(VV) {
          let GV = this.raw(VV, "left", "commentLeft"),
            FV = this.raw(VV, "right", "commentRight");
          this.builder("/*" + GV + VV.text + FV + "*/", VV)
        }
        decl(VV, GV) {
          let FV = this.raw(VV, "between", "colon"),
            kV = VV.prop + FV + this.rawValue(VV, "value");
          VV.important && (kV += VV.raws.important || " !important"), GV && (kV += ";"), this.builder(kV, VV)
        }
        document(VV) {
          this.body(VV)
        }
        raw(GV, FV, kV) {
          let iV;
          if (kV || (kV = FV), FV && (iV = GV.raws[FV], "undefined" !== typeof iV)) return iV;
          let lV = GV.parent;
          if ("before" === kV) {
            if (!lV || "root" === lV.type && lV.first === GV) return "";
            if (lV && "document" === lV.type) return ""
          }
          if (!lV) return VV[kV];
          let fV = GV.root();
          if (fV.rawCache || (fV.rawCache = {}), "undefined" !== typeof fV.rawCache[kV]) return fV.rawCache[kV];
          if ("before" === kV || "after" === kV) return this.beforeAfter(GV, kV);
          {
            let VV = "raw" + ((KV = kV)[0].toUpperCase() + KV.slice(1));
            this[VV] ? iV = this[VV](fV, GV) : fV.walk((VV => {
              if (iV = VV.raws[FV], "undefined" !== typeof iV) return !1
            }))
          }
          var KV;
          return "undefined" === typeof iV && (iV = VV[kV]), fV.rawCache[kV] = iV, iV
        }
        rawBeforeClose(VV) {
          let GV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return GV = VV.raws.after, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
          })), GV && (GV = GV.replace(/\S/g, "")), GV
        }
        rawBeforeComment(VV, GV) {
          let FV;
          return VV.walkComments((VV => {
            if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeDecl") : FV && (FV = FV.replace(/\S/g, "")), FV
        }
        rawBeforeDecl(VV, GV) {
          let FV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeRule") : FV && (FV = FV.replace(/\S/g, "")), FV
        }
        rawBeforeOpen(VV) {
          let GV;
          return VV.walk((VV => {
            if ("decl" !== VV.type && (GV = VV.raws.between, "undefined" !== typeof GV)) return !1
          })), GV
        }
        rawBeforeRule(VV) {
          let GV;
          return VV.walk((FV => {
            if (FV.nodes && (FV.parent !== VV || VV.first !== FV) && "undefined" !== typeof FV.raws.before) return GV = FV.raws.before, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
          })), GV && (GV = GV.replace(/\S/g, "")), GV
        }
        rawColon(VV) {
          let GV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.between) return GV = VV.raws.between.replace(/[^\s:]/g, ""), !1
          })), GV
        }
        rawEmptyBody(VV) {
          let GV;
          return VV.walk((VV => {
            if (VV.nodes && 0 === VV.nodes.length && (GV = VV.raws.after, "undefined" !== typeof GV)) return !1
          })), GV
        }
        rawIndent(VV) {
          if (VV.raws.indent) return VV.raws.indent;
          let GV;
          return VV.walk((FV => {
            let kV = FV.parent;
            if (kV && kV !== VV && kV.parent && kV.parent === VV && "undefined" !== typeof FV.raws.before) {
              let VV = FV.raws.before.split("\n");
              return GV = VV[VV.length - 1], GV = GV.replace(/\S/g, ""), !1
            }
          })), GV
        }
        rawSemicolon(VV) {
          let GV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (GV = VV.raws.semicolon, "undefined" !== typeof GV)) return !1
          })), GV
        }
        rawValue(VV, GV) {
          let FV = VV[GV],
            kV = VV.raws[GV];
          return kV && kV.value === FV ? kV.raw : FV
        }
        root(VV) {
          this.body(VV), VV.raws.after && this.builder(VV.raws.after)
        }
        rule(VV) {
          this.block(VV, this.rawValue(VV, "selector")), VV.raws.ownSemicolon && this.builder(VV.raws.ownSemicolon, VV, "end")
        }
        stringify(VV, GV) {
          if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
          this[VV.type](VV, GV)
        }
      }
      return tG = GV, GV.default = GV, tG
    }

    function TF() {
      if (TG) return AG;
      TG = 1;
      let VV = AF();

      function GV(GV, FV) {
        new VV(FV).stringify(GV)
      }
      return AG = GV, GV.default = GV, AG
    }

    function cF() {
      if (pG) return cG;
      pG = 1;
      let {
        isClean: VV,
        my: GV
      } = qF(), FV = oG(), kV = AF(), iV = TF();

      function lV(VV, GV) {
        let FV = new VV.constructor;
        for (let kV in VV) {
          if (!Object.prototype.hasOwnProperty.call(VV, kV)) continue;
          if ("proxyCache" === kV) continue;
          let iV = VV[kV],
            fV = typeof iV;
          "parent" === kV && "object" === fV ? GV && (FV[kV] = GV) : "source" === kV ? FV[kV] = iV : Array.isArray(iV) ? FV[kV] = iV.map((VV => lV(VV, FV))) : ("object" === fV && null !== iV && (iV = lV(iV)), FV[kV] = iV)
        }
        return FV
      }
      class fV {
        constructor() {
          let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[VV] = !1, this[GV] = !0;
          for (let VV in FV)
            if ("nodes" === VV) {
              this.nodes = [];
              for (let GV of FV[VV]) "function" === typeof GV.clone ? this.append(GV.clone()) : this.append(GV)
            } else this[VV] = FV[VV]
        }
        addToError(VV) {
          if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
            let GV = this.source;
            VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${GV.input.from}:${GV.start.line}:${GV.start.column}$&`)
          }
          return VV
        }
        after(VV) {
          return this.parent.insertAfter(this, VV), this
        }
        assign() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let GV in VV) this[GV] = VV[GV];
          return this
        }
        before(VV) {
          return this.parent.insertBefore(this, VV), this
        }
        cleanRaws(VV) {
          delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
        }
        clone() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            GV = lV(this);
          for (let FV in VV) GV[FV] = VV[FV];
          return GV
        }
        cloneAfter() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            GV = this.clone(VV);
          return this.parent.insertAfter(this, GV), GV
        }
        cloneBefore() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            GV = this.clone(VV);
          return this.parent.insertBefore(this, GV), GV
        }
        error(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: FV,
              start: kV
            } = this.rangeBy(GV);
            return this.source.input.error(VV, {
              column: kV.column,
              line: kV.line
            }, {
              column: FV.column,
              line: FV.line
            }, GV)
          }
          return new FV(VV)
        }
        getProxyProcessor() {
          return {
            get: (VV, GV) => "proxyOf" === GV ? VV : "root" === GV ? () => VV.root().toProxy() : VV[GV],
            set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "prop" !== GV && "value" !== GV && "name" !== GV && "params" !== GV && "important" !== GV && "text" !== GV || VV.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[VV]) {
            this[VV] = !1;
            let GV = this;
            for (; GV = GV.parent;) GV[VV] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV + 1]
        }
        positionBy(VV, GV) {
          let FV = this.source.start;
          if (VV.index) FV = this.positionInside(VV.index, GV);
          else if (VV.word) {
            let kV = (GV = this.toString()).indexOf(VV.word); - 1 !== kV && (FV = this.positionInside(kV, GV))
          }
          return FV
        }
        positionInside(VV, GV) {
          let FV = GV || this.toString(),
            kV = this.source.start.column,
            iV = this.source.start.line;
          for (let lV = 0; lV < VV; lV++) "\n" === FV[lV] ? (kV = 1, iV += 1) : kV += 1;
          return {
            column: kV,
            line: iV
          }
        }
        prev() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV - 1]
        }
        rangeBy(VV) {
          let GV = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            FV = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: GV.column + 1,
              line: GV.line
            };
          if (VV.word) {
            let kV = this.toString(),
              iV = kV.indexOf(VV.word); - 1 !== iV && (GV = this.positionInside(iV, kV), FV = this.positionInside(iV + VV.word.length, kV))
          } else VV.start ? GV = {
            column: VV.start.column,
            line: VV.start.line
          } : VV.index && (GV = this.positionInside(VV.index)), VV.end ? FV = {
            column: VV.end.column,
            line: VV.end.line
          } : "number" === typeof VV.endIndex ? FV = this.positionInside(VV.endIndex) : VV.index && (FV = this.positionInside(VV.index + 1));
          return (FV.line < GV.line || FV.line === GV.line && FV.column <= GV.column) && (FV = {
            column: GV.column + 1,
            line: GV.line
          }), {
            end: FV,
            start: GV
          }
        }
        raw(VV, GV) {
          return (new kV).raw(this, VV, GV)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kV = this,
              iV = !1;
            for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
            for (let VV of GV) VV === this ? iV = !0 : iV ? (this.parent.insertAfter(kV, VV), kV = VV) : this.parent.insertBefore(kV, VV);
            iV || this.remove()
          }
          return this
        }
        root() {
          let VV = this;
          for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
          return VV
        }
        toJSON(VV, GV) {
          let FV = {},
            kV = null == GV;
          GV = GV || new Map;
          let iV = 0;
          for (let lV in this) {
            if (!Object.prototype.hasOwnProperty.call(this, lV)) continue;
            if ("parent" === lV || "proxyCache" === lV) continue;
            let VV = this[lV];
            if (Array.isArray(VV)) FV[lV] = VV.map((VV => "object" === typeof VV && VV.toJSON ? VV.toJSON(null, GV) : VV));
            else if ("object" === typeof VV && VV.toJSON) FV[lV] = VV.toJSON(null, GV);
            else if ("source" === lV) {
              let kV = GV.get(VV.input);
              null == kV && (kV = iV, GV.set(VV.input, iV), iV++), FV[lV] = {
                end: VV.end,
                inputId: kV,
                start: VV.start
              }
            } else FV[lV] = VV
          }
          return kV && (FV.inputs = [...GV.keys()].map((VV => VV.toJSON()))), FV
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV;
          VV.stringify && (VV = VV.stringify);
          let GV = "";
          return VV(this, (VV => {
            GV += VV
          })), GV
        }
        warn(VV, GV, FV) {
          let kV = {
            node: this
          };
          for (let iV in FV) kV[iV] = FV[iV];
          return VV.warn(GV, kV)
        }
        get proxyOf() {
          return this
        }
      }
      return cG = fV, fV.default = fV, cG
    }

    function pF() {
      if (BG) return aG;
      BG = 1;
      let VV = cF();
      class GV extends VV {
        constructor(VV) {
          VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
            ...VV,
            value: String(VV.value)
          }), super(VV), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return aG = GV, GV.default = GV, aG
    }

    function aF() {
      if (DG) return mG;
      DG = 1;
      return mG = {
        nanoid: function() {
          let VV = "",
            GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return VV
        },
        customAlphabet: function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let FV = "",
              kV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV;
            for (; kV--;) FV += VV[Math.random() * VV.length | 0];
            return FV
          }
        }
      }, mG
    }

    function BF() {
      if (UG) return CG;
      UG = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: GV
      } = gG, {
        existsSync: FV,
        readFileSync: kV
      } = gG, {
        dirname: iV,
        join: lV
      } = gG;
      class fV {
        constructor(VV, GV) {
          if (!1 === GV.map) return;
          this.loadAnnotation(VV), this.inline = this.startWith(this.annotation, "data:");
          let FV = GV.map ? GV.map.prev : void 0,
            kV = this.loadMap(GV.from, FV);
          !this.mapFile && GV.from && (this.mapFile = GV.from), this.mapFile && (this.root = iV(this.mapFile)), kV && (this.text = kV)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new VV(this.text)), this.consumerCache
        }
        decodeInline(VV) {
          if (/^data:application\/json;charset=utf-?8,/.test(VV) || /^data:application\/json,/.test(VV)) return decodeURIComponent(VV.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(VV) || /^data:application\/json;base64,/.test(VV)) return GV = VV.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(GV, "base64").toString() : window.atob(GV);
          var GV;
          let FV = VV.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + FV)
        }
        getAnnotationURL(VV) {
          return VV.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(VV) {
          return "object" === typeof VV && ("string" === typeof VV.mappings || "string" === typeof VV._mappings || Array.isArray(VV.sections))
        }
        loadAnnotation(VV) {
          let GV = VV.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!GV) return;
          let FV = VV.lastIndexOf(GV.pop()),
            kV = VV.indexOf("*/", FV);
          FV > -1 && kV > -1 && (this.annotation = this.getAnnotationURL(VV.substring(FV, kV)))
        }
        loadFile(VV) {
          if (this.root = iV(VV), FV(VV)) return this.mapFile = VV, kV(VV, "utf-8").toString().trim()
        }
        loadMap(FV, kV) {
          if (!1 === kV) return !1;
          if (kV) {
            if ("string" === typeof kV) return kV;
            if ("function" !== typeof kV) {
              if (kV instanceof VV) return GV.fromSourceMap(kV).toString();
              if (kV instanceof GV) return kV.toString();
              if (this.isMap(kV)) return JSON.stringify(kV);
              throw new Error("Unsupported previous source map format: " + kV.toString())
            } {
              let VV = kV(FV);
              if (VV) {
                let GV = this.loadFile(VV);
                if (!GV) throw new Error("Unable to load previous source map: " + VV.toString());
                return GV
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let VV = this.annotation;
              return FV && (VV = lV(iV(FV), VV)), this.loadFile(VV)
            }
          }
        }
        startWith(VV, GV) {
          return !!VV && VV.substr(0, GV.length) === GV
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return CG = fV, fV.default = fV, CG
    }

    function mF() {
      if (EG) return JG;
      EG = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: GV
      } = gG, {
        fileURLToPath: FV,
        pathToFileURL: kV
      } = gG, {
        isAbsolute: iV,
        resolve: lV
      } = gG, {
        nanoid: fV
      } = aF(), KV = gG, yV = oG(), IV = BF(), dV = Symbol("fromOffsetCache"), XV = Boolean(VV && GV), MV = Boolean(lV && iV);
      class LV {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
          if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, GV.from && (!MV || /^\w+:\/\//.test(GV.from) || iV(GV.from) ? this.file = GV.from : this.file = lV(GV.from)), MV && XV) {
            let VV = new IV(this.css, GV);
            if (VV.text) {
              this.map = VV;
              let GV = VV.consumer().file;
              !this.file && GV && (this.file = this.mapResolve(GV))
            }
          }
          this.file || (this.id = "<input css " + fV(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(VV, GV, FV) {
          let iV, lV, fV, KV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (GV && "object" === typeof GV) {
            let VV = GV,
              kV = FV;
            if ("number" === typeof VV.offset) {
              let kV = this.fromOffset(VV.offset);
              GV = kV.line, FV = kV.col
            } else GV = VV.line, FV = VV.column;
            if ("number" === typeof kV.offset) {
              let VV = this.fromOffset(kV.offset);
              lV = VV.line, fV = VV.col
            } else lV = kV.line, fV = kV.column
          } else if (!FV) {
            let VV = this.fromOffset(GV);
            GV = VV.line, FV = VV.col
          }
          let IV = this.origin(GV, FV, lV, fV);
          return iV = IV ? new yV(VV, void 0 === IV.endLine ? IV.line : {
            column: IV.column,
            line: IV.line
          }, void 0 === IV.endLine ? IV.column : {
            column: IV.endColumn,
            line: IV.endLine
          }, IV.source, IV.file, KV.plugin) : new yV(VV, void 0 === lV ? GV : {
            column: FV,
            line: GV
          }, void 0 === lV ? FV : {
            column: fV,
            line: lV
          }, this.css, this.file, KV.plugin), iV.input = {
            column: FV,
            endColumn: fV,
            endLine: lV,
            line: GV,
            source: this.css
          }, this.file && (kV && (iV.input.url = kV(this.file).toString()), iV.input.file = this.file), iV
        }
        fromOffset(VV) {
          let GV, FV;
          if (this[dV]) FV = this[dV];
          else {
            let VV = this.css.split("\n");
            FV = new Array(VV.length);
            let GV = 0;
            for (let kV = 0, iV = VV.length; kV < iV; kV++) FV[kV] = GV, GV += VV[kV].length + 1;
            this[dV] = FV
          }
          GV = FV[FV.length - 1];
          let kV = 0;
          if (VV >= GV) kV = FV.length - 1;
          else {
            let GV, iV = FV.length - 2;
            for (; kV < iV;)
              if (GV = kV + (iV - kV >> 1), VV < FV[GV]) iV = GV - 1;
              else {
                if (!(VV >= FV[GV + 1])) {
                  kV = GV;
                  break
                }
                kV = GV + 1
              }
          }
          return {
            col: VV - FV[kV] + 1,
            line: kV + 1
          }
        }
        mapResolve(VV) {
          return /^\w+:\/\//.test(VV) ? VV : lV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
        }
        origin(VV, GV, lV, fV) {
          if (!this.map) return !1;
          let KV, yV, IV = this.map.consumer(),
            dV = IV.originalPositionFor({
              column: GV,
              line: VV
            });
          if (!dV.source) return !1;
          "number" === typeof lV && (KV = IV.originalPositionFor({
            column: fV,
            line: lV
          })), yV = iV(dV.source) ? kV(dV.source) : new URL(dV.source, this.map.consumer().sourceRoot || kV(this.map.mapFile));
          let XV = {
            column: dV.column,
            endColumn: KV && KV.column,
            endLine: KV && KV.line,
            line: dV.line,
            url: yV.toString()
          };
          if ("file:" === yV.protocol) {
            if (!FV) throw new Error("file: protocol is not available in this PostCSS build");
            XV.file = FV(yV)
          }
          let MV = IV.sourceContentFor(dV.source);
          return MV && (XV.source = MV), XV
        }
        toJSON() {
          let VV = {};
          for (let GV of ["hasBOM", "css", "file", "id"]) null != this[GV] && (VV[GV] = this[GV]);
          return this.map && (VV.map = {
            ...this.map
          }, VV.map.consumerCache && (VV.map.consumerCache = void 0)), VV
        }
        get from() {
          return this.file || this.id
        }
      }
      return JG = LV, LV.default = LV, KV && KV.registerInput && KV.registerInput(LV), JG
    }

    function DF() {
      if (rG) return uG;
      rG = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: GV
      } = gG, {
        dirname: FV,
        relative: kV,
        resolve: iV,
        sep: lV
      } = gG, {
        pathToFileURL: fV
      } = gG, KV = mF(), yV = Boolean(VV && GV), IV = Boolean(FV && iV && kV && lV);
      return uG = class {
        constructor(VV, GV, FV, kV) {
          this.stringify = VV, this.mapOpts = FV.map || {}, this.root = GV, this.opts = FV, this.css = kV, this.originalCSS = kV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let VV;
          VV = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let GV = "\n";
          this.css.includes("\r\n") && (GV = "\r\n"), this.css += GV + "/*# sourceMappingURL=" + VV + " */"
        }
        applyPrevMaps() {
          for (let GV of this.previous()) {
            let kV, iV = this.toUrl(this.path(GV.file)),
              lV = GV.root || FV(GV.file);
            !1 === this.mapOpts.sourcesContent ? (kV = new VV(GV.text), kV.sourcesContent && (kV.sourcesContent = null)) : kV = GV.consumer(), this.map.applySourceMap(kV, iV, this.toUrl(this.path(lV)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let VV;
              for (let GV = this.root.nodes.length - 1; GV >= 0; GV--) VV = this.root.nodes[GV], "comment" === VV.type && 0 === VV.text.indexOf("# sourceMappingURL=") && this.root.removeChild(GV)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), IV && yV && this.isMap()) return this.generateMap();
          {
            let VV = "";
            return this.stringify(this.root, (GV => {
              VV += GV
            })), [VV]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let VV = this.previous()[0].consumer();
            VV.file = this.outputFile(), this.map = GV.fromSourceMap(VV, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new GV({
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
          this.css = "", this.map = new GV({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let VV, FV, kV = 1,
            iV = 1,
            lV = "<no source>",
            fV = {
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
          this.stringify(this.root, ((GV, KV, yV) => {
            if (this.css += GV, KV && "end" !== yV && (fV.generated.line = kV, fV.generated.column = iV - 1, KV.source && KV.source.start ? (fV.source = this.sourcePath(KV), fV.original.line = KV.source.start.line, fV.original.column = KV.source.start.column - 1, this.map.addMapping(fV)) : (fV.source = lV, fV.original.line = 1, fV.original.column = 0, this.map.addMapping(fV))), VV = GV.match(/\n/g), VV ? (kV += VV.length, FV = GV.lastIndexOf("\n"), iV = GV.length - FV) : iV += GV.length, KV && "start" !== yV) {
              let VV = KV.parent || {
                raws: {}
              };
              ("decl" === KV.type || "atrule" === KV.type && !KV.nodes) && KV === VV.last && !VV.raws.semicolon || (KV.source && KV.source.end ? (fV.source = this.sourcePath(KV), fV.original.line = KV.source.end.line, fV.original.column = KV.source.end.column - 1, fV.generated.line = kV, fV.generated.column = iV - 2, this.map.addMapping(fV)) : (fV.source = lV, fV.original.line = 1, fV.original.column = 0, fV.generated.line = kV, fV.generated.column = iV - 1, this.map.addMapping(fV)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((VV => VV.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let VV = this.mapOpts.annotation;
          return ("undefined" === typeof VV || !0 === VV) && (!this.previous().length || this.previous().some((VV => VV.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((VV => VV.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(VV) {
          if (this.mapOpts.absolute) return VV;
          if (60 === VV.charCodeAt(0)) return VV;
          if (/^\w+:\/\//.test(VV)) return VV;
          let GV = this.memoizedPaths.get(VV);
          if (GV) return GV;
          let lV = this.opts.to ? FV(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (lV = FV(iV(lV, this.mapOpts.annotation)));
          let fV = kV(lV, VV);
          return this.memoizedPaths.set(VV, fV), fV
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((VV => {
              if (VV.source && VV.source.input.map) {
                let GV = VV.source.input.map;
                this.previousMaps.includes(GV) || this.previousMaps.push(GV)
              }
            }));
            else {
              let VV = new KV(this.originalCSS, this.opts);
              VV.map && this.previousMaps.push(VV.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let VV = {};
          if (this.root) this.root.walk((GV => {
            if (GV.source) {
              let FV = GV.source.input.from;
              if (FV && !VV[FV]) {
                VV[FV] = !0;
                let kV = this.usesFileUrls ? this.toFileUrl(FV) : this.toUrl(this.path(FV));
                this.map.setSourceContent(kV, GV.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let VV = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(VV, this.css)
          }
        }
        sourcePath(VV) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(VV.source.input.from) : this.toUrl(this.path(VV.source.input.from))
        }
        toBase64(VV) {
          return Buffer ? Buffer.from(VV).toString("base64") : window.btoa(unescape(encodeURIComponent(VV)))
        }
        toFileUrl(VV) {
          let GV = this.memoizedFileURLs.get(VV);
          if (GV) return GV;
          if (fV) {
            let GV = fV(VV).toString();
            return this.memoizedFileURLs.set(VV, GV), GV
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(VV) {
          let GV = this.memoizedURLs.get(VV);
          if (GV) return GV;
          "\\" === lV && (VV = VV.replace(/\\/g, "/"));
          let FV = encodeURI(VV).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(VV, FV), FV
        }
      }
    }

    function CF() {
      if (WG) return ZG;
      WG = 1;
      let VV = cF();
      class GV extends VV {
        constructor(VV) {
          super(VV), this.type = "comment"
        }
      }
      return ZG = GV, GV.default = GV, ZG
    }

    function UF() {
      if (SG) return vG;
      SG = 1;
      let VV, GV, FV, kV, {
          isClean: iV,
          my: lV
        } = qF(),
        fV = pF(),
        KV = CF(),
        yV = cF();

      function IV(VV) {
        return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
      }

      function dV(VV) {
        if (VV[iV] = !1, VV.proxyOf.nodes)
          for (let GV of VV.proxyOf.nodes) dV(GV)
      }
      class XV extends yV {
        append() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          for (let kV of GV) {
            let VV = this.normalize(kV, this.last);
            for (let GV of VV) this.proxyOf.nodes.push(GV)
          }
          return this.markDirty(), this
        }
        cleanRaws(VV) {
          if (super.cleanRaws(VV), this.nodes)
            for (let GV of this.nodes) GV.cleanRaws(VV)
        }
        each(VV) {
          if (!this.proxyOf.nodes) return;
          let GV, FV, kV = this.getIterator();
          for (; this.indexes[kV] < this.proxyOf.nodes.length && (GV = this.indexes[kV], FV = VV(this.proxyOf.nodes[GV], GV), !1 !== FV);) this.indexes[kV] += 1;
          return delete this.indexes[kV], FV
        }
        every(VV) {
          return this.nodes.every(VV)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let VV = this.lastEach;
          return this.indexes[VV] = 0, VV
        }
        getProxyProcessor() {
          return {
            get: (VV, GV) => "proxyOf" === GV ? VV : VV[GV] ? "each" === GV || "string" === typeof GV && GV.startsWith("walk") ? function() {
              for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
              return VV[GV](...kV.map((VV => "function" === typeof VV ? (GV, FV) => VV(GV.toProxy(), FV) : VV)))
            } : "every" === GV || "some" === GV ? FV => VV[GV]((function(VV) {
              for (var GV = arguments.length, kV = new Array(GV > 1 ? GV - 1 : 0), iV = 1; iV < GV; iV++) kV[iV - 1] = arguments[iV];
              return FV(VV.toProxy(), ...kV)
            })) : "root" === GV ? () => VV.root().toProxy() : "nodes" === GV ? VV.nodes.map((VV => VV.toProxy())) : "first" === GV || "last" === GV ? VV[GV].toProxy() : VV[GV] : VV[GV],
            set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "name" !== GV && "params" !== GV && "selector" !== GV || VV.markDirty()), !0)
          }
        }
        index(VV) {
          return "number" === typeof VV ? VV : (VV.proxyOf && (VV = VV.proxyOf), this.proxyOf.nodes.indexOf(VV))
        }
        insertAfter(VV, GV) {
          let FV, kV = this.index(VV),
            iV = this.normalize(GV, this.proxyOf.nodes[kV]).reverse();
          kV = this.index(VV);
          for (let lV of iV) this.proxyOf.nodes.splice(kV + 1, 0, lV);
          for (let lV in this.indexes) FV = this.indexes[lV], kV < FV && (this.indexes[lV] = FV + iV.length);
          return this.markDirty(), this
        }
        insertBefore(VV, GV) {
          let FV, kV = this.index(VV),
            iV = 0 === kV && "prepend",
            lV = this.normalize(GV, this.proxyOf.nodes[kV], iV).reverse();
          kV = this.index(VV);
          for (let fV of lV) this.proxyOf.nodes.splice(kV, 0, fV);
          for (let fV in this.indexes) FV = this.indexes[fV], kV <= FV && (this.indexes[fV] = FV + lV.length);
          return this.markDirty(), this
        }
        normalize(kV, yV) {
          if ("string" === typeof kV) kV = IV(VV(kV).nodes);
          else if ("undefined" === typeof kV) kV = [];
          else if (Array.isArray(kV)) {
            kV = kV.slice(0);
            for (let VV of kV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if ("root" === kV.type && "document" !== this.type) {
            kV = kV.nodes.slice(0);
            for (let VV of kV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if (kV.type) kV = [kV];
          else if (kV.prop) {
            if ("undefined" === typeof kV.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kV.value && (kV.value = String(kV.value)), kV = [new fV(kV)]
          } else if (kV.selector) kV = [new GV(kV)];
          else if (kV.name) kV = [new FV(kV)];
          else {
            if (!kV.text) throw new Error("Unknown node type in node creation");
            kV = [new KV(kV)]
          }
          return kV.map((VV => (VV[lV] || XV.rebuild(VV), (VV = VV.proxyOf).parent && VV.parent.removeChild(VV), VV[iV] && dV(VV), "undefined" === typeof VV.raws.before && yV && "undefined" !== typeof yV.raws.before && (VV.raws.before = yV.raws.before.replace(/\S/g, "")), VV.parent = this.proxyOf, VV)))
        }
        prepend() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          GV = GV.reverse();
          for (let kV of GV) {
            let VV = this.normalize(kV, this.first, "prepend").reverse();
            for (let GV of VV) this.proxyOf.nodes.unshift(GV);
            for (let GV in this.indexes) this.indexes[GV] = this.indexes[GV] + VV.length
          }
          return this.markDirty(), this
        }
        push(VV) {
          return VV.parent = this, this.proxyOf.nodes.push(VV), this
        }
        removeAll() {
          for (let VV of this.proxyOf.nodes) VV.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(VV) {
          let GV;
          VV = this.index(VV), this.proxyOf.nodes[VV].parent = void 0, this.proxyOf.nodes.splice(VV, 1);
          for (let FV in this.indexes) GV = this.indexes[FV], GV >= VV && (this.indexes[FV] = GV - 1);
          return this.markDirty(), this
        }
        replaceValues(VV, GV, FV) {
          return FV || (FV = GV, GV = {}), this.walkDecls((kV => {
            GV.props && !GV.props.includes(kV.prop) || GV.fast && !kV.value.includes(GV.fast) || (kV.value = kV.value.replace(VV, FV))
          })), this.markDirty(), this
        }
        some(VV) {
          return this.nodes.some(VV)
        }
        walk(VV) {
          return this.each(((GV, FV) => {
            let kV;
            try {
              kV = VV(GV, FV)
            } catch (iV) {
              throw GV.addToError(iV)
            }
            return !1 !== kV && GV.walk && (kV = GV.walk(VV)), kV
          }))
        }
        walkAtRules(VV, GV) {
          return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
            if ("atrule" === FV.type && VV.test(FV.name)) return GV(FV, kV)
          })) : this.walk(((FV, kV) => {
            if ("atrule" === FV.type && FV.name === VV) return GV(FV, kV)
          })) : (GV = VV, this.walk(((VV, FV) => {
            if ("atrule" === VV.type) return GV(VV, FV)
          })))
        }
        walkComments(VV) {
          return this.walk(((GV, FV) => {
            if ("comment" === GV.type) return VV(GV, FV)
          }))
        }
        walkDecls(VV, GV) {
          return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
            if ("decl" === FV.type && VV.test(FV.prop)) return GV(FV, kV)
          })) : this.walk(((FV, kV) => {
            if ("decl" === FV.type && FV.prop === VV) return GV(FV, kV)
          })) : (GV = VV, this.walk(((VV, FV) => {
            if ("decl" === VV.type) return GV(VV, FV)
          })))
        }
        walkRules(VV, GV) {
          return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
            if ("rule" === FV.type && VV.test(FV.selector)) return GV(FV, kV)
          })) : this.walk(((FV, kV) => {
            if ("rule" === FV.type && FV.selector === VV) return GV(FV, kV)
          })) : (GV = VV, this.walk(((VV, FV) => {
            if ("rule" === VV.type) return GV(VV, FV)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return XV.registerParse = GV => {
        VV = GV
      }, XV.registerRule = VV => {
        GV = VV
      }, XV.registerAtRule = VV => {
        FV = VV
      }, XV.registerRoot = VV => {
        kV = VV
      }, vG = XV, XV.default = XV, XV.rebuild = VV => {
        "atrule" === VV.type ? Object.setPrototypeOf(VV, FV.prototype) : "rule" === VV.type ? Object.setPrototypeOf(VV, GV.prototype) : "decl" === VV.type ? Object.setPrototypeOf(VV, fV.prototype) : "comment" === VV.type ? Object.setPrototypeOf(VV, KV.prototype) : "root" === VV.type && Object.setPrototypeOf(VV, kV.prototype), VV[lV] = !0, VV.nodes && VV.nodes.forEach((VV => {
          XV.rebuild(VV)
        }))
      }, vG
    }

    function JF() {
      if (HG) return PG;
      HG = 1;
      let VV, GV, FV = UF();
      class kV extends FV {
        constructor(VV) {
          super({
            type: "document",
            ...VV
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new GV, this, FV).stringify()
        }
      }
      return kV.registerLazyResult = GV => {
        VV = GV
      }, kV.registerProcessor = VV => {
        GV = VV
      }, PG = kV, kV.default = kV, PG
    }

    function EF() {
      if (xG) return nG;
      xG = 1;
      let VV = {};
      return nG = function(GV) {
        VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
      }
    }

    function uF() {
      if (NG) return sG;
      NG = 1;
      class VV {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
            let VV = GV.node.rangeBy(GV);
            this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
          }
          for (let FV in GV) this[FV] = GV[FV]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return sG = VV, VV.default = VV, sG
    }

    function rF() {
      if (bG) return zG;
      bG = 1;
      let VV = uF();
      class GV {
        constructor(VV, GV, FV) {
          this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(GV) {
          let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
          let kV = new VV(GV, FV);
          return this.messages.push(kV), kV
        }
        warnings() {
          return this.messages.filter((VV => "warning" === VV.type))
        }
        get content() {
          return this.css
        }
      }
      return zG = GV, GV.default = GV, zG
    }

    function ZF() {
      if (GF) return VF;
      GF = 1;
      let VV = UF();
      class GV extends VV {
        constructor(VV) {
          super(VV), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return VF = GV, GV.default = GV, VV.registerAtRule(GV), VF
    }

    function WF() {
      if (kF) return FF;
      kF = 1;
      let VV, GV, FV = UF();
      class kV extends FV {
        constructor(VV) {
          super(VV), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(VV, GV, FV) {
          let kV = super.normalize(VV);
          if (GV)
            if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
            else if (this.first !== GV)
            for (let iV of kV) iV.raws.before = GV.raws.before;
          return kV
        }
        removeChild(VV, GV) {
          let FV = this.index(VV);
          return !GV && 0 === FV && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[FV].raws.before), super.removeChild(VV)
        }
        toResult() {
          let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new GV, this, FV).stringify()
        }
      }
      return kV.registerLazyResult = GV => {
        VV = GV
      }, kV.registerProcessor = VV => {
        GV = VV
      }, FF = kV, kV.default = kV, FV.registerRoot(kV), FF
    }

    function vF() {
      if (lF) return iF;
      lF = 1;
      let VV = {
        comma: GV => VV.split(GV, [","], !0),
        space: GV => VV.split(GV, [" ", "\n", "\t"]),
        split(VV, GV, FV) {
          let kV = [],
            iV = "",
            lV = !1,
            fV = 0,
            KV = !1,
            yV = "",
            IV = !1;
          for (let dV of VV) IV ? IV = !1 : "\\" === dV ? IV = !0 : KV ? dV === yV && (KV = !1) : '"' === dV || "'" === dV ? (KV = !0, yV = dV) : "(" === dV ? fV += 1 : ")" === dV ? fV > 0 && (fV -= 1) : 0 === fV && GV.includes(dV) && (lV = !0), lV ? ("" !== iV && kV.push(iV.trim()), iV = "", lV = !1) : iV += dV;
          return (FV || "" !== iV) && kV.push(iV.trim()), kV
        }
      };
      return iF = VV, VV.default = VV, iF
    }

    function SF() {
      if (KF) return fF;
      KF = 1;
      let VV = UF(),
        GV = vF();
      class FV extends VV {
        constructor(VV) {
          super(VV), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return GV.comma(this.selector)
        }
        set selectors(VV) {
          let GV = this.selector ? this.selector.match(/,\s*/) : null,
            FV = GV ? GV[0] : "," + this.raw("between", "beforeOpen");
          this.selector = VV.join(FV)
        }
      }
      return fF = FV, FV.default = FV, VV.registerRule(FV), fF
    }

    function PF() {
      if (IF) return yF;
      IF = 1;
      let VV = pF(),
        GV = function() {
          if (QG) return hG;
          QG = 1;
          const VV = "'".charCodeAt(0),
            GV = '"'.charCodeAt(0),
            FV = "\\".charCodeAt(0),
            kV = "/".charCodeAt(0),
            iV = "\n".charCodeAt(0),
            lV = " ".charCodeAt(0),
            fV = "\f".charCodeAt(0),
            KV = "\t".charCodeAt(0),
            yV = "\r".charCodeAt(0),
            IV = "[".charCodeAt(0),
            dV = "]".charCodeAt(0),
            XV = "(".charCodeAt(0),
            MV = ")".charCodeAt(0),
            LV = "{".charCodeAt(0),
            jV = "}".charCodeAt(0),
            RV = ";".charCodeAt(0),
            eV = "*".charCodeAt(0),
            gV = ":".charCodeAt(0),
            YV = "@".charCodeAt(0),
            wV = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            oV = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            OV = /.[\r\n"'(/\\]/,
            tV = /[\da-f]/i;
          return hG = function(qV) {
            let AV, TV, cV, pV, aV, BV, mV, DV, CV, UV, JV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              EV = qV.css.valueOf(),
              uV = JV.ignoreErrors,
              rV = EV.length,
              ZV = 0,
              WV = [],
              vV = [];

            function SV(VV) {
              throw qV.error("Unclosed " + VV, ZV)
            }
            return {
              back: function(VV) {
                vV.push(VV)
              },
              endOfFile: function() {
                return 0 === vV.length && ZV >= rV
              },
              nextToken: function(qV) {
                if (vV.length) return vV.pop();
                if (ZV >= rV) return;
                let JV = !!qV && qV.ignoreUnclosed;
                switch (AV = EV.charCodeAt(ZV), AV) {
                  case iV:
                  case lV:
                  case KV:
                  case yV:
                  case fV:
                    TV = ZV;
                    do {
                      TV += 1, AV = EV.charCodeAt(TV)
                    } while (AV === lV || AV === iV || AV === KV || AV === yV || AV === fV);
                    UV = ["space", EV.slice(ZV, TV)], ZV = TV - 1;
                    break;
                  case IV:
                  case dV:
                  case LV:
                  case jV:
                  case gV:
                  case RV:
                  case MV: {
                    let VV = String.fromCharCode(AV);
                    UV = [VV, VV, ZV];
                    break
                  }
                  case XV:
                    if (DV = WV.length ? WV.pop()[1] : "", CV = EV.charCodeAt(ZV + 1), "url" === DV && CV !== VV && CV !== GV && CV !== lV && CV !== iV && CV !== KV && CV !== fV && CV !== yV) {
                      TV = ZV;
                      do {
                        if (BV = !1, TV = EV.indexOf(")", TV + 1), -1 === TV) {
                          if (uV || JV) {
                            TV = ZV;
                            break
                          }
                          SV("bracket")
                        }
                        for (mV = TV; EV.charCodeAt(mV - 1) === FV;) mV -= 1, BV = !BV
                      } while (BV);
                      UV = ["brackets", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV
                    } else TV = EV.indexOf(")", ZV + 1), pV = EV.slice(ZV, TV + 1), -1 === TV || OV.test(pV) ? UV = ["(", "(", ZV] : (UV = ["brackets", pV, ZV, TV], ZV = TV);
                    break;
                  case VV:
                  case GV:
                    cV = AV === VV ? "'" : '"', TV = ZV;
                    do {
                      if (BV = !1, TV = EV.indexOf(cV, TV + 1), -1 === TV) {
                        if (uV || JV) {
                          TV = ZV + 1;
                          break
                        }
                        SV("string")
                      }
                      for (mV = TV; EV.charCodeAt(mV - 1) === FV;) mV -= 1, BV = !BV
                    } while (BV);
                    UV = ["string", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV;
                    break;
                  case YV:
                    wV.lastIndex = ZV + 1, wV.test(EV), TV = 0 === wV.lastIndex ? EV.length - 1 : wV.lastIndex - 2, UV = ["at-word", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV;
                    break;
                  case FV:
                    for (TV = ZV, aV = !0; EV.charCodeAt(TV + 1) === FV;) TV += 1, aV = !aV;
                    if (AV = EV.charCodeAt(TV + 1), aV && AV !== kV && AV !== lV && AV !== iV && AV !== KV && AV !== yV && AV !== fV && (TV += 1, tV.test(EV.charAt(TV)))) {
                      for (; tV.test(EV.charAt(TV + 1));) TV += 1;
                      EV.charCodeAt(TV + 1) === lV && (TV += 1)
                    }
                    UV = ["word", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV;
                    break;
                  default:
                    AV === kV && EV.charCodeAt(ZV + 1) === eV ? (TV = EV.indexOf("*/", ZV + 2) + 1, 0 === TV && (uV || JV ? TV = EV.length : SV("comment")), UV = ["comment", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV) : (oV.lastIndex = ZV + 1, oV.test(EV), TV = 0 === oV.lastIndex ? EV.length - 1 : oV.lastIndex - 2, UV = ["word", EV.slice(ZV, TV + 1), ZV, TV], WV.push(UV), ZV = TV)
                }
                return ZV++, UV
              },
              position: function() {
                return ZV
              }
            }
          }, hG
        }(),
        FV = CF(),
        kV = ZF(),
        iV = WF(),
        lV = SF();
      const fV = {
        empty: !0,
        space: !0
      };
      return yF = class {
        constructor(VV) {
          this.input = VV, this.root = new iV, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: VV,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(VV) {
          let GV, FV, iV, lV = new kV;
          lV.name = VV[1].slice(1), "" === lV.name && this.unnamedAtrule(lV, VV), this.init(lV, VV[2]);
          let fV = !1,
            KV = !1,
            yV = [],
            IV = [];
          for (; !this.tokenizer.endOfFile();) {
            if (GV = (VV = this.tokenizer.nextToken())[0], "(" === GV || "[" === GV ? IV.push("(" === GV ? ")" : "]") : "{" === GV && IV.length > 0 ? IV.push("}") : GV === IV[IV.length - 1] && IV.pop(), 0 === IV.length) {
              if (";" === GV) {
                lV.source.end = this.Yq(VV[2]), lV.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === GV) {
                KV = !0;
                break
              }
              if ("}" === GV) {
                if (yV.length > 0) {
                  for (iV = yV.length - 1, FV = yV[iV]; FV && "space" === FV[0];) FV = yV[--iV];
                  FV && (lV.source.end = this.Yq(FV[3] || FV[2]), lV.source.end.offset++)
                }
                this.end(VV);
                break
              }
              yV.push(VV)
            } else yV.push(VV);
            if (this.tokenizer.endOfFile()) {
              fV = !0;
              break
            }
          }
          lV.raws.between = this.spacesAndCommentsFromEnd(yV), yV.length ? (lV.raws.afterName = this.spacesAndCommentsFromStart(yV), this.raw(lV, "params", yV), fV && (VV = yV[yV.length - 1], lV.source.end = this.Yq(VV[3] || VV[2]), lV.source.end.offset++, this.spaces = lV.raws.between, lV.raws.between = "")) : (lV.raws.afterName = "", lV.params = ""), KV && (lV.nodes = [], this.current = lV)
        }
        checkMissedSemicolon(VV) {
          let GV = this.colon(VV);
          if (!1 === GV) return;
          let FV, kV = 0;
          for (let iV = GV - 1; iV >= 0 && (FV = VV[iV], "space" === FV[0] || (kV += 1, 2 !== kV)); iV--);
          throw this.input.error("Missed semicolon", "word" === FV[0] ? FV[3] + 1 : FV[2])
        }
        colon(VV) {
          let GV, FV, kV, iV = 0;
          for (let [lV, fV] of VV.entries()) {
            if (GV = fV, FV = GV[0], "(" === FV && (iV += 1), ")" === FV && (iV -= 1), 0 === iV && ":" === FV) {
              if (kV) {
                if ("word" === kV[0] && "progid" === kV[1]) continue;
                return lV
              }
              this.doubleColon(GV)
            }
            kV = GV
          }
          return !1
        }
        comment(VV) {
          let GV = new FV;
          this.init(GV, VV[2]), GV.source.end = this.Yq(VV[3] || VV[2]), GV.source.end.offset++;
          let kV = VV[1].slice(2, -2);
          if (/^\s*$/.test(kV)) GV.text = "", GV.raws.left = kV, GV.raws.right = "";
          else {
            let VV = kV.match(/^(\s*)([^]*\S)(\s*)$/);
            GV.text = VV[2], GV.raws.left = VV[1], GV.raws.right = VV[3]
          }
        }
        createTokenizer() {
          this.tokenizer = GV(this.input)
        }
        decl(GV, FV) {
          let kV = new VV;
          this.init(kV, GV[0][2]);
          let iV, lV = GV[GV.length - 1];
          for (";" === lV[0] && (this.semicolon = !0, GV.pop()), kV.source.end = this.Yq(lV[3] || lV[2] || function(VV) {
              for (let GV = VV.length - 1; GV >= 0; GV--) {
                let FV = VV[GV],
                  kV = FV[3] || FV[2];
                if (kV) return kV
              }
            }(GV)), kV.source.end.offset++;
            "word" !== GV[0][0];) 1 === GV.length && this.unknownWord(GV), kV.raws.before += GV.shift()[1];
          for (kV.source.start = this.Yq(GV[0][2]), kV.prop = ""; GV.length;) {
            let VV = GV[0][0];
            if (":" === VV || "space" === VV || "comment" === VV) break;
            kV.prop += GV.shift()[1]
          }
          for (kV.raws.between = ""; GV.length;) {
            if (iV = GV.shift(), ":" === iV[0]) {
              kV.raws.between += iV[1];
              break
            }
            "word" === iV[0] && /\w/.test(iV[1]) && this.unknownWord([iV]), kV.raws.between += iV[1]
          }
          "_" !== kV.prop[0] && "*" !== kV.prop[0] || (kV.raws.before += kV.prop[0], kV.prop = kV.prop.slice(1));
          let fV, KV = [];
          for (; GV.length && (fV = GV[0][0], "space" === fV || "comment" === fV);) KV.push(GV.shift());
          this.precheckMissedSemicolon(GV);
          for (let VV = GV.length - 1; VV >= 0; VV--) {
            if (iV = GV[VV], "!important" === iV[1].toLowerCase()) {
              kV.important = !0;
              let FV = this.stringFrom(GV, VV);
              FV = this.spacesFromEnd(GV) + FV, " !important" !== FV && (kV.raws.important = FV);
              break
            }
            if ("important" === iV[1].toLowerCase()) {
              let FV = GV.slice(0),
                iV = "";
              for (let GV = VV; GV > 0; GV--) {
                let VV = FV[GV][0];
                if (0 === iV.trim().indexOf("!") && "space" !== VV) break;
                iV = FV.pop()[1] + iV
              }
              0 === iV.trim().indexOf("!") && (kV.important = !0, kV.raws.important = iV, GV = FV)
            }
            if ("space" !== iV[0] && "comment" !== iV[0]) break
          }
          GV.some((VV => "space" !== VV[0] && "comment" !== VV[0])) && (kV.raws.between += KV.map((VV => VV[1])).join(""), KV = []), this.raw(kV, "value", KV.concat(GV), FV), kV.value.includes(":") && !FV && this.checkMissedSemicolon(GV)
        }
        doubleColon(VV) {
          throw this.input.error("Double colon", {
            offset: VV[2]
          }, {
            offset: VV[2] + VV[1].length
          })
        }
        emptyRule(VV) {
          let GV = new lV;
          this.init(GV, VV[2]), GV.selector = "", GV.raws.between = "", this.current = GV
        }
        end(VV) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Yq(VV[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(VV)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Yq(this.tokenizer.position())
        }
        freeSemicolon(VV) {
          if (this.spaces += VV[1], this.current.nodes) {
            let VV = this.current.nodes[this.current.nodes.length - 1];
            VV && "rule" === VV.type && !VV.raws.ownSemicolon && (VV.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Yq(VV) {
          let GV = this.input.fromOffset(VV);
          return {
            column: GV.col,
            line: GV.line,
            offset: VV
          }
        }
        init(VV, GV) {
          this.current.push(VV), VV.source = {
            input: this.input,
            start: this.Yq(GV)
          }, VV.raws.before = this.spaces, this.spaces = "", "comment" !== VV.type && (this.semicolon = !1)
        }
        other(VV) {
          let GV = !1,
            FV = null,
            kV = !1,
            iV = null,
            lV = [],
            fV = VV[1].startsWith("--"),
            KV = [],
            yV = VV;
          for (; yV;) {
            if (FV = yV[0], KV.push(yV), "(" === FV || "[" === FV) iV || (iV = yV), lV.push("(" === FV ? ")" : "]");
            else if (fV && kV && "{" === FV) iV || (iV = yV), lV.push("}");
            else if (0 === lV.length) {
              if (";" === FV) {
                if (kV) return void this.decl(KV, fV);
                break
              }
              if ("{" === FV) return void this.rule(KV);
              if ("}" === FV) {
                this.tokenizer.back(KV.pop()), GV = !0;
                break
              }
              ":" === FV && (kV = !0)
            } else FV === lV[lV.length - 1] && (lV.pop(), 0 === lV.length && (iV = null));
            yV = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (GV = !0), lV.length > 0 && this.unclosedBracket(iV), GV && kV) {
            if (!fV)
              for (; KV.length && (yV = KV[KV.length - 1][0], "space" === yV || "comment" === yV);) this.tokenizer.back(KV.pop());
            this.decl(KV, fV)
          } else this.unknownWord(KV)
        }
        parse() {
          let VV;
          for (; !this.tokenizer.endOfFile();) switch (VV = this.tokenizer.nextToken(), VV[0]) {
            case "space":
              this.spaces += VV[1];
              break;
            case ";":
              this.freeSemicolon(VV);
              break;
            case "}":
              this.end(VV);
              break;
            case "comment":
              this.comment(VV);
              break;
            case "at-word":
              this.atrule(VV);
              break;
            case "{":
              this.emptyRule(VV);
              break;
            default:
              this.other(VV)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(VV, GV, FV, kV) {
          let iV, lV, KV, yV, IV = FV.length,
            dV = "",
            XV = !0;
          for (let MV = 0; MV < IV; MV += 1) iV = FV[MV], lV = iV[0], "space" !== lV || MV !== IV - 1 || kV ? "comment" === lV ? (yV = FV[MV - 1] ? FV[MV - 1][0] : "empty", KV = FV[MV + 1] ? FV[MV + 1][0] : "empty", fV[yV] || fV[KV] || "," === dV.slice(-1) ? XV = !1 : dV += iV[1]) : dV += iV[1] : XV = !1;
          if (!XV) {
            let kV = FV.reduce(((VV, GV) => VV + GV[1]), "");
            VV.raws[GV] = {
              raw: kV,
              value: dV
            }
          }
          VV[GV] = dV
        }
        rule(VV) {
          VV.pop();
          let GV = new lV;
          this.init(GV, VV[0][2]), GV.raws.between = this.spacesAndCommentsFromEnd(VV), this.raw(GV, "selector", VV), this.current = GV
        }
        spacesAndCommentsFromEnd(VV) {
          let GV, FV = "";
          for (; VV.length && (GV = VV[VV.length - 1][0], "space" === GV || "comment" === GV);) FV = VV.pop()[1] + FV;
          return FV
        }
        spacesAndCommentsFromStart(VV) {
          let GV, FV = "";
          for (; VV.length && (GV = VV[0][0], "space" === GV || "comment" === GV);) FV += VV.shift()[1];
          return FV
        }
        spacesFromEnd(VV) {
          let GV, FV = "";
          for (; VV.length && (GV = VV[VV.length - 1][0], "space" === GV);) FV = VV.pop()[1] + FV;
          return FV
        }
        stringFrom(VV, GV) {
          let FV = "";
          for (let kV = GV; kV < VV.length; kV++) FV += VV[kV][1];
          return VV.splice(GV, VV.length - GV), FV
        }
        unclosedBlock() {
          let VV = this.current.source.start;
          throw this.input.error("Unclosed block", VV.line, VV.column)
        }
        unclosedBracket(VV) {
          throw this.input.error("Unclosed bracket", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unexpectedClose(VV) {
          throw this.input.error("Unexpected }", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unknownWord(VV) {
          throw this.input.error("Unknown word", {
            offset: VV[0][2]
          }, {
            offset: VV[0][2] + VV[0][1].length
          })
        }
        unnamedAtrule(VV, GV) {
          throw this.input.error("At-rule without name", {
            offset: GV[2]
          }, {
            offset: GV[2] + GV[1].length
          })
        }
      }
    }

    function HF() {
      if (XF) return dF;
      XF = 1;
      let VV = UF(),
        GV = PF(),
        FV = mF();

      function kV(VV, kV) {
        let iV = new FV(VV, kV),
          lV = new GV(iV);
        try {
          lV.parse()
        } catch (fV) {
          throw fV
        }
        return lV.root
      }
      return dF = kV, kV.default = kV, VV.registerParse(kV), dF
    }

    function nF() {
      if (LF) return MF;
      LF = 1;
      let {
        isClean: VV,
        my: GV
      } = qF(), FV = DF(), kV = TF(), iV = UF(), lV = JF(), fV = (EF(), rF()), KV = HF(), yV = WF();
      const IV = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        dV = {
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
        XV = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function MV(VV) {
        return "object" === typeof VV && "function" === typeof VV.then
      }

      function LV(VV) {
        let GV = !1,
          FV = IV[VV.type];
        return "decl" === VV.type ? GV = VV.prop.toLowerCase() : "atrule" === VV.type && (GV = VV.name.toLowerCase()), GV && VV.append ? [FV, FV + "-" + GV, 0, FV + "Exit", FV + "Exit-" + GV] : GV ? [FV, FV + "-" + GV, FV + "Exit", FV + "Exit-" + GV] : VV.append ? [FV, 0, FV + "Exit"] : [FV, FV + "Exit"]
      }

      function jV(VV) {
        let GV;
        return GV = "document" === VV.type ? ["Document", 0, "DocumentExit"] : "root" === VV.type ? ["Root", 0, "RootExit"] : LV(VV), {
          eventIndex: 0,
          events: GV,
          iterator: 0,
          node: VV,
          visitorIndex: 0,
          visitors: []
        }
      }

      function RV(GV) {
        return GV[VV] = !1, GV.nodes && GV.nodes.forEach((VV => RV(VV))), GV
      }
      let eV = {};
      class gV {
        constructor(VV, FV, kV) {
          let lV;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof FV || null === FV || "root" !== FV.type && "document" !== FV.type)
            if (FV instanceof gV || FV instanceof fV) lV = RV(FV.root), FV.map && ("undefined" === typeof kV.map && (kV.map = {}), kV.map.inline || (kV.map.inline = !1), kV.map.prev = FV.map);
            else {
              let VV = KV;
              kV.syntax && (VV = kV.syntax.parse), kV.parser && (VV = kV.parser), VV.parse && (VV = VV.parse);
              try {
                lV = VV(FV, kV)
              } catch (yV) {
                this.processed = !0, this.error = yV
              }
              lV && !lV[GV] && iV.rebuild(lV)
            }
          else lV = RV(FV);
          this.result = new fV(VV, lV, kV), this.helpers = {
            ...eV,
            postcss: eV,
            result: this.result
          }, this.plugins = this.processor.plugins.map((VV => "object" === typeof VV && VV.prepare ? {
            ...VV,
            ...VV.prepare(this.result)
          } : VV))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (VV) {
          return this.async().catch(VV)
        } finally(VV) {
          return this.async().then(VV, VV)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(VV, GV) {
          let FV = this.result.lastPlugin;
          try {
            GV && GV.addToError(VV), this.error = VV, "CssSyntaxError" !== VV.name || VV.plugin ? FV.postcssVersion : (VV.plugin = FV.postcssPlugin, VV.setMessage())
          } catch (kV) {
            console && console.error && console.error(kV)
          }
          return VV
        }
        prepareVisitors() {
          this.listeners = {};
          let VV = (VV, GV, FV) => {
            this.listeners[GV] || (this.listeners[GV] = []), this.listeners[GV].push([VV, FV])
          };
          for (let GV of this.plugins)
            if ("object" === typeof GV)
              for (let FV in GV) {
                if (!dV[FV] && /^[A-Z]/.test(FV)) throw new Error(`Unknown event ${FV} in ${GV.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!XV[FV])
                  if ("object" === typeof GV[FV])
                    for (let kV in GV[FV]) VV(GV, "*" === kV ? FV : FV + "-" + kV.toLowerCase(), GV[FV][kV]);
                  else "function" === typeof GV[FV] && VV(GV, FV, GV[FV])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let VV = 0; VV < this.plugins.length; VV++) {
            let FV = this.plugins[VV],
              kV = this.runOnRoot(FV);
            if (MV(kV)) try {
              await kV
            } catch (GV) {
              throw this.handleError(GV)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let GV = this.result.root;
            for (; !GV[VV];) {
              GV[VV] = !0;
              let kV = [jV(GV)];
              for (; kV.length > 0;) {
                let VV = this.visitTick(kV);
                if (MV(VV)) try {
                  await VV
                } catch (FV) {
                  let VV = kV[kV.length - 1].node;
                  throw this.handleError(FV, VV)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [VV, kV] of this.listeners.OnceExit) {
                this.result.lastPlugin = VV;
                try {
                  if ("document" === GV.type) {
                    let VV = GV.nodes.map((VV => kV(VV, this.helpers)));
                    await Promise.all(VV)
                  } else await kV(GV, this.helpers)
                } catch (FV) {
                  throw this.handleError(FV)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(VV) {
          this.result.lastPlugin = VV;
          try {
            if ("object" === typeof VV && VV.Once) {
              if ("document" === this.result.root.type) {
                let GV = this.result.root.nodes.map((GV => VV.Once(GV, this.helpers)));
                return MV(GV[0]) ? Promise.all(GV) : GV
              }
              return VV.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof VV) return VV(this.result.root, this.result)
          } catch (GV) {
            throw this.handleError(GV)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let VV = this.result.opts,
            GV = kV;
          VV.syntax && (GV = VV.syntax.stringify), VV.stringifier && (GV = VV.stringifier), GV.stringify && (GV = GV.stringify);
          let iV = new FV(GV, this.result.root, this.result.opts).generate();
          return this.result.css = iV[0], this.result.map = iV[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let VV of this.plugins) {
            if (MV(this.runOnRoot(VV))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let GV = this.result.root;
            for (; !GV[VV];) GV[VV] = !0, this.walkSync(GV);
            if (this.listeners.OnceExit)
              if ("document" === GV.type)
                for (let VV of GV.nodes) this.visitSync(this.listeners.OnceExit, VV);
              else this.visitSync(this.listeners.OnceExit, GV)
          }
          return this.result
        }
        then(VV, GV) {
          return this.async().then(VV, GV)
        }
        toString() {
          return this.css
        }
        visitSync(VV, GV) {
          for (let [kV, iV] of VV) {
            let VV;
            this.result.lastPlugin = kV;
            try {
              VV = iV(GV, this.helpers)
            } catch (FV) {
              throw this.handleError(FV, GV.proxyOf)
            }
            if ("root" !== GV.type && "document" !== GV.type && !GV.parent) return !0;
            if (MV(VV)) throw this.getAsyncError()
          }
        }
        visitTick(GV) {
          let FV = GV[GV.length - 1],
            {
              node: kV,
              visitors: iV
            } = FV;
          if ("root" !== kV.type && "document" !== kV.type && !kV.parent) return void GV.pop();
          if (iV.length > 0 && FV.visitorIndex < iV.length) {
            let [VV, GV] = iV[FV.visitorIndex];
            FV.visitorIndex += 1, FV.visitorIndex === iV.length && (FV.visitors = [], FV.visitorIndex = 0), this.result.lastPlugin = VV;
            try {
              return GV(kV.toProxy(), this.helpers)
            } catch (fV) {
              throw this.handleError(fV, kV)
            }
          }
          if (0 !== FV.iterator) {
            let iV, lV = FV.iterator;
            for (; iV = kV.nodes[kV.indexes[lV]];)
              if (kV.indexes[lV] += 1, !iV[VV]) return iV[VV] = !0, void GV.push(jV(iV));
            FV.iterator = 0, delete kV.indexes[lV]
          }
          let lV = FV.events;
          for (; FV.eventIndex < lV.length;) {
            let GV = lV[FV.eventIndex];
            if (FV.eventIndex += 1, 0 === GV) return void(kV.nodes && kV.nodes.length && (kV[VV] = !0, FV.iterator = kV.getIterator()));
            if (this.listeners[GV]) return void(FV.visitors = this.listeners[GV])
          }
          GV.pop()
        }
        walkSync(GV) {
          GV[VV] = !0;
          let FV = LV(GV);
          for (let kV of FV)
            if (0 === kV) GV.nodes && GV.each((GV => {
              GV[VV] || this.walkSync(GV)
            }));
            else {
              let VV = this.listeners[kV];
              if (VV && this.visitSync(VV, GV.toProxy())) return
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
      return gV.registerPostcss = VV => {
        eV = VV
      }, MF = gV, gV.default = gV, yV.registerLazyResult(gV), lV.registerLazyResult(gV), MF
    }

    function xF() {
      if (gF) return eF;
      gF = 1;
      let VV = function() {
          if (RF) return jF;
          RF = 1;
          let VV = DF(),
            GV = TF(),
            FV = (EF(), HF());
          const kV = rF();
          class iV {
            constructor(FV, iV, lV) {
              let fV;
              iV = iV.toString(), this.stringified = !1, this._processor = FV, this._css = iV, this._opts = lV, this._map = void 0;
              let KV = GV;
              this.result = new kV(this._processor, fV, this._opts), this.result.css = iV;
              let yV = this;
              Object.defineProperty(this.result, "root", {
                get: () => yV.root
              });
              let IV = new VV(KV, fV, this._opts, iV);
              if (IV.isMap()) {
                let [VV, GV] = IV.generate();
                VV && (this.result.css = VV), GV && (this.result.map = GV)
              } else IV.clearAnnotation(), this.result.css = IV.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (VV) {
              return this.async().catch(VV)
            } finally(VV) {
              return this.async().then(VV, VV)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(VV, GV) {
              return this.async().then(VV, GV)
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
              let VV, GV = FV;
              try {
                VV = GV(this._css, this._opts)
              } catch (kV) {
                this.error = kV
              }
              if (this.error) throw this.error;
              return this._root = VV, VV
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return jF = iV, iV.default = iV, jF
        }(),
        GV = nF(),
        FV = JF(),
        kV = WF();
      class iV {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(VV)
        }
        normalize(VV) {
          let GV = [];
          for (let FV of VV)
            if (!0 === FV.postcss ? FV = FV() : FV.postcss && (FV = FV.postcss), "object" === typeof FV && Array.isArray(FV.plugins)) GV = GV.concat(FV.plugins);
            else if ("object" === typeof FV && FV.postcssPlugin) GV.push(FV);
          else if ("function" === typeof FV) GV.push(FV);
          else {
            if ("object" !== typeof FV || !FV.parse && !FV.stringify) throw new Error(FV + " is not a PostCSS plugin")
          }
          return GV
        }
        process(FV) {
          let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kV.parser || kV.stringifier || kV.syntax ? new GV(this, FV, kV) : new VV(this, FV, kV)
        }
        use(VV) {
          return this.plugins = this.plugins.concat(this.normalize([VV])), this
        }
      }
      return eF = iV, iV.default = iV, kV.registerProcessor(iV), FV.registerProcessor(iV), eF
    }
    const sF = MG(function() {
      if (OF) return oF;
      OF = 1;
      let VV = oG(),
        GV = pF(),
        FV = nF(),
        kV = UF(),
        iV = xF(),
        lV = TF(),
        fV = function() {
          if (wF) return YF;
          wF = 1;
          let VV = pF(),
            GV = BF(),
            FV = CF(),
            kV = ZF(),
            iV = mF(),
            lV = WF(),
            fV = SF();

          function KV(yV, IV) {
            if (Array.isArray(yV)) return yV.map((VV => KV(VV)));
            let {
              inputs: dV,
              ...XV
            } = yV;
            if (dV) {
              IV = [];
              for (let VV of dV) {
                let FV = {
                  ...VV,
                  __proto__: iV.prototype
                };
                FV.map && (FV.map = {
                  ...FV.map,
                  __proto__: GV.prototype
                }), IV.push(FV)
              }
            }
            if (XV.nodes && (XV.nodes = yV.nodes.map((VV => KV(VV, IV)))), XV.source) {
              let {
                inputId: VV,
                ...GV
              } = XV.source;
              XV.source = GV, null != VV && (XV.source.input = IV[VV])
            }
            if ("root" === XV.type) return new lV(XV);
            if ("decl" === XV.type) return new VV(XV);
            if ("rule" === XV.type) return new fV(XV);
            if ("comment" === XV.type) return new FV(XV);
            if ("atrule" === XV.type) return new kV(XV);
            throw new Error("Unknown node type: " + yV.type)
          }
          return YF = KV, KV.default = KV, YF
        }(),
        KV = JF(),
        yV = uF(),
        IV = CF(),
        dV = ZF(),
        XV = rF(),
        MV = mF(),
        LV = HF(),
        jV = vF(),
        RV = SF(),
        eV = WF(),
        gV = cF();

      function YV() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return 1 === GV.length && Array.isArray(GV[0]) && (GV = GV[0]), new iV(GV)
      }
      return YV.plugin = function(VV, GV) {
        let FV, kV = !1;

        function lV() {
          console && console.warn && !kV && (kV = !0, console.warn(VV + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(VV + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let FV = GV(...arguments);
          return FV.postcssPlugin = VV, FV.postcssVersion = (new iV).version, FV
        }
        return Object.defineProperty(lV, "postcss", {
          get: () => (FV || (FV = lV()), FV)
        }), lV.process = function(VV, GV, FV) {
          return YV([lV(FV)]).process(VV, GV)
        }, lV
      }, YV.stringify = lV, YV.parse = LV, YV.fromJSON = fV, YV.list = jV, YV.comment = VV => new IV(VV), YV.atRule = VV => new dV(VV), YV.decl = VV => new GV(VV), YV.rule = VV => new RV(VV), YV.root = VV => new eV(VV), YV.document = VV => new KV(VV), YV.CssSyntaxError = VV, YV.Declaration = GV, YV.aFV = kV, YV.Processor = iV, YV.Document = KV, YV.Comment = IV, YV.Warning = yV, YV.AtRule = dV, YV.Result = XV, YV.Input = MV, YV.Rule = RV, YV.Root = eV, YV.Node = gV, FV.registerPostcss(YV), oF = YV, YV.default = YV, oF
    }());
    sF.stringify, sF.fromJSON, sF.plugin, sF.parse, sF.list, sF.document, sF.comment, sF.atRule, sF.rule, sF.decl, sF.root, sF.CssSyntaxError, sF.Declaration, sF.aFV, sF.Processor, sF.Document, sF.Comment, sF.Warning, sF.AtRule, sF.Result, sF.Input, sF.Rule, sF.Root, sF.Node;
    const NF = {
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

    function zF(VV, GV) {
      const FV = null == GV ? void 0 : GV.stylesWithHoverClass.get(VV);
      if (FV) return FV;
      let kV = VV;
      try {
        kV = sF([dG, XG]).process(VV).css
      } catch (iV) {
        console.warn("Failed to adapt css for replay", iV)
      }
      return null == GV || GV.stylesWithHoverClass.set(VV, kV), kV
    }

    function bF() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const hF = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      QF = new WeakSet;

    function Vk(VV) {
      if (VV.UNSAFE_allowUnprotectedRebuild) return;
      const GV = VV.doc.defaultView;
      if (GV && (!QF.has(VV.doc) || ! function(VV) {
          if (!VV || "IFRAME" !== VV.tagName) return !1;
          if (!("sandbox" in VV)) return !1;
          const GV = Array.from(VV.sandbox);
          return 1 === GV.length && "allow-same-origin" === GV[0]
        }(GV.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Gk(VV, GV, FV, kV) {
      const {
        doc: iV,
        hackCss: lV,
        cache: fV
      } = kV;
      VV.childNodes.length ? function(VV, GV, FV, kV) {
        const iV = [];
        for (const dV of VV.childNodes) dV.type === yV.Text && iV.push(dV);
        const lV = GV.split("/* rr_split */");
        for (; lV.length > 1 && lV.length > iV.length;) lV.splice(-2, 2, lV.slice(-2).join(""));
        let fV = "";
        FV && (fV = zF(lV.join(""), kV));
        let KV = 0,
          IV = -1;
        for (let yV = 0; yV < iV.length && yV !== lV.length; yV++) {
          const VV = iV[yV];
          let GV = lV[yV];
          const kV = yV < lV.length - 1 ? lV[yV + 1] : null;
          if (FV && kV) {
            let VV = KV,
              FV = kV.length;
            FV = Math.min(FV, 30);
            let iV = !1;
            for (; FV > 2; FV--) {
              const GV = kV.substring(0, FV),
                lV = fV.substring(KV).indexOf(GV);
              if (iV = -1 !== lV, iV) {
                VV += lV;
                break
              }
            }
            iV || (VV += GV.length), GV = fV.substring(KV, VV), KV = VV
          } else FV && (GV = fV.substring(KV)); - 1 !== IV && (GV = GV.substring(IV)), kV && (-1 !== IV || GV.endsWith("0p") && kV.startsWith("x")) && (IV = kV.indexOf("}"), -1 !== IV && (IV += 1, GV += kV.substring(0, IV))), VV.textContent = GV
        }
      }(VV, FV, lV, fV) : (lV && (FV = zF(FV, fV)), GV.appendChild(iV.createTextNode(FV)))
    }

    function Fk(VV, GV) {
      var FV;
      const {
        doc: kV,
        hackCss: iV,
        cache: lV
      } = GV;
      switch (VV.type) {
        case yV.Document:
          return kV.implementation.createDocument(null, "", null);
        case yV.DocumentType:
          return kV.implementation.createDocumentType(VV.name || "html", VV.publicId, VV.systemId);
        case yV.Element: {
          const iV = function(VV) {
            let GV = NF[VV.tagName] ? NF[VV.tagName] : VV.tagName;
            return "link" === GV && VV.attributes._cssText && (GV = "style"), GV
          }(VV);
          let lV;
          VV.isSVG ? lV = kV.createElementNS("http://www.w3.org/2000/svg", iV) : (VV.isCustom && (null == (FV = kV.defaultView) ? void 0 : FV.customElements) && !kV.defaultView.customElements.get(VV.tagName) && kV.defaultView.customElements.define(VV.tagName, class extends kV.defaultView.HTMLElement {}), lV = kV.createElement(iV));
          const KV = {};
          for (const FV in VV.attributes) {
            if (!Object.prototype.hasOwnProperty.call(VV.attributes, FV)) continue;
            let yV = VV.attributes[FV];
            if (("option" !== iV || "selected" !== FV || !1 !== yV) && null !== yV)
              if (!0 === yV && (yV = ""), FV.startsWith("rr_")) KV[FV] = yV;
              else {
                if ("string" !== typeof yV);
                else {
                  if ("style" === iV && "_cssText" === FV) {
                    Gk(VV, lV, yV, GV);
                    continue
                  }
                  if ("textarea" === iV && "value" === FV) {
                    lV.appendChild(kV.createTextNode(yV)), VV.childNodes = [];
                    continue
                  }
                }
                try {
                  if (VV.isSVG && "xlink:href" === FV) lV.setAttributeNS("http://www.w3.org/1999/xlink", FV, yV.toString());
                  else if ("onload" === FV || "onclick" === FV || "onmouse" === FV.substring(0, 7)) lV.setAttribute("_" + FV, yV.toString());
                  else {
                    if ("meta" === iV && "Content-Security-Policy" === VV.attributes["http-equiv"] && "content" === FV) {
                      lV.setAttribute("csp-content", yV.toString());
                      continue
                    }
                    "link" === iV && ("preload" === VV.attributes.rel && "script" === VV.attributes.as || "modulepreload" === VV.attributes.rel) || "link" === iV && "prefetch" === VV.attributes.rel && "string" === typeof VV.attributes.href && "js" === DV(VV.attributes.href) || ("img" === iV && VV.attributes.srcset && VV.attributes.rr_dataURL ? lV.setAttribute("rrweb-original-srcset", VV.attributes.srcset) : lV.setAttribute(FV, yV.toString()))
                  }
                } catch (fV) {}
              }
          }
          for (const GV in KV) {
            const FV = KV[GV];
            if ("canvas" === iV && "rr_dataURL" === GV) {
              const VV = kV.createElement("img");
              VV.onload = () => {
                const GV = lV.getContext("2d");
                GV && GV.drawImage(VV, 0, 0, VV.width, VV.height)
              }, VV.src = FV.toString(), lV.RRNodeType && (lV.rr_dataURL = FV.toString())
            } else if ("img" === iV && "rr_dataURL" === GV) {
              const GV = lV;
              GV.currentSrc.startsWith("data:") || (GV.setAttribute("rrweb-original-src", VV.attributes.src), GV.src = FV.toString())
            }
            if ("rr_width" === GV) lV.style.setProperty("width", FV.toString());
            else if ("rr_height" === GV) lV.style.setProperty("height", FV.toString());
            else if ("rr_mediaCurrentTime" === GV && "number" === typeof FV) lV.currentTime = FV;
            else if ("rr_mediaState" === GV) switch (FV) {
              case "played":
                lV.play().catch((VV => console.warn("media playback error", VV)));
                break;
              case "paused":
                lV.pause()
            } else "rr_mediaPlaybackRate" === GV && "number" === typeof FV ? lV.playbackRate = FV : "rr_mediaMuted" === GV && "boolean" === typeof FV ? lV.muted = FV : "rr_mediaLoop" === GV && "boolean" === typeof FV ? lV.loop = FV : "rr_mediaVolume" === GV && "number" === typeof FV ? lV.volume = FV : "rr_open_mode" === GV && lV.setAttribute("rr_open_mode", FV)
          }
          if (VV.isShadowHost)
            if (lV.shadowRoot)
              for (; lV.shadowRoot.firstChild;) lV.shadowRoot.removeChild(lV.shadowRoot.firstChild);
            else lV.attachShadow({
              mode: "open"
            });
          return "input" !== iV && "textarea" !== iV || lV.setAttribute("autocomplete", "off"), lV
        }
        case yV.Text:
          return VV.isStyle && iV ? kV.createTextNode(zF(VV.textContent, lV)) : kV.createTextNode(VV.textContent);
        case yV.CDATA:
          return kV.createCDATASection(VV.textContent);
        case yV.Comment:
          return kV.createComment(VV.textContent);
        default:
          return null
      }
    }

    function kk(VV, GV) {
      const {
        doc: FV,
        mirror: kV,
        skipChild: iV = !1,
        hackCss: lV = !0,
        afterAppend: fV,
        cache: KV
      } = GV;
      if (kV.has(VV.id)) {
        const GV = kV.QJ(VV.id),
          FV = kV.getMeta(GV);
        if (dV = VV, (IV = FV) && dV && IV.type === dV.type && (IV.type === yV.Document ? IV.compatMode === dV.compatMode : IV.type === yV.DocumentType ? IV.name === dV.name && IV.publicId === dV.publicId && IV.systemId === dV.systemId : IV.type === yV.Comment || IV.type === yV.Text || IV.type === yV.CDATA ? IV.textContent === dV.textContent : IV.type === yV.Element && IV.tagName === dV.tagName && JSON.stringify(IV.attributes) === JSON.stringify(dV.attributes) && IV.isSVG === dV.isSVG && IV.needBlock === dV.needBlock)) return kV.QJ(VV.id)
      }
      var IV, dV;
      let XV = Fk(VV, {
        doc: FV,
        hackCss: lV,
        cache: KV
      });
      if (!XV) return null;
      if (VV.rootId && kV.QJ(VV.rootId) !== FV && kV.replace(VV.rootId, FV), VV.type === yV.Document && (FV.close(), FV.open(), "BackCompat" === VV.compatMode && VV.childNodes && VV.childNodes[0].type !== yV.DocumentType && (VV.childNodes[0].type === yV.Element && "xmlns" in VV.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === VV.childNodes[0].attributes.xmlns ? FV.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : FV.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), XV = FV), kV.add(XV, VV), (VV.type === yV.Document || VV.type === yV.Element) && !iV)
        for (const MV of VV.childNodes) {
          const GV = kk(MV, {
            doc: FV,
            mirror: kV,
            skipChild: !1,
            hackCss: lV,
            afterAppend: fV,
            cache: KV
          });
          if (GV) {
            if (MV.isShadow && oV(XV) && XV.shadowRoot) XV.shadowRoot.appendChild(GV);
            else if (VV.type === yV.Document && MV.type == yV.Element) {
              const VV = GV;
              let FV = null;
              VV.childNodes.forEach((VV => {
                "BODY" === VV.nodeName && (FV = VV)
              })), FV ? (VV.removeChild(FV), XV.appendChild(GV), VV.appendChild(FV)) : XV.appendChild(GV)
            } else XV.appendChild(GV);
            fV && fV(GV, MV.id)
          } else console.warn("Failed to rebuild", MV)
        }
      return XV
    }

    function ik(VV, GV) {
      Vk(GV);
      const {
        doc: FV,
        onVisit: kV,
        hackCss: iV = !0,
        afterAppend: lV,
        cache: fV,
        mirror: KV = new TV
      } = GV, IV = kk(VV, {
        doc: FV,
        mirror: KV,
        skipChild: !1,
        hackCss: iV,
        afterAppend: lV,
        cache: fV
      });
      return function(VV, GV) {
        for (const kV of VV.getIds()) VV.has(kV) && (FV = VV.QJ(kV), GV(FV));
        var FV
      }(KV, (VV => {
        kV && kV(VV),
          function(VV, GV) {
            const FV = GV.getMeta(VV);
            if ((null == FV ? void 0 : FV.type) !== yV.Element) return;
            const kV = VV;
            for (const iV in FV.attributes) {
              if (!Object.prototype.hasOwnProperty.call(FV.attributes, iV) || !iV.startsWith("rr_")) continue;
              const VV = FV.attributes[iV];
              "rr_scrollLeft" === iV && (kV.scrollLeft = VV), "rr_scrollTop" === iV && (kV.scrollTop = VV)
            }
          }(VV, KV)
      })), IV
    }
    var lk = Object.defineProperty,
      fk = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? lk(VV, GV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FV
      }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
      Kk = Object.defineProperty,
      yk = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? Kk(VV, GV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FV
      }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV);
    Date.now().toString();
    let Ik = class {
      constructor() {
        yk(this, "idNodeMap", new Map), yk(this, "nodeMetaMap", new WeakMap)
      }
      getId(VV) {
        var GV;
        if (!VV) return -1;
        return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
      }
      QJ(VV) {
        return this.idNodeMap.get(VV) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(VV) {
        return this.nodeMetaMap.get(VV) || null
      }
      removeNodeFromMap(VV) {
        const GV = this.getId(VV);
        this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
      }
      has(VV) {
        return this.idNodeMap.has(VV)
      }
      hasNode(VV) {
        return this.nodeMetaMap.has(VV)
      }
      add(VV, GV) {
        const FV = GV.id;
        this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
      }
      replace(VV, GV) {
        const FV = this.QJ(VV);
        if (FV) {
          const VV = this.nodeMetaMap.get(FV);
          VV && this.nodeMetaMap.set(GV, VV)
        }
        this.idNodeMap.set(VV, GV)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function dk(VV) {
      return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
    }

    function Xk(VV) {
      if (VV.__esModule) return VV;
      var GV = VV.default;
      if ("function" == typeof GV) {
        var FV = function VV() {
          return this instanceof VV ? Reflect.construct(GV, arguments, this.constructor) : GV.apply(this, arguments)
        };
        FV.prototype = GV.prototype
      } else FV = {};
      return Object.defineProperty(FV, "__esModule", {
        value: !0
      }), Object.keys(VV).forEach((function(GV) {
        var kV = Object.getOwnPropertyDescriptor(VV, GV);
        Object.defineProperty(FV, GV, kV.get ? kV : {
          enumerable: !0,
          get: function() {
            return VV[GV]
          }
        })
      })), FV
    }
    var Mk, Lk = {
      exports: {}
    };

    function jk() {
      if (Mk) return Lk.exports;
      Mk = 1;
      var VV = String,
        GV = function() {
          return {
            isColorSupported: !1,
            reset: VV,
            bold: VV,
            dim: VV,
            italic: VV,
            underline: VV,
            inverse: VV,
            hidden: VV,
            strikethrough: VV,
            black: VV,
            red: VV,
            green: VV,
            yellow: VV,
            blue: VV,
            magenta: VV,
            cyan: VV,
            white: VV,
            gray: VV,
            bgBlack: VV,
            bgRed: VV,
            bgGreen: VV,
            bgYellow: VV,
            bgBlue: VV,
            bgMagenta: VV,
            bgCyan: VV,
            bgWhite: VV
          }
        };
      return Lk.exports = GV(), Lk.exports.createColors = GV, Lk.exports
    }
    const Rk = Xk(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ek, gk;

    function Yk() {
      if (gk) return ek;
      gk = 1;
      let VV = jk(),
        GV = Rk;
      class FV extends Error {
        constructor(VV, GV, kV, iV, lV, fV) {
          super(VV), this.name = "CssSyntaxError", this.reason = VV, lV && (this.file = lV), iV && (this.source = iV), fV && (this.plugin = fV), "undefined" !== typeof GV && "undefined" !== typeof kV && ("number" === typeof GV ? (this.line = GV, this.column = kV) : (this.line = GV.line, this.column = GV.column, this.endLine = kV.line, this.endColumn = kV.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, FV)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(FV) {
          if (!this.source) return "";
          let kV = this.source;
          null == FV && (FV = VV.isColorSupported), GV && FV && (kV = GV(kV));
          let iV, lV, fV = kV.split(/\r?\n/),
            KV = Math.max(this.line - 3, 0),
            yV = Math.min(this.line + 2, fV.length),
            IV = String(yV).length;
          if (FV) {
            let {
              bold: GV,
              gray: FV,
              red: kV
            } = VV.createColors(!0);
            iV = VV => GV(kV(VV)), lV = VV => FV(VV)
          } else iV = lV = VV => VV;
          return fV.slice(KV, yV).map(((VV, GV) => {
            let FV = KV + 1 + GV,
              kV = " " + (" " + FV).slice(-IV) + " | ";
            if (FV === this.line) {
              let GV = lV(kV.replace(/\d/g, " ")) + VV.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return iV(">") + lV(kV) + VV + "\n " + GV + iV("^")
            }
            return " " + lV(kV) + VV
          })).join("\n")
        }
        toString() {
          let VV = this.showSourceCode();
          return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
        }
      }
      return ek = FV, FV.default = FV, ek
    }
    var wk, Ok, tk, qk, Ak, Tk, ck, pk, ak, Bk, mk, Dk, Ck, Uk, Jk, Ek, uk, rk, Zk, Wk, vk, Sk, Pk, Hk, nk, xk, sk, Nk, zk, bk, hk, Qk, Vi, Gi, Fi, ki, ii, li, fi, Ki, yi, Ii, di, Xi, Mi, Li, ji, Ri, ei, gi, Yi, wi, oi, Oi = {};

    function ti() {
      return wk || (wk = 1, Oi.isClean = Symbol("isClean"), Oi.my = Symbol("my")), Oi
    }

    function qi() {
      if (tk) return Ok;
      tk = 1;
      const VV = {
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
      class GV {
        constructor(VV) {
          this.builder = VV
        }
        atrule(VV, GV) {
          let FV = "@" + VV.name,
            kV = VV.params ? this.rawValue(VV, "params") : "";
          if ("undefined" !== typeof VV.raws.afterName ? FV += VV.raws.afterName : kV && (FV += " "), VV.nodes) this.block(VV, FV + kV);
          else {
            let iV = (VV.raws.between || "") + (GV ? ";" : "");
            this.builder(FV + kV + iV, VV)
          }
        }
        beforeAfter(VV, GV) {
          let FV;
          FV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === GV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
          let kV = VV.parent,
            iV = 0;
          for (; kV && "root" !== kV.type;) iV += 1, kV = kV.parent;
          if (FV.includes("\n")) {
            let GV = this.raw(VV, null, "indent");
            if (GV.length)
              for (let VV = 0; VV < iV; VV++) FV += GV
          }
          return FV
        }
        block(VV, GV) {
          let FV, kV = this.raw(VV, "between", "beforeOpen");
          this.builder(GV + kV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), FV = this.raw(VV, "after")) : FV = this.raw(VV, "after", "emptyBody"), FV && this.builder(FV), this.builder("}", VV, "end")
        }
        body(VV) {
          let GV = VV.nodes.length - 1;
          for (; GV > 0 && "comment" === VV.nodes[GV].type;) GV -= 1;
          let FV = this.raw(VV, "semicolon");
          for (let kV = 0; kV < VV.nodes.length; kV++) {
            let iV = VV.nodes[kV],
              lV = this.raw(iV, "before");
            lV && this.builder(lV), this.stringify(iV, GV !== kV || FV)
          }
        }
        comment(VV) {
          let GV = this.raw(VV, "left", "commentLeft"),
            FV = this.raw(VV, "right", "commentRight");
          this.builder("/*" + GV + VV.text + FV + "*/", VV)
        }
        decl(VV, GV) {
          let FV = this.raw(VV, "between", "colon"),
            kV = VV.prop + FV + this.rawValue(VV, "value");
          VV.important && (kV += VV.raws.important || " !important"), GV && (kV += ";"), this.builder(kV, VV)
        }
        document(VV) {
          this.body(VV)
        }
        raw(GV, FV, kV) {
          let iV;
          if (kV || (kV = FV), FV && (iV = GV.raws[FV], "undefined" !== typeof iV)) return iV;
          let lV = GV.parent;
          if ("before" === kV) {
            if (!lV || "root" === lV.type && lV.first === GV) return "";
            if (lV && "document" === lV.type) return ""
          }
          if (!lV) return VV[kV];
          let fV = GV.root();
          if (fV.rawCache || (fV.rawCache = {}), "undefined" !== typeof fV.rawCache[kV]) return fV.rawCache[kV];
          if ("before" === kV || "after" === kV) return this.beforeAfter(GV, kV);
          {
            let VV = "raw" + ((KV = kV)[0].toUpperCase() + KV.slice(1));
            this[VV] ? iV = this[VV](fV, GV) : fV.walk((VV => {
              if (iV = VV.raws[FV], "undefined" !== typeof iV) return !1
            }))
          }
          var KV;
          return "undefined" === typeof iV && (iV = VV[kV]), fV.rawCache[kV] = iV, iV
        }
        rawBeforeClose(VV) {
          let GV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return GV = VV.raws.after, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
          })), GV && (GV = GV.replace(/\S/g, "")), GV
        }
        rawBeforeComment(VV, GV) {
          let FV;
          return VV.walkComments((VV => {
            if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeDecl") : FV && (FV = FV.replace(/\S/g, "")), FV
        }
        rawBeforeDecl(VV, GV) {
          let FV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeRule") : FV && (FV = FV.replace(/\S/g, "")), FV
        }
        rawBeforeOpen(VV) {
          let GV;
          return VV.walk((VV => {
            if ("decl" !== VV.type && (GV = VV.raws.between, "undefined" !== typeof GV)) return !1
          })), GV
        }
        rawBeforeRule(VV) {
          let GV;
          return VV.walk((FV => {
            if (FV.nodes && (FV.parent !== VV || VV.first !== FV) && "undefined" !== typeof FV.raws.before) return GV = FV.raws.before, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
          })), GV && (GV = GV.replace(/\S/g, "")), GV
        }
        rawColon(VV) {
          let GV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.between) return GV = VV.raws.between.replace(/[^\s:]/g, ""), !1
          })), GV
        }
        rawEmptyBody(VV) {
          let GV;
          return VV.walk((VV => {
            if (VV.nodes && 0 === VV.nodes.length && (GV = VV.raws.after, "undefined" !== typeof GV)) return !1
          })), GV
        }
        rawIndent(VV) {
          if (VV.raws.indent) return VV.raws.indent;
          let GV;
          return VV.walk((FV => {
            let kV = FV.parent;
            if (kV && kV !== VV && kV.parent && kV.parent === VV && "undefined" !== typeof FV.raws.before) {
              let VV = FV.raws.before.split("\n");
              return GV = VV[VV.length - 1], GV = GV.replace(/\S/g, ""), !1
            }
          })), GV
        }
        rawSemicolon(VV) {
          let GV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (GV = VV.raws.semicolon, "undefined" !== typeof GV)) return !1
          })), GV
        }
        rawValue(VV, GV) {
          let FV = VV[GV],
            kV = VV.raws[GV];
          return kV && kV.value === FV ? kV.raw : FV
        }
        root(VV) {
          this.body(VV), VV.raws.after && this.builder(VV.raws.after)
        }
        rule(VV) {
          this.block(VV, this.rawValue(VV, "selector")), VV.raws.ownSemicolon && this.builder(VV.raws.ownSemicolon, VV, "end")
        }
        stringify(VV, GV) {
          if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
          this[VV.type](VV, GV)
        }
      }
      return Ok = GV, GV.default = GV, Ok
    }

    function Ai() {
      if (Ak) return qk;
      Ak = 1;
      let VV = qi();

      function GV(GV, FV) {
        new VV(FV).stringify(GV)
      }
      return qk = GV, GV.default = GV, qk
    }

    function Ti() {
      if (ck) return Tk;
      ck = 1;
      let {
        isClean: VV,
        my: GV
      } = ti(), FV = Yk(), kV = qi(), iV = Ai();

      function lV(VV, GV) {
        let FV = new VV.constructor;
        for (let kV in VV) {
          if (!Object.prototype.hasOwnProperty.call(VV, kV)) continue;
          if ("proxyCache" === kV) continue;
          let iV = VV[kV],
            fV = typeof iV;
          "parent" === kV && "object" === fV ? GV && (FV[kV] = GV) : "source" === kV ? FV[kV] = iV : Array.isArray(iV) ? FV[kV] = iV.map((VV => lV(VV, FV))) : ("object" === fV && null !== iV && (iV = lV(iV)), FV[kV] = iV)
        }
        return FV
      }
      class fV {
        constructor() {
          let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[VV] = !1, this[GV] = !0;
          for (let VV in FV)
            if ("nodes" === VV) {
              this.nodes = [];
              for (let GV of FV[VV]) "function" === typeof GV.clone ? this.append(GV.clone()) : this.append(GV)
            } else this[VV] = FV[VV]
        }
        addToError(VV) {
          if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
            let GV = this.source;
            VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${GV.input.from}:${GV.start.line}:${GV.start.column}$&`)
          }
          return VV
        }
        after(VV) {
          return this.parent.insertAfter(this, VV), this
        }
        assign() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let GV in VV) this[GV] = VV[GV];
          return this
        }
        before(VV) {
          return this.parent.insertBefore(this, VV), this
        }
        cleanRaws(VV) {
          delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
        }
        clone() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            GV = lV(this);
          for (let FV in VV) GV[FV] = VV[FV];
          return GV
        }
        cloneAfter() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            GV = this.clone(VV);
          return this.parent.insertAfter(this, GV), GV
        }
        cloneBefore() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            GV = this.clone(VV);
          return this.parent.insertBefore(this, GV), GV
        }
        error(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: FV,
              start: kV
            } = this.rangeBy(GV);
            return this.source.input.error(VV, {
              column: kV.column,
              line: kV.line
            }, {
              column: FV.column,
              line: FV.line
            }, GV)
          }
          return new FV(VV)
        }
        getProxyProcessor() {
          return {
            get: (VV, GV) => "proxyOf" === GV ? VV : "root" === GV ? () => VV.root().toProxy() : VV[GV],
            set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "prop" !== GV && "value" !== GV && "name" !== GV && "params" !== GV && "important" !== GV && "text" !== GV || VV.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[VV]) {
            this[VV] = !1;
            let GV = this;
            for (; GV = GV.parent;) GV[VV] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV + 1]
        }
        positionBy(VV, GV) {
          let FV = this.source.start;
          if (VV.index) FV = this.positionInside(VV.index, GV);
          else if (VV.word) {
            let kV = (GV = this.toString()).indexOf(VV.word); - 1 !== kV && (FV = this.positionInside(kV, GV))
          }
          return FV
        }
        positionInside(VV, GV) {
          let FV = GV || this.toString(),
            kV = this.source.start.column,
            iV = this.source.start.line;
          for (let lV = 0; lV < VV; lV++) "\n" === FV[lV] ? (kV = 1, iV += 1) : kV += 1;
          return {
            column: kV,
            line: iV
          }
        }
        prev() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV - 1]
        }
        rangeBy(VV) {
          let GV = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            FV = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: GV.column + 1,
              line: GV.line
            };
          if (VV.word) {
            let kV = this.toString(),
              iV = kV.indexOf(VV.word); - 1 !== iV && (GV = this.positionInside(iV, kV), FV = this.positionInside(iV + VV.word.length, kV))
          } else VV.start ? GV = {
            column: VV.start.column,
            line: VV.start.line
          } : VV.index && (GV = this.positionInside(VV.index)), VV.end ? FV = {
            column: VV.end.column,
            line: VV.end.line
          } : "number" === typeof VV.endIndex ? FV = this.positionInside(VV.endIndex) : VV.index && (FV = this.positionInside(VV.index + 1));
          return (FV.line < GV.line || FV.line === GV.line && FV.column <= GV.column) && (FV = {
            column: GV.column + 1,
            line: GV.line
          }), {
            end: FV,
            start: GV
          }
        }
        raw(VV, GV) {
          return (new kV).raw(this, VV, GV)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kV = this,
              iV = !1;
            for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
            for (let VV of GV) VV === this ? iV = !0 : iV ? (this.parent.insertAfter(kV, VV), kV = VV) : this.parent.insertBefore(kV, VV);
            iV || this.remove()
          }
          return this
        }
        root() {
          let VV = this;
          for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
          return VV
        }
        toJSON(VV, GV) {
          let FV = {},
            kV = null == GV;
          GV = GV || new Map;
          let iV = 0;
          for (let lV in this) {
            if (!Object.prototype.hasOwnProperty.call(this, lV)) continue;
            if ("parent" === lV || "proxyCache" === lV) continue;
            let VV = this[lV];
            if (Array.isArray(VV)) FV[lV] = VV.map((VV => "object" === typeof VV && VV.toJSON ? VV.toJSON(null, GV) : VV));
            else if ("object" === typeof VV && VV.toJSON) FV[lV] = VV.toJSON(null, GV);
            else if ("source" === lV) {
              let kV = GV.get(VV.input);
              null == kV && (kV = iV, GV.set(VV.input, iV), iV++), FV[lV] = {
                end: VV.end,
                inputId: kV,
                start: VV.start
              }
            } else FV[lV] = VV
          }
          return kV && (FV.inputs = [...GV.keys()].map((VV => VV.toJSON()))), FV
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV;
          VV.stringify && (VV = VV.stringify);
          let GV = "";
          return VV(this, (VV => {
            GV += VV
          })), GV
        }
        warn(VV, GV, FV) {
          let kV = {
            node: this
          };
          for (let iV in FV) kV[iV] = FV[iV];
          return VV.warn(GV, kV)
        }
        get proxyOf() {
          return this
        }
      }
      return Tk = fV, fV.default = fV, Tk
    }

    function ci() {
      if (ak) return pk;
      ak = 1;
      let VV = Ti();
      class GV extends VV {
        constructor(VV) {
          VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
            ...VV,
            value: String(VV.value)
          }), super(VV), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return pk = GV, GV.default = GV, pk
    }

    function ai() {
      if (mk) return Bk;
      mk = 1;
      return Bk = {
        nanoid: function() {
          let VV = "",
            GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return VV
        },
        customAlphabet: function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let FV = "",
              kV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV;
            for (; kV--;) FV += VV[Math.random() * VV.length | 0];
            return FV
          }
        }
      }, Bk
    }

    function Bi() {
      if (Ck) return Dk;
      Ck = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: GV
      } = Rk, {
        existsSync: FV,
        readFileSync: kV
      } = Rk, {
        dirname: iV,
        join: lV
      } = Rk;
      class fV {
        constructor(VV, GV) {
          if (!1 === GV.map) return;
          this.loadAnnotation(VV), this.inline = this.startWith(this.annotation, "data:");
          let FV = GV.map ? GV.map.prev : void 0,
            kV = this.loadMap(GV.from, FV);
          !this.mapFile && GV.from && (this.mapFile = GV.from), this.mapFile && (this.root = iV(this.mapFile)), kV && (this.text = kV)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new VV(this.text)), this.consumerCache
        }
        decodeInline(VV) {
          if (/^data:application\/json;charset=utf-?8,/.test(VV) || /^data:application\/json,/.test(VV)) return decodeURIComponent(VV.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(VV) || /^data:application\/json;base64,/.test(VV)) return GV = VV.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(GV, "base64").toString() : window.atob(GV);
          var GV;
          let FV = VV.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + FV)
        }
        getAnnotationURL(VV) {
          return VV.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(VV) {
          return "object" === typeof VV && ("string" === typeof VV.mappings || "string" === typeof VV._mappings || Array.isArray(VV.sections))
        }
        loadAnnotation(VV) {
          let GV = VV.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!GV) return;
          let FV = VV.lastIndexOf(GV.pop()),
            kV = VV.indexOf("*/", FV);
          FV > -1 && kV > -1 && (this.annotation = this.getAnnotationURL(VV.substring(FV, kV)))
        }
        loadFile(VV) {
          if (this.root = iV(VV), FV(VV)) return this.mapFile = VV, kV(VV, "utf-8").toString().trim()
        }
        loadMap(FV, kV) {
          if (!1 === kV) return !1;
          if (kV) {
            if ("string" === typeof kV) return kV;
            if ("function" !== typeof kV) {
              if (kV instanceof VV) return GV.fromSourceMap(kV).toString();
              if (kV instanceof GV) return kV.toString();
              if (this.isMap(kV)) return JSON.stringify(kV);
              throw new Error("Unsupported previous source map format: " + kV.toString())
            } {
              let VV = kV(FV);
              if (VV) {
                let GV = this.loadFile(VV);
                if (!GV) throw new Error("Unable to load previous source map: " + VV.toString());
                return GV
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let VV = this.annotation;
              return FV && (VV = lV(iV(FV), VV)), this.loadFile(VV)
            }
          }
        }
        startWith(VV, GV) {
          return !!VV && VV.substr(0, GV.length) === GV
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Dk = fV, fV.default = fV, Dk
    }

    function mi() {
      if (Jk) return Uk;
      Jk = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: GV
      } = Rk, {
        fileURLToPath: FV,
        pathToFileURL: kV
      } = Rk, {
        isAbsolute: iV,
        resolve: lV
      } = Rk, {
        nanoid: fV
      } = ai(), KV = Rk, yV = Yk(), IV = Bi(), dV = Symbol("fromOffsetCache"), XV = Boolean(VV && GV), MV = Boolean(lV && iV);
      class LV {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
          if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, GV.from && (!MV || /^\w+:\/\//.test(GV.from) || iV(GV.from) ? this.file = GV.from : this.file = lV(GV.from)), MV && XV) {
            let VV = new IV(this.css, GV);
            if (VV.text) {
              this.map = VV;
              let GV = VV.consumer().file;
              !this.file && GV && (this.file = this.mapResolve(GV))
            }
          }
          this.file || (this.id = "<input css " + fV(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(VV, GV, FV) {
          let iV, lV, fV, KV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (GV && "object" === typeof GV) {
            let VV = GV,
              kV = FV;
            if ("number" === typeof VV.offset) {
              let kV = this.fromOffset(VV.offset);
              GV = kV.line, FV = kV.col
            } else GV = VV.line, FV = VV.column;
            if ("number" === typeof kV.offset) {
              let VV = this.fromOffset(kV.offset);
              lV = VV.line, fV = VV.col
            } else lV = kV.line, fV = kV.column
          } else if (!FV) {
            let VV = this.fromOffset(GV);
            GV = VV.line, FV = VV.col
          }
          let IV = this.origin(GV, FV, lV, fV);
          return iV = IV ? new yV(VV, void 0 === IV.endLine ? IV.line : {
            column: IV.column,
            line: IV.line
          }, void 0 === IV.endLine ? IV.column : {
            column: IV.endColumn,
            line: IV.endLine
          }, IV.source, IV.file, KV.plugin) : new yV(VV, void 0 === lV ? GV : {
            column: FV,
            line: GV
          }, void 0 === lV ? FV : {
            column: fV,
            line: lV
          }, this.css, this.file, KV.plugin), iV.input = {
            column: FV,
            endColumn: fV,
            endLine: lV,
            line: GV,
            source: this.css
          }, this.file && (kV && (iV.input.url = kV(this.file).toString()), iV.input.file = this.file), iV
        }
        fromOffset(VV) {
          let GV, FV;
          if (this[dV]) FV = this[dV];
          else {
            let VV = this.css.split("\n");
            FV = new Array(VV.length);
            let GV = 0;
            for (let kV = 0, iV = VV.length; kV < iV; kV++) FV[kV] = GV, GV += VV[kV].length + 1;
            this[dV] = FV
          }
          GV = FV[FV.length - 1];
          let kV = 0;
          if (VV >= GV) kV = FV.length - 1;
          else {
            let GV, iV = FV.length - 2;
            for (; kV < iV;)
              if (GV = kV + (iV - kV >> 1), VV < FV[GV]) iV = GV - 1;
              else {
                if (!(VV >= FV[GV + 1])) {
                  kV = GV;
                  break
                }
                kV = GV + 1
              }
          }
          return {
            col: VV - FV[kV] + 1,
            line: kV + 1
          }
        }
        mapResolve(VV) {
          return /^\w+:\/\//.test(VV) ? VV : lV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
        }
        origin(VV, GV, lV, fV) {
          if (!this.map) return !1;
          let KV, yV, IV = this.map.consumer(),
            dV = IV.originalPositionFor({
              column: GV,
              line: VV
            });
          if (!dV.source) return !1;
          "number" === typeof lV && (KV = IV.originalPositionFor({
            column: fV,
            line: lV
          })), yV = iV(dV.source) ? kV(dV.source) : new URL(dV.source, this.map.consumer().sourceRoot || kV(this.map.mapFile));
          let XV = {
            column: dV.column,
            endColumn: KV && KV.column,
            endLine: KV && KV.line,
            line: dV.line,
            url: yV.toString()
          };
          if ("file:" === yV.protocol) {
            if (!FV) throw new Error("file: protocol is not available in this PostCSS build");
            XV.file = FV(yV)
          }
          let MV = IV.sourceContentFor(dV.source);
          return MV && (XV.source = MV), XV
        }
        toJSON() {
          let VV = {};
          for (let GV of ["hasBOM", "css", "file", "id"]) null != this[GV] && (VV[GV] = this[GV]);
          return this.map && (VV.map = {
            ...this.map
          }, VV.map.consumerCache && (VV.map.consumerCache = void 0)), VV
        }
        get from() {
          return this.file || this.id
        }
      }
      return Uk = LV, LV.default = LV, KV && KV.registerInput && KV.registerInput(LV), Uk
    }

    function Di() {
      if (uk) return Ek;
      uk = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: GV
      } = Rk, {
        dirname: FV,
        relative: kV,
        resolve: iV,
        sep: lV
      } = Rk, {
        pathToFileURL: fV
      } = Rk, KV = mi(), yV = Boolean(VV && GV), IV = Boolean(FV && iV && kV && lV);
      return Ek = class {
        constructor(VV, GV, FV, kV) {
          this.stringify = VV, this.mapOpts = FV.map || {}, this.root = GV, this.opts = FV, this.css = kV, this.originalCSS = kV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let VV;
          VV = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let GV = "\n";
          this.css.includes("\r\n") && (GV = "\r\n"), this.css += GV + "/*# sourceMappingURL=" + VV + " */"
        }
        applyPrevMaps() {
          for (let GV of this.previous()) {
            let kV, iV = this.toUrl(this.path(GV.file)),
              lV = GV.root || FV(GV.file);
            !1 === this.mapOpts.sourcesContent ? (kV = new VV(GV.text), kV.sourcesContent && (kV.sourcesContent = null)) : kV = GV.consumer(), this.map.applySourceMap(kV, iV, this.toUrl(this.path(lV)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let VV;
              for (let GV = this.root.nodes.length - 1; GV >= 0; GV--) VV = this.root.nodes[GV], "comment" === VV.type && 0 === VV.text.indexOf("# sourceMappingURL=") && this.root.removeChild(GV)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), IV && yV && this.isMap()) return this.generateMap();
          {
            let VV = "";
            return this.stringify(this.root, (GV => {
              VV += GV
            })), [VV]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let VV = this.previous()[0].consumer();
            VV.file = this.outputFile(), this.map = GV.fromSourceMap(VV, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new GV({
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
          this.css = "", this.map = new GV({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let VV, FV, kV = 1,
            iV = 1,
            lV = "<no source>",
            fV = {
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
          this.stringify(this.root, ((GV, KV, yV) => {
            if (this.css += GV, KV && "end" !== yV && (fV.generated.line = kV, fV.generated.column = iV - 1, KV.source && KV.source.start ? (fV.source = this.sourcePath(KV), fV.original.line = KV.source.start.line, fV.original.column = KV.source.start.column - 1, this.map.addMapping(fV)) : (fV.source = lV, fV.original.line = 1, fV.original.column = 0, this.map.addMapping(fV))), VV = GV.match(/\n/g), VV ? (kV += VV.length, FV = GV.lastIndexOf("\n"), iV = GV.length - FV) : iV += GV.length, KV && "start" !== yV) {
              let VV = KV.parent || {
                raws: {}
              };
              ("decl" === KV.type || "atrule" === KV.type && !KV.nodes) && KV === VV.last && !VV.raws.semicolon || (KV.source && KV.source.end ? (fV.source = this.sourcePath(KV), fV.original.line = KV.source.end.line, fV.original.column = KV.source.end.column - 1, fV.generated.line = kV, fV.generated.column = iV - 2, this.map.addMapping(fV)) : (fV.source = lV, fV.original.line = 1, fV.original.column = 0, fV.generated.line = kV, fV.generated.column = iV - 1, this.map.addMapping(fV)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((VV => VV.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let VV = this.mapOpts.annotation;
          return ("undefined" === typeof VV || !0 === VV) && (!this.previous().length || this.previous().some((VV => VV.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((VV => VV.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(VV) {
          if (this.mapOpts.absolute) return VV;
          if (60 === VV.charCodeAt(0)) return VV;
          if (/^\w+:\/\//.test(VV)) return VV;
          let GV = this.memoizedPaths.get(VV);
          if (GV) return GV;
          let lV = this.opts.to ? FV(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (lV = FV(iV(lV, this.mapOpts.annotation)));
          let fV = kV(lV, VV);
          return this.memoizedPaths.set(VV, fV), fV
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((VV => {
              if (VV.source && VV.source.input.map) {
                let GV = VV.source.input.map;
                this.previousMaps.includes(GV) || this.previousMaps.push(GV)
              }
            }));
            else {
              let VV = new KV(this.originalCSS, this.opts);
              VV.map && this.previousMaps.push(VV.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let VV = {};
          if (this.root) this.root.walk((GV => {
            if (GV.source) {
              let FV = GV.source.input.from;
              if (FV && !VV[FV]) {
                VV[FV] = !0;
                let kV = this.usesFileUrls ? this.toFileUrl(FV) : this.toUrl(this.path(FV));
                this.map.setSourceContent(kV, GV.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let VV = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(VV, this.css)
          }
        }
        sourcePath(VV) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(VV.source.input.from) : this.toUrl(this.path(VV.source.input.from))
        }
        toBase64(VV) {
          return Buffer ? Buffer.from(VV).toString("base64") : window.btoa(unescape(encodeURIComponent(VV)))
        }
        toFileUrl(VV) {
          let GV = this.memoizedFileURLs.get(VV);
          if (GV) return GV;
          if (fV) {
            let GV = fV(VV).toString();
            return this.memoizedFileURLs.set(VV, GV), GV
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(VV) {
          let GV = this.memoizedURLs.get(VV);
          if (GV) return GV;
          "\\" === lV && (VV = VV.replace(/\\/g, "/"));
          let FV = encodeURI(VV).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(VV, FV), FV
        }
      }
    }

    function Ci() {
      if (Zk) return rk;
      Zk = 1;
      let VV = Ti();
      class GV extends VV {
        constructor(VV) {
          super(VV), this.type = "comment"
        }
      }
      return rk = GV, GV.default = GV, rk
    }

    function Ui() {
      if (vk) return Wk;
      vk = 1;
      let VV, GV, FV, kV, {
          isClean: iV,
          my: lV
        } = ti(),
        fV = ci(),
        KV = Ci(),
        yV = Ti();

      function IV(VV) {
        return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
      }

      function dV(VV) {
        if (VV[iV] = !1, VV.proxyOf.nodes)
          for (let GV of VV.proxyOf.nodes) dV(GV)
      }
      class XV extends yV {
        append() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          for (let kV of GV) {
            let VV = this.normalize(kV, this.last);
            for (let GV of VV) this.proxyOf.nodes.push(GV)
          }
          return this.markDirty(), this
        }
        cleanRaws(VV) {
          if (super.cleanRaws(VV), this.nodes)
            for (let GV of this.nodes) GV.cleanRaws(VV)
        }
        each(VV) {
          if (!this.proxyOf.nodes) return;
          let GV, FV, kV = this.getIterator();
          for (; this.indexes[kV] < this.proxyOf.nodes.length && (GV = this.indexes[kV], FV = VV(this.proxyOf.nodes[GV], GV), !1 !== FV);) this.indexes[kV] += 1;
          return delete this.indexes[kV], FV
        }
        every(VV) {
          return this.nodes.every(VV)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let VV = this.lastEach;
          return this.indexes[VV] = 0, VV
        }
        getProxyProcessor() {
          return {
            get: (VV, GV) => "proxyOf" === GV ? VV : VV[GV] ? "each" === GV || "string" === typeof GV && GV.startsWith("walk") ? function() {
              for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
              return VV[GV](...kV.map((VV => "function" === typeof VV ? (GV, FV) => VV(GV.toProxy(), FV) : VV)))
            } : "every" === GV || "some" === GV ? FV => VV[GV]((function(VV) {
              for (var GV = arguments.length, kV = new Array(GV > 1 ? GV - 1 : 0), iV = 1; iV < GV; iV++) kV[iV - 1] = arguments[iV];
              return FV(VV.toProxy(), ...kV)
            })) : "root" === GV ? () => VV.root().toProxy() : "nodes" === GV ? VV.nodes.map((VV => VV.toProxy())) : "first" === GV || "last" === GV ? VV[GV].toProxy() : VV[GV] : VV[GV],
            set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "name" !== GV && "params" !== GV && "selector" !== GV || VV.markDirty()), !0)
          }
        }
        index(VV) {
          return "number" === typeof VV ? VV : (VV.proxyOf && (VV = VV.proxyOf), this.proxyOf.nodes.indexOf(VV))
        }
        insertAfter(VV, GV) {
          let FV, kV = this.index(VV),
            iV = this.normalize(GV, this.proxyOf.nodes[kV]).reverse();
          kV = this.index(VV);
          for (let lV of iV) this.proxyOf.nodes.splice(kV + 1, 0, lV);
          for (let lV in this.indexes) FV = this.indexes[lV], kV < FV && (this.indexes[lV] = FV + iV.length);
          return this.markDirty(), this
        }
        insertBefore(VV, GV) {
          let FV, kV = this.index(VV),
            iV = 0 === kV && "prepend",
            lV = this.normalize(GV, this.proxyOf.nodes[kV], iV).reverse();
          kV = this.index(VV);
          for (let fV of lV) this.proxyOf.nodes.splice(kV, 0, fV);
          for (let fV in this.indexes) FV = this.indexes[fV], kV <= FV && (this.indexes[fV] = FV + lV.length);
          return this.markDirty(), this
        }
        normalize(kV, yV) {
          if ("string" === typeof kV) kV = IV(VV(kV).nodes);
          else if ("undefined" === typeof kV) kV = [];
          else if (Array.isArray(kV)) {
            kV = kV.slice(0);
            for (let VV of kV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if ("root" === kV.type && "document" !== this.type) {
            kV = kV.nodes.slice(0);
            for (let VV of kV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if (kV.type) kV = [kV];
          else if (kV.prop) {
            if ("undefined" === typeof kV.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kV.value && (kV.value = String(kV.value)), kV = [new fV(kV)]
          } else if (kV.selector) kV = [new GV(kV)];
          else if (kV.name) kV = [new FV(kV)];
          else {
            if (!kV.text) throw new Error("Unknown node type in node creation");
            kV = [new KV(kV)]
          }
          return kV.map((VV => (VV[lV] || XV.rebuild(VV), (VV = VV.proxyOf).parent && VV.parent.removeChild(VV), VV[iV] && dV(VV), "undefined" === typeof VV.raws.before && yV && "undefined" !== typeof yV.raws.before && (VV.raws.before = yV.raws.before.replace(/\S/g, "")), VV.parent = this.proxyOf, VV)))
        }
        prepend() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          GV = GV.reverse();
          for (let kV of GV) {
            let VV = this.normalize(kV, this.first, "prepend").reverse();
            for (let GV of VV) this.proxyOf.nodes.unshift(GV);
            for (let GV in this.indexes) this.indexes[GV] = this.indexes[GV] + VV.length
          }
          return this.markDirty(), this
        }
        push(VV) {
          return VV.parent = this, this.proxyOf.nodes.push(VV), this
        }
        removeAll() {
          for (let VV of this.proxyOf.nodes) VV.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(VV) {
          let GV;
          VV = this.index(VV), this.proxyOf.nodes[VV].parent = void 0, this.proxyOf.nodes.splice(VV, 1);
          for (let FV in this.indexes) GV = this.indexes[FV], GV >= VV && (this.indexes[FV] = GV - 1);
          return this.markDirty(), this
        }
        replaceValues(VV, GV, FV) {
          return FV || (FV = GV, GV = {}), this.walkDecls((kV => {
            GV.props && !GV.props.includes(kV.prop) || GV.fast && !kV.value.includes(GV.fast) || (kV.value = kV.value.replace(VV, FV))
          })), this.markDirty(), this
        }
        some(VV) {
          return this.nodes.some(VV)
        }
        walk(VV) {
          return this.each(((GV, FV) => {
            let kV;
            try {
              kV = VV(GV, FV)
            } catch (iV) {
              throw GV.addToError(iV)
            }
            return !1 !== kV && GV.walk && (kV = GV.walk(VV)), kV
          }))
        }
        walkAtRules(VV, GV) {
          return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
            if ("atrule" === FV.type && VV.test(FV.name)) return GV(FV, kV)
          })) : this.walk(((FV, kV) => {
            if ("atrule" === FV.type && FV.name === VV) return GV(FV, kV)
          })) : (GV = VV, this.walk(((VV, FV) => {
            if ("atrule" === VV.type) return GV(VV, FV)
          })))
        }
        walkComments(VV) {
          return this.walk(((GV, FV) => {
            if ("comment" === GV.type) return VV(GV, FV)
          }))
        }
        walkDecls(VV, GV) {
          return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
            if ("decl" === FV.type && VV.test(FV.prop)) return GV(FV, kV)
          })) : this.walk(((FV, kV) => {
            if ("decl" === FV.type && FV.prop === VV) return GV(FV, kV)
          })) : (GV = VV, this.walk(((VV, FV) => {
            if ("decl" === VV.type) return GV(VV, FV)
          })))
        }
        walkRules(VV, GV) {
          return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
            if ("rule" === FV.type && VV.test(FV.selector)) return GV(FV, kV)
          })) : this.walk(((FV, kV) => {
            if ("rule" === FV.type && FV.selector === VV) return GV(FV, kV)
          })) : (GV = VV, this.walk(((VV, FV) => {
            if ("rule" === VV.type) return GV(VV, FV)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return XV.registerParse = GV => {
        VV = GV
      }, XV.registerRule = VV => {
        GV = VV
      }, XV.registerAtRule = VV => {
        FV = VV
      }, XV.registerRoot = VV => {
        kV = VV
      }, Wk = XV, XV.default = XV, XV.rebuild = VV => {
        "atrule" === VV.type ? Object.setPrototypeOf(VV, FV.prototype) : "rule" === VV.type ? Object.setPrototypeOf(VV, GV.prototype) : "decl" === VV.type ? Object.setPrototypeOf(VV, fV.prototype) : "comment" === VV.type ? Object.setPrototypeOf(VV, KV.prototype) : "root" === VV.type && Object.setPrototypeOf(VV, kV.prototype), VV[lV] = !0, VV.nodes && VV.nodes.forEach((VV => {
          XV.rebuild(VV)
        }))
      }, Wk
    }

    function Ji() {
      if (Pk) return Sk;
      Pk = 1;
      let VV, GV, FV = Ui();
      class kV extends FV {
        constructor(VV) {
          super({
            type: "document",
            ...VV
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new GV, this, FV).stringify()
        }
      }
      return kV.registerLazyResult = GV => {
        VV = GV
      }, kV.registerProcessor = VV => {
        GV = VV
      }, Sk = kV, kV.default = kV, Sk
    }

    function Ei() {
      if (nk) return Hk;
      nk = 1;
      let VV = {};
      return Hk = function(GV) {
        VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
      }
    }

    function ui() {
      if (sk) return xk;
      sk = 1;
      class VV {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
            let VV = GV.node.rangeBy(GV);
            this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
          }
          for (let FV in GV) this[FV] = GV[FV]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return xk = VV, VV.default = VV, xk
    }

    function ri() {
      if (zk) return Nk;
      zk = 1;
      let VV = ui();
      class GV {
        constructor(VV, GV, FV) {
          this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(GV) {
          let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
          let kV = new VV(GV, FV);
          return this.messages.push(kV), kV
        }
        warnings() {
          return this.messages.filter((VV => "warning" === VV.type))
        }
        get content() {
          return this.css
        }
      }
      return Nk = GV, GV.default = GV, Nk
    }

    function Zi() {
      if (Vi) return Qk;
      Vi = 1;
      let VV = Ui();
      class GV extends VV {
        constructor(VV) {
          super(VV), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Qk = GV, GV.default = GV, VV.registerAtRule(GV), Qk
    }

    function Wi() {
      if (Fi) return Gi;
      Fi = 1;
      let VV, GV, FV = Ui();
      class kV extends FV {
        constructor(VV) {
          super(VV), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(VV, GV, FV) {
          let kV = super.normalize(VV);
          if (GV)
            if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
            else if (this.first !== GV)
            for (let iV of kV) iV.raws.before = GV.raws.before;
          return kV
        }
        removeChild(VV, GV) {
          let FV = this.index(VV);
          return !GV && 0 === FV && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[FV].raws.before), super.removeChild(VV)
        }
        toResult() {
          let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new GV, this, FV).stringify()
        }
      }
      return kV.registerLazyResult = GV => {
        VV = GV
      }, kV.registerProcessor = VV => {
        GV = VV
      }, Gi = kV, kV.default = kV, FV.registerRoot(kV), Gi
    }

    function vi() {
      if (ii) return ki;
      ii = 1;
      let VV = {
        comma: GV => VV.split(GV, [","], !0),
        space: GV => VV.split(GV, [" ", "\n", "\t"]),
        split(VV, GV, FV) {
          let kV = [],
            iV = "",
            lV = !1,
            fV = 0,
            KV = !1,
            yV = "",
            IV = !1;
          for (let dV of VV) IV ? IV = !1 : "\\" === dV ? IV = !0 : KV ? dV === yV && (KV = !1) : '"' === dV || "'" === dV ? (KV = !0, yV = dV) : "(" === dV ? fV += 1 : ")" === dV ? fV > 0 && (fV -= 1) : 0 === fV && GV.includes(dV) && (lV = !0), lV ? ("" !== iV && kV.push(iV.trim()), iV = "", lV = !1) : iV += dV;
          return (FV || "" !== iV) && kV.push(iV.trim()), kV
        }
      };
      return ki = VV, VV.default = VV, ki
    }

    function Si() {
      if (fi) return li;
      fi = 1;
      let VV = Ui(),
        GV = vi();
      class FV extends VV {
        constructor(VV) {
          super(VV), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return GV.comma(this.selector)
        }
        set selectors(VV) {
          let GV = this.selector ? this.selector.match(/,\s*/) : null,
            FV = GV ? GV[0] : "," + this.raw("between", "beforeOpen");
          this.selector = VV.join(FV)
        }
      }
      return li = FV, FV.default = FV, VV.registerRule(FV), li
    }

    function Pi() {
      if (yi) return Ki;
      yi = 1;
      let VV = ci(),
        GV = function() {
          if (hk) return bk;
          hk = 1;
          const VV = "'".charCodeAt(0),
            GV = '"'.charCodeAt(0),
            FV = "\\".charCodeAt(0),
            kV = "/".charCodeAt(0),
            iV = "\n".charCodeAt(0),
            lV = " ".charCodeAt(0),
            fV = "\f".charCodeAt(0),
            KV = "\t".charCodeAt(0),
            yV = "\r".charCodeAt(0),
            IV = "[".charCodeAt(0),
            dV = "]".charCodeAt(0),
            XV = "(".charCodeAt(0),
            MV = ")".charCodeAt(0),
            LV = "{".charCodeAt(0),
            jV = "}".charCodeAt(0),
            RV = ";".charCodeAt(0),
            eV = "*".charCodeAt(0),
            gV = ":".charCodeAt(0),
            YV = "@".charCodeAt(0),
            wV = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            oV = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            OV = /.[\r\n"'(/\\]/,
            tV = /[\da-f]/i;
          return bk = function(qV) {
            let AV, TV, cV, pV, aV, BV, mV, DV, CV, UV, JV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              EV = qV.css.valueOf(),
              uV = JV.ignoreErrors,
              rV = EV.length,
              ZV = 0,
              WV = [],
              vV = [];

            function SV(VV) {
              throw qV.error("Unclosed " + VV, ZV)
            }
            return {
              back: function(VV) {
                vV.push(VV)
              },
              endOfFile: function() {
                return 0 === vV.length && ZV >= rV
              },
              nextToken: function(qV) {
                if (vV.length) return vV.pop();
                if (ZV >= rV) return;
                let JV = !!qV && qV.ignoreUnclosed;
                switch (AV = EV.charCodeAt(ZV), AV) {
                  case iV:
                  case lV:
                  case KV:
                  case yV:
                  case fV:
                    TV = ZV;
                    do {
                      TV += 1, AV = EV.charCodeAt(TV)
                    } while (AV === lV || AV === iV || AV === KV || AV === yV || AV === fV);
                    UV = ["space", EV.slice(ZV, TV)], ZV = TV - 1;
                    break;
                  case IV:
                  case dV:
                  case LV:
                  case jV:
                  case gV:
                  case RV:
                  case MV: {
                    let VV = String.fromCharCode(AV);
                    UV = [VV, VV, ZV];
                    break
                  }
                  case XV:
                    if (DV = WV.length ? WV.pop()[1] : "", CV = EV.charCodeAt(ZV + 1), "url" === DV && CV !== VV && CV !== GV && CV !== lV && CV !== iV && CV !== KV && CV !== fV && CV !== yV) {
                      TV = ZV;
                      do {
                        if (BV = !1, TV = EV.indexOf(")", TV + 1), -1 === TV) {
                          if (uV || JV) {
                            TV = ZV;
                            break
                          }
                          SV("bracket")
                        }
                        for (mV = TV; EV.charCodeAt(mV - 1) === FV;) mV -= 1, BV = !BV
                      } while (BV);
                      UV = ["brackets", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV
                    } else TV = EV.indexOf(")", ZV + 1), pV = EV.slice(ZV, TV + 1), -1 === TV || OV.test(pV) ? UV = ["(", "(", ZV] : (UV = ["brackets", pV, ZV, TV], ZV = TV);
                    break;
                  case VV:
                  case GV:
                    cV = AV === VV ? "'" : '"', TV = ZV;
                    do {
                      if (BV = !1, TV = EV.indexOf(cV, TV + 1), -1 === TV) {
                        if (uV || JV) {
                          TV = ZV + 1;
                          break
                        }
                        SV("string")
                      }
                      for (mV = TV; EV.charCodeAt(mV - 1) === FV;) mV -= 1, BV = !BV
                    } while (BV);
                    UV = ["string", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV;
                    break;
                  case YV:
                    wV.lastIndex = ZV + 1, wV.test(EV), TV = 0 === wV.lastIndex ? EV.length - 1 : wV.lastIndex - 2, UV = ["at-word", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV;
                    break;
                  case FV:
                    for (TV = ZV, aV = !0; EV.charCodeAt(TV + 1) === FV;) TV += 1, aV = !aV;
                    if (AV = EV.charCodeAt(TV + 1), aV && AV !== kV && AV !== lV && AV !== iV && AV !== KV && AV !== yV && AV !== fV && (TV += 1, tV.test(EV.charAt(TV)))) {
                      for (; tV.test(EV.charAt(TV + 1));) TV += 1;
                      EV.charCodeAt(TV + 1) === lV && (TV += 1)
                    }
                    UV = ["word", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV;
                    break;
                  default:
                    AV === kV && EV.charCodeAt(ZV + 1) === eV ? (TV = EV.indexOf("*/", ZV + 2) + 1, 0 === TV && (uV || JV ? TV = EV.length : SV("comment")), UV = ["comment", EV.slice(ZV, TV + 1), ZV, TV], ZV = TV) : (oV.lastIndex = ZV + 1, oV.test(EV), TV = 0 === oV.lastIndex ? EV.length - 1 : oV.lastIndex - 2, UV = ["word", EV.slice(ZV, TV + 1), ZV, TV], WV.push(UV), ZV = TV)
                }
                return ZV++, UV
              },
              position: function() {
                return ZV
              }
            }
          }, bk
        }(),
        FV = Ci(),
        kV = Zi(),
        iV = Wi(),
        lV = Si();
      const fV = {
        empty: !0,
        space: !0
      };
      return Ki = class {
        constructor(VV) {
          this.input = VV, this.root = new iV, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: VV,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(VV) {
          let GV, FV, iV, lV = new kV;
          lV.name = VV[1].slice(1), "" === lV.name && this.unnamedAtrule(lV, VV), this.init(lV, VV[2]);
          let fV = !1,
            KV = !1,
            yV = [],
            IV = [];
          for (; !this.tokenizer.endOfFile();) {
            if (GV = (VV = this.tokenizer.nextToken())[0], "(" === GV || "[" === GV ? IV.push("(" === GV ? ")" : "]") : "{" === GV && IV.length > 0 ? IV.push("}") : GV === IV[IV.length - 1] && IV.pop(), 0 === IV.length) {
              if (";" === GV) {
                lV.source.end = this.Yq(VV[2]), lV.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === GV) {
                KV = !0;
                break
              }
              if ("}" === GV) {
                if (yV.length > 0) {
                  for (iV = yV.length - 1, FV = yV[iV]; FV && "space" === FV[0];) FV = yV[--iV];
                  FV && (lV.source.end = this.Yq(FV[3] || FV[2]), lV.source.end.offset++)
                }
                this.end(VV);
                break
              }
              yV.push(VV)
            } else yV.push(VV);
            if (this.tokenizer.endOfFile()) {
              fV = !0;
              break
            }
          }
          lV.raws.between = this.spacesAndCommentsFromEnd(yV), yV.length ? (lV.raws.afterName = this.spacesAndCommentsFromStart(yV), this.raw(lV, "params", yV), fV && (VV = yV[yV.length - 1], lV.source.end = this.Yq(VV[3] || VV[2]), lV.source.end.offset++, this.spaces = lV.raws.between, lV.raws.between = "")) : (lV.raws.afterName = "", lV.params = ""), KV && (lV.nodes = [], this.current = lV)
        }
        checkMissedSemicolon(VV) {
          let GV = this.colon(VV);
          if (!1 === GV) return;
          let FV, kV = 0;
          for (let iV = GV - 1; iV >= 0 && (FV = VV[iV], "space" === FV[0] || (kV += 1, 2 !== kV)); iV--);
          throw this.input.error("Missed semicolon", "word" === FV[0] ? FV[3] + 1 : FV[2])
        }
        colon(VV) {
          let GV, FV, kV, iV = 0;
          for (let [lV, fV] of VV.entries()) {
            if (GV = fV, FV = GV[0], "(" === FV && (iV += 1), ")" === FV && (iV -= 1), 0 === iV && ":" === FV) {
              if (kV) {
                if ("word" === kV[0] && "progid" === kV[1]) continue;
                return lV
              }
              this.doubleColon(GV)
            }
            kV = GV
          }
          return !1
        }
        comment(VV) {
          let GV = new FV;
          this.init(GV, VV[2]), GV.source.end = this.Yq(VV[3] || VV[2]), GV.source.end.offset++;
          let kV = VV[1].slice(2, -2);
          if (/^\s*$/.test(kV)) GV.text = "", GV.raws.left = kV, GV.raws.right = "";
          else {
            let VV = kV.match(/^(\s*)([^]*\S)(\s*)$/);
            GV.text = VV[2], GV.raws.left = VV[1], GV.raws.right = VV[3]
          }
        }
        createTokenizer() {
          this.tokenizer = GV(this.input)
        }
        decl(GV, FV) {
          let kV = new VV;
          this.init(kV, GV[0][2]);
          let iV, lV = GV[GV.length - 1];
          for (";" === lV[0] && (this.semicolon = !0, GV.pop()), kV.source.end = this.Yq(lV[3] || lV[2] || function(VV) {
              for (let GV = VV.length - 1; GV >= 0; GV--) {
                let FV = VV[GV],
                  kV = FV[3] || FV[2];
                if (kV) return kV
              }
            }(GV)), kV.source.end.offset++;
            "word" !== GV[0][0];) 1 === GV.length && this.unknownWord(GV), kV.raws.before += GV.shift()[1];
          for (kV.source.start = this.Yq(GV[0][2]), kV.prop = ""; GV.length;) {
            let VV = GV[0][0];
            if (":" === VV || "space" === VV || "comment" === VV) break;
            kV.prop += GV.shift()[1]
          }
          for (kV.raws.between = ""; GV.length;) {
            if (iV = GV.shift(), ":" === iV[0]) {
              kV.raws.between += iV[1];
              break
            }
            "word" === iV[0] && /\w/.test(iV[1]) && this.unknownWord([iV]), kV.raws.between += iV[1]
          }
          "_" !== kV.prop[0] && "*" !== kV.prop[0] || (kV.raws.before += kV.prop[0], kV.prop = kV.prop.slice(1));
          let fV, KV = [];
          for (; GV.length && (fV = GV[0][0], "space" === fV || "comment" === fV);) KV.push(GV.shift());
          this.precheckMissedSemicolon(GV);
          for (let VV = GV.length - 1; VV >= 0; VV--) {
            if (iV = GV[VV], "!important" === iV[1].toLowerCase()) {
              kV.important = !0;
              let FV = this.stringFrom(GV, VV);
              FV = this.spacesFromEnd(GV) + FV, " !important" !== FV && (kV.raws.important = FV);
              break
            }
            if ("important" === iV[1].toLowerCase()) {
              let FV = GV.slice(0),
                iV = "";
              for (let GV = VV; GV > 0; GV--) {
                let VV = FV[GV][0];
                if (0 === iV.trim().indexOf("!") && "space" !== VV) break;
                iV = FV.pop()[1] + iV
              }
              0 === iV.trim().indexOf("!") && (kV.important = !0, kV.raws.important = iV, GV = FV)
            }
            if ("space" !== iV[0] && "comment" !== iV[0]) break
          }
          GV.some((VV => "space" !== VV[0] && "comment" !== VV[0])) && (kV.raws.between += KV.map((VV => VV[1])).join(""), KV = []), this.raw(kV, "value", KV.concat(GV), FV), kV.value.includes(":") && !FV && this.checkMissedSemicolon(GV)
        }
        doubleColon(VV) {
          throw this.input.error("Double colon", {
            offset: VV[2]
          }, {
            offset: VV[2] + VV[1].length
          })
        }
        emptyRule(VV) {
          let GV = new lV;
          this.init(GV, VV[2]), GV.selector = "", GV.raws.between = "", this.current = GV
        }
        end(VV) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Yq(VV[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(VV)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Yq(this.tokenizer.position())
        }
        freeSemicolon(VV) {
          if (this.spaces += VV[1], this.current.nodes) {
            let VV = this.current.nodes[this.current.nodes.length - 1];
            VV && "rule" === VV.type && !VV.raws.ownSemicolon && (VV.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Yq(VV) {
          let GV = this.input.fromOffset(VV);
          return {
            column: GV.col,
            line: GV.line,
            offset: VV
          }
        }
        init(VV, GV) {
          this.current.push(VV), VV.source = {
            input: this.input,
            start: this.Yq(GV)
          }, VV.raws.before = this.spaces, this.spaces = "", "comment" !== VV.type && (this.semicolon = !1)
        }
        other(VV) {
          let GV = !1,
            FV = null,
            kV = !1,
            iV = null,
            lV = [],
            fV = VV[1].startsWith("--"),
            KV = [],
            yV = VV;
          for (; yV;) {
            if (FV = yV[0], KV.push(yV), "(" === FV || "[" === FV) iV || (iV = yV), lV.push("(" === FV ? ")" : "]");
            else if (fV && kV && "{" === FV) iV || (iV = yV), lV.push("}");
            else if (0 === lV.length) {
              if (";" === FV) {
                if (kV) return void this.decl(KV, fV);
                break
              }
              if ("{" === FV) return void this.rule(KV);
              if ("}" === FV) {
                this.tokenizer.back(KV.pop()), GV = !0;
                break
              }
              ":" === FV && (kV = !0)
            } else FV === lV[lV.length - 1] && (lV.pop(), 0 === lV.length && (iV = null));
            yV = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (GV = !0), lV.length > 0 && this.unclosedBracket(iV), GV && kV) {
            if (!fV)
              for (; KV.length && (yV = KV[KV.length - 1][0], "space" === yV || "comment" === yV);) this.tokenizer.back(KV.pop());
            this.decl(KV, fV)
          } else this.unknownWord(KV)
        }
        parse() {
          let VV;
          for (; !this.tokenizer.endOfFile();) switch (VV = this.tokenizer.nextToken(), VV[0]) {
            case "space":
              this.spaces += VV[1];
              break;
            case ";":
              this.freeSemicolon(VV);
              break;
            case "}":
              this.end(VV);
              break;
            case "comment":
              this.comment(VV);
              break;
            case "at-word":
              this.atrule(VV);
              break;
            case "{":
              this.emptyRule(VV);
              break;
            default:
              this.other(VV)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(VV, GV, FV, kV) {
          let iV, lV, KV, yV, IV = FV.length,
            dV = "",
            XV = !0;
          for (let MV = 0; MV < IV; MV += 1) iV = FV[MV], lV = iV[0], "space" !== lV || MV !== IV - 1 || kV ? "comment" === lV ? (yV = FV[MV - 1] ? FV[MV - 1][0] : "empty", KV = FV[MV + 1] ? FV[MV + 1][0] : "empty", fV[yV] || fV[KV] || "," === dV.slice(-1) ? XV = !1 : dV += iV[1]) : dV += iV[1] : XV = !1;
          if (!XV) {
            let kV = FV.reduce(((VV, GV) => VV + GV[1]), "");
            VV.raws[GV] = {
              raw: kV,
              value: dV
            }
          }
          VV[GV] = dV
        }
        rule(VV) {
          VV.pop();
          let GV = new lV;
          this.init(GV, VV[0][2]), GV.raws.between = this.spacesAndCommentsFromEnd(VV), this.raw(GV, "selector", VV), this.current = GV
        }
        spacesAndCommentsFromEnd(VV) {
          let GV, FV = "";
          for (; VV.length && (GV = VV[VV.length - 1][0], "space" === GV || "comment" === GV);) FV = VV.pop()[1] + FV;
          return FV
        }
        spacesAndCommentsFromStart(VV) {
          let GV, FV = "";
          for (; VV.length && (GV = VV[0][0], "space" === GV || "comment" === GV);) FV += VV.shift()[1];
          return FV
        }
        spacesFromEnd(VV) {
          let GV, FV = "";
          for (; VV.length && (GV = VV[VV.length - 1][0], "space" === GV);) FV = VV.pop()[1] + FV;
          return FV
        }
        stringFrom(VV, GV) {
          let FV = "";
          for (let kV = GV; kV < VV.length; kV++) FV += VV[kV][1];
          return VV.splice(GV, VV.length - GV), FV
        }
        unclosedBlock() {
          let VV = this.current.source.start;
          throw this.input.error("Unclosed block", VV.line, VV.column)
        }
        unclosedBracket(VV) {
          throw this.input.error("Unclosed bracket", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unexpectedClose(VV) {
          throw this.input.error("Unexpected }", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unknownWord(VV) {
          throw this.input.error("Unknown word", {
            offset: VV[0][2]
          }, {
            offset: VV[0][2] + VV[0][1].length
          })
        }
        unnamedAtrule(VV, GV) {
          throw this.input.error("At-rule without name", {
            offset: GV[2]
          }, {
            offset: GV[2] + GV[1].length
          })
        }
      }
    }

    function Hi() {
      if (di) return Ii;
      di = 1;
      let VV = Ui(),
        GV = Pi(),
        FV = mi();

      function kV(VV, kV) {
        let iV = new FV(VV, kV),
          lV = new GV(iV);
        try {
          lV.parse()
        } catch (fV) {
          throw fV
        }
        return lV.root
      }
      return Ii = kV, kV.default = kV, VV.registerParse(kV), Ii
    }

    function ni() {
      if (Mi) return Xi;
      Mi = 1;
      let {
        isClean: VV,
        my: GV
      } = ti(), FV = Di(), kV = Ai(), iV = Ui(), lV = Ji(), fV = (Ei(), ri()), KV = Hi(), yV = Wi();
      const IV = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        dV = {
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
        XV = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function MV(VV) {
        return "object" === typeof VV && "function" === typeof VV.then
      }

      function LV(VV) {
        let GV = !1,
          FV = IV[VV.type];
        return "decl" === VV.type ? GV = VV.prop.toLowerCase() : "atrule" === VV.type && (GV = VV.name.toLowerCase()), GV && VV.append ? [FV, FV + "-" + GV, 0, FV + "Exit", FV + "Exit-" + GV] : GV ? [FV, FV + "-" + GV, FV + "Exit", FV + "Exit-" + GV] : VV.append ? [FV, 0, FV + "Exit"] : [FV, FV + "Exit"]
      }

      function jV(VV) {
        let GV;
        return GV = "document" === VV.type ? ["Document", 0, "DocumentExit"] : "root" === VV.type ? ["Root", 0, "RootExit"] : LV(VV), {
          eventIndex: 0,
          events: GV,
          iterator: 0,
          node: VV,
          visitorIndex: 0,
          visitors: []
        }
      }

      function RV(GV) {
        return GV[VV] = !1, GV.nodes && GV.nodes.forEach((VV => RV(VV))), GV
      }
      let eV = {};
      class gV {
        constructor(VV, FV, kV) {
          let lV;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof FV || null === FV || "root" !== FV.type && "document" !== FV.type)
            if (FV instanceof gV || FV instanceof fV) lV = RV(FV.root), FV.map && ("undefined" === typeof kV.map && (kV.map = {}), kV.map.inline || (kV.map.inline = !1), kV.map.prev = FV.map);
            else {
              let VV = KV;
              kV.syntax && (VV = kV.syntax.parse), kV.parser && (VV = kV.parser), VV.parse && (VV = VV.parse);
              try {
                lV = VV(FV, kV)
              } catch (yV) {
                this.processed = !0, this.error = yV
              }
              lV && !lV[GV] && iV.rebuild(lV)
            }
          else lV = RV(FV);
          this.result = new fV(VV, lV, kV), this.helpers = {
            ...eV,
            postcss: eV,
            result: this.result
          }, this.plugins = this.processor.plugins.map((VV => "object" === typeof VV && VV.prepare ? {
            ...VV,
            ...VV.prepare(this.result)
          } : VV))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (VV) {
          return this.async().catch(VV)
        } finally(VV) {
          return this.async().then(VV, VV)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(VV, GV) {
          let FV = this.result.lastPlugin;
          try {
            GV && GV.addToError(VV), this.error = VV, "CssSyntaxError" !== VV.name || VV.plugin ? FV.postcssVersion : (VV.plugin = FV.postcssPlugin, VV.setMessage())
          } catch (kV) {
            console && console.error && console.error(kV)
          }
          return VV
        }
        prepareVisitors() {
          this.listeners = {};
          let VV = (VV, GV, FV) => {
            this.listeners[GV] || (this.listeners[GV] = []), this.listeners[GV].push([VV, FV])
          };
          for (let GV of this.plugins)
            if ("object" === typeof GV)
              for (let FV in GV) {
                if (!dV[FV] && /^[A-Z]/.test(FV)) throw new Error(`Unknown event ${FV} in ${GV.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!XV[FV])
                  if ("object" === typeof GV[FV])
                    for (let kV in GV[FV]) VV(GV, "*" === kV ? FV : FV + "-" + kV.toLowerCase(), GV[FV][kV]);
                  else "function" === typeof GV[FV] && VV(GV, FV, GV[FV])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let VV = 0; VV < this.plugins.length; VV++) {
            let FV = this.plugins[VV],
              kV = this.runOnRoot(FV);
            if (MV(kV)) try {
              await kV
            } catch (GV) {
              throw this.handleError(GV)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let GV = this.result.root;
            for (; !GV[VV];) {
              GV[VV] = !0;
              let kV = [jV(GV)];
              for (; kV.length > 0;) {
                let VV = this.visitTick(kV);
                if (MV(VV)) try {
                  await VV
                } catch (FV) {
                  let VV = kV[kV.length - 1].node;
                  throw this.handleError(FV, VV)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [VV, kV] of this.listeners.OnceExit) {
                this.result.lastPlugin = VV;
                try {
                  if ("document" === GV.type) {
                    let VV = GV.nodes.map((VV => kV(VV, this.helpers)));
                    await Promise.all(VV)
                  } else await kV(GV, this.helpers)
                } catch (FV) {
                  throw this.handleError(FV)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(VV) {
          this.result.lastPlugin = VV;
          try {
            if ("object" === typeof VV && VV.Once) {
              if ("document" === this.result.root.type) {
                let GV = this.result.root.nodes.map((GV => VV.Once(GV, this.helpers)));
                return MV(GV[0]) ? Promise.all(GV) : GV
              }
              return VV.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof VV) return VV(this.result.root, this.result)
          } catch (GV) {
            throw this.handleError(GV)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let VV = this.result.opts,
            GV = kV;
          VV.syntax && (GV = VV.syntax.stringify), VV.stringifier && (GV = VV.stringifier), GV.stringify && (GV = GV.stringify);
          let iV = new FV(GV, this.result.root, this.result.opts).generate();
          return this.result.css = iV[0], this.result.map = iV[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let VV of this.plugins) {
            if (MV(this.runOnRoot(VV))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let GV = this.result.root;
            for (; !GV[VV];) GV[VV] = !0, this.walkSync(GV);
            if (this.listeners.OnceExit)
              if ("document" === GV.type)
                for (let VV of GV.nodes) this.visitSync(this.listeners.OnceExit, VV);
              else this.visitSync(this.listeners.OnceExit, GV)
          }
          return this.result
        }
        then(VV, GV) {
          return this.async().then(VV, GV)
        }
        toString() {
          return this.css
        }
        visitSync(VV, GV) {
          for (let [kV, iV] of VV) {
            let VV;
            this.result.lastPlugin = kV;
            try {
              VV = iV(GV, this.helpers)
            } catch (FV) {
              throw this.handleError(FV, GV.proxyOf)
            }
            if ("root" !== GV.type && "document" !== GV.type && !GV.parent) return !0;
            if (MV(VV)) throw this.getAsyncError()
          }
        }
        visitTick(GV) {
          let FV = GV[GV.length - 1],
            {
              node: kV,
              visitors: iV
            } = FV;
          if ("root" !== kV.type && "document" !== kV.type && !kV.parent) return void GV.pop();
          if (iV.length > 0 && FV.visitorIndex < iV.length) {
            let [VV, GV] = iV[FV.visitorIndex];
            FV.visitorIndex += 1, FV.visitorIndex === iV.length && (FV.visitors = [], FV.visitorIndex = 0), this.result.lastPlugin = VV;
            try {
              return GV(kV.toProxy(), this.helpers)
            } catch (fV) {
              throw this.handleError(fV, kV)
            }
          }
          if (0 !== FV.iterator) {
            let iV, lV = FV.iterator;
            for (; iV = kV.nodes[kV.indexes[lV]];)
              if (kV.indexes[lV] += 1, !iV[VV]) return iV[VV] = !0, void GV.push(jV(iV));
            FV.iterator = 0, delete kV.indexes[lV]
          }
          let lV = FV.events;
          for (; FV.eventIndex < lV.length;) {
            let GV = lV[FV.eventIndex];
            if (FV.eventIndex += 1, 0 === GV) return void(kV.nodes && kV.nodes.length && (kV[VV] = !0, FV.iterator = kV.getIterator()));
            if (this.listeners[GV]) return void(FV.visitors = this.listeners[GV])
          }
          GV.pop()
        }
        walkSync(GV) {
          GV[VV] = !0;
          let FV = LV(GV);
          for (let kV of FV)
            if (0 === kV) GV.nodes && GV.each((GV => {
              GV[VV] || this.walkSync(GV)
            }));
            else {
              let VV = this.listeners[kV];
              if (VV && this.visitSync(VV, GV.toProxy())) return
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
      return gV.registerPostcss = VV => {
        eV = VV
      }, Xi = gV, gV.default = gV, yV.registerLazyResult(gV), lV.registerLazyResult(gV), Xi
    }

    function xi() {
      if (ei) return Ri;
      ei = 1;
      let VV = function() {
          if (ji) return Li;
          ji = 1;
          let VV = Di(),
            GV = Ai(),
            FV = (Ei(), Hi());
          const kV = ri();
          class iV {
            constructor(FV, iV, lV) {
              let fV;
              iV = iV.toString(), this.stringified = !1, this._processor = FV, this._css = iV, this._opts = lV, this._map = void 0;
              let KV = GV;
              this.result = new kV(this._processor, fV, this._opts), this.result.css = iV;
              let yV = this;
              Object.defineProperty(this.result, "root", {
                get: () => yV.root
              });
              let IV = new VV(KV, fV, this._opts, iV);
              if (IV.isMap()) {
                let [VV, GV] = IV.generate();
                VV && (this.result.css = VV), GV && (this.result.map = GV)
              } else IV.clearAnnotation(), this.result.css = IV.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (VV) {
              return this.async().catch(VV)
            } finally(VV) {
              return this.async().then(VV, VV)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(VV, GV) {
              return this.async().then(VV, GV)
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
              let VV, GV = FV;
              try {
                VV = GV(this._css, this._opts)
              } catch (kV) {
                this.error = kV
              }
              if (this.error) throw this.error;
              return this._root = VV, VV
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Li = iV, iV.default = iV, Li
        }(),
        GV = ni(),
        FV = Ji(),
        kV = Wi();
      class iV {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(VV)
        }
        normalize(VV) {
          let GV = [];
          for (let FV of VV)
            if (!0 === FV.postcss ? FV = FV() : FV.postcss && (FV = FV.postcss), "object" === typeof FV && Array.isArray(FV.plugins)) GV = GV.concat(FV.plugins);
            else if ("object" === typeof FV && FV.postcssPlugin) GV.push(FV);
          else if ("function" === typeof FV) GV.push(FV);
          else {
            if ("object" !== typeof FV || !FV.parse && !FV.stringify) throw new Error(FV + " is not a PostCSS plugin")
          }
          return GV
        }
        process(FV) {
          let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kV.parser || kV.stringifier || kV.syntax ? new GV(this, FV, kV) : new VV(this, FV, kV)
        }
        use(VV) {
          return this.plugins = this.plugins.concat(this.normalize([VV])), this
        }
      }
      return Ri = iV, iV.default = iV, kV.registerProcessor(iV), FV.registerProcessor(iV), Ri
    }
    const si = dk(function() {
      if (oi) return wi;
      oi = 1;
      let VV = Yk(),
        GV = ci(),
        FV = ni(),
        kV = Ui(),
        iV = xi(),
        lV = Ai(),
        fV = function() {
          if (Yi) return gi;
          Yi = 1;
          let VV = ci(),
            GV = Bi(),
            FV = Ci(),
            kV = Zi(),
            iV = mi(),
            lV = Wi(),
            fV = Si();

          function KV(yV, IV) {
            if (Array.isArray(yV)) return yV.map((VV => KV(VV)));
            let {
              inputs: dV,
              ...XV
            } = yV;
            if (dV) {
              IV = [];
              for (let VV of dV) {
                let FV = {
                  ...VV,
                  __proto__: iV.prototype
                };
                FV.map && (FV.map = {
                  ...FV.map,
                  __proto__: GV.prototype
                }), IV.push(FV)
              }
            }
            if (XV.nodes && (XV.nodes = yV.nodes.map((VV => KV(VV, IV)))), XV.source) {
              let {
                inputId: VV,
                ...GV
              } = XV.source;
              XV.source = GV, null != VV && (XV.source.input = IV[VV])
            }
            if ("root" === XV.type) return new lV(XV);
            if ("decl" === XV.type) return new VV(XV);
            if ("rule" === XV.type) return new fV(XV);
            if ("comment" === XV.type) return new FV(XV);
            if ("atrule" === XV.type) return new kV(XV);
            throw new Error("Unknown node type: " + yV.type)
          }
          return gi = KV, KV.default = KV, gi
        }(),
        KV = Ji(),
        yV = ui(),
        IV = Ci(),
        dV = Zi(),
        XV = ri(),
        MV = mi(),
        LV = Hi(),
        jV = vi(),
        RV = Si(),
        eV = Wi(),
        gV = Ti();

      function YV() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return 1 === GV.length && Array.isArray(GV[0]) && (GV = GV[0]), new iV(GV)
      }
      return YV.plugin = function(VV, GV) {
        let FV, kV = !1;

        function lV() {
          console && console.warn && !kV && (kV = !0, console.warn(VV + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(VV + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let FV = GV(...arguments);
          return FV.postcssPlugin = VV, FV.postcssVersion = (new iV).version, FV
        }
        return Object.defineProperty(lV, "postcss", {
          get: () => (FV || (FV = lV()), FV)
        }), lV.process = function(VV, GV, FV) {
          return YV([lV(FV)]).process(VV, GV)
        }, lV
      }, YV.stringify = lV, YV.parse = LV, YV.fromJSON = fV, YV.list = jV, YV.comment = VV => new IV(VV), YV.atRule = VV => new dV(VV), YV.decl = VV => new GV(VV), YV.rule = VV => new RV(VV), YV.root = VV => new eV(VV), YV.document = VV => new KV(VV), YV.CssSyntaxError = VV, YV.Declaration = GV, YV.aFV = kV, YV.Processor = iV, YV.Document = KV, YV.Comment = IV, YV.Warning = yV, YV.AtRule = dV, YV.Result = XV, YV.Input = MV, YV.Rule = RV, YV.Root = eV, YV.Node = gV, FV.registerPostcss(YV), wi = YV, YV.default = YV, wi
    }());
    si.stringify, si.fromJSON, si.plugin, si.parse, si.list, si.document, si.comment, si.atRule, si.rule, si.decl, si.root, si.CssSyntaxError, si.Declaration, si.aFV, si.Processor, si.Document, si.Comment, si.Warning, si.AtRule, si.Result, si.Input, si.Rule, si.Root, si.Node;
    var Ni = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(Ni || {});

    function zi(VV) {
      const GV = [];
      for (const FV in VV) {
        const kV = VV[FV];
        if ("string" !== typeof kV) continue;
        const iV = Fl(FV);
        GV.push(`${iV}: ${kV};`)
      }
      return GV.join(" ")
    }
    const bi = /-([a-z])/g,
      Qi = /^--[a-zA-Z0-9-]+$/,
      Vl = VV => Qi.test(VV) ? VV : VV.replace(bi, ((VV, GV) => GV ? GV.toUpperCase() : "")),
      Gl = /\B([A-Z])/g,
      Fl = VV => VV.replace(Gl, "-$1").toLowerCase();
    class kl {
      constructor() {
        fk(this, "parentElement", null), fk(this, "parentNode", null), fk(this, "ownerDocument"), fk(this, "firstChild", null), fk(this, "lastChild", null), fk(this, "previousSibling", null), fk(this, "nextSibling", null), fk(this, "ELEMENT_NODE", 1), fk(this, "TEXT_NODE", 3), fk(this, "nodeType"), fk(this, "nodeName"), fk(this, "RRNodeType")
      }
      get childNodes() {
        const VV = [];
        let GV = this.firstChild;
        for (; GV;) VV.push(GV), GV = GV.nextSibling;
        return VV
      }
      contains(VV) {
        if (!(VV instanceof kl)) return !1;
        if (VV.ownerDocument !== this.ownerDocument) return !1;
        if (VV === this) return !0;
        for (; VV.parentNode;) {
          if (VV.parentNode === this) return !0;
          VV = VV.parentNode
        }
        return !1
      }
      appendChild(VV) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(VV, GV) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(VV) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class il extends kl {
      constructor() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        super(GV), fk(this, "nodeType", 9), fk(this, "nodeName", "#document"), fk(this, "compatMode", "CSS1Compat"), fk(this, "RRNodeType", Ni.Document), fk(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((VV => VV.RRNodeType === Ni.Element && "HTML" === VV.tagName)) || null
      }
      get body() {
        var VV;
        return (null == (VV = this.documentElement) ? void 0 : VV.childNodes.find((VV => VV.RRNodeType === Ni.Element && "BODY" === VV.tagName))) || null
      }
      get head() {
        var VV;
        return (null == (VV = this.documentElement) ? void 0 : VV.childNodes.find((VV => VV.RRNodeType === Ni.Element && "HEAD" === VV.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(VV) {
        const GV = VV.RRNodeType;
        if ((GV === Ni.Element || GV === Ni.DocumentType) && this.childNodes.some((VV => VV.RRNodeType === GV))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${GV===Ni.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const FV = Ll(this, VV);
        return FV.parentElement = null, FV
      }
      insertBefore(VV, GV) {
        const FV = VV.RRNodeType;
        if ((FV === Ni.Element || FV === Ni.DocumentType) && this.childNodes.some((VV => VV.RRNodeType === FV))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${FV===Ni.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const kV = jl(this, VV, GV);
        return kV.parentElement = null, kV
      }
      removeChild(VV) {
        return Rl(this, VV)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(VV) {
        let GV;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === VV ? GV = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === VV && (GV = "-//W3C//DTD HTML 4.0 Transitional//EN"), GV) {
          const VV = this.createDocumentType("html", GV, "");
          this.open(), this.appendChild(VV)
        }
      }
      createDocument(VV, GV, FV) {
        return new il
      }
      createDocumentType(VV, GV, FV) {
        const kV = new ll(VV, GV, FV);
        return kV.ownerDocument = this, kV
      }
      createElement(VV) {
        const GV = new fl(VV);
        return GV.ownerDocument = this, GV
      }
      createElementNS(VV, GV) {
        return this.createElement(GV)
      }
      createTextNode(VV) {
        const GV = new Il(VV);
        return GV.ownerDocument = this, GV
      }
      createComment(VV) {
        const GV = new dl(VV);
        return GV.ownerDocument = this, GV
      }
      createCDATASection(VV) {
        const GV = new Xl(VV);
        return GV.ownerDocument = this, GV
      }
      toString() {
        return "RRDocument"
      }
    }
    class ll extends kl {
      constructor(VV, GV, FV) {
        super(), fk(this, "nodeType", 10), fk(this, "RRNodeType", Ni.DocumentType), fk(this, "name"), fk(this, "publicId"), fk(this, "systemId"), fk(this, "textContent", null), this.name = VV, this.publicId = GV, this.systemId = FV, this.nodeName = VV
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class fl extends kl {
      constructor(VV) {
        super(), fk(this, "nodeType", 1), fk(this, "RRNodeType", Ni.Element), fk(this, "tagName"), fk(this, "attributes", {}), fk(this, "shadowRoot", null), fk(this, "scrollLeft"), fk(this, "scrollTop"), this.tagName = VV.toUpperCase(), this.nodeName = VV.toUpperCase()
      }
      get textContent() {
        let VV = "";
        return this.childNodes.forEach((GV => VV += GV.textContent)), VV
      }
      set textContent(VV) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(VV))
      }
      get classList() {
        return new Ml(this.attributes.class, (VV => {
          this.attributes.class = VV
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const VV = this.attributes.style ? function(VV) {
            const GV = {},
              FV = /:(.+)/;
            return VV.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(VV) {
              if (VV) {
                const kV = VV.split(FV);
                kV.length > 1 && (GV[Vl(kV[0].trim())] = kV[1].trim())
              }
            })), GV
          }(this.attributes.style) : {},
          GV = /\B([A-Z])/g;
        return VV.setProperty = (FV, kV, iV) => {
          if (GV.test(FV)) return;
          const lV = Vl(FV);
          kV ? VV[lV] = kV : delete VV[lV], "important" === iV && (VV[lV] += " !important"), this.attributes.style = zi(VV)
        }, VV.removeProperty = FV => {
          if (GV.test(FV)) return "";
          const kV = Vl(FV),
            iV = VV[kV] || "";
          return delete VV[kV], this.attributes.style = zi(VV), iV
        }, VV
      }
      getAttribute(VV) {
        return void 0 === this.attributes[VV] ? null : this.attributes[VV]
      }
      setAttribute(VV, GV) {
        this.attributes[VV] = GV
      }
      setAttributeNS(VV, GV, FV) {
        this.setAttribute(GV, FV)
      }
      removeAttribute(VV) {
        delete this.attributes[VV]
      }
      appendChild(VV) {
        return Ll(this, VV)
      }
      insertBefore(VV, GV) {
        return jl(this, VV, GV)
      }
      removeChild(VV) {
        return Rl(this, VV)
      }
      attachShadow(VV) {
        const GV = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = GV, GV
      }
      dispatchEvent(VV) {
        return !0
      }
      toString() {
        let VV = "";
        for (const GV in this.attributes) VV += `${GV}="${this.attributes[GV]}" `;
        return `${this.tagName} ${VV}`
      }
    }
    class Kl extends fl {
      constructor() {
        super(...arguments), fk(this, "currentTime"), fk(this, "volume"), fk(this, "paused"), fk(this, "muted"), fk(this, "playbackRate"), fk(this, "loop")
      }
      attachShadow(VV) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class yl extends fl {
      constructor() {
        super(...arguments), fk(this, "tagName", "DIALOG"), fk(this, "nodeName", "DIALOG")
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
    class Il extends kl {
      constructor(VV) {
        super(), fk(this, "nodeType", 3), fk(this, "nodeName", "#text"), fk(this, "RRNodeType", Ni.Text), fk(this, "data"), this.data = VV
      }
      get textContent() {
        return this.data
      }
      set textContent(VV) {
        this.data = VV
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class dl extends kl {
      constructor(VV) {
        super(), fk(this, "nodeType", 8), fk(this, "nodeName", "#comment"), fk(this, "RRNodeType", Ni.Comment), fk(this, "data"), this.data = VV
      }
      get textContent() {
        return this.data
      }
      set textContent(VV) {
        this.data = VV
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Xl extends kl {
      constructor(VV) {
        super(), fk(this, "nodeName", "#cdata-section"), fk(this, "nodeType", 4), fk(this, "RRNodeType", Ni.CDATA), fk(this, "data"), this.data = VV
      }
      get textContent() {
        return this.data
      }
      set textContent(VV) {
        this.data = VV
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Ml {
      constructor(VV, GV) {
        var FV = this;
        if (fk(this, "onChange"), fk(this, "classes", []), fk(this, "add", (function() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            for (const iV of GV) {
              const VV = String(iV);
              FV.classes.indexOf(VV) >= 0 || FV.classes.push(VV)
            }
            FV.onChange && FV.onChange(FV.classes.join(" "))
          })), fk(this, "remove", (function() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            FV.classes = FV.classes.filter((VV => -1 === GV.indexOf(VV))), FV.onChange && FV.onChange(FV.classes.join(" "))
          })), VV) {
          const GV = VV.trim().split(/\s+/);
          this.classes.push(...GV)
        }
        this.onChange = GV
      }
    }

    function Ll(VV, GV) {
      return GV.parentNode && GV.parentNode.removeChild(GV), VV.lastChild ? (VV.lastChild.nextSibling = GV, GV.previousSibling = VV.lastChild) : (VV.firstChild = GV, GV.previousSibling = null), VV.lastChild = GV, GV.nextSibling = null, GV.parentNode = VV, GV.parentElement = VV, GV.ownerDocument = VV.ownerDocument, GV
    }

    function jl(VV, GV, FV) {
      if (!FV) return Ll(VV, GV);
      if (FV.parentNode !== VV) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return GV === FV || (GV.parentNode && GV.parentNode.removeChild(GV), GV.previousSibling = FV.previousSibling, FV.previousSibling = GV, GV.nextSibling = FV, GV.previousSibling ? GV.previousSibling.nextSibling = GV : VV.firstChild = GV, GV.parentElement = VV, GV.parentNode = VV, GV.ownerDocument = VV.ownerDocument), GV
    }

    function Rl(VV, GV) {
      if (GV.parentNode !== VV) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return GV.previousSibling ? GV.previousSibling.nextSibling = GV.nextSibling : VV.firstChild = GV.nextSibling, GV.nextSibling ? GV.nextSibling.previousSibling = GV.previousSibling : VV.lastChild = GV.previousSibling, GV.previousSibling = null, GV.nextSibling = null, GV.parentElement = null, GV.parentNode = null, GV
    }
    var el = (VV => (VV[VV.PLACEHOLDER = 0] = "PLACEHOLDER", VV[VV.ELEMENT_NODE = 1] = "ELEMENT_NODE", VV[VV.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", VV[VV.TEXT_NODE = 3] = "TEXT_NODE", VV[VV.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", VV[VV.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", VV[VV.ENTITY_NODE = 6] = "ENTITY_NODE", VV[VV.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", VV[VV.COMMENT_NODE = 8] = "COMMENT_NODE", VV[VV.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", VV[VV.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", VV[VV.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", VV))(el || {});
    const gl = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Yl = {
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
    let wl = null;

    function ol(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GV.mirror || GV.ownerDocument.mirror;
      VV = function(VV, GV, FV, kV) {
          var iV;
          FV.afterAppend && !wl && (wl = new WeakSet, setTimeout((() => {
            wl = null
          }), 0));
          if (!ql(VV, GV)) {
            const lV = tl(GV, FV.mirror, kV);
            null == (iV = VV.parentNode) || iV.replaceChild(lV, VV), VV = lV
          }
          switch (GV.RRNodeType) {
            case Ni.Document:
              if (!Al(VV, GV, FV.mirror, kV)) {
                const iV = kV.getMeta(GV);
                iV && (FV.mirror.removeNodeFromMap(VV), VV.close(), VV.open(), FV.mirror.add(VV, iV), null == wl || wl.add(VV))
              }
              break;
            case Ni.Element: {
              const iV = VV,
                lV = GV;
              switch (lV.tagName) {
                case "IFRAME": {
                  const iV = VV.contentDocument;
                  if (!iV) break;
                  ol(iV, GV.contentDocument, FV, kV);
                  break
                }
              }
              lV.shadowRoot && (iV.shadowRoot || iV.attachShadow({
                  mode: "open"
                }), Ol(iV.shadowRoot, lV.shadowRoot, FV, kV)),
                function(VV, GV, FV) {
                  const kV = VV.attributes,
                    iV = GV.attributes;
                  for (const fV in iV) {
                    const kV = iV[fV],
                      KV = FV.getMeta(GV);
                    if ((null == KV ? void 0 : KV.isSVG) && gl[fV]) VV.setAttributeNS(gl[fV], fV, kV);
                    else if ("CANVAS" === GV.tagName && "rr_dataURL" === fV) {
                      const GV = document.createElement("img");
                      GV.src = kV, GV.onload = () => {
                        const FV = VV.getContext("2d");
                        FV && FV.drawImage(GV, 0, 0, GV.width, GV.height)
                      }
                    } else {
                      if ("IFRAME" === GV.tagName && "srcdoc" === fV) continue;
                      try {
                        VV.setAttribute(fV, kV)
                      } catch (lV) {
                        console.warn(lV)
                      }
                    }
                  }
                  for (const {
                      name: fV
                    }
                    of Array.from(kV)) fV in iV || VV.removeAttribute(fV);
                  GV.scrollLeft && (VV.scrollLeft = GV.scrollLeft), GV.scrollTop && (VV.scrollTop = GV.scrollTop)
                }(iV, lV, kV);
              break
            }
          }
          return VV
        }(VV, GV, FV, kV), Ol(VV, GV, FV, kV),
        function(VV, GV, FV) {
          var kV;
          switch (GV.RRNodeType) {
            case Ni.Document: {
              const VV = GV.scrollData;
              VV && FV.applyScroll(VV, !0);
              break
            }
            case Ni.Element: {
              const kV = VV,
                lV = GV;
              switch (lV.scrollData && FV.applyScroll(lV.scrollData, !0), lV.inputData && FV.applyInput(lV.inputData), lV.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const GV = VV,
                    FV = lV;
                  void 0 !== FV.paused && (FV.paused ? GV.pause() : GV.play()), void 0 !== FV.muted && (GV.muted = FV.muted), void 0 !== FV.volume && (GV.volume = FV.volume), void 0 !== FV.currentTime && (GV.currentTime = FV.currentTime), void 0 !== FV.playbackRate && (GV.playbackRate = FV.playbackRate), void 0 !== FV.loop && (GV.loop = FV.loop);
                  break
                }
                case "CANVAS": {
                  const iV = GV;
                  if (null !== iV.rr_dataURL) {
                    const VV = document.createElement("img");
                    VV.onload = () => {
                      const GV = kV.getContext("2d");
                      GV && GV.drawImage(VV, 0, 0, VV.width, VV.height)
                    }, VV.src = iV.rr_dataURL
                  }
                  iV.canvasMutations.forEach((GV => FV.applyCanvas(GV.event, GV.mutation, VV)));
                  break
                }
                case "STYLE": {
                  const VV = kV.sheet;
                  VV && GV.rules.forEach((GV => FV.applyStyleSheetMutation(GV, VV)));
                  break
                }
                case "DIALOG": {
                  const VV = kV,
                    GV = lV,
                    FV = VV.open,
                    fV = VV.matches("dialog:modal"),
                    KV = GV.open,
                    yV = GV.isModal,
                    IV = fV !== yV,
                    dV = FV !== KV;
                  if ((IV || FV && dV) && VV.close(), KV && (dV || IV)) try {
                    yV ? VV.showModal() : VV.show()
                  } catch (iV) {
                    console.warn(iV)
                  }
                  break
                }
              }
              break
            }
            case Ni.Text:
            case Ni.Comment:
            case Ni.CDATA:
              VV.textContent !== GV.data && (VV.textContent = GV.data)
          }(null == wl ? void 0 : wl.has(VV)) && (wl.delete(VV), null == (kV = FV.afterAppend) || kV.call(FV, VV, FV.mirror.getId(VV)))
        }(VV, GV, FV)
    }

    function Ol(VV, GV, FV, kV) {
      const iV = Array.from(VV.childNodes),
        lV = GV.childNodes;
      if (0 === iV.length && 0 === lV.length) return;
      let fV, KV, yV = 0,
        IV = iV.length - 1,
        dV = 0,
        XV = lV.length - 1,
        MV = iV[yV],
        LV = iV[IV],
        jV = lV[dV],
        RV = lV[XV];
      for (; yV <= IV && dV <= XV;)
        if (void 0 === MV) MV = iV[++yV];
        else if (void 0 === LV) LV = iV[--IV];
      else if (Al(MV, jV, FV.mirror, kV)) MV = iV[++yV], jV = lV[++dV];
      else if (Al(LV, RV, FV.mirror, kV)) LV = iV[--IV], RV = lV[--XV];
      else if (Al(MV, RV, FV.mirror, kV)) {
        try {
          VV.insertBefore(MV, LV.nextSibling)
        } catch (YV) {
          console.warn(YV)
        }
        MV = iV[++yV], RV = lV[--XV]
      } else if (Al(LV, jV, FV.mirror, kV)) {
        try {
          VV.insertBefore(LV, MV)
        } catch (YV) {
          console.warn(YV)
        }
        LV = iV[--IV], jV = lV[++dV]
      } else {
        if (!fV) {
          fV = {};
          for (let VV = yV; VV <= IV; VV++) {
            const GV = iV[VV];
            GV && FV.mirror.hasNode(GV) && (fV[FV.mirror.getId(GV)] = VV)
          }
        }
        KV = fV[kV.getId(jV)];
        const GV = iV[KV];
        if (void 0 !== KV && GV && Al(GV, jV, FV.mirror, kV)) {
          try {
            VV.insertBefore(GV, MV)
          } catch (YV) {
            console.warn(YV)
          }
          iV[KV] = void 0
        } else {
          const GV = tl(jV, FV.mirror, kV);
          "#document" === VV.nodeName && MV && (GV.nodeType === GV.DOCUMENT_TYPE_NODE && MV.nodeType === MV.DOCUMENT_TYPE_NODE || GV.nodeType === GV.ELEMENT_NODE && MV.nodeType === MV.ELEMENT_NODE) && (VV.removeChild(MV), FV.mirror.removeNodeFromMap(MV), MV = iV[++yV]);
          try {
            VV.insertBefore(GV, MV || null)
          } catch (YV) {
            console.warn(YV)
          }
        }
        jV = lV[++dV]
      }
      if (yV > IV) {
        const GV = lV[XV + 1];
        let iV = null;
        for (GV && (iV = FV.mirror.QJ(kV.getId(GV))); dV <= XV; ++dV) {
          const GV = tl(lV[dV], FV.mirror, kV);
          try {
            VV.insertBefore(GV, iV)
          } catch (YV) {
            console.warn(YV)
          }
        }
      } else if (dV > XV)
        for (; yV <= IV; yV++) {
          const GV = iV[yV];
          if (GV && GV.parentNode === VV) try {
            VV.removeChild(GV), FV.mirror.removeNodeFromMap(GV)
          } catch (YV) {
            console.warn(YV)
          }
        }
      let eV = VV.firstChild,
        gV = GV.firstChild;
      for (; null !== eV && null !== gV;) ol(eV, gV, FV, kV), eV = eV.nextSibling, gV = gV.nextSibling
    }

    function tl(VV, GV, FV) {
      const kV = FV.getId(VV),
        iV = FV.getMeta(VV);
      let lV = null;
      if (kV > -1 && (lV = GV.QJ(kV)), null !== lV && ql(lV, VV)) return lV;
      switch (VV.RRNodeType) {
        case Ni.Document:
          lV = new Document;
          break;
        case Ni.DocumentType:
          lV = document.implementation.createDocumentType(VV.name, VV.publicId, VV.systemId);
          break;
        case Ni.Element: {
          let GV = VV.tagName.toLowerCase();
          GV = Yl[GV] || GV, lV = iV && "isSVG" in iV && (null == iV ? void 0 : iV.isSVG) ? document.createElementNS(gl.svg, GV) : document.createElement(VV.tagName);
          break
        }
        case Ni.Text:
          lV = document.createTextNode(VV.data);
          break;
        case Ni.Comment:
          lV = document.createComment(VV.data);
          break;
        case Ni.CDATA:
          lV = document.createCDATASection(VV.data)
      }
      iV && GV.add(lV, {
        ...iV
      });
      try {
        null == wl || wl.add(lV)
      } catch (fV) {}
      return lV
    }

    function ql(VV, GV) {
      return VV.nodeType === GV.nodeType && (VV.nodeType !== VV.ELEMENT_NODE || VV.tagName.toUpperCase() === GV.tagName)
    }

    function Al(VV, GV, FV, kV) {
      const iV = FV.getId(VV),
        lV = kV.getId(GV);
      return -1 !== iV && iV === lV && ql(VV, GV)
    }
    class Tl extends il {
      constructor(VV) {
        super(), fk(this, "UNSERIALIZED_STARTING_ID", -2), fk(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), fk(this, "mirror", new Zl), fk(this, "scrollData", null), VV && (this.mirror = VV)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(VV, GV, FV) {
        return new Tl
      }
      createDocumentType(VV, GV, FV) {
        const kV = new cl(VV, GV, FV);
        return kV.ownerDocument = this, kV
      }
      createElement(VV) {
        const GV = VV.toUpperCase();
        let FV;
        switch (GV) {
          case "AUDIO":
          case "VIDEO":
            FV = new al(GV);
            break;
          case "IFRAME":
            FV = new Cl(GV, this.mirror);
            break;
          case "CANVAS":
            FV = new ml(GV);
            break;
          case "STYLE":
            FV = new Dl(GV);
            break;
          case "DIALOG":
            FV = new Bl(GV);
            break;
          default:
            FV = new pl(GV)
        }
        return FV.ownerDocument = this, FV
      }
      createComment(VV) {
        const GV = new Jl(VV);
        return GV.ownerDocument = this, GV
      }
      createCDATASection(VV) {
        const GV = new El(VV);
        return GV.ownerDocument = this, GV
      }
      createTextNode(VV) {
        const GV = new Ul(VV);
        return GV.ownerDocument = this, GV
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const cl = ll;
    class pl extends fl {
      constructor() {
        super(...arguments), fk(this, "inputData", null), fk(this, "scrollData", null)
      }
    }
    class al extends Kl {}
    class Bl extends yl {}
    class ml extends pl {
      constructor() {
        super(...arguments), fk(this, "rr_dataURL", null), fk(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Dl extends pl {
      constructor() {
        super(...arguments), fk(this, "rules", [])
      }
    }
    class Cl extends pl {
      constructor(VV, GV) {
        super(VV), fk(this, "contentDocument", new Tl), this.contentDocument.mirror = GV
      }
    }
    const Ul = Il,
      Jl = dl,
      El = Xl;

    function ul(VV, GV, FV, kV) {
      let iV;
      switch (VV.nodeType) {
        case el.DOCUMENT_NODE:
          kV && "IFRAME" === kV.nodeName ? iV = kV.contentDocument : (iV = GV, iV.compatMode = VV.compatMode);
          break;
        case el.DOCUMENT_TYPE_NODE: {
          const FV = VV;
          iV = GV.createDocumentType(FV.name, FV.publicId, FV.systemId);
          break
        }
        case el.ELEMENT_NODE: {
          const FV = VV,
            kV = (lV = FV) instanceof HTMLFormElement ? "FORM" : lV.tagName.toUpperCase();
          iV = GV.createElement(kV);
          const fV = iV;
          for (const {
              name: VV,
              value: GV
            }
            of Array.from(FV.attributes)) fV.attributes[VV] = GV;
          FV.scrollLeft && (fV.scrollLeft = FV.scrollLeft), FV.scrollTop && (fV.scrollTop = FV.scrollTop);
          break
        }
        case el.TEXT_NODE:
          iV = GV.createTextNode(VV.textContent || "");
          break;
        case el.CDATA_SECTION_NODE:
          iV = GV.createCDATASection(VV.data);
          break;
        case el.COMMENT_NODE:
          iV = GV.createComment(VV.textContent || "");
          break;
        case el.DOCUMENT_FRAGMENT_NODE:
          iV = kV.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var lV;
      let fV = FV.getMeta(VV);
      return GV instanceof Tl && (fV || (fV = Wl(iV, GV.unserializedId), FV.add(VV, fV)), GV.mirror.add(iV, {
        ...fV
      })), iV
    }

    function rl(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ik,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Tl;
      return function VV(kV, iV) {
        const lV = ul(kV, FV, GV, iV);
        if (null !== lV)
          if ("IFRAME" !== (null == iV ? void 0 : iV.nodeName) && kV.nodeType !== el.DOCUMENT_FRAGMENT_NODE && (null == iV || iV.appendChild(lV), lV.parentNode = iV, lV.parentElement = iV), "IFRAME" === kV.nodeName) {
            const GV = kV.contentDocument;
            GV && VV(GV, lV)
          } else kV.nodeType !== el.DOCUMENT_NODE && kV.nodeType !== el.ELEMENT_NODE && kV.nodeType !== el.DOCUMENT_FRAGMENT_NODE || (kV.nodeType === el.ELEMENT_NODE && kV.shadowRoot && VV(kV.shadowRoot, lV), kV.childNodes.forEach((GV => VV(GV, lV))))
      }(VV, null), FV
    }
    class Zl {
      constructor() {
        fk(this, "idNodeMap", new Map), fk(this, "nodeMetaMap", new WeakMap)
      }
      getId(VV) {
        var GV;
        if (!VV) return -1;
        return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
      }
      QJ(VV) {
        return this.idNodeMap.get(VV) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(VV) {
        return this.nodeMetaMap.get(VV) || null
      }
      removeNodeFromMap(VV) {
        const GV = this.getId(VV);
        this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
      }
      has(VV) {
        return this.idNodeMap.has(VV)
      }
      hasNode(VV) {
        return this.nodeMetaMap.has(VV)
      }
      add(VV, GV) {
        const FV = GV.id;
        this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
      }
      replace(VV, GV) {
        const FV = this.QJ(VV);
        if (FV) {
          const VV = this.nodeMetaMap.get(FV);
          VV && this.nodeMetaMap.set(GV, VV)
        }
        this.idNodeMap.set(VV, GV)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Wl(VV, GV) {
      switch (VV.RRNodeType) {
        case Ni.Document:
          return {
            id: GV, type: VV.RRNodeType, childNodes: []
          };
        case Ni.DocumentType: {
          const FV = VV;
          return {
            id: GV,
            type: VV.RRNodeType,
            name: FV.name,
            publicId: FV.publicId,
            systemId: FV.systemId
          }
        }
        case Ni.Element:
          return {
            id: GV, type: VV.RRNodeType, tagName: VV.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Ni.Text:
        case Ni.Comment:
          return {
            id: GV, type: VV.RRNodeType, textContent: VV.textContent || ""
          };
        case Ni.CDATA:
          return {
            id: GV, type: VV.RRNodeType, textContent: ""
          }
      }
    }
    const vl = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Sl = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Pl = {},
      Hl = {};

    function nl(VV) {
      if (Pl[VV]) return Pl[VV];
      const GV = globalThis[VV],
        FV = GV.prototype,
        kV = VV in vl ? vl[VV] : void 0,
        iV = Boolean(kV && kV.every((VV => {
          var GV, kV;
          return Boolean(null == (kV = null == (GV = Object.getOwnPropertyDescriptor(FV, VV)) ? void 0 : GV.get) ? void 0 : kV.toString().includes("[native code]"))
        }))),
        lV = VV in Sl ? Sl[VV] : void 0,
        fV = Boolean(lV && lV.every((VV => {
          var GV;
          return "function" === typeof FV[VV] && (null == (GV = FV[VV]) ? void 0 : GV.toString().includes("[native code]"))
        })));
      if (iV && fV && !globalThis.Zone) return Pl[VV] = GV.prototype, GV.prototype;
      try {
        const kV = document.createElement("iframe");
        kV.style.display = "none", document.body.appendChild(kV);
        const iV = kV.contentWindow;
        if (!iV) return GV.prototype;
        const lV = iV[VV].prototype;
        if (!lV) return kV.remove(), FV;
        const fV = navigator.userAgent;
        return fV.includes("Safari") && !fV.includes("Chrome") ? (kV.classList.add("rr-block"), kV.setAttribute("__rrwebUntaintedMutationObserver", ""), Hl[VV] = () => kV.remove()) : kV.remove(), Pl[VV] = lV
      } catch {
        return FV
      }
    }
    const xl = {};

    function sl(VV, GV, FV) {
      var kV, iV;
      const lV = null == (kV = xl[VV]) ? void 0 : kV[FV];
      if (lV) return lV.call(GV);
      const fV = nl(VV),
        KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
      return KV ? ((xl[VV] || (xl[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
    }
    const Nl = {};

    function zl(VV, GV, FV) {
      const kV = `${VV}.${String(FV)}`;
      if (Nl[kV]) return Nl[kV].bind(GV);
      const iV = nl(VV)[FV];
      return "function" !== typeof iV ? GV[FV] : (Nl[kV] = iV, iV.bind(GV))
    }

    function bl() {
      return [nl("MutationObserver").constructor, Hl.MutationObserver ?? (() => {})]
    }
    let hl = Date.now;

    function Ql(VV, GV, FV) {
      try {
        if (!(GV in VV)) return () => {};
        const kV = VV[GV],
          iV = FV(kV);
        return "function" === typeof iV && (iV.prototype = iV.prototype || {}, Object.defineProperties(iV, {
          __rrweb_original__: {
            enumerable: !1,
            value: kV
          }
        })), VV[GV] = iV, () => {
          VV[GV] = kV
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (hl = () => (new Date).getTime());
    const Vf = {
      ownerDocument: function(VV) {
        return sl("Node", VV, "ownerDocument")
      },
      childNodes: function(VV) {
        return sl("Node", VV, "childNodes")
      },
      parentNode: function(VV) {
        return sl("Node", VV, "parentNode")
      },
      parentElement: function(VV) {
        return sl("Node", VV, "parentElement")
      },
      textContent: function(VV) {
        return sl("Node", VV, "textContent")
      },
      firstChild: function(VV) {
        return sl("Node", VV, "firstChild")
      },
      lastChild: function(VV) {
        return sl("Node", VV, "lastChild")
      },
      nextSibling: function(VV) {
        return sl("Node", VV, "nextSibling")
      },
      previousSibling: function(VV) {
        return sl("Node", VV, "previousSibling")
      },
      contains: function(VV, GV) {
        return zl("Node", VV, "contains")(GV)
      },
      getRootNode: function(VV) {
        return zl("Node", VV, "getRootNode")()
      },
      host: function(VV) {
        return VV && "host" in VV ? sl("ShadowRoot", VV, "host") : null
      },
      styleSheets: function(VV) {
        return VV.styleSheets
      },
      shadowRoot: function(VV) {
        return VV && "shadowRoot" in VV ? sl("Element", VV, "shadowRoot") : null
      },
      querySelector: function(VV, GV) {
        return sl("Element", VV, "querySelector")(GV)
      },
      querySelectorAll: function(VV, GV) {
        return sl("Element", VV, "querySelectorAll")(GV)
      },
      nowTimestamp: hl,
      mutationObserverCtor: bl,
      patch: Ql
    };

    function Gf(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const kV = {
        capture: !0,
        passive: !0
      };
      return FV.addEventListener(VV, GV, kV), () => FV.removeEventListener(VV, GV, kV)
    }
    const Ff = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let kf = {
      map: {},
      getId: () => (console.error(Ff), -1),
      QJ: () => (console.error(Ff), null),
      removeNodeFromMap() {
        console.error(Ff)
      },
      has: () => (console.error(Ff), !1),
      reset() {
        console.error(Ff)
      }
    };

    function lf(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kV = null,
        iV = 0;
      return function() {
        for (var lV = arguments.length, fV = new Array(lV), KV = 0; KV < lV; KV++) fV[KV] = arguments[KV];
        const yV = Date.now();
        iV || !1 !== FV.leading || (iV = yV);
        const IV = GV - (yV - iV),
          dV = this;
        IV <= 0 || IV > GV ? (kV && (clearTimeout(kV), kV = null), iV = yV, VV.apply(dV, fV)) : kV || !1 === FV.trailing || (kV = setTimeout((() => {
          iV = !1 === FV.leading ? 0 : Date.now(), kV = null, VV.apply(dV, fV)
        }), IV))
      }
    }

    function ff(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const lV = iV.Object.getOwnPropertyDescriptor(VV, GV);
      return iV.Object.defineProperty(VV, GV, kV ? FV : {
        set(VV) {
          setTimeout((() => {
            FV.set.call(this, VV)
          }), 0), lV && lV.set && lV.set.call(this, VV)
        }
      }), () => ff(VV, GV, lV || {}, !0)
    }

    function Kf(VV) {
      var GV, FV, kV, iV;
      const lV = VV.document;
      return {
        left: lV.scrollingElement ? lV.scrollingElement.scrollLeft : void 0 !== VV.pageXOffset ? VV.pageXOffset : lV.documentElement.scrollLeft || (null == lV ? void 0 : lV.body) && (null == (GV = Vf.parentElement(lV.body)) ? void 0 : GV.scrollLeft) || (null == (FV = null == lV ? void 0 : lV.body) ? void 0 : FV.scrollLeft) || 0,
        top: lV.scrollingElement ? lV.scrollingElement.scrollTop : void 0 !== VV.pageYOffset ? VV.pageYOffset : (null == lV ? void 0 : lV.documentElement.scrollTop) || (null == lV ? void 0 : lV.body) && (null == (kV = Vf.parentElement(lV.body)) ? void 0 : kV.scrollTop) || (null == (iV = null == lV ? void 0 : lV.body) ? void 0 : iV.scrollTop) || 0
      }
    }

    function yf() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function If() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function df(VV) {
      if (!VV) return null;
      return VV.nodeType === VV.ELEMENT_NODE ? VV : Vf.parentElement(VV)
    }

    function Xf(VV, GV, FV, kV) {
      if (!VV) return !1;
      const iV = df(VV);
      if (!iV) return !1;
      try {
        if ("string" === typeof GV) {
          if (iV.classList.contains(GV)) return !0;
          if (kV && null !== iV.closest("." + GV)) return !0
        } else if (kG(iV, GV, kV)) return !0
      } catch (lV) {}
      if (FV) {
        if (iV.matches(FV)) return !0;
        if (kV && null !== iV.closest(FV)) return !0
      }
      return !1
    }

    function Mf(VV, GV) {
      return -1 !== GV.getId(VV)
    }

    function Lf(VV, GV, FV) {
      return !("TITLE" !== VV.tagName || !FV.headTitleMutations) || -2 === GV.getId(VV)
    }

    function jf(VV, GV) {
      if (OV(VV)) return !1;
      const FV = GV.getId(VV);
      if (!GV.has(FV)) return !0;
      const kV = Vf.parentNode(VV);
      return (!kV || kV.nodeType !== VV.DOCUMENT_NODE) && (!kV || jf(kV, GV))
    }

    function Rf(VV) {
      return Boolean(VV.changedTouches)
    }

    function ef() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in VV && !VV.NodeList.prototype.forEach && (VV.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in VV && !VV.DOMTokenList.prototype.forEach && (VV.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function gf(VV) {
      const GV = {},
        FV = (VV, FV) => {
          const kV = {
            value: VV,
            parent: FV,
            children: []
          };
          return GV[VV.node.id] = kV, kV
        },
        kV = [];
      for (const iV of VV) {
        const {
          nextId: VV,
          parentId: lV
        } = iV;
        if (VV && VV in GV) {
          const lV = GV[VV];
          if (lV.parent) {
            const VV = lV.parent.children.indexOf(lV);
            lV.parent.children.splice(VV, 0, FV(iV, lV.parent))
          } else {
            const VV = kV.indexOf(lV);
            kV.splice(VV, 0, FV(iV, null))
          }
        } else if (lV in GV) {
          const VV = GV[lV];
          VV.children.push(FV(iV, VV))
        } else kV.push(FV(iV, null))
      }
      return kV
    }

    function Yf(VV, GV) {
      GV(VV.value);
      for (let FV = VV.children.length - 1; FV >= 0; FV--) Yf(VV.children[FV], GV)
    }

    function wf(VV, GV) {
      return Boolean("IFRAME" === VV.nodeName && GV.getMeta(VV))
    }

    function of(VV, GV) {
      return Boolean("LINK" === VV.nodeName && VV.nodeType === VV.ELEMENT_NODE && VV.getAttribute && "stylesheet" === VV.getAttribute("rel") && GV.getMeta(VV))
    }

    function Of(VV, GV) {
      var FV, kV;
      const iV = null == (kV = null == (FV = VV.ownerDocument) ? void 0 : FV.defaultView) ? void 0 : kV.frameElement;
      if (!iV || iV === GV) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const lV = iV.getBoundingClientRect(),
        fV = Of(iV, GV),
        KV = lV.height / iV.clientHeight;
      return {
        x: lV.x * fV.relativeScale + fV.x,
        y: lV.y * fV.relativeScale + fV.y,
        relativeScale: KV,
        absoluteScale: fV.absoluteScale * KV
      }
    }

    function tf(VV) {
      return !!VV && (VV instanceof kl && "shadowRoot" in VV ? Boolean(VV.shadowRoot) : Boolean(Vf.shadowRoot(VV)))
    }

    function qf(VV, GV) {
      const FV = null == VV ? void 0 : VV[GV[0]];
      return FV ? 1 === GV.length ? FV : qf(FV.cssRules, GV.slice(1)) : null
    }

    function Af(VV) {
      const GV = [...VV],
        FV = GV.pop();
      return {
        positions: GV,
        index: FV
      }
    }

    function Tf(VV) {
      const GV = new Set,
        FV = [];
      for (let kV = VV.length; kV--;) {
        const iV = VV[kV];
        GV.has(iV.id) || (FV.push(iV), GV.add(iV.id))
      }
      return FV
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (kf = new Proxy(kf, {
      get: (VV, GV, FV) => ("map" === GV && console.error(Ff), Reflect.get(VV, GV, FV))
    }));
    class pf {
      constructor() {
        lV(this, "id", 1), lV(this, "styleIDMap", new WeakMap), lV(this, "idStyleMap", new Map)
      }
      getId(VV) {
        return this.styleIDMap.get(VV) ?? -1
      }
      has(VV) {
        return this.styleIDMap.has(VV)
      }
      add(VV, GV) {
        if (this.has(VV)) return this.getId(VV);
        let FV;
        return FV = void 0 === GV ? this.id++ : GV, this.styleIDMap.set(VV, FV), this.idStyleMap.set(FV, VV), FV
      }
      getStyle(VV) {
        return this.idStyleMap.get(VV) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function af(VV) {
      var GV;
      let FV = null;
      return "getRootNode" in VV && (null == (GV = Vf.getRootNode(VV)) ? void 0 : GV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Vf.host(Vf.getRootNode(VV)) && (FV = Vf.host(Vf.getRootNode(VV))), FV
    }

    function Bf(VV) {
      let GV, FV = VV;
      for (; GV = af(FV);) FV = GV;
      return FV
    }

    function mf(VV) {
      const GV = Vf.ownerDocument(VV);
      if (!GV) return !1;
      const FV = Bf(VV);
      return Vf.contains(GV, FV)
    }

    function Df(VV) {
      const GV = Vf.ownerDocument(VV);
      return !!GV && (Vf.contains(GV, VV) || mf(VV))
    }
    Symbol.toStringTag;
    var Cf = (VV => (VV[VV.DomContentLoaded = 0] = "DomContentLoaded", VV[VV.Load = 1] = "Load", VV[VV.FullSnapshot = 2] = "FullSnapshot", VV[VV.IncrementalSnapshot = 3] = "IncrementalSnapshot", VV[VV.Meta = 4] = "Meta", VV[VV.Custom = 5] = "Custom", VV[VV.Plugin = 6] = "Plugin", VV[VV.Asset = 7] = "Asset", VV))(Cf || {}),
      Uf = (VV => (VV[VV.Mutation = 0] = "Mutation", VV[VV.MouseMove = 1] = "MouseMove", VV[VV.MouseInteraction = 2] = "MouseInteraction", VV[VV.Scroll = 3] = "Scroll", VV[VV.ViewportResize = 4] = "ViewportResize", VV[VV.Input = 5] = "Input", VV[VV.TouchMove = 6] = "TouchMove", VV[VV.MediaInteraction = 7] = "MediaInteraction", VV[VV.StyleSheetRule = 8] = "StyleSheetRule", VV[VV.CanvasMutation = 9] = "CanvasMutation", VV[VV.Font = 10] = "Font", VV[VV.Log = 11] = "Log", VV[VV.Drag = 12] = "Drag", VV[VV.StyleDeclaration = 13] = "StyleDeclaration", VV[VV.Selection = 14] = "Selection", VV[VV.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", VV[VV.CustomElement = 16] = "CustomElement", VV))(Uf || {}),
      Jf = (VV => (VV[VV.MouseUp = 0] = "MouseUp", VV[VV.MouseDown = 1] = "MouseDown", VV[VV.Click = 2] = "Click", VV[VV.ContextMenu = 3] = "ContextMenu", VV[VV.DblClick = 4] = "DblClick", VV[VV.Focus = 5] = "Focus", VV[VV.Blur = 6] = "Blur", VV[VV.TouchStart = 7] = "TouchStart", VV[VV.TouchMove_Departed = 8] = "TouchMove_Departed", VV[VV.TouchEnd = 9] = "TouchEnd", VV[VV.TouchCancel = 10] = "TouchCancel", VV))(Jf || {}),
      Ef = (VV => (VV[VV.Mouse = 0] = "Mouse", VV[VV.Pen = 1] = "Pen", VV[VV.Touch = 2] = "Touch", VV))(Ef || {}),
      uf = (VV => (VV[VV["2D"] = 0] = "2D", VV[VV.WebGL = 1] = "WebGL", VV[VV.WebGL2 = 2] = "WebGL2", VV))(uf || {}),
      rf = (VV => (VV[VV.Play = 0] = "Play", VV[VV.Pause = 1] = "Pause", VV[VV.Seeked = 2] = "Seeked", VV[VV.VolumeChange = 3] = "VolumeChange", VV[VV.RateChange = 4] = "RateChange", VV))(rf || {}),
      Zf = (VV => (VV.Start = "start", VV.Pause = "pause", VV.Resume = "resume", VV.Resize = "resize", VV.Finish = "finish", VV.FullsnapshotRebuilded = "fullsnapshot-rebuilded", VV.LoadStylesheetStart = "load-stylesheet-start", VV.LoadStylesheetEnd = "load-stylesheet-end", VV.SkipStart = "skip-start", VV.SkipEnd = "skip-end", VV.MouseInteraction = "mouse-interaction", VV.EventCast = "event-cast", VV.CustomEvent = "custom-event", VV.Flush = "flush", VV.StateChange = "state-change", VV.PlayBack = "play-back", VV.Destroy = "destroy", VV))(Zf || {}),
      Wf = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(Wf || {});
    const vf = (VV, GV) => `${VV}@${GV}`;
    class Sf {
      constructor() {
        lV(this, "frozen", !1), lV(this, "locked", !1), lV(this, "texts", []), lV(this, "attributes", []), lV(this, "attributeMap", new WeakMap), lV(this, "removes", []), lV(this, "mapRemoves", []), lV(this, "movedMap", {}), lV(this, "addedSet", new Set), lV(this, "movedSet", new Set), lV(this, "droppedSet", new Set), lV(this, "removesSubTreeCache", new Set), lV(this, "mutationCb"), lV(this, "blockClass"), lV(this, "blockSelector"), lV(this, "maskTextClass"), lV(this, "maskTextSelector"), lV(this, "inlineStylesheet"), lV(this, "maskInputOptions"), lV(this, "maskTextFn"), lV(this, "maskInputFn"), lV(this, "keepIframeSrcFn"), lV(this, "recordCanvas"), lV(this, "inlineImages"), lV(this, "slimDOMOptions"), lV(this, "dataURLOptions"), lV(this, "doc"), lV(this, "mirror"), lV(this, "iframeManager"), lV(this, "stylesheetManager"), lV(this, "shadowDomManager"), lV(this, "canvasManager"), lV(this, "processedNodeManager"), lV(this, "unattachedDoc"), lV(this, "processMutations", (VV => {
          VV.forEach(this.processMutation), this.emit()
        })), lV(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const VV = [],
            GV = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const XV of this.movedSet) {
            const VV = Vf.parentNode(XV);
            this.removesSubTreeCache.has(VV) && !this.movedSet.has(VV) || this.addedSet.add(XV)
          }
          let FV = null,
            kV = null,
            iV = -1,
            lV = null,
            fV = !1;
          const KV = new Set,
            yV = this.addedSet.values();
          let IV = yV.next();
          for (; this.addedSet.size;) {
            if (null !== FV && this.addedSet.has(Vf.previousSibling(FV))) lV = FV, FV = Vf.previousSibling(FV);
            else {
              for (this.addedSet.has(IV.value) || (IV = yV.next()), FV = IV.value; kV = Vf.parentNode(FV), this.addedSet.has(kV);) FV = kV;
              if (KV.has(kV)) kV = null;
              else if (kV) {
                if (Df(kV) ? (fV = Hf(this.droppedSet, kV) || this.removesSubTreeCache.has(kV), fV && Hf(this.movedSet, FV) && (fV = !1)) : fV = !0, this.addedSet.has(Vf.lastChild(kV))) FV = Vf.lastChild(kV), lV = null;
                else
                  for (; lV = Vf.nextSibling(FV), this.addedSet.has(lV);) FV = lV;
                if (iV = OV(kV) ? this.mirror.getId(af(FV)) : this.mirror.getId(kV), -1 === iV && kV.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const VV = Vf.host(kV);
                  iV = this.mirror.getId(VV)
                }
              }
            }
            if (this.addedSet.delete(FV), !kV || -1 === iV) {
              KV.add(FV);
              continue
            }
            if (fV) {
              this.droppedSet.add(FV);
              continue
            }
            let dV = !1;
            if (FV.nodeType === Node.TEXT_NODE) {
              const VV = kV.tagName;
              if ("TEXTAREA" === VV) continue;
              "STYLE" === VV && GV.has(iV) && (dV = !0)
            }
            let XV = lV ? this.mirror.getId(lV) : null;
            for (; - 2 === XV;) lV = lV && Vf.nextSibling(lV), XV = lV && this.mirror.getId(lV);
            if (-1 === XV) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", lV), FV = null;
              continue
            }
            const MV = yG(FV, {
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
              onSerialize: VV => {
                wf(VV, this.mirror) && this.iframeManager.addIframe(VV), of(VV, this.mirror) && this.stylesheetManager.trackLinkElement(VV), tf(FV) && this.shadowDomManager.addShadowRoot(Vf.shadowRoot(FV), this.doc)
              },
              onIframeLoad: (VV, GV) => {
                this.iframeManager.attachIframe(VV, GV), this.shadowDomManager.observeAttachShadow(VV)
              },
              onStylesheetLoad: (VV, GV) => {
                this.stylesheetManager.attachLinkElement(VV, GV)
              },
              cssCaptured: dV
            });
            MV && (VV.push({
              parentId: iV,
              nextId: XV,
              node: MV
            }), GV.add(MV.id))
          }
          const dV = {
            texts: this.texts.map((VV => {
              const GV = VV.node,
                FV = Vf.parentNode(GV);
              return FV && "TEXTAREA" === FV.tagName && this.genTextAreaValueMutation(FV), {
                id: this.mirror.getId(GV),
                value: VV.value
              }
            })).filter((VV => !GV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
            attributes: this.attributes.map((VV => {
              const {
                attributes: GV
              } = VV;
              if ("string" === typeof GV.style) {
                const FV = JSON.stringify(VV.styleDiff),
                  kV = JSON.stringify(VV._unchangedStyles);
                FV.length < GV.style.length && (FV + kV).split("var(").length === GV.style.split("var(").length && (GV.style = VV.styleDiff)
              }
              return {
                id: this.mirror.getId(VV.node),
                attributes: GV
              }
            })).filter((VV => !GV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
            removes: this.removes,
            adds: VV
          };
          (dV.texts.length || dV.attributes.length || dV.removes.length || dV.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(dV))
        })), lV(this, "genTextAreaValueMutation", (VV => {
          let GV = this.attributeMap.get(VV);
          GV || (GV = {
            node: VV,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(GV), this.attributeMap.set(VV, GV));
          const FV = Array.from(Vf.childNodes(VV), (VV => Vf.textContent(VV) || "")).join("");
          GV.attributes.value = pV({
            element: VV,
            maskInputOptions: this.maskInputOptions,
            tagName: VV.tagName,
            type: mV(VV),
            value: FV,
            maskInputFn: this.maskInputFn
          })
        })), lV(this, "processMutation", (VV => {
          if (!Lf(VV.target, this.mirror, this.slimDOMOptions)) switch (VV.type) {
            case "characterData": {
              const GV = Vf.textContent(VV.target);
              Xf(VV.target, this.blockClass, this.blockSelector, !1) || GV === VV.oldValue || this.texts.push({
                value: iG(VV.target, this.maskTextClass, this.maskTextSelector, !0) && GV ? this.maskTextFn ? this.maskTextFn(GV, df(VV.target)) : GV.replace(/[\S]/g, "*") : GV,
                node: VV.target
              });
              break
            }
            case "attributes": {
              const FV = VV.target,
                kV = aV(FV.tagName);
              let iV = VV.attributeName,
                lV = VV.target.getAttribute(iV);
              if ("value" === iV) {
                const VV = mV(FV);
                lV = pV({
                  element: FV,
                  maskInputOptions: this.maskInputOptions,
                  tagName: FV.tagName,
                  type: VV,
                  value: lV,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Xf(VV.target, this.blockClass, this.blockSelector, !1) || lV === VV.oldValue) return;
              let fV = this.attributeMap.get(VV.target);
              if ("iframe" === kV && "src" === iV && !this.keepIframeSrcFn(lV)) {
                if (FV.contentDocument) return;
                iV = "rr_src"
              }
              if (fV || (fV = {
                  node: VV.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(fV), this.attributeMap.set(VV.target, fV)), "type" === iV && "input" === kV && "password" === (VV.oldValue || "").toLowerCase() && FV.setAttribute("data-rr-is-password", "true"), !FG(kV, iV))
                if (fV.attributes[iV] = GG(this.doc, kV, aV(iV), lV), "style" === iV) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (GV) {
                    this.unattachedDoc = this.doc
                  }
                  const kV = this.unattachedDoc.createElement("span");
                  VV.oldValue && kV.setAttribute("style", VV.oldValue);
                  for (const VV of Array.from(FV.style)) {
                    const GV = FV.style.getPropertyValue(VV),
                      iV = FV.style.getPropertyPriority(VV);
                    GV !== kV.style.getPropertyValue(VV) || iV !== kV.style.getPropertyPriority(VV) ? fV.styleDiff[VV] = "" === iV ? GV : [GV, iV] : fV._unchangedStyles[VV] = [GV, iV]
                  }
                  for (const VV of Array.from(kV.style)) "" === FV.style.getPropertyValue(VV) && (fV.styleDiff[VV] = !1)
                } else "open" === iV && "DIALOG" === FV.tagName && (FV.matches("dialog:modal") ? fV.attributes.rr_open_mode = "modal" : fV.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Xf(VV.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === VV.target.tagName) return void this.genTextAreaValueMutation(VV.target);
              VV.addedNodes.forEach((GV => this.genAdds(GV, VV.target))), VV.removedNodes.forEach((GV => {
                const FV = this.mirror.getId(GV),
                  kV = OV(VV.target) ? this.mirror.getId(Vf.host(VV.target)) : this.mirror.getId(VV.target);
                Xf(VV.target, this.blockClass, this.blockSelector, !1) || Lf(GV, this.mirror, this.slimDOMOptions) || !Mf(GV, this.mirror) || (this.addedSet.has(GV) ? (Pf(this.addedSet, GV), this.droppedSet.add(GV)) : this.addedSet.has(VV.target) && -1 === FV || jf(VV.target, this.mirror) || (this.movedSet.has(GV) && this.movedMap[vf(FV, kV)] ? Pf(this.movedSet, GV) : (this.removes.push({
                  parentId: kV,
                  id: FV,
                  isShadow: !(!OV(VV.target) || !tV(VV.target)) || void 0
                }), function(VV, GV) {
                  const FV = [VV];
                  for (; FV.length;) {
                    const VV = FV.pop();
                    GV.has(VV) || (GV.add(VV), Vf.childNodes(VV).forEach((VV => FV.push(VV))))
                  }
                }(GV, this.removesSubTreeCache))), this.mapRemoves.push(GV))
              }))
          }
        })), lV(this, "genAdds", ((VV, GV) => {
          if (!this.processedNodeManager.inOtherBuffer(VV, this) && !this.addedSet.has(VV) && !this.movedSet.has(VV)) {
            if (this.mirror.hasNode(VV)) {
              if (Lf(VV, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(VV);
              let FV = null;
              GV && this.mirror.hasNode(GV) && (FV = this.mirror.getId(GV)), FV && -1 !== FV && (this.movedMap[vf(this.mirror.getId(VV), FV)] = !0)
            } else this.addedSet.add(VV), this.droppedSet.delete(VV);
            Xf(VV, this.blockClass, this.blockSelector, !1) || (Vf.childNodes(VV).forEach((VV => this.genAdds(VV))), tf(VV) && Vf.childNodes(Vf.shadowRoot(VV)).forEach((GV => {
              this.processedNodeManager.add(GV, this), this.genAdds(GV, VV)
            })))
          }
        }))
      }
      init(VV) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((GV => {
          this[GV] = VV[GV]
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

    function Pf(VV, GV) {
      VV.delete(GV), Vf.childNodes(GV).forEach((GV => Pf(VV, GV)))
    }

    function Hf(VV, GV) {
      return 0 !== VV.size && nf(VV, GV)
    }

    function nf(VV, GV) {
      if (VV.has(GV)) return !0;
      const FV = Vf.parentNode(GV);
      return !!FV && nf(VV, FV)
    }
    let xf;
    const sf = VV => {
        if (!xf) return VV;
        return function() {
          try {
            return VV(...arguments)
          } catch (GV) {
            if (xf && !0 === xf(GV)) return;
            throw GV
          }
        }
      },
      Nf = [];

    function zf(VV) {
      try {
        if ("composedPath" in VV) {
          const GV = VV.composedPath();
          if (GV.length) return GV[0]
        } else if ("path" in VV && VV.path.length) return VV.path[0]
      } catch {}
      return VV && VV.target
    }

    function bf(VV, GV) {
      const FV = new Sf;
      Nf.push(FV), FV.init(VV);
      const [kV, iV] = bl(), lV = new kV(sf(FV.processMutations.bind(FV)));
      return lV.observe(GV, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [lV, iV]
    }

    function hf(VV) {
      let {
        mouseInteractionCb: GV,
        doc: FV,
        mirror: kV,
        blockClass: iV,
        blockSelector: lV,
        sampling: fV
      } = VV;
      if (!1 === fV.mouseInteraction) return () => {};
      const KV = !0 === fV.mouseInteraction || void 0 === fV.mouseInteraction ? {} : fV.mouseInteraction,
        yV = [];
      let IV = null;
      return Object.keys(Jf).filter((VV => Number.isNaN(Number(VV)) && !VV.endsWith("_Departed") && !1 !== KV[VV])).forEach((VV => {
        let fV = aV(VV);
        const KV = (VV => FV => {
          const fV = zf(FV);
          if (Xf(fV, iV, lV, !0)) return;
          let KV = null,
            yV = VV;
          if ("pointerType" in FV) {
            switch (FV.pointerType) {
              case "mouse":
                KV = Ef.Mouse;
                break;
              case "touch":
                KV = Ef.Touch;
                break;
              case "pen":
                KV = Ef.Pen
            }
            KV === Ef.Touch ? Jf[VV] === Jf.MouseDown ? yV = "TouchStart" : Jf[VV] === Jf.MouseUp && (yV = "TouchEnd") : Ef.Pen
          } else Rf(FV) && (KV = Ef.Touch);
          null !== KV ? (IV = KV, (yV.startsWith("Touch") && KV === Ef.Touch || yV.startsWith("Mouse") && KV === Ef.Mouse) && (KV = null)) : Jf[VV] === Jf.Click && (KV = IV, IV = null);
          const dV = Rf(FV) ? FV.changedTouches[0] : FV;
          if (!dV) return;
          const XV = kV.getId(fV),
            {
              clientX: MV,
              clientY: LV
            } = dV;
          sf(GV)({
            type: Jf[yV],
            id: XV,
            x: MV,
            y: LV,
            ...null !== KV && {
              pointerType: KV
            }
          })
        })(VV);
        if (window.PointerEvent) switch (Jf[VV]) {
          case Jf.MouseDown:
          case Jf.MouseUp:
            fV = fV.replace("mouse", "pointer");
            break;
          case Jf.TouchStart:
          case Jf.TouchEnd:
            return
        }
        yV.push(Gf(fV, KV, FV))
      })), sf((() => {
        yV.forEach((VV => VV()))
      }))
    }

    function Qf(VV) {
      let {
        scrollCb: GV,
        doc: FV,
        mirror: kV,
        blockClass: iV,
        blockSelector: lV,
        sampling: fV
      } = VV;
      const KV = sf(lf(sf((VV => {
        const fV = zf(VV);
        if (!fV || Xf(fV, iV, lV, !0)) return;
        const KV = kV.getId(fV);
        if (fV === FV && FV.defaultView) {
          const VV = Kf(FV.defaultView);
          GV({
            id: KV,
            x: VV.left,
            y: VV.top
          })
        } else GV({
          id: KV,
          x: fV.scrollLeft,
          y: fV.scrollTop
        })
      })), fV.scroll || 100));
      return Gf("scroll", KV, FV)
    }
    const VK = ["INPUT", "TEXTAREA", "SELECT"],
      GK = new WeakMap;

    function FK(VV) {
      return function VV(GV, FV) {
        if (fK("CSSGroupingRule") && GV.parentRule instanceof CSSGroupingRule || fK("CSSMediaRule") && GV.parentRule instanceof CSSMediaRule || fK("CSSSupportsRule") && GV.parentRule instanceof CSSSupportsRule || fK("CSSConditionRule") && GV.parentRule instanceof CSSConditionRule) {
          const kV = Array.from(GV.parentRule.cssRules).indexOf(GV);
          return FV.unshift(kV), VV(GV.parentRule, FV)
        }
        if (GV.parentStyleSheet) {
          const VV = Array.from(GV.parentStyleSheet.cssRules).indexOf(GV);
          FV.unshift(VV)
        }
        return FV
      }(VV, [])
    }

    function kK(VV, GV, FV) {
      let kV, iV;
      return VV ? (VV.ownerNode ? kV = GV.getId(VV.ownerNode) : iV = FV.getId(VV), {
        styleId: iV,
        id: kV
      }) : {}
    }

    function iK(VV, GV) {
      let {
        mirror: FV,
        stylesheetManager: kV
      } = VV;
      var iV, lV, fV;
      let KV = null;
      KV = "#document" === GV.nodeName ? FV.getId(GV) : FV.getId(Vf.host(GV));
      const yV = "#document" === GV.nodeName ? null == (iV = GV.defaultView) ? void 0 : iV.Document : null == (fV = null == (lV = GV.ownerDocument) ? void 0 : lV.defaultView) ? void 0 : fV.ShadowRoot,
        IV = (null == yV ? void 0 : yV.prototype) ? Object.getOwnPropertyDescriptor(null == yV ? void 0 : yV.prototype, "adoptedStyleSheets") : void 0;
      return null !== KV && -1 !== KV && yV && IV ? (Object.defineProperty(GV, "adoptedStyleSheets", {
        configurable: IV.configurable,
        enumerable: IV.enumerable,
        get() {
          var VV;
          return null == (VV = IV.get) ? void 0 : VV.call(this)
        },
        set(VV) {
          var GV;
          const FV = null == (GV = IV.set) ? void 0 : GV.call(this, VV);
          if (null !== KV && -1 !== KV) try {
            kV.adoptStyleSheets(VV, KV)
          } catch (iV) {}
          return FV
        }
      }), sf((() => {
        Object.defineProperty(GV, "adoptedStyleSheets", {
          configurable: IV.configurable,
          enumerable: IV.enumerable,
          get: IV.get,
          set: IV.set
        })
      }))) : () => {}
    }

    function lK(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FV = VV.doc.defaultView;
      if (!FV) return () => {};
      let kV;
      ! function(VV, GV) {
        const {
          mutationCb: FV,
          mousemoveCb: kV,
          mouseInteractionCb: iV,
          scrollCb: lV,
          viewportResizeCb: fV,
          inputCb: KV,
          mediaInteractionCb: yV,
          styleSheetRuleCb: IV,
          styleDeclarationCb: dV,
          canvasMutationCb: XV,
          fontCb: MV,
          selectionCb: LV,
          customElementCb: jV
        } = VV;
        VV.mutationCb = function() {
          GV.mutation && GV.mutation(...arguments), FV(...arguments)
        }, VV.mousemoveCb = function() {
          GV.mousemove && GV.mousemove(...arguments), kV(...arguments)
        }, VV.mouseInteractionCb = function() {
          GV.mouseInteraction && GV.mouseInteraction(...arguments), iV(...arguments)
        }, VV.scrollCb = function() {
          GV.scroll && GV.scroll(...arguments), lV(...arguments)
        }, VV.viewportResizeCb = function() {
          GV.viewportResize && GV.viewportResize(...arguments), fV(...arguments)
        }, VV.inputCb = function() {
          GV.input && GV.input(...arguments), KV(...arguments)
        }, VV.mediaInteractionCb = function() {
          GV.mediaInteaction && GV.mediaInteaction(...arguments), yV(...arguments)
        }, VV.styleSheetRuleCb = function() {
          GV.styleSheetRule && GV.styleSheetRule(...arguments), IV(...arguments)
        }, VV.styleDeclarationCb = function() {
          GV.styleDeclaration && GV.styleDeclaration(...arguments), dV(...arguments)
        }, VV.canvasMutationCb = function() {
          GV.canvasMutation && GV.canvasMutation(...arguments), XV(...arguments)
        }, VV.fontCb = function() {
          GV.font && GV.font(...arguments), MV(...arguments)
        }, VV.selectionCb = function() {
          GV.selection && GV.selection(...arguments), LV(...arguments)
        }, VV.customElementCb = function() {
          GV.customElement && GV.customElement(...arguments), jV(...arguments)
        }
      }(VV, GV);
      let iV = () => {};
      VV.recordDOM && ([kV, iV] = bf(VV, VV.doc));
      const lV = function(VV) {
          let {
            mousemoveCb: GV,
            sampling: FV,
            doc: kV,
            mirror: iV
          } = VV;
          if (!1 === FV.mousemove) return () => {};
          const lV = "number" === typeof FV.mousemove ? FV.mousemove : 50,
            fV = "number" === typeof FV.mousemoveCallback ? FV.mousemoveCallback : 500;
          let KV, yV = [];
          const IV = lf(sf((VV => {
              const FV = Date.now() - KV;
              GV(yV.map((VV => (VV.timeOffset -= FV, VV))), VV), yV = [], KV = null
            })), fV),
            dV = sf(lf(sf((VV => {
              const GV = zf(VV),
                {
                  clientX: FV,
                  clientY: kV
                } = Rf(VV) ? VV.changedTouches[0] : VV;
              KV || (KV = hl()), yV.push({
                x: FV,
                y: kV,
                id: iV.getId(GV),
                timeOffset: hl() - KV
              }), IV("undefined" !== typeof DragEvent && VV instanceof DragEvent ? Uf.Drag : VV instanceof MouseEvent ? Uf.MouseMove : Uf.TouchMove)
            })), lV, {
              trailing: !1
            })),
            XV = [Gf("mousemove", dV, kV), Gf("touchmove", dV, kV), Gf("drag", dV, kV)];
          return sf((() => {
            XV.forEach((VV => VV()))
          }))
        }(VV),
        fV = hf(VV),
        KV = Qf(VV),
        yV = function(VV, GV) {
          let {
            viewportResizeCb: FV
          } = VV, {
            win: kV
          } = GV, iV = -1, lV = -1;
          return Gf("resize", sf(lf(sf((() => {
            const VV = yf(),
              GV = If();
            iV === VV && lV === GV || (FV({
              width: Number(GV),
              height: Number(VV)
            }), iV = VV, lV = GV)
          })), 200)), kV)
        }(VV, {
          win: FV
        }),
        IV = function(VV) {
          let {
            inputCb: GV,
            doc: FV,
            mirror: kV,
            blockClass: iV,
            blockSelector: lV,
            ignoreClass: fV,
            ignoreSelector: KV,
            maskInputOptions: yV,
            maskInputFn: IV,
            sampling: dV,
            userTriggeredOnInput: XV
          } = VV;

          function MV(VV) {
            let GV = zf(VV);
            const kV = VV.isTrusted,
              dV = GV && GV.tagName;
            if (GV && "OPTION" === dV && (GV = Vf.parentElement(GV)), !GV || !dV || VK.indexOf(dV) < 0 || Xf(GV, iV, lV, !0)) return;
            if (GV.classList.contains(fV) || KV && GV.matches(KV)) return;
            let MV = GV.value,
              jV = !1;
            const RV = mV(GV) || "";
            "radio" === RV || "checkbox" === RV ? jV = GV.checked : (yV[dV.toLowerCase()] || yV[RV]) && (MV = pV({
              element: GV,
              maskInputOptions: yV,
              tagName: dV,
              type: RV,
              value: MV,
              maskInputFn: IV
            })), LV(GV, XV ? {
              text: MV,
              isChecked: jV,
              userTriggered: kV
            } : {
              text: MV,
              isChecked: jV
            });
            const eV = GV.name;
            "radio" === RV && eV && jV && FV.querySelectorAll(`input[type="radio"][name="${eV}"]`).forEach((VV => {
              if (VV !== GV) {
                const GV = VV.value;
                LV(VV, XV ? {
                  text: GV,
                  isChecked: !jV,
                  userTriggered: !1
                } : {
                  text: GV,
                  isChecked: !jV
                })
              }
            }))
          }

          function LV(VV, FV) {
            const iV = GK.get(VV);
            if (!iV || iV.text !== FV.text || iV.isChecked !== FV.isChecked) {
              GK.set(VV, FV);
              const iV = kV.getId(VV);
              sf(GV)({
                ...FV,
                id: iV
              })
            }
          }
          const jV = ("last" === dV.input ? ["change"] : ["input", "change"]).map((VV => Gf(VV, sf(MV), FV))),
            RV = FV.defaultView;
          if (!RV) return () => {
            jV.forEach((VV => VV()))
          };
          const eV = RV.Object.getOwnPropertyDescriptor(RV.HTMLInputElement.prototype, "value"),
            gV = [
              [RV.HTMLInputElement.prototype, "value"],
              [RV.HTMLInputElement.prototype, "checked"],
              [RV.HTMLSelectElement.prototype, "value"],
              [RV.HTMLTextAreaElement.prototype, "value"],
              [RV.HTMLSelectElement.prototype, "selectedIndex"],
              [RV.HTMLOptionElement.prototype, "selected"]
            ];
          return eV && eV.set && jV.push(...gV.map((VV => ff(VV[0], VV[1], {
            set() {
              sf(MV)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, RV)))), sf((() => {
            jV.forEach((VV => VV()))
          }))
        }(VV),
        dV = function(VV) {
          let {
            mediaInteractionCb: GV,
            blockClass: FV,
            blockSelector: kV,
            mirror: iV,
            sampling: lV,
            doc: fV
          } = VV;
          const KV = sf((VV => lf(sf((lV => {
              const fV = zf(lV);
              if (!fV || Xf(fV, FV, kV, !0)) return;
              const {
                currentTime: KV,
                volume: yV,
                muted: IV,
                playbackRate: dV,
                loop: XV
              } = fV;
              GV({
                type: VV,
                id: iV.getId(fV),
                currentTime: KV,
                volume: yV,
                muted: IV,
                playbackRate: dV,
                loop: XV
              })
            })), lV.media || 500))),
            yV = [Gf("play", KV(rf.Play), fV), Gf("pause", KV(rf.Pause), fV), Gf("seeked", KV(rf.Seeked), fV), Gf("volumechange", KV(rf.VolumeChange), fV), Gf("ratechange", KV(rf.RateChange), fV)];
          return sf((() => {
            yV.forEach((VV => VV()))
          }))
        }(VV);
      let XV = () => {},
        MV = () => {},
        LV = () => {},
        jV = () => {};
      VV.recordDOM && (XV = function(VV, GV) {
        let {
          styleSheetRuleCb: FV,
          mirror: kV,
          stylesheetManager: iV
        } = VV, {
          win: lV
        } = GV;
        if (!lV.CSSStyleSheet || !lV.CSSStyleSheet.prototype) return () => {};
        const fV = lV.CSSStyleSheet.prototype.insertRule;
        lV.CSSStyleSheet.prototype.insertRule = new Proxy(fV, {
          apply: sf(((VV, GV, lV) => {
            const [fV, KV] = lV, {
              id: yV,
              styleId: IV
            } = kK(GV, kV, iV.styleMirror);
            return (yV && -1 !== yV || IV && -1 !== IV) && FV({
              id: yV,
              styleId: IV,
              adds: [{
                rule: fV,
                index: KV
              }]
            }), VV.apply(GV, lV)
          }))
        }), lV.CSSStyleSheet.prototype.addRule = function(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const kV = `${VV} { ${GV} }`;
          return lV.CSSStyleSheet.prototype.insertRule.apply(this, [kV, FV])
        };
        const KV = lV.CSSStyleSheet.prototype.deleteRule;
        let yV, IV;
        lV.CSSStyleSheet.prototype.deleteRule = new Proxy(KV, {
          apply: sf(((VV, GV, lV) => {
            const [fV] = lV, {
              id: KV,
              styleId: yV
            } = kK(GV, kV, iV.styleMirror);
            return (KV && -1 !== KV || yV && -1 !== yV) && FV({
              id: KV,
              styleId: yV,
              removes: [{
                index: fV
              }]
            }), VV.apply(GV, lV)
          }))
        }), lV.CSSStyleSheet.prototype.removeRule = function(VV) {
          return lV.CSSStyleSheet.prototype.deleteRule.apply(this, [VV])
        }, lV.CSSStyleSheet.prototype.replace && (yV = lV.CSSStyleSheet.prototype.replace, lV.CSSStyleSheet.prototype.replace = new Proxy(yV, {
          apply: sf(((VV, GV, lV) => {
            const [fV] = lV, {
              id: KV,
              styleId: yV
            } = kK(GV, kV, iV.styleMirror);
            return (KV && -1 !== KV || yV && -1 !== yV) && FV({
              id: KV,
              styleId: yV,
              replace: fV
            }), VV.apply(GV, lV)
          }))
        })), lV.CSSStyleSheet.prototype.replaceSync && (IV = lV.CSSStyleSheet.prototype.replaceSync, lV.CSSStyleSheet.prototype.replaceSync = new Proxy(IV, {
          apply: sf(((VV, GV, lV) => {
            const [fV] = lV, {
              id: KV,
              styleId: yV
            } = kK(GV, kV, iV.styleMirror);
            return (KV && -1 !== KV || yV && -1 !== yV) && FV({
              id: KV,
              styleId: yV,
              replaceSync: fV
            }), VV.apply(GV, lV)
          }))
        }));
        const dV = {};
        KK("CSSGroupingRule") ? dV.CSSGroupingRule = lV.CSSGroupingRule : (KK("CSSMediaRule") && (dV.CSSMediaRule = lV.CSSMediaRule), KK("CSSConditionRule") && (dV.CSSConditionRule = lV.CSSConditionRule), KK("CSSSupportsRule") && (dV.CSSSupportsRule = lV.CSSSupportsRule));
        const XV = {};
        return Object.entries(dV).forEach((VV => {
          let [GV, lV] = VV;
          XV[GV] = {
            insertRule: lV.prototype.insertRule,
            deleteRule: lV.prototype.deleteRule
          }, lV.prototype.insertRule = new Proxy(XV[GV].insertRule, {
            apply: sf(((VV, GV, lV) => {
              const [fV, KV] = lV, {
                id: yV,
                styleId: IV
              } = kK(GV.parentStyleSheet, kV, iV.styleMirror);
              return (yV && -1 !== yV || IV && -1 !== IV) && FV({
                id: yV,
                styleId: IV,
                adds: [{
                  rule: fV,
                  index: [...FK(GV), KV || 0]
                }]
              }), VV.apply(GV, lV)
            }))
          }), lV.prototype.deleteRule = new Proxy(XV[GV].deleteRule, {
            apply: sf(((VV, GV, lV) => {
              const [fV] = lV, {
                id: KV,
                styleId: yV
              } = kK(GV.parentStyleSheet, kV, iV.styleMirror);
              return (KV && -1 !== KV || yV && -1 !== yV) && FV({
                id: KV,
                styleId: yV,
                removes: [{
                  index: [...FK(GV), fV]
                }]
              }), VV.apply(GV, lV)
            }))
          })
        })), sf((() => {
          lV.CSSStyleSheet.prototype.insertRule = fV, lV.CSSStyleSheet.prototype.deleteRule = KV, yV && (lV.CSSStyleSheet.prototype.replace = yV), IV && (lV.CSSStyleSheet.prototype.replaceSync = IV), Object.entries(dV).forEach((VV => {
            let [GV, FV] = VV;
            FV.prototype.insertRule = XV[GV].insertRule, FV.prototype.deleteRule = XV[GV].deleteRule
          }))
        }))
      }(VV, {
        win: FV
      }), MV = iK(VV, VV.doc), LV = function(VV, GV) {
        let {
          styleDeclarationCb: FV,
          mirror: kV,
          ignoreCSSAttributes: iV,
          stylesheetManager: lV
        } = VV, {
          win: fV
        } = GV;
        const KV = fV.CSSStyleDeclaration.prototype.setProperty;
        fV.CSSStyleDeclaration.prototype.setProperty = new Proxy(KV, {
          apply: sf(((VV, GV, fV) => {
            var yV;
            const [IV, dV, XV] = fV;
            if (iV.has(IV)) return KV.apply(GV, [IV, dV, XV]);
            const {
              id: MV,
              styleId: LV
            } = kK(null == (yV = GV.parentRule) ? void 0 : yV.parentStyleSheet, kV, lV.styleMirror);
            return (MV && -1 !== MV || LV && -1 !== LV) && FV({
              id: MV,
              styleId: LV,
              set: {
                property: IV,
                value: dV,
                priority: XV
              },
              index: FK(GV.parentRule)
            }), VV.apply(GV, fV)
          }))
        });
        const yV = fV.CSSStyleDeclaration.prototype.removeProperty;
        return fV.CSSStyleDeclaration.prototype.removeProperty = new Proxy(yV, {
          apply: sf(((VV, GV, fV) => {
            var KV;
            const [IV] = fV;
            if (iV.has(IV)) return yV.apply(GV, [IV]);
            const {
              id: dV,
              styleId: XV
            } = kK(null == (KV = GV.parentRule) ? void 0 : KV.parentStyleSheet, kV, lV.styleMirror);
            return (dV && -1 !== dV || XV && -1 !== XV) && FV({
              id: dV,
              styleId: XV,
              remove: {
                property: IV
              },
              index: FK(GV.parentRule)
            }), VV.apply(GV, fV)
          }))
        }), sf((() => {
          fV.CSSStyleDeclaration.prototype.setProperty = KV, fV.CSSStyleDeclaration.prototype.removeProperty = yV
        }))
      }(VV, {
        win: FV
      }), VV.collectFonts && (jV = function(VV) {
        let {
          fontCb: GV,
          doc: FV
        } = VV;
        const kV = FV.defaultView;
        if (!kV) return () => {};
        const iV = [],
          lV = new WeakMap,
          fV = kV.FontFace;
        kV.FontFace = function(VV, GV, FV) {
          const kV = new fV(VV, GV, FV);
          return lV.set(kV, {
            family: VV,
            buffer: "string" !== typeof GV,
            descriptors: FV,
            fontSource: "string" === typeof GV ? GV : JSON.stringify(Array.from(new Uint8Array(GV)))
          }), kV
        };
        const KV = Ql(FV.fonts, "add", (function(VV) {
          return function(FV) {
            return setTimeout(sf((() => {
              const VV = lV.get(FV);
              VV && (GV(VV), lV.delete(FV))
            })), 0), VV.apply(this, [FV])
          }
        }));
        return iV.push((() => {
          kV.FontFace = fV
        })), iV.push(KV), sf((() => {
          iV.forEach((VV => VV()))
        }))
      }(VV)));
      const RV = function(VV) {
          const {
            doc: GV,
            mirror: FV,
            blockClass: kV,
            blockSelector: iV,
            selectionCb: lV
          } = VV;
          let fV = !0;
          const KV = sf((() => {
            const VV = GV.getSelection();
            if (!VV || fV && (null == VV ? void 0 : VV.isCollapsed)) return;
            fV = VV.isCollapsed || !1;
            const KV = [],
              yV = VV.rangeCount || 0;
            for (let GV = 0; GV < yV; GV++) {
              const lV = VV.getRangeAt(GV),
                {
                  startContainer: fV,
                  startOffset: yV,
                  endContainer: IV,
                  endOffset: dV
                } = lV;
              Xf(fV, kV, iV, !0) || Xf(IV, kV, iV, !0) || KV.push({
                start: FV.getId(fV),
                startOffset: yV,
                end: FV.getId(IV),
                endOffset: dV
              })
            }
            lV({
              ranges: KV
            })
          }));
          return KV(), Gf("selectionchange", KV)
        }(VV),
        eV = function(VV) {
          let {
            doc: GV,
            customElementCb: FV
          } = VV;
          const kV = GV.defaultView;
          return kV && kV.customElements ? Ql(kV.customElements, "define", (function(VV) {
            return function(GV, kV, iV) {
              try {
                FV({
                  define: {
                    name: GV
                  }
                })
              } catch (lV) {
                console.warn(`Custom element callback failed for ${GV}`)
              }
              return VV.apply(this, [GV, kV, iV])
            }
          })) : () => {}
        }(VV),
        gV = [];
      for (const YV of VV.plugins) gV.push(YV.observer(YV.callback, FV, YV.options));
      return sf((() => {
        Nf.forEach((VV => VV.reset())), null == kV || kV.disconnect(), iV(), lV(), fV(), KV(), yV(), IV(), dV(), XV(), MV(), LV(), jV(), RV(), eV(), gV.forEach((VV => VV()))
      }))
    }

    function fK(VV) {
      return "undefined" !== typeof window[VV]
    }

    function KK(VV) {
      return Boolean("undefined" !== typeof window[VV] && window[VV].prototype && "insertRule" in window[VV].prototype && "deleteRule" in window[VV].prototype)
    }
    class yK {
      constructor(VV) {
        lV(this, "iframeIdToRemoteIdMap", new WeakMap), lV(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = VV
      }
      getId(VV, GV, FV, kV) {
        const iV = FV || this.getIdToRemoteIdMap(VV),
          lV = kV || this.getRemoteIdToIdMap(VV);
        let fV = iV.get(GV);
        return fV || (fV = this.generateIdFn(), iV.set(GV, fV), lV.set(fV, GV)), fV
      }
      getIds(VV, GV) {
        const FV = this.getIdToRemoteIdMap(VV),
          kV = this.getRemoteIdToIdMap(VV);
        return GV.map((GV => this.getId(VV, GV, FV, kV)))
      }
      getRemoteId(VV, GV, FV) {
        const kV = FV || this.getRemoteIdToIdMap(VV);
        if ("number" !== typeof GV) return GV;
        const iV = kV.get(GV);
        return iV || -1
      }
      getRemoteIds(VV, GV) {
        const FV = this.getRemoteIdToIdMap(VV);
        return GV.map((GV => this.getRemoteId(VV, GV, FV)))
      }
      reset(VV) {
        if (!VV) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(VV), this.iframeRemoteIdToIdMap.delete(VV)
      }
      getIdToRemoteIdMap(VV) {
        let GV = this.iframeIdToRemoteIdMap.get(VV);
        return GV || (GV = new Map, this.iframeIdToRemoteIdMap.set(VV, GV)), GV
      }
      getRemoteIdToIdMap(VV) {
        let GV = this.iframeRemoteIdToIdMap.get(VV);
        return GV || (GV = new Map, this.iframeRemoteIdToIdMap.set(VV, GV)), GV
      }
    }
    class IK {
      constructor(VV) {
        lV(this, "iframes", new WeakMap), lV(this, "crossOriginIframeMap", new WeakMap), lV(this, "crossOriginIframeMirror", new yK(nV)), lV(this, "crossOriginIframeStyleMirror"), lV(this, "crossOriginIframeRootIdMap", new WeakMap), lV(this, "mirror"), lV(this, "mutationCb"), lV(this, "wrappedEmit"), lV(this, "loadListener"), lV(this, "stylesheetManager"), lV(this, "recordCrossOriginIframes"), this.mutationCb = VV.mutationCb, this.wrappedEmit = VV.wrappedEmit, this.stylesheetManager = VV.stylesheetManager, this.recordCrossOriginIframes = VV.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new yK(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = VV.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(VV) {
        this.iframes.set(VV, !0), VV.contentWindow && this.crossOriginIframeMap.set(VV.contentWindow, VV)
      }
      addLoadListener(VV) {
        this.loadListener = VV
      }
      attachIframe(VV, GV) {
        var FV, kV;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(VV),
            nextId: null,
            node: GV
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (FV = VV.contentWindow) || FV.addEventListener("message", this.handleMessage.bind(this))), null == (kV = this.loadListener) || kV.call(this, VV), VV.contentDocument && VV.contentDocument.adoptedStyleSheets && VV.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(VV.contentDocument.adoptedStyleSheets, this.mirror.getId(VV.contentDocument))
      }
      handleMessage(VV) {
        const GV = VV;
        if ("rrweb" !== GV.data.type || GV.origin !== GV.data.origin) return;
        if (!VV.source) return;
        const FV = this.crossOriginIframeMap.get(VV.source);
        if (!FV) return;
        const kV = this.transformCrossOriginEvent(FV, GV.data.event);
        kV && this.wrappedEmit(kV, GV.data.isCheckout)
      }
      transformCrossOriginEvent(VV, GV) {
        var FV;
        switch (GV.type) {
          case Cf.FullSnapshot: {
            this.crossOriginIframeMirror.reset(VV), this.crossOriginIframeStyleMirror.reset(VV), this.replaceIdOnNode(GV.data.node, VV);
            const FV = GV.data.node.id;
            return this.crossOriginIframeRootIdMap.set(VV, FV), this.patchRootIdOnNode(GV.data.node, FV), {
              timestamp: GV.timestamp,
              type: Cf.IncrementalSnapshot,
              data: {
                source: Uf.Mutation,
                adds: [{
                  parentId: this.mirror.getId(VV),
                  nextId: null,
                  node: GV.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Cf.Meta:
          case Cf.Load:
          case Cf.DomContentLoaded:
            return !1;
          case Cf.Plugin:
            return GV;
          case Cf.Custom:
            return this.replaceIds(GV.data.payload, VV, ["id", "parentId", "previousId", "nextId"]), GV;
          case Cf.IncrementalSnapshot:
            switch (GV.data.source) {
              case Uf.Mutation:
                return GV.data.adds.forEach((GV => {
                  this.replaceIds(GV, VV, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(GV.node, VV);
                  const FV = this.crossOriginIframeRootIdMap.get(VV);
                  FV && this.patchRootIdOnNode(GV.node, FV)
                })), GV.data.removes.forEach((GV => {
                  this.replaceIds(GV, VV, ["parentId", "id"])
                })), GV.data.attributes.forEach((GV => {
                  this.replaceIds(GV, VV, ["id"])
                })), GV.data.texts.forEach((GV => {
                  this.replaceIds(GV, VV, ["id"])
                })), GV;
              case Uf.Drag:
              case Uf.TouchMove:
              case Uf.MouseMove:
                return GV.data.positions.forEach((GV => {
                  this.replaceIds(GV, VV, ["id"])
                })), GV;
              case Uf.ViewportResize:
                return !1;
              case Uf.MediaInteraction:
              case Uf.MouseInteraction:
              case Uf.Scroll:
              case Uf.CanvasMutation:
              case Uf.Input:
                return this.replaceIds(GV.data, VV, ["id"]), GV;
              case Uf.StyleSheetRule:
              case Uf.StyleDeclaration:
                return this.replaceIds(GV.data, VV, ["id"]), this.replaceStyleIds(GV.data, VV, ["styleId"]), GV;
              case Uf.Font:
                return GV;
              case Uf.Selection:
                return GV.data.ranges.forEach((GV => {
                  this.replaceIds(GV, VV, ["start", "end"])
                })), GV;
              case Uf.AdoptedStyleSheet:
                return this.replaceIds(GV.data, VV, ["id"]), this.replaceStyleIds(GV.data, VV, ["styleIds"]), null == (FV = GV.data.styles) || FV.forEach((GV => {
                  this.replaceStyleIds(GV, VV, ["styleId"])
                })), GV
            }
        }
        return !1
      }
      replace(VV, GV, FV, kV) {
        for (const iV of kV)(Array.isArray(GV[iV]) || "number" === typeof GV[iV]) && (Array.isArray(GV[iV]) ? GV[iV] = VV.getIds(FV, GV[iV]) : GV[iV] = VV.getId(FV, GV[iV]));
        return GV
      }
      replaceIds(VV, GV, FV) {
        return this.replace(this.crossOriginIframeMirror, VV, GV, FV)
      }
      replaceStyleIds(VV, GV, FV) {
        return this.replace(this.crossOriginIframeStyleMirror, VV, GV, FV)
      }
      replaceIdOnNode(VV, GV) {
        this.replaceIds(VV, GV, ["id", "rootId"]), "childNodes" in VV && VV.childNodes.forEach((VV => {
          this.replaceIdOnNode(VV, GV)
        }))
      }
      patchRootIdOnNode(VV, GV) {
        VV.type === Wf.Document || VV.rootId || (VV.rootId = GV), "childNodes" in VV && VV.childNodes.forEach((VV => {
          this.patchRootIdOnNode(VV, GV)
        }))
      }
    }
    class dK {
      constructor(VV) {
        lV(this, "shadowDoms", new WeakSet), lV(this, "mutationCb"), lV(this, "scrollCb"), lV(this, "bypassOptions"), lV(this, "mirror"), lV(this, "restoreHandlers", []), this.mutationCb = VV.mutationCb, this.scrollCb = VV.scrollCb, this.bypassOptions = VV.bypassOptions, this.mirror = VV.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(VV, GV) {
        if (!tV(VV)) return;
        if (this.shadowDoms.has(VV)) return;
        this.shadowDoms.add(VV);
        const [FV] = bf({
          ...this.bypassOptions,
          doc: GV,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, VV);
        this.restoreHandlers.push((() => FV.disconnect())), this.restoreHandlers.push(Qf({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: VV,
          mirror: this.mirror
        })), setTimeout((() => {
          VV.adoptedStyleSheets && VV.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(VV.adoptedStyleSheets, this.mirror.getId(Vf.host(VV))), this.restoreHandlers.push(iK({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, VV))
        }), 0)
      }
      observeAttachShadow(VV) {
        VV.contentWindow && VV.contentDocument && this.patchAttachShadow(VV.contentWindow.Element, VV.contentDocument)
      }
      patchAttachShadow(VV, GV) {
        const FV = this;
        this.restoreHandlers.push(Ql(VV.prototype, "attachShadow", (function(VV) {
          return function(kV) {
            const iV = VV.call(this, kV),
              lV = Vf.shadowRoot(this);
            return lV && Df(this) && FV.addShadowRoot(lV, GV), iV
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((VV => {
          try {
            VV()
          } catch (GV) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var XK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", MK = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), LK = 0; LK < 64; LK++) MK[XK.charCodeAt(LK)] = LK;
    const jK = new Map;
    const RK = (VV, GV, FV) => {
      if (!VV || !YK(VV, GV) && "object" !== typeof VV) return;
      const kV = function(VV, GV) {
        let FV = jK.get(VV);
        return FV || (FV = new Map, jK.set(VV, FV)), FV.has(GV) || FV.set(GV, []), FV.get(GV)
      }(FV, VV.constructor.name);
      let iV = kV.indexOf(VV);
      return -1 === iV && (iV = kV.length, kV.push(VV)), iV
    };

    function eK(VV, GV, FV) {
      if (VV instanceof Array) return VV.map((VV => eK(VV, GV, FV)));
      if (null === VV) return VV;
      if (VV instanceof Float32Array || VV instanceof Float64Array || VV instanceof Int32Array || VV instanceof Uint32Array || VV instanceof Uint8Array || VV instanceof Uint16Array || VV instanceof Int16Array || VV instanceof Int8Array || VV instanceof Uint8ClampedArray) {
        return {
          rr_type: VV.constructor.name,
          args: [Object.values(VV)]
        }
      }
      if (VV instanceof ArrayBuffer) {
        return {
          rr_type: VV.constructor.name,
          base64: function(VV) {
            var GV, FV = new Uint8Array(VV),
              kV = FV.length,
              iV = "";
            for (GV = 0; GV < kV; GV += 3) iV += XK[FV[GV] >> 2], iV += XK[(3 & FV[GV]) << 4 | FV[GV + 1] >> 4], iV += XK[(15 & FV[GV + 1]) << 2 | FV[GV + 2] >> 6], iV += XK[63 & FV[GV + 2]];
            return kV % 3 === 2 ? iV = iV.substring(0, iV.length - 1) + "=" : kV % 3 === 1 && (iV = iV.substring(0, iV.length - 2) + "=="), iV
          }(VV)
        }
      }
      if (VV instanceof DataView) {
        return {
          rr_type: VV.constructor.name,
          args: [eK(VV.buffer, GV, FV), VV.byteOffset, VV.byteLength]
        }
      }
      if (VV instanceof HTMLImageElement) {
        const GV = VV.constructor.name,
          {
            src: FV
          } = VV;
        return {
          rr_type: GV,
          src: FV
        }
      }
      if (VV instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: VV.toDataURL()
        }
      }
      if (VV instanceof ImageData) {
        return {
          rr_type: VV.constructor.name,
          args: [eK(VV.data, GV, FV), VV.width, VV.height]
        }
      }
      if (YK(VV, GV) || "object" === typeof VV) {
        return {
          rr_type: VV.constructor.name,
          index: RK(VV, GV, FV)
        }
      }
      return VV
    }
    const gK = (VV, GV, FV) => VV.map((VV => eK(VV, GV, FV))),
      YK = (VV, GV) => {
        const FV = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((VV => "function" === typeof GV[VV]));
        return Boolean(FV.find((FV => VV instanceof GV[FV])))
      };

    function wK(VV, GV, FV, kV) {
      const iV = [];
      try {
        const lV = Ql(VV.HTMLCanvasElement.prototype, "getContext", (function(VV) {
          return function(iV) {
            for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
            if (!Xf(this, GV, FV, !0)) {
              const VV = function(VV) {
                return "experimental-webgl" === VV ? "webgl" : VV
              }(iV);
              if ("__context" in this || (this.__context = VV), kV && ["webgl", "webgl2"].includes(VV))
                if (fV[0] && "object" === typeof fV[0]) {
                  const VV = fV[0];
                  VV.preserveDrawingBuffer || (VV.preserveDrawingBuffer = !0)
                } else fV.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return VV.apply(this, [iV, ...fV])
          }
        }));
        iV.push(lV)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        iV.forEach((VV => VV()))
      }
    }

    function oK(VV, GV, FV, kV, iV, lV) {
      const fV = [],
        KV = Object.getOwnPropertyNames(VV);
      for (const yV of KV)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(yV)) try {
          if ("function" !== typeof VV[yV]) continue;
          const KV = Ql(VV, yV, (function(VV) {
            return function() {
              for (var fV = arguments.length, KV = new Array(fV), IV = 0; IV < fV; IV++) KV[IV] = arguments[IV];
              const dV = VV.apply(this, KV);
              if (RK(dV, lV, this), "tagName" in this.canvas && !Xf(this.canvas, kV, iV, !0)) {
                const VV = gK(KV, lV, this),
                  kV = {
                    type: GV,
                    property: yV,
                    args: VV
                  };
                FV(this.canvas, kV)
              }
              return dV
            }
          }));
          fV.push(KV)
        } catch {
          const kV = ff(VV, yV, {
            set(VV) {
              FV(this.canvas, {
                type: GV,
                property: yV,
                args: [VV],
                setter: !0
              })
            }
          });
          fV.push(kV)
        }
      return fV
    }
    const OK = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      tK = "undefined" !== typeof self && self.Blob && new Blob([OK], {
        type: "text/javascript;charset=utf-8"
      });

    function qK(VV) {
      let GV;
      try {
        if (GV = tK && (self.URL || self.webkitURL).createObjectURL(tK), !GV) throw "";
        const FV = new Worker(GV, {
          name: null == VV ? void 0 : VV.name
        });
        return FV.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(GV)
        })), FV
      } catch (FV) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(OK), {
          name: null == VV ? void 0 : VV.name
        })
      } finally {
        GV && (self.URL || self.webkitURL).revokeObjectURL(GV)
      }
    }
    class AK {
      constructor(VV) {
        lV(this, "pendingCanvasMutations", new Map), lV(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), lV(this, "mirror"), lV(this, "mutationCb"), lV(this, "resetObservers"), lV(this, "frozen", !1), lV(this, "locked", !1), lV(this, "processMutation", ((VV, GV) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(VV) || this.pendingCanvasMutations.set(VV, []), this.pendingCanvasMutations.get(VV).push(GV)
        }));
        const {
          sampling: GV = "all",
          win: FV,
          blockClass: kV,
          blockSelector: iV,
          recordCanvas: fV,
          dataURLOptions: KV
        } = VV;
        this.mutationCb = VV.mutationCb, this.mirror = VV.mirror, fV && "all" === GV && this.initCanvasMutationObserver(FV, kV, iV), fV && "number" === typeof GV && this.initCanvasFPSObserver(GV, FV, kV, iV, {
          dataURLOptions: KV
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
      initCanvasFPSObserver(VV, GV, FV, kV, iV) {
        const lV = wK(GV, FV, kV, !0),
          fV = new Map,
          KV = new qK;
        KV.onmessage = VV => {
          const {
            id: GV
          } = VV.data;
          if (fV.set(GV, !1), !("base64" in VV.data)) return;
          const {
            base64: FV,
            type: kV,
            width: iV,
            height: lV
          } = VV.data;
          this.mutationCb({
            id: GV,
            type: uf["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, iV, lV]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: FV
                  }],
                  type: kV
                }]
              }, 0, 0]
            }]
          })
        };
        const yV = 1e3 / VV;
        let IV, dV = 0;
        const XV = VV => {
          dV && VV - dV < yV || (dV = VV, (() => {
            const VV = [];
            return GV.document.querySelectorAll("canvas").forEach((GV => {
              Xf(GV, FV, kV, !0) || VV.push(GV)
            })), VV
          })().forEach((async VV => {
            var GV;
            const FV = this.mirror.getId(VV);
            if (fV.get(FV)) return;
            if (0 === VV.width || 0 === VV.height) return;
            if (fV.set(FV, !0), ["webgl", "webgl2"].includes(VV.__context)) {
              const FV = VV.getContext(VV.__context);
              !1 === (null == (GV = null == FV ? void 0 : FV.getContextAttributes()) ? void 0 : GV.preserveDrawingBuffer) && FV.clear(FV.COLOR_BUFFER_BIT)
            }
            const kV = await createImageBitmap(VV);
            KV.postMessage({
              id: FV,
              bitmap: kV,
              width: VV.width,
              height: VV.height,
              dataURLOptions: iV.dataURLOptions
            }, [kV])
          }))), IV = requestAnimationFrame(XV)
        };
        IV = requestAnimationFrame(XV), this.resetObservers = () => {
          lV(), cancelAnimationFrame(IV)
        }
      }
      initCanvasMutationObserver(VV, GV, FV) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const kV = wK(VV, GV, FV, !1),
          iV = function(VV, GV, FV, kV) {
            const iV = [],
              lV = Object.getOwnPropertyNames(GV.CanvasRenderingContext2D.prototype);
            for (const fV of lV) try {
              if ("function" !== typeof GV.CanvasRenderingContext2D.prototype[fV]) continue;
              const lV = Ql(GV.CanvasRenderingContext2D.prototype, fV, (function(iV) {
                return function() {
                  for (var lV = arguments.length, KV = new Array(lV), yV = 0; yV < lV; yV++) KV[yV] = arguments[yV];
                  return Xf(this.canvas, FV, kV, !0) || setTimeout((() => {
                    const FV = gK(KV, GV, this);
                    VV(this.canvas, {
                      type: uf["2D"],
                      property: fV,
                      args: FV
                    })
                  }), 0), iV.apply(this, KV)
                }
              }));
              iV.push(lV)
            } catch {
              const FV = ff(GV.CanvasRenderingContext2D.prototype, fV, {
                set(GV) {
                  VV(this.canvas, {
                    type: uf["2D"],
                    property: fV,
                    args: [GV],
                    setter: !0
                  })
                }
              });
              iV.push(FV)
            }
            return () => {
              iV.forEach((VV => VV()))
            }
          }(this.processMutation.bind(this), VV, GV, FV),
          lV = function(VV, GV, FV, kV) {
            const iV = [];
            return "undefined" !== typeof GV.WebGLRenderingContext && iV.push(...oK(GV.WebGLRenderingContext.prototype, uf.WebGL, VV, FV, kV, GV)), "undefined" !== typeof GV.WebGL2RenderingContext && iV.push(...oK(GV.WebGL2RenderingContext.prototype, uf.WebGL2, VV, FV, kV, GV)), () => {
              iV.forEach((VV => VV()))
            }
          }(this.processMutation.bind(this), VV, GV, FV);
        this.resetObservers = () => {
          kV(), iV(), lV()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const VV = GV => {
          this.rafStamps.latestId = GV, requestAnimationFrame(VV)
        };
        requestAnimationFrame(VV)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((VV, GV) => {
          const FV = this.mirror.getId(GV);
          this.flushPendingCanvasMutationFor(GV, FV)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(VV, GV) {
        if (this.frozen || this.locked) return;
        const FV = this.pendingCanvasMutations.get(VV);
        if (!FV || -1 === GV) return;
        const kV = FV.map((VV => {
            const {
              type: GV,
              ...FV
            } = VV;
            return FV
          })),
          {
            type: iV
          } = FV[0];
        this.mutationCb({
          id: GV,
          type: iV,
          commands: kV
        }), this.pendingCanvasMutations.delete(VV)
      }
    }
    class TK {
      constructor(VV) {
        lV(this, "trackedLinkElements", new WeakSet), lV(this, "mutationCb"), lV(this, "adoptedStyleSheetCb"), lV(this, "styleMirror", new pf), this.mutationCb = VV.mutationCb, this.adoptedStyleSheetCb = VV.adoptedStyleSheetCb
      }
      attachLinkElement(VV, GV) {
        "_cssText" in GV.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: GV.id,
            attributes: GV.attributes
          }]
        }), this.trackLinkElement(VV)
      }
      trackLinkElement(VV) {
        this.trackedLinkElements.has(VV) || (this.trackedLinkElements.add(VV), this.trackStylesheetInLinkElement(VV))
      }
      adoptStyleSheets(VV, GV) {
        if (0 === VV.length) return;
        const FV = {
            id: GV,
            styleIds: []
          },
          kV = [];
        for (const iV of VV) {
          let VV;
          this.styleMirror.has(iV) ? VV = this.styleMirror.getId(iV) : (VV = this.styleMirror.add(iV), kV.push({
            styleId: VV,
            rules: Array.from(iV.rules || CSSRule, ((VV, GV) => ({
              rule: AV(VV, iV.href),
              index: GV
            })))
          })), FV.styleIds.push(VV)
        }
        kV.length > 0 && (FV.styles = kV), this.adoptedStyleSheetCb(FV)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(VV) {}
    }
    class cK {
      constructor() {
        lV(this, "nodeMap", new WeakMap), lV(this, "active", !1)
      }
      inOtherBuffer(VV, GV) {
        const FV = this.nodeMap.get(VV);
        return FV && Array.from(FV).some((VV => VV !== GV))
      }
      add(VV, GV) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(VV, (this.nodeMap.get(VV) || new Set).add(GV))
      }
      destroy() {}
    }
    let pK, aK, BK, mK = !1;
    try {
      if (2 !== Array.from([1], (VV => 2 * VV))[0]) {
        const VV = document.createElement("iframe");
        document.body.appendChild(VV), Array.from = (null == (kV = VV.contentWindow) ? void 0 : kV.Array.from) || Array.from, document.body.removeChild(VV)
      }
    } catch (ey) {
      console.debug("Unable to override Array.from", ey)
    }
    const DK = cV();

    function CK() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: GV,
        checkoutEveryNms: FV,
        checkoutEveryNth: kV,
        blockClass: iV = "rr-block",
        blockSelector: lV = null,
        ignoreClass: fV = "rr-ignore",
        ignoreSelector: KV = null,
        maskTextClass: yV = "rr-mask",
        maskTextSelector: IV = null,
        inlineStylesheet: dV = !0,
        maskAllInputs: XV,
        maskInputOptions: MV,
        slimDOMOptions: LV,
        maskInputFn: jV,
        maskTextFn: RV,
        hooks: eV,
        packFn: gV,
        sampling: YV = {},
        dataURLOptions: wV = {},
        mousemoveWait: oV,
        recordDOM: OV = !0,
        recordCanvas: tV = !1,
        recordCrossOriginIframes: qV = !1,
        recordAfter: AV = ("DOMContentLoaded" === VV.recordAfter ? VV.recordAfter : "load"),
        userTriggeredOnInput: cV = !1,
        collectFonts: pV = !1,
        inlineImages: aV = !1,
        plugins: BV,
        keepIframeSrcFn: mV = () => !1,
        ignoreCSSAttributes: DV = new Set([]),
        errorHandler: CV
      } = VV;
      xf = CV;
      const UV = !qV || window.parent === window;
      let JV = !1;
      if (!UV) try {
        window.parent.document && (JV = !1)
      } catch (NV) {
        JV = !0
      }
      if (UV && !GV) throw new Error("emit function is required");
      if (!UV && !JV) return () => {};
      void 0 !== oV && void 0 === YV.mousemove && (YV.mousemove = oV), DK.reset();
      const EV = !0 === XV ? {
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
        } : void 0 !== MV ? MV : {
          password: !0
        },
        uV = KG(LV);
      let rV;
      ef();
      let ZV = 0;
      const WV = VV => {
        for (const GV of BV || []) GV.eventProcessor && (VV = GV.eventProcessor(VV));
        return gV && !JV && (VV = gV(VV)), VV
      };
      pK = (VV, iV) => {
        var lV;
        const fV = VV;
        if (fV.timestamp = hl(), !(null == (lV = Nf[0]) ? void 0 : lV.isFrozen()) || fV.type === Cf.FullSnapshot || fV.type === Cf.IncrementalSnapshot && fV.data.source === Uf.Mutation || Nf.forEach((VV => VV.unfreeze())), UV) null == GV || GV(WV(fV), iV);
        else if (JV) {
          const VV = {
            type: "rrweb",
            event: WV(fV),
            origin: window.location.origin,
            isCheckout: iV
          };
          window.parent.postMessage(VV, "*")
        }
        if (fV.type === Cf.FullSnapshot) rV = fV, ZV = 0;
        else if (fV.type === Cf.IncrementalSnapshot) {
          if (fV.data.source === Uf.Mutation && fV.data.isAttachIframe) return;
          ZV++;
          const VV = kV && ZV >= kV,
            GV = FV && fV.timestamp - rV.timestamp > FV;
          (VV || GV) && aK(!0)
        }
      };
      const vV = VV => {
          pK({
            type: Cf.IncrementalSnapshot,
            data: {
              source: Uf.Mutation,
              ...VV
            }
          })
        },
        SV = VV => pK({
          type: Cf.IncrementalSnapshot,
          data: {
            source: Uf.Scroll,
            ...VV
          }
        }),
        PV = VV => pK({
          type: Cf.IncrementalSnapshot,
          data: {
            source: Uf.CanvasMutation,
            ...VV
          }
        }),
        HV = new TK({
          mutationCb: vV,
          adoptedStyleSheetCb: VV => pK({
            type: Cf.IncrementalSnapshot,
            data: {
              source: Uf.AdoptedStyleSheet,
              ...VV
            }
          })
        }),
        nV = new IK({
          mirror: DK,
          mutationCb: vV,
          stylesheetManager: HV,
          recordCrossOriginIframes: qV,
          wrappedEmit: pK
        });
      for (const TV of BV || []) TV.getMirror && TV.getMirror({
        nodeMirror: DK,
        crossOriginIframeMirror: nV.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: nV.crossOriginIframeStyleMirror
      });
      const xV = new cK;
      BK = new AK({
        recordCanvas: tV,
        mutationCb: PV,
        win: window,
        blockClass: iV,
        blockSelector: lV,
        mirror: DK,
        sampling: YV.canvas,
        dataURLOptions: wV
      });
      const sV = new dK({
        mutationCb: vV,
        scrollCb: SV,
        bypassOptions: {
          blockClass: iV,
          blockSelector: lV,
          maskTextClass: yV,
          maskTextSelector: IV,
          inlineStylesheet: dV,
          maskInputOptions: EV,
          dataURLOptions: wV,
          maskTextFn: RV,
          maskInputFn: jV,
          recordCanvas: tV,
          inlineImages: aV,
          sampling: YV,
          slimDOMOptions: uV,
          iframeManager: nV,
          stylesheetManager: HV,
          canvasManager: BK,
          keepIframeSrcFn: mV,
          processedNodeManager: xV
        },
        mirror: DK
      });
      aK = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!OV) return;
        pK({
          type: Cf.Meta,
          data: {
            href: window.location.href,
            width: If(),
            height: yf()
          }
        }, VV), HV.reset(), sV.init(), Nf.forEach((VV => VV.lock()));
        const GV = function(VV, GV) {
          const {
            mirror: FV = new TV,
            blockClass: kV = "rr-block",
            blockSelector: iV = null,
            maskTextClass: lV = "rr-mask",
            maskTextSelector: fV = null,
            inlineStylesheet: KV = !0,
            inlineImages: yV = !1,
            recordCanvas: IV = !1,
            maskAllInputs: dV = !1,
            maskTextFn: XV,
            maskInputFn: MV,
            slimDOM: LV = !1,
            dataURLOptions: jV,
            preserveWhiteSpace: RV,
            onSerialize: eV,
            onIframeLoad: gV,
            iframeLoadTimeout: YV,
            onStylesheetLoad: wV,
            stylesheetLoadTimeout: oV,
            keepIframeSrcFn: OV = () => !1
          } = GV;
          return yG(VV, {
            doc: VV,
            mirror: FV,
            blockClass: kV,
            blockSelector: iV,
            maskTextClass: lV,
            maskTextSelector: fV,
            skipChild: !1,
            inlineStylesheet: KV,
            maskInputOptions: !0 === dV ? {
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
            } : !1 === dV ? {
              password: !0
            } : dV,
            maskTextFn: XV,
            maskInputFn: MV,
            slimDOMOptions: KG(LV),
            dataURLOptions: jV,
            inlineImages: yV,
            recordCanvas: IV,
            preserveWhiteSpace: RV,
            onSerialize: eV,
            onIframeLoad: gV,
            iframeLoadTimeout: YV,
            onStylesheetLoad: wV,
            stylesheetLoadTimeout: oV,
            keepIframeSrcFn: OV,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: DK,
          blockClass: iV,
          blockSelector: lV,
          maskTextClass: yV,
          maskTextSelector: IV,
          inlineStylesheet: dV,
          maskAllInputs: EV,
          maskTextFn: RV,
          maskInputFn: jV,
          slimDOM: uV,
          dataURLOptions: wV,
          recordCanvas: tV,
          inlineImages: aV,
          onSerialize: VV => {
            wf(VV, DK) && nV.addIframe(VV), of(VV, DK) && HV.trackLinkElement(VV), tf(VV) && sV.addShadowRoot(Vf.shadowRoot(VV), document)
          },
          onIframeLoad: (VV, GV) => {
            nV.attachIframe(VV, GV), sV.observeAttachShadow(VV)
          },
          onStylesheetLoad: (VV, GV) => {
            HV.attachLinkElement(VV, GV)
          },
          keepIframeSrcFn: mV
        });
        if (!GV) return console.warn("Failed to snapshot the document");
        pK({
          type: Cf.FullSnapshot,
          data: {
            node: GV,
            initialOffset: Kf(window)
          }
        }, VV), Nf.forEach((VV => VV.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && HV.adoptStyleSheets(document.adoptedStyleSheets, DK.getId(document))
      };
      try {
        const VV = [],
          GV = VV => {
            var GV;
            return sf(lK)({
              mutationCb: vV,
              mousemoveCb: (VV, GV) => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: GV,
                  positions: VV
                }
              }),
              mouseInteractionCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.MouseInteraction,
                  ...VV
                }
              }),
              scrollCb: SV,
              viewportResizeCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.ViewportResize,
                  ...VV
                }
              }),
              inputCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.Input,
                  ...VV
                }
              }),
              mediaInteractionCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.MediaInteraction,
                  ...VV
                }
              }),
              styleSheetRuleCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.StyleSheetRule,
                  ...VV
                }
              }),
              styleDeclarationCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.StyleDeclaration,
                  ...VV
                }
              }),
              canvasMutationCb: PV,
              fontCb: VV => pK({
                type: Cf.IncrementalSnapshot,
                data: {
                  source: Uf.Font,
                  ...VV
                }
              }),
              selectionCb: VV => {
                pK({
                  type: Cf.IncrementalSnapshot,
                  data: {
                    source: Uf.Selection,
                    ...VV
                  }
                })
              },
              customElementCb: VV => {
                pK({
                  type: Cf.IncrementalSnapshot,
                  data: {
                    source: Uf.CustomElement,
                    ...VV
                  }
                })
              },
              blockClass: iV,
              ignoreClass: fV,
              ignoreSelector: KV,
              maskTextClass: yV,
              maskTextSelector: IV,
              maskInputOptions: EV,
              inlineStylesheet: dV,
              sampling: YV,
              recordDOM: OV,
              recordCanvas: tV,
              inlineImages: aV,
              userTriggeredOnInput: cV,
              collectFonts: pV,
              doc: VV,
              maskInputFn: jV,
              maskTextFn: RV,
              keepIframeSrcFn: mV,
              blockSelector: lV,
              slimDOMOptions: uV,
              dataURLOptions: wV,
              mirror: DK,
              iframeManager: nV,
              stylesheetManager: HV,
              shadowDomManager: sV,
              processedNodeManager: xV,
              canvasManager: BK,
              ignoreCSSAttributes: DV,
              plugins: (null == (GV = null == BV ? void 0 : BV.filter((VV => VV.observer))) ? void 0 : GV.map((VV => ({
                observer: VV.observer,
                options: VV.options,
                callback: GV => pK({
                  type: Cf.Plugin,
                  data: {
                    plugin: VV.name,
                    payload: GV
                  }
                })
              })))) || []
            }, eV)
          };
        nV.addLoadListener((FV => {
          try {
            VV.push(GV(FV.contentDocument))
          } catch (kV) {
            console.warn(kV)
          }
        }));
        const FV = () => {
          aK(), VV.push(GV(document)), mK = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? FV() : (VV.push(Gf("DOMContentLoaded", (() => {
          pK({
            type: Cf.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === AV && FV()
        }))), VV.push(Gf("load", (() => {
          pK({
            type: Cf.Load,
            data: {}
          }), "load" === AV && FV()
        }), window))), () => {
          VV.forEach((VV => {
            try {
              VV()
            } catch (GV) {
              String(GV).toLowerCase().includes("cross-origin") || console.warn(GV)
            }
          })), xV.destroy(), mK = !1, xf = void 0
        }
      } catch (zV) {
        console.warn(zV)
      }
    }

    function UK() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in GV.documentElement.style && !0 !== VV.__forceSmoothScrollPolyfill__) return;
      const FV = VV.HTMLElement || VV.Element,
        kV = {
          scroll: VV.scroll || VV.scrollTo,
          scrollBy: VV.scrollBy,
          elementScroll: FV.prototype.scroll || KV,
          scrollIntoView: FV.prototype.scrollIntoView
        },
        iV = VV.performance && VV.performance.now ? VV.performance.now.bind(VV.performance) : Date.now;
      const lV = (fV = VV.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(fV) ? 1 : 0);
      var fV;

      function KV(VV, GV) {
        this.scrollLeft = VV, this.scrollTop = GV
      }

      function yV(VV) {
        if (null === VV || "object" !== typeof VV || void 0 === VV.behavior || "auto" === VV.behavior || "instant" === VV.behavior) return !0;
        if ("object" === typeof VV && "smooth" === VV.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + VV.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function IV(VV, GV) {
        return "Y" === GV ? VV.clientHeight + lV < VV.scrollHeight : "X" === GV ? VV.clientWidth + lV < VV.scrollWidth : void 0
      }

      function dV(GV, FV) {
        const kV = VV.getComputedStyle(GV, null)["overflow" + FV];
        return "auto" === kV || "scroll" === kV
      }

      function XV(VV) {
        const GV = IV(VV, "Y") && dV(VV, "Y"),
          FV = IV(VV, "X") && dV(VV, "X");
        return GV || FV
      }

      function MV(GV) {
        let FV, kV, lV, fV = (iV() - GV.startTime) / 468;
        var KV;
        fV = fV > 1 ? 1 : fV, KV = fV, FV = .5 * (1 - Math.cos(Math.PI * KV)), kV = GV.startX + (GV.x - GV.startX) * FV, lV = GV.startY + (GV.y - GV.startY) * FV, GV.method.call(GV.scrollable, kV, lV), kV === GV.x && lV === GV.y || VV.requestAnimationFrame(MV.bind(VV, GV))
      }

      function LV(FV, lV, fV) {
        let yV, IV, dV, XV;
        const LV = iV();
        FV === GV.body ? (yV = VV, IV = VV.scrollX || VV.pageXOffset, dV = VV.scrollY || VV.pageYOffset, XV = kV.scroll) : (yV = FV, IV = FV.scrollLeft, dV = FV.scrollTop, XV = KV), MV({
          scrollable: yV,
          method: XV,
          startTime: LV,
          startX: IV,
          startY: dV,
          x: lV,
          y: fV
        })
      }
      VV.scroll = VV.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== yV(arguments[0]) ? LV.call(VV, GV.body, void 0 !== arguments[0].left ? ~~arguments[0].left : VV.scrollX || VV.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : VV.scrollY || VV.pageYOffset) : kV.scroll.call(VV, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : VV.scrollX || VV.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : VV.scrollY || VV.pageYOffset))
      }, VV.scrollBy = function() {
        void 0 !== arguments[0] && (yV(arguments[0]) ? kV.scrollBy.call(VV, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : LV.call(VV, GV.body, ~~arguments[0].left + (VV.scrollX || VV.pageXOffset), ~~arguments[0].top + (VV.scrollY || VV.pageYOffset)))
      }, FV.prototype.scroll = FV.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === yV(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void kV.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const VV = arguments[0].left,
          GV = arguments[0].top;
        LV.call(this, this, "undefined" === typeof VV ? this.scrollLeft : ~~VV, "undefined" === typeof GV ? this.scrollTop : ~~GV)
      }, FV.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== yV(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : kV.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, FV.prototype.scrollIntoView = function() {
        if (!0 === yV(arguments[0])) return void kV.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const FV = function(VV) {
            for (; VV !== GV.body && !1 === XV(VV);) VV = VV.parentNode || VV.host;
            return VV
          }(this),
          iV = FV.getBoundingClientRect(),
          lV = this.getBoundingClientRect();
        FV !== GV.body ? (LV.call(this, FV, FV.scrollLeft + lV.left - iV.left, FV.scrollTop + lV.top - iV.top), "fixed" !== VV.getComputedStyle(FV).position && VV.scrollBy({
          left: iV.left,
          top: iV.top,
          behavior: "smooth"
        })) : VV.scrollBy({
          left: lV.left,
          top: lV.top,
          behavior: "smooth"
        })
      }
    }
    CK.addCustomEvent = (VV, GV) => {
      if (!mK) throw new Error("please add custom event after start recording");
      pK({
        type: Cf.Custom,
        data: {
          tag: VV,
          payload: GV
        }
      })
    }, CK.freezePage = () => {
      Nf.forEach((VV => VV.freeze()))
    }, CK.takeFullSnapshot = VV => {
      if (!mK) throw new Error("please take full snapshot after start recording");
      aK(VV)
    }, CK.mirror = DK;
    class JK {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          GV = arguments.length > 1 ? arguments[1] : void 0;
        lV(this, "timeOffset", 0), lV(this, "speed"), lV(this, "actions"), lV(this, "raf", null), lV(this, "lastTimestamp"), this.actions = VV, this.speed = GV.speed
      }
      addAction(VV) {
        const GV = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= VV.delay) this.actions.push(VV);
        else {
          const GV = this.findActionIndex(VV);
          this.actions.splice(GV, 0, VV)
        }
        GV && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const VV = performance.now();
        for (this.timeOffset += (VV - this.lastTimestamp) * this.speed, this.lastTimestamp = VV; this.actions.length;) {
          const VV = this.actions[0];
          if (!(this.timeOffset >= VV.delay)) break;
          this.actions.shift(), VV.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(VV) {
        this.speed = VV
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(VV) {
        let GV = 0,
          FV = this.actions.length - 1;
        for (; GV <= FV;) {
          const kV = Math.floor((GV + FV) / 2);
          if (this.actions[kV].delay < VV.delay) GV = kV + 1;
          else {
            if (!(this.actions[kV].delay > VV.delay)) return kV + 1;
            FV = kV - 1
          }
        }
        return GV
      }
    }

    function EK(VV, GV) {
      if (VV.type === Cf.IncrementalSnapshot && VV.data.source === Uf.MouseMove && VV.data.positions && VV.data.positions.length) {
        const FV = VV.data.positions[0].timeOffset,
          kV = VV.timestamp + FV;
        return VV.delay = kV - GV, kV - GV
      }
      return VV.delay = VV.timestamp - GV, VV.delay
    }

    function uK(VV, GV) {
      var FV = "function" == typeof Symbol && VV[Symbol.iterator];
      if (!FV) return VV;
      var kV, iV, lV = FV.call(VV),
        fV = [];
      try {
        for (;
          (void 0 === GV || GV-- > 0) && !(kV = lV.next()).done;) fV.push(kV.value)
      } catch (KV) {
        iV = {
          error: KV
        }
      } finally {
        try {
          kV && !kV.done && (FV = lV.return) && FV.call(lV)
        } finally {
          if (iV) throw iV.error
        }
      }
      return fV
    }
    var rK, ZK;
    (ZK = rK || (rK = {}))[ZK.NotStarted = 0] = "NotStarted", ZK[ZK.Running = 1] = "Running", ZK[ZK.Stopped = 2] = "Stopped";
    var WK = {
      type: "xstate.init"
    };

    function vK(VV) {
      return void 0 === VV ? [] : [].concat(VV)
    }

    function SK(VV) {
      return {
        type: "xstate.assign",
        assignment: VV
      }
    }

    function PK(VV, GV) {
      return "string" == typeof(VV = "string" == typeof VV && GV && GV[VV] ? GV[VV] : VV) ? {
        type: VV
      } : "function" == typeof VV ? {
        type: VV.name,
        exec: VV
      } : VV
    }

    function HK(VV) {
      return function(GV) {
        return VV === GV
      }
    }

    function nK(VV) {
      return "string" == typeof VV ? {
        type: VV
      } : VV
    }

    function xK(VV, GV) {
      return {
        value: VV,
        context: GV,
        actions: [],
        changed: !1,
        matches: HK(VV)
      }
    }

    function sK(VV, GV, FV) {
      var kV = GV,
        iV = !1;
      return [VV.filter((function(VV) {
        if ("xstate.assign" === VV.type) {
          iV = !0;
          var GV = Object.assign({}, kV);
          return "function" == typeof VV.assignment ? GV = VV.assignment(kV, FV) : Object.keys(VV.assignment).forEach((function(iV) {
            GV[iV] = "function" == typeof VV.assignment[iV] ? VV.assignment[iV](kV, FV) : VV.assignment[iV]
          })), kV = GV, !1
        }
        return !0
      })), kV, iV]
    }

    function NK(VV, GV) {
      void 0 === GV && (GV = {});
      var FV = uK(sK(vK(VV.states[VV.initial].entry).map((function(VV) {
          return PK(VV, GV.actions)
        })), VV.context, WK), 2),
        kV = FV[0],
        iV = FV[1],
        lV = {
          config: VV,
          _options: GV,
          initialState: {
            value: VV.initial,
            actions: kV,
            context: iV,
            matches: HK(VV.initial)
          },
          transition: function(GV, FV) {
            var kV, iV, fV = "string" == typeof GV ? {
                value: GV,
                context: VV.context
              } : GV,
              KV = fV.value,
              yV = fV.context,
              IV = nK(FV),
              dV = VV.states[KV];
            if (dV.on) {
              var XV = vK(dV.on[IV.type]);
              try {
                for (var MV = function(VV) {
                    var GV = "function" == typeof Symbol && Symbol.iterator,
                      FV = GV && VV[GV],
                      kV = 0;
                    if (FV) return FV.call(VV);
                    if (VV && "number" == typeof VV.length) return {
                      next: function() {
                        return VV && kV >= VV.length && (VV = void 0), {
                          value: VV && VV[kV++],
                          done: !VV
                        }
                      }
                    };
                    throw new TypeError(GV ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(XV), LV = MV.next(); !LV.done; LV = MV.next()) {
                  var jV = LV.value;
                  if (void 0 === jV) return xK(KV, yV);
                  var RV = "string" == typeof jV ? {
                      target: jV
                    } : jV,
                    eV = RV.target,
                    gV = RV.actions,
                    YV = void 0 === gV ? [] : gV,
                    wV = RV.cond,
                    oV = void 0 === wV ? function() {
                      return !0
                    } : wV,
                    OV = void 0 === eV,
                    tV = null != eV ? eV : KV,
                    qV = VV.states[tV];
                  if (oV(yV, IV)) {
                    var AV = uK(sK((OV ? vK(YV) : [].concat(dV.exit, YV, qV.entry).filter((function(VV) {
                        return VV
                      }))).map((function(VV) {
                        return PK(VV, lV._options.actions)
                      })), yV, IV), 3),
                      TV = AV[0],
                      cV = AV[1],
                      pV = AV[2],
                      aV = null != eV ? eV : KV;
                    return {
                      value: aV,
                      context: cV,
                      actions: TV,
                      changed: eV !== KV || TV.length > 0 || pV,
                      matches: HK(aV)
                    }
                  }
                }
              } catch (ZK) {
                kV = {
                  error: ZK
                }
              } finally {
                try {
                  LV && !LV.done && (iV = MV.return) && iV.call(MV)
                } finally {
                  if (kV) throw kV.error
                }
              }
            }
            return xK(KV, yV)
          }
        };
      return lV
    }
    var zK = function(VV, GV) {
      return VV.actions.forEach((function(FV) {
        var kV = FV.exec;
        return kV && kV(VV.context, GV)
      }))
    };

    function bK(VV) {
      var GV = VV.initialState,
        FV = rK.NotStarted,
        kV = new Set,
        iV = {
          _machine: VV,
          send: function(iV) {
            FV === rK.Running && (GV = VV.transition(GV, iV), zK(GV, nK(iV)), kV.forEach((function(VV) {
              return VV(GV)
            })))
          },
          subscribe: function(VV) {
            return kV.add(VV), VV(GV), {
              unsubscribe: function() {
                return kV.delete(VV)
              }
            }
          },
          start: function(kV) {
            if (kV) {
              var lV = "object" == typeof kV ? kV : {
                context: VV.config.context,
                value: kV
              };
              GV = {
                value: lV.value,
                actions: [],
                context: lV.context,
                matches: HK(lV.value)
              }
            }
            return FV = rK.Running, zK(GV, WK), iV
          },
          stop: function() {
            return FV = rK.Stopped, kV.clear(), iV
          },
          get state() {
            return GV
          },
          get status() {
            return FV
          }
        };
      return iV
    }

    function hK(VV, GV) {
      let {
        getCastFn: FV,
        applyEventsSynchronously: kV,
        emitter: iV
      } = GV;
      return bK(NK({
        id: "player",
        context: VV,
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
          castEvent: SK({
            lastPlayedEvent: (VV, GV) => "CAST_EVENT" === GV.type ? GV.payload.event : VV.lastPlayedEvent
          }),
          recordTimeOffset: SK(((VV, GV) => {
            let FV = VV.timeOffset;
            return "payload" in GV && "timeOffset" in GV.payload && (FV = GV.payload.timeOffset), {
              ...VV,
              timeOffset: FV,
              baselineTime: VV.events[0].timestamp + FV
            }
          })),
          play(VV) {
            var GV;
            const {
              timer: lV,
              events: fV,
              baselineTime: KV,
              lastPlayedEvent: yV
            } = VV;
            lV.clear();
            for (const FV of fV) EK(FV, KV);
            const IV = function(VV, GV) {
              for (let FV = VV.length - 1; FV >= 0; FV--) {
                const kV = VV[FV];
                if (kV.type === Cf.Meta && kV.timestamp <= GV) return VV.slice(FV)
              }
              return VV
            }(fV, KV);
            let dV = null == yV ? void 0 : yV.timestamp;
            (null == yV ? void 0 : yV.type) === Cf.IncrementalSnapshot && yV.data.source === Uf.MouseMove && (dV = yV.timestamp + (null == (GV = yV.data.positions[0]) ? void 0 : GV.timeOffset)), KV < (dV || 0) && iV.emit(Zf.PlayBack);
            const XV = new Array;
            for (const kV of IV)
              if (!(dV && dV < KV && (kV.timestamp <= dV || kV === yV)))
                if (kV.timestamp < KV) XV.push(kV);
                else {
                  const VV = FV(kV, !1);
                  lV.addAction({
                    doAction: () => {
                      VV()
                    },
                    delay: kV.delay
                  })
                } kV(XV), iV.emit(Zf.Flush), lV.start()
          },
          pause(VV) {
            VV.timer.clear()
          },
          resetLastPlayedEvent: SK((VV => ({
            ...VV,
            lastPlayedEvent: null
          }))),
          startLive: SK({
            baselineTime: (VV, GV) => (VV.timer.start(), "TO_LIVE" === GV.type && GV.payload.baselineTime ? GV.payload.baselineTime : Date.now())
          }),
          addEvent: SK(((VV, GV) => {
            const {
              baselineTime: kV,
              timer: iV,
              events: lV
            } = VV;
            if ("ADD_EVENT" === GV.type) {
              const {
                event: VV
              } = GV.payload;
              EK(VV, kV);
              let fV = lV.length - 1;
              if (!lV[fV] || lV[fV].timestamp <= VV.timestamp) lV.push(VV);
              else {
                let GV = -1,
                  FV = 0;
                for (; FV <= fV;) {
                  const GV = Math.floor((FV + fV) / 2);
                  lV[GV].timestamp <= VV.timestamp ? FV = GV + 1 : fV = GV - 1
                } - 1 === GV && (GV = FV), lV.splice(GV, 0, VV)
              }
              const KV = VV.timestamp < kV,
                yV = FV(VV, KV);
              KV ? yV() : iV.isActive() && iV.addAction({
                doAction: () => {
                  yV()
                },
                delay: VV.delay
              })
            }
            return {
              ...VV,
              events: lV
            }
          }))
        }
      }))
    }
    const QK = new Map;

    function Vy(VV, GV) {
      let FV = QK.get(VV);
      return FV || (FV = new Map, QK.set(VV, FV)), FV.has(GV) || FV.set(GV, []), FV.get(GV)
    }

    function Gy(VV, GV, FV) {
      return async kV => {
        if (kV && "object" === typeof kV && "rr_type" in kV) {
          if (FV && (FV.isUnchanged = !1), "ImageBitmap" === kV.rr_type && "args" in kV) {
            const iV = await Gy(VV, GV, FV)(kV.args);
            return await createImageBitmap.apply(null, iV)
          }
          if ("index" in kV) {
            if (FV || null === GV) return kV;
            const {
              rr_type: VV,
              index: iV
            } = kV;
            return Vy(GV, VV)[iV]
          }
          if ("args" in kV) {
            const {
              rr_type: iV,
              args: lV
            } = kV;
            return new(0, window[iV])(...await Promise.all(lV.map(Gy(VV, GV, FV))))
          }
          if ("base64" in kV) return function(VV) {
            var GV, FV, kV, iV, lV, fV = .75 * VV.length,
              KV = VV.length,
              yV = 0;
            "=" === VV[VV.length - 1] && (fV--, "=" === VV[VV.length - 2] && fV--);
            var IV = new ArrayBuffer(fV),
              dV = new Uint8Array(IV);
            for (GV = 0; GV < KV; GV += 4) FV = MK[VV.charCodeAt(GV)], kV = MK[VV.charCodeAt(GV + 1)], iV = MK[VV.charCodeAt(GV + 2)], lV = MK[VV.charCodeAt(GV + 3)], dV[yV++] = FV << 2 | kV >> 4, dV[yV++] = (15 & kV) << 4 | iV >> 2, dV[yV++] = (3 & iV) << 6 | 63 & lV;
            return IV
          }(kV.base64);
          if ("src" in kV) {
            const GV = VV.get(kV.src);
            if (GV) return GV;
            {
              const GV = new Image;
              return GV.src = kV.src, VV.set(kV.src, GV), GV
            }
          }
          if ("data" in kV && "Blob" === kV.rr_type) {
            const iV = await Promise.all(kV.data.map(Gy(VV, GV, FV)));
            return new Blob(iV, {
              type: kV.type
            })
          }
        } else if (Array.isArray(kV)) {
          return await Promise.all(kV.map(Gy(VV, GV, FV)))
        }
        return kV
      }
    }
    const Fy = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ky(VV) {
      let {
        mutation: GV,
        target: FV,
        type: kV,
        imageMap: iV,
        errorHandler: lV
      } = VV;
      try {
        const VV = function(VV, GV) {
          try {
            return GV === uf.WebGL ? VV.getContext("webgl") || VV.getContext("experimental-webgl") : VV.getContext("webgl2")
          } catch (FV) {
            return null
          }
        }(FV, kV);
        if (!VV) return;
        if (GV.setter) return void(VV[GV.property] = GV.args[0]);
        const lV = VV[GV.property],
          fV = await Promise.all(GV.args.map(Gy(iV, VV)));
        ! function(VV, GV) {
          if (!(null == GV ? void 0 : GV.constructor)) return;
          const {
            name: FV
          } = GV.constructor;
          if (!Fy.includes(FV)) return;
          const kV = Vy(VV, FV);
          kV.includes(GV) || kV.push(GV)
        }(VV, lV.apply(VV, fV))
      } catch (fV) {
        lV(GV, fV)
      }
    }
    async function iy(VV) {
      let {
        event: GV,
        mutation: FV,
        target: kV,
        imageMap: iV,
        canvasEventMap: lV,
        errorHandler: fV
      } = VV;
      try {
        const VV = lV.get(GV) || FV,
          KV = "commands" in VV ? VV.commands : [VV];
        if ([uf.WebGL, uf.WebGL2].includes(FV.type)) {
          for (let VV = 0; VV < KV.length; VV++) {
            const GV = KV[VV];
            await ky({
              mutation: GV,
              type: FV.type,
              target: kV,
              imageMap: iV,
              errorHandler: fV
            })
          }
          return
        }
        await async function(VV) {
          let {
            event: GV,
            mutations: FV,
            target: kV,
            imageMap: iV,
            errorHandler: lV
          } = VV;
          const fV = kV.getContext("2d");
          if (!fV) return void lV(FV[0], new Error("Canvas context is null"));
          const KV = FV.map((async VV => Promise.all(VV.args.map(Gy(iV, fV)))));
          (await Promise.all(KV)).forEach(((VV, kV) => {
            const KV = FV[kV];
            try {
              if (KV.setter) return void(fV[KV.property] = KV.args[0]);
              const FV = fV[KV.property];
              "drawImage" === KV.property && "string" === typeof KV.args[0] ? (iV.get(GV), FV.apply(fV, KV.args)) : FV.apply(fV, VV)
            } catch (yV) {
              lV(KV, yV)
            }
          }))
        }({
          event: GV,
          mutations: KV,
          target: kV,
          imageMap: iV,
          errorHandler: fV
        })
      } catch (KV) {
        fV(FV, KV)
      }
    }
    class ly {
      constructor(VV) {
        lV(this, "mediaMap", new Map), lV(this, "warn"), lV(this, "service"), lV(this, "speedService"), lV(this, "emitter"), lV(this, "getCurrentTime"), lV(this, "metadataCallbackMap", new Map), this.warn = VV.warn, this.service = VV.service, this.speedService = VV.speedService, this.emitter = VV.emitter, this.getCurrentTime = VV.getCurrentTime, this.emitter.on(Zf.Start, this.start.bind(this)), this.emitter.on(Zf.SkipStart, this.start.bind(this)), this.emitter.on(Zf.Pause, this.pause.bind(this)), this.emitter.on(Zf.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((GV, FV) => {
          this.syncTargetWithState(FV), VV.pause && FV.pause()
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
      seekTo(VV) {
        let {
          time: GV,
          target: FV,
          mediaState: kV
        } = VV;
        if (kV.isPlaying) {
          const VV = (GV - kV.lastInteractionTimeOffset) / 1e3 * kV.playbackRate,
            iV = "duration" in FV && FV.duration;
          if (Number.isNaN(iV)) return void this.waitForMetadata(FV);
          let lV = kV.currentTimeAtLastInteraction + VV;
          FV.loop && !1 !== iV && (lV %= iV), FV.currentTime = lV
        } else FV.pause(), FV.currentTime = kV.currentTimeAtLastInteraction
      }
      waitForMetadata(VV) {
        if (this.metadataCallbackMap.has(VV)) return;
        if (!("addEventListener" in VV)) return;
        const GV = () => {
          this.metadataCallbackMap.delete(VV);
          const GV = this.mediaMap.get(VV);
          GV && this.seekTo({
            time: this.getCurrentTime(),
            target: VV,
            mediaState: GV
          })
        };
        this.metadataCallbackMap.set(VV, GV), VV.addEventListener("loadedmetadata", GV, {
          once: !0
        })
      }
      getMediaStateFromMutation(VV) {
        let {
          target: GV,
          timeOffset: FV,
          mutation: kV
        } = VV;
        const iV = this.mediaMap.get(GV),
          {
            type: lV,
            playbackRate: fV,
            currentTime: KV,
            muted: yV,
            volume: IV,
            loop: dV
          } = kV;
        return {
          isPlaying: lV === rf.Play || lV !== rf.Pause && ((null == iV ? void 0 : iV.isPlaying) || null !== GV.getAttribute("autoplay")),
          currentTimeAtLastInteraction: KV ?? (null == iV ? void 0 : iV.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: FV,
          playbackRate: fV ?? (null == iV ? void 0 : iV.playbackRate) ?? 1,
          volume: IV ?? (null == iV ? void 0 : iV.volume) ?? 1,
          muted: yV ?? (null == iV ? void 0 : iV.muted) ?? null === GV.getAttribute("muted"),
          loop: dV ?? (null == iV ? void 0 : iV.loop) ?? null === GV.getAttribute("loop")
        }
      }
      syncTargetWithState(VV) {
        const GV = this.mediaMap.get(VV);
        if (!GV) return;
        const {
          muted: FV,
          loop: kV,
          volume: iV,
          isPlaying: lV
        } = GV, fV = this.service.state.matches("paused"), KV = GV.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: VV,
            mediaState: GV
          }), VV.volume !== iV && (VV.volume = iV), VV.muted = FV, VV.loop = kV, VV.playbackRate !== KV && (VV.playbackRate = KV), lV && !fV ? VV.play() : VV.pause()
        } catch (yV) {
          this.warn(`Failed to replay media interactions: ${yV.message||yV}`)
        }
      }
      addMediaElements(VV, GV, FV) {
        if (!["AUDIO", "VIDEO"].includes(VV.nodeName)) return;
        const kV = VV,
          iV = FV.getMeta(kV);
        if (!iV || !("attributes" in iV)) return;
        const lV = this.service.state.matches("paused"),
          fV = iV.attributes;
        let KV = !1;
        KV = fV.rr_mediaState ? "played" === fV.rr_mediaState : null !== kV.getAttribute("autoplay"), KV && lV && kV.pause();
        let yV = 1;
        "number" === typeof fV.rr_mediaPlaybackRate && (yV = fV.rr_mediaPlaybackRate);
        let IV = !1;
        IV = "boolean" === typeof fV.rr_mediaMuted ? fV.rr_mediaMuted : null !== kV.getAttribute("muted");
        let dV = !1;
        dV = "boolean" === typeof fV.rr_mediaLoop ? fV.rr_mediaLoop : null !== kV.getAttribute("loop");
        let XV = 1;
        "number" === typeof fV.rr_mediaVolume && (XV = fV.rr_mediaVolume);
        let MV = 0;
        "number" === typeof fV.rr_mediaCurrentTime && (MV = fV.rr_mediaCurrentTime), this.mediaMap.set(kV, {
          isPlaying: KV,
          currentTimeAtLastInteraction: MV,
          lastInteractionTimeOffset: GV,
          playbackRate: yV,
          volume: XV,
          muted: IV,
          loop: dV
        }), this.syncTargetWithState(kV)
      }
      mediaMutation(VV) {
        let {
          target: GV,
          timeOffset: FV,
          mutation: kV
        } = VV;
        this.mediaMap.set(GV, this.getMediaStateFromMutation({
          target: GV,
          timeOffset: FV,
          mutation: kV
        })), this.syncTargetWithState(GV)
      }
      isSupportedMediaElement(VV) {
        return ["AUDIO", "VIDEO"].includes(VV.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function fy(VV, GV) {
      if ("DIALOG" !== VV.nodeName || VV instanceof kl) return;
      const FV = VV,
        kV = FV.open,
        iV = kV && FV.matches("dialog:modal"),
        lV = FV.getAttribute("rr_open_mode"),
        fV = "string" === typeof(null == GV ? void 0 : GV.attributes.open) || "string" === typeof FV.getAttribute("open"),
        KV = "modal" === lV;
      kV && !(iV && "non-modal" === lV || !iV && KV) || (FV.isConnected ? (kV && FV.close(), fV && (KV ? FV.showModal() : FV.show())) : console.warn("dialog is not attached to the dom", FV))
    }

    function Ky(VV, GV) {
      if ("DIALOG" !== VV.nodeName || VV instanceof kl) return;
      const FV = VV;
      FV.isConnected ? null === GV.attributes.open && (FV.removeAttribute("open"), FV.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", FV)
    }
    const yy = function(VV) {
        return {
          all: VV = VV || new Map,
          on: function(GV, FV) {
            var kV = VV.get(GV);
            kV ? kV.push(FV) : VV.set(GV, [FV])
          },
          off: function(GV, FV) {
            var kV = VV.get(GV);
            kV && (FV ? kV.splice(kV.indexOf(FV) >>> 0, 1) : VV.set(GV, []))
          },
          emit: function(GV, FV) {
            var kV = VV.get(GV);
            kV && kV.slice().map((function(VV) {
              VV(FV)
            })), (kV = VV.get("*")) && kV.slice().map((function(VV) {
              VV(GV, FV)
            }))
          }
        }
      },
      Iy = "[replayer]",
      dy = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Xy(VV) {
      return VV.type == Cf.IncrementalSnapshot && (VV.data.source == Uf.TouchMove || VV.data.source == Uf.MouseInteraction && VV.data.type == Jf.TouchStart)
    }
    class My {
      constructor(VV, GV) {
        var FV = this;
        if (lV(this, "wrapper"), lV(this, "iframe"), lV(this, "UNSAFE_replayCanvas", !1), lV(this, "service"), lV(this, "speedService"), lV(this, "config"), lV(this, "usingVirtualDom", !1), lV(this, "virtualDom", new Tl), lV(this, "mouse"), lV(this, "mouseTail", null), lV(this, "tailPositions", []), lV(this, "emitter", yy()), lV(this, "nextUserInteractionEvent"), lV(this, "legacy_missingNodeRetryMap", {}), lV(this, "cache", bF()), lV(this, "imageMap", new Map), lV(this, "canvasEventMap", new Map), lV(this, "mirror", cV()), lV(this, "styleMirror", new pf), lV(this, "mediaManager"), lV(this, "firstFullSnapshot", null), lV(this, "newDocumentQueue", []), lV(this, "mousePos", null), lV(this, "touchActive", null), lV(this, "lastMouseDownEvent", null), lV(this, "lastHoveredRootNode"), lV(this, "lastSelectionData", null), lV(this, "constructedStyleMutations", []), lV(this, "adoptedStyleSheets", []), lV(this, "handleResize", (VV => {
            this.iframe.style.display = "inherit";
            for (const GV of [this.mouseTail, this.iframe]) GV && (GV.setAttribute("width", String(VV.width)), GV.setAttribute("height", String(VV.height)))
          })), lV(this, "applyEventsSynchronously", (VV => {
            for (const GV of VV) {
              switch (GV.type) {
                case Cf.DomContentLoaded:
                case Cf.Load:
                  continue;
                case Cf.FullSnapshot:
                case Cf.Meta:
                case Cf.Plugin:
                case Cf.IncrementalSnapshot:
              }
              this.getCastFn(GV, !0)()
            }
          })), lV(this, "getCastFn", (function(VV) {
            let GV, kV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (VV.type) {
              case Cf.DomContentLoaded:
              case Cf.Load:
                break;
              case Cf.Custom:
                GV = () => {
                  FV.emitter.emit(Zf.CustomEvent, VV)
                };
                break;
              case Cf.Meta:
                GV = () => FV.emitter.emit(Zf.Resize, {
                  width: VV.data.width,
                  height: VV.data.height
                });
                break;
              case Cf.FullSnapshot:
                GV = () => {
                  var GV;
                  if (FV.firstFullSnapshot) {
                    if (FV.firstFullSnapshot === VV) return void(FV.firstFullSnapshot = !0)
                  } else FV.firstFullSnapshot = !0;
                  FV.mediaManager.reset(), FV.styleMirror.reset(), FV.rebuildFullSnapshot(VV, kV), null == (GV = FV.iframe.contentWindow) || GV.scrollTo(VV.data.initialOffset)
                };
                break;
              case Cf.IncrementalSnapshot:
                GV = () => {
                  if (FV.applyIncremental(VV, kV), !kV && (VV === FV.nextUserInteractionEvent && (FV.nextUserInteractionEvent = null, FV.backToNormal()), FV.config.skipInactive && !FV.nextUserInteractionEvent)) {
                    for (const GV of FV.service.state.context.events)
                      if (!(GV.timestamp <= VV.timestamp) && FV.isUserInteraction(GV)) {
                        GV.delay - VV.delay > FV.config.inactivePeriodThreshold * FV.speedService.state.context.timer.speed && (FV.nextUserInteractionEvent = GV);
                        break
                      } if (FV.nextUserInteractionEvent) {
                      const GV = FV.nextUserInteractionEvent.delay - VV.delay,
                        kV = {
                          speed: Math.min(Math.round(GV / 5e3), FV.config.maxSpeed)
                        };
                      FV.speedService.send({
                        type: "FAST_FORWARD",
                        payload: kV
                      }), FV.emitter.emit(Zf.SkipStart, kV)
                    }
                  }
                }
            }
            return () => {
              GV && GV();
              for (const GV of FV.config.plugins || []) GV.handler && GV.handler(VV, kV, {
                replayer: FV
              });
              FV.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: VV
                }
              });
              const iV = FV.service.state.context.events.length - 1;
              if (!FV.config.liveMode && VV === FV.service.state.context.events[iV]) {
                const GV = () => {
                  iV < FV.service.state.context.events.length - 1 || (FV.backToNormal(), FV.service.send("END"), FV.emitter.emit(Zf.Finish))
                };
                let kV = 50;
                VV.type === Cf.IncrementalSnapshot && VV.data.source === Uf.MouseMove && VV.data.positions.length && (kV += Math.max(0, -VV.data.positions[0].timeOffset)), setTimeout(GV, kV)
              }
              FV.emitter.emit(Zf.EventCast, VV)
            }
          })), !(null == GV ? void 0 : GV.liveMode) && VV.length < 2) throw new Error("Replayer need at least 2 events.");
        const kV = {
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
          mouseTail: dy,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, kV, GV), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Zf.Resize, this.handleResize), this.setupDom();
        for (const lV of this.config.plugins || []) lV.getMirror && lV.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Zf.Flush, (() => {
          if (this.usingVirtualDom) {
            const FV = {
              mirror: this.mirror,
              applyCanvas: (VV, GV, FV) => {
                iy({
                  event: VV,
                  mutation: GV,
                  target: FV,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (VV, GV) => {
                VV.source === Uf.StyleSheetRule ? this.applyStyleSheetRule(VV, GV) : VV.source === Uf.StyleDeclaration && this.applyStyleDeclaration(VV, GV)
              },
              afterAppend: (VV, GV) => {
                for (const FV of this.config.plugins || []) FV.onBuild && FV.onBuild(VV, {
                  id: GV,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              ol(this.iframe.contentDocument, this.virtualDom, FV, this.virtualDom.mirror)
            } catch (VV) {
              this.warn(VV)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const VV in this.legacy_missingNodeRetryMap) try {
                const GV = this.legacy_missingNodeRetryMap[VV],
                  kV = tl(GV.node, this.mirror, this.virtualDom.mirror);
                ol(kV, GV.node, FV, this.virtualDom.mirror), GV.node = kV
              } catch (GV) {
                this.warn(GV)
              }
            this.constructedStyleMutations.forEach((VV => {
              this.applyStyleSheetMutation(VV)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((VV => {
              this.applyAdoptedStyleSheet(VV)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [VV, GV] = this.lastMouseDownEvent;
            VV.dispatchEvent(GV)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Zf.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const iV = new JK([], {
          speed: this.config.speed
        });
        this.service = hK({
          events: VV.map((VV => GV && GV.unpackFn ? GV.unpackFn(VV) : VV)).sort(((VV, GV) => VV.timestamp - GV.timestamp)),
          timer: iV,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((VV => {
          this.emitter.emit(Zf.StateChange, {
            player: VV
          })
        })), this.speedService = bK(NK({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: iV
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
            setSpeed: (VV, GV) => {
              "payload" in GV && VV.timer.setSpeed(GV.payload.speed)
            },
            recordSpeed: SK({
              normalSpeed: VV => VV.timer.speed
            }),
            restoreSpeed: VV => {
              VV.timer.setSpeed(VV.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((VV => {
          this.emitter.emit(Zf.StateChange, {
            speed: VV
          })
        })), this.mediaManager = new ly({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const fV = this.service.state.context.events.find((VV => VV.type === Cf.Meta)),
          KV = this.service.state.context.events.find((VV => VV.type === Cf.FullSnapshot));
        if (fV) {
          const {
            width: VV,
            height: GV
          } = fV.data;
          setTimeout((() => {
            this.emitter.emit(Zf.Resize, {
              width: VV,
              height: GV
            })
          }), 0)
        }
        KV && setTimeout((() => {
          var VV;
          this.firstFullSnapshot || (this.firstFullSnapshot = KV, this.rebuildFullSnapshot(KV), null == (VV = this.iframe.contentWindow) || VV.scrollTo(KV.data.initialOffset))
        }), 1), this.service.state.context.events.find(Xy) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(VV, GV) {
        return this.emitter.on(VV, GV), this
      }
      off(VV, GV) {
        return this.emitter.off(VV, GV), this
      }
      setConfig(VV) {
        Object.keys(VV).forEach((GV => {
          VV[GV], this.config[GV] = VV[GV]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof VV.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: VV.speed
          }
        }), "undefined" !== typeof VV.mouseTail && (!1 === VV.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const VV = this.service.state.context.events[0],
          GV = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: VV.timestamp,
          endTime: GV.timestamp,
          totalTime: GV.timestamp - VV.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: VV,
          events: GV
        } = this.service.state.context;
        return VV - GV[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var GV, FV;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: VV
          }
        }), null == (FV = null == (GV = this.iframe.contentDocument) ? void 0 : GV.getElementsByTagName("html")[0]) || FV.classList.remove("rrweb-paused"), this.emitter.emit(Zf.Start)
      }
      pause(VV) {
        var GV, FV;
        void 0 === VV && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof VV && (this.play(VV), this.service.send({
          type: "PAUSE"
        })), null == (FV = null == (GV = this.iframe.contentDocument) ? void 0 : GV.getElementsByTagName("html")[0]) || FV.classList.add("rrweb-paused"), this.emitter.emit(Zf.Pause)
      }
      resume() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(VV), this.emitter.emit(Zf.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Zf.Destroy)
      }
      startLive(VV) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: VV
          }
        })
      }
      addEvent(VV) {
        const GV = this.config.unpackFn ? this.config.unpackFn(VV) : VV;
        Xy(GV) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: GV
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
        this.cache = bF()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(VV) {
          var GV;
          if (!VV.root.isConnected) throw new Error(hF);
          const FV = VV.root.ownerDocument.createElement("iframe");
          for (const [iV, lV] of Object.entries(VV.iframeAttributes || {})) "sandbox" !== iV && FV.setAttribute(iV, lV);
          FV.setAttribute("sandbox", "allow-same-origin"), VV.root.appendChild(FV);
          const kV = FV.contentDocument;
          if (!kV || !FV.contentWindow) throw null == (GV = FV.parentNode) || GV.removeChild(FV), new Error(hF);
          return QF.add(kV), FV
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (UK(this.iframe.contentWindow, this.iframe.contentDocument), ef(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const FV = [],
          kV = new Set,
          iV = (GV, iV) => {
            if ("DIALOG" === GV.nodeName && kV.add(GV), this.collectIframeAndAttachDocument(FV, GV), this.mediaManager.isSupportedMediaElement(GV)) {
              const {
                events: FV
              } = this.service.state.context;
              this.mediaManager.addMediaElements(GV, VV.timestamp - FV[0].timestamp, this.mirror)
            }
            for (const VV of this.config.plugins || []) VV.onBuild && VV.onBuild(GV, {
              id: iV,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), ik(VV.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: iV,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), iV(this.iframe.contentDocument, VV.data.node.id);
        for (const {
            mutationInQueue: KV,
            builtNode: yV
          }
          of FV) this.attachDocumentToIframe(KV, yV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== KV));
        const {
          documentElement: lV,
          head: fV
        } = this.iframe.contentDocument;
        this.insertStyleRules(lV, fV), kV.forEach((VV => fy(VV))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Zf.FullsnapshotRebuilded, VV), GV || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(VV, GV) {
        var FV;
        const kV = (iV = this.config.blockClass, [`.${iV} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var iV;
        if (this.config.pauseAnimation && kV.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), kV.length)
          if (this.usingVirtualDom) {
            const FV = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(FV, Wl(FV, this.virtualDom.unserializedId)), VV.insertBefore(FV, GV), FV.rules.push({
              source: Uf.StyleSheetRule,
              adds: kV.map(((VV, GV) => ({
                rule: VV,
                index: GV
              })))
            })
          } else {
            const iV = document.createElement("style");
            VV.insertBefore(iV, GV);
            for (let VV = 0; VV < kV.length; VV++) null == (FV = iV.sheet) || FV.insertRule(kV[VV], VV)
          }
      }
      attachDocumentToIframe(VV, GV) {
        const FV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          kV = [],
          iV = new Set,
          lV = (VV, lV) => {
            "DIALOG" === VV.nodeName && iV.add(VV), this.collectIframeAndAttachDocument(kV, VV);
            const fV = FV.getMeta(VV);
            if ((null == fV ? void 0 : fV.type) === Wf.Element && "HTML" === (null == fV ? void 0 : fV.tagName.toUpperCase())) {
              const {
                documentElement: VV,
                head: FV
              } = GV.contentDocument;
              this.insertStyleRules(VV, FV)
            }
            if (!this.usingVirtualDom)
              for (const GV of this.config.plugins || []) GV.onBuild && GV.onBuild(VV, {
                id: lV,
                replayer: this
              })
          };
        kk(VV.node, {
          doc: GV.contentDocument,
          mirror: FV,
          hackCss: !0,
          skipChild: !1,
          afterAppend: lV,
          cache: this.cache
        }), lV(GV.contentDocument, VV.node.id);
        for (const {
            mutationInQueue: fV,
            builtNode: KV
          }
          of kV) this.attachDocumentToIframe(fV, KV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== fV));
        iV.forEach((VV => fy(VV)))
      }
      collectIframeAndAttachDocument(VV, GV) {
        if (wf(GV, this.mirror)) {
          const FV = this.newDocumentQueue.find((VV => VV.parentId === this.mirror.getId(GV)));
          FV && VV.push({
            mutationInQueue: FV,
            builtNode: GV
          })
        }
      }
      waitForStylesheetLoad() {
        var VV;
        const GV = null == (VV = this.iframe.contentDocument) ? void 0 : VV.head;
        if (GV) {
          const VV = new Set;
          let FV, kV = this.service.state;
          const iV = () => {
            kV = this.service.state
          };
          this.emitter.on(Zf.Start, iV), this.emitter.on(Zf.Pause, iV);
          const lV = () => {
            this.emitter.off(Zf.Start, iV), this.emitter.off(Zf.Pause, iV)
          };
          GV.querySelectorAll('link[rel="stylesheet"]').forEach((GV => {
            GV.sheet || (VV.add(GV), GV.addEventListener("load", (() => {
              VV.delete(GV), 0 === VV.size && -1 !== FV && (kV.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Zf.LoadStylesheetEnd), FV && clearTimeout(FV), lV())
            })))
          })), VV.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Zf.LoadStylesheetStart), FV = setTimeout((() => {
            kV.matches("playing") && this.play(this.getCurrentTime()), FV = -1, lV()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const VV = [];
        for (const GV of this.service.state.context.events)
          if (GV.type === Cf.IncrementalSnapshot && GV.data.source === Uf.CanvasMutation) {
            VV.push(this.deserializeAndPreloadCanvasEvents(GV.data, GV));
            ("commands" in GV.data ? GV.data.commands : [GV.data]).forEach((VV => {
              this.preloadImages(VV, GV)
            }))
          } return Promise.all(VV)
      }
      preloadImages(VV, GV) {
        if ("drawImage" === VV.property && "string" === typeof VV.args[0] && !this.imageMap.has(GV)) {
          const VV = document.createElement("canvas"),
            GV = VV.getContext("2d"),
            FV = null == GV ? void 0 : GV.createImageData(VV.width, VV.height);
          null == GV || GV.putImageData(FV, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(VV, GV) {
        if (!this.canvasEventMap.has(GV)) {
          const FV = {
            isUnchanged: !0
          };
          if ("commands" in VV) {
            const kV = await Promise.all(VV.commands.map((async VV => {
              const GV = await Promise.all(VV.args.map(Gy(this.imageMap, null, FV)));
              return {
                ...VV,
                args: GV
              }
            })));
            !1 === FV.isUnchanged && this.canvasEventMap.set(GV, {
              ...VV,
              commands: kV
            })
          } else {
            const kV = await Promise.all(VV.args.map(Gy(this.imageMap, null, FV)));
            !1 === FV.isUnchanged && this.canvasEventMap.set(GV, {
              ...VV,
              args: kV
            })
          }
        }
      }
      applyIncremental(VV, GV) {
        var FV, kV, iV;
        const {
          data: lV
        } = VV;
        switch (lV.source) {
          case Uf.Mutation:
            try {
              this.applyMutation(lV, GV)
            } catch (fV) {
              this.warn(`Exception in mutation ${fV.message||fV}`, lV)
            }
            break;
          case Uf.Drag:
          case Uf.TouchMove:
          case Uf.MouseMove:
            if (GV) {
              const VV = lV.positions[lV.positions.length - 1];
              this.mousePos = {
                x: VV.x,
                y: VV.y,
                id: VV.id,
                debugData: lV
              }
            } else lV.positions.forEach((FV => {
              const kV = {
                doAction: () => {
                  this.moveAndHover(FV.x, FV.y, FV.id, GV, lV)
                },
                delay: FV.timeOffset + VV.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(kV)
            })), this.timer.addAction({
              doAction() {},
              delay: VV.delay - (null == (FV = lV.positions[0]) ? void 0 : FV.timeOffset)
            });
            break;
          case Uf.MouseInteraction: {
            if (-1 === lV.id) break;
            const VV = new Event(aV(Jf[lV.type])),
              FV = this.mirror.QJ(lV.id);
            if (!FV) return this.debugNodeNotFound(lV, lV.id);
            this.emitter.emit(Zf.MouseInteraction, {
              type: lV.type,
              target: FV
            });
            const {
              triggerFocus: kV
            } = this.config;
            switch (lV.type) {
              case Jf.Blur:
                "blur" in FV && FV.blur();
                break;
              case Jf.Focus:
                kV && FV.focus && FV.focus({
                  preventScroll: !0
                });
                break;
              case Jf.Click:
              case Jf.TouchStart:
              case Jf.TouchEnd:
              case Jf.MouseDown:
              case Jf.MouseUp:
                GV ? (lV.type === Jf.TouchStart ? this.touchActive = !0 : lV.type === Jf.TouchEnd && (this.touchActive = !1), lV.type === Jf.MouseDown ? this.lastMouseDownEvent = [FV, VV] : lV.type === Jf.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: lV.x || 0,
                  y: lV.y || 0,
                  id: lV.id,
                  debugData: lV
                }) : (lV.type === Jf.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(lV.x || 0, lV.y || 0, lV.id, GV, lV), lV.type === Jf.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : lV.type === Jf.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : lV.type === Jf.TouchEnd ? this.mouse.classList.remove("touch-active") : FV.dispatchEvent(VV));
                break;
              case Jf.TouchCancel:
                GV ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                FV.dispatchEvent(VV)
            }
            break
          }
          case Uf.Scroll:
            if (-1 === lV.id) break;
            if (this.usingVirtualDom) {
              const VV = this.virtualDom.mirror.QJ(lV.id);
              if (!VV) return this.debugNodeNotFound(lV, lV.id);
              VV.scrollData = lV;
              break
            }
            this.applyScroll(lV, GV);
            break;
          case Uf.ViewportResize:
            this.emitter.emit(Zf.Resize, {
              width: lV.width,
              height: lV.height
            });
            break;
          case Uf.Input:
            if (-1 === lV.id) break;
            if (this.usingVirtualDom) {
              const VV = this.virtualDom.mirror.QJ(lV.id);
              if (!VV) return this.debugNodeNotFound(lV, lV.id);
              VV.inputData = lV;
              break
            }
            this.applyInput(lV);
            break;
          case Uf.MediaInteraction: {
            const GV = this.usingVirtualDom ? this.virtualDom.mirror.QJ(lV.id) : this.mirror.QJ(lV.id);
            if (!GV) return this.debugNodeNotFound(lV, lV.id);
            const FV = GV,
              {
                events: kV
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: FV,
              timeOffset: VV.timestamp - kV[0].timestamp,
              mutation: lV
            });
            break
          }
          case Uf.StyleSheetRule:
          case Uf.StyleDeclaration:
            this.usingVirtualDom ? lV.styleId ? this.constructedStyleMutations.push(lV) : lV.id && (null == (kV = this.virtualDom.mirror.QJ(lV.id)) || kV.rules.push(lV)) : this.applyStyleSheetMutation(lV);
            break;
          case Uf.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const GV = this.virtualDom.mirror.QJ(lV.id);
              if (!GV) return this.debugNodeNotFound(lV, lV.id);
              GV.canvasMutations.push({
                event: VV,
                mutation: lV
              })
            } else {
              const GV = this.mirror.QJ(lV.id);
              if (!GV) return this.debugNodeNotFound(lV, lV.id);
              iy({
                event: VV,
                mutation: lV,
                target: GV,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Uf.Font:
            try {
              const VV = new FontFace(lV.family, lV.buffer ? new Uint8Array(JSON.parse(lV.fontSource)) : lV.fontSource, lV.descriptors);
              null == (iV = this.iframe.contentDocument) || iV.fonts.add(VV)
            } catch (fV) {
              this.warn(fV)
            }
            break;
          case Uf.Selection:
            if (GV) {
              this.lastSelectionData = lV;
              break
            }
            this.applySelection(lV);
            break;
          case Uf.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(lV) : this.applyAdoptedStyleSheet(lV)
        }
      }
      applyMutation(VV, GV) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && GV && (this.usingVirtualDom = !0, rl(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const yV in this.legacy_missingNodeRetryMap) try {
            const VV = this.legacy_missingNodeRetryMap[yV],
              GV = ul(VV.node, this.virtualDom, this.mirror);
            GV && (VV.node = GV)
          } catch (KV) {
            this.warn(KV)
          }
        const FV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        VV.removes = VV.removes.filter((GV => !!FV.QJ(GV.id) || (this.warnNodeNotFound(VV, GV.id), !1))), VV.removes.forEach((GV => {
          var kV;
          const iV = FV.QJ(GV.id);
          if (!iV) return;
          let lV = FV.QJ(GV.parentId);
          if (!lV) return this.warnNodeNotFound(VV, GV.parentId);
          if (GV.isShadow && tf(lV) && (lV = lV.shadowRoot), FV.removeNodeFromMap(iV), lV) try {
            lV.removeChild(iV), this.usingVirtualDom && "#text" === iV.nodeName && "STYLE" === lV.nodeName && (null == (kV = lV.rules) ? void 0 : kV.length) > 0 && (lV.rules = [])
          } catch (KV) {
            if (!(KV instanceof DOMException)) throw KV;
            this.warn("parent could not remove child in mutation", lV, iV, VV)
          }
        }));
        const kV = {
            ...this.legacy_missingNodeRetryMap
          },
          iV = [],
          lV = VV => {
            var GV, lV;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let fV = FV.QJ(VV.parentId);
            if (!fV) return VV.node.type === Wf.Document ? this.newDocumentQueue.push(VV) : iV.push(VV);
            VV.node.isShadow && (tf(fV) || fV.attachShadow({
              mode: "open"
            }), fV = fV.shadowRoot);
            let KV = null,
              yV = null;
            if (VV.previousId && (KV = FV.QJ(VV.previousId)), VV.nextId && (yV = FV.QJ(VV.nextId)), (VV => {
                let GV = null;
                return VV.nextId && (GV = FV.QJ(VV.nextId)), null !== VV.nextId && void 0 !== VV.nextId && -1 !== VV.nextId && !GV
              })(VV)) return iV.push(VV);
            if (VV.node.rootId && !FV.QJ(VV.node.rootId)) return;
            const IV = VV.node.rootId ? FV.QJ(VV.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (wf(fV, FV)) return void this.attachDocumentToIframe(VV, fV);
            const dV = (VV, GV) => {
                if (!this.usingVirtualDom) {
                  fy(VV);
                  for (const FV of this.config.plugins || []) FV.onBuild && FV.onBuild(VV, {
                    id: GV,
                    replayer: this
                  })
                }
              },
              XV = kk(VV.node, {
                doc: IV,
                mirror: FV,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: dV
              });
            if (-1 === VV.previousId || -1 === VV.nextId) return void(kV[VV.node.id] = {
              node: XV,
              mutation: VV
            });
            const MV = FV.getMeta(fV);
            if (MV && MV.type === Wf.Element && VV.node.type === Wf.Text) {
              const VV = Array.isArray(fV.childNodes) ? fV.childNodes : Array.from(fV.childNodes);
              if ("textarea" === MV.tagName)
                for (const GV of VV) GV.nodeType === fV.TEXT_NODE && fV.removeChild(GV);
              else if ("style" === MV.tagName && 1 === VV.length)
                for (const GV of VV) GV.nodeType !== fV.TEXT_NODE || FV.hasNode(GV) || (XV.textContent = GV.textContent, fV.removeChild(GV))
            } else if ((null == MV ? void 0 : MV.type) === Wf.Document) {
              const FV = fV;
              VV.node.type === Wf.DocumentType && (null == (GV = FV.childNodes[0]) ? void 0 : GV.nodeType) === Node.DOCUMENT_TYPE_NODE && FV.removeChild(FV.childNodes[0]), "HTML" === XV.nodeName && FV.documentElement && FV.removeChild(FV.documentElement)
            }
            if (KV && KV.nextSibling && KV.nextSibling.parentNode ? fV.insertBefore(XV, KV.nextSibling) : yV && yV.parentNode ? fV.contains(yV) ? fV.insertBefore(XV, yV) : fV.insertBefore(XV, null) : fV.appendChild(XV), dV(XV, VV.node.id), this.usingVirtualDom && "#text" === XV.nodeName && "STYLE" === fV.nodeName && (null == (lV = fV.rules) ? void 0 : lV.length) > 0 && (fV.rules = []), wf(XV, this.mirror)) {
              const VV = this.mirror.getId(XV),
                GV = this.newDocumentQueue.find((GV => GV.parentId === VV));
              GV && (this.attachDocumentToIframe(GV, XV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== GV)))
            }(VV.previousId || VV.nextId) && this.legacy_resolveMissingNode(kV, fV, XV, VV)
          };
        VV.adds.forEach((VV => {
          lV(VV)
        }));
        const fV = Date.now();
        for (; iV.length;) {
          const VV = gf(iV);
          if (iV.length = 0, Date.now() - fV > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", VV);
            break
          }
          for (const GV of VV) {
            FV.QJ(GV.value.parentId) ? Yf(GV, (VV => {
              lV(VV)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", GV)
          }
        }
        Object.keys(kV).length && Object.assign(this.legacy_missingNodeRetryMap, kV), Tf(VV.texts).forEach((GV => {
          var kV;
          const iV = FV.QJ(GV.id);
          if (!iV) {
            if (VV.removes.find((VV => VV.id === GV.id))) return;
            return this.warnNodeNotFound(VV, GV.id)
          }
          const lV = iV.parentElement;
          if (GV.value && lV && "STYLE" === lV.tagName ? iV.textContent = zF(GV.value, this.cache) : iV.textContent = GV.value, this.usingVirtualDom) {
            const VV = iV.parentNode;
            (null == (kV = null == VV ? void 0 : VV.rules) ? void 0 : kV.length) > 0 && (VV.rules = [])
          }
        })), VV.attributes.forEach((GV => {
          var kV;
          const iV = FV.QJ(GV.id);
          if (!iV) {
            if (VV.removes.find((VV => VV.id === GV.id))) return;
            return this.warnNodeNotFound(VV, GV.id)
          }
          for (const VV in GV.attributes)
            if ("string" === typeof VV) {
              const fV = GV.attributes[VV];
              if (null === fV) iV.removeAttribute(VV), "open" === VV && Ky(iV, GV);
              else if ("string" === typeof fV) try {
                if ("_cssText" === VV && ("LINK" === iV.nodeName || "STYLE" === iV.nodeName)) try {
                  const VV = FV.getMeta(iV),
                    kV = kk({
                      ...VV,
                      attributes: {
                        ...VV.attributes,
                        ...GV.attributes
                      }
                    }, {
                      doc: iV.ownerDocument,
                      mirror: FV,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(VV.attributes, GV.attributes);
                  const lV = iV.nextSibling,
                    fV = iV.parentNode;
                  if (kV && fV) {
                    fV.removeChild(iV), fV.insertBefore(kV, lV), FV.replace(GV.id, kV);
                    break
                  }
                } catch (lV) {}
                if ("value" === VV && "TEXTAREA" === iV.nodeName) {
                  const VV = iV;
                  VV.childNodes.forEach((GV => VV.removeChild(GV)));
                  const GV = null == (kV = iV.ownerDocument) ? void 0 : kV.createTextNode(fV);
                  GV && VV.appendChild(GV)
                } else iV.setAttribute(VV, fV);
                "rr_open_mode" === VV && "DIALOG" === iV.nodeName && fy(iV, GV)
              } catch (KV) {
                this.warn("An error occurred may due to the checkout feature.", KV)
              } else if ("style" === VV) {
                const VV = fV,
                  GV = iV;
                for (const FV in VV)
                  if (!1 === VV[FV]) GV.style.removeProperty(FV);
                  else if (VV[FV] instanceof Array) {
                  const kV = VV[FV];
                  GV.style.setProperty(FV, kV[0], kV[1])
                } else {
                  const kV = VV[FV];
                  GV.style.setProperty(FV, kV)
                }
              }
            }
        }))
      }
      applyScroll(VV, GV) {
        var FV, kV;
        const iV = this.mirror.QJ(VV.id);
        if (!iV) return this.debugNodeNotFound(VV, VV.id);
        const lV = this.mirror.getMeta(iV);
        if (iV === this.iframe.contentDocument) null == (FV = this.iframe.contentWindow) || FV.scrollTo({
          top: VV.y,
          left: VV.x,
          behavior: GV ? "auto" : "smooth"
        });
        else if ((null == lV ? void 0 : lV.type) === Wf.Document) null == (kV = iV.defaultView) || kV.scrollTo({
          top: VV.y,
          left: VV.x,
          behavior: GV ? "auto" : "smooth"
        });
        else try {
          iV.scrollTo({
            top: VV.y,
            left: VV.x,
            behavior: GV ? "auto" : "smooth"
          })
        } catch (fV) {}
      }
      applyInput(VV) {
        const GV = this.mirror.QJ(VV.id);
        if (!GV) return this.debugNodeNotFound(VV, VV.id);
        try {
          GV.checked = VV.isChecked, GV.value = VV.text
        } catch (FV) {}
      }
      applySelection(VV) {
        try {
          const GV = new Set,
            FV = VV.ranges.map((VV => {
              let {
                start: FV,
                startOffset: kV,
                end: iV,
                endOffset: lV
              } = VV;
              const fV = this.mirror.QJ(FV),
                KV = this.mirror.QJ(iV);
              if (!fV || !KV) return;
              const yV = new Range;
              yV.setStart(fV, kV), yV.setEnd(KV, lV);
              const IV = fV.ownerDocument,
                dV = null == IV ? void 0 : IV.getSelection();
              return dV && GV.add(dV), {
                range: yV,
                selection: dV
              }
            }));
          GV.forEach((VV => VV.removeAllRanges())), FV.forEach((VV => {
            var GV;
            return VV && (null == (GV = VV.selection) ? void 0 : GV.addRange(VV.range))
          }))
        } catch (GV) {}
      }
      applyStyleSheetMutation(VV) {
        var GV;
        let FV = null;
        VV.styleId ? FV = this.styleMirror.getStyle(VV.styleId) : VV.id && (FV = (null == (GV = this.mirror.QJ(VV.id)) ? void 0 : GV.sheet) || null), FV && (VV.source === Uf.StyleSheetRule ? this.applyStyleSheetRule(VV, FV) : VV.source === Uf.StyleDeclaration && this.applyStyleDeclaration(VV, FV))
      }
      applyStyleSheetRule(VV, GV) {
        var FV, kV, iV, lV;
        if (null == (FV = VV.adds) || FV.forEach((VV => {
            let {
              rule: FV,
              index: kV
            } = VV;
            try {
              if (Array.isArray(kV)) {
                const {
                  positions: VV,
                  index: iV
                } = Af(kV), lV = qf(GV.cssRules, VV);
                null == lV || lV.insertRule(FV, iV)
              } else {
                const VV = void 0 === kV ? void 0 : Math.min(kV, GV.cssRules.length);
                null == GV || GV.insertRule(FV, VV)
              }
            } catch (iV) {}
          })), null == (kV = VV.removes) || kV.forEach((VV => {
            let {
              index: FV
            } = VV;
            try {
              if (Array.isArray(FV)) {
                const {
                  positions: VV,
                  index: kV
                } = Af(FV), iV = qf(GV.cssRules, VV);
                null == iV || iV.deleteRule(kV || 0)
              } else null == GV || GV.deleteRule(FV)
            } catch (kV) {}
          })), "string" === typeof VV.replace) try {
          null == (iV = GV.replace) || iV.call(GV, VV.replace)
        } catch (fV) {}
        if ("string" === typeof VV.replaceSync) try {
          null == (lV = GV.replaceSync) || lV.call(GV, VV.replaceSync)
        } catch (fV) {}
      }
      applyStyleDeclaration(VV, GV) {
        if (VV.set) {
          const FV = qf(GV.rules, VV.index);
          (null == FV ? void 0 : FV.style) && FV.style.setProperty(VV.set.property, VV.set.value, VV.set.priority)
        }
        if (VV.remove) {
          const FV = qf(GV.rules, VV.index);
          (null == FV ? void 0 : FV.style) && FV.style.removeProperty(VV.remove.property)
        }
      }
      applyAdoptedStyleSheet(VV) {
        var GV;
        const FV = this.mirror.QJ(VV.id);
        if (!FV) return;
        null == (GV = VV.styles) || GV.forEach((VV => {
          var GV;
          let kV = null,
            iV = null;
          if (tf(FV) ? iV = (null == (GV = FV.ownerDocument) ? void 0 : GV.defaultView) || null : "#document" === FV.nodeName && (iV = FV.defaultView), iV) try {
            kV = new iV.CSSStyleSheet, this.styleMirror.add(kV, VV.styleId), this.applyStyleSheetRule({
              source: Uf.StyleSheetRule,
              adds: VV.rules
            }, kV)
          } catch (lV) {}
        }));
        let kV = 0;
        const iV = (VV, GV) => {
          const FV = GV.map((VV => this.styleMirror.getStyle(VV))).filter((VV => null !== VV));
          tf(VV) ? VV.shadowRoot.adoptedStyleSheets = FV : "#document" === VV.nodeName && (VV.adoptedStyleSheets = FV), FV.length !== GV.length && kV < 10 && (setTimeout((() => iV(VV, GV)), 0 + 100 * kV), kV++)
        };
        iV(FV, VV.styleIds)
      }
      legacy_resolveMissingNode(VV, GV, FV, kV) {
        const {
          previousId: iV,
          nextId: lV
        } = kV, fV = iV && VV[iV], KV = lV && VV[lV];
        if (fV) {
          const {
            node: kV,
            mutation: iV
          } = fV;
          GV.insertBefore(kV, FV), delete VV[iV.node.id], delete this.legacy_missingNodeRetryMap[iV.node.id], (iV.previousId || iV.nextId) && this.legacy_resolveMissingNode(VV, GV, kV, iV)
        }
        if (KV) {
          const {
            node: kV,
            mutation: iV
          } = KV;
          GV.insertBefore(kV, FV.nextSibling), delete VV[iV.node.id], delete this.legacy_missingNodeRetryMap[iV.node.id], (iV.previousId || iV.nextId) && this.legacy_resolveMissingNode(VV, GV, kV, iV)
        }
      }
      moveAndHover(VV, GV, FV, kV, iV) {
        const lV = this.mirror.QJ(FV);
        if (!lV) return this.debugNodeNotFound(iV, FV);
        const fV = Of(lV, this.iframe),
          KV = VV * fV.absoluteScale + fV.x,
          yV = GV * fV.absoluteScale + fV.y;
        this.mouse.style.left = `${KV}px`, this.mouse.style.top = `${yV}px`, kV || this.drawMouseTail({
          x: KV,
          y: yV
        }), this.hoverElements(lV)
      }
      drawMouseTail(VV) {
        if (!this.mouseTail) return;
        const {
          lineCap: GV,
          lineWidth: FV,
          strokeStyle: kV,
          duration: iV
        } = !0 === this.config.mouseTail ? dy : Object.assign({}, dy, this.config.mouseTail), lV = () => {
          if (!this.mouseTail) return;
          const VV = this.mouseTail.getContext("2d");
          VV && this.tailPositions.length && (VV.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), VV.beginPath(), VV.lineWidth = FV, VV.lineCap = GV, VV.strokeStyle = kV, VV.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((GV => VV.lineTo(GV.x, GV.y))), VV.stroke())
        };
        this.tailPositions.push(VV), lV(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((GV => GV !== VV)), lV()
        }), iV / this.speedService.state.context.timer.speed)
      }
      hoverElements(VV) {
        var GV;
        null == (GV = this.lastHoveredRootNode || this.iframe.contentDocument) || GV.querySelectorAll(".\\:hover").forEach((VV => {
          VV.classList.remove(":hover")
        })), this.lastHoveredRootNode = VV.getRootNode();
        let FV = VV;
        for (; FV;) FV.classList && FV.classList.add(":hover"), FV = FV.parentElement
      }
      isUserInteraction(VV) {
        return VV.type === Cf.IncrementalSnapshot && (VV.data.source > Uf.Mutation && VV.data.source <= Uf.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Zf.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(VV, GV) {
        this.warn(`Node with id '${GV}' not found. `, VV)
      }
      warnCanvasMutationFailed(VV, GV) {
        this.warn("Has error on canvas update", GV, "canvas mutation:", VV)
      }
      debugNodeNotFound(VV, GV) {
        this.debug(`Node with id '${GV}' not found. `, VV)
      }
      warn() {
        if (this.config.showWarning) {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          this.config.logger.warn(Iy, ...GV)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          this.config.logger.log(Iy, ...GV)
        }
      }
    }
    const {
      addCustomEvent: Ly
    } = CK, {
      freezePage: jy
    } = CK, {
      takeFullSnapshot: Ry
    } = CK
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);