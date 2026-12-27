/*! For license information please see vulf6.337.328cfe35.chunk.js.LICENSE.txt */
export const id = 337;
export const ids = [337];
export const modules = {
  44380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => tp,
      e: () => ip,
      g: () => Hp,
      k: () => Kr
    });
    var aZ, sZ = Object.defineProperty,
      GZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? sZ(ZZ, fZ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: QZ
      }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
      pZ = Object.defineProperty,
      yZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? pZ(ZZ, fZ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: QZ
      }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
      rZ = (ZZ => (ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ))(rZ || {});
    const NZ = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      gZ = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      IZ = {},
      CZ = {};

    function KZ(ZZ) {
      if (IZ[ZZ]) return IZ[ZZ];
      const fZ = globalThis[ZZ],
        QZ = fZ.prototype,
        aZ = ZZ in NZ ? NZ[ZZ] : void 0,
        sZ = Boolean(aZ && aZ.every((ZZ => {
          var fZ, aZ;
          return Boolean(null == (aZ = null == (fZ = Object.getOwnPropertyDescriptor(QZ, ZZ)) ? void 0 : fZ.get) ? void 0 : aZ.toString().includes("[native code]"))
        }))),
        GZ = ZZ in gZ ? gZ[ZZ] : void 0,
        pZ = Boolean(GZ && GZ.every((ZZ => {
          var fZ;
          return "function" === typeof QZ[ZZ] && (null == (fZ = QZ[ZZ]) ? void 0 : fZ.toString().includes("[native code]"))
        })));
      if (sZ && pZ && !globalThis.Zone) return IZ[ZZ] = fZ.prototype, fZ.prototype;
      try {
        const aZ = document.createElement("iframe");
        aZ.style.display = "none", document.body.appendChild(aZ);
        const sZ = aZ.contentWindow;
        if (!sZ) return fZ.prototype;
        const GZ = sZ[ZZ].prototype;
        if (!GZ) return aZ.remove(), QZ;
        const pZ = navigator.userAgent;
        return pZ.includes("Safari") && !pZ.includes("Chrome") ? (aZ.classList.add("rr-block"), aZ.setAttribute("__rrwebUntaintedMutationObserver", ""), CZ[ZZ] = () => aZ.remove()) : aZ.remove(), IZ[ZZ] = GZ
      } catch {
        return QZ
      }
    }
    const vZ = {};

    function uZ(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = null == (aZ = vZ[ZZ]) ? void 0 : aZ[QZ];
      if (GZ) return GZ.call(fZ);
      const pZ = KZ(ZZ),
        yZ = null == (sZ = Object.getOwnPropertyDescriptor(pZ, QZ)) ? void 0 : sZ.get;
      return yZ ? ((vZ[ZZ] || (vZ[ZZ] = {}))[QZ] = yZ, yZ.call(fZ)) : fZ[QZ]
    }
    const qZ = {};

    function zZ(ZZ, fZ, QZ) {
      const aZ = `${ZZ}.${String(QZ)}`;
      if (qZ[aZ]) return qZ[aZ].bind(fZ);
      const sZ = KZ(ZZ)[QZ];
      return "function" !== typeof sZ ? fZ[QZ] : (qZ[aZ] = sZ, sZ.bind(fZ))
    }
    let hZ = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (hZ = () => (new Date).getTime());
    const oZ = {
      ownerDocument: function(ZZ) {
        return uZ("Node", ZZ, "ownerDocument")
      },
      childNodes: function(ZZ) {
        return uZ("Node", ZZ, "childNodes")
      },
      parentNode: function(ZZ) {
        return uZ("Node", ZZ, "parentNode")
      },
      parentElement: function(ZZ) {
        return uZ("Node", ZZ, "parentElement")
      },
      textContent: function(ZZ) {
        return uZ("Node", ZZ, "textContent")
      },
      firstChild: function(ZZ) {
        return uZ("Node", ZZ, "firstChild")
      },
      lastChild: function(ZZ) {
        return uZ("Node", ZZ, "lastChild")
      },
      nextSibling: function(ZZ) {
        return uZ("Node", ZZ, "nextSibling")
      },
      previousSibling: function(ZZ) {
        return uZ("Node", ZZ, "previousSibling")
      },
      contains: function(ZZ, fZ) {
        return zZ("Node", ZZ, "contains")(fZ)
      },
      getRootNode: function(ZZ) {
        return zZ("Node", ZZ, "getRootNode")()
      },
      host: function(ZZ) {
        return ZZ && "host" in ZZ ? uZ("ShadowRoot", ZZ, "host") : null
      },
      styleSheets: function(ZZ) {
        return ZZ.styleSheets
      },
      shadowRoot: function(ZZ) {
        return ZZ && "shadowRoot" in ZZ ? uZ("Element", ZZ, "shadowRoot") : null
      },
      querySelector: function(ZZ, fZ) {
        return uZ("Element", ZZ, "querySelector")(fZ)
      },
      querySelectorAll: function(ZZ, fZ) {
        return uZ("Element", ZZ, "querySelectorAll")(fZ)
      },
      nowTimestamp: hZ,
      mutationObserverCtor: function() {
        return [KZ("MutationObserver").constructor, CZ.MutationObserver ?? (() => {})]
      },
      patch: function(ZZ, fZ, QZ) {
        try {
          if (!(fZ in ZZ)) return () => {};
          const aZ = ZZ[fZ],
            sZ = QZ(aZ);
          return "function" === typeof sZ && (sZ.prototype = sZ.prototype || {}, Object.defineProperties(sZ, {
            __rrweb_original__: {
              enumerable: !1,
              value: aZ
            }
          })), ZZ[fZ] = sZ, () => {
            ZZ[fZ] = aZ
          }
        } catch {
          return () => {}
        }
      }
    };

    function nZ(ZZ) {
      return ZZ.nodeType === ZZ.ELEMENT_NODE
    }

    function JZ(ZZ) {
      const fZ = ZZ && "host" in ZZ && "mode" in ZZ && oZ.host(ZZ) || null;
      return Boolean(fZ && "shadowRoot" in fZ && oZ.shadowRoot(fZ) === ZZ)
    }

    function cZ(ZZ) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ZZ)
    }

    function bZ(ZZ) {
      try {
        const QZ = ZZ.rules || ZZ.cssRules;
        if (!QZ) return null;
        let aZ = ZZ.href;
        !aZ && ZZ.ownerNode && (aZ = ZZ.ownerNode.baseURI);
        const sZ = Array.from(QZ, (ZZ => AZ(ZZ, aZ))).join("");
        return (fZ = sZ).includes(" background-clip: text;") && !fZ.includes(" -webkit-background-clip: text;") && (fZ = fZ.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), fZ
      } catch (QZ) {
        return null
      }
      var fZ
    }

    function AZ(ZZ, fZ) {
      if (function(ZZ) {
          return "styleSheet" in ZZ
        }(ZZ)) {
        let fZ;
        try {
          fZ = bZ(ZZ.styleSheet) || function(ZZ) {
            const {
              cssText: fZ
            } = ZZ;
            if (fZ.split('"').length < 3) return fZ;
            const QZ = ["@import", `url(${JSON.stringify(ZZ.href)})`];
            return "" === ZZ.layerName ? QZ.push("layer") : ZZ.layerName && QZ.push(`layer(${ZZ.layerName})`), ZZ.supportsText && QZ.push(`supports(${ZZ.supportsText})`), ZZ.media.length && QZ.push(ZZ.media.mediaText), QZ.join(" ") + ";"
          }(ZZ)
        } catch (QZ) {
          fZ = ZZ.cssText
        }
        return ZZ.styleSheet.href ? PZ(fZ, ZZ.styleSheet.href) : fZ
      } {
        let QZ = ZZ.cssText;
        return function(ZZ) {
          return "selectorText" in ZZ
        }(ZZ) && ZZ.selectorText.includes(":") && (QZ = function(ZZ) {
          const fZ = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ZZ.replace(fZ, "$1\\$2")
        }(QZ)), fZ ? PZ(QZ, fZ) : QZ
      }
    }
    class WZ {
      constructor() {
        yZ(this, "idNodeMap", new Map), yZ(this, "nodeMetaMap", new WeakMap)
      }
      getId(ZZ) {
        var fZ;
        if (!ZZ) return -1;
        return (null == (fZ = this.getMeta(ZZ)) ? void 0 : fZ.id) ?? -1
      }
      getNode(ZZ) {
        return this.idNodeMap.get(ZZ) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ZZ) {
        return this.nodeMetaMap.get(ZZ) || null
      }
      removeNodeFromMap(ZZ) {
        const fZ = this.getId(ZZ);
        this.idNodeMap.delete(fZ), ZZ.childNodes && ZZ.childNodes.forEach((ZZ => this.removeNodeFromMap(ZZ)))
      }
      has(ZZ) {
        return this.idNodeMap.has(ZZ)
      }
      hasNode(ZZ) {
        return this.nodeMetaMap.has(ZZ)
      }
      add(ZZ, fZ) {
        const QZ = fZ.id;
        this.idNodeMap.set(QZ, ZZ), this.nodeMetaMap.set(ZZ, fZ)
      }
      replace(ZZ, fZ) {
        const QZ = this.getNode(ZZ);
        if (QZ) {
          const ZZ = this.nodeMetaMap.get(QZ);
          ZZ && this.nodeMetaMap.set(fZ, ZZ)
        }
        this.idNodeMap.set(ZZ, fZ)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function SZ() {
      return new WZ
    }

    function LZ(ZZ) {
      let {
        element: fZ,
        maskInputOptions: QZ,
        tagName: aZ,
        type: sZ,
        value: GZ,
        maskInputFn: pZ
      } = ZZ, yZ = GZ || "";
      const rZ = sZ && eZ(sZ);
      return (QZ[aZ.toLowerCase()] || rZ && QZ[rZ]) && (yZ = pZ ? pZ(yZ, fZ) : "*".repeat(yZ.length)), yZ
    }

    function eZ(ZZ) {
      return ZZ.toLowerCase()
    }
    const MZ = "__rrweb_original__";

    function XZ(ZZ) {
      const fZ = ZZ.type;
      return ZZ.hasAttribute("data-rr-is-password") ? "password" : fZ ? eZ(fZ) : null
    }

    function dZ(ZZ, fZ) {
      let QZ;
      try {
        QZ = new URL(ZZ, fZ ?? window.location.href)
      } catch (sZ) {
        return null
      }
      const aZ = QZ.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == aZ ? void 0 : aZ[1]) ?? null
    }
    const EZ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      tZ = /^(?:[a-z+]+:)?\/\//i,
      iZ = /^www\..*/i,
      HZ = /^(data:)([^,]*),(.*)/i;

    function PZ(ZZ, fZ) {
      return (ZZ || "").replace(EZ, ((ZZ, QZ, aZ, sZ, GZ, pZ) => {
        const yZ = aZ || GZ || pZ,
          rZ = QZ || sZ || "";
        if (!yZ) return ZZ;
        if (tZ.test(yZ) || iZ.test(yZ)) return `url(${rZ}${yZ}${rZ})`;
        if (HZ.test(yZ)) return `url(${rZ}${yZ}${rZ})`;
        if ("/" === yZ[0]) return `url(${rZ}${function(ZZ){let fZ="";return fZ=ZZ.indexOf("//")>-1?ZZ.split("/").slice(0,3).join("/"):ZZ.split("/")[0],fZ=fZ.split("?")[0],fZ}(fZ)+yZ}${rZ})`;
        const NZ = yZ.split("#")[0],
          gZ = yZ.substring(NZ.length),
          IZ = fZ.split("#")[0].split("/"),
          CZ = NZ.split("/");
        IZ.pop();
        for (const fZ of CZ) "." !== fZ && (".." === fZ ? IZ.pop() : IZ.push(fZ));
        return `url(${rZ}${IZ.join("/")}${gZ}${rZ})`
      }))
    }
    const UZ = "(?:/\\*[^*]*\\*/)|[\\s;]",
      kZ = new RegExp(`${UZ}|\\b(0)px?`, "g"),
      VZ = new RegExp(UZ, "g");

    function DZ(ZZ) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ZZ.replace(VZ, "") : ZZ.replace(kZ, "$1")
    }

    function YZ(ZZ, fZ) {
      return function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = Array.from(fZ.childNodes),
          sZ = [];
        let GZ = 0;
        if (aZ.length > 1 && ZZ && "string" === typeof ZZ) {
          let fZ = DZ(ZZ, QZ);
          const pZ = fZ.length / ZZ.length;
          for (let yZ = 1; yZ < aZ.length; yZ++)
            if (aZ[yZ].textContent && "string" === typeof aZ[yZ].textContent) {
              const rZ = DZ(aZ[yZ].textContent, QZ),
                NZ = 100;
              let gZ = 3;
              for (; gZ < rZ.length && (rZ[gZ].match(/[a-zA-Z0-9]/) || -1 !== rZ.indexOf(rZ.substring(0, gZ), 1)); gZ++);
              for (; gZ < rZ.length; gZ++) {
                let IZ = rZ.substring(0, gZ),
                  CZ = fZ.split(IZ),
                  KZ = -1;
                if (2 === CZ.length) KZ = CZ[0].length;
                else if (CZ.length > 2 && "" === CZ[0] && "" !== aZ[yZ - 1].textContent) KZ = fZ.indexOf(IZ, 1);
                else if (1 === CZ.length) {
                  if (IZ = IZ.substring(0, IZ.length - 1), CZ = fZ.split(IZ), CZ.length <= 1) return sZ.push(ZZ), sZ;
                  gZ = NZ + 1
                } else gZ === rZ.length - 1 && (KZ = fZ.indexOf(IZ));
                if (CZ.length >= 2 && gZ > NZ) {
                  const ZZ = aZ[yZ - 1].textContent;
                  if (ZZ && "string" === typeof ZZ) {
                    const QZ = DZ(ZZ).length;
                    KZ = fZ.indexOf(IZ, QZ)
                  } - 1 === KZ && (KZ = CZ[0].length)
                }
                if (-1 !== KZ) {
                  let yZ = Math.floor(KZ / pZ);
                  for (; yZ > 0 && yZ < ZZ.length;) {
                    if (GZ += 1, GZ > 50 * aZ.length) return sZ.push(ZZ), sZ;
                    const rZ = DZ(ZZ.substring(0, yZ), QZ);
                    if (rZ.length === KZ) {
                      sZ.push(ZZ.substring(0, yZ)), ZZ = ZZ.substring(yZ), fZ = fZ.substring(KZ);
                      break
                    }
                    rZ.length < KZ ? yZ += Math.max(1, Math.floor((KZ - rZ.length) / pZ)) : yZ -= Math.max(1, Math.floor((rZ.length - KZ) * pZ))
                  }
                  break
                }
              }
            }
        }
        return sZ.push(ZZ), sZ
      }(ZZ, fZ).join("/* rr_split */")
    }
    let OZ = 1;
    const FZ = new RegExp("[^a-z0-9-_:]");

    function TZ() {
      return OZ++
    }
    let RZ, mZ;
    const lZ = /^[^ \t\n\r\u000c]+/,
      xZ = /^[, \t\n\r\u000c]+/;
    const wZ = new WeakMap;

    function jZ(ZZ, fZ) {
      return fZ && "" !== fZ.trim() ? Zf(ZZ, fZ) : fZ
    }

    function BZ(ZZ) {
      return Boolean("svg" === ZZ.tagName || ZZ.ownerSVGElement)
    }

    function Zf(ZZ, fZ) {
      let QZ = wZ.get(ZZ);
      if (QZ || (QZ = ZZ.createElement("a"), wZ.set(ZZ, QZ)), fZ) {
        if (fZ.startsWith("blob:") || fZ.startsWith("data:")) return fZ
      } else fZ = "";
      return QZ.setAttribute("href", fZ), QZ.href
    }

    function ff(ZZ, fZ, QZ, aZ) {
      return aZ ? "src" === QZ || "href" === QZ && ("use" !== fZ || "#" !== aZ[0]) || "xlink:href" === QZ && "#" !== aZ[0] || "background" === QZ && ["table", "td", "th"].includes(fZ) ? jZ(ZZ, aZ) : "srcset" === QZ ? function(ZZ, fZ) {
        if ("" === fZ.trim()) return fZ;
        let QZ = 0;

        function aZ(ZZ) {
          let aZ;
          const sZ = ZZ.exec(fZ.substring(QZ));
          return sZ ? (aZ = sZ[0], QZ += aZ.length, aZ) : ""
        }
        const sZ = [];
        for (; aZ(xZ), !(QZ >= fZ.length);) {
          let GZ = aZ(lZ);
          if ("," === GZ.slice(-1)) GZ = jZ(ZZ, GZ.substring(0, GZ.length - 1)), sZ.push(GZ);
          else {
            let aZ = "";
            GZ = jZ(ZZ, GZ);
            let pZ = !1;
            for (;;) {
              const ZZ = fZ.charAt(QZ);
              if ("" === ZZ) {
                sZ.push((GZ + aZ).trim());
                break
              }
              if (pZ) ")" === ZZ && (pZ = !1);
              else {
                if ("," === ZZ) {
                  QZ += 1, sZ.push((GZ + aZ).trim());
                  break
                }
                "(" === ZZ && (pZ = !0)
              }
              aZ += ZZ, QZ += 1
            }
          }
        }
        return sZ.join(", ")
      }(ZZ, aZ) : "style" === QZ ? PZ(aZ, Zf(ZZ)) : "object" === fZ && "data" === QZ ? jZ(ZZ, aZ) : aZ : aZ
    }

    function Qf(ZZ, fZ, QZ) {
      return ["video", "audio"].includes(ZZ) && "autoplay" === eZ(fZ)
    }

    function af(ZZ, fZ, QZ) {
      if (!ZZ) return !1;
      if (ZZ.nodeType !== ZZ.ELEMENT_NODE) return !!QZ && af(oZ.parentNode(ZZ), fZ, QZ);
      for (let aZ = ZZ.classList.length; aZ--;) {
        const QZ = ZZ.classList[aZ];
        if (fZ.test(QZ)) return !0
      }
      return !!QZ && af(oZ.parentNode(ZZ), fZ, QZ)
    }

    function sf(ZZ, fZ, QZ, aZ) {
      let sZ;
      if (nZ(ZZ)) {
        if (sZ = ZZ, !oZ.childNodes(sZ).length) return !1
      } else {
        if (null === oZ.parentElement(ZZ)) return !1;
        sZ = oZ.parentElement(ZZ)
      }
      try {
        if ("string" === typeof fZ) {
          if (aZ) {
            if (sZ.closest(`.${fZ}`)) return !0
          } else if (sZ.classList.contains(fZ)) return !0
        } else if (af(sZ, fZ, aZ)) return !0;
        if (QZ)
          if (aZ) {
            if (sZ.closest(QZ)) return !0
          } else if (sZ.matches(QZ)) return !0
      } catch (GZ) {}
      return !1
    }

    function Gf(ZZ, fZ) {
      const {
        doc: QZ,
        mirror: aZ,
        blockClass: sZ,
        blockSelector: GZ,
        needsMask: pZ,
        inlineStylesheet: yZ,
        maskInputOptions: NZ = {},
        maskTextFn: gZ,
        maskInputFn: IZ,
        dataURLOptions: CZ = {},
        inlineImages: KZ,
        recordCanvas: vZ,
        keepIframeSrcFn: uZ,
        newlyAddedElement: qZ = !1,
        cssCaptured: zZ = !1
      } = fZ, hZ = function(ZZ, fZ) {
        if (!fZ.hasNode(ZZ)) return;
        const QZ = fZ.getId(ZZ);
        return 1 === QZ ? void 0 : QZ
      }(QZ, aZ);
      switch (ZZ.nodeType) {
        case ZZ.DOCUMENT_NODE:
          return "CSS1Compat" !== ZZ.compatMode ? {
            type: rZ.Document,
            childNodes: [],
            compatMode: ZZ.compatMode
          } : {
            type: rZ.Document,
            childNodes: []
          };
        case ZZ.DOCUMENT_TYPE_NODE:
          return {
            type: rZ.DocumentType, name: ZZ.name, publicId: ZZ.publicId, systemId: ZZ.systemId, rootId: hZ
          };
        case ZZ.ELEMENT_NODE:
          return function(ZZ, fZ) {
            const {
              doc: QZ,
              blockClass: aZ,
              blockSelector: sZ,
              inlineStylesheet: GZ,
              maskInputOptions: pZ = {},
              maskInputFn: yZ,
              dataURLOptions: NZ = {},
              inlineImages: gZ,
              recordCanvas: IZ,
              keepIframeSrcFn: CZ,
              newlyAddedElement: KZ = !1,
              rootId: vZ
            } = fZ, uZ = function(ZZ, fZ, QZ) {
              try {
                if ("string" === typeof fZ) {
                  if (ZZ.classList.contains(fZ)) return !0
                } else
                  for (let QZ = ZZ.classList.length; QZ--;) {
                    const aZ = ZZ.classList[QZ];
                    if (fZ.test(aZ)) return !0
                  }
                if (QZ) return ZZ.matches(QZ)
              } catch (aZ) {}
              return !1
            }(ZZ, aZ, sZ), qZ = function(ZZ) {
              if (ZZ instanceof HTMLFormElement) return "form";
              const fZ = eZ(ZZ.tagName);
              return FZ.test(fZ) ? "div" : fZ
            }(ZZ);
            let zZ = {};
            const hZ = ZZ.attributes.length;
            for (let rZ = 0; rZ < hZ; rZ++) {
              const fZ = ZZ.attributes[rZ];
              Qf(qZ, fZ.name, fZ.value) || (zZ[fZ.name] = ff(QZ, qZ, eZ(fZ.name), fZ.value))
            }
            if ("link" === qZ && GZ) {
              const fZ = Array.from(QZ.styleSheets).find((fZ => fZ.href === ZZ.href));
              let aZ = null;
              fZ && (aZ = bZ(fZ)), aZ && (delete zZ.rel, delete zZ.href, zZ._cssText = aZ)
            }
            if ("style" === qZ && ZZ.sheet) {
              let fZ = bZ(ZZ.sheet);
              fZ && (ZZ.childNodes.length > 1 && (fZ = YZ(fZ, ZZ)), zZ._cssText = fZ)
            }
            if (["input", "textarea", "select"].includes(qZ)) {
              const fZ = ZZ.value,
                QZ = ZZ.checked;
              "radio" !== zZ.type && "checkbox" !== zZ.type && "submit" !== zZ.type && "button" !== zZ.type && fZ ? zZ.value = LZ({
                element: ZZ,
                type: XZ(ZZ),
                tagName: qZ,
                value: fZ,
                maskInputOptions: pZ,
                maskInputFn: yZ
              }) : QZ && (zZ.checked = QZ)
            }
            "option" === qZ && (ZZ.selected && !pZ.select ? zZ.selected = !0 : delete zZ.selected);
            "dialog" === qZ && ZZ.open && (zZ.rr_open_mode = ZZ.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === qZ && IZ)
              if ("2d" === ZZ.__context)(function(ZZ) {
                const fZ = ZZ.getContext("2d");
                if (!fZ) return !0;
                for (let QZ = 0; QZ < ZZ.width; QZ += 50)
                  for (let aZ = 0; aZ < ZZ.height; aZ += 50) {
                    const sZ = fZ.getImageData,
                      GZ = MZ in sZ ? sZ[MZ] : sZ;
                    if (new Uint32Array(GZ.call(fZ, QZ, aZ, Math.min(50, ZZ.width - QZ), Math.min(50, ZZ.height - aZ)).data.buffer).some((ZZ => 0 !== ZZ))) return !1
                  }
                return !0
              })(ZZ) || (zZ.rr_dataURL = ZZ.toDataURL(NZ.type, NZ.quality));
              else if (!("__context" in ZZ)) {
              const fZ = ZZ.toDataURL(NZ.type, NZ.quality),
                aZ = QZ.createElement("canvas");
              aZ.width = ZZ.width, aZ.height = ZZ.height;
              fZ !== aZ.toDataURL(NZ.type, NZ.quality) && (zZ.rr_dataURL = fZ)
            }
            if ("img" === qZ && gZ) {
              RZ || (RZ = QZ.createElement("canvas"), mZ = RZ.getContext("2d"));
              const fZ = ZZ,
                aZ = fZ.currentSrc || fZ.getAttribute("src") || "<unknown-src>",
                sZ = fZ.crossOrigin,
                GZ = () => {
                  fZ.removeEventListener("load", GZ);
                  try {
                    RZ.width = fZ.naturalWidth, RZ.height = fZ.naturalHeight, mZ.drawImage(fZ, 0, 0), zZ.rr_dataURL = RZ.toDataURL(NZ.type, NZ.quality)
                  } catch (ZZ) {
                    if ("anonymous" !== fZ.crossOrigin) return fZ.crossOrigin = "anonymous", void(fZ.complete && 0 !== fZ.naturalWidth ? GZ() : fZ.addEventListener("load", GZ));
                    console.warn(`Cannot inline img src=${aZ}! Error: ${ZZ}`)
                  }
                  "anonymous" === fZ.crossOrigin && (sZ ? zZ.crossOrigin = sZ : fZ.removeAttribute("crossorigin"))
                };
              fZ.complete && 0 !== fZ.naturalWidth ? GZ() : fZ.addEventListener("load", GZ)
            }
            if (["audio", "video"].includes(qZ)) {
              const fZ = zZ;
              fZ.rr_mediaState = ZZ.paused ? "paused" : "played", fZ.rr_mediaCurrentTime = ZZ.currentTime, fZ.rr_mediaPlaybackRate = ZZ.playbackRate, fZ.rr_mediaMuted = ZZ.muted, fZ.rr_mediaLoop = ZZ.loop, fZ.rr_mediaVolume = ZZ.volume
            }
            KZ || (ZZ.scrollLeft && (zZ.rr_scrollLeft = ZZ.scrollLeft), ZZ.scrollTop && (zZ.rr_scrollTop = ZZ.scrollTop));
            if (uZ) {
              const {
                width: fZ,
                height: QZ
              } = ZZ.getBoundingClientRect();
              zZ = {
                class: zZ.class,
                rr_width: `${fZ}px`,
                rr_height: `${QZ}px`
              }
            }
            "iframe" !== qZ || CZ(zZ.src) || (ZZ.contentDocument || (zZ.rr_src = zZ.src), delete zZ.src);
            let oZ;
            try {
              customElements.get(qZ) && (oZ = !0)
            } catch (nZ) {}
            return {
              type: rZ.Element,
              tagName: qZ,
              attributes: zZ,
              childNodes: [],
              isSVG: BZ(ZZ) || void 0,
              needBlock: uZ,
              rootId: vZ,
              isCustom: oZ
            }
          }(ZZ, {
            doc: QZ,
            blockClass: sZ,
            blockSelector: GZ,
            inlineStylesheet: yZ,
            maskInputOptions: NZ,
            maskInputFn: IZ,
            dataURLOptions: CZ,
            inlineImages: KZ,
            recordCanvas: vZ,
            keepIframeSrcFn: uZ,
            newlyAddedElement: qZ,
            rootId: hZ
          });
        case ZZ.TEXT_NODE:
          return function(ZZ, fZ) {
            const {
              needsMask: QZ,
              maskTextFn: aZ,
              rootId: sZ,
              cssCaptured: GZ
            } = fZ, pZ = oZ.parentNode(ZZ), yZ = pZ && pZ.tagName;
            let NZ = "";
            const gZ = "STYLE" === yZ || void 0,
              IZ = "SCRIPT" === yZ || void 0;
            IZ ? NZ = "SCRIPT_PLACEHOLDER" : GZ || (NZ = oZ.textContent(ZZ), gZ && NZ && (NZ = PZ(NZ, Zf(fZ.doc))));
            !gZ && !IZ && NZ && QZ && (NZ = aZ ? aZ(NZ, oZ.parentElement(ZZ)) : NZ.replace(/[\S]/g, "*"));
            return {
              type: rZ.Text,
              textContent: NZ || "",
              rootId: sZ
            }
          }(ZZ, {
            doc: QZ,
            needsMask: pZ,
            maskTextFn: gZ,
            rootId: hZ,
            cssCaptured: zZ
          });
        case ZZ.CDATA_SECTION_NODE:
          return {
            type: rZ.CDATA, textContent: "", rootId: hZ
          };
        case ZZ.COMMENT_NODE:
          return {
            type: rZ.Comment, textContent: oZ.textContent(ZZ) || "", rootId: hZ
          };
        default:
          return !1
      }
    }

    function pf(ZZ) {
      return void 0 === ZZ || null === ZZ ? "" : ZZ.toLowerCase()
    }

    function yf(ZZ) {
      return !0 === ZZ || "all" === ZZ ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === ZZ,
        headMetaDescKeywords: "all" === ZZ,
        headTitleMutations: "all" === ZZ
      } : ZZ || {}
    }

    function rf(ZZ, fZ) {
      const {
        doc: QZ,
        mirror: aZ,
        blockClass: sZ,
        blockSelector: GZ,
        maskTextClass: pZ,
        maskTextSelector: yZ,
        skipChild: NZ = !1,
        inlineStylesheet: gZ = !0,
        maskInputOptions: IZ = {},
        maskTextFn: CZ,
        maskInputFn: KZ,
        slimDOMOptions: vZ,
        dataURLOptions: uZ = {},
        inlineImages: qZ = !1,
        recordCanvas: zZ = !1,
        onSerialize: hZ,
        onIframeLoad: bZ,
        iframeLoadTimeout: AZ = 5e3,
        onStylesheetLoad: WZ,
        stylesheetLoadTimeout: SZ = 5e3,
        keepIframeSrcFn: LZ = () => !1,
        newlyAddedElement: eZ = !1,
        cssCaptured: MZ = !1
      } = fZ;
      let {
        needsMask: XZ
      } = fZ, {
        preserveWhiteSpace: EZ = !0
      } = fZ;
      if (!XZ) {
        XZ = sf(ZZ, pZ, yZ, void 0 === XZ)
      }
      const tZ = Gf(ZZ, {
        doc: QZ,
        mirror: aZ,
        blockClass: sZ,
        blockSelector: GZ,
        needsMask: XZ,
        inlineStylesheet: gZ,
        maskInputOptions: IZ,
        maskTextFn: CZ,
        maskInputFn: KZ,
        dataURLOptions: uZ,
        inlineImages: qZ,
        recordCanvas: zZ,
        keepIframeSrcFn: LZ,
        newlyAddedElement: eZ,
        cssCaptured: MZ
      });
      if (!tZ) return console.warn(ZZ, "not serialized"), null;
      let iZ;
      iZ = aZ.hasNode(ZZ) ? aZ.getId(ZZ) : function(ZZ, fZ) {
        if (fZ.comment && ZZ.type === rZ.Comment) return !0;
        if (ZZ.type === rZ.Element) {
          if (fZ.script && ("script" === ZZ.tagName || "link" === ZZ.tagName && ("preload" === ZZ.attributes.rel && "script" === ZZ.attributes.as || "modulepreload" === ZZ.attributes.rel) || "link" === ZZ.tagName && "prefetch" === ZZ.attributes.rel && "string" === typeof ZZ.attributes.href && "js" === dZ(ZZ.attributes.href))) return !0;
          if (fZ.headFavicon && ("link" === ZZ.tagName && "shortcut icon" === ZZ.attributes.rel || "meta" === ZZ.tagName && (pf(ZZ.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pf(ZZ.attributes.name) || "icon" === pf(ZZ.attributes.rel) || "apple-touch-icon" === pf(ZZ.attributes.rel) || "shortcut icon" === pf(ZZ.attributes.rel)))) return !0;
          if ("meta" === ZZ.tagName) {
            if (fZ.headMetaDescKeywords && pf(ZZ.attributes.name).match(/^description|keywords$/)) return !0;
            if (fZ.headMetaSocial && (pf(ZZ.attributes.property).match(/^(og|twitter|fb):/) || pf(ZZ.attributes.name).match(/^(og|twitter):/) || "pinterest" === pf(ZZ.attributes.name))) return !0;
            if (fZ.headMetaRobots && ("robots" === pf(ZZ.attributes.name) || "googlebot" === pf(ZZ.attributes.name) || "bingbot" === pf(ZZ.attributes.name))) return !0;
            if (fZ.headMetaHttpEquiv && void 0 !== ZZ.attributes["http-equiv"]) return !0;
            if (fZ.headMetaAuthorship && ("author" === pf(ZZ.attributes.name) || "generator" === pf(ZZ.attributes.name) || "framework" === pf(ZZ.attributes.name) || "publisher" === pf(ZZ.attributes.name) || "progid" === pf(ZZ.attributes.name) || pf(ZZ.attributes.property).match(/^article:/) || pf(ZZ.attributes.property).match(/^product:/))) return !0;
            if (fZ.headMetaVerification && ("google-site-verification" === pf(ZZ.attributes.name) || "yandex-verification" === pf(ZZ.attributes.name) || "csrf-token" === pf(ZZ.attributes.name) || "p:domain_verify" === pf(ZZ.attributes.name) || "verify-v1" === pf(ZZ.attributes.name) || "verification" === pf(ZZ.attributes.name) || "shopify-checkout-api-token" === pf(ZZ.attributes.name))) return !0
          }
        }
        return !1
      }(tZ, vZ) || !EZ && tZ.type === rZ.Text && !tZ.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : TZ();
      const HZ = Object.assign(tZ, {
        id: iZ
      });
      if (aZ.add(ZZ, HZ), -2 === iZ) return null;
      hZ && hZ(ZZ);
      let PZ = !NZ;
      if (HZ.type === rZ.Element) {
        PZ = PZ && !HZ.needBlock, delete HZ.needBlock;
        const fZ = oZ.shadowRoot(ZZ);
        fZ && cZ(fZ) && (HZ.isShadowHost = !0)
      }
      if ((HZ.type === rZ.Document || HZ.type === rZ.Element) && PZ) {
        vZ.headWhitespace && HZ.type === rZ.Element && "head" === HZ.tagName && (EZ = !1);
        const fZ = {
          doc: QZ,
          mirror: aZ,
          blockClass: sZ,
          blockSelector: GZ,
          needsMask: XZ,
          maskTextClass: pZ,
          maskTextSelector: yZ,
          skipChild: NZ,
          inlineStylesheet: gZ,
          maskInputOptions: IZ,
          maskTextFn: CZ,
          maskInputFn: KZ,
          slimDOMOptions: vZ,
          dataURLOptions: uZ,
          inlineImages: qZ,
          recordCanvas: zZ,
          preserveWhiteSpace: EZ,
          onSerialize: hZ,
          onIframeLoad: bZ,
          iframeLoadTimeout: AZ,
          onStylesheetLoad: WZ,
          stylesheetLoadTimeout: SZ,
          keepIframeSrcFn: LZ,
          cssCaptured: !1
        };
        if (HZ.type === rZ.Element && "textarea" === HZ.tagName && void 0 !== HZ.attributes.value);
        else {
          HZ.type === rZ.Element && void 0 !== HZ.attributes._cssText && "string" === typeof HZ.attributes._cssText && (fZ.cssCaptured = !0);
          for (const QZ of Array.from(oZ.childNodes(ZZ))) {
            const ZZ = rf(QZ, fZ);
            ZZ && HZ.childNodes.push(ZZ)
          }
        }
        let JZ = null;
        if (nZ(ZZ) && (JZ = oZ.shadowRoot(ZZ)))
          for (const ZZ of Array.from(oZ.childNodes(JZ))) {
            const QZ = rf(ZZ, fZ);
            QZ && (cZ(JZ) && (QZ.isShadow = !0), HZ.childNodes.push(QZ))
          }
      }
      const UZ = oZ.parentNode(ZZ);
      return UZ && JZ(UZ) && cZ(UZ) && (HZ.isShadow = !0), HZ.type === rZ.Element && "iframe" === HZ.tagName && function(ZZ, fZ, QZ) {
        const aZ = ZZ.contentWindow;
        if (!aZ) return;
        let sZ, GZ = !1;
        try {
          sZ = aZ.document.readyState
        } catch (yZ) {
          return
        }
        if ("complete" !== sZ) {
          const aZ = setTimeout((() => {
            GZ || (fZ(), GZ = !0)
          }), QZ);
          return void ZZ.addEventListener("load", (() => {
            clearTimeout(aZ), GZ = !0, fZ()
          }))
        }
        const pZ = "about:blank";
        if (aZ.location.href !== pZ || ZZ.src === pZ || "" === ZZ.src) return setTimeout(fZ, 0), ZZ.addEventListener("load", fZ);
        ZZ.addEventListener("load", fZ)
      }(ZZ, (() => {
        const fZ = ZZ.contentDocument;
        if (fZ && bZ) {
          const QZ = rf(fZ, {
            doc: fZ,
            mirror: aZ,
            blockClass: sZ,
            blockSelector: GZ,
            needsMask: XZ,
            maskTextClass: pZ,
            maskTextSelector: yZ,
            skipChild: !1,
            inlineStylesheet: gZ,
            maskInputOptions: IZ,
            maskTextFn: CZ,
            maskInputFn: KZ,
            slimDOMOptions: vZ,
            dataURLOptions: uZ,
            inlineImages: qZ,
            recordCanvas: zZ,
            preserveWhiteSpace: EZ,
            onSerialize: hZ,
            onIframeLoad: bZ,
            iframeLoadTimeout: AZ,
            onStylesheetLoad: WZ,
            stylesheetLoadTimeout: SZ,
            keepIframeSrcFn: LZ
          });
          QZ && bZ(ZZ, QZ)
        }
      }), AZ), HZ.type === rZ.Element && "link" === HZ.tagName && "string" === typeof HZ.attributes.rel && ("stylesheet" === HZ.attributes.rel || "preload" === HZ.attributes.rel && "string" === typeof HZ.attributes.href && "css" === dZ(HZ.attributes.href)) && function(ZZ, fZ, QZ) {
        let aZ, sZ = !1;
        try {
          aZ = ZZ.sheet
        } catch (pZ) {
          return
        }
        if (aZ) return;
        const GZ = setTimeout((() => {
          sZ || (fZ(), sZ = !0)
        }), QZ);
        ZZ.addEventListener("load", (() => {
          clearTimeout(GZ), sZ = !0, fZ()
        }))
      }(ZZ, (() => {
        if (WZ) {
          const fZ = rf(ZZ, {
            doc: QZ,
            mirror: aZ,
            blockClass: sZ,
            blockSelector: GZ,
            needsMask: XZ,
            maskTextClass: pZ,
            maskTextSelector: yZ,
            skipChild: !1,
            inlineStylesheet: gZ,
            maskInputOptions: IZ,
            maskTextFn: CZ,
            maskInputFn: KZ,
            slimDOMOptions: vZ,
            dataURLOptions: uZ,
            inlineImages: qZ,
            recordCanvas: zZ,
            preserveWhiteSpace: EZ,
            onSerialize: hZ,
            onIframeLoad: bZ,
            iframeLoadTimeout: AZ,
            onStylesheetLoad: WZ,
            stylesheetLoadTimeout: SZ,
            keepIframeSrcFn: LZ
          });
          fZ && WZ(ZZ, fZ)
        }
      }), SZ), HZ
    }
    const Nf = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      gf = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ZZ) {
            ZZ.params.match(Nf) && (ZZ.params = ZZ.params.replace(Nf, "$1-$2"))
          }
        })
      },
      If = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ZZ = [];
          return {
            Rule: function(fZ) {
              -1 === ZZ.indexOf(fZ) && (ZZ.push(fZ), fZ.selectors.forEach((function(ZZ) {
                ZZ.includes(":hover") && (fZ.selector += ",\n" + ZZ.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Cf(ZZ) {
      return ZZ && ZZ.__esModule && Object.prototype.hasOwnProperty.call(ZZ, "default") ? ZZ.default : ZZ
    }

    function Kf(ZZ) {
      if (ZZ.__esModule) return ZZ;
      var fZ = ZZ.default;
      if ("function" == typeof fZ) {
        var QZ = function ZZ() {
          return this instanceof ZZ ? Reflect.construct(fZ, arguments, this.constructor) : fZ.apply(this, arguments)
        };
        QZ.prototype = fZ.prototype
      } else QZ = {};
      return Object.defineProperty(QZ, "__esModule", {
        value: !0
      }), Object.keys(ZZ).forEach((function(fZ) {
        var aZ = Object.getOwnPropertyDescriptor(ZZ, fZ);
        Object.defineProperty(QZ, fZ, aZ.get ? aZ : {
          enumerable: !0,
          get: function() {
            return ZZ[fZ]
          }
        })
      })), QZ
    }
    var vf, uf = {
      exports: {}
    };

    function qf() {
      if (vf) return uf.exports;
      vf = 1;
      var ZZ = String,
        fZ = function() {
          return {
            isColorSupported: !1,
            reset: ZZ,
            bold: ZZ,
            dim: ZZ,
            italic: ZZ,
            underline: ZZ,
            inverse: ZZ,
            hidden: ZZ,
            strikethrough: ZZ,
            black: ZZ,
            red: ZZ,
            green: ZZ,
            yellow: ZZ,
            blue: ZZ,
            magenta: ZZ,
            cyan: ZZ,
            white: ZZ,
            gray: ZZ,
            bgBlack: ZZ,
            bgRed: ZZ,
            bgGreen: ZZ,
            bgYellow: ZZ,
            bgBlue: ZZ,
            bgMagenta: ZZ,
            bgCyan: ZZ,
            bgWhite: ZZ
          }
        };
      return uf.exports = fZ(), uf.exports.createColors = fZ, uf.exports
    }
    const zf = Kf(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var hf, of;

    function nf() {
      if (of) return hf;
      of = 1;
      let ZZ = qf(),
        fZ = zf;
      class QZ extends Error {
        constructor(ZZ, fZ, aZ, sZ, GZ, pZ) {
          super(ZZ), this.name = "CssSyntaxError", this.reason = ZZ, GZ && (this.file = GZ), sZ && (this.source = sZ), pZ && (this.plugin = pZ), "undefined" !== typeof fZ && "undefined" !== typeof aZ && ("number" === typeof fZ ? (this.line = fZ, this.column = aZ) : (this.line = fZ.line, this.column = fZ.column, this.endLine = aZ.line, this.endColumn = aZ.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, QZ)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(QZ) {
          if (!this.source) return "";
          let aZ = this.source;
          null == QZ && (QZ = ZZ.isColorSupported), fZ && QZ && (aZ = fZ(aZ));
          let sZ, GZ, pZ = aZ.split(/\r?\n/),
            yZ = Math.max(this.line - 3, 0),
            rZ = Math.min(this.line + 2, pZ.length),
            NZ = String(rZ).length;
          if (QZ) {
            let {
              bold: fZ,
              gray: QZ,
              red: aZ
            } = ZZ.createColors(!0);
            sZ = ZZ => fZ(aZ(ZZ)), GZ = ZZ => QZ(ZZ)
          } else sZ = GZ = ZZ => ZZ;
          return pZ.slice(yZ, rZ).map(((ZZ, fZ) => {
            let QZ = yZ + 1 + fZ,
              aZ = " " + (" " + QZ).slice(-NZ) + " | ";
            if (QZ === this.line) {
              let fZ = GZ(aZ.replace(/\d/g, " ")) + ZZ.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sZ(">") + GZ(aZ) + ZZ + "\n " + fZ + sZ("^")
            }
            return " " + GZ(aZ) + ZZ
          })).join("\n")
        }
        toString() {
          let ZZ = this.showSourceCode();
          return ZZ && (ZZ = "\n\n" + ZZ + "\n"), this.name + ": " + this.message + ZZ
        }
      }
      return hf = QZ, QZ.default = QZ, hf
    }
    var Jf, bf, Af, Wf, Sf, Lf, ef, Mf, Xf, df, Ef, tf, Hf, Pf, Uf, kf, Vf, Df, Yf, Of, Ff, Tf, Rf, mf, lf, xf, wf, jf, Bf, ZQ, fQ, QQ, aQ, sQ, GQ, pQ, yQ, rQ, NQ, gQ, IQ, CQ, KQ, vQ, uQ, qQ, zQ, hQ, oQ, nQ, JQ, cQ, bQ, AQ = {};

    function WQ() {
      return Jf || (Jf = 1, AQ.isClean = Symbol("isClean"), AQ.my = Symbol("my")), AQ
    }

    function SQ() {
      if (Af) return bf;
      Af = 1;
      const ZZ = {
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
      class fZ {
        constructor(ZZ) {
          this.builder = ZZ
        }
        atrule(ZZ, fZ) {
          let QZ = "@" + ZZ.name,
            aZ = ZZ.params ? this.rawValue(ZZ, "params") : "";
          if ("undefined" !== typeof ZZ.raws.afterName ? QZ += ZZ.raws.afterName : aZ && (QZ += " "), ZZ.nodes) this.block(ZZ, QZ + aZ);
          else {
            let sZ = (ZZ.raws.between || "") + (fZ ? ";" : "");
            this.builder(QZ + aZ + sZ, ZZ)
          }
        }
        beforeAfter(ZZ, fZ) {
          let QZ;
          QZ = "decl" === ZZ.type ? this.raw(ZZ, null, "beforeDecl") : "comment" === ZZ.type ? this.raw(ZZ, null, "beforeComment") : "before" === fZ ? this.raw(ZZ, null, "beforeRule") : this.raw(ZZ, null, "beforeClose");
          let aZ = ZZ.parent,
            sZ = 0;
          for (; aZ && "root" !== aZ.type;) sZ += 1, aZ = aZ.parent;
          if (QZ.includes("\n")) {
            let fZ = this.raw(ZZ, null, "indent");
            if (fZ.length)
              for (let ZZ = 0; ZZ < sZ; ZZ++) QZ += fZ
          }
          return QZ
        }
        block(ZZ, fZ) {
          let QZ, aZ = this.raw(ZZ, "between", "beforeOpen");
          this.builder(fZ + aZ + "{", ZZ, "start"), ZZ.nodes && ZZ.nodes.length ? (this.body(ZZ), QZ = this.raw(ZZ, "after")) : QZ = this.raw(ZZ, "after", "emptyBody"), QZ && this.builder(QZ), this.builder("}", ZZ, "end")
        }
        body(ZZ) {
          let fZ = ZZ.nodes.length - 1;
          for (; fZ > 0 && "comment" === ZZ.nodes[fZ].type;) fZ -= 1;
          let QZ = this.raw(ZZ, "semicolon");
          for (let aZ = 0; aZ < ZZ.nodes.length; aZ++) {
            let sZ = ZZ.nodes[aZ],
              GZ = this.raw(sZ, "before");
            GZ && this.builder(GZ), this.stringify(sZ, fZ !== aZ || QZ)
          }
        }
        comment(ZZ) {
          let fZ = this.raw(ZZ, "left", "commentLeft"),
            QZ = this.raw(ZZ, "right", "commentRight");
          this.builder("/*" + fZ + ZZ.text + QZ + "*/", ZZ)
        }
        decl(ZZ, fZ) {
          let QZ = this.raw(ZZ, "between", "colon"),
            aZ = ZZ.prop + QZ + this.rawValue(ZZ, "value");
          ZZ.important && (aZ += ZZ.raws.important || " !important"), fZ && (aZ += ";"), this.builder(aZ, ZZ)
        }
        document(ZZ) {
          this.body(ZZ)
        }
        raw(fZ, QZ, aZ) {
          let sZ;
          if (aZ || (aZ = QZ), QZ && (sZ = fZ.raws[QZ], "undefined" !== typeof sZ)) return sZ;
          let GZ = fZ.parent;
          if ("before" === aZ) {
            if (!GZ || "root" === GZ.type && GZ.first === fZ) return "";
            if (GZ && "document" === GZ.type) return ""
          }
          if (!GZ) return ZZ[aZ];
          let pZ = fZ.root();
          if (pZ.rawCache || (pZ.rawCache = {}), "undefined" !== typeof pZ.rawCache[aZ]) return pZ.rawCache[aZ];
          if ("before" === aZ || "after" === aZ) return this.beforeAfter(fZ, aZ);
          {
            let ZZ = "raw" + ((yZ = aZ)[0].toUpperCase() + yZ.slice(1));
            this[ZZ] ? sZ = this[ZZ](pZ, fZ) : pZ.walk((ZZ => {
              if (sZ = ZZ.raws[QZ], "undefined" !== typeof sZ) return !1
            }))
          }
          var yZ;
          return "undefined" === typeof sZ && (sZ = ZZ[aZ]), pZ.rawCache[aZ] = sZ, sZ
        }
        rawBeforeClose(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if (ZZ.nodes && ZZ.nodes.length > 0 && "undefined" !== typeof ZZ.raws.after) return fZ = ZZ.raws.after, fZ.includes("\n") && (fZ = fZ.replace(/[^\n]+$/, "")), !1
          })), fZ && (fZ = fZ.replace(/\S/g, "")), fZ
        }
        rawBeforeComment(ZZ, fZ) {
          let QZ;
          return ZZ.walkComments((ZZ => {
            if ("undefined" !== typeof ZZ.raws.before) return QZ = ZZ.raws.before, QZ.includes("\n") && (QZ = QZ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof QZ ? QZ = this.raw(fZ, null, "beforeDecl") : QZ && (QZ = QZ.replace(/\S/g, "")), QZ
        }
        rawBeforeDecl(ZZ, fZ) {
          let QZ;
          return ZZ.walkDecls((ZZ => {
            if ("undefined" !== typeof ZZ.raws.before) return QZ = ZZ.raws.before, QZ.includes("\n") && (QZ = QZ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof QZ ? QZ = this.raw(fZ, null, "beforeRule") : QZ && (QZ = QZ.replace(/\S/g, "")), QZ
        }
        rawBeforeOpen(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if ("decl" !== ZZ.type && (fZ = ZZ.raws.between, "undefined" !== typeof fZ)) return !1
          })), fZ
        }
        rawBeforeRule(ZZ) {
          let fZ;
          return ZZ.walk((QZ => {
            if (QZ.nodes && (QZ.parent !== ZZ || ZZ.first !== QZ) && "undefined" !== typeof QZ.raws.before) return fZ = QZ.raws.before, fZ.includes("\n") && (fZ = fZ.replace(/[^\n]+$/, "")), !1
          })), fZ && (fZ = fZ.replace(/\S/g, "")), fZ
        }
        rawColon(ZZ) {
          let fZ;
          return ZZ.walkDecls((ZZ => {
            if ("undefined" !== typeof ZZ.raws.between) return fZ = ZZ.raws.between.replace(/[^\s:]/g, ""), !1
          })), fZ
        }
        rawEmptyBody(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if (ZZ.nodes && 0 === ZZ.nodes.length && (fZ = ZZ.raws.after, "undefined" !== typeof fZ)) return !1
          })), fZ
        }
        rawIndent(ZZ) {
          if (ZZ.raws.indent) return ZZ.raws.indent;
          let fZ;
          return ZZ.walk((QZ => {
            let aZ = QZ.parent;
            if (aZ && aZ !== ZZ && aZ.parent && aZ.parent === ZZ && "undefined" !== typeof QZ.raws.before) {
              let ZZ = QZ.raws.before.split("\n");
              return fZ = ZZ[ZZ.length - 1], fZ = fZ.replace(/\S/g, ""), !1
            }
          })), fZ
        }
        rawSemicolon(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if (ZZ.nodes && ZZ.nodes.length && "decl" === ZZ.last.type && (fZ = ZZ.raws.semicolon, "undefined" !== typeof fZ)) return !1
          })), fZ
        }
        rawValue(ZZ, fZ) {
          let QZ = ZZ[fZ],
            aZ = ZZ.raws[fZ];
          return aZ && aZ.value === QZ ? aZ.raw : QZ
        }
        root(ZZ) {
          this.body(ZZ), ZZ.raws.after && this.builder(ZZ.raws.after)
        }
        rule(ZZ) {
          this.block(ZZ, this.rawValue(ZZ, "selector")), ZZ.raws.ownSemicolon && this.builder(ZZ.raws.ownSemicolon, ZZ, "end")
        }
        stringify(ZZ, fZ) {
          if (!this[ZZ.type]) throw new Error("Unknown AST node type " + ZZ.type + ". Maybe you need to change PostCSS stringifier.");
          this[ZZ.type](ZZ, fZ)
        }
      }
      return bf = fZ, fZ.default = fZ, bf
    }

    function LQ() {
      if (Sf) return Wf;
      Sf = 1;
      let ZZ = SQ();

      function fZ(fZ, QZ) {
        new ZZ(QZ).stringify(fZ)
      }
      return Wf = fZ, fZ.default = fZ, Wf
    }

    function eQ() {
      if (ef) return Lf;
      ef = 1;
      let {
        isClean: ZZ,
        my: fZ
      } = WQ(), QZ = nf(), aZ = SQ(), sZ = LQ();

      function GZ(ZZ, fZ) {
        let QZ = new ZZ.constructor;
        for (let aZ in ZZ) {
          if (!Object.prototype.hasOwnProperty.call(ZZ, aZ)) continue;
          if ("proxyCache" === aZ) continue;
          let sZ = ZZ[aZ],
            pZ = typeof sZ;
          "parent" === aZ && "object" === pZ ? fZ && (QZ[aZ] = fZ) : "source" === aZ ? QZ[aZ] = sZ : Array.isArray(sZ) ? QZ[aZ] = sZ.map((ZZ => GZ(ZZ, QZ))) : ("object" === pZ && null !== sZ && (sZ = GZ(sZ)), QZ[aZ] = sZ)
        }
        return QZ
      }
      class pZ {
        constructor() {
          let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ZZ] = !1, this[fZ] = !0;
          for (let ZZ in QZ)
            if ("nodes" === ZZ) {
              this.nodes = [];
              for (let fZ of QZ[ZZ]) "function" === typeof fZ.clone ? this.append(fZ.clone()) : this.append(fZ)
            } else this[ZZ] = QZ[ZZ]
        }
        addToError(ZZ) {
          if (ZZ.postcssNode = this, ZZ.stack && this.source && /\n\s{4}at /.test(ZZ.stack)) {
            let fZ = this.source;
            ZZ.stack = ZZ.stack.replace(/\n\s{4}at /, `$&${fZ.input.from}:${fZ.start.line}:${fZ.start.column}$&`)
          }
          return ZZ
        }
        after(ZZ) {
          return this.parent.insertAfter(this, ZZ), this
        }
        assign() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let fZ in ZZ) this[fZ] = ZZ[fZ];
          return this
        }
        before(ZZ) {
          return this.parent.insertBefore(this, ZZ), this
        }
        cleanRaws(ZZ) {
          delete this.raws.before, delete this.raws.after, ZZ || delete this.raws.between
        }
        clone() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            fZ = GZ(this);
          for (let QZ in ZZ) fZ[QZ] = ZZ[QZ];
          return fZ
        }
        cloneAfter() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            fZ = this.clone(ZZ);
          return this.parent.insertAfter(this, fZ), fZ
        }
        cloneBefore() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            fZ = this.clone(ZZ);
          return this.parent.insertBefore(this, fZ), fZ
        }
        error(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: QZ,
              start: aZ
            } = this.rangeBy(fZ);
            return this.source.input.error(ZZ, {
              column: aZ.column,
              line: aZ.line
            }, {
              column: QZ.column,
              line: QZ.line
            }, fZ)
          }
          return new QZ(ZZ)
        }
        getProxyProcessor() {
          return {
            get: (ZZ, fZ) => "proxyOf" === fZ ? ZZ : "root" === fZ ? () => ZZ.root().toProxy() : ZZ[fZ],
            set: (ZZ, fZ, QZ) => (ZZ[fZ] === QZ || (ZZ[fZ] = QZ, "prop" !== fZ && "value" !== fZ && "name" !== fZ && "params" !== fZ && "important" !== fZ && "text" !== fZ || ZZ.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ZZ]) {
            this[ZZ] = !1;
            let fZ = this;
            for (; fZ = fZ.parent;) fZ[ZZ] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ZZ = this.parent.index(this);
          return this.parent.nodes[ZZ + 1]
        }
        positionBy(ZZ, fZ) {
          let QZ = this.source.start;
          if (ZZ.index) QZ = this.positionInside(ZZ.index, fZ);
          else if (ZZ.word) {
            let aZ = (fZ = this.toString()).indexOf(ZZ.word); - 1 !== aZ && (QZ = this.positionInside(aZ, fZ))
          }
          return QZ
        }
        positionInside(ZZ, fZ) {
          let QZ = fZ || this.toString(),
            aZ = this.source.start.column,
            sZ = this.source.start.line;
          for (let GZ = 0; GZ < ZZ; GZ++) "\n" === QZ[GZ] ? (aZ = 1, sZ += 1) : aZ += 1;
          return {
            column: aZ,
            line: sZ
          }
        }
        prev() {
          if (!this.parent) return;
          let ZZ = this.parent.index(this);
          return this.parent.nodes[ZZ - 1]
        }
        rangeBy(ZZ) {
          let fZ = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            QZ = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: fZ.column + 1,
              line: fZ.line
            };
          if (ZZ.word) {
            let aZ = this.toString(),
              sZ = aZ.indexOf(ZZ.word); - 1 !== sZ && (fZ = this.positionInside(sZ, aZ), QZ = this.positionInside(sZ + ZZ.word.length, aZ))
          } else ZZ.start ? fZ = {
            column: ZZ.start.column,
            line: ZZ.start.line
          } : ZZ.index && (fZ = this.positionInside(ZZ.index)), ZZ.end ? QZ = {
            column: ZZ.end.column,
            line: ZZ.end.line
          } : "number" === typeof ZZ.endIndex ? QZ = this.positionInside(ZZ.endIndex) : ZZ.index && (QZ = this.positionInside(ZZ.index + 1));
          return (QZ.line < fZ.line || QZ.line === fZ.line && QZ.column <= fZ.column) && (QZ = {
            column: fZ.column + 1,
            line: fZ.line
          }), {
            end: QZ,
            start: fZ
          }
        }
        raw(ZZ, fZ) {
          return (new aZ).raw(this, ZZ, fZ)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let aZ = this,
              sZ = !1;
            for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
            for (let ZZ of fZ) ZZ === this ? sZ = !0 : sZ ? (this.parent.insertAfter(aZ, ZZ), aZ = ZZ) : this.parent.insertBefore(aZ, ZZ);
            sZ || this.remove()
          }
          return this
        }
        root() {
          let ZZ = this;
          for (; ZZ.parent && "document" !== ZZ.parent.type;) ZZ = ZZ.parent;
          return ZZ
        }
        toJSON(ZZ, fZ) {
          let QZ = {},
            aZ = null == fZ;
          fZ = fZ || new Map;
          let sZ = 0;
          for (let GZ in this) {
            if (!Object.prototype.hasOwnProperty.call(this, GZ)) continue;
            if ("parent" === GZ || "proxyCache" === GZ) continue;
            let ZZ = this[GZ];
            if (Array.isArray(ZZ)) QZ[GZ] = ZZ.map((ZZ => "object" === typeof ZZ && ZZ.toJSON ? ZZ.toJSON(null, fZ) : ZZ));
            else if ("object" === typeof ZZ && ZZ.toJSON) QZ[GZ] = ZZ.toJSON(null, fZ);
            else if ("source" === GZ) {
              let aZ = fZ.get(ZZ.input);
              null == aZ && (aZ = sZ, fZ.set(ZZ.input, sZ), sZ++), QZ[GZ] = {
                end: ZZ.end,
                inputId: aZ,
                start: ZZ.start
              }
            } else QZ[GZ] = ZZ
          }
          return aZ && (QZ.inputs = [...fZ.keys()].map((ZZ => ZZ.toJSON()))), QZ
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ;
          ZZ.stringify && (ZZ = ZZ.stringify);
          let fZ = "";
          return ZZ(this, (ZZ => {
            fZ += ZZ
          })), fZ
        }
        warn(ZZ, fZ, QZ) {
          let aZ = {
            node: this
          };
          for (let sZ in QZ) aZ[sZ] = QZ[sZ];
          return ZZ.warn(fZ, aZ)
        }
        get proxyOf() {
          return this
        }
      }
      return Lf = pZ, pZ.default = pZ, Lf
    }

    function MQ() {
      if (Xf) return Mf;
      Xf = 1;
      let ZZ = eQ();
      class fZ extends ZZ {
        constructor(ZZ) {
          ZZ && "undefined" !== typeof ZZ.value && "string" !== typeof ZZ.value && (ZZ = {
            ...ZZ,
            value: String(ZZ.value)
          }), super(ZZ), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Mf = fZ, fZ.default = fZ, Mf
    }

    function XQ() {
      if (Ef) return df;
      Ef = 1;
      return df = {
        nanoid: function() {
          let ZZ = "",
            fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; fZ--;) ZZ += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ZZ
        },
        customAlphabet: function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let QZ = "",
              aZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fZ;
            for (; aZ--;) QZ += ZZ[Math.random() * ZZ.length | 0];
            return QZ
          }
        }
      }, df
    }

    function dQ() {
      if (Hf) return tf;
      Hf = 1;
      let {
        SourceMapConsumer: ZZ,
        SourceMapGenerator: fZ
      } = zf, {
        existsSync: QZ,
        readFileSync: aZ
      } = zf, {
        dirname: sZ,
        join: GZ
      } = zf;
      class pZ {
        constructor(ZZ, fZ) {
          if (!1 === fZ.map) return;
          this.loadAnnotation(ZZ), this.inline = this.startWith(this.annotation, "data:");
          let QZ = fZ.map ? fZ.map.prev : void 0,
            aZ = this.loadMap(fZ.from, QZ);
          !this.mapFile && fZ.from && (this.mapFile = fZ.from), this.mapFile && (this.root = sZ(this.mapFile)), aZ && (this.text = aZ)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ZZ(this.text)), this.consumerCache
        }
        decodeInline(ZZ) {
          if (/^data:application\/json;charset=utf-?8,/.test(ZZ) || /^data:application\/json,/.test(ZZ)) return decodeURIComponent(ZZ.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ZZ) || /^data:application\/json;base64,/.test(ZZ)) return fZ = ZZ.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(fZ, "base64").toString() : window.atob(fZ);
          var fZ;
          let QZ = ZZ.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + QZ)
        }
        getAnnotationURL(ZZ) {
          return ZZ.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ZZ) {
          return "object" === typeof ZZ && ("string" === typeof ZZ.mappings || "string" === typeof ZZ._mappings || Array.isArray(ZZ.sections))
        }
        loadAnnotation(ZZ) {
          let fZ = ZZ.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!fZ) return;
          let QZ = ZZ.lastIndexOf(fZ.pop()),
            aZ = ZZ.indexOf("*/", QZ);
          QZ > -1 && aZ > -1 && (this.annotation = this.getAnnotationURL(ZZ.substring(QZ, aZ)))
        }
        loadFile(ZZ) {
          if (this.root = sZ(ZZ), QZ(ZZ)) return this.mapFile = ZZ, aZ(ZZ, "utf-8").toString().trim()
        }
        loadMap(QZ, aZ) {
          if (!1 === aZ) return !1;
          if (aZ) {
            if ("string" === typeof aZ) return aZ;
            if ("function" !== typeof aZ) {
              if (aZ instanceof ZZ) return fZ.fromSourceMap(aZ).toString();
              if (aZ instanceof fZ) return aZ.toString();
              if (this.isMap(aZ)) return JSON.stringify(aZ);
              throw new Error("Unsupported previous source map format: " + aZ.toString())
            } {
              let ZZ = aZ(QZ);
              if (ZZ) {
                let fZ = this.loadFile(ZZ);
                if (!fZ) throw new Error("Unable to load previous source map: " + ZZ.toString());
                return fZ
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ZZ = this.annotation;
              return QZ && (ZZ = GZ(sZ(QZ), ZZ)), this.loadFile(ZZ)
            }
          }
        }
        startWith(ZZ, fZ) {
          return !!ZZ && ZZ.substr(0, fZ.length) === fZ
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return tf = pZ, pZ.default = pZ, tf
    }

    function EQ() {
      if (Uf) return Pf;
      Uf = 1;
      let {
        SourceMapConsumer: ZZ,
        SourceMapGenerator: fZ
      } = zf, {
        fileURLToPath: QZ,
        pathToFileURL: aZ
      } = zf, {
        isAbsolute: sZ,
        resolve: GZ
      } = zf, {
        nanoid: pZ
      } = XQ(), yZ = zf, rZ = nf(), NZ = dQ(), gZ = Symbol("fromOffsetCache"), IZ = Boolean(ZZ && fZ), CZ = Boolean(GZ && sZ);
      class KZ {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ZZ || "undefined" === typeof ZZ || "object" === typeof ZZ && !ZZ.toString) throw new Error(`PostCSS received ${ZZ} instead of CSS string`);
          if (this.css = ZZ.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, fZ.from && (!CZ || /^\w+:\/\//.test(fZ.from) || sZ(fZ.from) ? this.file = fZ.from : this.file = GZ(fZ.from)), CZ && IZ) {
            let ZZ = new NZ(this.css, fZ);
            if (ZZ.text) {
              this.map = ZZ;
              let fZ = ZZ.consumer().file;
              !this.file && fZ && (this.file = this.mapResolve(fZ))
            }
          }
          this.file || (this.id = "<input css " + pZ(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ZZ, fZ, QZ) {
          let sZ, GZ, pZ, yZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (fZ && "object" === typeof fZ) {
            let ZZ = fZ,
              aZ = QZ;
            if ("number" === typeof ZZ.offset) {
              let aZ = this.fromOffset(ZZ.offset);
              fZ = aZ.line, QZ = aZ.col
            } else fZ = ZZ.line, QZ = ZZ.column;
            if ("number" === typeof aZ.offset) {
              let ZZ = this.fromOffset(aZ.offset);
              GZ = ZZ.line, pZ = ZZ.col
            } else GZ = aZ.line, pZ = aZ.column
          } else if (!QZ) {
            let ZZ = this.fromOffset(fZ);
            fZ = ZZ.line, QZ = ZZ.col
          }
          let NZ = this.origin(fZ, QZ, GZ, pZ);
          return sZ = NZ ? new rZ(ZZ, void 0 === NZ.endLine ? NZ.line : {
            column: NZ.column,
            line: NZ.line
          }, void 0 === NZ.endLine ? NZ.column : {
            column: NZ.endColumn,
            line: NZ.endLine
          }, NZ.source, NZ.file, yZ.plugin) : new rZ(ZZ, void 0 === GZ ? fZ : {
            column: QZ,
            line: fZ
          }, void 0 === GZ ? QZ : {
            column: pZ,
            line: GZ
          }, this.css, this.file, yZ.plugin), sZ.input = {
            column: QZ,
            endColumn: pZ,
            endLine: GZ,
            line: fZ,
            source: this.css
          }, this.file && (aZ && (sZ.input.url = aZ(this.file).toString()), sZ.input.file = this.file), sZ
        }
        fromOffset(ZZ) {
          let fZ, QZ;
          if (this[gZ]) QZ = this[gZ];
          else {
            let ZZ = this.css.split("\n");
            QZ = new Array(ZZ.length);
            let fZ = 0;
            for (let aZ = 0, sZ = ZZ.length; aZ < sZ; aZ++) QZ[aZ] = fZ, fZ += ZZ[aZ].length + 1;
            this[gZ] = QZ
          }
          fZ = QZ[QZ.length - 1];
          let aZ = 0;
          if (ZZ >= fZ) aZ = QZ.length - 1;
          else {
            let fZ, sZ = QZ.length - 2;
            for (; aZ < sZ;)
              if (fZ = aZ + (sZ - aZ >> 1), ZZ < QZ[fZ]) sZ = fZ - 1;
              else {
                if (!(ZZ >= QZ[fZ + 1])) {
                  aZ = fZ;
                  break
                }
                aZ = fZ + 1
              }
          }
          return {
            col: ZZ - QZ[aZ] + 1,
            line: aZ + 1
          }
        }
        mapResolve(ZZ) {
          return /^\w+:\/\//.test(ZZ) ? ZZ : GZ(this.map.consumer().sourceRoot || this.map.root || ".", ZZ)
        }
        origin(ZZ, fZ, GZ, pZ) {
          if (!this.map) return !1;
          let yZ, rZ, NZ = this.map.consumer(),
            gZ = NZ.originalPositionFor({
              column: fZ,
              line: ZZ
            });
          if (!gZ.source) return !1;
          "number" === typeof GZ && (yZ = NZ.originalPositionFor({
            column: pZ,
            line: GZ
          })), rZ = sZ(gZ.source) ? aZ(gZ.source) : new URL(gZ.source, this.map.consumer().sourceRoot || aZ(this.map.mapFile));
          let IZ = {
            column: gZ.column,
            endColumn: yZ && yZ.column,
            endLine: yZ && yZ.line,
            line: gZ.line,
            url: rZ.toString()
          };
          if ("file:" === rZ.protocol) {
            if (!QZ) throw new Error("file: protocol is not available in this PostCSS build");
            IZ.file = QZ(rZ)
          }
          let CZ = NZ.sourceContentFor(gZ.source);
          return CZ && (IZ.source = CZ), IZ
        }
        toJSON() {
          let ZZ = {};
          for (let fZ of ["hasBOM", "css", "file", "id"]) null != this[fZ] && (ZZ[fZ] = this[fZ]);
          return this.map && (ZZ.map = {
            ...this.map
          }, ZZ.map.consumerCache && (ZZ.map.consumerCache = void 0)), ZZ
        }
        get from() {
          return this.file || this.id
        }
      }
      return Pf = KZ, KZ.default = KZ, yZ && yZ.registerInput && yZ.registerInput(KZ), Pf
    }

    function tQ() {
      if (Vf) return kf;
      Vf = 1;
      let {
        SourceMapConsumer: ZZ,
        SourceMapGenerator: fZ
      } = zf, {
        dirname: QZ,
        relative: aZ,
        resolve: sZ,
        sep: GZ
      } = zf, {
        pathToFileURL: pZ
      } = zf, yZ = EQ(), rZ = Boolean(ZZ && fZ), NZ = Boolean(QZ && sZ && aZ && GZ);
      return kf = class {
        constructor(ZZ, fZ, QZ, aZ) {
          this.stringify = ZZ, this.mapOpts = QZ.map || {}, this.root = fZ, this.opts = QZ, this.css = aZ, this.originalCSS = aZ, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ZZ;
          ZZ = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let fZ = "\n";
          this.css.includes("\r\n") && (fZ = "\r\n"), this.css += fZ + "/*# sourceMappingURL=" + ZZ + " */"
        }
        applyPrevMaps() {
          for (let fZ of this.previous()) {
            let aZ, sZ = this.toUrl(this.path(fZ.file)),
              GZ = fZ.root || QZ(fZ.file);
            !1 === this.mapOpts.sourcesContent ? (aZ = new ZZ(fZ.text), aZ.sourcesContent && (aZ.sourcesContent = null)) : aZ = fZ.consumer(), this.map.applySourceMap(aZ, sZ, this.toUrl(this.path(GZ)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ZZ;
              for (let fZ = this.root.nodes.length - 1; fZ >= 0; fZ--) ZZ = this.root.nodes[fZ], "comment" === ZZ.type && 0 === ZZ.text.indexOf("# sourceMappingURL=") && this.root.removeChild(fZ)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), NZ && rZ && this.isMap()) return this.generateMap();
          {
            let ZZ = "";
            return this.stringify(this.root, (fZ => {
              ZZ += fZ
            })), [ZZ]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ZZ = this.previous()[0].consumer();
            ZZ.file = this.outputFile(), this.map = fZ.fromSourceMap(ZZ, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new fZ({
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
          this.css = "", this.map = new fZ({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ZZ, QZ, aZ = 1,
            sZ = 1,
            GZ = "<no source>",
            pZ = {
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
          this.stringify(this.root, ((fZ, yZ, rZ) => {
            if (this.css += fZ, yZ && "end" !== rZ && (pZ.generated.line = aZ, pZ.generated.column = sZ - 1, yZ.source && yZ.source.start ? (pZ.source = this.sourcePath(yZ), pZ.original.line = yZ.source.start.line, pZ.original.column = yZ.source.start.column - 1, this.map.addMapping(pZ)) : (pZ.source = GZ, pZ.original.line = 1, pZ.original.column = 0, this.map.addMapping(pZ))), ZZ = fZ.match(/\n/g), ZZ ? (aZ += ZZ.length, QZ = fZ.lastIndexOf("\n"), sZ = fZ.length - QZ) : sZ += fZ.length, yZ && "start" !== rZ) {
              let ZZ = yZ.parent || {
                raws: {}
              };
              ("decl" === yZ.type || "atrule" === yZ.type && !yZ.nodes) && yZ === ZZ.last && !ZZ.raws.semicolon || (yZ.source && yZ.source.end ? (pZ.source = this.sourcePath(yZ), pZ.original.line = yZ.source.end.line, pZ.original.column = yZ.source.end.column - 1, pZ.generated.line = aZ, pZ.generated.column = sZ - 2, this.map.addMapping(pZ)) : (pZ.source = GZ, pZ.original.line = 1, pZ.original.column = 0, pZ.generated.line = aZ, pZ.generated.column = sZ - 1, this.map.addMapping(pZ)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ZZ => ZZ.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ZZ = this.mapOpts.annotation;
          return ("undefined" === typeof ZZ || !0 === ZZ) && (!this.previous().length || this.previous().some((ZZ => ZZ.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ZZ => ZZ.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ZZ) {
          if (this.mapOpts.absolute) return ZZ;
          if (60 === ZZ.charCodeAt(0)) return ZZ;
          if (/^\w+:\/\//.test(ZZ)) return ZZ;
          let fZ = this.memoizedPaths.get(ZZ);
          if (fZ) return fZ;
          let GZ = this.opts.to ? QZ(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (GZ = QZ(sZ(GZ, this.mapOpts.annotation)));
          let pZ = aZ(GZ, ZZ);
          return this.memoizedPaths.set(ZZ, pZ), pZ
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ZZ => {
              if (ZZ.source && ZZ.source.input.map) {
                let fZ = ZZ.source.input.map;
                this.previousMaps.includes(fZ) || this.previousMaps.push(fZ)
              }
            }));
            else {
              let ZZ = new yZ(this.originalCSS, this.opts);
              ZZ.map && this.previousMaps.push(ZZ.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ZZ = {};
          if (this.root) this.root.walk((fZ => {
            if (fZ.source) {
              let QZ = fZ.source.input.from;
              if (QZ && !ZZ[QZ]) {
                ZZ[QZ] = !0;
                let aZ = this.usesFileUrls ? this.toFileUrl(QZ) : this.toUrl(this.path(QZ));
                this.map.setSourceContent(aZ, fZ.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ZZ = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ZZ, this.css)
          }
        }
        sourcePath(ZZ) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ZZ.source.input.from) : this.toUrl(this.path(ZZ.source.input.from))
        }
        toBase64(ZZ) {
          return Buffer ? Buffer.from(ZZ).toString("base64") : window.btoa(unescape(encodeURIComponent(ZZ)))
        }
        toFileUrl(ZZ) {
          let fZ = this.memoizedFileURLs.get(ZZ);
          if (fZ) return fZ;
          if (pZ) {
            let fZ = pZ(ZZ).toString();
            return this.memoizedFileURLs.set(ZZ, fZ), fZ
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ZZ) {
          let fZ = this.memoizedURLs.get(ZZ);
          if (fZ) return fZ;
          "\\" === GZ && (ZZ = ZZ.replace(/\\/g, "/"));
          let QZ = encodeURI(ZZ).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ZZ, QZ), QZ
        }
      }
    }

    function iQ() {
      if (Yf) return Df;
      Yf = 1;
      let ZZ = eQ();
      class fZ extends ZZ {
        constructor(ZZ) {
          super(ZZ), this.type = "comment"
        }
      }
      return Df = fZ, fZ.default = fZ, Df
    }

    function HQ() {
      if (Ff) return Of;
      Ff = 1;
      let ZZ, fZ, QZ, aZ, {
          isClean: sZ,
          my: GZ
        } = WQ(),
        pZ = MQ(),
        yZ = iQ(),
        rZ = eQ();

      function NZ(ZZ) {
        return ZZ.map((ZZ => (ZZ.nodes && (ZZ.nodes = NZ(ZZ.nodes)), delete ZZ.source, ZZ)))
      }

      function gZ(ZZ) {
        if (ZZ[sZ] = !1, ZZ.proxyOf.nodes)
          for (let fZ of ZZ.proxyOf.nodes) gZ(fZ)
      }
      class IZ extends rZ {
        append() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          for (let aZ of fZ) {
            let ZZ = this.normalize(aZ, this.last);
            for (let fZ of ZZ) this.proxyOf.nodes.push(fZ)
          }
          return this.markDirty(), this
        }
        cleanRaws(ZZ) {
          if (super.cleanRaws(ZZ), this.nodes)
            for (let fZ of this.nodes) fZ.cleanRaws(ZZ)
        }
        each(ZZ) {
          if (!this.proxyOf.nodes) return;
          let fZ, QZ, aZ = this.getIterator();
          for (; this.indexes[aZ] < this.proxyOf.nodes.length && (fZ = this.indexes[aZ], QZ = ZZ(this.proxyOf.nodes[fZ], fZ), !1 !== QZ);) this.indexes[aZ] += 1;
          return delete this.indexes[aZ], QZ
        }
        every(ZZ) {
          return this.nodes.every(ZZ)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ZZ = this.lastEach;
          return this.indexes[ZZ] = 0, ZZ
        }
        getProxyProcessor() {
          return {
            get: (ZZ, fZ) => "proxyOf" === fZ ? ZZ : ZZ[fZ] ? "each" === fZ || "string" === typeof fZ && fZ.startsWith("walk") ? function() {
              for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
              return ZZ[fZ](...aZ.map((ZZ => "function" === typeof ZZ ? (fZ, QZ) => ZZ(fZ.toProxy(), QZ) : ZZ)))
            } : "every" === fZ || "some" === fZ ? QZ => ZZ[fZ]((function(ZZ) {
              for (var fZ = arguments.length, aZ = new Array(fZ > 1 ? fZ - 1 : 0), sZ = 1; sZ < fZ; sZ++) aZ[sZ - 1] = arguments[sZ];
              return QZ(ZZ.toProxy(), ...aZ)
            })) : "root" === fZ ? () => ZZ.root().toProxy() : "nodes" === fZ ? ZZ.nodes.map((ZZ => ZZ.toProxy())) : "first" === fZ || "last" === fZ ? ZZ[fZ].toProxy() : ZZ[fZ] : ZZ[fZ],
            set: (ZZ, fZ, QZ) => (ZZ[fZ] === QZ || (ZZ[fZ] = QZ, "name" !== fZ && "params" !== fZ && "selector" !== fZ || ZZ.markDirty()), !0)
          }
        }
        index(ZZ) {
          return "number" === typeof ZZ ? ZZ : (ZZ.proxyOf && (ZZ = ZZ.proxyOf), this.proxyOf.nodes.indexOf(ZZ))
        }
        insertAfter(ZZ, fZ) {
          let QZ, aZ = this.index(ZZ),
            sZ = this.normalize(fZ, this.proxyOf.nodes[aZ]).reverse();
          aZ = this.index(ZZ);
          for (let GZ of sZ) this.proxyOf.nodes.splice(aZ + 1, 0, GZ);
          for (let GZ in this.indexes) QZ = this.indexes[GZ], aZ < QZ && (this.indexes[GZ] = QZ + sZ.length);
          return this.markDirty(), this
        }
        insertBefore(ZZ, fZ) {
          let QZ, aZ = this.index(ZZ),
            sZ = 0 === aZ && "prepend",
            GZ = this.normalize(fZ, this.proxyOf.nodes[aZ], sZ).reverse();
          aZ = this.index(ZZ);
          for (let pZ of GZ) this.proxyOf.nodes.splice(aZ, 0, pZ);
          for (let pZ in this.indexes) QZ = this.indexes[pZ], aZ <= QZ && (this.indexes[pZ] = QZ + GZ.length);
          return this.markDirty(), this
        }
        normalize(aZ, rZ) {
          if ("string" === typeof aZ) aZ = NZ(ZZ(aZ).nodes);
          else if ("undefined" === typeof aZ) aZ = [];
          else if (Array.isArray(aZ)) {
            aZ = aZ.slice(0);
            for (let ZZ of aZ) ZZ.parent && ZZ.parent.removeChild(ZZ, "ignore")
          } else if ("root" === aZ.type && "document" !== this.type) {
            aZ = aZ.nodes.slice(0);
            for (let ZZ of aZ) ZZ.parent && ZZ.parent.removeChild(ZZ, "ignore")
          } else if (aZ.type) aZ = [aZ];
          else if (aZ.prop) {
            if ("undefined" === typeof aZ.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof aZ.value && (aZ.value = String(aZ.value)), aZ = [new pZ(aZ)]
          } else if (aZ.selector) aZ = [new fZ(aZ)];
          else if (aZ.name) aZ = [new QZ(aZ)];
          else {
            if (!aZ.text) throw new Error("Unknown node type in node creation");
            aZ = [new yZ(aZ)]
          }
          return aZ.map((ZZ => (ZZ[GZ] || IZ.rebuild(ZZ), (ZZ = ZZ.proxyOf).parent && ZZ.parent.removeChild(ZZ), ZZ[sZ] && gZ(ZZ), "undefined" === typeof ZZ.raws.before && rZ && "undefined" !== typeof rZ.raws.before && (ZZ.raws.before = rZ.raws.before.replace(/\S/g, "")), ZZ.parent = this.proxyOf, ZZ)))
        }
        prepend() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          fZ = fZ.reverse();
          for (let aZ of fZ) {
            let ZZ = this.normalize(aZ, this.first, "prepend").reverse();
            for (let fZ of ZZ) this.proxyOf.nodes.unshift(fZ);
            for (let fZ in this.indexes) this.indexes[fZ] = this.indexes[fZ] + ZZ.length
          }
          return this.markDirty(), this
        }
        push(ZZ) {
          return ZZ.parent = this, this.proxyOf.nodes.push(ZZ), this
        }
        removeAll() {
          for (let ZZ of this.proxyOf.nodes) ZZ.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ZZ) {
          let fZ;
          ZZ = this.index(ZZ), this.proxyOf.nodes[ZZ].parent = void 0, this.proxyOf.nodes.splice(ZZ, 1);
          for (let QZ in this.indexes) fZ = this.indexes[QZ], fZ >= ZZ && (this.indexes[QZ] = fZ - 1);
          return this.markDirty(), this
        }
        replaceValues(ZZ, fZ, QZ) {
          return QZ || (QZ = fZ, fZ = {}), this.walkDecls((aZ => {
            fZ.props && !fZ.props.includes(aZ.prop) || fZ.fast && !aZ.value.includes(fZ.fast) || (aZ.value = aZ.value.replace(ZZ, QZ))
          })), this.markDirty(), this
        }
        some(ZZ) {
          return this.nodes.some(ZZ)
        }
        walk(ZZ) {
          return this.each(((fZ, QZ) => {
            let aZ;
            try {
              aZ = ZZ(fZ, QZ)
            } catch (sZ) {
              throw fZ.addToError(sZ)
            }
            return !1 !== aZ && fZ.walk && (aZ = fZ.walk(ZZ)), aZ
          }))
        }
        walkAtRules(ZZ, fZ) {
          return fZ ? ZZ instanceof RegExp ? this.walk(((QZ, aZ) => {
            if ("atrule" === QZ.type && ZZ.test(QZ.name)) return fZ(QZ, aZ)
          })) : this.walk(((QZ, aZ) => {
            if ("atrule" === QZ.type && QZ.name === ZZ) return fZ(QZ, aZ)
          })) : (fZ = ZZ, this.walk(((ZZ, QZ) => {
            if ("atrule" === ZZ.type) return fZ(ZZ, QZ)
          })))
        }
        walkComments(ZZ) {
          return this.walk(((fZ, QZ) => {
            if ("comment" === fZ.type) return ZZ(fZ, QZ)
          }))
        }
        walkDecls(ZZ, fZ) {
          return fZ ? ZZ instanceof RegExp ? this.walk(((QZ, aZ) => {
            if ("decl" === QZ.type && ZZ.test(QZ.prop)) return fZ(QZ, aZ)
          })) : this.walk(((QZ, aZ) => {
            if ("decl" === QZ.type && QZ.prop === ZZ) return fZ(QZ, aZ)
          })) : (fZ = ZZ, this.walk(((ZZ, QZ) => {
            if ("decl" === ZZ.type) return fZ(ZZ, QZ)
          })))
        }
        walkRules(ZZ, fZ) {
          return fZ ? ZZ instanceof RegExp ? this.walk(((QZ, aZ) => {
            if ("rule" === QZ.type && ZZ.test(QZ.selector)) return fZ(QZ, aZ)
          })) : this.walk(((QZ, aZ) => {
            if ("rule" === QZ.type && QZ.selector === ZZ) return fZ(QZ, aZ)
          })) : (fZ = ZZ, this.walk(((ZZ, QZ) => {
            if ("rule" === ZZ.type) return fZ(ZZ, QZ)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return IZ.registerParse = fZ => {
        ZZ = fZ
      }, IZ.registerRule = ZZ => {
        fZ = ZZ
      }, IZ.registerAtRule = ZZ => {
        QZ = ZZ
      }, IZ.registerRoot = ZZ => {
        aZ = ZZ
      }, Of = IZ, IZ.default = IZ, IZ.rebuild = ZZ => {
        "atrule" === ZZ.type ? Object.setPrototypeOf(ZZ, QZ.prototype) : "rule" === ZZ.type ? Object.setPrototypeOf(ZZ, fZ.prototype) : "decl" === ZZ.type ? Object.setPrototypeOf(ZZ, pZ.prototype) : "comment" === ZZ.type ? Object.setPrototypeOf(ZZ, yZ.prototype) : "root" === ZZ.type && Object.setPrototypeOf(ZZ, aZ.prototype), ZZ[GZ] = !0, ZZ.nodes && ZZ.nodes.forEach((ZZ => {
          IZ.rebuild(ZZ)
        }))
      }, Of
    }

    function PQ() {
      if (Rf) return Tf;
      Rf = 1;
      let ZZ, fZ, QZ = HQ();
      class aZ extends QZ {
        constructor(ZZ) {
          super({
            type: "document",
            ...ZZ
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ZZ(new fZ, this, QZ).stringify()
        }
      }
      return aZ.registerLazyResult = fZ => {
        ZZ = fZ
      }, aZ.registerProcessor = ZZ => {
        fZ = ZZ
      }, Tf = aZ, aZ.default = aZ, Tf
    }

    function UQ() {
      if (lf) return mf;
      lf = 1;
      let ZZ = {};
      return mf = function(fZ) {
        ZZ[fZ] || (ZZ[fZ] = !0, "undefined" !== typeof console && console.warn && console.warn(fZ))
      }
    }

    function kQ() {
      if (wf) return xf;
      wf = 1;
      class ZZ {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ZZ, fZ.node && fZ.node.source) {
            let ZZ = fZ.node.rangeBy(fZ);
            this.line = ZZ.start.line, this.column = ZZ.start.column, this.endLine = ZZ.end.line, this.endColumn = ZZ.end.column
          }
          for (let QZ in fZ) this[QZ] = fZ[QZ]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return xf = ZZ, ZZ.default = ZZ, xf
    }

    function VQ() {
      if (Bf) return jf;
      Bf = 1;
      let ZZ = kQ();
      class fZ {
        constructor(ZZ, fZ, QZ) {
          this.processor = ZZ, this.messages = [], this.root = fZ, this.opts = QZ, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(fZ) {
          let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          QZ.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (QZ.plugin = this.lastPlugin.postcssPlugin);
          let aZ = new ZZ(fZ, QZ);
          return this.messages.push(aZ), aZ
        }
        warnings() {
          return this.messages.filter((ZZ => "warning" === ZZ.type))
        }
        get content() {
          return this.css
        }
      }
      return jf = fZ, fZ.default = fZ, jf
    }

    function DQ() {
      if (aQ) return QQ;
      aQ = 1;
      let ZZ = HQ();
      class fZ extends ZZ {
        constructor(ZZ) {
          super(ZZ), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return QQ = fZ, fZ.default = fZ, ZZ.registerAtRule(fZ), QQ
    }

    function YQ() {
      if (GQ) return sQ;
      GQ = 1;
      let ZZ, fZ, QZ = HQ();
      class aZ extends QZ {
        constructor(ZZ) {
          super(ZZ), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ZZ, fZ, QZ) {
          let aZ = super.normalize(ZZ);
          if (fZ)
            if ("prepend" === QZ) this.nodes.length > 1 ? fZ.raws.before = this.nodes[1].raws.before : delete fZ.raws.before;
            else if (this.first !== fZ)
            for (let sZ of aZ) sZ.raws.before = fZ.raws.before;
          return aZ
        }
        removeChild(ZZ, fZ) {
          let QZ = this.index(ZZ);
          return !fZ && 0 === QZ && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[QZ].raws.before), super.removeChild(ZZ)
        }
        toResult() {
          let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ZZ(new fZ, this, QZ).stringify()
        }
      }
      return aZ.registerLazyResult = fZ => {
        ZZ = fZ
      }, aZ.registerProcessor = ZZ => {
        fZ = ZZ
      }, sQ = aZ, aZ.default = aZ, QZ.registerRoot(aZ), sQ
    }

    function OQ() {
      if (yQ) return pQ;
      yQ = 1;
      let ZZ = {
        comma: fZ => ZZ.split(fZ, [","], !0),
        space: fZ => ZZ.split(fZ, [" ", "\n", "\t"]),
        split(ZZ, fZ, QZ) {
          let aZ = [],
            sZ = "",
            GZ = !1,
            pZ = 0,
            yZ = !1,
            rZ = "",
            NZ = !1;
          for (let gZ of ZZ) NZ ? NZ = !1 : "\\" === gZ ? NZ = !0 : yZ ? gZ === rZ && (yZ = !1) : '"' === gZ || "'" === gZ ? (yZ = !0, rZ = gZ) : "(" === gZ ? pZ += 1 : ")" === gZ ? pZ > 0 && (pZ -= 1) : 0 === pZ && fZ.includes(gZ) && (GZ = !0), GZ ? ("" !== sZ && aZ.push(sZ.trim()), sZ = "", GZ = !1) : sZ += gZ;
          return (QZ || "" !== sZ) && aZ.push(sZ.trim()), aZ
        }
      };
      return pQ = ZZ, ZZ.default = ZZ, pQ
    }

    function FQ() {
      if (NQ) return rQ;
      NQ = 1;
      let ZZ = HQ(),
        fZ = OQ();
      class QZ extends ZZ {
        constructor(ZZ) {
          super(ZZ), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return fZ.comma(this.selector)
        }
        set selectors(ZZ) {
          let fZ = this.selector ? this.selector.match(/,\s*/) : null,
            QZ = fZ ? fZ[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ZZ.join(QZ)
        }
      }
      return rQ = QZ, QZ.default = QZ, ZZ.registerRule(QZ), rQ
    }

    function TQ() {
      if (IQ) return gQ;
      IQ = 1;
      let ZZ = MQ(),
        fZ = function() {
          if (fQ) return ZQ;
          fQ = 1;
          const ZZ = "'".charCodeAt(0),
            fZ = '"'.charCodeAt(0),
            QZ = "\\".charCodeAt(0),
            aZ = "/".charCodeAt(0),
            sZ = "\n".charCodeAt(0),
            GZ = " ".charCodeAt(0),
            pZ = "\f".charCodeAt(0),
            yZ = "\t".charCodeAt(0),
            rZ = "\r".charCodeAt(0),
            NZ = "[".charCodeAt(0),
            gZ = "]".charCodeAt(0),
            IZ = "(".charCodeAt(0),
            CZ = ")".charCodeAt(0),
            KZ = "{".charCodeAt(0),
            vZ = "}".charCodeAt(0),
            uZ = ";".charCodeAt(0),
            qZ = "*".charCodeAt(0),
            zZ = ":".charCodeAt(0),
            hZ = "@".charCodeAt(0),
            oZ = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            nZ = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            JZ = /.[\r\n"'(/\\]/,
            cZ = /[\da-f]/i;
          return ZQ = function(bZ) {
            let AZ, WZ, SZ, LZ, eZ, MZ, XZ, dZ, EZ, tZ, iZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              HZ = bZ.css.valueOf(),
              PZ = iZ.ignoreErrors,
              UZ = HZ.length,
              kZ = 0,
              VZ = [],
              DZ = [];

            function YZ(ZZ) {
              throw bZ.error("Unclosed " + ZZ, kZ)
            }
            return {
              back: function(ZZ) {
                DZ.push(ZZ)
              },
              endOfFile: function() {
                return 0 === DZ.length && kZ >= UZ
              },
              nextToken: function(bZ) {
                if (DZ.length) return DZ.pop();
                if (kZ >= UZ) return;
                let iZ = !!bZ && bZ.ignoreUnclosed;
                switch (AZ = HZ.charCodeAt(kZ), AZ) {
                  case sZ:
                  case GZ:
                  case yZ:
                  case rZ:
                  case pZ:
                    WZ = kZ;
                    do {
                      WZ += 1, AZ = HZ.charCodeAt(WZ)
                    } while (AZ === GZ || AZ === sZ || AZ === yZ || AZ === rZ || AZ === pZ);
                    tZ = ["space", HZ.slice(kZ, WZ)], kZ = WZ - 1;
                    break;
                  case NZ:
                  case gZ:
                  case KZ:
                  case vZ:
                  case zZ:
                  case uZ:
                  case CZ: {
                    let ZZ = String.fromCharCode(AZ);
                    tZ = [ZZ, ZZ, kZ];
                    break
                  }
                  case IZ:
                    if (dZ = VZ.length ? VZ.pop()[1] : "", EZ = HZ.charCodeAt(kZ + 1), "url" === dZ && EZ !== ZZ && EZ !== fZ && EZ !== GZ && EZ !== sZ && EZ !== yZ && EZ !== pZ && EZ !== rZ) {
                      WZ = kZ;
                      do {
                        if (MZ = !1, WZ = HZ.indexOf(")", WZ + 1), -1 === WZ) {
                          if (PZ || iZ) {
                            WZ = kZ;
                            break
                          }
                          YZ("bracket")
                        }
                        for (XZ = WZ; HZ.charCodeAt(XZ - 1) === QZ;) XZ -= 1, MZ = !MZ
                      } while (MZ);
                      tZ = ["brackets", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ
                    } else WZ = HZ.indexOf(")", kZ + 1), LZ = HZ.slice(kZ, WZ + 1), -1 === WZ || JZ.test(LZ) ? tZ = ["(", "(", kZ] : (tZ = ["brackets", LZ, kZ, WZ], kZ = WZ);
                    break;
                  case ZZ:
                  case fZ:
                    SZ = AZ === ZZ ? "'" : '"', WZ = kZ;
                    do {
                      if (MZ = !1, WZ = HZ.indexOf(SZ, WZ + 1), -1 === WZ) {
                        if (PZ || iZ) {
                          WZ = kZ + 1;
                          break
                        }
                        YZ("string")
                      }
                      for (XZ = WZ; HZ.charCodeAt(XZ - 1) === QZ;) XZ -= 1, MZ = !MZ
                    } while (MZ);
                    tZ = ["string", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ;
                    break;
                  case hZ:
                    oZ.lastIndex = kZ + 1, oZ.test(HZ), WZ = 0 === oZ.lastIndex ? HZ.length - 1 : oZ.lastIndex - 2, tZ = ["at-word", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ;
                    break;
                  case QZ:
                    for (WZ = kZ, eZ = !0; HZ.charCodeAt(WZ + 1) === QZ;) WZ += 1, eZ = !eZ;
                    if (AZ = HZ.charCodeAt(WZ + 1), eZ && AZ !== aZ && AZ !== GZ && AZ !== sZ && AZ !== yZ && AZ !== rZ && AZ !== pZ && (WZ += 1, cZ.test(HZ.charAt(WZ)))) {
                      for (; cZ.test(HZ.charAt(WZ + 1));) WZ += 1;
                      HZ.charCodeAt(WZ + 1) === GZ && (WZ += 1)
                    }
                    tZ = ["word", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ;
                    break;
                  default:
                    AZ === aZ && HZ.charCodeAt(kZ + 1) === qZ ? (WZ = HZ.indexOf("*/", kZ + 2) + 1, 0 === WZ && (PZ || iZ ? WZ = HZ.length : YZ("comment")), tZ = ["comment", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ) : (nZ.lastIndex = kZ + 1, nZ.test(HZ), WZ = 0 === nZ.lastIndex ? HZ.length - 1 : nZ.lastIndex - 2, tZ = ["word", HZ.slice(kZ, WZ + 1), kZ, WZ], VZ.push(tZ), kZ = WZ)
                }
                return kZ++, tZ
              },
              position: function() {
                return kZ
              }
            }
          }, ZQ
        }(),
        QZ = iQ(),
        aZ = DQ(),
        sZ = YQ(),
        GZ = FQ();
      const pZ = {
        empty: !0,
        space: !0
      };
      return gQ = class {
        constructor(ZZ) {
          this.input = ZZ, this.root = new sZ, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ZZ,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ZZ) {
          let fZ, QZ, sZ, GZ = new aZ;
          GZ.name = ZZ[1].slice(1), "" === GZ.name && this.unnamedAtrule(GZ, ZZ), this.init(GZ, ZZ[2]);
          let pZ = !1,
            yZ = !1,
            rZ = [],
            NZ = [];
          for (; !this.tokenizer.endOfFile();) {
            if (fZ = (ZZ = this.tokenizer.nextToken())[0], "(" === fZ || "[" === fZ ? NZ.push("(" === fZ ? ")" : "]") : "{" === fZ && NZ.length > 0 ? NZ.push("}") : fZ === NZ[NZ.length - 1] && NZ.pop(), 0 === NZ.length) {
              if (";" === fZ) {
                GZ.source.end = this.eW(ZZ[2]), GZ.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === fZ) {
                yZ = !0;
                break
              }
              if ("}" === fZ) {
                if (rZ.length > 0) {
                  for (sZ = rZ.length - 1, QZ = rZ[sZ]; QZ && "space" === QZ[0];) QZ = rZ[--sZ];
                  QZ && (GZ.source.end = this.eW(QZ[3] || QZ[2]), GZ.source.end.offset++)
                }
                this.end(ZZ);
                break
              }
              rZ.push(ZZ)
            } else rZ.push(ZZ);
            if (this.tokenizer.endOfFile()) {
              pZ = !0;
              break
            }
          }
          GZ.raws.between = this.spacesAndCommentsFromEnd(rZ), rZ.length ? (GZ.raws.afterName = this.spacesAndCommentsFromStart(rZ), this.raw(GZ, "params", rZ), pZ && (ZZ = rZ[rZ.length - 1], GZ.source.end = this.eW(ZZ[3] || ZZ[2]), GZ.source.end.offset++, this.spaces = GZ.raws.between, GZ.raws.between = "")) : (GZ.raws.afterName = "", GZ.params = ""), yZ && (GZ.nodes = [], this.current = GZ)
        }
        checkMissedSemicolon(ZZ) {
          let fZ = this.colon(ZZ);
          if (!1 === fZ) return;
          let QZ, aZ = 0;
          for (let sZ = fZ - 1; sZ >= 0 && (QZ = ZZ[sZ], "space" === QZ[0] || (aZ += 1, 2 !== aZ)); sZ--);
          throw this.input.error("Missed semicolon", "word" === QZ[0] ? QZ[3] + 1 : QZ[2])
        }
        colon(ZZ) {
          let fZ, QZ, aZ, sZ = 0;
          for (let [GZ, pZ] of ZZ.entries()) {
            if (fZ = pZ, QZ = fZ[0], "(" === QZ && (sZ += 1), ")" === QZ && (sZ -= 1), 0 === sZ && ":" === QZ) {
              if (aZ) {
                if ("word" === aZ[0] && "progid" === aZ[1]) continue;
                return GZ
              }
              this.doubleColon(fZ)
            }
            aZ = fZ
          }
          return !1
        }
        comment(ZZ) {
          let fZ = new QZ;
          this.init(fZ, ZZ[2]), fZ.source.end = this.eW(ZZ[3] || ZZ[2]), fZ.source.end.offset++;
          let aZ = ZZ[1].slice(2, -2);
          if (/^\s*$/.test(aZ)) fZ.text = "", fZ.raws.left = aZ, fZ.raws.right = "";
          else {
            let ZZ = aZ.match(/^(\s*)([^]*\S)(\s*)$/);
            fZ.text = ZZ[2], fZ.raws.left = ZZ[1], fZ.raws.right = ZZ[3]
          }
        }
        createTokenizer() {
          this.tokenizer = fZ(this.input)
        }
        decl(fZ, QZ) {
          let aZ = new ZZ;
          this.init(aZ, fZ[0][2]);
          let sZ, GZ = fZ[fZ.length - 1];
          for (";" === GZ[0] && (this.semicolon = !0, fZ.pop()), aZ.source.end = this.eW(GZ[3] || GZ[2] || function(ZZ) {
              for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) {
                let QZ = ZZ[fZ],
                  aZ = QZ[3] || QZ[2];
                if (aZ) return aZ
              }
            }(fZ)), aZ.source.end.offset++;
            "word" !== fZ[0][0];) 1 === fZ.length && this.unknownWord(fZ), aZ.raws.before += fZ.shift()[1];
          for (aZ.source.start = this.eW(fZ[0][2]), aZ.prop = ""; fZ.length;) {
            let ZZ = fZ[0][0];
            if (":" === ZZ || "space" === ZZ || "comment" === ZZ) break;
            aZ.prop += fZ.shift()[1]
          }
          for (aZ.raws.between = ""; fZ.length;) {
            if (sZ = fZ.shift(), ":" === sZ[0]) {
              aZ.raws.between += sZ[1];
              break
            }
            "word" === sZ[0] && /\w/.test(sZ[1]) && this.unknownWord([sZ]), aZ.raws.between += sZ[1]
          }
          "_" !== aZ.prop[0] && "*" !== aZ.prop[0] || (aZ.raws.before += aZ.prop[0], aZ.prop = aZ.prop.slice(1));
          let pZ, yZ = [];
          for (; fZ.length && (pZ = fZ[0][0], "space" === pZ || "comment" === pZ);) yZ.push(fZ.shift());
          this.precheckMissedSemicolon(fZ);
          for (let ZZ = fZ.length - 1; ZZ >= 0; ZZ--) {
            if (sZ = fZ[ZZ], "!important" === sZ[1].toLowerCase()) {
              aZ.important = !0;
              let QZ = this.stringFrom(fZ, ZZ);
              QZ = this.spacesFromEnd(fZ) + QZ, " !important" !== QZ && (aZ.raws.important = QZ);
              break
            }
            if ("important" === sZ[1].toLowerCase()) {
              let QZ = fZ.slice(0),
                sZ = "";
              for (let fZ = ZZ; fZ > 0; fZ--) {
                let ZZ = QZ[fZ][0];
                if (0 === sZ.trim().indexOf("!") && "space" !== ZZ) break;
                sZ = QZ.pop()[1] + sZ
              }
              0 === sZ.trim().indexOf("!") && (aZ.important = !0, aZ.raws.important = sZ, fZ = QZ)
            }
            if ("space" !== sZ[0] && "comment" !== sZ[0]) break
          }
          fZ.some((ZZ => "space" !== ZZ[0] && "comment" !== ZZ[0])) && (aZ.raws.between += yZ.map((ZZ => ZZ[1])).join(""), yZ = []), this.raw(aZ, "value", yZ.concat(fZ), QZ), aZ.value.includes(":") && !QZ && this.checkMissedSemicolon(fZ)
        }
        doubleColon(ZZ) {
          throw this.input.error("Double colon", {
            offset: ZZ[2]
          }, {
            offset: ZZ[2] + ZZ[1].length
          })
        }
        emptyRule(ZZ) {
          let fZ = new GZ;
          this.init(fZ, ZZ[2]), fZ.selector = "", fZ.raws.between = "", this.current = fZ
        }
        end(ZZ) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.eW(ZZ[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ZZ)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.eW(this.tokenizer.position())
        }
        freeSemicolon(ZZ) {
          if (this.spaces += ZZ[1], this.current.nodes) {
            let ZZ = this.current.nodes[this.current.nodes.length - 1];
            ZZ && "rule" === ZZ.type && !ZZ.raws.ownSemicolon && (ZZ.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        eW(ZZ) {
          let fZ = this.input.fromOffset(ZZ);
          return {
            column: fZ.col,
            line: fZ.line,
            offset: ZZ
          }
        }
        init(ZZ, fZ) {
          this.current.push(ZZ), ZZ.source = {
            input: this.input,
            start: this.eW(fZ)
          }, ZZ.raws.before = this.spaces, this.spaces = "", "comment" !== ZZ.type && (this.semicolon = !1)
        }
        other(ZZ) {
          let fZ = !1,
            QZ = null,
            aZ = !1,
            sZ = null,
            GZ = [],
            pZ = ZZ[1].startsWith("--"),
            yZ = [],
            rZ = ZZ;
          for (; rZ;) {
            if (QZ = rZ[0], yZ.push(rZ), "(" === QZ || "[" === QZ) sZ || (sZ = rZ), GZ.push("(" === QZ ? ")" : "]");
            else if (pZ && aZ && "{" === QZ) sZ || (sZ = rZ), GZ.push("}");
            else if (0 === GZ.length) {
              if (";" === QZ) {
                if (aZ) return void this.decl(yZ, pZ);
                break
              }
              if ("{" === QZ) return void this.rule(yZ);
              if ("}" === QZ) {
                this.tokenizer.back(yZ.pop()), fZ = !0;
                break
              }
              ":" === QZ && (aZ = !0)
            } else QZ === GZ[GZ.length - 1] && (GZ.pop(), 0 === GZ.length && (sZ = null));
            rZ = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (fZ = !0), GZ.length > 0 && this.unclosedBracket(sZ), fZ && aZ) {
            if (!pZ)
              for (; yZ.length && (rZ = yZ[yZ.length - 1][0], "space" === rZ || "comment" === rZ);) this.tokenizer.back(yZ.pop());
            this.decl(yZ, pZ)
          } else this.unknownWord(yZ)
        }
        parse() {
          let ZZ;
          for (; !this.tokenizer.endOfFile();) switch (ZZ = this.tokenizer.nextToken(), ZZ[0]) {
            case "space":
              this.spaces += ZZ[1];
              break;
            case ";":
              this.freeSemicolon(ZZ);
              break;
            case "}":
              this.end(ZZ);
              break;
            case "comment":
              this.comment(ZZ);
              break;
            case "at-word":
              this.atrule(ZZ);
              break;
            case "{":
              this.emptyRule(ZZ);
              break;
            default:
              this.other(ZZ)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ZZ, fZ, QZ, aZ) {
          let sZ, GZ, yZ, rZ, NZ = QZ.length,
            gZ = "",
            IZ = !0;
          for (let CZ = 0; CZ < NZ; CZ += 1) sZ = QZ[CZ], GZ = sZ[0], "space" !== GZ || CZ !== NZ - 1 || aZ ? "comment" === GZ ? (rZ = QZ[CZ - 1] ? QZ[CZ - 1][0] : "empty", yZ = QZ[CZ + 1] ? QZ[CZ + 1][0] : "empty", pZ[rZ] || pZ[yZ] || "," === gZ.slice(-1) ? IZ = !1 : gZ += sZ[1]) : gZ += sZ[1] : IZ = !1;
          if (!IZ) {
            let aZ = QZ.reduce(((ZZ, fZ) => ZZ + fZ[1]), "");
            ZZ.raws[fZ] = {
              raw: aZ,
              value: gZ
            }
          }
          ZZ[fZ] = gZ
        }
        rule(ZZ) {
          ZZ.pop();
          let fZ = new GZ;
          this.init(fZ, ZZ[0][2]), fZ.raws.between = this.spacesAndCommentsFromEnd(ZZ), this.raw(fZ, "selector", ZZ), this.current = fZ
        }
        spacesAndCommentsFromEnd(ZZ) {
          let fZ, QZ = "";
          for (; ZZ.length && (fZ = ZZ[ZZ.length - 1][0], "space" === fZ || "comment" === fZ);) QZ = ZZ.pop()[1] + QZ;
          return QZ
        }
        spacesAndCommentsFromStart(ZZ) {
          let fZ, QZ = "";
          for (; ZZ.length && (fZ = ZZ[0][0], "space" === fZ || "comment" === fZ);) QZ += ZZ.shift()[1];
          return QZ
        }
        spacesFromEnd(ZZ) {
          let fZ, QZ = "";
          for (; ZZ.length && (fZ = ZZ[ZZ.length - 1][0], "space" === fZ);) QZ = ZZ.pop()[1] + QZ;
          return QZ
        }
        stringFrom(ZZ, fZ) {
          let QZ = "";
          for (let aZ = fZ; aZ < ZZ.length; aZ++) QZ += ZZ[aZ][1];
          return ZZ.splice(fZ, ZZ.length - fZ), QZ
        }
        unclosedBlock() {
          let ZZ = this.current.source.start;
          throw this.input.error("Unclosed block", ZZ.line, ZZ.column)
        }
        unclosedBracket(ZZ) {
          throw this.input.error("Unclosed bracket", {
            offset: ZZ[2]
          }, {
            offset: ZZ[2] + 1
          })
        }
        unexpectedClose(ZZ) {
          throw this.input.error("Unexpected }", {
            offset: ZZ[2]
          }, {
            offset: ZZ[2] + 1
          })
        }
        unknownWord(ZZ) {
          throw this.input.error("Unknown word", {
            offset: ZZ[0][2]
          }, {
            offset: ZZ[0][2] + ZZ[0][1].length
          })
        }
        unnamedAtrule(ZZ, fZ) {
          throw this.input.error("At-rule without name", {
            offset: fZ[2]
          }, {
            offset: fZ[2] + fZ[1].length
          })
        }
      }
    }

    function RQ() {
      if (KQ) return CQ;
      KQ = 1;
      let ZZ = HQ(),
        fZ = TQ(),
        QZ = EQ();

      function aZ(ZZ, aZ) {
        let sZ = new QZ(ZZ, aZ),
          GZ = new fZ(sZ);
        try {
          GZ.parse()
        } catch (pZ) {
          throw pZ
        }
        return GZ.root
      }
      return CQ = aZ, aZ.default = aZ, ZZ.registerParse(aZ), CQ
    }

    function mQ() {
      if (uQ) return vQ;
      uQ = 1;
      let {
        isClean: ZZ,
        my: fZ
      } = WQ(), QZ = tQ(), aZ = LQ(), sZ = HQ(), GZ = PQ(), pZ = (UQ(), VQ()), yZ = RQ(), rZ = YQ();
      const NZ = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        gZ = {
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
        IZ = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function CZ(ZZ) {
        return "object" === typeof ZZ && "function" === typeof ZZ.then
      }

      function KZ(ZZ) {
        let fZ = !1,
          QZ = NZ[ZZ.type];
        return "decl" === ZZ.type ? fZ = ZZ.prop.toLowerCase() : "atrule" === ZZ.type && (fZ = ZZ.name.toLowerCase()), fZ && ZZ.append ? [QZ, QZ + "-" + fZ, 0, QZ + "Exit", QZ + "Exit-" + fZ] : fZ ? [QZ, QZ + "-" + fZ, QZ + "Exit", QZ + "Exit-" + fZ] : ZZ.append ? [QZ, 0, QZ + "Exit"] : [QZ, QZ + "Exit"]
      }

      function vZ(ZZ) {
        let fZ;
        return fZ = "document" === ZZ.type ? ["Document", 0, "DocumentExit"] : "root" === ZZ.type ? ["Root", 0, "RootExit"] : KZ(ZZ), {
          eventIndex: 0,
          events: fZ,
          iterator: 0,
          node: ZZ,
          visitorIndex: 0,
          visitors: []
        }
      }

      function uZ(fZ) {
        return fZ[ZZ] = !1, fZ.nodes && fZ.nodes.forEach((ZZ => uZ(ZZ))), fZ
      }
      let qZ = {};
      class zZ {
        constructor(ZZ, QZ, aZ) {
          let GZ;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof QZ || null === QZ || "root" !== QZ.type && "document" !== QZ.type)
            if (QZ instanceof zZ || QZ instanceof pZ) GZ = uZ(QZ.root), QZ.map && ("undefined" === typeof aZ.map && (aZ.map = {}), aZ.map.inline || (aZ.map.inline = !1), aZ.map.prev = QZ.map);
            else {
              let ZZ = yZ;
              aZ.syntax && (ZZ = aZ.syntax.parse), aZ.parser && (ZZ = aZ.parser), ZZ.parse && (ZZ = ZZ.parse);
              try {
                GZ = ZZ(QZ, aZ)
              } catch (rZ) {
                this.processed = !0, this.error = rZ
              }
              GZ && !GZ[fZ] && sZ.rebuild(GZ)
            }
          else GZ = uZ(QZ);
          this.result = new pZ(ZZ, GZ, aZ), this.helpers = {
            ...qZ,
            postcss: qZ,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ZZ => "object" === typeof ZZ && ZZ.prepare ? {
            ...ZZ,
            ...ZZ.prepare(this.result)
          } : ZZ))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ZZ) {
          return this.async().catch(ZZ)
        } finally(ZZ) {
          return this.async().then(ZZ, ZZ)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ZZ, fZ) {
          let QZ = this.result.lastPlugin;
          try {
            fZ && fZ.addToError(ZZ), this.error = ZZ, "CssSyntaxError" !== ZZ.name || ZZ.plugin ? QZ.postcssVersion : (ZZ.plugin = QZ.postcssPlugin, ZZ.setMessage())
          } catch (aZ) {
            console && console.error && console.error(aZ)
          }
          return ZZ
        }
        prepareVisitors() {
          this.listeners = {};
          let ZZ = (ZZ, fZ, QZ) => {
            this.listeners[fZ] || (this.listeners[fZ] = []), this.listeners[fZ].push([ZZ, QZ])
          };
          for (let fZ of this.plugins)
            if ("object" === typeof fZ)
              for (let QZ in fZ) {
                if (!gZ[QZ] && /^[A-Z]/.test(QZ)) throw new Error(`Unknown event ${QZ} in ${fZ.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!IZ[QZ])
                  if ("object" === typeof fZ[QZ])
                    for (let aZ in fZ[QZ]) ZZ(fZ, "*" === aZ ? QZ : QZ + "-" + aZ.toLowerCase(), fZ[QZ][aZ]);
                  else "function" === typeof fZ[QZ] && ZZ(fZ, QZ, fZ[QZ])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ZZ = 0; ZZ < this.plugins.length; ZZ++) {
            let QZ = this.plugins[ZZ],
              aZ = this.runOnRoot(QZ);
            if (CZ(aZ)) try {
              await aZ
            } catch (fZ) {
              throw this.handleError(fZ)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let fZ = this.result.root;
            for (; !fZ[ZZ];) {
              fZ[ZZ] = !0;
              let aZ = [vZ(fZ)];
              for (; aZ.length > 0;) {
                let ZZ = this.visitTick(aZ);
                if (CZ(ZZ)) try {
                  await ZZ
                } catch (QZ) {
                  let ZZ = aZ[aZ.length - 1].node;
                  throw this.handleError(QZ, ZZ)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ZZ, aZ] of this.listeners.OnceExit) {
                this.result.lastPlugin = ZZ;
                try {
                  if ("document" === fZ.type) {
                    let ZZ = fZ.nodes.map((ZZ => aZ(ZZ, this.helpers)));
                    await Promise.all(ZZ)
                  } else await aZ(fZ, this.helpers)
                } catch (QZ) {
                  throw this.handleError(QZ)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ZZ) {
          this.result.lastPlugin = ZZ;
          try {
            if ("object" === typeof ZZ && ZZ.Once) {
              if ("document" === this.result.root.type) {
                let fZ = this.result.root.nodes.map((fZ => ZZ.Once(fZ, this.helpers)));
                return CZ(fZ[0]) ? Promise.all(fZ) : fZ
              }
              return ZZ.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ZZ) return ZZ(this.result.root, this.result)
          } catch (fZ) {
            throw this.handleError(fZ)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ZZ = this.result.opts,
            fZ = aZ;
          ZZ.syntax && (fZ = ZZ.syntax.stringify), ZZ.stringifier && (fZ = ZZ.stringifier), fZ.stringify && (fZ = fZ.stringify);
          let sZ = new QZ(fZ, this.result.root, this.result.opts).generate();
          return this.result.css = sZ[0], this.result.map = sZ[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ZZ of this.plugins) {
            if (CZ(this.runOnRoot(ZZ))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let fZ = this.result.root;
            for (; !fZ[ZZ];) fZ[ZZ] = !0, this.walkSync(fZ);
            if (this.listeners.OnceExit)
              if ("document" === fZ.type)
                for (let ZZ of fZ.nodes) this.visitSync(this.listeners.OnceExit, ZZ);
              else this.visitSync(this.listeners.OnceExit, fZ)
          }
          return this.result
        }
        then(ZZ, fZ) {
          return this.async().then(ZZ, fZ)
        }
        toString() {
          return this.css
        }
        visitSync(ZZ, fZ) {
          for (let [aZ, sZ] of ZZ) {
            let ZZ;
            this.result.lastPlugin = aZ;
            try {
              ZZ = sZ(fZ, this.helpers)
            } catch (QZ) {
              throw this.handleError(QZ, fZ.proxyOf)
            }
            if ("root" !== fZ.type && "document" !== fZ.type && !fZ.parent) return !0;
            if (CZ(ZZ)) throw this.getAsyncError()
          }
        }
        visitTick(fZ) {
          let QZ = fZ[fZ.length - 1],
            {
              node: aZ,
              visitors: sZ
            } = QZ;
          if ("root" !== aZ.type && "document" !== aZ.type && !aZ.parent) return void fZ.pop();
          if (sZ.length > 0 && QZ.visitorIndex < sZ.length) {
            let [ZZ, fZ] = sZ[QZ.visitorIndex];
            QZ.visitorIndex += 1, QZ.visitorIndex === sZ.length && (QZ.visitors = [], QZ.visitorIndex = 0), this.result.lastPlugin = ZZ;
            try {
              return fZ(aZ.toProxy(), this.helpers)
            } catch (pZ) {
              throw this.handleError(pZ, aZ)
            }
          }
          if (0 !== QZ.iterator) {
            let sZ, GZ = QZ.iterator;
            for (; sZ = aZ.nodes[aZ.indexes[GZ]];)
              if (aZ.indexes[GZ] += 1, !sZ[ZZ]) return sZ[ZZ] = !0, void fZ.push(vZ(sZ));
            QZ.iterator = 0, delete aZ.indexes[GZ]
          }
          let GZ = QZ.events;
          for (; QZ.eventIndex < GZ.length;) {
            let fZ = GZ[QZ.eventIndex];
            if (QZ.eventIndex += 1, 0 === fZ) return void(aZ.nodes && aZ.nodes.length && (aZ[ZZ] = !0, QZ.iterator = aZ.getIterator()));
            if (this.listeners[fZ]) return void(QZ.visitors = this.listeners[fZ])
          }
          fZ.pop()
        }
        walkSync(fZ) {
          fZ[ZZ] = !0;
          let QZ = KZ(fZ);
          for (let aZ of QZ)
            if (0 === aZ) fZ.nodes && fZ.each((fZ => {
              fZ[ZZ] || this.walkSync(fZ)
            }));
            else {
              let ZZ = this.listeners[aZ];
              if (ZZ && this.visitSync(ZZ, fZ.toProxy())) return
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
      return zZ.registerPostcss = ZZ => {
        qZ = ZZ
      }, vQ = zZ, zZ.default = zZ, rZ.registerLazyResult(zZ), GZ.registerLazyResult(zZ), vQ
    }

    function lQ() {
      if (oQ) return hQ;
      oQ = 1;
      let ZZ = function() {
          if (zQ) return qQ;
          zQ = 1;
          let ZZ = tQ(),
            fZ = LQ(),
            QZ = (UQ(), RQ());
          const aZ = VQ();
          class sZ {
            constructor(QZ, sZ, GZ) {
              let pZ;
              sZ = sZ.toString(), this.stringified = !1, this._processor = QZ, this._css = sZ, this._opts = GZ, this._map = void 0;
              let yZ = fZ;
              this.result = new aZ(this._processor, pZ, this._opts), this.result.css = sZ;
              let rZ = this;
              Object.defineProperty(this.result, "root", {
                get: () => rZ.root
              });
              let NZ = new ZZ(yZ, pZ, this._opts, sZ);
              if (NZ.isMap()) {
                let [ZZ, fZ] = NZ.generate();
                ZZ && (this.result.css = ZZ), fZ && (this.result.map = fZ)
              } else NZ.clearAnnotation(), this.result.css = NZ.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ZZ) {
              return this.async().catch(ZZ)
            } finally(ZZ) {
              return this.async().then(ZZ, ZZ)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ZZ, fZ) {
              return this.async().then(ZZ, fZ)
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
              let ZZ, fZ = QZ;
              try {
                ZZ = fZ(this._css, this._opts)
              } catch (aZ) {
                this.error = aZ
              }
              if (this.error) throw this.error;
              return this._root = ZZ, ZZ
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return qQ = sZ, sZ.default = sZ, qQ
        }(),
        fZ = mQ(),
        QZ = PQ(),
        aZ = YQ();
      class sZ {
        constructor() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ZZ)
        }
        normalize(ZZ) {
          let fZ = [];
          for (let QZ of ZZ)
            if (!0 === QZ.postcss ? QZ = QZ() : QZ.postcss && (QZ = QZ.postcss), "object" === typeof QZ && Array.isArray(QZ.plugins)) fZ = fZ.concat(QZ.plugins);
            else if ("object" === typeof QZ && QZ.postcssPlugin) fZ.push(QZ);
          else if ("function" === typeof QZ) fZ.push(QZ);
          else {
            if ("object" !== typeof QZ || !QZ.parse && !QZ.stringify) throw new Error(QZ + " is not a PostCSS plugin")
          }
          return fZ
        }
        process(QZ) {
          let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || aZ.parser || aZ.stringifier || aZ.syntax ? new fZ(this, QZ, aZ) : new ZZ(this, QZ, aZ)
        }
        use(ZZ) {
          return this.plugins = this.plugins.concat(this.normalize([ZZ])), this
        }
      }
      return hQ = sZ, sZ.default = sZ, aZ.registerProcessor(sZ), QZ.registerProcessor(sZ), hQ
    }
    const xQ = Cf(function() {
      if (bQ) return cQ;
      bQ = 1;
      let ZZ = nf(),
        fZ = MQ(),
        QZ = mQ(),
        aZ = HQ(),
        sZ = lQ(),
        GZ = LQ(),
        pZ = function() {
          if (JQ) return nQ;
          JQ = 1;
          let ZZ = MQ(),
            fZ = dQ(),
            QZ = iQ(),
            aZ = DQ(),
            sZ = EQ(),
            GZ = YQ(),
            pZ = FQ();

          function yZ(rZ, NZ) {
            if (Array.isArray(rZ)) return rZ.map((ZZ => yZ(ZZ)));
            let {
              inputs: gZ,
              ...IZ
            } = rZ;
            if (gZ) {
              NZ = [];
              for (let ZZ of gZ) {
                let QZ = {
                  ...ZZ,
                  __proto__: sZ.prototype
                };
                QZ.map && (QZ.map = {
                  ...QZ.map,
                  __proto__: fZ.prototype
                }), NZ.push(QZ)
              }
            }
            if (IZ.nodes && (IZ.nodes = rZ.nodes.map((ZZ => yZ(ZZ, NZ)))), IZ.source) {
              let {
                inputId: ZZ,
                ...fZ
              } = IZ.source;
              IZ.source = fZ, null != ZZ && (IZ.source.input = NZ[ZZ])
            }
            if ("root" === IZ.type) return new GZ(IZ);
            if ("decl" === IZ.type) return new ZZ(IZ);
            if ("rule" === IZ.type) return new pZ(IZ);
            if ("comment" === IZ.type) return new QZ(IZ);
            if ("atrule" === IZ.type) return new aZ(IZ);
            throw new Error("Unknown node type: " + rZ.type)
          }
          return nQ = yZ, yZ.default = yZ, nQ
        }(),
        yZ = PQ(),
        rZ = kQ(),
        NZ = iQ(),
        gZ = DQ(),
        IZ = VQ(),
        CZ = EQ(),
        KZ = RQ(),
        vZ = OQ(),
        uZ = FQ(),
        qZ = YQ(),
        zZ = eQ();

      function hZ() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return 1 === fZ.length && Array.isArray(fZ[0]) && (fZ = fZ[0]), new sZ(fZ)
      }
      return hZ.plugin = function(ZZ, fZ) {
        let QZ, aZ = !1;

        function GZ() {
          console && console.warn && !aZ && (aZ = !0, console.warn(ZZ + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ZZ + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let QZ = fZ(...arguments);
          return QZ.postcssPlugin = ZZ, QZ.postcssVersion = (new sZ).version, QZ
        }
        return Object.defineProperty(GZ, "postcss", {
          get: () => (QZ || (QZ = GZ()), QZ)
        }), GZ.process = function(ZZ, fZ, QZ) {
          return hZ([GZ(QZ)]).process(ZZ, fZ)
        }, GZ
      }, hZ.stringify = GZ, hZ.parse = KZ, hZ.fromJSON = pZ, hZ.list = vZ, hZ.comment = ZZ => new NZ(ZZ), hZ.atRule = ZZ => new gZ(ZZ), hZ.decl = ZZ => new fZ(ZZ), hZ.rule = ZZ => new uZ(ZZ), hZ.root = ZZ => new qZ(ZZ), hZ.document = ZZ => new yZ(ZZ), hZ.CssSyntaxError = ZZ, hZ.Declaration = fZ, hZ.Container = aZ, hZ.Processor = sZ, hZ.Document = yZ, hZ.Comment = NZ, hZ.Warning = rZ, hZ.AtRule = gZ, hZ.Result = IZ, hZ.Input = CZ, hZ.Rule = uZ, hZ.Root = qZ, hZ.Node = zZ, QZ.registerPostcss(hZ), cQ = hZ, hZ.default = hZ, cQ
    }());
    xQ.stringify, xQ.fromJSON, xQ.plugin, xQ.parse, xQ.list, xQ.document, xQ.comment, xQ.atRule, xQ.rule, xQ.decl, xQ.root, xQ.CssSyntaxError, xQ.Declaration, xQ.Container, xQ.Processor, xQ.Document, xQ.Comment, xQ.Warning, xQ.AtRule, xQ.Result, xQ.Input, xQ.Rule, xQ.Root, xQ.Node;
    const wQ = {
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

    function jQ(ZZ, fZ) {
      const QZ = null == fZ ? void 0 : fZ.stylesWithHoverClass.get(ZZ);
      if (QZ) return QZ;
      let aZ = ZZ;
      try {
        aZ = xQ([gf, If]).process(ZZ).css
      } catch (sZ) {
        console.warn("Failed to adapt css for replay", sZ)
      }
      return null == fZ || fZ.stylesWithHoverClass.set(ZZ, aZ), aZ
    }

    function BQ() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Za = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      fa = new WeakSet;

    function Qa(ZZ) {
      if (ZZ.UNSAFE_allowUnprotectedRebuild) return;
      const fZ = ZZ.doc.defaultView;
      if (fZ && (!fa.has(ZZ.doc) || ! function(ZZ) {
          if (!ZZ || "IFRAME" !== ZZ.tagName) return !1;
          if (!("sandbox" in ZZ)) return !1;
          const fZ = Array.from(ZZ.sandbox);
          return 1 === fZ.length && "allow-same-origin" === fZ[0]
        }(fZ.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function aa(ZZ, fZ, QZ, aZ) {
      const {
        doc: sZ,
        hackCss: GZ,
        cache: pZ
      } = aZ;
      ZZ.childNodes.length ? function(ZZ, fZ, QZ, aZ) {
        const sZ = [];
        for (const gZ of ZZ.childNodes) gZ.type === rZ.Text && sZ.push(gZ);
        const GZ = fZ.split("/* rr_split */");
        for (; GZ.length > 1 && GZ.length > sZ.length;) GZ.splice(-2, 2, GZ.slice(-2).join(""));
        let pZ = "";
        QZ && (pZ = jQ(GZ.join(""), aZ));
        let yZ = 0,
          NZ = -1;
        for (let rZ = 0; rZ < sZ.length && rZ !== GZ.length; rZ++) {
          const ZZ = sZ[rZ];
          let fZ = GZ[rZ];
          const aZ = rZ < GZ.length - 1 ? GZ[rZ + 1] : null;
          if (QZ && aZ) {
            let ZZ = yZ,
              QZ = aZ.length;
            QZ = Math.min(QZ, 30);
            let sZ = !1;
            for (; QZ > 2; QZ--) {
              const fZ = aZ.substring(0, QZ),
                GZ = pZ.substring(yZ).indexOf(fZ);
              if (sZ = -1 !== GZ, sZ) {
                ZZ += GZ;
                break
              }
            }
            sZ || (ZZ += fZ.length), fZ = pZ.substring(yZ, ZZ), yZ = ZZ
          } else QZ && (fZ = pZ.substring(yZ)); - 1 !== NZ && (fZ = fZ.substring(NZ)), aZ && (-1 !== NZ || fZ.endsWith("0p") && aZ.startsWith("x")) && (NZ = aZ.indexOf("}"), -1 !== NZ && (NZ += 1, fZ += aZ.substring(0, NZ))), ZZ.textContent = fZ
        }
      }(ZZ, QZ, GZ, pZ) : (GZ && (QZ = jQ(QZ, pZ)), fZ.appendChild(sZ.createTextNode(QZ)))
    }

    function sa(ZZ, fZ) {
      var QZ;
      const {
        doc: aZ,
        hackCss: sZ,
        cache: GZ
      } = fZ;
      switch (ZZ.type) {
        case rZ.Document:
          return aZ.implementation.createDocument(null, "", null);
        case rZ.DocumentType:
          return aZ.implementation.createDocumentType(ZZ.name || "html", ZZ.publicId, ZZ.systemId);
        case rZ.Element: {
          const sZ = function(ZZ) {
            let fZ = wQ[ZZ.tagName] ? wQ[ZZ.tagName] : ZZ.tagName;
            return "link" === fZ && ZZ.attributes._cssText && (fZ = "style"), fZ
          }(ZZ);
          let GZ;
          ZZ.isSVG ? GZ = aZ.createElementNS("http://www.w3.org/2000/svg", sZ) : (ZZ.isCustom && (null == (QZ = aZ.defaultView) ? void 0 : QZ.customElements) && !aZ.defaultView.customElements.get(ZZ.tagName) && aZ.defaultView.customElements.define(ZZ.tagName, class extends aZ.defaultView.HTMLElement {}), GZ = aZ.createElement(sZ));
          const yZ = {};
          for (const QZ in ZZ.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ZZ.attributes, QZ)) continue;
            let rZ = ZZ.attributes[QZ];
            if (("option" !== sZ || "selected" !== QZ || !1 !== rZ) && null !== rZ)
              if (!0 === rZ && (rZ = ""), QZ.startsWith("rr_")) yZ[QZ] = rZ;
              else {
                if ("string" !== typeof rZ);
                else {
                  if ("style" === sZ && "_cssText" === QZ) {
                    aa(ZZ, GZ, rZ, fZ);
                    continue
                  }
                  if ("textarea" === sZ && "value" === QZ) {
                    GZ.appendChild(aZ.createTextNode(rZ)), ZZ.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ZZ.isSVG && "xlink:href" === QZ) GZ.setAttributeNS("http://www.w3.org/1999/xlink", QZ, rZ.toString());
                  else if ("onload" === QZ || "onclick" === QZ || "onmouse" === QZ.substring(0, 7)) GZ.setAttribute("_" + QZ, rZ.toString());
                  else {
                    if ("meta" === sZ && "Content-Security-Policy" === ZZ.attributes["http-equiv"] && "content" === QZ) {
                      GZ.setAttribute("csp-content", rZ.toString());
                      continue
                    }
                    "link" === sZ && ("preload" === ZZ.attributes.rel && "script" === ZZ.attributes.as || "modulepreload" === ZZ.attributes.rel) || "link" === sZ && "prefetch" === ZZ.attributes.rel && "string" === typeof ZZ.attributes.href && "js" === dZ(ZZ.attributes.href) || ("img" === sZ && ZZ.attributes.srcset && ZZ.attributes.rr_dataURL ? GZ.setAttribute("rrweb-original-srcset", ZZ.attributes.srcset) : GZ.setAttribute(QZ, rZ.toString()))
                  }
                } catch (pZ) {}
              }
          }
          for (const fZ in yZ) {
            const QZ = yZ[fZ];
            if ("canvas" === sZ && "rr_dataURL" === fZ) {
              const ZZ = aZ.createElement("img");
              ZZ.onload = () => {
                const fZ = GZ.getContext("2d");
                fZ && fZ.drawImage(ZZ, 0, 0, ZZ.width, ZZ.height)
              }, ZZ.src = QZ.toString(), GZ.RRNodeType && (GZ.rr_dataURL = QZ.toString())
            } else if ("img" === sZ && "rr_dataURL" === fZ) {
              const fZ = GZ;
              fZ.currentSrc.startsWith("data:") || (fZ.setAttribute("rrweb-original-src", ZZ.attributes.src), fZ.src = QZ.toString())
            }
            if ("rr_width" === fZ) GZ.style.setProperty("width", QZ.toString());
            else if ("rr_height" === fZ) GZ.style.setProperty("height", QZ.toString());
            else if ("rr_mediaCurrentTime" === fZ && "number" === typeof QZ) GZ.currentTime = QZ;
            else if ("rr_mediaState" === fZ) switch (QZ) {
              case "played":
                GZ.play().catch((ZZ => console.warn("media playback error", ZZ)));
                break;
              case "paused":
                GZ.pause()
            } else "rr_mediaPlaybackRate" === fZ && "number" === typeof QZ ? GZ.playbackRate = QZ : "rr_mediaMuted" === fZ && "boolean" === typeof QZ ? GZ.muted = QZ : "rr_mediaLoop" === fZ && "boolean" === typeof QZ ? GZ.loop = QZ : "rr_mediaVolume" === fZ && "number" === typeof QZ ? GZ.volume = QZ : "rr_open_mode" === fZ && GZ.setAttribute("rr_open_mode", QZ)
          }
          if (ZZ.isShadowHost)
            if (GZ.shadowRoot)
              for (; GZ.shadowRoot.firstChild;) GZ.shadowRoot.removeChild(GZ.shadowRoot.firstChild);
            else GZ.attachShadow({
              mode: "open"
            });
          return "input" !== sZ && "textarea" !== sZ || GZ.setAttribute("autocomplete", "off"), GZ
        }
        case rZ.Text:
          return ZZ.isStyle && sZ ? aZ.createTextNode(jQ(ZZ.textContent, GZ)) : aZ.createTextNode(ZZ.textContent);
        case rZ.CDATA:
          return aZ.createCDATASection(ZZ.textContent);
        case rZ.Comment:
          return aZ.createComment(ZZ.textContent);
        default:
          return null
      }
    }

    function Ga(ZZ, fZ) {
      const {
        doc: QZ,
        mirror: aZ,
        skipChild: sZ = !1,
        hackCss: GZ = !0,
        afterAppend: pZ,
        cache: yZ
      } = fZ;
      if (aZ.has(ZZ.id)) {
        const fZ = aZ.getNode(ZZ.id),
          QZ = aZ.getMeta(fZ);
        if (gZ = ZZ, (NZ = QZ) && gZ && NZ.type === gZ.type && (NZ.type === rZ.Document ? NZ.compatMode === gZ.compatMode : NZ.type === rZ.DocumentType ? NZ.name === gZ.name && NZ.publicId === gZ.publicId && NZ.systemId === gZ.systemId : NZ.type === rZ.Comment || NZ.type === rZ.Text || NZ.type === rZ.CDATA ? NZ.textContent === gZ.textContent : NZ.type === rZ.Element && NZ.tagName === gZ.tagName && JSON.stringify(NZ.attributes) === JSON.stringify(gZ.attributes) && NZ.isSVG === gZ.isSVG && NZ.needBlock === gZ.needBlock)) return aZ.getNode(ZZ.id)
      }
      var NZ, gZ;
      let IZ = sa(ZZ, {
        doc: QZ,
        hackCss: GZ,
        cache: yZ
      });
      if (!IZ) return null;
      if (ZZ.rootId && aZ.getNode(ZZ.rootId) !== QZ && aZ.replace(ZZ.rootId, QZ), ZZ.type === rZ.Document && (QZ.close(), QZ.open(), "BackCompat" === ZZ.compatMode && ZZ.childNodes && ZZ.childNodes[0].type !== rZ.DocumentType && (ZZ.childNodes[0].type === rZ.Element && "xmlns" in ZZ.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ZZ.childNodes[0].attributes.xmlns ? QZ.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : QZ.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), IZ = QZ), aZ.add(IZ, ZZ), (ZZ.type === rZ.Document || ZZ.type === rZ.Element) && !sZ)
        for (const CZ of ZZ.childNodes) {
          const fZ = Ga(CZ, {
            doc: QZ,
            mirror: aZ,
            skipChild: !1,
            hackCss: GZ,
            afterAppend: pZ,
            cache: yZ
          });
          if (fZ) {
            if (CZ.isShadow && nZ(IZ) && IZ.shadowRoot) IZ.shadowRoot.appendChild(fZ);
            else if (ZZ.type === rZ.Document && CZ.type == rZ.Element) {
              const ZZ = fZ;
              let QZ = null;
              ZZ.childNodes.forEach((ZZ => {
                "BODY" === ZZ.nodeName && (QZ = ZZ)
              })), QZ ? (ZZ.removeChild(QZ), IZ.appendChild(fZ), ZZ.appendChild(QZ)) : IZ.appendChild(fZ)
            } else IZ.appendChild(fZ);
            pZ && pZ(fZ, CZ.id)
          } else console.warn("Failed to rebuild", CZ)
        }
      return IZ
    }

    function pa(ZZ, fZ) {
      Qa(fZ);
      const {
        doc: QZ,
        onVisit: aZ,
        hackCss: sZ = !0,
        afterAppend: GZ,
        cache: pZ,
        mirror: yZ = new WZ
      } = fZ, NZ = Ga(ZZ, {
        doc: QZ,
        mirror: yZ,
        skipChild: !1,
        hackCss: sZ,
        afterAppend: GZ,
        cache: pZ
      });
      return function(ZZ, fZ) {
        for (const aZ of ZZ.getIds()) ZZ.has(aZ) && (QZ = ZZ.getNode(aZ), fZ(QZ));
        var QZ
      }(yZ, (ZZ => {
        aZ && aZ(ZZ),
          function(ZZ, fZ) {
            const QZ = fZ.getMeta(ZZ);
            if ((null == QZ ? void 0 : QZ.type) !== rZ.Element) return;
            const aZ = ZZ;
            for (const sZ in QZ.attributes) {
              if (!Object.prototype.hasOwnProperty.call(QZ.attributes, sZ) || !sZ.startsWith("rr_")) continue;
              const ZZ = QZ.attributes[sZ];
              "rr_scrollLeft" === sZ && (aZ.scrollLeft = ZZ), "rr_scrollTop" === sZ && (aZ.scrollTop = ZZ)
            }
          }(ZZ, yZ)
      })), NZ
    }
    var ya = Object.defineProperty,
      ra = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? ya(ZZ, fZ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: QZ
      }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
      Na = Object.defineProperty,
      ga = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? Na(ZZ, fZ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: QZ
      }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ);
    Date.now().toString();
    let Ia = class {
      constructor() {
        ga(this, "idNodeMap", new Map), ga(this, "nodeMetaMap", new WeakMap)
      }
      getId(ZZ) {
        var fZ;
        if (!ZZ) return -1;
        return (null == (fZ = this.getMeta(ZZ)) ? void 0 : fZ.id) ?? -1
      }
      getNode(ZZ) {
        return this.idNodeMap.get(ZZ) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ZZ) {
        return this.nodeMetaMap.get(ZZ) || null
      }
      removeNodeFromMap(ZZ) {
        const fZ = this.getId(ZZ);
        this.idNodeMap.delete(fZ), ZZ.childNodes && ZZ.childNodes.forEach((ZZ => this.removeNodeFromMap(ZZ)))
      }
      has(ZZ) {
        return this.idNodeMap.has(ZZ)
      }
      hasNode(ZZ) {
        return this.nodeMetaMap.has(ZZ)
      }
      add(ZZ, fZ) {
        const QZ = fZ.id;
        this.idNodeMap.set(QZ, ZZ), this.nodeMetaMap.set(ZZ, fZ)
      }
      replace(ZZ, fZ) {
        const QZ = this.getNode(ZZ);
        if (QZ) {
          const ZZ = this.nodeMetaMap.get(QZ);
          ZZ && this.nodeMetaMap.set(fZ, ZZ)
        }
        this.idNodeMap.set(ZZ, fZ)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Ca(ZZ) {
      return ZZ && ZZ.__esModule && Object.prototype.hasOwnProperty.call(ZZ, "default") ? ZZ.default : ZZ
    }

    function Ka(ZZ) {
      if (ZZ.__esModule) return ZZ;
      var fZ = ZZ.default;
      if ("function" == typeof fZ) {
        var QZ = function ZZ() {
          return this instanceof ZZ ? Reflect.construct(fZ, arguments, this.constructor) : fZ.apply(this, arguments)
        };
        QZ.prototype = fZ.prototype
      } else QZ = {};
      return Object.defineProperty(QZ, "__esModule", {
        value: !0
      }), Object.keys(ZZ).forEach((function(fZ) {
        var aZ = Object.getOwnPropertyDescriptor(ZZ, fZ);
        Object.defineProperty(QZ, fZ, aZ.get ? aZ : {
          enumerable: !0,
          get: function() {
            return ZZ[fZ]
          }
        })
      })), QZ
    }
    var va, ua = {
      exports: {}
    };

    function qa() {
      if (va) return ua.exports;
      va = 1;
      var ZZ = String,
        fZ = function() {
          return {
            isColorSupported: !1,
            reset: ZZ,
            bold: ZZ,
            dim: ZZ,
            italic: ZZ,
            underline: ZZ,
            inverse: ZZ,
            hidden: ZZ,
            strikethrough: ZZ,
            black: ZZ,
            red: ZZ,
            green: ZZ,
            yellow: ZZ,
            blue: ZZ,
            magenta: ZZ,
            cyan: ZZ,
            white: ZZ,
            gray: ZZ,
            bgBlack: ZZ,
            bgRed: ZZ,
            bgGreen: ZZ,
            bgYellow: ZZ,
            bgBlue: ZZ,
            bgMagenta: ZZ,
            bgCyan: ZZ,
            bgWhite: ZZ
          }
        };
      return ua.exports = fZ(), ua.exports.createColors = fZ, ua.exports
    }
    const za = Ka(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ha, oa;

    function na() {
      if (oa) return ha;
      oa = 1;
      let ZZ = qa(),
        fZ = za;
      class QZ extends Error {
        constructor(ZZ, fZ, aZ, sZ, GZ, pZ) {
          super(ZZ), this.name = "CssSyntaxError", this.reason = ZZ, GZ && (this.file = GZ), sZ && (this.source = sZ), pZ && (this.plugin = pZ), "undefined" !== typeof fZ && "undefined" !== typeof aZ && ("number" === typeof fZ ? (this.line = fZ, this.column = aZ) : (this.line = fZ.line, this.column = fZ.column, this.endLine = aZ.line, this.endColumn = aZ.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, QZ)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(QZ) {
          if (!this.source) return "";
          let aZ = this.source;
          null == QZ && (QZ = ZZ.isColorSupported), fZ && QZ && (aZ = fZ(aZ));
          let sZ, GZ, pZ = aZ.split(/\r?\n/),
            yZ = Math.max(this.line - 3, 0),
            rZ = Math.min(this.line + 2, pZ.length),
            NZ = String(rZ).length;
          if (QZ) {
            let {
              bold: fZ,
              gray: QZ,
              red: aZ
            } = ZZ.createColors(!0);
            sZ = ZZ => fZ(aZ(ZZ)), GZ = ZZ => QZ(ZZ)
          } else sZ = GZ = ZZ => ZZ;
          return pZ.slice(yZ, rZ).map(((ZZ, fZ) => {
            let QZ = yZ + 1 + fZ,
              aZ = " " + (" " + QZ).slice(-NZ) + " | ";
            if (QZ === this.line) {
              let fZ = GZ(aZ.replace(/\d/g, " ")) + ZZ.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sZ(">") + GZ(aZ) + ZZ + "\n " + fZ + sZ("^")
            }
            return " " + GZ(aZ) + ZZ
          })).join("\n")
        }
        toString() {
          let ZZ = this.showSourceCode();
          return ZZ && (ZZ = "\n\n" + ZZ + "\n"), this.name + ": " + this.message + ZZ
        }
      }
      return ha = QZ, QZ.default = QZ, ha
    }
    var Ja, ca, ba, Aa, Wa, Sa, La, ea, Ma, Xa, da, Ea, ta, ia, Ha, Pa, Ua, ka, Va, Da, Ya, Oa, Fa, Ta, Ra, ma, la, xa, wa, ja, Ba, Zs, fs, Qs, as, ss, Gs, ps, ys, rs, Ns, gs, Is, Cs, Ks, vs, us, qs, zs, hs, os, ns, cs, bs = {};

    function As() {
      return Ja || (Ja = 1, bs.isClean = Symbol("isClean"), bs.my = Symbol("my")), bs
    }

    function Ws() {
      if (ba) return ca;
      ba = 1;
      const ZZ = {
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
      class fZ {
        constructor(ZZ) {
          this.builder = ZZ
        }
        atrule(ZZ, fZ) {
          let QZ = "@" + ZZ.name,
            aZ = ZZ.params ? this.rawValue(ZZ, "params") : "";
          if ("undefined" !== typeof ZZ.raws.afterName ? QZ += ZZ.raws.afterName : aZ && (QZ += " "), ZZ.nodes) this.block(ZZ, QZ + aZ);
          else {
            let sZ = (ZZ.raws.between || "") + (fZ ? ";" : "");
            this.builder(QZ + aZ + sZ, ZZ)
          }
        }
        beforeAfter(ZZ, fZ) {
          let QZ;
          QZ = "decl" === ZZ.type ? this.raw(ZZ, null, "beforeDecl") : "comment" === ZZ.type ? this.raw(ZZ, null, "beforeComment") : "before" === fZ ? this.raw(ZZ, null, "beforeRule") : this.raw(ZZ, null, "beforeClose");
          let aZ = ZZ.parent,
            sZ = 0;
          for (; aZ && "root" !== aZ.type;) sZ += 1, aZ = aZ.parent;
          if (QZ.includes("\n")) {
            let fZ = this.raw(ZZ, null, "indent");
            if (fZ.length)
              for (let ZZ = 0; ZZ < sZ; ZZ++) QZ += fZ
          }
          return QZ
        }
        block(ZZ, fZ) {
          let QZ, aZ = this.raw(ZZ, "between", "beforeOpen");
          this.builder(fZ + aZ + "{", ZZ, "start"), ZZ.nodes && ZZ.nodes.length ? (this.body(ZZ), QZ = this.raw(ZZ, "after")) : QZ = this.raw(ZZ, "after", "emptyBody"), QZ && this.builder(QZ), this.builder("}", ZZ, "end")
        }
        body(ZZ) {
          let fZ = ZZ.nodes.length - 1;
          for (; fZ > 0 && "comment" === ZZ.nodes[fZ].type;) fZ -= 1;
          let QZ = this.raw(ZZ, "semicolon");
          for (let aZ = 0; aZ < ZZ.nodes.length; aZ++) {
            let sZ = ZZ.nodes[aZ],
              GZ = this.raw(sZ, "before");
            GZ && this.builder(GZ), this.stringify(sZ, fZ !== aZ || QZ)
          }
        }
        comment(ZZ) {
          let fZ = this.raw(ZZ, "left", "commentLeft"),
            QZ = this.raw(ZZ, "right", "commentRight");
          this.builder("/*" + fZ + ZZ.text + QZ + "*/", ZZ)
        }
        decl(ZZ, fZ) {
          let QZ = this.raw(ZZ, "between", "colon"),
            aZ = ZZ.prop + QZ + this.rawValue(ZZ, "value");
          ZZ.important && (aZ += ZZ.raws.important || " !important"), fZ && (aZ += ";"), this.builder(aZ, ZZ)
        }
        document(ZZ) {
          this.body(ZZ)
        }
        raw(fZ, QZ, aZ) {
          let sZ;
          if (aZ || (aZ = QZ), QZ && (sZ = fZ.raws[QZ], "undefined" !== typeof sZ)) return sZ;
          let GZ = fZ.parent;
          if ("before" === aZ) {
            if (!GZ || "root" === GZ.type && GZ.first === fZ) return "";
            if (GZ && "document" === GZ.type) return ""
          }
          if (!GZ) return ZZ[aZ];
          let pZ = fZ.root();
          if (pZ.rawCache || (pZ.rawCache = {}), "undefined" !== typeof pZ.rawCache[aZ]) return pZ.rawCache[aZ];
          if ("before" === aZ || "after" === aZ) return this.beforeAfter(fZ, aZ);
          {
            let ZZ = "raw" + ((yZ = aZ)[0].toUpperCase() + yZ.slice(1));
            this[ZZ] ? sZ = this[ZZ](pZ, fZ) : pZ.walk((ZZ => {
              if (sZ = ZZ.raws[QZ], "undefined" !== typeof sZ) return !1
            }))
          }
          var yZ;
          return "undefined" === typeof sZ && (sZ = ZZ[aZ]), pZ.rawCache[aZ] = sZ, sZ
        }
        rawBeforeClose(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if (ZZ.nodes && ZZ.nodes.length > 0 && "undefined" !== typeof ZZ.raws.after) return fZ = ZZ.raws.after, fZ.includes("\n") && (fZ = fZ.replace(/[^\n]+$/, "")), !1
          })), fZ && (fZ = fZ.replace(/\S/g, "")), fZ
        }
        rawBeforeComment(ZZ, fZ) {
          let QZ;
          return ZZ.walkComments((ZZ => {
            if ("undefined" !== typeof ZZ.raws.before) return QZ = ZZ.raws.before, QZ.includes("\n") && (QZ = QZ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof QZ ? QZ = this.raw(fZ, null, "beforeDecl") : QZ && (QZ = QZ.replace(/\S/g, "")), QZ
        }
        rawBeforeDecl(ZZ, fZ) {
          let QZ;
          return ZZ.walkDecls((ZZ => {
            if ("undefined" !== typeof ZZ.raws.before) return QZ = ZZ.raws.before, QZ.includes("\n") && (QZ = QZ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof QZ ? QZ = this.raw(fZ, null, "beforeRule") : QZ && (QZ = QZ.replace(/\S/g, "")), QZ
        }
        rawBeforeOpen(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if ("decl" !== ZZ.type && (fZ = ZZ.raws.between, "undefined" !== typeof fZ)) return !1
          })), fZ
        }
        rawBeforeRule(ZZ) {
          let fZ;
          return ZZ.walk((QZ => {
            if (QZ.nodes && (QZ.parent !== ZZ || ZZ.first !== QZ) && "undefined" !== typeof QZ.raws.before) return fZ = QZ.raws.before, fZ.includes("\n") && (fZ = fZ.replace(/[^\n]+$/, "")), !1
          })), fZ && (fZ = fZ.replace(/\S/g, "")), fZ
        }
        rawColon(ZZ) {
          let fZ;
          return ZZ.walkDecls((ZZ => {
            if ("undefined" !== typeof ZZ.raws.between) return fZ = ZZ.raws.between.replace(/[^\s:]/g, ""), !1
          })), fZ
        }
        rawEmptyBody(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if (ZZ.nodes && 0 === ZZ.nodes.length && (fZ = ZZ.raws.after, "undefined" !== typeof fZ)) return !1
          })), fZ
        }
        rawIndent(ZZ) {
          if (ZZ.raws.indent) return ZZ.raws.indent;
          let fZ;
          return ZZ.walk((QZ => {
            let aZ = QZ.parent;
            if (aZ && aZ !== ZZ && aZ.parent && aZ.parent === ZZ && "undefined" !== typeof QZ.raws.before) {
              let ZZ = QZ.raws.before.split("\n");
              return fZ = ZZ[ZZ.length - 1], fZ = fZ.replace(/\S/g, ""), !1
            }
          })), fZ
        }
        rawSemicolon(ZZ) {
          let fZ;
          return ZZ.walk((ZZ => {
            if (ZZ.nodes && ZZ.nodes.length && "decl" === ZZ.last.type && (fZ = ZZ.raws.semicolon, "undefined" !== typeof fZ)) return !1
          })), fZ
        }
        rawValue(ZZ, fZ) {
          let QZ = ZZ[fZ],
            aZ = ZZ.raws[fZ];
          return aZ && aZ.value === QZ ? aZ.raw : QZ
        }
        root(ZZ) {
          this.body(ZZ), ZZ.raws.after && this.builder(ZZ.raws.after)
        }
        rule(ZZ) {
          this.block(ZZ, this.rawValue(ZZ, "selector")), ZZ.raws.ownSemicolon && this.builder(ZZ.raws.ownSemicolon, ZZ, "end")
        }
        stringify(ZZ, fZ) {
          if (!this[ZZ.type]) throw new Error("Unknown AST node type " + ZZ.type + ". Maybe you need to change PostCSS stringifier.");
          this[ZZ.type](ZZ, fZ)
        }
      }
      return ca = fZ, fZ.default = fZ, ca
    }

    function Ss() {
      if (Wa) return Aa;
      Wa = 1;
      let ZZ = Ws();

      function fZ(fZ, QZ) {
        new ZZ(QZ).stringify(fZ)
      }
      return Aa = fZ, fZ.default = fZ, Aa
    }

    function Ls() {
      if (La) return Sa;
      La = 1;
      let {
        isClean: ZZ,
        my: fZ
      } = As(), QZ = na(), aZ = Ws(), sZ = Ss();

      function GZ(ZZ, fZ) {
        let QZ = new ZZ.constructor;
        for (let aZ in ZZ) {
          if (!Object.prototype.hasOwnProperty.call(ZZ, aZ)) continue;
          if ("proxyCache" === aZ) continue;
          let sZ = ZZ[aZ],
            pZ = typeof sZ;
          "parent" === aZ && "object" === pZ ? fZ && (QZ[aZ] = fZ) : "source" === aZ ? QZ[aZ] = sZ : Array.isArray(sZ) ? QZ[aZ] = sZ.map((ZZ => GZ(ZZ, QZ))) : ("object" === pZ && null !== sZ && (sZ = GZ(sZ)), QZ[aZ] = sZ)
        }
        return QZ
      }
      class pZ {
        constructor() {
          let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ZZ] = !1, this[fZ] = !0;
          for (let ZZ in QZ)
            if ("nodes" === ZZ) {
              this.nodes = [];
              for (let fZ of QZ[ZZ]) "function" === typeof fZ.clone ? this.append(fZ.clone()) : this.append(fZ)
            } else this[ZZ] = QZ[ZZ]
        }
        addToError(ZZ) {
          if (ZZ.postcssNode = this, ZZ.stack && this.source && /\n\s{4}at /.test(ZZ.stack)) {
            let fZ = this.source;
            ZZ.stack = ZZ.stack.replace(/\n\s{4}at /, `$&${fZ.input.from}:${fZ.start.line}:${fZ.start.column}$&`)
          }
          return ZZ
        }
        after(ZZ) {
          return this.parent.insertAfter(this, ZZ), this
        }
        assign() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let fZ in ZZ) this[fZ] = ZZ[fZ];
          return this
        }
        before(ZZ) {
          return this.parent.insertBefore(this, ZZ), this
        }
        cleanRaws(ZZ) {
          delete this.raws.before, delete this.raws.after, ZZ || delete this.raws.between
        }
        clone() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            fZ = GZ(this);
          for (let QZ in ZZ) fZ[QZ] = ZZ[QZ];
          return fZ
        }
        cloneAfter() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            fZ = this.clone(ZZ);
          return this.parent.insertAfter(this, fZ), fZ
        }
        cloneBefore() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            fZ = this.clone(ZZ);
          return this.parent.insertBefore(this, fZ), fZ
        }
        error(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: QZ,
              start: aZ
            } = this.rangeBy(fZ);
            return this.source.input.error(ZZ, {
              column: aZ.column,
              line: aZ.line
            }, {
              column: QZ.column,
              line: QZ.line
            }, fZ)
          }
          return new QZ(ZZ)
        }
        getProxyProcessor() {
          return {
            get: (ZZ, fZ) => "proxyOf" === fZ ? ZZ : "root" === fZ ? () => ZZ.root().toProxy() : ZZ[fZ],
            set: (ZZ, fZ, QZ) => (ZZ[fZ] === QZ || (ZZ[fZ] = QZ, "prop" !== fZ && "value" !== fZ && "name" !== fZ && "params" !== fZ && "important" !== fZ && "text" !== fZ || ZZ.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ZZ]) {
            this[ZZ] = !1;
            let fZ = this;
            for (; fZ = fZ.parent;) fZ[ZZ] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ZZ = this.parent.index(this);
          return this.parent.nodes[ZZ + 1]
        }
        positionBy(ZZ, fZ) {
          let QZ = this.source.start;
          if (ZZ.index) QZ = this.positionInside(ZZ.index, fZ);
          else if (ZZ.word) {
            let aZ = (fZ = this.toString()).indexOf(ZZ.word); - 1 !== aZ && (QZ = this.positionInside(aZ, fZ))
          }
          return QZ
        }
        positionInside(ZZ, fZ) {
          let QZ = fZ || this.toString(),
            aZ = this.source.start.column,
            sZ = this.source.start.line;
          for (let GZ = 0; GZ < ZZ; GZ++) "\n" === QZ[GZ] ? (aZ = 1, sZ += 1) : aZ += 1;
          return {
            column: aZ,
            line: sZ
          }
        }
        prev() {
          if (!this.parent) return;
          let ZZ = this.parent.index(this);
          return this.parent.nodes[ZZ - 1]
        }
        rangeBy(ZZ) {
          let fZ = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            QZ = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: fZ.column + 1,
              line: fZ.line
            };
          if (ZZ.word) {
            let aZ = this.toString(),
              sZ = aZ.indexOf(ZZ.word); - 1 !== sZ && (fZ = this.positionInside(sZ, aZ), QZ = this.positionInside(sZ + ZZ.word.length, aZ))
          } else ZZ.start ? fZ = {
            column: ZZ.start.column,
            line: ZZ.start.line
          } : ZZ.index && (fZ = this.positionInside(ZZ.index)), ZZ.end ? QZ = {
            column: ZZ.end.column,
            line: ZZ.end.line
          } : "number" === typeof ZZ.endIndex ? QZ = this.positionInside(ZZ.endIndex) : ZZ.index && (QZ = this.positionInside(ZZ.index + 1));
          return (QZ.line < fZ.line || QZ.line === fZ.line && QZ.column <= fZ.column) && (QZ = {
            column: fZ.column + 1,
            line: fZ.line
          }), {
            end: QZ,
            start: fZ
          }
        }
        raw(ZZ, fZ) {
          return (new aZ).raw(this, ZZ, fZ)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let aZ = this,
              sZ = !1;
            for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
            for (let ZZ of fZ) ZZ === this ? sZ = !0 : sZ ? (this.parent.insertAfter(aZ, ZZ), aZ = ZZ) : this.parent.insertBefore(aZ, ZZ);
            sZ || this.remove()
          }
          return this
        }
        root() {
          let ZZ = this;
          for (; ZZ.parent && "document" !== ZZ.parent.type;) ZZ = ZZ.parent;
          return ZZ
        }
        toJSON(ZZ, fZ) {
          let QZ = {},
            aZ = null == fZ;
          fZ = fZ || new Map;
          let sZ = 0;
          for (let GZ in this) {
            if (!Object.prototype.hasOwnProperty.call(this, GZ)) continue;
            if ("parent" === GZ || "proxyCache" === GZ) continue;
            let ZZ = this[GZ];
            if (Array.isArray(ZZ)) QZ[GZ] = ZZ.map((ZZ => "object" === typeof ZZ && ZZ.toJSON ? ZZ.toJSON(null, fZ) : ZZ));
            else if ("object" === typeof ZZ && ZZ.toJSON) QZ[GZ] = ZZ.toJSON(null, fZ);
            else if ("source" === GZ) {
              let aZ = fZ.get(ZZ.input);
              null == aZ && (aZ = sZ, fZ.set(ZZ.input, sZ), sZ++), QZ[GZ] = {
                end: ZZ.end,
                inputId: aZ,
                start: ZZ.start
              }
            } else QZ[GZ] = ZZ
          }
          return aZ && (QZ.inputs = [...fZ.keys()].map((ZZ => ZZ.toJSON()))), QZ
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ;
          ZZ.stringify && (ZZ = ZZ.stringify);
          let fZ = "";
          return ZZ(this, (ZZ => {
            fZ += ZZ
          })), fZ
        }
        warn(ZZ, fZ, QZ) {
          let aZ = {
            node: this
          };
          for (let sZ in QZ) aZ[sZ] = QZ[sZ];
          return ZZ.warn(fZ, aZ)
        }
        get proxyOf() {
          return this
        }
      }
      return Sa = pZ, pZ.default = pZ, Sa
    }

    function es() {
      if (Ma) return ea;
      Ma = 1;
      let ZZ = Ls();
      class fZ extends ZZ {
        constructor(ZZ) {
          ZZ && "undefined" !== typeof ZZ.value && "string" !== typeof ZZ.value && (ZZ = {
            ...ZZ,
            value: String(ZZ.value)
          }), super(ZZ), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return ea = fZ, fZ.default = fZ, ea
    }

    function Ms() {
      if (da) return Xa;
      da = 1;
      return Xa = {
        nanoid: function() {
          let ZZ = "",
            fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; fZ--;) ZZ += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ZZ
        },
        customAlphabet: function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let QZ = "",
              aZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fZ;
            for (; aZ--;) QZ += ZZ[Math.random() * ZZ.length | 0];
            return QZ
          }
        }
      }, Xa
    }

    function Xs() {
      if (ta) return Ea;
      ta = 1;
      let {
        SourceMapConsumer: ZZ,
        SourceMapGenerator: fZ
      } = za, {
        existsSync: QZ,
        readFileSync: aZ
      } = za, {
        dirname: sZ,
        join: GZ
      } = za;
      class pZ {
        constructor(ZZ, fZ) {
          if (!1 === fZ.map) return;
          this.loadAnnotation(ZZ), this.inline = this.startWith(this.annotation, "data:");
          let QZ = fZ.map ? fZ.map.prev : void 0,
            aZ = this.loadMap(fZ.from, QZ);
          !this.mapFile && fZ.from && (this.mapFile = fZ.from), this.mapFile && (this.root = sZ(this.mapFile)), aZ && (this.text = aZ)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ZZ(this.text)), this.consumerCache
        }
        decodeInline(ZZ) {
          if (/^data:application\/json;charset=utf-?8,/.test(ZZ) || /^data:application\/json,/.test(ZZ)) return decodeURIComponent(ZZ.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ZZ) || /^data:application\/json;base64,/.test(ZZ)) return fZ = ZZ.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(fZ, "base64").toString() : window.atob(fZ);
          var fZ;
          let QZ = ZZ.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + QZ)
        }
        getAnnotationURL(ZZ) {
          return ZZ.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ZZ) {
          return "object" === typeof ZZ && ("string" === typeof ZZ.mappings || "string" === typeof ZZ._mappings || Array.isArray(ZZ.sections))
        }
        loadAnnotation(ZZ) {
          let fZ = ZZ.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!fZ) return;
          let QZ = ZZ.lastIndexOf(fZ.pop()),
            aZ = ZZ.indexOf("*/", QZ);
          QZ > -1 && aZ > -1 && (this.annotation = this.getAnnotationURL(ZZ.substring(QZ, aZ)))
        }
        loadFile(ZZ) {
          if (this.root = sZ(ZZ), QZ(ZZ)) return this.mapFile = ZZ, aZ(ZZ, "utf-8").toString().trim()
        }
        loadMap(QZ, aZ) {
          if (!1 === aZ) return !1;
          if (aZ) {
            if ("string" === typeof aZ) return aZ;
            if ("function" !== typeof aZ) {
              if (aZ instanceof ZZ) return fZ.fromSourceMap(aZ).toString();
              if (aZ instanceof fZ) return aZ.toString();
              if (this.isMap(aZ)) return JSON.stringify(aZ);
              throw new Error("Unsupported previous source map format: " + aZ.toString())
            } {
              let ZZ = aZ(QZ);
              if (ZZ) {
                let fZ = this.loadFile(ZZ);
                if (!fZ) throw new Error("Unable to load previous source map: " + ZZ.toString());
                return fZ
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ZZ = this.annotation;
              return QZ && (ZZ = GZ(sZ(QZ), ZZ)), this.loadFile(ZZ)
            }
          }
        }
        startWith(ZZ, fZ) {
          return !!ZZ && ZZ.substr(0, fZ.length) === fZ
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ea = pZ, pZ.default = pZ, Ea
    }

    function ds() {
      if (Ha) return ia;
      Ha = 1;
      let {
        SourceMapConsumer: ZZ,
        SourceMapGenerator: fZ
      } = za, {
        fileURLToPath: QZ,
        pathToFileURL: aZ
      } = za, {
        isAbsolute: sZ,
        resolve: GZ
      } = za, {
        nanoid: pZ
      } = Ms(), yZ = za, rZ = na(), NZ = Xs(), gZ = Symbol("fromOffsetCache"), IZ = Boolean(ZZ && fZ), CZ = Boolean(GZ && sZ);
      class KZ {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ZZ || "undefined" === typeof ZZ || "object" === typeof ZZ && !ZZ.toString) throw new Error(`PostCSS received ${ZZ} instead of CSS string`);
          if (this.css = ZZ.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, fZ.from && (!CZ || /^\w+:\/\//.test(fZ.from) || sZ(fZ.from) ? this.file = fZ.from : this.file = GZ(fZ.from)), CZ && IZ) {
            let ZZ = new NZ(this.css, fZ);
            if (ZZ.text) {
              this.map = ZZ;
              let fZ = ZZ.consumer().file;
              !this.file && fZ && (this.file = this.mapResolve(fZ))
            }
          }
          this.file || (this.id = "<input css " + pZ(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ZZ, fZ, QZ) {
          let sZ, GZ, pZ, yZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (fZ && "object" === typeof fZ) {
            let ZZ = fZ,
              aZ = QZ;
            if ("number" === typeof ZZ.offset) {
              let aZ = this.fromOffset(ZZ.offset);
              fZ = aZ.line, QZ = aZ.col
            } else fZ = ZZ.line, QZ = ZZ.column;
            if ("number" === typeof aZ.offset) {
              let ZZ = this.fromOffset(aZ.offset);
              GZ = ZZ.line, pZ = ZZ.col
            } else GZ = aZ.line, pZ = aZ.column
          } else if (!QZ) {
            let ZZ = this.fromOffset(fZ);
            fZ = ZZ.line, QZ = ZZ.col
          }
          let NZ = this.origin(fZ, QZ, GZ, pZ);
          return sZ = NZ ? new rZ(ZZ, void 0 === NZ.endLine ? NZ.line : {
            column: NZ.column,
            line: NZ.line
          }, void 0 === NZ.endLine ? NZ.column : {
            column: NZ.endColumn,
            line: NZ.endLine
          }, NZ.source, NZ.file, yZ.plugin) : new rZ(ZZ, void 0 === GZ ? fZ : {
            column: QZ,
            line: fZ
          }, void 0 === GZ ? QZ : {
            column: pZ,
            line: GZ
          }, this.css, this.file, yZ.plugin), sZ.input = {
            column: QZ,
            endColumn: pZ,
            endLine: GZ,
            line: fZ,
            source: this.css
          }, this.file && (aZ && (sZ.input.url = aZ(this.file).toString()), sZ.input.file = this.file), sZ
        }
        fromOffset(ZZ) {
          let fZ, QZ;
          if (this[gZ]) QZ = this[gZ];
          else {
            let ZZ = this.css.split("\n");
            QZ = new Array(ZZ.length);
            let fZ = 0;
            for (let aZ = 0, sZ = ZZ.length; aZ < sZ; aZ++) QZ[aZ] = fZ, fZ += ZZ[aZ].length + 1;
            this[gZ] = QZ
          }
          fZ = QZ[QZ.length - 1];
          let aZ = 0;
          if (ZZ >= fZ) aZ = QZ.length - 1;
          else {
            let fZ, sZ = QZ.length - 2;
            for (; aZ < sZ;)
              if (fZ = aZ + (sZ - aZ >> 1), ZZ < QZ[fZ]) sZ = fZ - 1;
              else {
                if (!(ZZ >= QZ[fZ + 1])) {
                  aZ = fZ;
                  break
                }
                aZ = fZ + 1
              }
          }
          return {
            col: ZZ - QZ[aZ] + 1,
            line: aZ + 1
          }
        }
        mapResolve(ZZ) {
          return /^\w+:\/\//.test(ZZ) ? ZZ : GZ(this.map.consumer().sourceRoot || this.map.root || ".", ZZ)
        }
        origin(ZZ, fZ, GZ, pZ) {
          if (!this.map) return !1;
          let yZ, rZ, NZ = this.map.consumer(),
            gZ = NZ.originalPositionFor({
              column: fZ,
              line: ZZ
            });
          if (!gZ.source) return !1;
          "number" === typeof GZ && (yZ = NZ.originalPositionFor({
            column: pZ,
            line: GZ
          })), rZ = sZ(gZ.source) ? aZ(gZ.source) : new URL(gZ.source, this.map.consumer().sourceRoot || aZ(this.map.mapFile));
          let IZ = {
            column: gZ.column,
            endColumn: yZ && yZ.column,
            endLine: yZ && yZ.line,
            line: gZ.line,
            url: rZ.toString()
          };
          if ("file:" === rZ.protocol) {
            if (!QZ) throw new Error("file: protocol is not available in this PostCSS build");
            IZ.file = QZ(rZ)
          }
          let CZ = NZ.sourceContentFor(gZ.source);
          return CZ && (IZ.source = CZ), IZ
        }
        toJSON() {
          let ZZ = {};
          for (let fZ of ["hasBOM", "css", "file", "id"]) null != this[fZ] && (ZZ[fZ] = this[fZ]);
          return this.map && (ZZ.map = {
            ...this.map
          }, ZZ.map.consumerCache && (ZZ.map.consumerCache = void 0)), ZZ
        }
        get from() {
          return this.file || this.id
        }
      }
      return ia = KZ, KZ.default = KZ, yZ && yZ.registerInput && yZ.registerInput(KZ), ia
    }

    function Es() {
      if (Ua) return Pa;
      Ua = 1;
      let {
        SourceMapConsumer: ZZ,
        SourceMapGenerator: fZ
      } = za, {
        dirname: QZ,
        relative: aZ,
        resolve: sZ,
        sep: GZ
      } = za, {
        pathToFileURL: pZ
      } = za, yZ = ds(), rZ = Boolean(ZZ && fZ), NZ = Boolean(QZ && sZ && aZ && GZ);
      return Pa = class {
        constructor(ZZ, fZ, QZ, aZ) {
          this.stringify = ZZ, this.mapOpts = QZ.map || {}, this.root = fZ, this.opts = QZ, this.css = aZ, this.originalCSS = aZ, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ZZ;
          ZZ = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let fZ = "\n";
          this.css.includes("\r\n") && (fZ = "\r\n"), this.css += fZ + "/*# sourceMappingURL=" + ZZ + " */"
        }
        applyPrevMaps() {
          for (let fZ of this.previous()) {
            let aZ, sZ = this.toUrl(this.path(fZ.file)),
              GZ = fZ.root || QZ(fZ.file);
            !1 === this.mapOpts.sourcesContent ? (aZ = new ZZ(fZ.text), aZ.sourcesContent && (aZ.sourcesContent = null)) : aZ = fZ.consumer(), this.map.applySourceMap(aZ, sZ, this.toUrl(this.path(GZ)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ZZ;
              for (let fZ = this.root.nodes.length - 1; fZ >= 0; fZ--) ZZ = this.root.nodes[fZ], "comment" === ZZ.type && 0 === ZZ.text.indexOf("# sourceMappingURL=") && this.root.removeChild(fZ)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), NZ && rZ && this.isMap()) return this.generateMap();
          {
            let ZZ = "";
            return this.stringify(this.root, (fZ => {
              ZZ += fZ
            })), [ZZ]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ZZ = this.previous()[0].consumer();
            ZZ.file = this.outputFile(), this.map = fZ.fromSourceMap(ZZ, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new fZ({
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
          this.css = "", this.map = new fZ({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ZZ, QZ, aZ = 1,
            sZ = 1,
            GZ = "<no source>",
            pZ = {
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
          this.stringify(this.root, ((fZ, yZ, rZ) => {
            if (this.css += fZ, yZ && "end" !== rZ && (pZ.generated.line = aZ, pZ.generated.column = sZ - 1, yZ.source && yZ.source.start ? (pZ.source = this.sourcePath(yZ), pZ.original.line = yZ.source.start.line, pZ.original.column = yZ.source.start.column - 1, this.map.addMapping(pZ)) : (pZ.source = GZ, pZ.original.line = 1, pZ.original.column = 0, this.map.addMapping(pZ))), ZZ = fZ.match(/\n/g), ZZ ? (aZ += ZZ.length, QZ = fZ.lastIndexOf("\n"), sZ = fZ.length - QZ) : sZ += fZ.length, yZ && "start" !== rZ) {
              let ZZ = yZ.parent || {
                raws: {}
              };
              ("decl" === yZ.type || "atrule" === yZ.type && !yZ.nodes) && yZ === ZZ.last && !ZZ.raws.semicolon || (yZ.source && yZ.source.end ? (pZ.source = this.sourcePath(yZ), pZ.original.line = yZ.source.end.line, pZ.original.column = yZ.source.end.column - 1, pZ.generated.line = aZ, pZ.generated.column = sZ - 2, this.map.addMapping(pZ)) : (pZ.source = GZ, pZ.original.line = 1, pZ.original.column = 0, pZ.generated.line = aZ, pZ.generated.column = sZ - 1, this.map.addMapping(pZ)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ZZ => ZZ.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ZZ = this.mapOpts.annotation;
          return ("undefined" === typeof ZZ || !0 === ZZ) && (!this.previous().length || this.previous().some((ZZ => ZZ.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ZZ => ZZ.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ZZ) {
          if (this.mapOpts.absolute) return ZZ;
          if (60 === ZZ.charCodeAt(0)) return ZZ;
          if (/^\w+:\/\//.test(ZZ)) return ZZ;
          let fZ = this.memoizedPaths.get(ZZ);
          if (fZ) return fZ;
          let GZ = this.opts.to ? QZ(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (GZ = QZ(sZ(GZ, this.mapOpts.annotation)));
          let pZ = aZ(GZ, ZZ);
          return this.memoizedPaths.set(ZZ, pZ), pZ
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ZZ => {
              if (ZZ.source && ZZ.source.input.map) {
                let fZ = ZZ.source.input.map;
                this.previousMaps.includes(fZ) || this.previousMaps.push(fZ)
              }
            }));
            else {
              let ZZ = new yZ(this.originalCSS, this.opts);
              ZZ.map && this.previousMaps.push(ZZ.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ZZ = {};
          if (this.root) this.root.walk((fZ => {
            if (fZ.source) {
              let QZ = fZ.source.input.from;
              if (QZ && !ZZ[QZ]) {
                ZZ[QZ] = !0;
                let aZ = this.usesFileUrls ? this.toFileUrl(QZ) : this.toUrl(this.path(QZ));
                this.map.setSourceContent(aZ, fZ.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ZZ = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ZZ, this.css)
          }
        }
        sourcePath(ZZ) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ZZ.source.input.from) : this.toUrl(this.path(ZZ.source.input.from))
        }
        toBase64(ZZ) {
          return Buffer ? Buffer.from(ZZ).toString("base64") : window.btoa(unescape(encodeURIComponent(ZZ)))
        }
        toFileUrl(ZZ) {
          let fZ = this.memoizedFileURLs.get(ZZ);
          if (fZ) return fZ;
          if (pZ) {
            let fZ = pZ(ZZ).toString();
            return this.memoizedFileURLs.set(ZZ, fZ), fZ
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ZZ) {
          let fZ = this.memoizedURLs.get(ZZ);
          if (fZ) return fZ;
          "\\" === GZ && (ZZ = ZZ.replace(/\\/g, "/"));
          let QZ = encodeURI(ZZ).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ZZ, QZ), QZ
        }
      }
    }

    function ts() {
      if (Va) return ka;
      Va = 1;
      let ZZ = Ls();
      class fZ extends ZZ {
        constructor(ZZ) {
          super(ZZ), this.type = "comment"
        }
      }
      return ka = fZ, fZ.default = fZ, ka
    }

    function Hs() {
      if (Ya) return Da;
      Ya = 1;
      let ZZ, fZ, QZ, aZ, {
          isClean: sZ,
          my: GZ
        } = As(),
        pZ = es(),
        yZ = ts(),
        rZ = Ls();

      function NZ(ZZ) {
        return ZZ.map((ZZ => (ZZ.nodes && (ZZ.nodes = NZ(ZZ.nodes)), delete ZZ.source, ZZ)))
      }

      function gZ(ZZ) {
        if (ZZ[sZ] = !1, ZZ.proxyOf.nodes)
          for (let fZ of ZZ.proxyOf.nodes) gZ(fZ)
      }
      class IZ extends rZ {
        append() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          for (let aZ of fZ) {
            let ZZ = this.normalize(aZ, this.last);
            for (let fZ of ZZ) this.proxyOf.nodes.push(fZ)
          }
          return this.markDirty(), this
        }
        cleanRaws(ZZ) {
          if (super.cleanRaws(ZZ), this.nodes)
            for (let fZ of this.nodes) fZ.cleanRaws(ZZ)
        }
        each(ZZ) {
          if (!this.proxyOf.nodes) return;
          let fZ, QZ, aZ = this.getIterator();
          for (; this.indexes[aZ] < this.proxyOf.nodes.length && (fZ = this.indexes[aZ], QZ = ZZ(this.proxyOf.nodes[fZ], fZ), !1 !== QZ);) this.indexes[aZ] += 1;
          return delete this.indexes[aZ], QZ
        }
        every(ZZ) {
          return this.nodes.every(ZZ)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ZZ = this.lastEach;
          return this.indexes[ZZ] = 0, ZZ
        }
        getProxyProcessor() {
          return {
            get: (ZZ, fZ) => "proxyOf" === fZ ? ZZ : ZZ[fZ] ? "each" === fZ || "string" === typeof fZ && fZ.startsWith("walk") ? function() {
              for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
              return ZZ[fZ](...aZ.map((ZZ => "function" === typeof ZZ ? (fZ, QZ) => ZZ(fZ.toProxy(), QZ) : ZZ)))
            } : "every" === fZ || "some" === fZ ? QZ => ZZ[fZ]((function(ZZ) {
              for (var fZ = arguments.length, aZ = new Array(fZ > 1 ? fZ - 1 : 0), sZ = 1; sZ < fZ; sZ++) aZ[sZ - 1] = arguments[sZ];
              return QZ(ZZ.toProxy(), ...aZ)
            })) : "root" === fZ ? () => ZZ.root().toProxy() : "nodes" === fZ ? ZZ.nodes.map((ZZ => ZZ.toProxy())) : "first" === fZ || "last" === fZ ? ZZ[fZ].toProxy() : ZZ[fZ] : ZZ[fZ],
            set: (ZZ, fZ, QZ) => (ZZ[fZ] === QZ || (ZZ[fZ] = QZ, "name" !== fZ && "params" !== fZ && "selector" !== fZ || ZZ.markDirty()), !0)
          }
        }
        index(ZZ) {
          return "number" === typeof ZZ ? ZZ : (ZZ.proxyOf && (ZZ = ZZ.proxyOf), this.proxyOf.nodes.indexOf(ZZ))
        }
        insertAfter(ZZ, fZ) {
          let QZ, aZ = this.index(ZZ),
            sZ = this.normalize(fZ, this.proxyOf.nodes[aZ]).reverse();
          aZ = this.index(ZZ);
          for (let GZ of sZ) this.proxyOf.nodes.splice(aZ + 1, 0, GZ);
          for (let GZ in this.indexes) QZ = this.indexes[GZ], aZ < QZ && (this.indexes[GZ] = QZ + sZ.length);
          return this.markDirty(), this
        }
        insertBefore(ZZ, fZ) {
          let QZ, aZ = this.index(ZZ),
            sZ = 0 === aZ && "prepend",
            GZ = this.normalize(fZ, this.proxyOf.nodes[aZ], sZ).reverse();
          aZ = this.index(ZZ);
          for (let pZ of GZ) this.proxyOf.nodes.splice(aZ, 0, pZ);
          for (let pZ in this.indexes) QZ = this.indexes[pZ], aZ <= QZ && (this.indexes[pZ] = QZ + GZ.length);
          return this.markDirty(), this
        }
        normalize(aZ, rZ) {
          if ("string" === typeof aZ) aZ = NZ(ZZ(aZ).nodes);
          else if ("undefined" === typeof aZ) aZ = [];
          else if (Array.isArray(aZ)) {
            aZ = aZ.slice(0);
            for (let ZZ of aZ) ZZ.parent && ZZ.parent.removeChild(ZZ, "ignore")
          } else if ("root" === aZ.type && "document" !== this.type) {
            aZ = aZ.nodes.slice(0);
            for (let ZZ of aZ) ZZ.parent && ZZ.parent.removeChild(ZZ, "ignore")
          } else if (aZ.type) aZ = [aZ];
          else if (aZ.prop) {
            if ("undefined" === typeof aZ.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof aZ.value && (aZ.value = String(aZ.value)), aZ = [new pZ(aZ)]
          } else if (aZ.selector) aZ = [new fZ(aZ)];
          else if (aZ.name) aZ = [new QZ(aZ)];
          else {
            if (!aZ.text) throw new Error("Unknown node type in node creation");
            aZ = [new yZ(aZ)]
          }
          return aZ.map((ZZ => (ZZ[GZ] || IZ.rebuild(ZZ), (ZZ = ZZ.proxyOf).parent && ZZ.parent.removeChild(ZZ), ZZ[sZ] && gZ(ZZ), "undefined" === typeof ZZ.raws.before && rZ && "undefined" !== typeof rZ.raws.before && (ZZ.raws.before = rZ.raws.before.replace(/\S/g, "")), ZZ.parent = this.proxyOf, ZZ)))
        }
        prepend() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          fZ = fZ.reverse();
          for (let aZ of fZ) {
            let ZZ = this.normalize(aZ, this.first, "prepend").reverse();
            for (let fZ of ZZ) this.proxyOf.nodes.unshift(fZ);
            for (let fZ in this.indexes) this.indexes[fZ] = this.indexes[fZ] + ZZ.length
          }
          return this.markDirty(), this
        }
        push(ZZ) {
          return ZZ.parent = this, this.proxyOf.nodes.push(ZZ), this
        }
        removeAll() {
          for (let ZZ of this.proxyOf.nodes) ZZ.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ZZ) {
          let fZ;
          ZZ = this.index(ZZ), this.proxyOf.nodes[ZZ].parent = void 0, this.proxyOf.nodes.splice(ZZ, 1);
          for (let QZ in this.indexes) fZ = this.indexes[QZ], fZ >= ZZ && (this.indexes[QZ] = fZ - 1);
          return this.markDirty(), this
        }
        replaceValues(ZZ, fZ, QZ) {
          return QZ || (QZ = fZ, fZ = {}), this.walkDecls((aZ => {
            fZ.props && !fZ.props.includes(aZ.prop) || fZ.fast && !aZ.value.includes(fZ.fast) || (aZ.value = aZ.value.replace(ZZ, QZ))
          })), this.markDirty(), this
        }
        some(ZZ) {
          return this.nodes.some(ZZ)
        }
        walk(ZZ) {
          return this.each(((fZ, QZ) => {
            let aZ;
            try {
              aZ = ZZ(fZ, QZ)
            } catch (sZ) {
              throw fZ.addToError(sZ)
            }
            return !1 !== aZ && fZ.walk && (aZ = fZ.walk(ZZ)), aZ
          }))
        }
        walkAtRules(ZZ, fZ) {
          return fZ ? ZZ instanceof RegExp ? this.walk(((QZ, aZ) => {
            if ("atrule" === QZ.type && ZZ.test(QZ.name)) return fZ(QZ, aZ)
          })) : this.walk(((QZ, aZ) => {
            if ("atrule" === QZ.type && QZ.name === ZZ) return fZ(QZ, aZ)
          })) : (fZ = ZZ, this.walk(((ZZ, QZ) => {
            if ("atrule" === ZZ.type) return fZ(ZZ, QZ)
          })))
        }
        walkComments(ZZ) {
          return this.walk(((fZ, QZ) => {
            if ("comment" === fZ.type) return ZZ(fZ, QZ)
          }))
        }
        walkDecls(ZZ, fZ) {
          return fZ ? ZZ instanceof RegExp ? this.walk(((QZ, aZ) => {
            if ("decl" === QZ.type && ZZ.test(QZ.prop)) return fZ(QZ, aZ)
          })) : this.walk(((QZ, aZ) => {
            if ("decl" === QZ.type && QZ.prop === ZZ) return fZ(QZ, aZ)
          })) : (fZ = ZZ, this.walk(((ZZ, QZ) => {
            if ("decl" === ZZ.type) return fZ(ZZ, QZ)
          })))
        }
        walkRules(ZZ, fZ) {
          return fZ ? ZZ instanceof RegExp ? this.walk(((QZ, aZ) => {
            if ("rule" === QZ.type && ZZ.test(QZ.selector)) return fZ(QZ, aZ)
          })) : this.walk(((QZ, aZ) => {
            if ("rule" === QZ.type && QZ.selector === ZZ) return fZ(QZ, aZ)
          })) : (fZ = ZZ, this.walk(((ZZ, QZ) => {
            if ("rule" === ZZ.type) return fZ(ZZ, QZ)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return IZ.registerParse = fZ => {
        ZZ = fZ
      }, IZ.registerRule = ZZ => {
        fZ = ZZ
      }, IZ.registerAtRule = ZZ => {
        QZ = ZZ
      }, IZ.registerRoot = ZZ => {
        aZ = ZZ
      }, Da = IZ, IZ.default = IZ, IZ.rebuild = ZZ => {
        "atrule" === ZZ.type ? Object.setPrototypeOf(ZZ, QZ.prototype) : "rule" === ZZ.type ? Object.setPrototypeOf(ZZ, fZ.prototype) : "decl" === ZZ.type ? Object.setPrototypeOf(ZZ, pZ.prototype) : "comment" === ZZ.type ? Object.setPrototypeOf(ZZ, yZ.prototype) : "root" === ZZ.type && Object.setPrototypeOf(ZZ, aZ.prototype), ZZ[GZ] = !0, ZZ.nodes && ZZ.nodes.forEach((ZZ => {
          IZ.rebuild(ZZ)
        }))
      }, Da
    }

    function Ps() {
      if (Fa) return Oa;
      Fa = 1;
      let ZZ, fZ, QZ = Hs();
      class aZ extends QZ {
        constructor(ZZ) {
          super({
            type: "document",
            ...ZZ
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ZZ(new fZ, this, QZ).stringify()
        }
      }
      return aZ.registerLazyResult = fZ => {
        ZZ = fZ
      }, aZ.registerProcessor = ZZ => {
        fZ = ZZ
      }, Oa = aZ, aZ.default = aZ, Oa
    }

    function Us() {
      if (Ra) return Ta;
      Ra = 1;
      let ZZ = {};
      return Ta = function(fZ) {
        ZZ[fZ] || (ZZ[fZ] = !0, "undefined" !== typeof console && console.warn && console.warn(fZ))
      }
    }

    function ks() {
      if (la) return ma;
      la = 1;
      class ZZ {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ZZ, fZ.node && fZ.node.source) {
            let ZZ = fZ.node.rangeBy(fZ);
            this.line = ZZ.start.line, this.column = ZZ.start.column, this.endLine = ZZ.end.line, this.endColumn = ZZ.end.column
          }
          for (let QZ in fZ) this[QZ] = fZ[QZ]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ma = ZZ, ZZ.default = ZZ, ma
    }

    function Vs() {
      if (wa) return xa;
      wa = 1;
      let ZZ = ks();
      class fZ {
        constructor(ZZ, fZ, QZ) {
          this.processor = ZZ, this.messages = [], this.root = fZ, this.opts = QZ, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(fZ) {
          let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          QZ.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (QZ.plugin = this.lastPlugin.postcssPlugin);
          let aZ = new ZZ(fZ, QZ);
          return this.messages.push(aZ), aZ
        }
        warnings() {
          return this.messages.filter((ZZ => "warning" === ZZ.type))
        }
        get content() {
          return this.css
        }
      }
      return xa = fZ, fZ.default = fZ, xa
    }

    function Ds() {
      if (fs) return Zs;
      fs = 1;
      let ZZ = Hs();
      class fZ extends ZZ {
        constructor(ZZ) {
          super(ZZ), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Zs = fZ, fZ.default = fZ, ZZ.registerAtRule(fZ), Zs
    }

    function Ys() {
      if (as) return Qs;
      as = 1;
      let ZZ, fZ, QZ = Hs();
      class aZ extends QZ {
        constructor(ZZ) {
          super(ZZ), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ZZ, fZ, QZ) {
          let aZ = super.normalize(ZZ);
          if (fZ)
            if ("prepend" === QZ) this.nodes.length > 1 ? fZ.raws.before = this.nodes[1].raws.before : delete fZ.raws.before;
            else if (this.first !== fZ)
            for (let sZ of aZ) sZ.raws.before = fZ.raws.before;
          return aZ
        }
        removeChild(ZZ, fZ) {
          let QZ = this.index(ZZ);
          return !fZ && 0 === QZ && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[QZ].raws.before), super.removeChild(ZZ)
        }
        toResult() {
          let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ZZ(new fZ, this, QZ).stringify()
        }
      }
      return aZ.registerLazyResult = fZ => {
        ZZ = fZ
      }, aZ.registerProcessor = ZZ => {
        fZ = ZZ
      }, Qs = aZ, aZ.default = aZ, QZ.registerRoot(aZ), Qs
    }

    function Os() {
      if (Gs) return ss;
      Gs = 1;
      let ZZ = {
        comma: fZ => ZZ.split(fZ, [","], !0),
        space: fZ => ZZ.split(fZ, [" ", "\n", "\t"]),
        split(ZZ, fZ, QZ) {
          let aZ = [],
            sZ = "",
            GZ = !1,
            pZ = 0,
            yZ = !1,
            rZ = "",
            NZ = !1;
          for (let gZ of ZZ) NZ ? NZ = !1 : "\\" === gZ ? NZ = !0 : yZ ? gZ === rZ && (yZ = !1) : '"' === gZ || "'" === gZ ? (yZ = !0, rZ = gZ) : "(" === gZ ? pZ += 1 : ")" === gZ ? pZ > 0 && (pZ -= 1) : 0 === pZ && fZ.includes(gZ) && (GZ = !0), GZ ? ("" !== sZ && aZ.push(sZ.trim()), sZ = "", GZ = !1) : sZ += gZ;
          return (QZ || "" !== sZ) && aZ.push(sZ.trim()), aZ
        }
      };
      return ss = ZZ, ZZ.default = ZZ, ss
    }

    function Fs() {
      if (ys) return ps;
      ys = 1;
      let ZZ = Hs(),
        fZ = Os();
      class QZ extends ZZ {
        constructor(ZZ) {
          super(ZZ), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return fZ.comma(this.selector)
        }
        set selectors(ZZ) {
          let fZ = this.selector ? this.selector.match(/,\s*/) : null,
            QZ = fZ ? fZ[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ZZ.join(QZ)
        }
      }
      return ps = QZ, QZ.default = QZ, ZZ.registerRule(QZ), ps
    }

    function Ts() {
      if (Ns) return rs;
      Ns = 1;
      let ZZ = es(),
        fZ = function() {
          if (Ba) return ja;
          Ba = 1;
          const ZZ = "'".charCodeAt(0),
            fZ = '"'.charCodeAt(0),
            QZ = "\\".charCodeAt(0),
            aZ = "/".charCodeAt(0),
            sZ = "\n".charCodeAt(0),
            GZ = " ".charCodeAt(0),
            pZ = "\f".charCodeAt(0),
            yZ = "\t".charCodeAt(0),
            rZ = "\r".charCodeAt(0),
            NZ = "[".charCodeAt(0),
            gZ = "]".charCodeAt(0),
            IZ = "(".charCodeAt(0),
            CZ = ")".charCodeAt(0),
            KZ = "{".charCodeAt(0),
            vZ = "}".charCodeAt(0),
            uZ = ";".charCodeAt(0),
            qZ = "*".charCodeAt(0),
            zZ = ":".charCodeAt(0),
            hZ = "@".charCodeAt(0),
            oZ = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            nZ = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            JZ = /.[\r\n"'(/\\]/,
            cZ = /[\da-f]/i;
          return ja = function(bZ) {
            let AZ, WZ, SZ, LZ, eZ, MZ, XZ, dZ, EZ, tZ, iZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              HZ = bZ.css.valueOf(),
              PZ = iZ.ignoreErrors,
              UZ = HZ.length,
              kZ = 0,
              VZ = [],
              DZ = [];

            function YZ(ZZ) {
              throw bZ.error("Unclosed " + ZZ, kZ)
            }
            return {
              back: function(ZZ) {
                DZ.push(ZZ)
              },
              endOfFile: function() {
                return 0 === DZ.length && kZ >= UZ
              },
              nextToken: function(bZ) {
                if (DZ.length) return DZ.pop();
                if (kZ >= UZ) return;
                let iZ = !!bZ && bZ.ignoreUnclosed;
                switch (AZ = HZ.charCodeAt(kZ), AZ) {
                  case sZ:
                  case GZ:
                  case yZ:
                  case rZ:
                  case pZ:
                    WZ = kZ;
                    do {
                      WZ += 1, AZ = HZ.charCodeAt(WZ)
                    } while (AZ === GZ || AZ === sZ || AZ === yZ || AZ === rZ || AZ === pZ);
                    tZ = ["space", HZ.slice(kZ, WZ)], kZ = WZ - 1;
                    break;
                  case NZ:
                  case gZ:
                  case KZ:
                  case vZ:
                  case zZ:
                  case uZ:
                  case CZ: {
                    let ZZ = String.fromCharCode(AZ);
                    tZ = [ZZ, ZZ, kZ];
                    break
                  }
                  case IZ:
                    if (dZ = VZ.length ? VZ.pop()[1] : "", EZ = HZ.charCodeAt(kZ + 1), "url" === dZ && EZ !== ZZ && EZ !== fZ && EZ !== GZ && EZ !== sZ && EZ !== yZ && EZ !== pZ && EZ !== rZ) {
                      WZ = kZ;
                      do {
                        if (MZ = !1, WZ = HZ.indexOf(")", WZ + 1), -1 === WZ) {
                          if (PZ || iZ) {
                            WZ = kZ;
                            break
                          }
                          YZ("bracket")
                        }
                        for (XZ = WZ; HZ.charCodeAt(XZ - 1) === QZ;) XZ -= 1, MZ = !MZ
                      } while (MZ);
                      tZ = ["brackets", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ
                    } else WZ = HZ.indexOf(")", kZ + 1), LZ = HZ.slice(kZ, WZ + 1), -1 === WZ || JZ.test(LZ) ? tZ = ["(", "(", kZ] : (tZ = ["brackets", LZ, kZ, WZ], kZ = WZ);
                    break;
                  case ZZ:
                  case fZ:
                    SZ = AZ === ZZ ? "'" : '"', WZ = kZ;
                    do {
                      if (MZ = !1, WZ = HZ.indexOf(SZ, WZ + 1), -1 === WZ) {
                        if (PZ || iZ) {
                          WZ = kZ + 1;
                          break
                        }
                        YZ("string")
                      }
                      for (XZ = WZ; HZ.charCodeAt(XZ - 1) === QZ;) XZ -= 1, MZ = !MZ
                    } while (MZ);
                    tZ = ["string", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ;
                    break;
                  case hZ:
                    oZ.lastIndex = kZ + 1, oZ.test(HZ), WZ = 0 === oZ.lastIndex ? HZ.length - 1 : oZ.lastIndex - 2, tZ = ["at-word", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ;
                    break;
                  case QZ:
                    for (WZ = kZ, eZ = !0; HZ.charCodeAt(WZ + 1) === QZ;) WZ += 1, eZ = !eZ;
                    if (AZ = HZ.charCodeAt(WZ + 1), eZ && AZ !== aZ && AZ !== GZ && AZ !== sZ && AZ !== yZ && AZ !== rZ && AZ !== pZ && (WZ += 1, cZ.test(HZ.charAt(WZ)))) {
                      for (; cZ.test(HZ.charAt(WZ + 1));) WZ += 1;
                      HZ.charCodeAt(WZ + 1) === GZ && (WZ += 1)
                    }
                    tZ = ["word", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ;
                    break;
                  default:
                    AZ === aZ && HZ.charCodeAt(kZ + 1) === qZ ? (WZ = HZ.indexOf("*/", kZ + 2) + 1, 0 === WZ && (PZ || iZ ? WZ = HZ.length : YZ("comment")), tZ = ["comment", HZ.slice(kZ, WZ + 1), kZ, WZ], kZ = WZ) : (nZ.lastIndex = kZ + 1, nZ.test(HZ), WZ = 0 === nZ.lastIndex ? HZ.length - 1 : nZ.lastIndex - 2, tZ = ["word", HZ.slice(kZ, WZ + 1), kZ, WZ], VZ.push(tZ), kZ = WZ)
                }
                return kZ++, tZ
              },
              position: function() {
                return kZ
              }
            }
          }, ja
        }(),
        QZ = ts(),
        aZ = Ds(),
        sZ = Ys(),
        GZ = Fs();
      const pZ = {
        empty: !0,
        space: !0
      };
      return rs = class {
        constructor(ZZ) {
          this.input = ZZ, this.root = new sZ, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ZZ,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ZZ) {
          let fZ, QZ, sZ, GZ = new aZ;
          GZ.name = ZZ[1].slice(1), "" === GZ.name && this.unnamedAtrule(GZ, ZZ), this.init(GZ, ZZ[2]);
          let pZ = !1,
            yZ = !1,
            rZ = [],
            NZ = [];
          for (; !this.tokenizer.endOfFile();) {
            if (fZ = (ZZ = this.tokenizer.nextToken())[0], "(" === fZ || "[" === fZ ? NZ.push("(" === fZ ? ")" : "]") : "{" === fZ && NZ.length > 0 ? NZ.push("}") : fZ === NZ[NZ.length - 1] && NZ.pop(), 0 === NZ.length) {
              if (";" === fZ) {
                GZ.source.end = this.eW(ZZ[2]), GZ.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === fZ) {
                yZ = !0;
                break
              }
              if ("}" === fZ) {
                if (rZ.length > 0) {
                  for (sZ = rZ.length - 1, QZ = rZ[sZ]; QZ && "space" === QZ[0];) QZ = rZ[--sZ];
                  QZ && (GZ.source.end = this.eW(QZ[3] || QZ[2]), GZ.source.end.offset++)
                }
                this.end(ZZ);
                break
              }
              rZ.push(ZZ)
            } else rZ.push(ZZ);
            if (this.tokenizer.endOfFile()) {
              pZ = !0;
              break
            }
          }
          GZ.raws.between = this.spacesAndCommentsFromEnd(rZ), rZ.length ? (GZ.raws.afterName = this.spacesAndCommentsFromStart(rZ), this.raw(GZ, "params", rZ), pZ && (ZZ = rZ[rZ.length - 1], GZ.source.end = this.eW(ZZ[3] || ZZ[2]), GZ.source.end.offset++, this.spaces = GZ.raws.between, GZ.raws.between = "")) : (GZ.raws.afterName = "", GZ.params = ""), yZ && (GZ.nodes = [], this.current = GZ)
        }
        checkMissedSemicolon(ZZ) {
          let fZ = this.colon(ZZ);
          if (!1 === fZ) return;
          let QZ, aZ = 0;
          for (let sZ = fZ - 1; sZ >= 0 && (QZ = ZZ[sZ], "space" === QZ[0] || (aZ += 1, 2 !== aZ)); sZ--);
          throw this.input.error("Missed semicolon", "word" === QZ[0] ? QZ[3] + 1 : QZ[2])
        }
        colon(ZZ) {
          let fZ, QZ, aZ, sZ = 0;
          for (let [GZ, pZ] of ZZ.entries()) {
            if (fZ = pZ, QZ = fZ[0], "(" === QZ && (sZ += 1), ")" === QZ && (sZ -= 1), 0 === sZ && ":" === QZ) {
              if (aZ) {
                if ("word" === aZ[0] && "progid" === aZ[1]) continue;
                return GZ
              }
              this.doubleColon(fZ)
            }
            aZ = fZ
          }
          return !1
        }
        comment(ZZ) {
          let fZ = new QZ;
          this.init(fZ, ZZ[2]), fZ.source.end = this.eW(ZZ[3] || ZZ[2]), fZ.source.end.offset++;
          let aZ = ZZ[1].slice(2, -2);
          if (/^\s*$/.test(aZ)) fZ.text = "", fZ.raws.left = aZ, fZ.raws.right = "";
          else {
            let ZZ = aZ.match(/^(\s*)([^]*\S)(\s*)$/);
            fZ.text = ZZ[2], fZ.raws.left = ZZ[1], fZ.raws.right = ZZ[3]
          }
        }
        createTokenizer() {
          this.tokenizer = fZ(this.input)
        }
        decl(fZ, QZ) {
          let aZ = new ZZ;
          this.init(aZ, fZ[0][2]);
          let sZ, GZ = fZ[fZ.length - 1];
          for (";" === GZ[0] && (this.semicolon = !0, fZ.pop()), aZ.source.end = this.eW(GZ[3] || GZ[2] || function(ZZ) {
              for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) {
                let QZ = ZZ[fZ],
                  aZ = QZ[3] || QZ[2];
                if (aZ) return aZ
              }
            }(fZ)), aZ.source.end.offset++;
            "word" !== fZ[0][0];) 1 === fZ.length && this.unknownWord(fZ), aZ.raws.before += fZ.shift()[1];
          for (aZ.source.start = this.eW(fZ[0][2]), aZ.prop = ""; fZ.length;) {
            let ZZ = fZ[0][0];
            if (":" === ZZ || "space" === ZZ || "comment" === ZZ) break;
            aZ.prop += fZ.shift()[1]
          }
          for (aZ.raws.between = ""; fZ.length;) {
            if (sZ = fZ.shift(), ":" === sZ[0]) {
              aZ.raws.between += sZ[1];
              break
            }
            "word" === sZ[0] && /\w/.test(sZ[1]) && this.unknownWord([sZ]), aZ.raws.between += sZ[1]
          }
          "_" !== aZ.prop[0] && "*" !== aZ.prop[0] || (aZ.raws.before += aZ.prop[0], aZ.prop = aZ.prop.slice(1));
          let pZ, yZ = [];
          for (; fZ.length && (pZ = fZ[0][0], "space" === pZ || "comment" === pZ);) yZ.push(fZ.shift());
          this.precheckMissedSemicolon(fZ);
          for (let ZZ = fZ.length - 1; ZZ >= 0; ZZ--) {
            if (sZ = fZ[ZZ], "!important" === sZ[1].toLowerCase()) {
              aZ.important = !0;
              let QZ = this.stringFrom(fZ, ZZ);
              QZ = this.spacesFromEnd(fZ) + QZ, " !important" !== QZ && (aZ.raws.important = QZ);
              break
            }
            if ("important" === sZ[1].toLowerCase()) {
              let QZ = fZ.slice(0),
                sZ = "";
              for (let fZ = ZZ; fZ > 0; fZ--) {
                let ZZ = QZ[fZ][0];
                if (0 === sZ.trim().indexOf("!") && "space" !== ZZ) break;
                sZ = QZ.pop()[1] + sZ
              }
              0 === sZ.trim().indexOf("!") && (aZ.important = !0, aZ.raws.important = sZ, fZ = QZ)
            }
            if ("space" !== sZ[0] && "comment" !== sZ[0]) break
          }
          fZ.some((ZZ => "space" !== ZZ[0] && "comment" !== ZZ[0])) && (aZ.raws.between += yZ.map((ZZ => ZZ[1])).join(""), yZ = []), this.raw(aZ, "value", yZ.concat(fZ), QZ), aZ.value.includes(":") && !QZ && this.checkMissedSemicolon(fZ)
        }
        doubleColon(ZZ) {
          throw this.input.error("Double colon", {
            offset: ZZ[2]
          }, {
            offset: ZZ[2] + ZZ[1].length
          })
        }
        emptyRule(ZZ) {
          let fZ = new GZ;
          this.init(fZ, ZZ[2]), fZ.selector = "", fZ.raws.between = "", this.current = fZ
        }
        end(ZZ) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.eW(ZZ[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ZZ)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.eW(this.tokenizer.position())
        }
        freeSemicolon(ZZ) {
          if (this.spaces += ZZ[1], this.current.nodes) {
            let ZZ = this.current.nodes[this.current.nodes.length - 1];
            ZZ && "rule" === ZZ.type && !ZZ.raws.ownSemicolon && (ZZ.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        eW(ZZ) {
          let fZ = this.input.fromOffset(ZZ);
          return {
            column: fZ.col,
            line: fZ.line,
            offset: ZZ
          }
        }
        init(ZZ, fZ) {
          this.current.push(ZZ), ZZ.source = {
            input: this.input,
            start: this.eW(fZ)
          }, ZZ.raws.before = this.spaces, this.spaces = "", "comment" !== ZZ.type && (this.semicolon = !1)
        }
        other(ZZ) {
          let fZ = !1,
            QZ = null,
            aZ = !1,
            sZ = null,
            GZ = [],
            pZ = ZZ[1].startsWith("--"),
            yZ = [],
            rZ = ZZ;
          for (; rZ;) {
            if (QZ = rZ[0], yZ.push(rZ), "(" === QZ || "[" === QZ) sZ || (sZ = rZ), GZ.push("(" === QZ ? ")" : "]");
            else if (pZ && aZ && "{" === QZ) sZ || (sZ = rZ), GZ.push("}");
            else if (0 === GZ.length) {
              if (";" === QZ) {
                if (aZ) return void this.decl(yZ, pZ);
                break
              }
              if ("{" === QZ) return void this.rule(yZ);
              if ("}" === QZ) {
                this.tokenizer.back(yZ.pop()), fZ = !0;
                break
              }
              ":" === QZ && (aZ = !0)
            } else QZ === GZ[GZ.length - 1] && (GZ.pop(), 0 === GZ.length && (sZ = null));
            rZ = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (fZ = !0), GZ.length > 0 && this.unclosedBracket(sZ), fZ && aZ) {
            if (!pZ)
              for (; yZ.length && (rZ = yZ[yZ.length - 1][0], "space" === rZ || "comment" === rZ);) this.tokenizer.back(yZ.pop());
            this.decl(yZ, pZ)
          } else this.unknownWord(yZ)
        }
        parse() {
          let ZZ;
          for (; !this.tokenizer.endOfFile();) switch (ZZ = this.tokenizer.nextToken(), ZZ[0]) {
            case "space":
              this.spaces += ZZ[1];
              break;
            case ";":
              this.freeSemicolon(ZZ);
              break;
            case "}":
              this.end(ZZ);
              break;
            case "comment":
              this.comment(ZZ);
              break;
            case "at-word":
              this.atrule(ZZ);
              break;
            case "{":
              this.emptyRule(ZZ);
              break;
            default:
              this.other(ZZ)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ZZ, fZ, QZ, aZ) {
          let sZ, GZ, yZ, rZ, NZ = QZ.length,
            gZ = "",
            IZ = !0;
          for (let CZ = 0; CZ < NZ; CZ += 1) sZ = QZ[CZ], GZ = sZ[0], "space" !== GZ || CZ !== NZ - 1 || aZ ? "comment" === GZ ? (rZ = QZ[CZ - 1] ? QZ[CZ - 1][0] : "empty", yZ = QZ[CZ + 1] ? QZ[CZ + 1][0] : "empty", pZ[rZ] || pZ[yZ] || "," === gZ.slice(-1) ? IZ = !1 : gZ += sZ[1]) : gZ += sZ[1] : IZ = !1;
          if (!IZ) {
            let aZ = QZ.reduce(((ZZ, fZ) => ZZ + fZ[1]), "");
            ZZ.raws[fZ] = {
              raw: aZ,
              value: gZ
            }
          }
          ZZ[fZ] = gZ
        }
        rule(ZZ) {
          ZZ.pop();
          let fZ = new GZ;
          this.init(fZ, ZZ[0][2]), fZ.raws.between = this.spacesAndCommentsFromEnd(ZZ), this.raw(fZ, "selector", ZZ), this.current = fZ
        }
        spacesAndCommentsFromEnd(ZZ) {
          let fZ, QZ = "";
          for (; ZZ.length && (fZ = ZZ[ZZ.length - 1][0], "space" === fZ || "comment" === fZ);) QZ = ZZ.pop()[1] + QZ;
          return QZ
        }
        spacesAndCommentsFromStart(ZZ) {
          let fZ, QZ = "";
          for (; ZZ.length && (fZ = ZZ[0][0], "space" === fZ || "comment" === fZ);) QZ += ZZ.shift()[1];
          return QZ
        }
        spacesFromEnd(ZZ) {
          let fZ, QZ = "";
          for (; ZZ.length && (fZ = ZZ[ZZ.length - 1][0], "space" === fZ);) QZ = ZZ.pop()[1] + QZ;
          return QZ
        }
        stringFrom(ZZ, fZ) {
          let QZ = "";
          for (let aZ = fZ; aZ < ZZ.length; aZ++) QZ += ZZ[aZ][1];
          return ZZ.splice(fZ, ZZ.length - fZ), QZ
        }
        unclosedBlock() {
          let ZZ = this.current.source.start;
          throw this.input.error("Unclosed block", ZZ.line, ZZ.column)
        }
        unclosedBracket(ZZ) {
          throw this.input.error("Unclosed bracket", {
            offset: ZZ[2]
          }, {
            offset: ZZ[2] + 1
          })
        }
        unexpectedClose(ZZ) {
          throw this.input.error("Unexpected }", {
            offset: ZZ[2]
          }, {
            offset: ZZ[2] + 1
          })
        }
        unknownWord(ZZ) {
          throw this.input.error("Unknown word", {
            offset: ZZ[0][2]
          }, {
            offset: ZZ[0][2] + ZZ[0][1].length
          })
        }
        unnamedAtrule(ZZ, fZ) {
          throw this.input.error("At-rule without name", {
            offset: fZ[2]
          }, {
            offset: fZ[2] + fZ[1].length
          })
        }
      }
    }

    function Rs() {
      if (Is) return gs;
      Is = 1;
      let ZZ = Hs(),
        fZ = Ts(),
        QZ = ds();

      function aZ(ZZ, aZ) {
        let sZ = new QZ(ZZ, aZ),
          GZ = new fZ(sZ);
        try {
          GZ.parse()
        } catch (pZ) {
          throw pZ
        }
        return GZ.root
      }
      return gs = aZ, aZ.default = aZ, ZZ.registerParse(aZ), gs
    }

    function ms() {
      if (Ks) return Cs;
      Ks = 1;
      let {
        isClean: ZZ,
        my: fZ
      } = As(), QZ = Es(), aZ = Ss(), sZ = Hs(), GZ = Ps(), pZ = (Us(), Vs()), yZ = Rs(), rZ = Ys();
      const NZ = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        gZ = {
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
        IZ = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function CZ(ZZ) {
        return "object" === typeof ZZ && "function" === typeof ZZ.then
      }

      function KZ(ZZ) {
        let fZ = !1,
          QZ = NZ[ZZ.type];
        return "decl" === ZZ.type ? fZ = ZZ.prop.toLowerCase() : "atrule" === ZZ.type && (fZ = ZZ.name.toLowerCase()), fZ && ZZ.append ? [QZ, QZ + "-" + fZ, 0, QZ + "Exit", QZ + "Exit-" + fZ] : fZ ? [QZ, QZ + "-" + fZ, QZ + "Exit", QZ + "Exit-" + fZ] : ZZ.append ? [QZ, 0, QZ + "Exit"] : [QZ, QZ + "Exit"]
      }

      function vZ(ZZ) {
        let fZ;
        return fZ = "document" === ZZ.type ? ["Document", 0, "DocumentExit"] : "root" === ZZ.type ? ["Root", 0, "RootExit"] : KZ(ZZ), {
          eventIndex: 0,
          events: fZ,
          iterator: 0,
          node: ZZ,
          visitorIndex: 0,
          visitors: []
        }
      }

      function uZ(fZ) {
        return fZ[ZZ] = !1, fZ.nodes && fZ.nodes.forEach((ZZ => uZ(ZZ))), fZ
      }
      let qZ = {};
      class zZ {
        constructor(ZZ, QZ, aZ) {
          let GZ;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof QZ || null === QZ || "root" !== QZ.type && "document" !== QZ.type)
            if (QZ instanceof zZ || QZ instanceof pZ) GZ = uZ(QZ.root), QZ.map && ("undefined" === typeof aZ.map && (aZ.map = {}), aZ.map.inline || (aZ.map.inline = !1), aZ.map.prev = QZ.map);
            else {
              let ZZ = yZ;
              aZ.syntax && (ZZ = aZ.syntax.parse), aZ.parser && (ZZ = aZ.parser), ZZ.parse && (ZZ = ZZ.parse);
              try {
                GZ = ZZ(QZ, aZ)
              } catch (rZ) {
                this.processed = !0, this.error = rZ
              }
              GZ && !GZ[fZ] && sZ.rebuild(GZ)
            }
          else GZ = uZ(QZ);
          this.result = new pZ(ZZ, GZ, aZ), this.helpers = {
            ...qZ,
            postcss: qZ,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ZZ => "object" === typeof ZZ && ZZ.prepare ? {
            ...ZZ,
            ...ZZ.prepare(this.result)
          } : ZZ))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ZZ) {
          return this.async().catch(ZZ)
        } finally(ZZ) {
          return this.async().then(ZZ, ZZ)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ZZ, fZ) {
          let QZ = this.result.lastPlugin;
          try {
            fZ && fZ.addToError(ZZ), this.error = ZZ, "CssSyntaxError" !== ZZ.name || ZZ.plugin ? QZ.postcssVersion : (ZZ.plugin = QZ.postcssPlugin, ZZ.setMessage())
          } catch (aZ) {
            console && console.error && console.error(aZ)
          }
          return ZZ
        }
        prepareVisitors() {
          this.listeners = {};
          let ZZ = (ZZ, fZ, QZ) => {
            this.listeners[fZ] || (this.listeners[fZ] = []), this.listeners[fZ].push([ZZ, QZ])
          };
          for (let fZ of this.plugins)
            if ("object" === typeof fZ)
              for (let QZ in fZ) {
                if (!gZ[QZ] && /^[A-Z]/.test(QZ)) throw new Error(`Unknown event ${QZ} in ${fZ.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!IZ[QZ])
                  if ("object" === typeof fZ[QZ])
                    for (let aZ in fZ[QZ]) ZZ(fZ, "*" === aZ ? QZ : QZ + "-" + aZ.toLowerCase(), fZ[QZ][aZ]);
                  else "function" === typeof fZ[QZ] && ZZ(fZ, QZ, fZ[QZ])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ZZ = 0; ZZ < this.plugins.length; ZZ++) {
            let QZ = this.plugins[ZZ],
              aZ = this.runOnRoot(QZ);
            if (CZ(aZ)) try {
              await aZ
            } catch (fZ) {
              throw this.handleError(fZ)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let fZ = this.result.root;
            for (; !fZ[ZZ];) {
              fZ[ZZ] = !0;
              let aZ = [vZ(fZ)];
              for (; aZ.length > 0;) {
                let ZZ = this.visitTick(aZ);
                if (CZ(ZZ)) try {
                  await ZZ
                } catch (QZ) {
                  let ZZ = aZ[aZ.length - 1].node;
                  throw this.handleError(QZ, ZZ)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ZZ, aZ] of this.listeners.OnceExit) {
                this.result.lastPlugin = ZZ;
                try {
                  if ("document" === fZ.type) {
                    let ZZ = fZ.nodes.map((ZZ => aZ(ZZ, this.helpers)));
                    await Promise.all(ZZ)
                  } else await aZ(fZ, this.helpers)
                } catch (QZ) {
                  throw this.handleError(QZ)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ZZ) {
          this.result.lastPlugin = ZZ;
          try {
            if ("object" === typeof ZZ && ZZ.Once) {
              if ("document" === this.result.root.type) {
                let fZ = this.result.root.nodes.map((fZ => ZZ.Once(fZ, this.helpers)));
                return CZ(fZ[0]) ? Promise.all(fZ) : fZ
              }
              return ZZ.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ZZ) return ZZ(this.result.root, this.result)
          } catch (fZ) {
            throw this.handleError(fZ)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ZZ = this.result.opts,
            fZ = aZ;
          ZZ.syntax && (fZ = ZZ.syntax.stringify), ZZ.stringifier && (fZ = ZZ.stringifier), fZ.stringify && (fZ = fZ.stringify);
          let sZ = new QZ(fZ, this.result.root, this.result.opts).generate();
          return this.result.css = sZ[0], this.result.map = sZ[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ZZ of this.plugins) {
            if (CZ(this.runOnRoot(ZZ))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let fZ = this.result.root;
            for (; !fZ[ZZ];) fZ[ZZ] = !0, this.walkSync(fZ);
            if (this.listeners.OnceExit)
              if ("document" === fZ.type)
                for (let ZZ of fZ.nodes) this.visitSync(this.listeners.OnceExit, ZZ);
              else this.visitSync(this.listeners.OnceExit, fZ)
          }
          return this.result
        }
        then(ZZ, fZ) {
          return this.async().then(ZZ, fZ)
        }
        toString() {
          return this.css
        }
        visitSync(ZZ, fZ) {
          for (let [aZ, sZ] of ZZ) {
            let ZZ;
            this.result.lastPlugin = aZ;
            try {
              ZZ = sZ(fZ, this.helpers)
            } catch (QZ) {
              throw this.handleError(QZ, fZ.proxyOf)
            }
            if ("root" !== fZ.type && "document" !== fZ.type && !fZ.parent) return !0;
            if (CZ(ZZ)) throw this.getAsyncError()
          }
        }
        visitTick(fZ) {
          let QZ = fZ[fZ.length - 1],
            {
              node: aZ,
              visitors: sZ
            } = QZ;
          if ("root" !== aZ.type && "document" !== aZ.type && !aZ.parent) return void fZ.pop();
          if (sZ.length > 0 && QZ.visitorIndex < sZ.length) {
            let [ZZ, fZ] = sZ[QZ.visitorIndex];
            QZ.visitorIndex += 1, QZ.visitorIndex === sZ.length && (QZ.visitors = [], QZ.visitorIndex = 0), this.result.lastPlugin = ZZ;
            try {
              return fZ(aZ.toProxy(), this.helpers)
            } catch (pZ) {
              throw this.handleError(pZ, aZ)
            }
          }
          if (0 !== QZ.iterator) {
            let sZ, GZ = QZ.iterator;
            for (; sZ = aZ.nodes[aZ.indexes[GZ]];)
              if (aZ.indexes[GZ] += 1, !sZ[ZZ]) return sZ[ZZ] = !0, void fZ.push(vZ(sZ));
            QZ.iterator = 0, delete aZ.indexes[GZ]
          }
          let GZ = QZ.events;
          for (; QZ.eventIndex < GZ.length;) {
            let fZ = GZ[QZ.eventIndex];
            if (QZ.eventIndex += 1, 0 === fZ) return void(aZ.nodes && aZ.nodes.length && (aZ[ZZ] = !0, QZ.iterator = aZ.getIterator()));
            if (this.listeners[fZ]) return void(QZ.visitors = this.listeners[fZ])
          }
          fZ.pop()
        }
        walkSync(fZ) {
          fZ[ZZ] = !0;
          let QZ = KZ(fZ);
          for (let aZ of QZ)
            if (0 === aZ) fZ.nodes && fZ.each((fZ => {
              fZ[ZZ] || this.walkSync(fZ)
            }));
            else {
              let ZZ = this.listeners[aZ];
              if (ZZ && this.visitSync(ZZ, fZ.toProxy())) return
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
      return zZ.registerPostcss = ZZ => {
        qZ = ZZ
      }, Cs = zZ, zZ.default = zZ, rZ.registerLazyResult(zZ), GZ.registerLazyResult(zZ), Cs
    }

    function ls() {
      if (zs) return qs;
      zs = 1;
      let ZZ = function() {
          if (us) return vs;
          us = 1;
          let ZZ = Es(),
            fZ = Ss(),
            QZ = (Us(), Rs());
          const aZ = Vs();
          class sZ {
            constructor(QZ, sZ, GZ) {
              let pZ;
              sZ = sZ.toString(), this.stringified = !1, this._processor = QZ, this._css = sZ, this._opts = GZ, this._map = void 0;
              let yZ = fZ;
              this.result = new aZ(this._processor, pZ, this._opts), this.result.css = sZ;
              let rZ = this;
              Object.defineProperty(this.result, "root", {
                get: () => rZ.root
              });
              let NZ = new ZZ(yZ, pZ, this._opts, sZ);
              if (NZ.isMap()) {
                let [ZZ, fZ] = NZ.generate();
                ZZ && (this.result.css = ZZ), fZ && (this.result.map = fZ)
              } else NZ.clearAnnotation(), this.result.css = NZ.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ZZ) {
              return this.async().catch(ZZ)
            } finally(ZZ) {
              return this.async().then(ZZ, ZZ)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ZZ, fZ) {
              return this.async().then(ZZ, fZ)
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
              let ZZ, fZ = QZ;
              try {
                ZZ = fZ(this._css, this._opts)
              } catch (aZ) {
                this.error = aZ
              }
              if (this.error) throw this.error;
              return this._root = ZZ, ZZ
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return vs = sZ, sZ.default = sZ, vs
        }(),
        fZ = ms(),
        QZ = Ps(),
        aZ = Ys();
      class sZ {
        constructor() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ZZ)
        }
        normalize(ZZ) {
          let fZ = [];
          for (let QZ of ZZ)
            if (!0 === QZ.postcss ? QZ = QZ() : QZ.postcss && (QZ = QZ.postcss), "object" === typeof QZ && Array.isArray(QZ.plugins)) fZ = fZ.concat(QZ.plugins);
            else if ("object" === typeof QZ && QZ.postcssPlugin) fZ.push(QZ);
          else if ("function" === typeof QZ) fZ.push(QZ);
          else {
            if ("object" !== typeof QZ || !QZ.parse && !QZ.stringify) throw new Error(QZ + " is not a PostCSS plugin")
          }
          return fZ
        }
        process(QZ) {
          let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || aZ.parser || aZ.stringifier || aZ.syntax ? new fZ(this, QZ, aZ) : new ZZ(this, QZ, aZ)
        }
        use(ZZ) {
          return this.plugins = this.plugins.concat(this.normalize([ZZ])), this
        }
      }
      return qs = sZ, sZ.default = sZ, aZ.registerProcessor(sZ), QZ.registerProcessor(sZ), qs
    }
    const xs = Ca(function() {
      if (cs) return ns;
      cs = 1;
      let ZZ = na(),
        fZ = es(),
        QZ = ms(),
        aZ = Hs(),
        sZ = ls(),
        GZ = Ss(),
        pZ = function() {
          if (os) return hs;
          os = 1;
          let ZZ = es(),
            fZ = Xs(),
            QZ = ts(),
            aZ = Ds(),
            sZ = ds(),
            GZ = Ys(),
            pZ = Fs();

          function yZ(rZ, NZ) {
            if (Array.isArray(rZ)) return rZ.map((ZZ => yZ(ZZ)));
            let {
              inputs: gZ,
              ...IZ
            } = rZ;
            if (gZ) {
              NZ = [];
              for (let ZZ of gZ) {
                let QZ = {
                  ...ZZ,
                  __proto__: sZ.prototype
                };
                QZ.map && (QZ.map = {
                  ...QZ.map,
                  __proto__: fZ.prototype
                }), NZ.push(QZ)
              }
            }
            if (IZ.nodes && (IZ.nodes = rZ.nodes.map((ZZ => yZ(ZZ, NZ)))), IZ.source) {
              let {
                inputId: ZZ,
                ...fZ
              } = IZ.source;
              IZ.source = fZ, null != ZZ && (IZ.source.input = NZ[ZZ])
            }
            if ("root" === IZ.type) return new GZ(IZ);
            if ("decl" === IZ.type) return new ZZ(IZ);
            if ("rule" === IZ.type) return new pZ(IZ);
            if ("comment" === IZ.type) return new QZ(IZ);
            if ("atrule" === IZ.type) return new aZ(IZ);
            throw new Error("Unknown node type: " + rZ.type)
          }
          return hs = yZ, yZ.default = yZ, hs
        }(),
        yZ = Ps(),
        rZ = ks(),
        NZ = ts(),
        gZ = Ds(),
        IZ = Vs(),
        CZ = ds(),
        KZ = Rs(),
        vZ = Os(),
        uZ = Fs(),
        qZ = Ys(),
        zZ = Ls();

      function hZ() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return 1 === fZ.length && Array.isArray(fZ[0]) && (fZ = fZ[0]), new sZ(fZ)
      }
      return hZ.plugin = function(ZZ, fZ) {
        let QZ, aZ = !1;

        function GZ() {
          console && console.warn && !aZ && (aZ = !0, console.warn(ZZ + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ZZ + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let QZ = fZ(...arguments);
          return QZ.postcssPlugin = ZZ, QZ.postcssVersion = (new sZ).version, QZ
        }
        return Object.defineProperty(GZ, "postcss", {
          get: () => (QZ || (QZ = GZ()), QZ)
        }), GZ.process = function(ZZ, fZ, QZ) {
          return hZ([GZ(QZ)]).process(ZZ, fZ)
        }, GZ
      }, hZ.stringify = GZ, hZ.parse = KZ, hZ.fromJSON = pZ, hZ.list = vZ, hZ.comment = ZZ => new NZ(ZZ), hZ.atRule = ZZ => new gZ(ZZ), hZ.decl = ZZ => new fZ(ZZ), hZ.rule = ZZ => new uZ(ZZ), hZ.root = ZZ => new qZ(ZZ), hZ.document = ZZ => new yZ(ZZ), hZ.CssSyntaxError = ZZ, hZ.Declaration = fZ, hZ.Container = aZ, hZ.Processor = sZ, hZ.Document = yZ, hZ.Comment = NZ, hZ.Warning = rZ, hZ.AtRule = gZ, hZ.Result = IZ, hZ.Input = CZ, hZ.Rule = uZ, hZ.Root = qZ, hZ.Node = zZ, QZ.registerPostcss(hZ), ns = hZ, hZ.default = hZ, ns
    }());
    xs.stringify, xs.fromJSON, xs.plugin, xs.parse, xs.list, xs.document, xs.comment, xs.atRule, xs.rule, xs.decl, xs.root, xs.CssSyntaxError, xs.Declaration, xs.Container, xs.Processor, xs.Document, xs.Comment, xs.Warning, xs.AtRule, xs.Result, xs.Input, xs.Rule, xs.Root, xs.Node;
    var ws = (ZZ => (ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ))(ws || {});

    function Bs(ZZ) {
      const fZ = [];
      for (const QZ in ZZ) {
        const aZ = ZZ[QZ];
        if ("string" !== typeof aZ) continue;
        const sZ = sG(QZ);
        fZ.push(`${sZ}: ${aZ};`)
      }
      return fZ.join(" ")
    }
    const ZG = /-([a-z])/g,
      fG = /^--[a-zA-Z0-9-]+$/,
      QG = ZZ => fG.test(ZZ) ? ZZ : ZZ.replace(ZG, ((ZZ, fZ) => fZ ? fZ.toUpperCase() : "")),
      aG = /\B([A-Z])/g,
      sG = ZZ => ZZ.replace(aG, "-$1").toLowerCase();
    class GG {
      constructor() {
        ra(this, "parentElement", null), ra(this, "parentNode", null), ra(this, "ownerDocument"), ra(this, "firstChild", null), ra(this, "lastChild", null), ra(this, "previousSibling", null), ra(this, "nextSibling", null), ra(this, "ELEMENT_NODE", 1), ra(this, "TEXT_NODE", 3), ra(this, "nodeType"), ra(this, "nodeName"), ra(this, "RRNodeType")
      }
      get childNodes() {
        const ZZ = [];
        let fZ = this.firstChild;
        for (; fZ;) ZZ.push(fZ), fZ = fZ.nextSibling;
        return ZZ
      }
      contains(ZZ) {
        if (!(ZZ instanceof GG)) return !1;
        if (ZZ.ownerDocument !== this.ownerDocument) return !1;
        if (ZZ === this) return !0;
        for (; ZZ.parentNode;) {
          if (ZZ.parentNode === this) return !0;
          ZZ = ZZ.parentNode
        }
        return !1
      }
      appendChild(ZZ) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(ZZ, fZ) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ZZ) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class pG extends GG {
      constructor() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        super(fZ), ra(this, "nodeType", 9), ra(this, "nodeName", "#document"), ra(this, "compatMode", "CSS1Compat"), ra(this, "RRNodeType", ws.Document), ra(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ZZ => ZZ.RRNodeType === ws.Element && "HTML" === ZZ.tagName)) || null
      }
      get body() {
        var ZZ;
        return (null == (ZZ = this.documentElement) ? void 0 : ZZ.childNodes.find((ZZ => ZZ.RRNodeType === ws.Element && "BODY" === ZZ.tagName))) || null
      }
      get head() {
        var ZZ;
        return (null == (ZZ = this.documentElement) ? void 0 : ZZ.childNodes.find((ZZ => ZZ.RRNodeType === ws.Element && "HEAD" === ZZ.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ZZ) {
        const fZ = ZZ.RRNodeType;
        if ((fZ === ws.Element || fZ === ws.DocumentType) && this.childNodes.some((ZZ => ZZ.RRNodeType === fZ))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${fZ===ws.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const QZ = uG(this, ZZ);
        return QZ.parentElement = null, QZ
      }
      insertBefore(ZZ, fZ) {
        const QZ = ZZ.RRNodeType;
        if ((QZ === ws.Element || QZ === ws.DocumentType) && this.childNodes.some((ZZ => ZZ.RRNodeType === QZ))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${QZ===ws.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const aZ = qG(this, ZZ, fZ);
        return aZ.parentElement = null, aZ
      }
      removeChild(ZZ) {
        return zG(this, ZZ)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ZZ) {
        let fZ;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ZZ ? fZ = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ZZ && (fZ = "-//W3C//DTD HTML 4.0 Transitional//EN"), fZ) {
          const ZZ = this.createDocumentType("html", fZ, "");
          this.open(), this.appendChild(ZZ)
        }
      }
      createDocument(ZZ, fZ, QZ) {
        return new pG
      }
      createDocumentType(ZZ, fZ, QZ) {
        const aZ = new yG(ZZ, fZ, QZ);
        return aZ.ownerDocument = this, aZ
      }
      createElement(ZZ) {
        const fZ = new rG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      createElementNS(ZZ, fZ) {
        return this.createElement(fZ)
      }
      createTextNode(ZZ) {
        const fZ = new IG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      createComment(ZZ) {
        const fZ = new CG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      createCDATASection(ZZ) {
        const fZ = new KG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      toString() {
        return "RRDocument"
      }
    }
    class yG extends GG {
      constructor(ZZ, fZ, QZ) {
        super(), ra(this, "nodeType", 10), ra(this, "RRNodeType", ws.DocumentType), ra(this, "name"), ra(this, "publicId"), ra(this, "systemId"), ra(this, "textContent", null), this.name = ZZ, this.publicId = fZ, this.systemId = QZ, this.nodeName = ZZ
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class rG extends GG {
      constructor(ZZ) {
        super(), ra(this, "nodeType", 1), ra(this, "RRNodeType", ws.Element), ra(this, "tagName"), ra(this, "attributes", {}), ra(this, "shadowRoot", null), ra(this, "scrollLeft"), ra(this, "scrollTop"), this.tagName = ZZ.toUpperCase(), this.nodeName = ZZ.toUpperCase()
      }
      get textContent() {
        let ZZ = "";
        return this.childNodes.forEach((fZ => ZZ += fZ.textContent)), ZZ
      }
      set textContent(ZZ) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ZZ))
      }
      get classList() {
        return new vG(this.attributes.class, (ZZ => {
          this.attributes.class = ZZ
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ZZ = this.attributes.style ? function(ZZ) {
            const fZ = {},
              QZ = /:(.+)/;
            return ZZ.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ZZ) {
              if (ZZ) {
                const aZ = ZZ.split(QZ);
                aZ.length > 1 && (fZ[QG(aZ[0].trim())] = aZ[1].trim())
              }
            })), fZ
          }(this.attributes.style) : {},
          fZ = /\B([A-Z])/g;
        return ZZ.setProperty = (QZ, aZ, sZ) => {
          if (fZ.test(QZ)) return;
          const GZ = QG(QZ);
          aZ ? ZZ[GZ] = aZ : delete ZZ[GZ], "important" === sZ && (ZZ[GZ] += " !important"), this.attributes.style = Bs(ZZ)
        }, ZZ.removeProperty = QZ => {
          if (fZ.test(QZ)) return "";
          const aZ = QG(QZ),
            sZ = ZZ[aZ] || "";
          return delete ZZ[aZ], this.attributes.style = Bs(ZZ), sZ
        }, ZZ
      }
      getAttribute(ZZ) {
        return void 0 === this.attributes[ZZ] ? null : this.attributes[ZZ]
      }
      setAttribute(ZZ, fZ) {
        this.attributes[ZZ] = fZ
      }
      setAttributeNS(ZZ, fZ, QZ) {
        this.setAttribute(fZ, QZ)
      }
      removeAttribute(ZZ) {
        delete this.attributes[ZZ]
      }
      appendChild(ZZ) {
        return uG(this, ZZ)
      }
      insertBefore(ZZ, fZ) {
        return qG(this, ZZ, fZ)
      }
      removeChild(ZZ) {
        return zG(this, ZZ)
      }
      attachShadow(ZZ) {
        const fZ = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = fZ, fZ
      }
      dispatchEvent(ZZ) {
        return !0
      }
      toString() {
        let ZZ = "";
        for (const fZ in this.attributes) ZZ += `${fZ}="${this.attributes[fZ]}" `;
        return `${this.tagName} ${ZZ}`
      }
    }
    class NG extends rG {
      constructor() {
        super(...arguments), ra(this, "currentTime"), ra(this, "volume"), ra(this, "paused"), ra(this, "muted"), ra(this, "playbackRate"), ra(this, "loop")
      }
      attachShadow(ZZ) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class gG extends rG {
      constructor() {
        super(...arguments), ra(this, "tagName", "DIALOG"), ra(this, "nodeName", "DIALOG")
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
    class IG extends GG {
      constructor(ZZ) {
        super(), ra(this, "nodeType", 3), ra(this, "nodeName", "#text"), ra(this, "RRNodeType", ws.Text), ra(this, "data"), this.data = ZZ
      }
      get textContent() {
        return this.data
      }
      set textContent(ZZ) {
        this.data = ZZ
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class CG extends GG {
      constructor(ZZ) {
        super(), ra(this, "nodeType", 8), ra(this, "nodeName", "#comment"), ra(this, "RRNodeType", ws.Comment), ra(this, "data"), this.data = ZZ
      }
      get textContent() {
        return this.data
      }
      set textContent(ZZ) {
        this.data = ZZ
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class KG extends GG {
      constructor(ZZ) {
        super(), ra(this, "nodeName", "#cdata-section"), ra(this, "nodeType", 4), ra(this, "RRNodeType", ws.CDATA), ra(this, "data"), this.data = ZZ
      }
      get textContent() {
        return this.data
      }
      set textContent(ZZ) {
        this.data = ZZ
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class vG {
      constructor(ZZ, fZ) {
        var QZ = this;
        if (ra(this, "onChange"), ra(this, "classes", []), ra(this, "add", (function() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
            for (const sZ of fZ) {
              const ZZ = String(sZ);
              QZ.classes.indexOf(ZZ) >= 0 || QZ.classes.push(ZZ)
            }
            QZ.onChange && QZ.onChange(QZ.classes.join(" "))
          })), ra(this, "remove", (function() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
            QZ.classes = QZ.classes.filter((ZZ => -1 === fZ.indexOf(ZZ))), QZ.onChange && QZ.onChange(QZ.classes.join(" "))
          })), ZZ) {
          const fZ = ZZ.trim().split(/\s+/);
          this.classes.push(...fZ)
        }
        this.onChange = fZ
      }
    }

    function uG(ZZ, fZ) {
      return fZ.parentNode && fZ.parentNode.removeChild(fZ), ZZ.lastChild ? (ZZ.lastChild.nextSibling = fZ, fZ.previousSibling = ZZ.lastChild) : (ZZ.firstChild = fZ, fZ.previousSibling = null), ZZ.lastChild = fZ, fZ.nextSibling = null, fZ.parentNode = ZZ, fZ.parentElement = ZZ, fZ.ownerDocument = ZZ.ownerDocument, fZ
    }

    function qG(ZZ, fZ, QZ) {
      if (!QZ) return uG(ZZ, fZ);
      if (QZ.parentNode !== ZZ) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return fZ === QZ || (fZ.parentNode && fZ.parentNode.removeChild(fZ), fZ.previousSibling = QZ.previousSibling, QZ.previousSibling = fZ, fZ.nextSibling = QZ, fZ.previousSibling ? fZ.previousSibling.nextSibling = fZ : ZZ.firstChild = fZ, fZ.parentElement = ZZ, fZ.parentNode = ZZ, fZ.ownerDocument = ZZ.ownerDocument), fZ
    }

    function zG(ZZ, fZ) {
      if (fZ.parentNode !== ZZ) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return fZ.previousSibling ? fZ.previousSibling.nextSibling = fZ.nextSibling : ZZ.firstChild = fZ.nextSibling, fZ.nextSibling ? fZ.nextSibling.previousSibling = fZ.previousSibling : ZZ.lastChild = fZ.previousSibling, fZ.previousSibling = null, fZ.nextSibling = null, fZ.parentElement = null, fZ.parentNode = null, fZ
    }
    var hG = (ZZ => (ZZ[ZZ.PLACEHOLDER = 0] = "PLACEHOLDER", ZZ[ZZ.ELEMENT_NODE = 1] = "ELEMENT_NODE", ZZ[ZZ.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ZZ[ZZ.TEXT_NODE = 3] = "TEXT_NODE", ZZ[ZZ.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ZZ[ZZ.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ZZ[ZZ.ENTITY_NODE = 6] = "ENTITY_NODE", ZZ[ZZ.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ZZ[ZZ.COMMENT_NODE = 8] = "COMMENT_NODE", ZZ[ZZ.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ZZ[ZZ.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ZZ[ZZ.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ZZ))(hG || {});
    const oG = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      nG = {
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
    let JG = null;

    function cG(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ.mirror || fZ.ownerDocument.mirror;
      ZZ = function(ZZ, fZ, QZ, aZ) {
          var sZ;
          QZ.afterAppend && !JG && (JG = new WeakSet, setTimeout((() => {
            JG = null
          }), 0));
          if (!WG(ZZ, fZ)) {
            const GZ = AG(fZ, QZ.mirror, aZ);
            null == (sZ = ZZ.parentNode) || sZ.replaceChild(GZ, ZZ), ZZ = GZ
          }
          switch (fZ.RRNodeType) {
            case ws.Document:
              if (!SG(ZZ, fZ, QZ.mirror, aZ)) {
                const sZ = aZ.getMeta(fZ);
                sZ && (QZ.mirror.removeNodeFromMap(ZZ), ZZ.close(), ZZ.open(), QZ.mirror.add(ZZ, sZ), null == JG || JG.add(ZZ))
              }
              break;
            case ws.Element: {
              const sZ = ZZ,
                GZ = fZ;
              switch (GZ.tagName) {
                case "IFRAME": {
                  const sZ = ZZ.contentDocument;
                  if (!sZ) break;
                  cG(sZ, fZ.contentDocument, QZ, aZ);
                  break
                }
              }
              GZ.shadowRoot && (sZ.shadowRoot || sZ.attachShadow({
                  mode: "open"
                }), bG(sZ.shadowRoot, GZ.shadowRoot, QZ, aZ)),
                function(ZZ, fZ, QZ) {
                  const aZ = ZZ.attributes,
                    sZ = fZ.attributes;
                  for (const pZ in sZ) {
                    const aZ = sZ[pZ],
                      yZ = QZ.getMeta(fZ);
                    if ((null == yZ ? void 0 : yZ.isSVG) && oG[pZ]) ZZ.setAttributeNS(oG[pZ], pZ, aZ);
                    else if ("CANVAS" === fZ.tagName && "rr_dataURL" === pZ) {
                      const fZ = document.createElement("img");
                      fZ.src = aZ, fZ.onload = () => {
                        const QZ = ZZ.getContext("2d");
                        QZ && QZ.drawImage(fZ, 0, 0, fZ.width, fZ.height)
                      }
                    } else {
                      if ("IFRAME" === fZ.tagName && "srcdoc" === pZ) continue;
                      try {
                        ZZ.setAttribute(pZ, aZ)
                      } catch (GZ) {
                        console.warn(GZ)
                      }
                    }
                  }
                  for (const {
                      name: pZ
                    }
                    of Array.from(aZ)) pZ in sZ || ZZ.removeAttribute(pZ);
                  fZ.scrollLeft && (ZZ.scrollLeft = fZ.scrollLeft), fZ.scrollTop && (ZZ.scrollTop = fZ.scrollTop)
                }(sZ, GZ, aZ);
              break
            }
          }
          return ZZ
        }(ZZ, fZ, QZ, aZ), bG(ZZ, fZ, QZ, aZ),
        function(ZZ, fZ, QZ) {
          var aZ;
          switch (fZ.RRNodeType) {
            case ws.Document: {
              const ZZ = fZ.scrollData;
              ZZ && QZ.applyScroll(ZZ, !0);
              break
            }
            case ws.Element: {
              const aZ = ZZ,
                GZ = fZ;
              switch (GZ.scrollData && QZ.applyScroll(GZ.scrollData, !0), GZ.inputData && QZ.applyInput(GZ.inputData), GZ.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const fZ = ZZ,
                    QZ = GZ;
                  void 0 !== QZ.paused && (QZ.paused ? fZ.pause() : fZ.play()), void 0 !== QZ.muted && (fZ.muted = QZ.muted), void 0 !== QZ.volume && (fZ.volume = QZ.volume), void 0 !== QZ.currentTime && (fZ.currentTime = QZ.currentTime), void 0 !== QZ.playbackRate && (fZ.playbackRate = QZ.playbackRate), void 0 !== QZ.loop && (fZ.loop = QZ.loop);
                  break
                }
                case "CANVAS": {
                  const sZ = fZ;
                  if (null !== sZ.rr_dataURL) {
                    const ZZ = document.createElement("img");
                    ZZ.onload = () => {
                      const fZ = aZ.getContext("2d");
                      fZ && fZ.drawImage(ZZ, 0, 0, ZZ.width, ZZ.height)
                    }, ZZ.src = sZ.rr_dataURL
                  }
                  sZ.canvasMutations.forEach((fZ => QZ.applyCanvas(fZ.event, fZ.mutation, ZZ)));
                  break
                }
                case "STYLE": {
                  const ZZ = aZ.sheet;
                  ZZ && fZ.rules.forEach((fZ => QZ.applyStyleSheetMutation(fZ, ZZ)));
                  break
                }
                case "DIALOG": {
                  const ZZ = aZ,
                    fZ = GZ,
                    QZ = ZZ.open,
                    pZ = ZZ.matches("dialog:modal"),
                    yZ = fZ.open,
                    rZ = fZ.isModal,
                    NZ = pZ !== rZ,
                    gZ = QZ !== yZ;
                  if ((NZ || QZ && gZ) && ZZ.close(), yZ && (gZ || NZ)) try {
                    rZ ? ZZ.showModal() : ZZ.show()
                  } catch (sZ) {
                    console.warn(sZ)
                  }
                  break
                }
              }
              break
            }
            case ws.Text:
            case ws.Comment:
            case ws.CDATA:
              ZZ.textContent !== fZ.data && (ZZ.textContent = fZ.data)
          }(null == JG ? void 0 : JG.has(ZZ)) && (JG.delete(ZZ), null == (aZ = QZ.afterAppend) || aZ.call(QZ, ZZ, QZ.mirror.getId(ZZ)))
        }(ZZ, fZ, QZ)
    }

    function bG(ZZ, fZ, QZ, aZ) {
      const sZ = Array.from(ZZ.childNodes),
        GZ = fZ.childNodes;
      if (0 === sZ.length && 0 === GZ.length) return;
      let pZ, yZ, rZ = 0,
        NZ = sZ.length - 1,
        gZ = 0,
        IZ = GZ.length - 1,
        CZ = sZ[rZ],
        KZ = sZ[NZ],
        vZ = GZ[gZ],
        uZ = GZ[IZ];
      for (; rZ <= NZ && gZ <= IZ;)
        if (void 0 === CZ) CZ = sZ[++rZ];
        else if (void 0 === KZ) KZ = sZ[--NZ];
      else if (SG(CZ, vZ, QZ.mirror, aZ)) CZ = sZ[++rZ], vZ = GZ[++gZ];
      else if (SG(KZ, uZ, QZ.mirror, aZ)) KZ = sZ[--NZ], uZ = GZ[--IZ];
      else if (SG(CZ, uZ, QZ.mirror, aZ)) {
        try {
          ZZ.insertBefore(CZ, KZ.nextSibling)
        } catch (hZ) {
          console.warn(hZ)
        }
        CZ = sZ[++rZ], uZ = GZ[--IZ]
      } else if (SG(KZ, vZ, QZ.mirror, aZ)) {
        try {
          ZZ.insertBefore(KZ, CZ)
        } catch (hZ) {
          console.warn(hZ)
        }
        KZ = sZ[--NZ], vZ = GZ[++gZ]
      } else {
        if (!pZ) {
          pZ = {};
          for (let ZZ = rZ; ZZ <= NZ; ZZ++) {
            const fZ = sZ[ZZ];
            fZ && QZ.mirror.hasNode(fZ) && (pZ[QZ.mirror.getId(fZ)] = ZZ)
          }
        }
        yZ = pZ[aZ.getId(vZ)];
        const fZ = sZ[yZ];
        if (void 0 !== yZ && fZ && SG(fZ, vZ, QZ.mirror, aZ)) {
          try {
            ZZ.insertBefore(fZ, CZ)
          } catch (hZ) {
            console.warn(hZ)
          }
          sZ[yZ] = void 0
        } else {
          const fZ = AG(vZ, QZ.mirror, aZ);
          "#document" === ZZ.nodeName && CZ && (fZ.nodeType === fZ.DOCUMENT_TYPE_NODE && CZ.nodeType === CZ.DOCUMENT_TYPE_NODE || fZ.nodeType === fZ.ELEMENT_NODE && CZ.nodeType === CZ.ELEMENT_NODE) && (ZZ.removeChild(CZ), QZ.mirror.removeNodeFromMap(CZ), CZ = sZ[++rZ]);
          try {
            ZZ.insertBefore(fZ, CZ || null)
          } catch (hZ) {
            console.warn(hZ)
          }
        }
        vZ = GZ[++gZ]
      }
      if (rZ > NZ) {
        const fZ = GZ[IZ + 1];
        let sZ = null;
        for (fZ && (sZ = QZ.mirror.getNode(aZ.getId(fZ))); gZ <= IZ; ++gZ) {
          const fZ = AG(GZ[gZ], QZ.mirror, aZ);
          try {
            ZZ.insertBefore(fZ, sZ)
          } catch (hZ) {
            console.warn(hZ)
          }
        }
      } else if (gZ > IZ)
        for (; rZ <= NZ; rZ++) {
          const fZ = sZ[rZ];
          if (fZ && fZ.parentNode === ZZ) try {
            ZZ.removeChild(fZ), QZ.mirror.removeNodeFromMap(fZ)
          } catch (hZ) {
            console.warn(hZ)
          }
        }
      let qZ = ZZ.firstChild,
        zZ = fZ.firstChild;
      for (; null !== qZ && null !== zZ;) cG(qZ, zZ, QZ, aZ), qZ = qZ.nextSibling, zZ = zZ.nextSibling
    }

    function AG(ZZ, fZ, QZ) {
      const aZ = QZ.getId(ZZ),
        sZ = QZ.getMeta(ZZ);
      let GZ = null;
      if (aZ > -1 && (GZ = fZ.getNode(aZ)), null !== GZ && WG(GZ, ZZ)) return GZ;
      switch (ZZ.RRNodeType) {
        case ws.Document:
          GZ = new Document;
          break;
        case ws.DocumentType:
          GZ = document.implementation.createDocumentType(ZZ.name, ZZ.publicId, ZZ.systemId);
          break;
        case ws.Element: {
          let fZ = ZZ.tagName.toLowerCase();
          fZ = nG[fZ] || fZ, GZ = sZ && "isSVG" in sZ && (null == sZ ? void 0 : sZ.isSVG) ? document.createElementNS(oG.svg, fZ) : document.createElement(ZZ.tagName);
          break
        }
        case ws.Text:
          GZ = document.createTextNode(ZZ.data);
          break;
        case ws.Comment:
          GZ = document.createComment(ZZ.data);
          break;
        case ws.CDATA:
          GZ = document.createCDATASection(ZZ.data)
      }
      sZ && fZ.add(GZ, {
        ...sZ
      });
      try {
        null == JG || JG.add(GZ)
      } catch (pZ) {}
      return GZ
    }

    function WG(ZZ, fZ) {
      return ZZ.nodeType === fZ.nodeType && (ZZ.nodeType !== ZZ.ELEMENT_NODE || ZZ.tagName.toUpperCase() === fZ.tagName)
    }

    function SG(ZZ, fZ, QZ, aZ) {
      const sZ = QZ.getId(ZZ),
        GZ = aZ.getId(fZ);
      return -1 !== sZ && sZ === GZ && WG(ZZ, fZ)
    }
    class LG extends pG {
      constructor(ZZ) {
        super(), ra(this, "UNSERIALIZED_STARTING_ID", -2), ra(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), ra(this, "mirror", new DG), ra(this, "scrollData", null), ZZ && (this.mirror = ZZ)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ZZ, fZ, QZ) {
        return new LG
      }
      createDocumentType(ZZ, fZ, QZ) {
        const aZ = new eG(ZZ, fZ, QZ);
        return aZ.ownerDocument = this, aZ
      }
      createElement(ZZ) {
        const fZ = ZZ.toUpperCase();
        let QZ;
        switch (fZ) {
          case "AUDIO":
          case "VIDEO":
            QZ = new XG(fZ);
            break;
          case "IFRAME":
            QZ = new iG(fZ, this.mirror);
            break;
          case "CANVAS":
            QZ = new EG(fZ);
            break;
          case "STYLE":
            QZ = new tG(fZ);
            break;
          case "DIALOG":
            QZ = new dG(fZ);
            break;
          default:
            QZ = new MG(fZ)
        }
        return QZ.ownerDocument = this, QZ
      }
      createComment(ZZ) {
        const fZ = new PG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      createCDATASection(ZZ) {
        const fZ = new UG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      createTextNode(ZZ) {
        const fZ = new HG(ZZ);
        return fZ.ownerDocument = this, fZ
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const eG = yG;
    class MG extends rG {
      constructor() {
        super(...arguments), ra(this, "inputData", null), ra(this, "scrollData", null)
      }
    }
    class XG extends NG {}
    class dG extends gG {}
    class EG extends MG {
      constructor() {
        super(...arguments), ra(this, "rr_dataURL", null), ra(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class tG extends MG {
      constructor() {
        super(...arguments), ra(this, "rules", [])
      }
    }
    class iG extends MG {
      constructor(ZZ, fZ) {
        super(ZZ), ra(this, "contentDocument", new LG), this.contentDocument.mirror = fZ
      }
    }
    const HG = IG,
      PG = CG,
      UG = KG;

    function kG(ZZ, fZ, QZ, aZ) {
      let sZ;
      switch (ZZ.nodeType) {
        case hG.DOCUMENT_NODE:
          aZ && "IFRAME" === aZ.nodeName ? sZ = aZ.contentDocument : (sZ = fZ, sZ.compatMode = ZZ.compatMode);
          break;
        case hG.DOCUMENT_TYPE_NODE: {
          const QZ = ZZ;
          sZ = fZ.createDocumentType(QZ.name, QZ.publicId, QZ.systemId);
          break
        }
        case hG.ELEMENT_NODE: {
          const QZ = ZZ,
            aZ = (GZ = QZ) instanceof HTMLFormElement ? "FORM" : GZ.tagName.toUpperCase();
          sZ = fZ.createElement(aZ);
          const pZ = sZ;
          for (const {
              name: ZZ,
              value: fZ
            }
            of Array.from(QZ.attributes)) pZ.attributes[ZZ] = fZ;
          QZ.scrollLeft && (pZ.scrollLeft = QZ.scrollLeft), QZ.scrollTop && (pZ.scrollTop = QZ.scrollTop);
          break
        }
        case hG.TEXT_NODE:
          sZ = fZ.createTextNode(ZZ.textContent || "");
          break;
        case hG.CDATA_SECTION_NODE:
          sZ = fZ.createCDATASection(ZZ.data);
          break;
        case hG.COMMENT_NODE:
          sZ = fZ.createComment(ZZ.textContent || "");
          break;
        case hG.DOCUMENT_FRAGMENT_NODE:
          sZ = aZ.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var GZ;
      let pZ = QZ.getMeta(ZZ);
      return fZ instanceof LG && (pZ || (pZ = YG(sZ, fZ.unserializedId), QZ.add(ZZ, pZ)), fZ.mirror.add(sZ, {
        ...pZ
      })), sZ
    }

    function VG(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ia,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new LG;
      return function ZZ(aZ, sZ) {
        const GZ = kG(aZ, QZ, fZ, sZ);
        if (null !== GZ)
          if ("IFRAME" !== (null == sZ ? void 0 : sZ.nodeName) && aZ.nodeType !== hG.DOCUMENT_FRAGMENT_NODE && (null == sZ || sZ.appendChild(GZ), GZ.parentNode = sZ, GZ.parentElement = sZ), "IFRAME" === aZ.nodeName) {
            const fZ = aZ.contentDocument;
            fZ && ZZ(fZ, GZ)
          } else aZ.nodeType !== hG.DOCUMENT_NODE && aZ.nodeType !== hG.ELEMENT_NODE && aZ.nodeType !== hG.DOCUMENT_FRAGMENT_NODE || (aZ.nodeType === hG.ELEMENT_NODE && aZ.shadowRoot && ZZ(aZ.shadowRoot, GZ), aZ.childNodes.forEach((fZ => ZZ(fZ, GZ))))
      }(ZZ, null), QZ
    }
    class DG {
      constructor() {
        ra(this, "idNodeMap", new Map), ra(this, "nodeMetaMap", new WeakMap)
      }
      getId(ZZ) {
        var fZ;
        if (!ZZ) return -1;
        return (null == (fZ = this.getMeta(ZZ)) ? void 0 : fZ.id) ?? -1
      }
      getNode(ZZ) {
        return this.idNodeMap.get(ZZ) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ZZ) {
        return this.nodeMetaMap.get(ZZ) || null
      }
      removeNodeFromMap(ZZ) {
        const fZ = this.getId(ZZ);
        this.idNodeMap.delete(fZ), ZZ.childNodes && ZZ.childNodes.forEach((ZZ => this.removeNodeFromMap(ZZ)))
      }
      has(ZZ) {
        return this.idNodeMap.has(ZZ)
      }
      hasNode(ZZ) {
        return this.nodeMetaMap.has(ZZ)
      }
      add(ZZ, fZ) {
        const QZ = fZ.id;
        this.idNodeMap.set(QZ, ZZ), this.nodeMetaMap.set(ZZ, fZ)
      }
      replace(ZZ, fZ) {
        const QZ = this.getNode(ZZ);
        if (QZ) {
          const ZZ = this.nodeMetaMap.get(QZ);
          ZZ && this.nodeMetaMap.set(fZ, ZZ)
        }
        this.idNodeMap.set(ZZ, fZ)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function YG(ZZ, fZ) {
      switch (ZZ.RRNodeType) {
        case ws.Document:
          return {
            id: fZ, type: ZZ.RRNodeType, childNodes: []
          };
        case ws.DocumentType: {
          const QZ = ZZ;
          return {
            id: fZ,
            type: ZZ.RRNodeType,
            name: QZ.name,
            publicId: QZ.publicId,
            systemId: QZ.systemId
          }
        }
        case ws.Element:
          return {
            id: fZ, type: ZZ.RRNodeType, tagName: ZZ.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case ws.Text:
        case ws.Comment:
          return {
            id: fZ, type: ZZ.RRNodeType, textContent: ZZ.textContent || ""
          };
        case ws.CDATA:
          return {
            id: fZ, type: ZZ.RRNodeType, textContent: ""
          }
      }
    }
    const OG = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      FG = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      TG = {},
      RG = {};

    function mG(ZZ) {
      if (TG[ZZ]) return TG[ZZ];
      const fZ = globalThis[ZZ],
        QZ = fZ.prototype,
        aZ = ZZ in OG ? OG[ZZ] : void 0,
        sZ = Boolean(aZ && aZ.every((ZZ => {
          var fZ, aZ;
          return Boolean(null == (aZ = null == (fZ = Object.getOwnPropertyDescriptor(QZ, ZZ)) ? void 0 : fZ.get) ? void 0 : aZ.toString().includes("[native code]"))
        }))),
        GZ = ZZ in FG ? FG[ZZ] : void 0,
        pZ = Boolean(GZ && GZ.every((ZZ => {
          var fZ;
          return "function" === typeof QZ[ZZ] && (null == (fZ = QZ[ZZ]) ? void 0 : fZ.toString().includes("[native code]"))
        })));
      if (sZ && pZ && !globalThis.Zone) return TG[ZZ] = fZ.prototype, fZ.prototype;
      try {
        const aZ = document.createElement("iframe");
        aZ.style.display = "none", document.body.appendChild(aZ);
        const sZ = aZ.contentWindow;
        if (!sZ) return fZ.prototype;
        const GZ = sZ[ZZ].prototype;
        if (!GZ) return aZ.remove(), QZ;
        const pZ = navigator.userAgent;
        return pZ.includes("Safari") && !pZ.includes("Chrome") ? (aZ.classList.add("rr-block"), aZ.setAttribute("__rrwebUntaintedMutationObserver", ""), RG[ZZ] = () => aZ.remove()) : aZ.remove(), TG[ZZ] = GZ
      } catch {
        return QZ
      }
    }
    const lG = {};

    function xG(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = null == (aZ = lG[ZZ]) ? void 0 : aZ[QZ];
      if (GZ) return GZ.call(fZ);
      const pZ = mG(ZZ),
        yZ = null == (sZ = Object.getOwnPropertyDescriptor(pZ, QZ)) ? void 0 : sZ.get;
      return yZ ? ((lG[ZZ] || (lG[ZZ] = {}))[QZ] = yZ, yZ.call(fZ)) : fZ[QZ]
    }
    const wG = {};

    function jG(ZZ, fZ, QZ) {
      const aZ = `${ZZ}.${String(QZ)}`;
      if (wG[aZ]) return wG[aZ].bind(fZ);
      const sZ = mG(ZZ)[QZ];
      return "function" !== typeof sZ ? fZ[QZ] : (wG[aZ] = sZ, sZ.bind(fZ))
    }

    function BG() {
      return [mG("MutationObserver").constructor, RG.MutationObserver ?? (() => {})]
    }
    let Zp = Date.now;

    function fp(ZZ, fZ, QZ) {
      try {
        if (!(fZ in ZZ)) return () => {};
        const aZ = ZZ[fZ],
          sZ = QZ(aZ);
        return "function" === typeof sZ && (sZ.prototype = sZ.prototype || {}, Object.defineProperties(sZ, {
          __rrweb_original__: {
            enumerable: !1,
            value: aZ
          }
        })), ZZ[fZ] = sZ, () => {
          ZZ[fZ] = aZ
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Zp = () => (new Date).getTime());
    const Qp = {
      ownerDocument: function(ZZ) {
        return xG("Node", ZZ, "ownerDocument")
      },
      childNodes: function(ZZ) {
        return xG("Node", ZZ, "childNodes")
      },
      parentNode: function(ZZ) {
        return xG("Node", ZZ, "parentNode")
      },
      parentElement: function(ZZ) {
        return xG("Node", ZZ, "parentElement")
      },
      textContent: function(ZZ) {
        return xG("Node", ZZ, "textContent")
      },
      firstChild: function(ZZ) {
        return xG("Node", ZZ, "firstChild")
      },
      lastChild: function(ZZ) {
        return xG("Node", ZZ, "lastChild")
      },
      nextSibling: function(ZZ) {
        return xG("Node", ZZ, "nextSibling")
      },
      previousSibling: function(ZZ) {
        return xG("Node", ZZ, "previousSibling")
      },
      contains: function(ZZ, fZ) {
        return jG("Node", ZZ, "contains")(fZ)
      },
      getRootNode: function(ZZ) {
        return jG("Node", ZZ, "getRootNode")()
      },
      host: function(ZZ) {
        return ZZ && "host" in ZZ ? xG("ShadowRoot", ZZ, "host") : null
      },
      styleSheets: function(ZZ) {
        return ZZ.styleSheets
      },
      shadowRoot: function(ZZ) {
        return ZZ && "shadowRoot" in ZZ ? xG("Element", ZZ, "shadowRoot") : null
      },
      querySelector: function(ZZ, fZ) {
        return xG("Element", ZZ, "querySelector")(fZ)
      },
      querySelectorAll: function(ZZ, fZ) {
        return xG("Element", ZZ, "querySelectorAll")(fZ)
      },
      nowTimestamp: Zp,
      mutationObserverCtor: BG,
      patch: fp
    };

    function ap(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const aZ = {
        capture: !0,
        passive: !0
      };
      return QZ.addEventListener(ZZ, fZ, aZ), () => QZ.removeEventListener(ZZ, fZ, aZ)
    }
    const sp = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Gp = {
      map: {},
      getId: () => (console.error(sp), -1),
      getNode: () => (console.error(sp), null),
      removeNodeFromMap() {
        console.error(sp)
      },
      has: () => (console.error(sp), !1),
      reset() {
        console.error(sp)
      }
    };

    function pp(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        aZ = null,
        sZ = 0;
      return function() {
        for (var GZ = arguments.length, pZ = new Array(GZ), yZ = 0; yZ < GZ; yZ++) pZ[yZ] = arguments[yZ];
        const rZ = Date.now();
        sZ || !1 !== QZ.leading || (sZ = rZ);
        const NZ = fZ - (rZ - sZ),
          gZ = this;
        NZ <= 0 || NZ > fZ ? (aZ && (clearTimeout(aZ), aZ = null), sZ = rZ, ZZ.apply(gZ, pZ)) : aZ || !1 === QZ.trailing || (aZ = setTimeout((() => {
          sZ = !1 === QZ.leading ? 0 : Date.now(), aZ = null, ZZ.apply(gZ, pZ)
        }), NZ))
      }
    }

    function yp(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const GZ = sZ.Object.getOwnPropertyDescriptor(ZZ, fZ);
      return sZ.Object.defineProperty(ZZ, fZ, aZ ? QZ : {
        set(ZZ) {
          setTimeout((() => {
            QZ.set.call(this, ZZ)
          }), 0), GZ && GZ.set && GZ.set.call(this, ZZ)
        }
      }), () => yp(ZZ, fZ, GZ || {}, !0)
    }

    function rp(ZZ) {
      var fZ, QZ, aZ, sZ;
      const GZ = ZZ.document;
      return {
        left: GZ.scrollingElement ? GZ.scrollingElement.scrollLeft : void 0 !== ZZ.pageXOffset ? ZZ.pageXOffset : GZ.documentElement.scrollLeft || (null == GZ ? void 0 : GZ.body) && (null == (fZ = Qp.parentElement(GZ.body)) ? void 0 : fZ.scrollLeft) || (null == (QZ = null == GZ ? void 0 : GZ.body) ? void 0 : QZ.scrollLeft) || 0,
        top: GZ.scrollingElement ? GZ.scrollingElement.scrollTop : void 0 !== ZZ.pageYOffset ? ZZ.pageYOffset : (null == GZ ? void 0 : GZ.documentElement.scrollTop) || (null == GZ ? void 0 : GZ.body) && (null == (aZ = Qp.parentElement(GZ.body)) ? void 0 : aZ.scrollTop) || (null == (sZ = null == GZ ? void 0 : GZ.body) ? void 0 : sZ.scrollTop) || 0
      }
    }

    function Np() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function gp() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Ip(ZZ) {
      if (!ZZ) return null;
      return ZZ.nodeType === ZZ.ELEMENT_NODE ? ZZ : Qp.parentElement(ZZ)
    }

    function Cp(ZZ, fZ, QZ, aZ) {
      if (!ZZ) return !1;
      const sZ = Ip(ZZ);
      if (!sZ) return !1;
      try {
        if ("string" === typeof fZ) {
          if (sZ.classList.contains(fZ)) return !0;
          if (aZ && null !== sZ.closest("." + fZ)) return !0
        } else if (af(sZ, fZ, aZ)) return !0
      } catch (GZ) {}
      if (QZ) {
        if (sZ.matches(QZ)) return !0;
        if (aZ && null !== sZ.closest(QZ)) return !0
      }
      return !1
    }

    function Kp(ZZ, fZ) {
      return -1 !== fZ.getId(ZZ)
    }

    function vp(ZZ, fZ, QZ) {
      return !("TITLE" !== ZZ.tagName || !QZ.headTitleMutations) || -2 === fZ.getId(ZZ)
    }

    function qp(ZZ, fZ) {
      if (JZ(ZZ)) return !1;
      const QZ = fZ.getId(ZZ);
      if (!fZ.has(QZ)) return !0;
      const aZ = Qp.parentNode(ZZ);
      return (!aZ || aZ.nodeType !== ZZ.DOCUMENT_NODE) && (!aZ || qp(aZ, fZ))
    }

    function zp(ZZ) {
      return Boolean(ZZ.changedTouches)
    }

    function hp() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ZZ && !ZZ.NodeList.prototype.forEach && (ZZ.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ZZ && !ZZ.DOMTokenList.prototype.forEach && (ZZ.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function op(ZZ) {
      const fZ = {},
        QZ = (ZZ, QZ) => {
          const aZ = {
            value: ZZ,
            parent: QZ,
            children: []
          };
          return fZ[ZZ.node.id] = aZ, aZ
        },
        aZ = [];
      for (const sZ of ZZ) {
        const {
          nextId: ZZ,
          parentId: GZ
        } = sZ;
        if (ZZ && ZZ in fZ) {
          const GZ = fZ[ZZ];
          if (GZ.parent) {
            const ZZ = GZ.parent.children.indexOf(GZ);
            GZ.parent.children.splice(ZZ, 0, QZ(sZ, GZ.parent))
          } else {
            const ZZ = aZ.indexOf(GZ);
            aZ.splice(ZZ, 0, QZ(sZ, null))
          }
        } else if (GZ in fZ) {
          const ZZ = fZ[GZ];
          ZZ.children.push(QZ(sZ, ZZ))
        } else aZ.push(QZ(sZ, null))
      }
      return aZ
    }

    function np(ZZ, fZ) {
      fZ(ZZ.value);
      for (let QZ = ZZ.children.length - 1; QZ >= 0; QZ--) np(ZZ.children[QZ], fZ)
    }

    function Jp(ZZ, fZ) {
      return Boolean("IFRAME" === ZZ.nodeName && fZ.getMeta(ZZ))
    }

    function cp(ZZ, fZ) {
      return Boolean("LINK" === ZZ.nodeName && ZZ.nodeType === ZZ.ELEMENT_NODE && ZZ.getAttribute && "stylesheet" === ZZ.getAttribute("rel") && fZ.getMeta(ZZ))
    }

    function bp(ZZ, fZ) {
      var QZ, aZ;
      const sZ = null == (aZ = null == (QZ = ZZ.ownerDocument) ? void 0 : QZ.defaultView) ? void 0 : aZ.frameElement;
      if (!sZ || sZ === fZ) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const GZ = sZ.getBoundingClientRect(),
        pZ = bp(sZ, fZ),
        yZ = GZ.height / sZ.clientHeight;
      return {
        x: GZ.x * pZ.relativeScale + pZ.x,
        y: GZ.y * pZ.relativeScale + pZ.y,
        relativeScale: yZ,
        absoluteScale: pZ.absoluteScale * yZ
      }
    }

    function Ap(ZZ) {
      return !!ZZ && (ZZ instanceof GG && "shadowRoot" in ZZ ? Boolean(ZZ.shadowRoot) : Boolean(Qp.shadowRoot(ZZ)))
    }

    function Wp(ZZ, fZ) {
      const QZ = null == ZZ ? void 0 : ZZ[fZ[0]];
      return QZ ? 1 === fZ.length ? QZ : Wp(QZ.cssRules, fZ.slice(1)) : null
    }

    function Sp(ZZ) {
      const fZ = [...ZZ],
        QZ = fZ.pop();
      return {
        positions: fZ,
        index: QZ
      }
    }

    function Lp(ZZ) {
      const fZ = new Set,
        QZ = [];
      for (let aZ = ZZ.length; aZ--;) {
        const sZ = ZZ[aZ];
        fZ.has(sZ.id) || (QZ.push(sZ), fZ.add(sZ.id))
      }
      return QZ
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Gp = new Proxy(Gp, {
      get: (ZZ, fZ, QZ) => ("map" === fZ && console.error(sp), Reflect.get(ZZ, fZ, QZ))
    }));
    class ep {
      constructor() {
        GZ(this, "id", 1), GZ(this, "styleIDMap", new WeakMap), GZ(this, "idStyleMap", new Map)
      }
      getId(ZZ) {
        return this.styleIDMap.get(ZZ) ?? -1
      }
      has(ZZ) {
        return this.styleIDMap.has(ZZ)
      }
      add(ZZ, fZ) {
        if (this.has(ZZ)) return this.getId(ZZ);
        let QZ;
        return QZ = void 0 === fZ ? this.id++ : fZ, this.styleIDMap.set(ZZ, QZ), this.idStyleMap.set(QZ, ZZ), QZ
      }
      getStyle(ZZ) {
        return this.idStyleMap.get(ZZ) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function Mp(ZZ) {
      var fZ;
      let QZ = null;
      return "getRootNode" in ZZ && (null == (fZ = Qp.getRootNode(ZZ)) ? void 0 : fZ.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Qp.host(Qp.getRootNode(ZZ)) && (QZ = Qp.host(Qp.getRootNode(ZZ))), QZ
    }

    function Xp(ZZ) {
      let fZ, QZ = ZZ;
      for (; fZ = Mp(QZ);) QZ = fZ;
      return QZ
    }

    function dp(ZZ) {
      const fZ = Qp.ownerDocument(ZZ);
      if (!fZ) return !1;
      const QZ = Xp(ZZ);
      return Qp.contains(fZ, QZ)
    }

    function Ep(ZZ) {
      const fZ = Qp.ownerDocument(ZZ);
      return !!fZ && (Qp.contains(fZ, ZZ) || dp(ZZ))
    }
    Symbol.toStringTag;
    var tp = (ZZ => (ZZ[ZZ.DomContentLoaded = 0] = "DomContentLoaded", ZZ[ZZ.Load = 1] = "Load", ZZ[ZZ.FullSnapshot = 2] = "FullSnapshot", ZZ[ZZ.IncrementalSnapshot = 3] = "IncrementalSnapshot", ZZ[ZZ.Meta = 4] = "Meta", ZZ[ZZ.Custom = 5] = "Custom", ZZ[ZZ.Plugin = 6] = "Plugin", ZZ[ZZ.Asset = 7] = "Asset", ZZ))(tp || {}),
      ip = (ZZ => (ZZ[ZZ.Mutation = 0] = "Mutation", ZZ[ZZ.MouseMove = 1] = "MouseMove", ZZ[ZZ.MouseInteraction = 2] = "MouseInteraction", ZZ[ZZ.Scroll = 3] = "Scroll", ZZ[ZZ.ViewportResize = 4] = "ViewportResize", ZZ[ZZ.Input = 5] = "Input", ZZ[ZZ.TouchMove = 6] = "TouchMove", ZZ[ZZ.MediaInteraction = 7] = "MediaInteraction", ZZ[ZZ.StyleSheetRule = 8] = "StyleSheetRule", ZZ[ZZ.CanvasMutation = 9] = "CanvasMutation", ZZ[ZZ.Font = 10] = "Font", ZZ[ZZ.Log = 11] = "Log", ZZ[ZZ.Drag = 12] = "Drag", ZZ[ZZ.StyleDeclaration = 13] = "StyleDeclaration", ZZ[ZZ.Selection = 14] = "Selection", ZZ[ZZ.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ZZ[ZZ.CustomElement = 16] = "CustomElement", ZZ))(ip || {}),
      Hp = (ZZ => (ZZ[ZZ.MouseUp = 0] = "MouseUp", ZZ[ZZ.MouseDown = 1] = "MouseDown", ZZ[ZZ.Click = 2] = "Click", ZZ[ZZ.ContextMenu = 3] = "ContextMenu", ZZ[ZZ.DblClick = 4] = "DblClick", ZZ[ZZ.Focus = 5] = "Focus", ZZ[ZZ.Blur = 6] = "Blur", ZZ[ZZ.TouchStart = 7] = "TouchStart", ZZ[ZZ.TouchMove_Departed = 8] = "TouchMove_Departed", ZZ[ZZ.TouchEnd = 9] = "TouchEnd", ZZ[ZZ.TouchCancel = 10] = "TouchCancel", ZZ))(Hp || {}),
      Pp = (ZZ => (ZZ[ZZ.Mouse = 0] = "Mouse", ZZ[ZZ.Pen = 1] = "Pen", ZZ[ZZ.Touch = 2] = "Touch", ZZ))(Pp || {}),
      Up = (ZZ => (ZZ[ZZ["2D"] = 0] = "2D", ZZ[ZZ.WebGL = 1] = "WebGL", ZZ[ZZ.WebGL2 = 2] = "WebGL2", ZZ))(Up || {}),
      kp = (ZZ => (ZZ[ZZ.Play = 0] = "Play", ZZ[ZZ.Pause = 1] = "Pause", ZZ[ZZ.Seeked = 2] = "Seeked", ZZ[ZZ.VolumeChange = 3] = "VolumeChange", ZZ[ZZ.RateChange = 4] = "RateChange", ZZ))(kp || {}),
      Vp = (ZZ => (ZZ.Start = "start", ZZ.Pause = "pause", ZZ.Resume = "resume", ZZ.Resize = "resize", ZZ.Finish = "finish", ZZ.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ZZ.LoadStylesheetStart = "load-stylesheet-start", ZZ.LoadStylesheetEnd = "load-stylesheet-end", ZZ.SkipStart = "skip-start", ZZ.SkipEnd = "skip-end", ZZ.MouseInteraction = "mouse-interaction", ZZ.EventCast = "event-cast", ZZ.CustomEvent = "custom-event", ZZ.Flush = "flush", ZZ.StateChange = "state-change", ZZ.PlayBack = "play-back", ZZ.Destroy = "destroy", ZZ))(Vp || {}),
      Dp = (ZZ => (ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ))(Dp || {});
    const Yp = (ZZ, fZ) => `${ZZ}@${fZ}`;
    class Op {
      constructor() {
        GZ(this, "frozen", !1), GZ(this, "locked", !1), GZ(this, "texts", []), GZ(this, "attributes", []), GZ(this, "attributeMap", new WeakMap), GZ(this, "removes", []), GZ(this, "mapRemoves", []), GZ(this, "movedMap", {}), GZ(this, "addedSet", new Set), GZ(this, "movedSet", new Set), GZ(this, "droppedSet", new Set), GZ(this, "removesSubTreeCache", new Set), GZ(this, "mutationCb"), GZ(this, "blockClass"), GZ(this, "blockSelector"), GZ(this, "maskTextClass"), GZ(this, "maskTextSelector"), GZ(this, "inlineStylesheet"), GZ(this, "maskInputOptions"), GZ(this, "maskTextFn"), GZ(this, "maskInputFn"), GZ(this, "keepIframeSrcFn"), GZ(this, "recordCanvas"), GZ(this, "inlineImages"), GZ(this, "slimDOMOptions"), GZ(this, "dataURLOptions"), GZ(this, "doc"), GZ(this, "mirror"), GZ(this, "iframeManager"), GZ(this, "stylesheetManager"), GZ(this, "shadowDomManager"), GZ(this, "canvasManager"), GZ(this, "processedNodeManager"), GZ(this, "unattachedDoc"), GZ(this, "processMutations", (ZZ => {
          ZZ.forEach(this.processMutation), this.emit()
        })), GZ(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ZZ = [],
            fZ = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const IZ of this.movedSet) {
            const ZZ = Qp.parentNode(IZ);
            this.removesSubTreeCache.has(ZZ) && !this.movedSet.has(ZZ) || this.addedSet.add(IZ)
          }
          let QZ = null,
            aZ = null,
            sZ = -1,
            GZ = null,
            pZ = !1;
          const yZ = new Set,
            rZ = this.addedSet.values();
          let NZ = rZ.next();
          for (; this.addedSet.size;) {
            if (null !== QZ && this.addedSet.has(Qp.previousSibling(QZ))) GZ = QZ, QZ = Qp.previousSibling(QZ);
            else {
              for (this.addedSet.has(NZ.value) || (NZ = rZ.next()), QZ = NZ.value; aZ = Qp.parentNode(QZ), this.addedSet.has(aZ);) QZ = aZ;
              if (yZ.has(aZ)) aZ = null;
              else if (aZ) {
                if (Ep(aZ) ? (pZ = Tp(this.droppedSet, aZ) || this.removesSubTreeCache.has(aZ), pZ && Tp(this.movedSet, QZ) && (pZ = !1)) : pZ = !0, this.addedSet.has(Qp.lastChild(aZ))) QZ = Qp.lastChild(aZ), GZ = null;
                else
                  for (; GZ = Qp.nextSibling(QZ), this.addedSet.has(GZ);) QZ = GZ;
                if (sZ = JZ(aZ) ? this.mirror.getId(Mp(QZ)) : this.mirror.getId(aZ), -1 === sZ && aZ.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ZZ = Qp.host(aZ);
                  sZ = this.mirror.getId(ZZ)
                }
              }
            }
            if (this.addedSet.delete(QZ), !aZ || -1 === sZ) {
              yZ.add(QZ);
              continue
            }
            if (pZ) {
              this.droppedSet.add(QZ);
              continue
            }
            let gZ = !1;
            if (QZ.nodeType === Node.TEXT_NODE) {
              const ZZ = aZ.tagName;
              if ("TEXTAREA" === ZZ) continue;
              "STYLE" === ZZ && fZ.has(sZ) && (gZ = !0)
            }
            let IZ = GZ ? this.mirror.getId(GZ) : null;
            for (; - 2 === IZ;) GZ = GZ && Qp.nextSibling(GZ), IZ = GZ && this.mirror.getId(GZ);
            if (-1 === IZ) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", GZ), QZ = null;
              continue
            }
            const CZ = rf(QZ, {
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
              onSerialize: ZZ => {
                Jp(ZZ, this.mirror) && this.iframeManager.addIframe(ZZ), cp(ZZ, this.mirror) && this.stylesheetManager.trackLinkElement(ZZ), Ap(QZ) && this.shadowDomManager.addShadowRoot(Qp.shadowRoot(QZ), this.doc)
              },
              onIframeLoad: (ZZ, fZ) => {
                this.iframeManager.attachIframe(ZZ, fZ), this.shadowDomManager.observeAttachShadow(ZZ)
              },
              onStylesheetLoad: (ZZ, fZ) => {
                this.stylesheetManager.attachLinkElement(ZZ, fZ)
              },
              cssCaptured: gZ
            });
            CZ && (ZZ.push({
              parentId: sZ,
              nextId: IZ,
              node: CZ
            }), fZ.add(CZ.id))
          }
          const gZ = {
            texts: this.texts.map((ZZ => {
              const fZ = ZZ.node,
                QZ = Qp.parentNode(fZ);
              return QZ && "TEXTAREA" === QZ.tagName && this.genTextAreaValueMutation(QZ), {
                id: this.mirror.getId(fZ),
                value: ZZ.value
              }
            })).filter((ZZ => !fZ.has(ZZ.id))).filter((ZZ => this.mirror.has(ZZ.id))),
            attributes: this.attributes.map((ZZ => {
              const {
                attributes: fZ
              } = ZZ;
              if ("string" === typeof fZ.style) {
                const QZ = JSON.stringify(ZZ.styleDiff),
                  aZ = JSON.stringify(ZZ._unchangedStyles);
                QZ.length < fZ.style.length && (QZ + aZ).split("var(").length === fZ.style.split("var(").length && (fZ.style = ZZ.styleDiff)
              }
              return {
                id: this.mirror.getId(ZZ.node),
                attributes: fZ
              }
            })).filter((ZZ => !fZ.has(ZZ.id))).filter((ZZ => this.mirror.has(ZZ.id))),
            removes: this.removes,
            adds: ZZ
          };
          (gZ.texts.length || gZ.attributes.length || gZ.removes.length || gZ.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(gZ))
        })), GZ(this, "genTextAreaValueMutation", (ZZ => {
          let fZ = this.attributeMap.get(ZZ);
          fZ || (fZ = {
            node: ZZ,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(fZ), this.attributeMap.set(ZZ, fZ));
          const QZ = Array.from(Qp.childNodes(ZZ), (ZZ => Qp.textContent(ZZ) || "")).join("");
          fZ.attributes.value = LZ({
            element: ZZ,
            maskInputOptions: this.maskInputOptions,
            tagName: ZZ.tagName,
            type: XZ(ZZ),
            value: QZ,
            maskInputFn: this.maskInputFn
          })
        })), GZ(this, "processMutation", (ZZ => {
          if (!vp(ZZ.target, this.mirror, this.slimDOMOptions)) switch (ZZ.type) {
            case "characterData": {
              const fZ = Qp.textContent(ZZ.target);
              Cp(ZZ.target, this.blockClass, this.blockSelector, !1) || fZ === ZZ.oldValue || this.texts.push({
                value: sf(ZZ.target, this.maskTextClass, this.maskTextSelector, !0) && fZ ? this.maskTextFn ? this.maskTextFn(fZ, Ip(ZZ.target)) : fZ.replace(/[\S]/g, "*") : fZ,
                node: ZZ.target
              });
              break
            }
            case "attributes": {
              const QZ = ZZ.target,
                aZ = eZ(QZ.tagName);
              let sZ = ZZ.attributeName,
                GZ = ZZ.target.getAttribute(sZ);
              if ("value" === sZ) {
                const ZZ = XZ(QZ);
                GZ = LZ({
                  element: QZ,
                  maskInputOptions: this.maskInputOptions,
                  tagName: QZ.tagName,
                  type: ZZ,
                  value: GZ,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Cp(ZZ.target, this.blockClass, this.blockSelector, !1) || GZ === ZZ.oldValue) return;
              let pZ = this.attributeMap.get(ZZ.target);
              if ("iframe" === aZ && "src" === sZ && !this.keepIframeSrcFn(GZ)) {
                if (QZ.contentDocument) return;
                sZ = "rr_src"
              }
              if (pZ || (pZ = {
                  node: ZZ.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(pZ), this.attributeMap.set(ZZ.target, pZ)), "type" === sZ && "input" === aZ && "password" === (ZZ.oldValue || "").toLowerCase() && QZ.setAttribute("data-rr-is-password", "true"), !Qf(aZ, sZ))
                if (pZ.attributes[sZ] = ff(this.doc, aZ, eZ(sZ), GZ), "style" === sZ) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (fZ) {
                    this.unattachedDoc = this.doc
                  }
                  const aZ = this.unattachedDoc.createElement("span");
                  ZZ.oldValue && aZ.setAttribute("style", ZZ.oldValue);
                  for (const ZZ of Array.from(QZ.style)) {
                    const fZ = QZ.style.getPropertyValue(ZZ),
                      sZ = QZ.style.getPropertyPriority(ZZ);
                    fZ !== aZ.style.getPropertyValue(ZZ) || sZ !== aZ.style.getPropertyPriority(ZZ) ? pZ.styleDiff[ZZ] = "" === sZ ? fZ : [fZ, sZ] : pZ._unchangedStyles[ZZ] = [fZ, sZ]
                  }
                  for (const ZZ of Array.from(aZ.style)) "" === QZ.style.getPropertyValue(ZZ) && (pZ.styleDiff[ZZ] = !1)
                } else "open" === sZ && "DIALOG" === QZ.tagName && (QZ.matches("dialog:modal") ? pZ.attributes.rr_open_mode = "modal" : pZ.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Cp(ZZ.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ZZ.target.tagName) return void this.genTextAreaValueMutation(ZZ.target);
              ZZ.addedNodes.forEach((fZ => this.genAdds(fZ, ZZ.target))), ZZ.removedNodes.forEach((fZ => {
                const QZ = this.mirror.getId(fZ),
                  aZ = JZ(ZZ.target) ? this.mirror.getId(Qp.host(ZZ.target)) : this.mirror.getId(ZZ.target);
                Cp(ZZ.target, this.blockClass, this.blockSelector, !1) || vp(fZ, this.mirror, this.slimDOMOptions) || !Kp(fZ, this.mirror) || (this.addedSet.has(fZ) ? (Fp(this.addedSet, fZ), this.droppedSet.add(fZ)) : this.addedSet.has(ZZ.target) && -1 === QZ || qp(ZZ.target, this.mirror) || (this.movedSet.has(fZ) && this.movedMap[Yp(QZ, aZ)] ? Fp(this.movedSet, fZ) : (this.removes.push({
                  parentId: aZ,
                  id: QZ,
                  isShadow: !(!JZ(ZZ.target) || !cZ(ZZ.target)) || void 0
                }), function(ZZ, fZ) {
                  const QZ = [ZZ];
                  for (; QZ.length;) {
                    const ZZ = QZ.pop();
                    fZ.has(ZZ) || (fZ.add(ZZ), Qp.childNodes(ZZ).forEach((ZZ => QZ.push(ZZ))))
                  }
                }(fZ, this.removesSubTreeCache))), this.mapRemoves.push(fZ))
              }))
          }
        })), GZ(this, "genAdds", ((ZZ, fZ) => {
          if (!this.processedNodeManager.inOtherBuffer(ZZ, this) && !this.addedSet.has(ZZ) && !this.movedSet.has(ZZ)) {
            if (this.mirror.hasNode(ZZ)) {
              if (vp(ZZ, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ZZ);
              let QZ = null;
              fZ && this.mirror.hasNode(fZ) && (QZ = this.mirror.getId(fZ)), QZ && -1 !== QZ && (this.movedMap[Yp(this.mirror.getId(ZZ), QZ)] = !0)
            } else this.addedSet.add(ZZ), this.droppedSet.delete(ZZ);
            Cp(ZZ, this.blockClass, this.blockSelector, !1) || (Qp.childNodes(ZZ).forEach((ZZ => this.genAdds(ZZ))), Ap(ZZ) && Qp.childNodes(Qp.shadowRoot(ZZ)).forEach((fZ => {
              this.processedNodeManager.add(fZ, this), this.genAdds(fZ, ZZ)
            })))
          }
        }))
      }
      init(ZZ) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((fZ => {
          this[fZ] = ZZ[fZ]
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

    function Fp(ZZ, fZ) {
      ZZ.delete(fZ), Qp.childNodes(fZ).forEach((fZ => Fp(ZZ, fZ)))
    }

    function Tp(ZZ, fZ) {
      return 0 !== ZZ.size && Rp(ZZ, fZ)
    }

    function Rp(ZZ, fZ) {
      if (ZZ.has(fZ)) return !0;
      const QZ = Qp.parentNode(fZ);
      return !!QZ && Rp(ZZ, QZ)
    }
    let mp;
    const lp = ZZ => {
        if (!mp) return ZZ;
        return function() {
          try {
            return ZZ(...arguments)
          } catch (fZ) {
            if (mp && !0 === mp(fZ)) return;
            throw fZ
          }
        }
      },
      xp = [];

    function wp(ZZ) {
      try {
        if ("composedPath" in ZZ) {
          const fZ = ZZ.composedPath();
          if (fZ.length) return fZ[0]
        } else if ("path" in ZZ && ZZ.path.length) return ZZ.path[0]
      } catch {}
      return ZZ && ZZ.target
    }

    function jp(ZZ, fZ) {
      const QZ = new Op;
      xp.push(QZ), QZ.init(ZZ);
      const [aZ, sZ] = BG(), GZ = new aZ(lp(QZ.processMutations.bind(QZ)));
      return GZ.observe(fZ, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [GZ, sZ]
    }

    function Bp(ZZ) {
      let {
        mouseInteractionCb: fZ,
        doc: QZ,
        mirror: aZ,
        blockClass: sZ,
        blockSelector: GZ,
        sampling: pZ
      } = ZZ;
      if (!1 === pZ.mouseInteraction) return () => {};
      const yZ = !0 === pZ.mouseInteraction || void 0 === pZ.mouseInteraction ? {} : pZ.mouseInteraction,
        rZ = [];
      let NZ = null;
      return Object.keys(Hp).filter((ZZ => Number.isNaN(Number(ZZ)) && !ZZ.endsWith("_Departed") && !1 !== yZ[ZZ])).forEach((ZZ => {
        let pZ = eZ(ZZ);
        const yZ = (ZZ => QZ => {
          const pZ = wp(QZ);
          if (Cp(pZ, sZ, GZ, !0)) return;
          let yZ = null,
            rZ = ZZ;
          if ("pointerType" in QZ) {
            switch (QZ.pointerType) {
              case "mouse":
                yZ = Pp.Mouse;
                break;
              case "touch":
                yZ = Pp.Touch;
                break;
              case "pen":
                yZ = Pp.Pen
            }
            yZ === Pp.Touch ? Hp[ZZ] === Hp.MouseDown ? rZ = "TouchStart" : Hp[ZZ] === Hp.MouseUp && (rZ = "TouchEnd") : Pp.Pen
          } else zp(QZ) && (yZ = Pp.Touch);
          null !== yZ ? (NZ = yZ, (rZ.startsWith("Touch") && yZ === Pp.Touch || rZ.startsWith("Mouse") && yZ === Pp.Mouse) && (yZ = null)) : Hp[ZZ] === Hp.Click && (yZ = NZ, NZ = null);
          const gZ = zp(QZ) ? QZ.changedTouches[0] : QZ;
          if (!gZ) return;
          const IZ = aZ.getId(pZ),
            {
              clientX: CZ,
              clientY: KZ
            } = gZ;
          lp(fZ)({
            type: Hp[rZ],
            id: IZ,
            x: CZ,
            y: KZ,
            ...null !== yZ && {
              pointerType: yZ
            }
          })
        })(ZZ);
        if (window.PointerEvent) switch (Hp[ZZ]) {
          case Hp.MouseDown:
          case Hp.MouseUp:
            pZ = pZ.replace("mouse", "pointer");
            break;
          case Hp.TouchStart:
          case Hp.TouchEnd:
            return
        }
        rZ.push(ap(pZ, yZ, QZ))
      })), lp((() => {
        rZ.forEach((ZZ => ZZ()))
      }))
    }

    function Zy(ZZ) {
      let {
        scrollCb: fZ,
        doc: QZ,
        mirror: aZ,
        blockClass: sZ,
        blockSelector: GZ,
        sampling: pZ
      } = ZZ;
      const yZ = lp(pp(lp((ZZ => {
        const pZ = wp(ZZ);
        if (!pZ || Cp(pZ, sZ, GZ, !0)) return;
        const yZ = aZ.getId(pZ);
        if (pZ === QZ && QZ.defaultView) {
          const ZZ = rp(QZ.defaultView);
          fZ({
            id: yZ,
            x: ZZ.left,
            y: ZZ.top
          })
        } else fZ({
          id: yZ,
          x: pZ.scrollLeft,
          y: pZ.scrollTop
        })
      })), pZ.scroll || 100));
      return ap("scroll", yZ, QZ)
    }
    const fy = ["INPUT", "TEXTAREA", "SELECT"],
      Qy = new WeakMap;

    function ay(ZZ) {
      return function ZZ(fZ, QZ) {
        if (yy("CSSGroupingRule") && fZ.parentRule instanceof CSSGroupingRule || yy("CSSMediaRule") && fZ.parentRule instanceof CSSMediaRule || yy("CSSSupportsRule") && fZ.parentRule instanceof CSSSupportsRule || yy("CSSConditionRule") && fZ.parentRule instanceof CSSConditionRule) {
          const aZ = Array.from(fZ.parentRule.cssRules).indexOf(fZ);
          return QZ.unshift(aZ), ZZ(fZ.parentRule, QZ)
        }
        if (fZ.parentStyleSheet) {
          const ZZ = Array.from(fZ.parentStyleSheet.cssRules).indexOf(fZ);
          QZ.unshift(ZZ)
        }
        return QZ
      }(ZZ, [])
    }

    function sy(ZZ, fZ, QZ) {
      let aZ, sZ;
      return ZZ ? (ZZ.ownerNode ? aZ = fZ.getId(ZZ.ownerNode) : sZ = QZ.getId(ZZ), {
        styleId: sZ,
        id: aZ
      }) : {}
    }

    function Gy(ZZ, fZ) {
      let {
        mirror: QZ,
        stylesheetManager: aZ
      } = ZZ;
      var sZ, GZ, pZ;
      let yZ = null;
      yZ = "#document" === fZ.nodeName ? QZ.getId(fZ) : QZ.getId(Qp.host(fZ));
      const rZ = "#document" === fZ.nodeName ? null == (sZ = fZ.defaultView) ? void 0 : sZ.Document : null == (pZ = null == (GZ = fZ.ownerDocument) ? void 0 : GZ.defaultView) ? void 0 : pZ.ShadowRoot,
        NZ = (null == rZ ? void 0 : rZ.prototype) ? Object.getOwnPropertyDescriptor(null == rZ ? void 0 : rZ.prototype, "adoptedStyleSheets") : void 0;
      return null !== yZ && -1 !== yZ && rZ && NZ ? (Object.defineProperty(fZ, "adoptedStyleSheets", {
        configurable: NZ.configurable,
        enumerable: NZ.enumerable,
        get() {
          var ZZ;
          return null == (ZZ = NZ.get) ? void 0 : ZZ.call(this)
        },
        set(ZZ) {
          var fZ;
          const QZ = null == (fZ = NZ.set) ? void 0 : fZ.call(this, ZZ);
          if (null !== yZ && -1 !== yZ) try {
            aZ.adoptStyleSheets(ZZ, yZ)
          } catch (sZ) {}
          return QZ
        }
      }), lp((() => {
        Object.defineProperty(fZ, "adoptedStyleSheets", {
          configurable: NZ.configurable,
          enumerable: NZ.enumerable,
          get: NZ.get,
          set: NZ.set
        })
      }))) : () => {}
    }

    function py(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const QZ = ZZ.doc.defaultView;
      if (!QZ) return () => {};
      let aZ;
      ! function(ZZ, fZ) {
        const {
          mutationCb: QZ,
          mousemoveCb: aZ,
          mouseInteractionCb: sZ,
          scrollCb: GZ,
          viewportResizeCb: pZ,
          inputCb: yZ,
          mediaInteractionCb: rZ,
          styleSheetRuleCb: NZ,
          styleDeclarationCb: gZ,
          canvasMutationCb: IZ,
          fontCb: CZ,
          selectionCb: KZ,
          customElementCb: vZ
        } = ZZ;
        ZZ.mutationCb = function() {
          fZ.mutation && fZ.mutation(...arguments), QZ(...arguments)
        }, ZZ.mousemoveCb = function() {
          fZ.mousemove && fZ.mousemove(...arguments), aZ(...arguments)
        }, ZZ.mouseInteractionCb = function() {
          fZ.mouseInteraction && fZ.mouseInteraction(...arguments), sZ(...arguments)
        }, ZZ.scrollCb = function() {
          fZ.scroll && fZ.scroll(...arguments), GZ(...arguments)
        }, ZZ.viewportResizeCb = function() {
          fZ.viewportResize && fZ.viewportResize(...arguments), pZ(...arguments)
        }, ZZ.inputCb = function() {
          fZ.input && fZ.input(...arguments), yZ(...arguments)
        }, ZZ.mediaInteractionCb = function() {
          fZ.mediaInteaction && fZ.mediaInteaction(...arguments), rZ(...arguments)
        }, ZZ.styleSheetRuleCb = function() {
          fZ.styleSheetRule && fZ.styleSheetRule(...arguments), NZ(...arguments)
        }, ZZ.styleDeclarationCb = function() {
          fZ.styleDeclaration && fZ.styleDeclaration(...arguments), gZ(...arguments)
        }, ZZ.canvasMutationCb = function() {
          fZ.canvasMutation && fZ.canvasMutation(...arguments), IZ(...arguments)
        }, ZZ.fontCb = function() {
          fZ.font && fZ.font(...arguments), CZ(...arguments)
        }, ZZ.selectionCb = function() {
          fZ.selection && fZ.selection(...arguments), KZ(...arguments)
        }, ZZ.customElementCb = function() {
          fZ.customElement && fZ.customElement(...arguments), vZ(...arguments)
        }
      }(ZZ, fZ);
      let sZ = () => {};
      ZZ.recordDOM && ([aZ, sZ] = jp(ZZ, ZZ.doc));
      const GZ = function(ZZ) {
          let {
            mousemoveCb: fZ,
            sampling: QZ,
            doc: aZ,
            mirror: sZ
          } = ZZ;
          if (!1 === QZ.mousemove) return () => {};
          const GZ = "number" === typeof QZ.mousemove ? QZ.mousemove : 50,
            pZ = "number" === typeof QZ.mousemoveCallback ? QZ.mousemoveCallback : 500;
          let yZ, rZ = [];
          const NZ = pp(lp((ZZ => {
              const QZ = Date.now() - yZ;
              fZ(rZ.map((ZZ => (ZZ.timeOffset -= QZ, ZZ))), ZZ), rZ = [], yZ = null
            })), pZ),
            gZ = lp(pp(lp((ZZ => {
              const fZ = wp(ZZ),
                {
                  clientX: QZ,
                  clientY: aZ
                } = zp(ZZ) ? ZZ.changedTouches[0] : ZZ;
              yZ || (yZ = Zp()), rZ.push({
                x: QZ,
                y: aZ,
                id: sZ.getId(fZ),
                timeOffset: Zp() - yZ
              }), NZ("undefined" !== typeof DragEvent && ZZ instanceof DragEvent ? ip.Drag : ZZ instanceof MouseEvent ? ip.MouseMove : ip.TouchMove)
            })), GZ, {
              trailing: !1
            })),
            IZ = [ap("mousemove", gZ, aZ), ap("touchmove", gZ, aZ), ap("drag", gZ, aZ)];
          return lp((() => {
            IZ.forEach((ZZ => ZZ()))
          }))
        }(ZZ),
        pZ = Bp(ZZ),
        yZ = Zy(ZZ),
        rZ = function(ZZ, fZ) {
          let {
            viewportResizeCb: QZ
          } = ZZ, {
            win: aZ
          } = fZ, sZ = -1, GZ = -1;
          return ap("resize", lp(pp(lp((() => {
            const ZZ = Np(),
              fZ = gp();
            sZ === ZZ && GZ === fZ || (QZ({
              width: Number(fZ),
              height: Number(ZZ)
            }), sZ = ZZ, GZ = fZ)
          })), 200)), aZ)
        }(ZZ, {
          win: QZ
        }),
        NZ = function(ZZ) {
          let {
            inputCb: fZ,
            doc: QZ,
            mirror: aZ,
            blockClass: sZ,
            blockSelector: GZ,
            ignoreClass: pZ,
            ignoreSelector: yZ,
            maskInputOptions: rZ,
            maskInputFn: NZ,
            sampling: gZ,
            userTriggeredOnInput: IZ
          } = ZZ;

          function CZ(ZZ) {
            let fZ = wp(ZZ);
            const aZ = ZZ.isTrusted,
              gZ = fZ && fZ.tagName;
            if (fZ && "OPTION" === gZ && (fZ = Qp.parentElement(fZ)), !fZ || !gZ || fy.indexOf(gZ) < 0 || Cp(fZ, sZ, GZ, !0)) return;
            if (fZ.classList.contains(pZ) || yZ && fZ.matches(yZ)) return;
            let CZ = fZ.value,
              vZ = !1;
            const uZ = XZ(fZ) || "";
            "radio" === uZ || "checkbox" === uZ ? vZ = fZ.checked : (rZ[gZ.toLowerCase()] || rZ[uZ]) && (CZ = LZ({
              element: fZ,
              maskInputOptions: rZ,
              tagName: gZ,
              type: uZ,
              value: CZ,
              maskInputFn: NZ
            })), KZ(fZ, IZ ? {
              text: CZ,
              isChecked: vZ,
              userTriggered: aZ
            } : {
              text: CZ,
              isChecked: vZ
            });
            const qZ = fZ.name;
            "radio" === uZ && qZ && vZ && QZ.querySelectorAll(`input[type="radio"][name="${qZ}"]`).forEach((ZZ => {
              if (ZZ !== fZ) {
                const fZ = ZZ.value;
                KZ(ZZ, IZ ? {
                  text: fZ,
                  isChecked: !vZ,
                  userTriggered: !1
                } : {
                  text: fZ,
                  isChecked: !vZ
                })
              }
            }))
          }

          function KZ(ZZ, QZ) {
            const sZ = Qy.get(ZZ);
            if (!sZ || sZ.text !== QZ.text || sZ.isChecked !== QZ.isChecked) {
              Qy.set(ZZ, QZ);
              const sZ = aZ.getId(ZZ);
              lp(fZ)({
                ...QZ,
                id: sZ
              })
            }
          }
          const vZ = ("last" === gZ.input ? ["change"] : ["input", "change"]).map((ZZ => ap(ZZ, lp(CZ), QZ))),
            uZ = QZ.defaultView;
          if (!uZ) return () => {
            vZ.forEach((ZZ => ZZ()))
          };
          const qZ = uZ.Object.getOwnPropertyDescriptor(uZ.HTMLInputElement.prototype, "value"),
            zZ = [
              [uZ.HTMLInputElement.prototype, "value"],
              [uZ.HTMLInputElement.prototype, "checked"],
              [uZ.HTMLSelectElement.prototype, "value"],
              [uZ.HTMLTextAreaElement.prototype, "value"],
              [uZ.HTMLSelectElement.prototype, "selectedIndex"],
              [uZ.HTMLOptionElement.prototype, "selected"]
            ];
          return qZ && qZ.set && vZ.push(...zZ.map((ZZ => yp(ZZ[0], ZZ[1], {
            set() {
              lp(CZ)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, uZ)))), lp((() => {
            vZ.forEach((ZZ => ZZ()))
          }))
        }(ZZ),
        gZ = function(ZZ) {
          let {
            mediaInteractionCb: fZ,
            blockClass: QZ,
            blockSelector: aZ,
            mirror: sZ,
            sampling: GZ,
            doc: pZ
          } = ZZ;
          const yZ = lp((ZZ => pp(lp((GZ => {
              const pZ = wp(GZ);
              if (!pZ || Cp(pZ, QZ, aZ, !0)) return;
              const {
                currentTime: yZ,
                volume: rZ,
                muted: NZ,
                playbackRate: gZ,
                loop: IZ
              } = pZ;
              fZ({
                type: ZZ,
                id: sZ.getId(pZ),
                currentTime: yZ,
                volume: rZ,
                muted: NZ,
                playbackRate: gZ,
                loop: IZ
              })
            })), GZ.media || 500))),
            rZ = [ap("play", yZ(kp.Play), pZ), ap("pause", yZ(kp.Pause), pZ), ap("seeked", yZ(kp.Seeked), pZ), ap("volumechange", yZ(kp.VolumeChange), pZ), ap("ratechange", yZ(kp.RateChange), pZ)];
          return lp((() => {
            rZ.forEach((ZZ => ZZ()))
          }))
        }(ZZ);
      let IZ = () => {},
        CZ = () => {},
        KZ = () => {},
        vZ = () => {};
      ZZ.recordDOM && (IZ = function(ZZ, fZ) {
        let {
          styleSheetRuleCb: QZ,
          mirror: aZ,
          stylesheetManager: sZ
        } = ZZ, {
          win: GZ
        } = fZ;
        if (!GZ.CSSStyleSheet || !GZ.CSSStyleSheet.prototype) return () => {};
        const pZ = GZ.CSSStyleSheet.prototype.insertRule;
        GZ.CSSStyleSheet.prototype.insertRule = new Proxy(pZ, {
          apply: lp(((ZZ, fZ, GZ) => {
            const [pZ, yZ] = GZ, {
              id: rZ,
              styleId: NZ
            } = sy(fZ, aZ, sZ.styleMirror);
            return (rZ && -1 !== rZ || NZ && -1 !== NZ) && QZ({
              id: rZ,
              styleId: NZ,
              adds: [{
                rule: pZ,
                index: yZ
              }]
            }), ZZ.apply(fZ, GZ)
          }))
        }), GZ.CSSStyleSheet.prototype.addRule = function(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const aZ = `${ZZ} { ${fZ} }`;
          return GZ.CSSStyleSheet.prototype.insertRule.apply(this, [aZ, QZ])
        };
        const yZ = GZ.CSSStyleSheet.prototype.deleteRule;
        let rZ, NZ;
        GZ.CSSStyleSheet.prototype.deleteRule = new Proxy(yZ, {
          apply: lp(((ZZ, fZ, GZ) => {
            const [pZ] = GZ, {
              id: yZ,
              styleId: rZ
            } = sy(fZ, aZ, sZ.styleMirror);
            return (yZ && -1 !== yZ || rZ && -1 !== rZ) && QZ({
              id: yZ,
              styleId: rZ,
              removes: [{
                index: pZ
              }]
            }), ZZ.apply(fZ, GZ)
          }))
        }), GZ.CSSStyleSheet.prototype.removeRule = function(ZZ) {
          return GZ.CSSStyleSheet.prototype.deleteRule.apply(this, [ZZ])
        }, GZ.CSSStyleSheet.prototype.replace && (rZ = GZ.CSSStyleSheet.prototype.replace, GZ.CSSStyleSheet.prototype.replace = new Proxy(rZ, {
          apply: lp(((ZZ, fZ, GZ) => {
            const [pZ] = GZ, {
              id: yZ,
              styleId: rZ
            } = sy(fZ, aZ, sZ.styleMirror);
            return (yZ && -1 !== yZ || rZ && -1 !== rZ) && QZ({
              id: yZ,
              styleId: rZ,
              replace: pZ
            }), ZZ.apply(fZ, GZ)
          }))
        })), GZ.CSSStyleSheet.prototype.replaceSync && (NZ = GZ.CSSStyleSheet.prototype.replaceSync, GZ.CSSStyleSheet.prototype.replaceSync = new Proxy(NZ, {
          apply: lp(((ZZ, fZ, GZ) => {
            const [pZ] = GZ, {
              id: yZ,
              styleId: rZ
            } = sy(fZ, aZ, sZ.styleMirror);
            return (yZ && -1 !== yZ || rZ && -1 !== rZ) && QZ({
              id: yZ,
              styleId: rZ,
              replaceSync: pZ
            }), ZZ.apply(fZ, GZ)
          }))
        }));
        const gZ = {};
        ry("CSSGroupingRule") ? gZ.CSSGroupingRule = GZ.CSSGroupingRule : (ry("CSSMediaRule") && (gZ.CSSMediaRule = GZ.CSSMediaRule), ry("CSSConditionRule") && (gZ.CSSConditionRule = GZ.CSSConditionRule), ry("CSSSupportsRule") && (gZ.CSSSupportsRule = GZ.CSSSupportsRule));
        const IZ = {};
        return Object.entries(gZ).forEach((ZZ => {
          let [fZ, GZ] = ZZ;
          IZ[fZ] = {
            insertRule: GZ.prototype.insertRule,
            deleteRule: GZ.prototype.deleteRule
          }, GZ.prototype.insertRule = new Proxy(IZ[fZ].insertRule, {
            apply: lp(((ZZ, fZ, GZ) => {
              const [pZ, yZ] = GZ, {
                id: rZ,
                styleId: NZ
              } = sy(fZ.parentStyleSheet, aZ, sZ.styleMirror);
              return (rZ && -1 !== rZ || NZ && -1 !== NZ) && QZ({
                id: rZ,
                styleId: NZ,
                adds: [{
                  rule: pZ,
                  index: [...ay(fZ), yZ || 0]
                }]
              }), ZZ.apply(fZ, GZ)
            }))
          }), GZ.prototype.deleteRule = new Proxy(IZ[fZ].deleteRule, {
            apply: lp(((ZZ, fZ, GZ) => {
              const [pZ] = GZ, {
                id: yZ,
                styleId: rZ
              } = sy(fZ.parentStyleSheet, aZ, sZ.styleMirror);
              return (yZ && -1 !== yZ || rZ && -1 !== rZ) && QZ({
                id: yZ,
                styleId: rZ,
                removes: [{
                  index: [...ay(fZ), pZ]
                }]
              }), ZZ.apply(fZ, GZ)
            }))
          })
        })), lp((() => {
          GZ.CSSStyleSheet.prototype.insertRule = pZ, GZ.CSSStyleSheet.prototype.deleteRule = yZ, rZ && (GZ.CSSStyleSheet.prototype.replace = rZ), NZ && (GZ.CSSStyleSheet.prototype.replaceSync = NZ), Object.entries(gZ).forEach((ZZ => {
            let [fZ, QZ] = ZZ;
            QZ.prototype.insertRule = IZ[fZ].insertRule, QZ.prototype.deleteRule = IZ[fZ].deleteRule
          }))
        }))
      }(ZZ, {
        win: QZ
      }), CZ = Gy(ZZ, ZZ.doc), KZ = function(ZZ, fZ) {
        let {
          styleDeclarationCb: QZ,
          mirror: aZ,
          ignoreCSSAttributes: sZ,
          stylesheetManager: GZ
        } = ZZ, {
          win: pZ
        } = fZ;
        const yZ = pZ.CSSStyleDeclaration.prototype.setProperty;
        pZ.CSSStyleDeclaration.prototype.setProperty = new Proxy(yZ, {
          apply: lp(((ZZ, fZ, pZ) => {
            var rZ;
            const [NZ, gZ, IZ] = pZ;
            if (sZ.has(NZ)) return yZ.apply(fZ, [NZ, gZ, IZ]);
            const {
              id: CZ,
              styleId: KZ
            } = sy(null == (rZ = fZ.parentRule) ? void 0 : rZ.parentStyleSheet, aZ, GZ.styleMirror);
            return (CZ && -1 !== CZ || KZ && -1 !== KZ) && QZ({
              id: CZ,
              styleId: KZ,
              set: {
                property: NZ,
                value: gZ,
                priority: IZ
              },
              index: ay(fZ.parentRule)
            }), ZZ.apply(fZ, pZ)
          }))
        });
        const rZ = pZ.CSSStyleDeclaration.prototype.removeProperty;
        return pZ.CSSStyleDeclaration.prototype.removeProperty = new Proxy(rZ, {
          apply: lp(((ZZ, fZ, pZ) => {
            var yZ;
            const [NZ] = pZ;
            if (sZ.has(NZ)) return rZ.apply(fZ, [NZ]);
            const {
              id: gZ,
              styleId: IZ
            } = sy(null == (yZ = fZ.parentRule) ? void 0 : yZ.parentStyleSheet, aZ, GZ.styleMirror);
            return (gZ && -1 !== gZ || IZ && -1 !== IZ) && QZ({
              id: gZ,
              styleId: IZ,
              remove: {
                property: NZ
              },
              index: ay(fZ.parentRule)
            }), ZZ.apply(fZ, pZ)
          }))
        }), lp((() => {
          pZ.CSSStyleDeclaration.prototype.setProperty = yZ, pZ.CSSStyleDeclaration.prototype.removeProperty = rZ
        }))
      }(ZZ, {
        win: QZ
      }), ZZ.collectFonts && (vZ = function(ZZ) {
        let {
          fontCb: fZ,
          doc: QZ
        } = ZZ;
        const aZ = QZ.defaultView;
        if (!aZ) return () => {};
        const sZ = [],
          GZ = new WeakMap,
          pZ = aZ.FontFace;
        aZ.FontFace = function(ZZ, fZ, QZ) {
          const aZ = new pZ(ZZ, fZ, QZ);
          return GZ.set(aZ, {
            family: ZZ,
            buffer: "string" !== typeof fZ,
            descriptors: QZ,
            fontSource: "string" === typeof fZ ? fZ : JSON.stringify(Array.from(new Uint8Array(fZ)))
          }), aZ
        };
        const yZ = fp(QZ.fonts, "add", (function(ZZ) {
          return function(QZ) {
            return setTimeout(lp((() => {
              const ZZ = GZ.get(QZ);
              ZZ && (fZ(ZZ), GZ.delete(QZ))
            })), 0), ZZ.apply(this, [QZ])
          }
        }));
        return sZ.push((() => {
          aZ.FontFace = pZ
        })), sZ.push(yZ), lp((() => {
          sZ.forEach((ZZ => ZZ()))
        }))
      }(ZZ)));
      const uZ = function(ZZ) {
          const {
            doc: fZ,
            mirror: QZ,
            blockClass: aZ,
            blockSelector: sZ,
            selectionCb: GZ
          } = ZZ;
          let pZ = !0;
          const yZ = lp((() => {
            const ZZ = fZ.getSelection();
            if (!ZZ || pZ && (null == ZZ ? void 0 : ZZ.isCollapsed)) return;
            pZ = ZZ.isCollapsed || !1;
            const yZ = [],
              rZ = ZZ.rangeCount || 0;
            for (let fZ = 0; fZ < rZ; fZ++) {
              const GZ = ZZ.getRangeAt(fZ),
                {
                  startContainer: pZ,
                  startOffset: rZ,
                  endContainer: NZ,
                  endOffset: gZ
                } = GZ;
              Cp(pZ, aZ, sZ, !0) || Cp(NZ, aZ, sZ, !0) || yZ.push({
                start: QZ.getId(pZ),
                startOffset: rZ,
                end: QZ.getId(NZ),
                endOffset: gZ
              })
            }
            GZ({
              PC: yZ
            })
          }));
          return yZ(), ap("selectionchange", yZ)
        }(ZZ),
        qZ = function(ZZ) {
          let {
            doc: fZ,
            customElementCb: QZ
          } = ZZ;
          const aZ = fZ.defaultView;
          return aZ && aZ.customElements ? fp(aZ.customElements, "define", (function(ZZ) {
            return function(fZ, aZ, sZ) {
              try {
                QZ({
                  define: {
                    name: fZ
                  }
                })
              } catch (GZ) {
                console.warn(`Custom element callback failed for ${fZ}`)
              }
              return ZZ.apply(this, [fZ, aZ, sZ])
            }
          })) : () => {}
        }(ZZ),
        zZ = [];
      for (const hZ of ZZ.plugins) zZ.push(hZ.observer(hZ.callback, QZ, hZ.options));
      return lp((() => {
        xp.forEach((ZZ => ZZ.reset())), null == aZ || aZ.disconnect(), sZ(), GZ(), pZ(), yZ(), rZ(), NZ(), gZ(), IZ(), CZ(), KZ(), vZ(), uZ(), qZ(), zZ.forEach((ZZ => ZZ()))
      }))
    }

    function yy(ZZ) {
      return "undefined" !== typeof window[ZZ]
    }

    function ry(ZZ) {
      return Boolean("undefined" !== typeof window[ZZ] && window[ZZ].prototype && "insertRule" in window[ZZ].prototype && "deleteRule" in window[ZZ].prototype)
    }
    class Ny {
      constructor(ZZ) {
        GZ(this, "iframeIdToRemoteIdMap", new WeakMap), GZ(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ZZ
      }
      getId(ZZ, fZ, QZ, aZ) {
        const sZ = QZ || this.getIdToRemoteIdMap(ZZ),
          GZ = aZ || this.getRemoteIdToIdMap(ZZ);
        let pZ = sZ.get(fZ);
        return pZ || (pZ = this.generateIdFn(), sZ.set(fZ, pZ), GZ.set(pZ, fZ)), pZ
      }
      getIds(ZZ, fZ) {
        const QZ = this.getIdToRemoteIdMap(ZZ),
          aZ = this.getRemoteIdToIdMap(ZZ);
        return fZ.map((fZ => this.getId(ZZ, fZ, QZ, aZ)))
      }
      getRemoteId(ZZ, fZ, QZ) {
        const aZ = QZ || this.getRemoteIdToIdMap(ZZ);
        if ("number" !== typeof fZ) return fZ;
        const sZ = aZ.get(fZ);
        return sZ || -1
      }
      getRemoteIds(ZZ, fZ) {
        const QZ = this.getRemoteIdToIdMap(ZZ);
        return fZ.map((fZ => this.getRemoteId(ZZ, fZ, QZ)))
      }
      reset(ZZ) {
        if (!ZZ) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ZZ), this.iframeRemoteIdToIdMap.delete(ZZ)
      }
      getIdToRemoteIdMap(ZZ) {
        let fZ = this.iframeIdToRemoteIdMap.get(ZZ);
        return fZ || (fZ = new Map, this.iframeIdToRemoteIdMap.set(ZZ, fZ)), fZ
      }
      getRemoteIdToIdMap(ZZ) {
        let fZ = this.iframeRemoteIdToIdMap.get(ZZ);
        return fZ || (fZ = new Map, this.iframeRemoteIdToIdMap.set(ZZ, fZ)), fZ
      }
    }
    class gy {
      constructor(ZZ) {
        GZ(this, "iframes", new WeakMap), GZ(this, "crossOriginIframeMap", new WeakMap), GZ(this, "crossOriginIframeMirror", new Ny(TZ)), GZ(this, "crossOriginIframeStyleMirror"), GZ(this, "crossOriginIframeRootIdMap", new WeakMap), GZ(this, "mirror"), GZ(this, "mutationCb"), GZ(this, "wrappedEmit"), GZ(this, "loadListener"), GZ(this, "stylesheetManager"), GZ(this, "recordCrossOriginIframes"), this.mutationCb = ZZ.mutationCb, this.wrappedEmit = ZZ.wrappedEmit, this.stylesheetManager = ZZ.stylesheetManager, this.recordCrossOriginIframes = ZZ.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Ny(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ZZ.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ZZ) {
        this.iframes.set(ZZ, !0), ZZ.contentWindow && this.crossOriginIframeMap.set(ZZ.contentWindow, ZZ)
      }
      addLoadListener(ZZ) {
        this.loadListener = ZZ
      }
      attachIframe(ZZ, fZ) {
        var QZ, aZ;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ZZ),
            nextId: null,
            node: fZ
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (QZ = ZZ.contentWindow) || QZ.addEventListener("message", this.handleMessage.bind(this))), null == (aZ = this.loadListener) || aZ.call(this, ZZ), ZZ.contentDocument && ZZ.contentDocument.adoptedStyleSheets && ZZ.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ZZ.contentDocument.adoptedStyleSheets, this.mirror.getId(ZZ.contentDocument))
      }
      handleMessage(ZZ) {
        const fZ = ZZ;
        if ("rrweb" !== fZ.data.type || fZ.origin !== fZ.data.origin) return;
        if (!ZZ.source) return;
        const QZ = this.crossOriginIframeMap.get(ZZ.source);
        if (!QZ) return;
        const aZ = this.transformCrossOriginEvent(QZ, fZ.data.event);
        aZ && this.wrappedEmit(aZ, fZ.data.isCheckout)
      }
      transformCrossOriginEvent(ZZ, fZ) {
        var QZ;
        switch (fZ.type) {
          case tp.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ZZ), this.crossOriginIframeStyleMirror.reset(ZZ), this.replaceIdOnNode(fZ.data.node, ZZ);
            const QZ = fZ.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ZZ, QZ), this.patchRootIdOnNode(fZ.data.node, QZ), {
              timestamp: fZ.timestamp,
              type: tp.IncrementalSnapshot,
              data: {
                source: ip.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ZZ),
                  nextId: null,
                  node: fZ.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case tp.Meta:
          case tp.Load:
          case tp.DomContentLoaded:
            return !1;
          case tp.Plugin:
            return fZ;
          case tp.Custom:
            return this.replaceIds(fZ.data.payload, ZZ, ["id", "parentId", "previousId", "nextId"]), fZ;
          case tp.IncrementalSnapshot:
            switch (fZ.data.source) {
              case ip.Mutation:
                return fZ.data.adds.forEach((fZ => {
                  this.replaceIds(fZ, ZZ, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(fZ.node, ZZ);
                  const QZ = this.crossOriginIframeRootIdMap.get(ZZ);
                  QZ && this.patchRootIdOnNode(fZ.node, QZ)
                })), fZ.data.removes.forEach((fZ => {
                  this.replaceIds(fZ, ZZ, ["parentId", "id"])
                })), fZ.data.attributes.forEach((fZ => {
                  this.replaceIds(fZ, ZZ, ["id"])
                })), fZ.data.texts.forEach((fZ => {
                  this.replaceIds(fZ, ZZ, ["id"])
                })), fZ;
              case ip.Drag:
              case ip.TouchMove:
              case ip.MouseMove:
                return fZ.data.positions.forEach((fZ => {
                  this.replaceIds(fZ, ZZ, ["id"])
                })), fZ;
              case ip.ViewportResize:
                return !1;
              case ip.MediaInteraction:
              case ip.MouseInteraction:
              case ip.Scroll:
              case ip.CanvasMutation:
              case ip.Input:
                return this.replaceIds(fZ.data, ZZ, ["id"]), fZ;
              case ip.StyleSheetRule:
              case ip.StyleDeclaration:
                return this.replaceIds(fZ.data, ZZ, ["id"]), this.replaceStyleIds(fZ.data, ZZ, ["styleId"]), fZ;
              case ip.Font:
                return fZ;
              case ip.Selection:
                return fZ.data.PC.forEach((fZ => {
                  this.replaceIds(fZ, ZZ, ["start", "end"])
                })), fZ;
              case ip.AdoptedStyleSheet:
                return this.replaceIds(fZ.data, ZZ, ["id"]), this.replaceStyleIds(fZ.data, ZZ, ["styleIds"]), null == (QZ = fZ.data.styles) || QZ.forEach((fZ => {
                  this.replaceStyleIds(fZ, ZZ, ["styleId"])
                })), fZ
            }
        }
        return !1
      }
      replace(ZZ, fZ, QZ, aZ) {
        for (const sZ of aZ)(Array.isArray(fZ[sZ]) || "number" === typeof fZ[sZ]) && (Array.isArray(fZ[sZ]) ? fZ[sZ] = ZZ.getIds(QZ, fZ[sZ]) : fZ[sZ] = ZZ.getId(QZ, fZ[sZ]));
        return fZ
      }
      replaceIds(ZZ, fZ, QZ) {
        return this.replace(this.crossOriginIframeMirror, ZZ, fZ, QZ)
      }
      replaceStyleIds(ZZ, fZ, QZ) {
        return this.replace(this.crossOriginIframeStyleMirror, ZZ, fZ, QZ)
      }
      replaceIdOnNode(ZZ, fZ) {
        this.replaceIds(ZZ, fZ, ["id", "rootId"]), "childNodes" in ZZ && ZZ.childNodes.forEach((ZZ => {
          this.replaceIdOnNode(ZZ, fZ)
        }))
      }
      patchRootIdOnNode(ZZ, fZ) {
        ZZ.type === Dp.Document || ZZ.rootId || (ZZ.rootId = fZ), "childNodes" in ZZ && ZZ.childNodes.forEach((ZZ => {
          this.patchRootIdOnNode(ZZ, fZ)
        }))
      }
    }
    class Iy {
      constructor(ZZ) {
        GZ(this, "shadowDoms", new WeakSet), GZ(this, "mutationCb"), GZ(this, "scrollCb"), GZ(this, "bypassOptions"), GZ(this, "mirror"), GZ(this, "restoreHandlers", []), this.mutationCb = ZZ.mutationCb, this.scrollCb = ZZ.scrollCb, this.bypassOptions = ZZ.bypassOptions, this.mirror = ZZ.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ZZ, fZ) {
        if (!cZ(ZZ)) return;
        if (this.shadowDoms.has(ZZ)) return;
        this.shadowDoms.add(ZZ);
        const [QZ] = jp({
          ...this.bypassOptions,
          doc: fZ,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ZZ);
        this.restoreHandlers.push((() => QZ.disconnect())), this.restoreHandlers.push(Zy({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ZZ,
          mirror: this.mirror
        })), setTimeout((() => {
          ZZ.adoptedStyleSheets && ZZ.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ZZ.adoptedStyleSheets, this.mirror.getId(Qp.host(ZZ))), this.restoreHandlers.push(Gy({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ZZ))
        }), 0)
      }
      observeAttachShadow(ZZ) {
        ZZ.contentWindow && ZZ.contentDocument && this.patchAttachShadow(ZZ.contentWindow.Element, ZZ.contentDocument)
      }
      patchAttachShadow(ZZ, fZ) {
        const QZ = this;
        this.restoreHandlers.push(fp(ZZ.prototype, "attachShadow", (function(ZZ) {
          return function(aZ) {
            const sZ = ZZ.call(this, aZ),
              GZ = Qp.shadowRoot(this);
            return GZ && Ep(this) && QZ.addShadowRoot(GZ, fZ), sZ
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ZZ => {
          try {
            ZZ()
          } catch (fZ) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Cy = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ky = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), vy = 0; vy < 64; vy++) Ky[Cy.charCodeAt(vy)] = vy;
    const uy = new Map;
    const qy = (ZZ, fZ, QZ) => {
      if (!ZZ || !oy(ZZ, fZ) && "object" !== typeof ZZ) return;
      const aZ = function(ZZ, fZ) {
        let QZ = uy.get(ZZ);
        return QZ || (QZ = new Map, uy.set(ZZ, QZ)), QZ.has(fZ) || QZ.set(fZ, []), QZ.get(fZ)
      }(QZ, ZZ.constructor.name);
      let sZ = aZ.indexOf(ZZ);
      return -1 === sZ && (sZ = aZ.length, aZ.push(ZZ)), sZ
    };

    function zy(ZZ, fZ, QZ) {
      if (ZZ instanceof Array) return ZZ.map((ZZ => zy(ZZ, fZ, QZ)));
      if (null === ZZ) return ZZ;
      if (ZZ instanceof Float32Array || ZZ instanceof Float64Array || ZZ instanceof Int32Array || ZZ instanceof Uint32Array || ZZ instanceof Uint8Array || ZZ instanceof Uint16Array || ZZ instanceof Int16Array || ZZ instanceof Int8Array || ZZ instanceof Uint8ClampedArray) {
        return {
          rr_type: ZZ.constructor.name,
          args: [Object.values(ZZ)]
        }
      }
      if (ZZ instanceof ArrayBuffer) {
        return {
          rr_type: ZZ.constructor.name,
          base64: function(ZZ) {
            var fZ, QZ = new Uint8Array(ZZ),
              aZ = QZ.length,
              sZ = "";
            for (fZ = 0; fZ < aZ; fZ += 3) sZ += Cy[QZ[fZ] >> 2], sZ += Cy[(3 & QZ[fZ]) << 4 | QZ[fZ + 1] >> 4], sZ += Cy[(15 & QZ[fZ + 1]) << 2 | QZ[fZ + 2] >> 6], sZ += Cy[63 & QZ[fZ + 2]];
            return aZ % 3 === 2 ? sZ = sZ.substring(0, sZ.length - 1) + "=" : aZ % 3 === 1 && (sZ = sZ.substring(0, sZ.length - 2) + "=="), sZ
          }(ZZ)
        }
      }
      if (ZZ instanceof DataView) {
        return {
          rr_type: ZZ.constructor.name,
          args: [zy(ZZ.buffer, fZ, QZ), ZZ.byteOffset, ZZ.byteLength]
        }
      }
      if (ZZ instanceof HTMLImageElement) {
        const fZ = ZZ.constructor.name,
          {
            src: QZ
          } = ZZ;
        return {
          rr_type: fZ,
          src: QZ
        }
      }
      if (ZZ instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: ZZ.toDataURL()
        }
      }
      if (ZZ instanceof ImageData) {
        return {
          rr_type: ZZ.constructor.name,
          args: [zy(ZZ.data, fZ, QZ), ZZ.width, ZZ.height]
        }
      }
      if (oy(ZZ, fZ) || "object" === typeof ZZ) {
        return {
          rr_type: ZZ.constructor.name,
          index: qy(ZZ, fZ, QZ)
        }
      }
      return ZZ
    }
    const hy = (ZZ, fZ, QZ) => ZZ.map((ZZ => zy(ZZ, fZ, QZ))),
      oy = (ZZ, fZ) => {
        const QZ = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ZZ => "function" === typeof fZ[ZZ]));
        return Boolean(QZ.find((QZ => ZZ instanceof fZ[QZ])))
      };

    function ny(ZZ, fZ, QZ, aZ) {
      const sZ = [];
      try {
        const GZ = fp(ZZ.HTMLCanvasElement.prototype, "getContext", (function(ZZ) {
          return function(sZ) {
            for (var GZ = arguments.length, pZ = new Array(GZ > 1 ? GZ - 1 : 0), yZ = 1; yZ < GZ; yZ++) pZ[yZ - 1] = arguments[yZ];
            if (!Cp(this, fZ, QZ, !0)) {
              const ZZ = function(ZZ) {
                return "experimental-webgl" === ZZ ? "webgl" : ZZ
              }(sZ);
              if ("__context" in this || (this.__context = ZZ), aZ && ["webgl", "webgl2"].includes(ZZ))
                if (pZ[0] && "object" === typeof pZ[0]) {
                  const ZZ = pZ[0];
                  ZZ.preserveDrawingBuffer || (ZZ.preserveDrawingBuffer = !0)
                } else pZ.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ZZ.apply(this, [sZ, ...pZ])
          }
        }));
        sZ.push(GZ)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        sZ.forEach((ZZ => ZZ()))
      }
    }

    function Jy(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = [],
        yZ = Object.getOwnPropertyNames(ZZ);
      for (const rZ of yZ)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(rZ)) try {
          if ("function" !== typeof ZZ[rZ]) continue;
          const yZ = fp(ZZ, rZ, (function(ZZ) {
            return function() {
              for (var pZ = arguments.length, yZ = new Array(pZ), NZ = 0; NZ < pZ; NZ++) yZ[NZ] = arguments[NZ];
              const gZ = ZZ.apply(this, yZ);
              if (qy(gZ, GZ, this), "tagName" in this.canvas && !Cp(this.canvas, aZ, sZ, !0)) {
                const ZZ = hy(yZ, GZ, this),
                  aZ = {
                    type: fZ,
                    property: rZ,
                    args: ZZ
                  };
                QZ(this.canvas, aZ)
              }
              return gZ
            }
          }));
          pZ.push(yZ)
        } catch {
          const aZ = yp(ZZ, rZ, {
            set(ZZ) {
              QZ(this.canvas, {
                type: fZ,
                property: rZ,
                args: [ZZ],
                setter: !0
              })
            }
          });
          pZ.push(aZ)
        }
      return pZ
    }
    const cy = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      by = "undefined" !== typeof self && self.Blob && new Blob([cy], {
        type: "text/javascript;charset=utf-8"
      });

    function Ay(ZZ) {
      let fZ;
      try {
        if (fZ = by && (self.URL || self.webkitURL).createObjectURL(by), !fZ) throw "";
        const QZ = new Worker(fZ, {
          name: null == ZZ ? void 0 : ZZ.name
        });
        return QZ.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(fZ)
        })), QZ
      } catch (QZ) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cy), {
          name: null == ZZ ? void 0 : ZZ.name
        })
      } finally {
        fZ && (self.URL || self.webkitURL).revokeObjectURL(fZ)
      }
    }
    class Wy {
      constructor(ZZ) {
        GZ(this, "pendingCanvasMutations", new Map), GZ(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), GZ(this, "mirror"), GZ(this, "mutationCb"), GZ(this, "resetObservers"), GZ(this, "frozen", !1), GZ(this, "locked", !1), GZ(this, "processMutation", ((ZZ, fZ) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ZZ) || this.pendingCanvasMutations.set(ZZ, []), this.pendingCanvasMutations.get(ZZ).push(fZ)
        }));
        const {
          sampling: fZ = "all",
          win: QZ,
          blockClass: aZ,
          blockSelector: sZ,
          recordCanvas: pZ,
          dataURLOptions: yZ
        } = ZZ;
        this.mutationCb = ZZ.mutationCb, this.mirror = ZZ.mirror, pZ && "all" === fZ && this.initCanvasMutationObserver(QZ, aZ, sZ), pZ && "number" === typeof fZ && this.initCanvasFPSObserver(fZ, QZ, aZ, sZ, {
          dataURLOptions: yZ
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
      initCanvasFPSObserver(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = ny(fZ, QZ, aZ, !0),
          pZ = new Map,
          yZ = new Ay;
        yZ.onmessage = ZZ => {
          const {
            id: fZ
          } = ZZ.data;
          if (pZ.set(fZ, !1), !("base64" in ZZ.data)) return;
          const {
            base64: QZ,
            type: aZ,
            width: sZ,
            height: GZ
          } = ZZ.data;
          this.mutationCb({
            id: fZ,
            type: Up["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, sZ, GZ]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: QZ
                  }],
                  type: aZ
                }]
              }, 0, 0]
            }]
          })
        };
        const rZ = 1e3 / ZZ;
        let NZ, gZ = 0;
        const IZ = ZZ => {
          gZ && ZZ - gZ < rZ || (gZ = ZZ, (() => {
            const ZZ = [];
            return fZ.document.querySelectorAll("canvas").forEach((fZ => {
              Cp(fZ, QZ, aZ, !0) || ZZ.push(fZ)
            })), ZZ
          })().forEach((async ZZ => {
            var fZ;
            const QZ = this.mirror.getId(ZZ);
            if (pZ.get(QZ)) return;
            if (0 === ZZ.width || 0 === ZZ.height) return;
            if (pZ.set(QZ, !0), ["webgl", "webgl2"].includes(ZZ.__context)) {
              const QZ = ZZ.getContext(ZZ.__context);
              !1 === (null == (fZ = null == QZ ? void 0 : QZ.getContextAttributes()) ? void 0 : fZ.preserveDrawingBuffer) && QZ.clear(QZ.COLOR_BUFFER_BIT)
            }
            const aZ = await createImageBitmap(ZZ);
            yZ.postMessage({
              id: QZ,
              bitmap: aZ,
              width: ZZ.width,
              height: ZZ.height,
              dataURLOptions: sZ.dataURLOptions
            }, [aZ])
          }))), NZ = requestAnimationFrame(IZ)
        };
        NZ = requestAnimationFrame(IZ), this.resetObservers = () => {
          GZ(), cancelAnimationFrame(NZ)
        }
      }
      initCanvasMutationObserver(ZZ, fZ, QZ) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const aZ = ny(ZZ, fZ, QZ, !1),
          sZ = function(ZZ, fZ, QZ, aZ) {
            const sZ = [],
              GZ = Object.getOwnPropertyNames(fZ.CanvasRenderingContext2D.prototype);
            for (const pZ of GZ) try {
              if ("function" !== typeof fZ.CanvasRenderingContext2D.prototype[pZ]) continue;
              const GZ = fp(fZ.CanvasRenderingContext2D.prototype, pZ, (function(sZ) {
                return function() {
                  for (var GZ = arguments.length, yZ = new Array(GZ), rZ = 0; rZ < GZ; rZ++) yZ[rZ] = arguments[rZ];
                  return Cp(this.canvas, QZ, aZ, !0) || setTimeout((() => {
                    const QZ = hy(yZ, fZ, this);
                    ZZ(this.canvas, {
                      type: Up["2D"],
                      property: pZ,
                      args: QZ
                    })
                  }), 0), sZ.apply(this, yZ)
                }
              }));
              sZ.push(GZ)
            } catch {
              const QZ = yp(fZ.CanvasRenderingContext2D.prototype, pZ, {
                set(fZ) {
                  ZZ(this.canvas, {
                    type: Up["2D"],
                    property: pZ,
                    args: [fZ],
                    setter: !0
                  })
                }
              });
              sZ.push(QZ)
            }
            return () => {
              sZ.forEach((ZZ => ZZ()))
            }
          }(this.processMutation.bind(this), ZZ, fZ, QZ),
          GZ = function(ZZ, fZ, QZ, aZ) {
            const sZ = [];
            return "undefined" !== typeof fZ.WebGLRenderingContext && sZ.push(...Jy(fZ.WebGLRenderingContext.prototype, Up.WebGL, ZZ, QZ, aZ, fZ)), "undefined" !== typeof fZ.WebGL2RenderingContext && sZ.push(...Jy(fZ.WebGL2RenderingContext.prototype, Up.WebGL2, ZZ, QZ, aZ, fZ)), () => {
              sZ.forEach((ZZ => ZZ()))
            }
          }(this.processMutation.bind(this), ZZ, fZ, QZ);
        this.resetObservers = () => {
          aZ(), sZ(), GZ()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ZZ = fZ => {
          this.rafStamps.latestId = fZ, requestAnimationFrame(ZZ)
        };
        requestAnimationFrame(ZZ)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ZZ, fZ) => {
          const QZ = this.mirror.getId(fZ);
          this.flushPendingCanvasMutationFor(fZ, QZ)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ZZ, fZ) {
        if (this.frozen || this.locked) return;
        const QZ = this.pendingCanvasMutations.get(ZZ);
        if (!QZ || -1 === fZ) return;
        const aZ = QZ.map((ZZ => {
            const {
              type: fZ,
              ...QZ
            } = ZZ;
            return QZ
          })),
          {
            type: sZ
          } = QZ[0];
        this.mutationCb({
          id: fZ,
          type: sZ,
          commands: aZ
        }), this.pendingCanvasMutations.delete(ZZ)
      }
    }
    class Sy {
      constructor(ZZ) {
        GZ(this, "trackedLinkElements", new WeakSet), GZ(this, "mutationCb"), GZ(this, "adoptedStyleSheetCb"), GZ(this, "styleMirror", new ep), this.mutationCb = ZZ.mutationCb, this.adoptedStyleSheetCb = ZZ.adoptedStyleSheetCb
      }
      attachLinkElement(ZZ, fZ) {
        "_cssText" in fZ.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: fZ.id,
            attributes: fZ.attributes
          }]
        }), this.trackLinkElement(ZZ)
      }
      trackLinkElement(ZZ) {
        this.trackedLinkElements.has(ZZ) || (this.trackedLinkElements.add(ZZ), this.trackStylesheetInLinkElement(ZZ))
      }
      adoptStyleSheets(ZZ, fZ) {
        if (0 === ZZ.length) return;
        const QZ = {
            id: fZ,
            styleIds: []
          },
          aZ = [];
        for (const sZ of ZZ) {
          let ZZ;
          this.styleMirror.has(sZ) ? ZZ = this.styleMirror.getId(sZ) : (ZZ = this.styleMirror.add(sZ), aZ.push({
            styleId: ZZ,
            rules: Array.from(sZ.rules || CSSRule, ((ZZ, fZ) => ({
              rule: AZ(ZZ, sZ.href),
              index: fZ
            })))
          })), QZ.styleIds.push(ZZ)
        }
        aZ.length > 0 && (QZ.styles = aZ), this.adoptedStyleSheetCb(QZ)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ZZ) {}
    }
    class Ly {
      constructor() {
        GZ(this, "nodeMap", new WeakMap), GZ(this, "active", !1)
      }
      inOtherBuffer(ZZ, fZ) {
        const QZ = this.nodeMap.get(ZZ);
        return QZ && Array.from(QZ).some((ZZ => ZZ !== fZ))
      }
      add(ZZ, fZ) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ZZ, (this.nodeMap.get(ZZ) || new Set).add(fZ))
      }
      destroy() {}
    }
    let ey, My, Xy, dy = !1;
    try {
      if (2 !== Array.from([1], (ZZ => 2 * ZZ))[0]) {
        const ZZ = document.createElement("iframe");
        document.body.appendChild(ZZ), Array.from = (null == (aZ = ZZ.contentWindow) ? void 0 : aZ.Array.from) || Array.from, document.body.removeChild(ZZ)
      }
    } catch (zr) {
      console.debug("Unable to override Array.from", zr)
    }
    const Ey = SZ();

    function ty() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: fZ,
        checkoutEveryNms: QZ,
        checkoutEveryNth: aZ,
        blockClass: sZ = "rr-block",
        blockSelector: GZ = null,
        ignoreClass: pZ = "rr-ignore",
        ignoreSelector: yZ = null,
        maskTextClass: rZ = "rr-mask",
        maskTextSelector: NZ = null,
        inlineStylesheet: gZ = !0,
        maskAllInputs: IZ,
        maskInputOptions: CZ,
        slimDOMOptions: KZ,
        maskInputFn: vZ,
        maskTextFn: uZ,
        hooks: qZ,
        packFn: zZ,
        sampling: hZ = {},
        dataURLOptions: oZ = {},
        mousemoveWait: nZ,
        recordDOM: JZ = !0,
        recordCanvas: cZ = !1,
        recordCrossOriginIframes: bZ = !1,
        recordAfter: AZ = ("DOMContentLoaded" === ZZ.recordAfter ? ZZ.recordAfter : "load"),
        userTriggeredOnInput: SZ = !1,
        collectFonts: LZ = !1,
        inlineImages: eZ = !1,
        plugins: MZ,
        keepIframeSrcFn: XZ = () => !1,
        ignoreCSSAttributes: dZ = new Set([]),
        errorHandler: EZ
      } = ZZ;
      mp = EZ;
      const tZ = !bZ || window.parent === window;
      let iZ = !1;
      if (!tZ) try {
        window.parent.document && (iZ = !1)
      } catch (lZ) {
        iZ = !0
      }
      if (tZ && !fZ) throw new Error("emit function is required");
      if (!tZ && !iZ) return () => {};
      void 0 !== nZ && void 0 === hZ.mousemove && (hZ.mousemove = nZ), Ey.reset();
      const HZ = !0 === IZ ? {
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
        } : void 0 !== CZ ? CZ : {
          password: !0
        },
        PZ = yf(KZ);
      let UZ;
      hp();
      let kZ = 0;
      const VZ = ZZ => {
        for (const fZ of MZ || []) fZ.eventProcessor && (ZZ = fZ.eventProcessor(ZZ));
        return zZ && !iZ && (ZZ = zZ(ZZ)), ZZ
      };
      ey = (ZZ, sZ) => {
        var GZ;
        const pZ = ZZ;
        if (pZ.timestamp = Zp(), !(null == (GZ = xp[0]) ? void 0 : GZ.isFrozen()) || pZ.type === tp.FullSnapshot || pZ.type === tp.IncrementalSnapshot && pZ.data.source === ip.Mutation || xp.forEach((ZZ => ZZ.unfreeze())), tZ) null == fZ || fZ(VZ(pZ), sZ);
        else if (iZ) {
          const ZZ = {
            type: "rrweb",
            event: VZ(pZ),
            origin: window.location.origin,
            isCheckout: sZ
          };
          window.parent.postMessage(ZZ, "*")
        }
        if (pZ.type === tp.FullSnapshot) UZ = pZ, kZ = 0;
        else if (pZ.type === tp.IncrementalSnapshot) {
          if (pZ.data.source === ip.Mutation && pZ.data.isAttachIframe) return;
          kZ++;
          const ZZ = aZ && kZ >= aZ,
            fZ = QZ && pZ.timestamp - UZ.timestamp > QZ;
          (ZZ || fZ) && My(!0)
        }
      };
      const DZ = ZZ => {
          ey({
            type: tp.IncrementalSnapshot,
            data: {
              source: ip.Mutation,
              ...ZZ
            }
          })
        },
        YZ = ZZ => ey({
          type: tp.IncrementalSnapshot,
          data: {
            source: ip.Scroll,
            ...ZZ
          }
        }),
        OZ = ZZ => ey({
          type: tp.IncrementalSnapshot,
          data: {
            source: ip.CanvasMutation,
            ...ZZ
          }
        }),
        FZ = new Sy({
          mutationCb: DZ,
          adoptedStyleSheetCb: ZZ => ey({
            type: tp.IncrementalSnapshot,
            data: {
              source: ip.AdoptedStyleSheet,
              ...ZZ
            }
          })
        }),
        TZ = new gy({
          mirror: Ey,
          mutationCb: DZ,
          stylesheetManager: FZ,
          recordCrossOriginIframes: bZ,
          wrappedEmit: ey
        });
      for (const WZ of MZ || []) WZ.getMirror && WZ.getMirror({
        nodeMirror: Ey,
        crossOriginIframeMirror: TZ.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: TZ.crossOriginIframeStyleMirror
      });
      const RZ = new Ly;
      Xy = new Wy({
        recordCanvas: cZ,
        mutationCb: OZ,
        win: window,
        blockClass: sZ,
        blockSelector: GZ,
        mirror: Ey,
        sampling: hZ.canvas,
        dataURLOptions: oZ
      });
      const mZ = new Iy({
        mutationCb: DZ,
        scrollCb: YZ,
        bypassOptions: {
          blockClass: sZ,
          blockSelector: GZ,
          maskTextClass: rZ,
          maskTextSelector: NZ,
          inlineStylesheet: gZ,
          maskInputOptions: HZ,
          dataURLOptions: oZ,
          maskTextFn: uZ,
          maskInputFn: vZ,
          recordCanvas: cZ,
          inlineImages: eZ,
          sampling: hZ,
          slimDOMOptions: PZ,
          iframeManager: TZ,
          stylesheetManager: FZ,
          canvasManager: Xy,
          keepIframeSrcFn: XZ,
          processedNodeManager: RZ
        },
        mirror: Ey
      });
      My = function() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!JZ) return;
        ey({
          type: tp.Meta,
          data: {
            href: window.location.href,
            width: gp(),
            height: Np()
          }
        }, ZZ), FZ.reset(), mZ.init(), xp.forEach((ZZ => ZZ.lock()));
        const fZ = function(ZZ, fZ) {
          const {
            mirror: QZ = new WZ,
            blockClass: aZ = "rr-block",
            blockSelector: sZ = null,
            maskTextClass: GZ = "rr-mask",
            maskTextSelector: pZ = null,
            inlineStylesheet: yZ = !0,
            inlineImages: rZ = !1,
            recordCanvas: NZ = !1,
            maskAllInputs: gZ = !1,
            maskTextFn: IZ,
            maskInputFn: CZ,
            slimDOM: KZ = !1,
            dataURLOptions: vZ,
            preserveWhiteSpace: uZ,
            onSerialize: qZ,
            onIframeLoad: zZ,
            iframeLoadTimeout: hZ,
            onStylesheetLoad: oZ,
            stylesheetLoadTimeout: nZ,
            keepIframeSrcFn: JZ = () => !1
          } = fZ;
          return rf(ZZ, {
            doc: ZZ,
            mirror: QZ,
            blockClass: aZ,
            blockSelector: sZ,
            maskTextClass: GZ,
            maskTextSelector: pZ,
            skipChild: !1,
            inlineStylesheet: yZ,
            maskInputOptions: !0 === gZ ? {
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
            } : !1 === gZ ? {
              password: !0
            } : gZ,
            maskTextFn: IZ,
            maskInputFn: CZ,
            slimDOMOptions: yf(KZ),
            dataURLOptions: vZ,
            inlineImages: rZ,
            recordCanvas: NZ,
            preserveWhiteSpace: uZ,
            onSerialize: qZ,
            onIframeLoad: zZ,
            iframeLoadTimeout: hZ,
            onStylesheetLoad: oZ,
            stylesheetLoadTimeout: nZ,
            keepIframeSrcFn: JZ,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Ey,
          blockClass: sZ,
          blockSelector: GZ,
          maskTextClass: rZ,
          maskTextSelector: NZ,
          inlineStylesheet: gZ,
          maskAllInputs: HZ,
          maskTextFn: uZ,
          maskInputFn: vZ,
          slimDOM: PZ,
          dataURLOptions: oZ,
          recordCanvas: cZ,
          inlineImages: eZ,
          onSerialize: ZZ => {
            Jp(ZZ, Ey) && TZ.addIframe(ZZ), cp(ZZ, Ey) && FZ.trackLinkElement(ZZ), Ap(ZZ) && mZ.addShadowRoot(Qp.shadowRoot(ZZ), document)
          },
          onIframeLoad: (ZZ, fZ) => {
            TZ.attachIframe(ZZ, fZ), mZ.observeAttachShadow(ZZ)
          },
          onStylesheetLoad: (ZZ, fZ) => {
            FZ.attachLinkElement(ZZ, fZ)
          },
          keepIframeSrcFn: XZ
        });
        if (!fZ) return console.warn("Failed to snapshot the document");
        ey({
          type: tp.FullSnapshot,
          data: {
            node: fZ,
            initialOffset: rp(window)
          }
        }, ZZ), xp.forEach((ZZ => ZZ.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && FZ.adoptStyleSheets(document.adoptedStyleSheets, Ey.getId(document))
      };
      try {
        const ZZ = [],
          fZ = ZZ => {
            var fZ;
            return lp(py)({
              mutationCb: DZ,
              mousemoveCb: (ZZ, fZ) => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: fZ,
                  positions: ZZ
                }
              }),
              mouseInteractionCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.MouseInteraction,
                  ...ZZ
                }
              }),
              scrollCb: YZ,
              viewportResizeCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.ViewportResize,
                  ...ZZ
                }
              }),
              inputCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.Input,
                  ...ZZ
                }
              }),
              mediaInteractionCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.MediaInteraction,
                  ...ZZ
                }
              }),
              styleSheetRuleCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.StyleSheetRule,
                  ...ZZ
                }
              }),
              styleDeclarationCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.StyleDeclaration,
                  ...ZZ
                }
              }),
              canvasMutationCb: OZ,
              fontCb: ZZ => ey({
                type: tp.IncrementalSnapshot,
                data: {
                  source: ip.Font,
                  ...ZZ
                }
              }),
              selectionCb: ZZ => {
                ey({
                  type: tp.IncrementalSnapshot,
                  data: {
                    source: ip.Selection,
                    ...ZZ
                  }
                })
              },
              customElementCb: ZZ => {
                ey({
                  type: tp.IncrementalSnapshot,
                  data: {
                    source: ip.CustomElement,
                    ...ZZ
                  }
                })
              },
              blockClass: sZ,
              ignoreClass: pZ,
              ignoreSelector: yZ,
              maskTextClass: rZ,
              maskTextSelector: NZ,
              maskInputOptions: HZ,
              inlineStylesheet: gZ,
              sampling: hZ,
              recordDOM: JZ,
              recordCanvas: cZ,
              inlineImages: eZ,
              userTriggeredOnInput: SZ,
              collectFonts: LZ,
              doc: ZZ,
              maskInputFn: vZ,
              maskTextFn: uZ,
              keepIframeSrcFn: XZ,
              blockSelector: GZ,
              slimDOMOptions: PZ,
              dataURLOptions: oZ,
              mirror: Ey,
              iframeManager: TZ,
              stylesheetManager: FZ,
              shadowDomManager: mZ,
              processedNodeManager: RZ,
              canvasManager: Xy,
              ignoreCSSAttributes: dZ,
              plugins: (null == (fZ = null == MZ ? void 0 : MZ.filter((ZZ => ZZ.observer))) ? void 0 : fZ.map((ZZ => ({
                observer: ZZ.observer,
                options: ZZ.options,
                callback: fZ => ey({
                  type: tp.Plugin,
                  data: {
                    plugin: ZZ.name,
                    payload: fZ
                  }
                })
              })))) || []
            }, qZ)
          };
        TZ.addLoadListener((QZ => {
          try {
            ZZ.push(fZ(QZ.contentDocument))
          } catch (aZ) {
            console.warn(aZ)
          }
        }));
        const QZ = () => {
          My(), ZZ.push(fZ(document)), dy = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? QZ() : (ZZ.push(ap("DOMContentLoaded", (() => {
          ey({
            type: tp.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === AZ && QZ()
        }))), ZZ.push(ap("load", (() => {
          ey({
            type: tp.Load,
            data: {}
          }), "load" === AZ && QZ()
        }), window))), () => {
          ZZ.forEach((ZZ => {
            try {
              ZZ()
            } catch (fZ) {
              String(fZ).toLowerCase().includes("cross-origin") || console.warn(fZ)
            }
          })), RZ.destroy(), dy = !1, mp = void 0
        }
      } catch (xZ) {
        console.warn(xZ)
      }
    }

    function iy() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in fZ.documentElement.style && !0 !== ZZ.__forceSmoothScrollPolyfill__) return;
      const QZ = ZZ.HTMLElement || ZZ.Element,
        aZ = {
          scroll: ZZ.scroll || ZZ.scrollTo,
          scrollBy: ZZ.scrollBy,
          elementScroll: QZ.prototype.scroll || yZ,
          scrollIntoView: QZ.prototype.scrollIntoView
        },
        sZ = ZZ.performance && ZZ.performance.now ? ZZ.performance.now.bind(ZZ.performance) : Date.now;
      const GZ = (pZ = ZZ.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(pZ) ? 1 : 0);
      var pZ;

      function yZ(ZZ, fZ) {
        this.scrollLeft = ZZ, this.scrollTop = fZ
      }

      function rZ(ZZ) {
        if (null === ZZ || "object" !== typeof ZZ || void 0 === ZZ.behavior || "auto" === ZZ.behavior || "instant" === ZZ.behavior) return !0;
        if ("object" === typeof ZZ && "smooth" === ZZ.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ZZ.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function NZ(ZZ, fZ) {
        return "Y" === fZ ? ZZ.clientHeight + GZ < ZZ.scrollHeight : "X" === fZ ? ZZ.clientWidth + GZ < ZZ.scrollWidth : void 0
      }

      function gZ(fZ, QZ) {
        const aZ = ZZ.getComputedStyle(fZ, null)["overflow" + QZ];
        return "auto" === aZ || "scroll" === aZ
      }

      function IZ(ZZ) {
        const fZ = NZ(ZZ, "Y") && gZ(ZZ, "Y"),
          QZ = NZ(ZZ, "X") && gZ(ZZ, "X");
        return fZ || QZ
      }

      function CZ(fZ) {
        let QZ, aZ, GZ, pZ = (sZ() - fZ.startTime) / 468;
        var yZ;
        pZ = pZ > 1 ? 1 : pZ, yZ = pZ, QZ = .5 * (1 - Math.cos(Math.PI * yZ)), aZ = fZ.startX + (fZ.x - fZ.startX) * QZ, GZ = fZ.startY + (fZ.y - fZ.startY) * QZ, fZ.method.call(fZ.scrollable, aZ, GZ), aZ === fZ.x && GZ === fZ.y || ZZ.requestAnimationFrame(CZ.bind(ZZ, fZ))
      }

      function KZ(QZ, GZ, pZ) {
        let rZ, NZ, gZ, IZ;
        const KZ = sZ();
        QZ === fZ.body ? (rZ = ZZ, NZ = ZZ.scrollX || ZZ.pageXOffset, gZ = ZZ.scrollY || ZZ.pageYOffset, IZ = aZ.scroll) : (rZ = QZ, NZ = QZ.scrollLeft, gZ = QZ.scrollTop, IZ = yZ), CZ({
          scrollable: rZ,
          method: IZ,
          startTime: KZ,
          startX: NZ,
          startY: gZ,
          x: GZ,
          y: pZ
        })
      }
      ZZ.scroll = ZZ.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== rZ(arguments[0]) ? KZ.call(ZZ, fZ.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ZZ.scrollX || ZZ.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ZZ.scrollY || ZZ.pageYOffset) : aZ.scroll.call(ZZ, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ZZ.scrollX || ZZ.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ZZ.scrollY || ZZ.pageYOffset))
      }, ZZ.scrollBy = function() {
        void 0 !== arguments[0] && (rZ(arguments[0]) ? aZ.scrollBy.call(ZZ, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : KZ.call(ZZ, fZ.body, ~~arguments[0].left + (ZZ.scrollX || ZZ.pageXOffset), ~~arguments[0].top + (ZZ.scrollY || ZZ.pageYOffset)))
      }, QZ.prototype.scroll = QZ.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === rZ(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void aZ.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ZZ = arguments[0].left,
          fZ = arguments[0].top;
        KZ.call(this, this, "undefined" === typeof ZZ ? this.scrollLeft : ~~ZZ, "undefined" === typeof fZ ? this.scrollTop : ~~fZ)
      }, QZ.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== rZ(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : aZ.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, QZ.prototype.scrollIntoView = function() {
        if (!0 === rZ(arguments[0])) return void aZ.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const QZ = function(ZZ) {
            for (; ZZ !== fZ.body && !1 === IZ(ZZ);) ZZ = ZZ.parentNode || ZZ.host;
            return ZZ
          }(this),
          sZ = QZ.getBoundingClientRect(),
          GZ = this.getBoundingClientRect();
        QZ !== fZ.body ? (KZ.call(this, QZ, QZ.scrollLeft + GZ.left - sZ.left, QZ.scrollTop + GZ.top - sZ.top), "fixed" !== ZZ.getComputedStyle(QZ).position && ZZ.scrollBy({
          left: sZ.left,
          top: sZ.top,
          behavior: "smooth"
        })) : ZZ.scrollBy({
          left: GZ.left,
          top: GZ.top,
          behavior: "smooth"
        })
      }
    }
    ty.addCustomEvent = (ZZ, fZ) => {
      if (!dy) throw new Error("please add custom event after start recording");
      ey({
        type: tp.Custom,
        data: {
          tag: ZZ,
          payload: fZ
        }
      })
    }, ty.freezePage = () => {
      xp.forEach((ZZ => ZZ.freeze()))
    }, ty.takeFullSnapshot = ZZ => {
      if (!dy) throw new Error("please take full snapshot after start recording");
      My(ZZ)
    }, ty.mirror = Ey;
    class Hy {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          fZ = arguments.length > 1 ? arguments[1] : void 0;
        GZ(this, "timeOffset", 0), GZ(this, "speed"), GZ(this, "actions"), GZ(this, "raf", null), GZ(this, "lastTimestamp"), this.actions = ZZ, this.speed = fZ.speed
      }
      addAction(ZZ) {
        const fZ = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ZZ.delay) this.actions.push(ZZ);
        else {
          const fZ = this.findActionIndex(ZZ);
          this.actions.splice(fZ, 0, ZZ)
        }
        fZ && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ZZ = performance.now();
        for (this.timeOffset += (ZZ - this.lastTimestamp) * this.speed, this.lastTimestamp = ZZ; this.actions.length;) {
          const ZZ = this.actions[0];
          if (!(this.timeOffset >= ZZ.delay)) break;
          this.actions.shift(), ZZ.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ZZ) {
        this.speed = ZZ
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ZZ) {
        let fZ = 0,
          QZ = this.actions.length - 1;
        for (; fZ <= QZ;) {
          const aZ = Math.floor((fZ + QZ) / 2);
          if (this.actions[aZ].delay < ZZ.delay) fZ = aZ + 1;
          else {
            if (!(this.actions[aZ].delay > ZZ.delay)) return aZ + 1;
            QZ = aZ - 1
          }
        }
        return fZ
      }
    }

    function Py(ZZ, fZ) {
      if (ZZ.type === tp.IncrementalSnapshot && ZZ.data.source === ip.MouseMove && ZZ.data.positions && ZZ.data.positions.length) {
        const QZ = ZZ.data.positions[0].timeOffset,
          aZ = ZZ.timestamp + QZ;
        return ZZ.delay = aZ - fZ, aZ - fZ
      }
      return ZZ.delay = ZZ.timestamp - fZ, ZZ.delay
    }

    function Uy(ZZ, fZ) {
      var QZ = "function" == typeof Symbol && ZZ[Symbol.iterator];
      if (!QZ) return ZZ;
      var aZ, sZ, GZ = QZ.call(ZZ),
        pZ = [];
      try {
        for (;
          (void 0 === fZ || fZ-- > 0) && !(aZ = GZ.next()).done;) pZ.push(aZ.value)
      } catch (yZ) {
        sZ = {
          error: yZ
        }
      } finally {
        try {
          aZ && !aZ.done && (QZ = GZ.return) && QZ.call(GZ)
        } finally {
          if (sZ) throw sZ.error
        }
      }
      return pZ
    }
    var ky, Vy;
    (Vy = ky || (ky = {}))[Vy.NotStarted = 0] = "NotStarted", Vy[Vy.Running = 1] = "Running", Vy[Vy.Stopped = 2] = "Stopped";
    var Dy = {
      type: "xstate.init"
    };

    function Yy(ZZ) {
      return void 0 === ZZ ? [] : [].concat(ZZ)
    }

    function Oy(ZZ) {
      return {
        type: "xstate.assign",
        assignment: ZZ
      }
    }

    function Fy(ZZ, fZ) {
      return "string" == typeof(ZZ = "string" == typeof ZZ && fZ && fZ[ZZ] ? fZ[ZZ] : ZZ) ? {
        type: ZZ
      } : "function" == typeof ZZ ? {
        type: ZZ.name,
        exec: ZZ
      } : ZZ
    }

    function Ty(ZZ) {
      return function(fZ) {
        return ZZ === fZ
      }
    }

    function Ry(ZZ) {
      return "string" == typeof ZZ ? {
        type: ZZ
      } : ZZ
    }

    function my(ZZ, fZ) {
      return {
        value: ZZ,
        context: fZ,
        actions: [],
        changed: !1,
        matches: Ty(ZZ)
      }
    }

    function ly(ZZ, fZ, QZ) {
      var aZ = fZ,
        sZ = !1;
      return [ZZ.filter((function(ZZ) {
        if ("xstate.assign" === ZZ.type) {
          sZ = !0;
          var fZ = Object.assign({}, aZ);
          return "function" == typeof ZZ.assignment ? fZ = ZZ.assignment(aZ, QZ) : Object.keys(ZZ.assignment).forEach((function(sZ) {
            fZ[sZ] = "function" == typeof ZZ.assignment[sZ] ? ZZ.assignment[sZ](aZ, QZ) : ZZ.assignment[sZ]
          })), aZ = fZ, !1
        }
        return !0
      })), aZ, sZ]
    }

    function xy(ZZ, fZ) {
      void 0 === fZ && (fZ = {});
      var QZ = Uy(ly(Yy(ZZ.states[ZZ.initial].entry).map((function(ZZ) {
          return Fy(ZZ, fZ.actions)
        })), ZZ.context, Dy), 2),
        aZ = QZ[0],
        sZ = QZ[1],
        GZ = {
          config: ZZ,
          _options: fZ,
          initialState: {
            value: ZZ.initial,
            actions: aZ,
            context: sZ,
            matches: Ty(ZZ.initial)
          },
          transition: function(fZ, QZ) {
            var aZ, sZ, pZ = "string" == typeof fZ ? {
                value: fZ,
                context: ZZ.context
              } : fZ,
              yZ = pZ.value,
              rZ = pZ.context,
              NZ = Ry(QZ),
              gZ = ZZ.states[yZ];
            if (gZ.on) {
              var IZ = Yy(gZ.on[NZ.type]);
              try {
                for (var CZ = function(ZZ) {
                    var fZ = "function" == typeof Symbol && Symbol.iterator,
                      QZ = fZ && ZZ[fZ],
                      aZ = 0;
                    if (QZ) return QZ.call(ZZ);
                    if (ZZ && "number" == typeof ZZ.length) return {
                      next: function() {
                        return ZZ && aZ >= ZZ.length && (ZZ = void 0), {
                          value: ZZ && ZZ[aZ++],
                          done: !ZZ
                        }
                      }
                    };
                    throw new TypeError(fZ ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(IZ), KZ = CZ.next(); !KZ.done; KZ = CZ.next()) {
                  var vZ = KZ.value;
                  if (void 0 === vZ) return my(yZ, rZ);
                  var uZ = "string" == typeof vZ ? {
                      target: vZ
                    } : vZ,
                    qZ = uZ.target,
                    zZ = uZ.actions,
                    hZ = void 0 === zZ ? [] : zZ,
                    oZ = uZ.cond,
                    nZ = void 0 === oZ ? function() {
                      return !0
                    } : oZ,
                    JZ = void 0 === qZ,
                    cZ = null != qZ ? qZ : yZ,
                    bZ = ZZ.states[cZ];
                  if (nZ(rZ, NZ)) {
                    var AZ = Uy(ly((JZ ? Yy(hZ) : [].concat(gZ.exit, hZ, bZ.entry).filter((function(ZZ) {
                        return ZZ
                      }))).map((function(ZZ) {
                        return Fy(ZZ, GZ._options.actions)
                      })), rZ, NZ), 3),
                      WZ = AZ[0],
                      SZ = AZ[1],
                      LZ = AZ[2],
                      eZ = null != qZ ? qZ : yZ;
                    return {
                      value: eZ,
                      context: SZ,
                      actions: WZ,
                      changed: qZ !== yZ || WZ.length > 0 || LZ,
                      matches: Ty(eZ)
                    }
                  }
                }
              } catch (Vy) {
                aZ = {
                  error: Vy
                }
              } finally {
                try {
                  KZ && !KZ.done && (sZ = CZ.return) && sZ.call(CZ)
                } finally {
                  if (aZ) throw aZ.error
                }
              }
            }
            return my(yZ, rZ)
          }
        };
      return GZ
    }
    var wy = function(ZZ, fZ) {
      return ZZ.actions.forEach((function(QZ) {
        var aZ = QZ.exec;
        return aZ && aZ(ZZ.context, fZ)
      }))
    };

    function jy(ZZ) {
      var fZ = ZZ.initialState,
        QZ = ky.NotStarted,
        aZ = new Set,
        sZ = {
          _machine: ZZ,
          send: function(sZ) {
            QZ === ky.Running && (fZ = ZZ.transition(fZ, sZ), wy(fZ, Ry(sZ)), aZ.forEach((function(ZZ) {
              return ZZ(fZ)
            })))
          },
          subscribe: function(ZZ) {
            return aZ.add(ZZ), ZZ(fZ), {
              unsubscribe: function() {
                return aZ.delete(ZZ)
              }
            }
          },
          start: function(aZ) {
            if (aZ) {
              var GZ = "object" == typeof aZ ? aZ : {
                context: ZZ.config.context,
                value: aZ
              };
              fZ = {
                value: GZ.value,
                actions: [],
                context: GZ.context,
                matches: Ty(GZ.value)
              }
            }
            return QZ = ky.Running, wy(fZ, Dy), sZ
          },
          stop: function() {
            return QZ = ky.Stopped, aZ.clear(), sZ
          },
          get state() {
            return fZ
          },
          get status() {
            return QZ
          }
        };
      return sZ
    }

    function By(ZZ, fZ) {
      let {
        getCastFn: QZ,
        applyEventsSynchronously: aZ,
        emitter: sZ
      } = fZ;
      return jy(xy({
        id: "player",
        context: ZZ,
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
          castEvent: Oy({
            lastPlayedEvent: (ZZ, fZ) => "CAST_EVENT" === fZ.type ? fZ.payload.event : ZZ.lastPlayedEvent
          }),
          recordTimeOffset: Oy(((ZZ, fZ) => {
            let QZ = ZZ.timeOffset;
            return "payload" in fZ && "timeOffset" in fZ.payload && (QZ = fZ.payload.timeOffset), {
              ...ZZ,
              timeOffset: QZ,
              baselineTime: ZZ.events[0].timestamp + QZ
            }
          })),
          play(ZZ) {
            var fZ;
            const {
              timer: GZ,
              events: pZ,
              baselineTime: yZ,
              lastPlayedEvent: rZ
            } = ZZ;
            GZ.clear();
            for (const QZ of pZ) Py(QZ, yZ);
            const NZ = function(ZZ, fZ) {
              for (let QZ = ZZ.length - 1; QZ >= 0; QZ--) {
                const aZ = ZZ[QZ];
                if (aZ.type === tp.Meta && aZ.timestamp <= fZ) return ZZ.slice(QZ)
              }
              return ZZ
            }(pZ, yZ);
            let gZ = null == rZ ? void 0 : rZ.timestamp;
            (null == rZ ? void 0 : rZ.type) === tp.IncrementalSnapshot && rZ.data.source === ip.MouseMove && (gZ = rZ.timestamp + (null == (fZ = rZ.data.positions[0]) ? void 0 : fZ.timeOffset)), yZ < (gZ || 0) && sZ.emit(Vp.PlayBack);
            const IZ = new Array;
            for (const aZ of NZ)
              if (!(gZ && gZ < yZ && (aZ.timestamp <= gZ || aZ === rZ)))
                if (aZ.timestamp < yZ) IZ.push(aZ);
                else {
                  const ZZ = QZ(aZ, !1);
                  GZ.addAction({
                    doAction: () => {
                      ZZ()
                    },
                    delay: aZ.delay
                  })
                } aZ(IZ), sZ.emit(Vp.Flush), GZ.start()
          },
          pause(ZZ) {
            ZZ.timer.clear()
          },
          resetLastPlayedEvent: Oy((ZZ => ({
            ...ZZ,
            lastPlayedEvent: null
          }))),
          startLive: Oy({
            baselineTime: (ZZ, fZ) => (ZZ.timer.start(), "TO_LIVE" === fZ.type && fZ.payload.baselineTime ? fZ.payload.baselineTime : Date.now())
          }),
          addEvent: Oy(((ZZ, fZ) => {
            const {
              baselineTime: aZ,
              timer: sZ,
              events: GZ
            } = ZZ;
            if ("ADD_EVENT" === fZ.type) {
              const {
                event: ZZ
              } = fZ.payload;
              Py(ZZ, aZ);
              let pZ = GZ.length - 1;
              if (!GZ[pZ] || GZ[pZ].timestamp <= ZZ.timestamp) GZ.push(ZZ);
              else {
                let fZ = -1,
                  QZ = 0;
                for (; QZ <= pZ;) {
                  const fZ = Math.floor((QZ + pZ) / 2);
                  GZ[fZ].timestamp <= ZZ.timestamp ? QZ = fZ + 1 : pZ = fZ - 1
                } - 1 === fZ && (fZ = QZ), GZ.splice(fZ, 0, ZZ)
              }
              const yZ = ZZ.timestamp < aZ,
                rZ = QZ(ZZ, yZ);
              yZ ? rZ() : sZ.isActive() && sZ.addAction({
                doAction: () => {
                  rZ()
                },
                delay: ZZ.delay
              })
            }
            return {
              ...ZZ,
              events: GZ
            }
          }))
        }
      }))
    }
    const Zr = new Map;

    function fr(ZZ, fZ) {
      let QZ = Zr.get(ZZ);
      return QZ || (QZ = new Map, Zr.set(ZZ, QZ)), QZ.has(fZ) || QZ.set(fZ, []), QZ.get(fZ)
    }

    function Qr(ZZ, fZ, QZ) {
      return async aZ => {
        if (aZ && "object" === typeof aZ && "rr_type" in aZ) {
          if (QZ && (QZ.isUnchanged = !1), "ImageBitmap" === aZ.rr_type && "args" in aZ) {
            const sZ = await Qr(ZZ, fZ, QZ)(aZ.args);
            return await createImageBitmap.apply(null, sZ)
          }
          if ("index" in aZ) {
            if (QZ || null === fZ) return aZ;
            const {
              rr_type: ZZ,
              index: sZ
            } = aZ;
            return fr(fZ, ZZ)[sZ]
          }
          if ("args" in aZ) {
            const {
              rr_type: sZ,
              args: GZ
            } = aZ;
            return new(0, window[sZ])(...await Promise.all(GZ.map(Qr(ZZ, fZ, QZ))))
          }
          if ("base64" in aZ) return function(ZZ) {
            var fZ, QZ, aZ, sZ, GZ, pZ = .75 * ZZ.length,
              yZ = ZZ.length,
              rZ = 0;
            "=" === ZZ[ZZ.length - 1] && (pZ--, "=" === ZZ[ZZ.length - 2] && pZ--);
            var NZ = new ArrayBuffer(pZ),
              gZ = new Uint8Array(NZ);
            for (fZ = 0; fZ < yZ; fZ += 4) QZ = Ky[ZZ.charCodeAt(fZ)], aZ = Ky[ZZ.charCodeAt(fZ + 1)], sZ = Ky[ZZ.charCodeAt(fZ + 2)], GZ = Ky[ZZ.charCodeAt(fZ + 3)], gZ[rZ++] = QZ << 2 | aZ >> 4, gZ[rZ++] = (15 & aZ) << 4 | sZ >> 2, gZ[rZ++] = (3 & sZ) << 6 | 63 & GZ;
            return NZ
          }(aZ.base64);
          if ("src" in aZ) {
            const fZ = ZZ.get(aZ.src);
            if (fZ) return fZ;
            {
              const fZ = new Image;
              return fZ.src = aZ.src, ZZ.set(aZ.src, fZ), fZ
            }
          }
          if ("data" in aZ && "Blob" === aZ.rr_type) {
            const sZ = await Promise.all(aZ.data.map(Qr(ZZ, fZ, QZ)));
            return new Blob(sZ, {
              type: aZ.type
            })
          }
        } else if (Array.isArray(aZ)) {
          return await Promise.all(aZ.map(Qr(ZZ, fZ, QZ)))
        }
        return aZ
      }
    }
    const ar = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function sr(ZZ) {
      let {
        mutation: fZ,
        target: QZ,
        type: aZ,
        imageMap: sZ,
        errorHandler: GZ
      } = ZZ;
      try {
        const ZZ = function(ZZ, fZ) {
          try {
            return fZ === Up.WebGL ? ZZ.getContext("webgl") || ZZ.getContext("experimental-webgl") : ZZ.getContext("webgl2")
          } catch (QZ) {
            return null
          }
        }(QZ, aZ);
        if (!ZZ) return;
        if (fZ.setter) return void(ZZ[fZ.property] = fZ.args[0]);
        const GZ = ZZ[fZ.property],
          pZ = await Promise.all(fZ.args.map(Qr(sZ, ZZ)));
        ! function(ZZ, fZ) {
          if (!(null == fZ ? void 0 : fZ.constructor)) return;
          const {
            name: QZ
          } = fZ.constructor;
          if (!ar.includes(QZ)) return;
          const aZ = fr(ZZ, QZ);
          aZ.includes(fZ) || aZ.push(fZ)
        }(ZZ, GZ.apply(ZZ, pZ))
      } catch (pZ) {
        GZ(fZ, pZ)
      }
    }
    async function Gr(ZZ) {
      let {
        event: fZ,
        mutation: QZ,
        target: aZ,
        imageMap: sZ,
        canvasEventMap: GZ,
        errorHandler: pZ
      } = ZZ;
      try {
        const ZZ = GZ.get(fZ) || QZ,
          yZ = "commands" in ZZ ? ZZ.commands : [ZZ];
        if ([Up.WebGL, Up.WebGL2].includes(QZ.type)) {
          for (let ZZ = 0; ZZ < yZ.length; ZZ++) {
            const fZ = yZ[ZZ];
            await sr({
              mutation: fZ,
              type: QZ.type,
              target: aZ,
              imageMap: sZ,
              errorHandler: pZ
            })
          }
          return
        }
        await async function(ZZ) {
          let {
            event: fZ,
            mutations: QZ,
            target: aZ,
            imageMap: sZ,
            errorHandler: GZ
          } = ZZ;
          const pZ = aZ.getContext("2d");
          if (!pZ) return void GZ(QZ[0], new Error("Canvas context is null"));
          const yZ = QZ.map((async ZZ => Promise.all(ZZ.args.map(Qr(sZ, pZ)))));
          (await Promise.all(yZ)).forEach(((ZZ, aZ) => {
            const yZ = QZ[aZ];
            try {
              if (yZ.setter) return void(pZ[yZ.property] = yZ.args[0]);
              const QZ = pZ[yZ.property];
              "drawImage" === yZ.property && "string" === typeof yZ.args[0] ? (sZ.get(fZ), QZ.apply(pZ, yZ.args)) : QZ.apply(pZ, ZZ)
            } catch (rZ) {
              GZ(yZ, rZ)
            }
          }))
        }({
          event: fZ,
          mutations: yZ,
          target: aZ,
          imageMap: sZ,
          errorHandler: pZ
        })
      } catch (yZ) {
        pZ(QZ, yZ)
      }
    }
    class pr {
      constructor(ZZ) {
        GZ(this, "mediaMap", new Map), GZ(this, "warn"), GZ(this, "service"), GZ(this, "speedService"), GZ(this, "emitter"), GZ(this, "getCurrentTime"), GZ(this, "metadataCallbackMap", new Map), this.warn = ZZ.warn, this.service = ZZ.service, this.speedService = ZZ.speedService, this.emitter = ZZ.emitter, this.getCurrentTime = ZZ.getCurrentTime, this.emitter.on(Vp.Start, this.start.bind(this)), this.emitter.on(Vp.SkipStart, this.start.bind(this)), this.emitter.on(Vp.Pause, this.pause.bind(this)), this.emitter.on(Vp.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((fZ, QZ) => {
          this.syncTargetWithState(QZ), ZZ.pause && QZ.pause()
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
      seekTo(ZZ) {
        let {
          time: fZ,
          target: QZ,
          mediaState: aZ
        } = ZZ;
        if (aZ.isPlaying) {
          const ZZ = (fZ - aZ.lastInteractionTimeOffset) / 1e3 * aZ.playbackRate,
            sZ = "duration" in QZ && QZ.duration;
          if (Number.isNaN(sZ)) return void this.waitForMetadata(QZ);
          let GZ = aZ.currentTimeAtLastInteraction + ZZ;
          QZ.loop && !1 !== sZ && (GZ %= sZ), QZ.currentTime = GZ
        } else QZ.pause(), QZ.currentTime = aZ.currentTimeAtLastInteraction
      }
      waitForMetadata(ZZ) {
        if (this.metadataCallbackMap.has(ZZ)) return;
        if (!("addEventListener" in ZZ)) return;
        const fZ = () => {
          this.metadataCallbackMap.delete(ZZ);
          const fZ = this.mediaMap.get(ZZ);
          fZ && this.seekTo({
            time: this.getCurrentTime(),
            target: ZZ,
            mediaState: fZ
          })
        };
        this.metadataCallbackMap.set(ZZ, fZ), ZZ.addEventListener("loadedmetadata", fZ, {
          once: !0
        })
      }
      getMediaStateFromMutation(ZZ) {
        let {
          target: fZ,
          timeOffset: QZ,
          mutation: aZ
        } = ZZ;
        const sZ = this.mediaMap.get(fZ),
          {
            type: GZ,
            playbackRate: pZ,
            currentTime: yZ,
            muted: rZ,
            volume: NZ,
            loop: gZ
          } = aZ;
        return {
          isPlaying: GZ === kp.Play || GZ !== kp.Pause && ((null == sZ ? void 0 : sZ.isPlaying) || null !== fZ.getAttribute("autoplay")),
          currentTimeAtLastInteraction: yZ ?? (null == sZ ? void 0 : sZ.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: QZ,
          playbackRate: pZ ?? (null == sZ ? void 0 : sZ.playbackRate) ?? 1,
          volume: NZ ?? (null == sZ ? void 0 : sZ.volume) ?? 1,
          muted: rZ ?? (null == sZ ? void 0 : sZ.muted) ?? null === fZ.getAttribute("muted"),
          loop: gZ ?? (null == sZ ? void 0 : sZ.loop) ?? null === fZ.getAttribute("loop")
        }
      }
      syncTargetWithState(ZZ) {
        const fZ = this.mediaMap.get(ZZ);
        if (!fZ) return;
        const {
          muted: QZ,
          loop: aZ,
          volume: sZ,
          isPlaying: GZ
        } = fZ, pZ = this.service.state.matches("paused"), yZ = fZ.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ZZ,
            mediaState: fZ
          }), ZZ.volume !== sZ && (ZZ.volume = sZ), ZZ.muted = QZ, ZZ.loop = aZ, ZZ.playbackRate !== yZ && (ZZ.playbackRate = yZ), GZ && !pZ ? ZZ.play() : ZZ.pause()
        } catch (rZ) {
          this.warn(`Failed to replay media interactions: ${rZ.message||rZ}`)
        }
      }
      addMediaElements(ZZ, fZ, QZ) {
        if (!["AUDIO", "VIDEO"].includes(ZZ.nodeName)) return;
        const aZ = ZZ,
          sZ = QZ.getMeta(aZ);
        if (!sZ || !("attributes" in sZ)) return;
        const GZ = this.service.state.matches("paused"),
          pZ = sZ.attributes;
        let yZ = !1;
        yZ = pZ.rr_mediaState ? "played" === pZ.rr_mediaState : null !== aZ.getAttribute("autoplay"), yZ && GZ && aZ.pause();
        let rZ = 1;
        "number" === typeof pZ.rr_mediaPlaybackRate && (rZ = pZ.rr_mediaPlaybackRate);
        let NZ = !1;
        NZ = "boolean" === typeof pZ.rr_mediaMuted ? pZ.rr_mediaMuted : null !== aZ.getAttribute("muted");
        let gZ = !1;
        gZ = "boolean" === typeof pZ.rr_mediaLoop ? pZ.rr_mediaLoop : null !== aZ.getAttribute("loop");
        let IZ = 1;
        "number" === typeof pZ.rr_mediaVolume && (IZ = pZ.rr_mediaVolume);
        let CZ = 0;
        "number" === typeof pZ.rr_mediaCurrentTime && (CZ = pZ.rr_mediaCurrentTime), this.mediaMap.set(aZ, {
          isPlaying: yZ,
          currentTimeAtLastInteraction: CZ,
          lastInteractionTimeOffset: fZ,
          playbackRate: rZ,
          volume: IZ,
          muted: NZ,
          loop: gZ
        }), this.syncTargetWithState(aZ)
      }
      mediaMutation(ZZ) {
        let {
          target: fZ,
          timeOffset: QZ,
          mutation: aZ
        } = ZZ;
        this.mediaMap.set(fZ, this.getMediaStateFromMutation({
          target: fZ,
          timeOffset: QZ,
          mutation: aZ
        })), this.syncTargetWithState(fZ)
      }
      isSupportedMediaElement(ZZ) {
        return ["AUDIO", "VIDEO"].includes(ZZ.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function yr(ZZ, fZ) {
      if ("DIALOG" !== ZZ.nodeName || ZZ instanceof GG) return;
      const QZ = ZZ,
        aZ = QZ.open,
        sZ = aZ && QZ.matches("dialog:modal"),
        GZ = QZ.getAttribute("rr_open_mode"),
        pZ = "string" === typeof(null == fZ ? void 0 : fZ.attributes.open) || "string" === typeof QZ.getAttribute("open"),
        yZ = "modal" === GZ;
      aZ && !(sZ && "non-modal" === GZ || !sZ && yZ) || (QZ.isConnected ? (aZ && QZ.close(), pZ && (yZ ? QZ.showModal() : QZ.show())) : console.warn("dialog is not attached to the dom", QZ))
    }

    function rr(ZZ, fZ) {
      if ("DIALOG" !== ZZ.nodeName || ZZ instanceof GG) return;
      const QZ = ZZ;
      QZ.isConnected ? null === fZ.attributes.open && (QZ.removeAttribute("open"), QZ.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", QZ)
    }
    const Nr = function(ZZ) {
        return {
          all: ZZ = ZZ || new Map,
          on: function(fZ, QZ) {
            var aZ = ZZ.get(fZ);
            aZ ? aZ.push(QZ) : ZZ.set(fZ, [QZ])
          },
          off: function(fZ, QZ) {
            var aZ = ZZ.get(fZ);
            aZ && (QZ ? aZ.splice(aZ.indexOf(QZ) >>> 0, 1) : ZZ.set(fZ, []))
          },
          emit: function(fZ, QZ) {
            var aZ = ZZ.get(fZ);
            aZ && aZ.slice().map((function(ZZ) {
              ZZ(QZ)
            })), (aZ = ZZ.get("*")) && aZ.slice().map((function(ZZ) {
              ZZ(fZ, QZ)
            }))
          }
        }
      },
      gr = "[replayer]",
      Ir = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Cr(ZZ) {
      return ZZ.type == tp.IncrementalSnapshot && (ZZ.data.source == ip.TouchMove || ZZ.data.source == ip.MouseInteraction && ZZ.data.type == Hp.TouchStart)
    }
    class Kr {
      constructor(ZZ, fZ) {
        var QZ = this;
        if (GZ(this, "wrapper"), GZ(this, "iframe"), GZ(this, "UNSAFE_replayCanvas", !1), GZ(this, "service"), GZ(this, "speedService"), GZ(this, "config"), GZ(this, "usingVirtualDom", !1), GZ(this, "virtualDom", new LG), GZ(this, "mouse"), GZ(this, "mouseTail", null), GZ(this, "tailPositions", []), GZ(this, "emitter", Nr()), GZ(this, "nextUserInteractionEvent"), GZ(this, "legacy_missingNodeRetryMap", {}), GZ(this, "cache", BQ()), GZ(this, "imageMap", new Map), GZ(this, "canvasEventMap", new Map), GZ(this, "mirror", SZ()), GZ(this, "styleMirror", new ep), GZ(this, "mediaManager"), GZ(this, "firstFullSnapshot", null), GZ(this, "newDocumentQueue", []), GZ(this, "mousePos", null), GZ(this, "touchActive", null), GZ(this, "lastMouseDownEvent", null), GZ(this, "lastHoveredRootNode"), GZ(this, "lastSelectionData", null), GZ(this, "constructedStyleMutations", []), GZ(this, "adoptedStyleSheets", []), GZ(this, "handleResize", (ZZ => {
            this.iframe.style.display = "inherit";
            for (const fZ of [this.mouseTail, this.iframe]) fZ && (fZ.setAttribute("width", String(ZZ.width)), fZ.setAttribute("height", String(ZZ.height)))
          })), GZ(this, "applyEventsSynchronously", (ZZ => {
            for (const fZ of ZZ) {
              switch (fZ.type) {
                case tp.DomContentLoaded:
                case tp.Load:
                  continue;
                case tp.FullSnapshot:
                case tp.Meta:
                case tp.Plugin:
                case tp.IncrementalSnapshot:
              }
              this.getCastFn(fZ, !0)()
            }
          })), GZ(this, "getCastFn", (function(ZZ) {
            let fZ, aZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ZZ.type) {
              case tp.DomContentLoaded:
              case tp.Load:
                break;
              case tp.Custom:
                fZ = () => {
                  QZ.emitter.emit(Vp.CustomEvent, ZZ)
                };
                break;
              case tp.Meta:
                fZ = () => QZ.emitter.emit(Vp.Resize, {
                  width: ZZ.data.width,
                  height: ZZ.data.height
                });
                break;
              case tp.FullSnapshot:
                fZ = () => {
                  var fZ;
                  if (QZ.firstFullSnapshot) {
                    if (QZ.firstFullSnapshot === ZZ) return void(QZ.firstFullSnapshot = !0)
                  } else QZ.firstFullSnapshot = !0;
                  QZ.mediaManager.reset(), QZ.styleMirror.reset(), QZ.rebuildFullSnapshot(ZZ, aZ), null == (fZ = QZ.iframe.contentWindow) || fZ.scrollTo(ZZ.data.initialOffset)
                };
                break;
              case tp.IncrementalSnapshot:
                fZ = () => {
                  if (QZ.applyIncremental(ZZ, aZ), !aZ && (ZZ === QZ.nextUserInteractionEvent && (QZ.nextUserInteractionEvent = null, QZ.backToNormal()), QZ.config.skipInactive && !QZ.nextUserInteractionEvent)) {
                    for (const fZ of QZ.service.state.context.events)
                      if (!(fZ.timestamp <= ZZ.timestamp) && QZ.isUserInteraction(fZ)) {
                        fZ.delay - ZZ.delay > QZ.config.inactivePeriodThreshold * QZ.speedService.state.context.timer.speed && (QZ.nextUserInteractionEvent = fZ);
                        break
                      } if (QZ.nextUserInteractionEvent) {
                      const fZ = QZ.nextUserInteractionEvent.delay - ZZ.delay,
                        aZ = {
                          speed: Math.min(Math.round(fZ / 5e3), QZ.config.maxSpeed)
                        };
                      QZ.speedService.send({
                        type: "FAST_FORWARD",
                        payload: aZ
                      }), QZ.emitter.emit(Vp.SkipStart, aZ)
                    }
                  }
                }
            }
            return () => {
              fZ && fZ();
              for (const fZ of QZ.config.plugins || []) fZ.handler && fZ.handler(ZZ, aZ, {
                replayer: QZ
              });
              QZ.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ZZ
                }
              });
              const sZ = QZ.service.state.context.events.length - 1;
              if (!QZ.config.liveMode && ZZ === QZ.service.state.context.events[sZ]) {
                const fZ = () => {
                  sZ < QZ.service.state.context.events.length - 1 || (QZ.backToNormal(), QZ.service.send("END"), QZ.emitter.emit(Vp.Finish))
                };
                let aZ = 50;
                ZZ.type === tp.IncrementalSnapshot && ZZ.data.source === ip.MouseMove && ZZ.data.positions.length && (aZ += Math.max(0, -ZZ.data.positions[0].timeOffset)), setTimeout(fZ, aZ)
              }
              QZ.emitter.emit(Vp.EventCast, ZZ)
            }
          })), !(null == fZ ? void 0 : fZ.liveMode) && ZZ.length < 2) throw new Error("Replayer need at least 2 events.");
        const aZ = {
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
          mouseTail: Ir,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, aZ, fZ), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Vp.Resize, this.handleResize), this.setupDom();
        for (const GZ of this.config.plugins || []) GZ.getMirror && GZ.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Vp.Flush, (() => {
          if (this.usingVirtualDom) {
            const QZ = {
              mirror: this.mirror,
              applyCanvas: (ZZ, fZ, QZ) => {
                Gr({
                  event: ZZ,
                  mutation: fZ,
                  target: QZ,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ZZ, fZ) => {
                ZZ.source === ip.StyleSheetRule ? this.applyStyleSheetRule(ZZ, fZ) : ZZ.source === ip.StyleDeclaration && this.applyStyleDeclaration(ZZ, fZ)
              },
              afterAppend: (ZZ, fZ) => {
                for (const QZ of this.config.plugins || []) QZ.onBuild && QZ.onBuild(ZZ, {
                  id: fZ,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              cG(this.iframe.contentDocument, this.virtualDom, QZ, this.virtualDom.mirror)
            } catch (ZZ) {
              this.warn(ZZ)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ZZ in this.legacy_missingNodeRetryMap) try {
                const fZ = this.legacy_missingNodeRetryMap[ZZ],
                  aZ = AG(fZ.node, this.mirror, this.virtualDom.mirror);
                cG(aZ, fZ.node, QZ, this.virtualDom.mirror), fZ.node = aZ
              } catch (fZ) {
                this.warn(fZ)
              }
            this.constructedStyleMutations.forEach((ZZ => {
              this.applyStyleSheetMutation(ZZ)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ZZ => {
              this.applyAdoptedStyleSheet(ZZ)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ZZ, fZ] = this.lastMouseDownEvent;
            ZZ.dispatchEvent(fZ)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Vp.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const sZ = new Hy([], {
          speed: this.config.speed
        });
        this.service = By({
          events: ZZ.map((ZZ => fZ && fZ.unpackFn ? fZ.unpackFn(ZZ) : ZZ)).sort(((ZZ, fZ) => ZZ.timestamp - fZ.timestamp)),
          timer: sZ,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ZZ => {
          this.emitter.emit(Vp.StateChange, {
            player: ZZ
          })
        })), this.speedService = jy(xy({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: sZ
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
            setSpeed: (ZZ, fZ) => {
              "payload" in fZ && ZZ.timer.setSpeed(fZ.payload.speed)
            },
            recordSpeed: Oy({
              normalSpeed: ZZ => ZZ.timer.speed
            }),
            restoreSpeed: ZZ => {
              ZZ.timer.setSpeed(ZZ.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ZZ => {
          this.emitter.emit(Vp.StateChange, {
            speed: ZZ
          })
        })), this.mediaManager = new pr({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const pZ = this.service.state.context.events.find((ZZ => ZZ.type === tp.Meta)),
          yZ = this.service.state.context.events.find((ZZ => ZZ.type === tp.FullSnapshot));
        if (pZ) {
          const {
            width: ZZ,
            height: fZ
          } = pZ.data;
          setTimeout((() => {
            this.emitter.emit(Vp.Resize, {
              width: ZZ,
              height: fZ
            })
          }), 0)
        }
        yZ && setTimeout((() => {
          var ZZ;
          this.firstFullSnapshot || (this.firstFullSnapshot = yZ, this.rebuildFullSnapshot(yZ), null == (ZZ = this.iframe.contentWindow) || ZZ.scrollTo(yZ.data.initialOffset))
        }), 1), this.service.state.context.events.find(Cr) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ZZ, fZ) {
        return this.emitter.on(ZZ, fZ), this
      }
      off(ZZ, fZ) {
        return this.emitter.off(ZZ, fZ), this
      }
      setConfig(ZZ) {
        Object.keys(ZZ).forEach((fZ => {
          ZZ[fZ], this.config[fZ] = ZZ[fZ]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ZZ.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ZZ.speed
          }
        }), "undefined" !== typeof ZZ.mouseTail && (!1 === ZZ.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ZZ = this.service.state.context.events[0],
          fZ = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ZZ.timestamp,
          endTime: fZ.timestamp,
          totalTime: fZ.timestamp - ZZ.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ZZ,
          events: fZ
        } = this.service.state.context;
        return ZZ - fZ[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var fZ, QZ;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ZZ
          }
        }), null == (QZ = null == (fZ = this.iframe.contentDocument) ? void 0 : fZ.getElementsByTagName("html")[0]) || QZ.classList.remove("rrweb-paused"), this.emitter.emit(Vp.Start)
      }
      pause(ZZ) {
        var fZ, QZ;
        void 0 === ZZ && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ZZ && (this.play(ZZ), this.service.send({
          type: "PAUSE"
        })), null == (QZ = null == (fZ = this.iframe.contentDocument) ? void 0 : fZ.getElementsByTagName("html")[0]) || QZ.classList.add("rrweb-paused"), this.emitter.emit(Vp.Pause)
      }
      resume() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ZZ), this.emitter.emit(Vp.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Vp.Destroy)
      }
      startLive(ZZ) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ZZ
          }
        })
      }
      addEvent(ZZ) {
        const fZ = this.config.unpackFn ? this.config.unpackFn(ZZ) : ZZ;
        Cr(fZ) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: fZ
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
        this.cache = BQ()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ZZ) {
          var fZ;
          if (!ZZ.root.isConnected) throw new Error(Za);
          const QZ = ZZ.root.ownerDocument.createElement("iframe");
          for (const [sZ, GZ] of Object.entries(ZZ.iframeAttributes || {})) "sandbox" !== sZ && QZ.setAttribute(sZ, GZ);
          QZ.setAttribute("sandbox", "allow-same-origin"), ZZ.root.appendChild(QZ);
          const aZ = QZ.contentDocument;
          if (!aZ || !QZ.contentWindow) throw null == (fZ = QZ.parentNode) || fZ.removeChild(QZ), new Error(Za);
          return fa.add(aZ), QZ
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (iy(this.iframe.contentWindow, this.iframe.contentDocument), hp(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const QZ = [],
          aZ = new Set,
          sZ = (fZ, sZ) => {
            if ("DIALOG" === fZ.nodeName && aZ.add(fZ), this.collectIframeAndAttachDocument(QZ, fZ), this.mediaManager.isSupportedMediaElement(fZ)) {
              const {
                events: QZ
              } = this.service.state.context;
              this.mediaManager.addMediaElements(fZ, ZZ.timestamp - QZ[0].timestamp, this.mirror)
            }
            for (const ZZ of this.config.plugins || []) ZZ.onBuild && ZZ.onBuild(fZ, {
              id: sZ,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), pa(ZZ.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: sZ,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), sZ(this.iframe.contentDocument, ZZ.data.node.id);
        for (const {
            mutationInQueue: yZ,
            builtNode: rZ
          }
          of QZ) this.attachDocumentToIframe(yZ, rZ), this.newDocumentQueue = this.newDocumentQueue.filter((ZZ => ZZ !== yZ));
        const {
          documentElement: GZ,
          head: pZ
        } = this.iframe.contentDocument;
        this.insertStyleRules(GZ, pZ), aZ.forEach((ZZ => yr(ZZ))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Vp.FullsnapshotRebuilded, ZZ), fZ || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ZZ, fZ) {
        var QZ;
        const aZ = (sZ = this.config.blockClass, [`.${sZ} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var sZ;
        if (this.config.pauseAnimation && aZ.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), aZ.length)
          if (this.usingVirtualDom) {
            const QZ = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(QZ, YG(QZ, this.virtualDom.unserializedId)), ZZ.insertBefore(QZ, fZ), QZ.rules.push({
              source: ip.StyleSheetRule,
              adds: aZ.map(((ZZ, fZ) => ({
                rule: ZZ,
                index: fZ
              })))
            })
          } else {
            const sZ = document.createElement("style");
            ZZ.insertBefore(sZ, fZ);
            for (let ZZ = 0; ZZ < aZ.length; ZZ++) null == (QZ = sZ.sheet) || QZ.insertRule(aZ[ZZ], ZZ)
          }
      }
      attachDocumentToIframe(ZZ, fZ) {
        const QZ = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          aZ = [],
          sZ = new Set,
          GZ = (ZZ, GZ) => {
            "DIALOG" === ZZ.nodeName && sZ.add(ZZ), this.collectIframeAndAttachDocument(aZ, ZZ);
            const pZ = QZ.getMeta(ZZ);
            if ((null == pZ ? void 0 : pZ.type) === Dp.Element && "HTML" === (null == pZ ? void 0 : pZ.tagName.toUpperCase())) {
              const {
                documentElement: ZZ,
                head: QZ
              } = fZ.contentDocument;
              this.insertStyleRules(ZZ, QZ)
            }
            if (!this.usingVirtualDom)
              for (const fZ of this.config.plugins || []) fZ.onBuild && fZ.onBuild(ZZ, {
                id: GZ,
                replayer: this
              })
          };
        Ga(ZZ.node, {
          doc: fZ.contentDocument,
          mirror: QZ,
          hackCss: !0,
          skipChild: !1,
          afterAppend: GZ,
          cache: this.cache
        }), GZ(fZ.contentDocument, ZZ.node.id);
        for (const {
            mutationInQueue: pZ,
            builtNode: yZ
          }
          of aZ) this.attachDocumentToIframe(pZ, yZ), this.newDocumentQueue = this.newDocumentQueue.filter((ZZ => ZZ !== pZ));
        sZ.forEach((ZZ => yr(ZZ)))
      }
      collectIframeAndAttachDocument(ZZ, fZ) {
        if (Jp(fZ, this.mirror)) {
          const QZ = this.newDocumentQueue.find((ZZ => ZZ.parentId === this.mirror.getId(fZ)));
          QZ && ZZ.push({
            mutationInQueue: QZ,
            builtNode: fZ
          })
        }
      }
      waitForStylesheetLoad() {
        var ZZ;
        const fZ = null == (ZZ = this.iframe.contentDocument) ? void 0 : ZZ.head;
        if (fZ) {
          const ZZ = new Set;
          let QZ, aZ = this.service.state;
          const sZ = () => {
            aZ = this.service.state
          };
          this.emitter.on(Vp.Start, sZ), this.emitter.on(Vp.Pause, sZ);
          const GZ = () => {
            this.emitter.off(Vp.Start, sZ), this.emitter.off(Vp.Pause, sZ)
          };
          fZ.querySelectorAll('link[rel="stylesheet"]').forEach((fZ => {
            fZ.sheet || (ZZ.add(fZ), fZ.addEventListener("load", (() => {
              ZZ.delete(fZ), 0 === ZZ.size && -1 !== QZ && (aZ.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Vp.LoadStylesheetEnd), QZ && clearTimeout(QZ), GZ())
            })))
          })), ZZ.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Vp.LoadStylesheetStart), QZ = setTimeout((() => {
            aZ.matches("playing") && this.play(this.getCurrentTime()), QZ = -1, GZ()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ZZ = [];
        for (const fZ of this.service.state.context.events)
          if (fZ.type === tp.IncrementalSnapshot && fZ.data.source === ip.CanvasMutation) {
            ZZ.push(this.deserializeAndPreloadCanvasEvents(fZ.data, fZ));
            ("commands" in fZ.data ? fZ.data.commands : [fZ.data]).forEach((ZZ => {
              this.preloadImages(ZZ, fZ)
            }))
          } return Promise.all(ZZ)
      }
      preloadImages(ZZ, fZ) {
        if ("drawImage" === ZZ.property && "string" === typeof ZZ.args[0] && !this.imageMap.has(fZ)) {
          const ZZ = document.createElement("canvas"),
            fZ = ZZ.getContext("2d"),
            QZ = null == fZ ? void 0 : fZ.createImageData(ZZ.width, ZZ.height);
          null == fZ || fZ.putImageData(QZ, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ZZ, fZ) {
        if (!this.canvasEventMap.has(fZ)) {
          const QZ = {
            isUnchanged: !0
          };
          if ("commands" in ZZ) {
            const aZ = await Promise.all(ZZ.commands.map((async ZZ => {
              const fZ = await Promise.all(ZZ.args.map(Qr(this.imageMap, null, QZ)));
              return {
                ...ZZ,
                args: fZ
              }
            })));
            !1 === QZ.isUnchanged && this.canvasEventMap.set(fZ, {
              ...ZZ,
              commands: aZ
            })
          } else {
            const aZ = await Promise.all(ZZ.args.map(Qr(this.imageMap, null, QZ)));
            !1 === QZ.isUnchanged && this.canvasEventMap.set(fZ, {
              ...ZZ,
              args: aZ
            })
          }
        }
      }
      applyIncremental(ZZ, fZ) {
        var QZ, aZ, sZ;
        const {
          data: GZ
        } = ZZ;
        switch (GZ.source) {
          case ip.Mutation:
            try {
              this.applyMutation(GZ, fZ)
            } catch (pZ) {
              this.warn(`Exception in mutation ${pZ.message||pZ}`, GZ)
            }
            break;
          case ip.Drag:
          case ip.TouchMove:
          case ip.MouseMove:
            if (fZ) {
              const ZZ = GZ.positions[GZ.positions.length - 1];
              this.mousePos = {
                x: ZZ.x,
                y: ZZ.y,
                id: ZZ.id,
                debugData: GZ
              }
            } else GZ.positions.forEach((QZ => {
              const aZ = {
                doAction: () => {
                  this.moveAndHover(QZ.x, QZ.y, QZ.id, fZ, GZ)
                },
                delay: QZ.timeOffset + ZZ.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(aZ)
            })), this.timer.addAction({
              doAction() {},
              delay: ZZ.delay - (null == (QZ = GZ.positions[0]) ? void 0 : QZ.timeOffset)
            });
            break;
          case ip.MouseInteraction: {
            if (-1 === GZ.id) break;
            const ZZ = new Event(eZ(Hp[GZ.type])),
              QZ = this.mirror.getNode(GZ.id);
            if (!QZ) return this.debugNodeNotFound(GZ, GZ.id);
            this.emitter.emit(Vp.MouseInteraction, {
              type: GZ.type,
              target: QZ
            });
            const {
              triggerFocus: aZ
            } = this.config;
            switch (GZ.type) {
              case Hp.Blur:
                "blur" in QZ && QZ.blur();
                break;
              case Hp.Focus:
                aZ && QZ.focus && QZ.focus({
                  preventScroll: !0
                });
                break;
              case Hp.Click:
              case Hp.TouchStart:
              case Hp.TouchEnd:
              case Hp.MouseDown:
              case Hp.MouseUp:
                fZ ? (GZ.type === Hp.TouchStart ? this.touchActive = !0 : GZ.type === Hp.TouchEnd && (this.touchActive = !1), GZ.type === Hp.MouseDown ? this.lastMouseDownEvent = [QZ, ZZ] : GZ.type === Hp.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: GZ.x || 0,
                  y: GZ.y || 0,
                  id: GZ.id,
                  debugData: GZ
                }) : (GZ.type === Hp.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(GZ.x || 0, GZ.y || 0, GZ.id, fZ, GZ), GZ.type === Hp.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : GZ.type === Hp.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : GZ.type === Hp.TouchEnd ? this.mouse.classList.remove("touch-active") : QZ.dispatchEvent(ZZ));
                break;
              case Hp.TouchCancel:
                fZ ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                QZ.dispatchEvent(ZZ)
            }
            break
          }
          case ip.Scroll:
            if (-1 === GZ.id) break;
            if (this.usingVirtualDom) {
              const ZZ = this.virtualDom.mirror.getNode(GZ.id);
              if (!ZZ) return this.debugNodeNotFound(GZ, GZ.id);
              ZZ.scrollData = GZ;
              break
            }
            this.applyScroll(GZ, fZ);
            break;
          case ip.ViewportResize:
            this.emitter.emit(Vp.Resize, {
              width: GZ.width,
              height: GZ.height
            });
            break;
          case ip.Input:
            if (-1 === GZ.id) break;
            if (this.usingVirtualDom) {
              const ZZ = this.virtualDom.mirror.getNode(GZ.id);
              if (!ZZ) return this.debugNodeNotFound(GZ, GZ.id);
              ZZ.inputData = GZ;
              break
            }
            this.applyInput(GZ);
            break;
          case ip.MediaInteraction: {
            const fZ = this.usingVirtualDom ? this.virtualDom.mirror.getNode(GZ.id) : this.mirror.getNode(GZ.id);
            if (!fZ) return this.debugNodeNotFound(GZ, GZ.id);
            const QZ = fZ,
              {
                events: aZ
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: QZ,
              timeOffset: ZZ.timestamp - aZ[0].timestamp,
              mutation: GZ
            });
            break
          }
          case ip.StyleSheetRule:
          case ip.StyleDeclaration:
            this.usingVirtualDom ? GZ.styleId ? this.constructedStyleMutations.push(GZ) : GZ.id && (null == (aZ = this.virtualDom.mirror.getNode(GZ.id)) || aZ.rules.push(GZ)) : this.applyStyleSheetMutation(GZ);
            break;
          case ip.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const fZ = this.virtualDom.mirror.getNode(GZ.id);
              if (!fZ) return this.debugNodeNotFound(GZ, GZ.id);
              fZ.canvasMutations.push({
                event: ZZ,
                mutation: GZ
              })
            } else {
              const fZ = this.mirror.getNode(GZ.id);
              if (!fZ) return this.debugNodeNotFound(GZ, GZ.id);
              Gr({
                event: ZZ,
                mutation: GZ,
                target: fZ,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case ip.Font:
            try {
              const ZZ = new FontFace(GZ.family, GZ.buffer ? new Uint8Array(JSON.parse(GZ.fontSource)) : GZ.fontSource, GZ.descriptors);
              null == (sZ = this.iframe.contentDocument) || sZ.fonts.add(ZZ)
            } catch (pZ) {
              this.warn(pZ)
            }
            break;
          case ip.Selection:
            if (fZ) {
              this.lastSelectionData = GZ;
              break
            }
            this.applySelection(GZ);
            break;
          case ip.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(GZ) : this.applyAdoptedStyleSheet(GZ)
        }
      }
      applyMutation(ZZ, fZ) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && fZ && (this.usingVirtualDom = !0, VG(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const rZ in this.legacy_missingNodeRetryMap) try {
            const ZZ = this.legacy_missingNodeRetryMap[rZ],
              fZ = kG(ZZ.node, this.virtualDom, this.mirror);
            fZ && (ZZ.node = fZ)
          } catch (yZ) {
            this.warn(yZ)
          }
        const QZ = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ZZ.removes = ZZ.removes.filter((fZ => !!QZ.getNode(fZ.id) || (this.warnNodeNotFound(ZZ, fZ.id), !1))), ZZ.removes.forEach((fZ => {
          var aZ;
          const sZ = QZ.getNode(fZ.id);
          if (!sZ) return;
          let GZ = QZ.getNode(fZ.parentId);
          if (!GZ) return this.warnNodeNotFound(ZZ, fZ.parentId);
          if (fZ.isShadow && Ap(GZ) && (GZ = GZ.shadowRoot), QZ.removeNodeFromMap(sZ), GZ) try {
            GZ.removeChild(sZ), this.usingVirtualDom && "#text" === sZ.nodeName && "STYLE" === GZ.nodeName && (null == (aZ = GZ.rules) ? void 0 : aZ.length) > 0 && (GZ.rules = [])
          } catch (yZ) {
            if (!(yZ instanceof DOMException)) throw yZ;
            this.warn("parent could not remove child in mutation", GZ, sZ, ZZ)
          }
        }));
        const aZ = {
            ...this.legacy_missingNodeRetryMap
          },
          sZ = [],
          GZ = ZZ => {
            var fZ, GZ;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let pZ = QZ.getNode(ZZ.parentId);
            if (!pZ) return ZZ.node.type === Dp.Document ? this.newDocumentQueue.push(ZZ) : sZ.push(ZZ);
            ZZ.node.isShadow && (Ap(pZ) || pZ.attachShadow({
              mode: "open"
            }), pZ = pZ.shadowRoot);
            let yZ = null,
              rZ = null;
            if (ZZ.previousId && (yZ = QZ.getNode(ZZ.previousId)), ZZ.nextId && (rZ = QZ.getNode(ZZ.nextId)), (ZZ => {
                let fZ = null;
                return ZZ.nextId && (fZ = QZ.getNode(ZZ.nextId)), null !== ZZ.nextId && void 0 !== ZZ.nextId && -1 !== ZZ.nextId && !fZ
              })(ZZ)) return sZ.push(ZZ);
            if (ZZ.node.rootId && !QZ.getNode(ZZ.node.rootId)) return;
            const NZ = ZZ.node.rootId ? QZ.getNode(ZZ.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Jp(pZ, QZ)) return void this.attachDocumentToIframe(ZZ, pZ);
            const gZ = (ZZ, fZ) => {
                if (!this.usingVirtualDom) {
                  yr(ZZ);
                  for (const QZ of this.config.plugins || []) QZ.onBuild && QZ.onBuild(ZZ, {
                    id: fZ,
                    replayer: this
                  })
                }
              },
              IZ = Ga(ZZ.node, {
                doc: NZ,
                mirror: QZ,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: gZ
              });
            if (-1 === ZZ.previousId || -1 === ZZ.nextId) return void(aZ[ZZ.node.id] = {
              node: IZ,
              mutation: ZZ
            });
            const CZ = QZ.getMeta(pZ);
            if (CZ && CZ.type === Dp.Element && ZZ.node.type === Dp.Text) {
              const ZZ = Array.isArray(pZ.childNodes) ? pZ.childNodes : Array.from(pZ.childNodes);
              if ("textarea" === CZ.tagName)
                for (const fZ of ZZ) fZ.nodeType === pZ.TEXT_NODE && pZ.removeChild(fZ);
              else if ("style" === CZ.tagName && 1 === ZZ.length)
                for (const fZ of ZZ) fZ.nodeType !== pZ.TEXT_NODE || QZ.hasNode(fZ) || (IZ.textContent = fZ.textContent, pZ.removeChild(fZ))
            } else if ((null == CZ ? void 0 : CZ.type) === Dp.Document) {
              const QZ = pZ;
              ZZ.node.type === Dp.DocumentType && (null == (fZ = QZ.childNodes[0]) ? void 0 : fZ.nodeType) === Node.DOCUMENT_TYPE_NODE && QZ.removeChild(QZ.childNodes[0]), "HTML" === IZ.nodeName && QZ.documentElement && QZ.removeChild(QZ.documentElement)
            }
            if (yZ && yZ.nextSibling && yZ.nextSibling.parentNode ? pZ.insertBefore(IZ, yZ.nextSibling) : rZ && rZ.parentNode ? pZ.contains(rZ) ? pZ.insertBefore(IZ, rZ) : pZ.insertBefore(IZ, null) : pZ.appendChild(IZ), gZ(IZ, ZZ.node.id), this.usingVirtualDom && "#text" === IZ.nodeName && "STYLE" === pZ.nodeName && (null == (GZ = pZ.rules) ? void 0 : GZ.length) > 0 && (pZ.rules = []), Jp(IZ, this.mirror)) {
              const ZZ = this.mirror.getId(IZ),
                fZ = this.newDocumentQueue.find((fZ => fZ.parentId === ZZ));
              fZ && (this.attachDocumentToIframe(fZ, IZ), this.newDocumentQueue = this.newDocumentQueue.filter((ZZ => ZZ !== fZ)))
            }(ZZ.previousId || ZZ.nextId) && this.legacy_resolveMissingNode(aZ, pZ, IZ, ZZ)
          };
        ZZ.adds.forEach((ZZ => {
          GZ(ZZ)
        }));
        const pZ = Date.now();
        for (; sZ.length;) {
          const ZZ = op(sZ);
          if (sZ.length = 0, Date.now() - pZ > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ZZ);
            break
          }
          for (const fZ of ZZ) {
            QZ.getNode(fZ.value.parentId) ? np(fZ, (ZZ => {
              GZ(ZZ)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", fZ)
          }
        }
        Object.keys(aZ).length && Object.assign(this.legacy_missingNodeRetryMap, aZ), Lp(ZZ.texts).forEach((fZ => {
          var aZ;
          const sZ = QZ.getNode(fZ.id);
          if (!sZ) {
            if (ZZ.removes.find((ZZ => ZZ.id === fZ.id))) return;
            return this.warnNodeNotFound(ZZ, fZ.id)
          }
          const GZ = sZ.parentElement;
          if (fZ.value && GZ && "STYLE" === GZ.tagName ? sZ.textContent = jQ(fZ.value, this.cache) : sZ.textContent = fZ.value, this.usingVirtualDom) {
            const ZZ = sZ.parentNode;
            (null == (aZ = null == ZZ ? void 0 : ZZ.rules) ? void 0 : aZ.length) > 0 && (ZZ.rules = [])
          }
        })), ZZ.attributes.forEach((fZ => {
          var aZ;
          const sZ = QZ.getNode(fZ.id);
          if (!sZ) {
            if (ZZ.removes.find((ZZ => ZZ.id === fZ.id))) return;
            return this.warnNodeNotFound(ZZ, fZ.id)
          }
          for (const ZZ in fZ.attributes)
            if ("string" === typeof ZZ) {
              const pZ = fZ.attributes[ZZ];
              if (null === pZ) sZ.removeAttribute(ZZ), "open" === ZZ && rr(sZ, fZ);
              else if ("string" === typeof pZ) try {
                if ("_cssText" === ZZ && ("LINK" === sZ.nodeName || "STYLE" === sZ.nodeName)) try {
                  const ZZ = QZ.getMeta(sZ),
                    aZ = Ga({
                      ...ZZ,
                      attributes: {
                        ...ZZ.attributes,
                        ...fZ.attributes
                      }
                    }, {
                      doc: sZ.ownerDocument,
                      mirror: QZ,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ZZ.attributes, fZ.attributes);
                  const GZ = sZ.nextSibling,
                    pZ = sZ.parentNode;
                  if (aZ && pZ) {
                    pZ.removeChild(sZ), pZ.insertBefore(aZ, GZ), QZ.replace(fZ.id, aZ);
                    break
                  }
                } catch (GZ) {}
                if ("value" === ZZ && "TEXTAREA" === sZ.nodeName) {
                  const ZZ = sZ;
                  ZZ.childNodes.forEach((fZ => ZZ.removeChild(fZ)));
                  const fZ = null == (aZ = sZ.ownerDocument) ? void 0 : aZ.createTextNode(pZ);
                  fZ && ZZ.appendChild(fZ)
                } else sZ.setAttribute(ZZ, pZ);
                "rr_open_mode" === ZZ && "DIALOG" === sZ.nodeName && yr(sZ, fZ)
              } catch (yZ) {
                this.warn("An error occurred may due to the checkout feature.", yZ)
              } else if ("style" === ZZ) {
                const ZZ = pZ,
                  fZ = sZ;
                for (const QZ in ZZ)
                  if (!1 === ZZ[QZ]) fZ.style.removeProperty(QZ);
                  else if (ZZ[QZ] instanceof Array) {
                  const aZ = ZZ[QZ];
                  fZ.style.setProperty(QZ, aZ[0], aZ[1])
                } else {
                  const aZ = ZZ[QZ];
                  fZ.style.setProperty(QZ, aZ)
                }
              }
            }
        }))
      }
      applyScroll(ZZ, fZ) {
        var QZ, aZ;
        const sZ = this.mirror.getNode(ZZ.id);
        if (!sZ) return this.debugNodeNotFound(ZZ, ZZ.id);
        const GZ = this.mirror.getMeta(sZ);
        if (sZ === this.iframe.contentDocument) null == (QZ = this.iframe.contentWindow) || QZ.scrollTo({
          top: ZZ.y,
          left: ZZ.x,
          behavior: fZ ? "auto" : "smooth"
        });
        else if ((null == GZ ? void 0 : GZ.type) === Dp.Document) null == (aZ = sZ.defaultView) || aZ.scrollTo({
          top: ZZ.y,
          left: ZZ.x,
          behavior: fZ ? "auto" : "smooth"
        });
        else try {
          sZ.scrollTo({
            top: ZZ.y,
            left: ZZ.x,
            behavior: fZ ? "auto" : "smooth"
          })
        } catch (pZ) {}
      }
      applyInput(ZZ) {
        const fZ = this.mirror.getNode(ZZ.id);
        if (!fZ) return this.debugNodeNotFound(ZZ, ZZ.id);
        try {
          fZ.checked = ZZ.isChecked, fZ.value = ZZ.text
        } catch (QZ) {}
      }
      applySelection(ZZ) {
        try {
          const fZ = new Set,
            QZ = ZZ.PC.map((ZZ => {
              let {
                start: QZ,
                startOffset: aZ,
                end: sZ,
                endOffset: GZ
              } = ZZ;
              const pZ = this.mirror.getNode(QZ),
                yZ = this.mirror.getNode(sZ);
              if (!pZ || !yZ) return;
              const rZ = new Range;
              rZ.setStart(pZ, aZ), rZ.setEnd(yZ, GZ);
              const NZ = pZ.ownerDocument,
                gZ = null == NZ ? void 0 : NZ.getSelection();
              return gZ && fZ.add(gZ), {
                range: rZ,
                selection: gZ
              }
            }));
          fZ.forEach((ZZ => ZZ.removeAllRanges())), QZ.forEach((ZZ => {
            var fZ;
            return ZZ && (null == (fZ = ZZ.selection) ? void 0 : fZ.addRange(ZZ.range))
          }))
        } catch (fZ) {}
      }
      applyStyleSheetMutation(ZZ) {
        var fZ;
        let QZ = null;
        ZZ.styleId ? QZ = this.styleMirror.getStyle(ZZ.styleId) : ZZ.id && (QZ = (null == (fZ = this.mirror.getNode(ZZ.id)) ? void 0 : fZ.sheet) || null), QZ && (ZZ.source === ip.StyleSheetRule ? this.applyStyleSheetRule(ZZ, QZ) : ZZ.source === ip.StyleDeclaration && this.applyStyleDeclaration(ZZ, QZ))
      }
      applyStyleSheetRule(ZZ, fZ) {
        var QZ, aZ, sZ, GZ;
        if (null == (QZ = ZZ.adds) || QZ.forEach((ZZ => {
            let {
              rule: QZ,
              index: aZ
            } = ZZ;
            try {
              if (Array.isArray(aZ)) {
                const {
                  positions: ZZ,
                  index: sZ
                } = Sp(aZ), GZ = Wp(fZ.cssRules, ZZ);
                null == GZ || GZ.insertRule(QZ, sZ)
              } else {
                const ZZ = void 0 === aZ ? void 0 : Math.min(aZ, fZ.cssRules.length);
                null == fZ || fZ.insertRule(QZ, ZZ)
              }
            } catch (sZ) {}
          })), null == (aZ = ZZ.removes) || aZ.forEach((ZZ => {
            let {
              index: QZ
            } = ZZ;
            try {
              if (Array.isArray(QZ)) {
                const {
                  positions: ZZ,
                  index: aZ
                } = Sp(QZ), sZ = Wp(fZ.cssRules, ZZ);
                null == sZ || sZ.deleteRule(aZ || 0)
              } else null == fZ || fZ.deleteRule(QZ)
            } catch (aZ) {}
          })), "string" === typeof ZZ.replace) try {
          null == (sZ = fZ.replace) || sZ.call(fZ, ZZ.replace)
        } catch (pZ) {}
        if ("string" === typeof ZZ.replaceSync) try {
          null == (GZ = fZ.replaceSync) || GZ.call(fZ, ZZ.replaceSync)
        } catch (pZ) {}
      }
      applyStyleDeclaration(ZZ, fZ) {
        if (ZZ.set) {
          const QZ = Wp(fZ.rules, ZZ.index);
          (null == QZ ? void 0 : QZ.style) && QZ.style.setProperty(ZZ.set.property, ZZ.set.value, ZZ.set.priority)
        }
        if (ZZ.remove) {
          const QZ = Wp(fZ.rules, ZZ.index);
          (null == QZ ? void 0 : QZ.style) && QZ.style.removeProperty(ZZ.remove.property)
        }
      }
      applyAdoptedStyleSheet(ZZ) {
        var fZ;
        const QZ = this.mirror.getNode(ZZ.id);
        if (!QZ) return;
        null == (fZ = ZZ.styles) || fZ.forEach((ZZ => {
          var fZ;
          let aZ = null,
            sZ = null;
          if (Ap(QZ) ? sZ = (null == (fZ = QZ.ownerDocument) ? void 0 : fZ.defaultView) || null : "#document" === QZ.nodeName && (sZ = QZ.defaultView), sZ) try {
            aZ = new sZ.CSSStyleSheet, this.styleMirror.add(aZ, ZZ.styleId), this.applyStyleSheetRule({
              source: ip.StyleSheetRule,
              adds: ZZ.rules
            }, aZ)
          } catch (GZ) {}
        }));
        let aZ = 0;
        const sZ = (ZZ, fZ) => {
          const QZ = fZ.map((ZZ => this.styleMirror.getStyle(ZZ))).filter((ZZ => null !== ZZ));
          Ap(ZZ) ? ZZ.shadowRoot.adoptedStyleSheets = QZ : "#document" === ZZ.nodeName && (ZZ.adoptedStyleSheets = QZ), QZ.length !== fZ.length && aZ < 10 && (setTimeout((() => sZ(ZZ, fZ)), 0 + 100 * aZ), aZ++)
        };
        sZ(QZ, ZZ.styleIds)
      }
      legacy_resolveMissingNode(ZZ, fZ, QZ, aZ) {
        const {
          previousId: sZ,
          nextId: GZ
        } = aZ, pZ = sZ && ZZ[sZ], yZ = GZ && ZZ[GZ];
        if (pZ) {
          const {
            node: aZ,
            mutation: sZ
          } = pZ;
          fZ.insertBefore(aZ, QZ), delete ZZ[sZ.node.id], delete this.legacy_missingNodeRetryMap[sZ.node.id], (sZ.previousId || sZ.nextId) && this.legacy_resolveMissingNode(ZZ, fZ, aZ, sZ)
        }
        if (yZ) {
          const {
            node: aZ,
            mutation: sZ
          } = yZ;
          fZ.insertBefore(aZ, QZ.nextSibling), delete ZZ[sZ.node.id], delete this.legacy_missingNodeRetryMap[sZ.node.id], (sZ.previousId || sZ.nextId) && this.legacy_resolveMissingNode(ZZ, fZ, aZ, sZ)
        }
      }
      moveAndHover(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.mirror.getNode(QZ);
        if (!GZ) return this.debugNodeNotFound(sZ, QZ);
        const pZ = bp(GZ, this.iframe),
          yZ = ZZ * pZ.absoluteScale + pZ.x,
          rZ = fZ * pZ.absoluteScale + pZ.y;
        this.mouse.style.left = `${yZ}px`, this.mouse.style.top = `${rZ}px`, aZ || this.drawMouseTail({
          x: yZ,
          y: rZ
        }), this.hoverElements(GZ)
      }
      drawMouseTail(ZZ) {
        if (!this.mouseTail) return;
        const {
          lineCap: fZ,
          lineWidth: QZ,
          strokeStyle: aZ,
          duration: sZ
        } = !0 === this.config.mouseTail ? Ir : Object.assign({}, Ir, this.config.mouseTail), GZ = () => {
          if (!this.mouseTail) return;
          const ZZ = this.mouseTail.getContext("2d");
          ZZ && this.tailPositions.length && (ZZ.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ZZ.beginPath(), ZZ.lineWidth = QZ, ZZ.lineCap = fZ, ZZ.strokeStyle = aZ, ZZ.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((fZ => ZZ.lineTo(fZ.x, fZ.y))), ZZ.stroke())
        };
        this.tailPositions.push(ZZ), GZ(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((fZ => fZ !== ZZ)), GZ()
        }), sZ / this.speedService.state.context.timer.speed)
      }
      hoverElements(ZZ) {
        var fZ;
        null == (fZ = this.lastHoveredRootNode || this.iframe.contentDocument) || fZ.querySelectorAll(".\\:hover").forEach((ZZ => {
          ZZ.classList.remove(":hover")
        })), this.lastHoveredRootNode = ZZ.getRootNode();
        let QZ = ZZ;
        for (; QZ;) QZ.classList && QZ.classList.add(":hover"), QZ = QZ.parentElement
      }
      isUserInteraction(ZZ) {
        return ZZ.type === tp.IncrementalSnapshot && (ZZ.data.source > ip.Mutation && ZZ.data.source <= ip.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Vp.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ZZ, fZ) {
        this.warn(`Node with id '${fZ}' not found. `, ZZ)
      }
      warnCanvasMutationFailed(ZZ, fZ) {
        this.warn("Has error on canvas update", fZ, "canvas mutation:", ZZ)
      }
      debugNodeNotFound(ZZ, fZ) {
        this.debug(`Node with id '${fZ}' not found. `, ZZ)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          this.config.logger.warn(gr, ...fZ)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          this.config.logger.log(gr, ...fZ)
        }
      }
    }
    const {
      addCustomEvent: vr
    } = ty, {
      freezePage: ur
    } = ty, {
      takeFullSnapshot: qr
    } = ty
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);