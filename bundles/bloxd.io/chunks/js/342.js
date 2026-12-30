/*! For license information please see 1snwdh.342.2790579c.chunk.js.LICENSE.txt */
export const id = 342;
export const ids = [342];
export const modules = {
  44651: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => HT,
      h: () => QT,
      l: () => rT,
      m: () => sn
    });
    var cD, mD = Object.defineProperty,
      kD = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? mD(DD, ED, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aD
      }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD),
      TD = Object.defineProperty,
      vD = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? TD(DD, ED, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aD
      }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD),
      nD = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(nD || {});
    const sD = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ID = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      uD = {},
      yD = {};

    function SD(DD) {
      if (uD[DD]) return uD[DD];
      const ED = globalThis[DD],
        aD = ED.prototype,
        cD = DD in sD ? sD[DD] : void 0,
        mD = Boolean(cD && cD.every((DD => {
          var ED, cD;
          return Boolean(null == (cD = null == (ED = Object.getOwnPropertyDescriptor(aD, DD)) ? void 0 : ED.get) ? void 0 : cD.toString().includes("[native code]"))
        }))),
        kD = DD in ID ? ID[DD] : void 0,
        TD = Boolean(kD && kD.every((DD => {
          var ED;
          return "function" === typeof aD[DD] && (null == (ED = aD[DD]) ? void 0 : ED.toString().includes("[native code]"))
        })));
      if (mD && TD && !globalThis.Zone) return uD[DD] = ED.prototype, ED.prototype;
      try {
        const cD = document.createElement("iframe");
        cD.style.display = "none", document.body.appendChild(cD);
        const mD = cD.contentWindow;
        if (!mD) return ED.prototype;
        const kD = mD[DD].prototype;
        if (!kD) return cD.remove(), aD;
        const TD = navigator.userAgent;
        return TD.includes("Safari") && !TD.includes("Chrome") ? (cD.classList.add("rr-block"), cD.setAttribute("__rrwebUntaintedMutationObserver", ""), yD[DD] = () => cD.remove()) : cD.remove(), uD[DD] = kD
      } catch {
        return aD
      }
    }
    const CD = {};

    function FD(DD, ED, aD) {
      var cD, mD;
      const kD = null == (cD = CD[DD]) ? void 0 : cD[aD];
      if (kD) return kD.call(ED);
      const TD = SD(DD),
        vD = null == (mD = Object.getOwnPropertyDescriptor(TD, aD)) ? void 0 : mD.get;
      return vD ? ((CD[DD] || (CD[DD] = {}))[aD] = vD, vD.call(ED)) : ED[aD]
    }
    const jD = {};

    function VD(DD, ED, aD) {
      const cD = `${DD}.${String(aD)}`;
      if (jD[cD]) return jD[cD].bind(ED);
      const mD = SD(DD)[aD];
      return "function" !== typeof mD ? ED[aD] : (jD[cD] = mD, mD.bind(ED))
    }
    let eD = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (eD = () => (new Date).getTime());
    const bD = {
      ownerDocument: function(DD) {
        return FD("Node", DD, "ownerDocument")
      },
      childNodes: function(DD) {
        return FD("Node", DD, "childNodes")
      },
      parentNode: function(DD) {
        return FD("Node", DD, "parentNode")
      },
      parentElement: function(DD) {
        return FD("Node", DD, "parentElement")
      },
      textContent: function(DD) {
        return FD("Node", DD, "textContent")
      },
      firstChild: function(DD) {
        return FD("Node", DD, "firstChild")
      },
      lastChild: function(DD) {
        return FD("Node", DD, "lastChild")
      },
      nextSibling: function(DD) {
        return FD("Node", DD, "nextSibling")
      },
      previousSibling: function(DD) {
        return FD("Node", DD, "previousSibling")
      },
      contains: function(DD, ED) {
        return VD("Node", DD, "contains")(ED)
      },
      getRootNode: function(DD) {
        return VD("Node", DD, "getRootNode")()
      },
      host: function(DD) {
        return DD && "host" in DD ? FD("ShadowRoot", DD, "host") : null
      },
      styleSheets: function(DD) {
        return DD.styleSheets
      },
      shadowRoot: function(DD) {
        return DD && "shadowRoot" in DD ? FD("Element", DD, "shadowRoot") : null
      },
      querySelector: function(DD, ED) {
        return FD("Element", DD, "querySelector")(ED)
      },
      querySelectorAll: function(DD, ED) {
        return FD("Element", DD, "querySelectorAll")(ED)
      },
      nowTimestamp: eD,
      mutationObserverCtor: function() {
        return [SD("MutationObserver").constructor, yD.MutationObserver ?? (() => {})]
      },
      patch: function(DD, ED, aD) {
        try {
          if (!(ED in DD)) return () => {};
          const cD = DD[ED],
            mD = aD(cD);
          return "function" === typeof mD && (mD.prototype = mD.prototype || {}, Object.defineProperties(mD, {
            __rrweb_original__: {
              enumerable: !1,
              value: cD
            }
          })), DD[ED] = mD, () => {
            DD[ED] = cD
          }
        } catch {
          return () => {}
        }
      }
    };

    function WD(DD) {
      return DD.nodeType === DD.ELEMENT_NODE
    }

    function wD(DD) {
      const ED = DD && "host" in DD && "mode" in DD && bD.host(DD) || null;
      return Boolean(ED && "shadowRoot" in ED && bD.shadowRoot(ED) === DD)
    }

    function MD(DD) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(DD)
    }

    function AD(DD) {
      try {
        const aD = DD.rules || DD.cssRules;
        if (!aD) return null;
        let cD = DD.href;
        !cD && DD.ownerNode && (cD = DD.ownerNode.baseURI);
        const mD = Array.from(aD, (DD => PD(DD, cD))).join("");
        return (ED = mD).includes(" background-clip: text;") && !ED.includes(" -webkit-background-clip: text;") && (ED = ED.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ED
      } catch (aD) {
        return null
      }
      var ED
    }

    function PD(DD, ED) {
      if (function(DD) {
          return "styleSheet" in DD
        }(DD)) {
        let ED;
        try {
          ED = AD(DD.styleSheet) || function(DD) {
            const {
              cssText: ED
            } = DD;
            if (ED.split('"').length < 3) return ED;
            const aD = ["@import", `url(${JSON.stringify(DD.href)})`];
            return "" === DD.layerName ? aD.push("layer") : DD.layerName && aD.push(`layer(${DD.layerName})`), DD.supportsText && aD.push(`supports(${DD.supportsText})`), DD.media.length && aD.push(DD.media.mediaText), aD.join(" ") + ";"
          }(DD)
        } catch (aD) {
          ED = DD.cssText
        }
        return DD.styleSheet.href ? XD(ED, DD.styleSheet.href) : ED
      } {
        let aD = DD.cssText;
        return function(DD) {
          return "selectorText" in DD
        }(DD) && DD.selectorText.includes(":") && (aD = function(DD) {
          const ED = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return DD.replace(ED, "$1\\$2")
        }(aD)), ED ? XD(aD, ED) : aD
      }
    }
    class ND {
      constructor() {
        vD(this, "idNodeMap", new Map), vD(this, "nodeMetaMap", new WeakMap)
      }
      getId(DD) {
        var ED;
        if (!DD) return -1;
        return (null == (ED = this.getMeta(DD)) ? void 0 : ED.id) ?? -1
      }
      getNode(DD) {
        return this.idNodeMap.get(DD) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(DD) {
        return this.nodeMetaMap.get(DD) || null
      }
      removeNodeFromMap(DD) {
        const ED = this.getId(DD);
        this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
      }
      has(DD) {
        return this.idNodeMap.has(DD)
      }
      hasNode(DD) {
        return this.nodeMetaMap.has(DD)
      }
      add(DD, ED) {
        const aD = ED.id;
        this.idNodeMap.set(aD, DD), this.nodeMetaMap.set(DD, ED)
      }
      replace(DD, ED) {
        const aD = this.getNode(DD);
        if (aD) {
          const DD = this.nodeMetaMap.get(aD);
          DD && this.nodeMetaMap.set(ED, DD)
        }
        this.idNodeMap.set(DD, ED)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function GD() {
      return new ND
    }

    function tD(DD) {
      let {
        element: ED,
        maskInputOptions: aD,
        tagName: cD,
        type: mD,
        value: kD,
        maskInputFn: TD
      } = DD, vD = kD || "";
      const nD = mD && KD(mD);
      return (aD[cD.toLowerCase()] || nD && aD[nD]) && (vD = TD ? TD(vD, ED) : "*".repeat(vD.length)), vD
    }

    function KD(DD) {
      return DD.toLowerCase()
    }
    const HD = "__rrweb_original__";

    function QD(DD) {
      const ED = DD.type;
      return DD.hasAttribute("data-rr-is-password") ? "password" : ED ? KD(ED) : null
    }

    function rD(DD, ED) {
      let aD;
      try {
        aD = new URL(DD, ED ?? window.location.href)
      } catch (mD) {
        return null
      }
      const cD = aD.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == cD ? void 0 : cD[1]) ?? null
    }
    const qD = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      BD = /^(?:[a-z+]+:)?\/\//i,
      JD = /^www\..*/i,
      RD = /^(data:)([^,]*),(.*)/i;

    function XD(DD, ED) {
      return (DD || "").replace(qD, ((DD, aD, cD, mD, kD, TD) => {
        const vD = cD || kD || TD,
          nD = aD || mD || "";
        if (!vD) return DD;
        if (BD.test(vD) || JD.test(vD)) return `url(${nD}${vD}${nD})`;
        if (RD.test(vD)) return `url(${nD}${vD}${nD})`;
        if ("/" === vD[0]) return `url(${nD}${function(DD){let ED="";return ED=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],ED=ED.split("?")[0],ED}(ED)+vD}${nD})`;
        const sD = vD.split("#")[0],
          ID = vD.substring(sD.length),
          uD = ED.split("#")[0].split("/"),
          yD = sD.split("/");
        uD.pop();
        for (const ED of yD) "." !== ED && (".." === ED ? uD.pop() : uD.push(ED));
        return `url(${nD}${uD.join("/")}${ID}${nD})`
      }))
    }
    const oD = "(?:/\\*[^*]*\\*/)|[\\s;]",
      LD = new RegExp(`${oD}|\\b(0)px?`, "g"),
      xD = new RegExp(oD, "g");

    function iD(DD) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? DD.replace(xD, "") : DD.replace(LD, "$1")
    }

    function zD(DD, ED) {
      return function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = Array.from(ED.childNodes),
          mD = [];
        let kD = 0;
        if (cD.length > 1 && DD && "string" === typeof DD) {
          let ED = iD(DD, aD);
          const TD = ED.length / DD.length;
          for (let vD = 1; vD < cD.length; vD++)
            if (cD[vD].textContent && "string" === typeof cD[vD].textContent) {
              const nD = iD(cD[vD].textContent, aD),
                sD = 100;
              let ID = 3;
              for (; ID < nD.length && (nD[ID].match(/[a-zA-Z0-9]/) || -1 !== nD.indexOf(nD.substring(0, ID), 1)); ID++);
              for (; ID < nD.length; ID++) {
                let uD = nD.substring(0, ID),
                  yD = ED.split(uD),
                  SD = -1;
                if (2 === yD.length) SD = yD[0].length;
                else if (yD.length > 2 && "" === yD[0] && "" !== cD[vD - 1].textContent) SD = ED.indexOf(uD, 1);
                else if (1 === yD.length) {
                  if (uD = uD.substring(0, uD.length - 1), yD = ED.split(uD), yD.length <= 1) return mD.push(DD), mD;
                  ID = sD + 1
                } else ID === nD.length - 1 && (SD = ED.indexOf(uD));
                if (yD.length >= 2 && ID > sD) {
                  const DD = cD[vD - 1].textContent;
                  if (DD && "string" === typeof DD) {
                    const aD = iD(DD).length;
                    SD = ED.indexOf(uD, aD)
                  } - 1 === SD && (SD = yD[0].length)
                }
                if (-1 !== SD) {
                  let vD = Math.floor(SD / TD);
                  for (; vD > 0 && vD < DD.length;) {
                    if (kD += 1, kD > 50 * cD.length) return mD.push(DD), mD;
                    const nD = iD(DD.substring(0, vD), aD);
                    if (nD.length === SD) {
                      mD.push(DD.substring(0, vD)), DD = DD.substring(vD), ED = ED.substring(SD);
                      break
                    }
                    nD.length < SD ? vD += Math.max(1, Math.floor((SD - nD.length) / TD)) : vD -= Math.max(1, Math.floor((nD.length - SD) * TD))
                  }
                  break
                }
              }
            }
        }
        return mD.push(DD), mD
      }(DD, ED).join("/* rr_split */")
    }
    let fD = 1;
    const lD = new RegExp("[^a-z0-9-_:]");

    function hD() {
      return fD++
    }
    let YD, UD;
    const pD = /^[^ \t\n\r\u000c]+/,
      gD = /^[, \t\n\r\u000c]+/;
    const ZD = new WeakMap;

    function OD(DD, ED) {
      return ED && "" !== ED.trim() ? DE(DD, ED) : ED
    }

    function dD(DD) {
      return Boolean("svg" === DD.tagName || DD.ownerSVGElement)
    }

    function DE(DD, ED) {
      let aD = ZD.get(DD);
      if (aD || (aD = DD.createElement("a"), ZD.set(DD, aD)), ED) {
        if (ED.startsWith("blob:") || ED.startsWith("data:")) return ED
      } else ED = "";
      return aD.setAttribute("href", ED), aD.href
    }

    function EE(DD, ED, aD, cD) {
      return cD ? "src" === aD || "href" === aD && ("use" !== ED || "#" !== cD[0]) || "xlink:href" === aD && "#" !== cD[0] || "background" === aD && ["table", "td", "th"].includes(ED) ? OD(DD, cD) : "srcset" === aD ? function(DD, ED) {
        if ("" === ED.trim()) return ED;
        let aD = 0;

        function cD(DD) {
          let cD;
          const mD = DD.exec(ED.substring(aD));
          return mD ? (cD = mD[0], aD += cD.length, cD) : ""
        }
        const mD = [];
        for (; cD(gD), !(aD >= ED.length);) {
          let kD = cD(pD);
          if ("," === kD.slice(-1)) kD = OD(DD, kD.substring(0, kD.length - 1)), mD.push(kD);
          else {
            let cD = "";
            kD = OD(DD, kD);
            let TD = !1;
            for (;;) {
              const DD = ED.charAt(aD);
              if ("" === DD) {
                mD.push((kD + cD).trim());
                break
              }
              if (TD) ")" === DD && (TD = !1);
              else {
                if ("," === DD) {
                  aD += 1, mD.push((kD + cD).trim());
                  break
                }
                "(" === DD && (TD = !0)
              }
              cD += DD, aD += 1
            }
          }
        }
        return mD.join(", ")
      }(DD, cD) : "style" === aD ? XD(cD, DE(DD)) : "object" === ED && "data" === aD ? OD(DD, cD) : cD : cD
    }

    function aE(DD, ED, aD) {
      return ["video", "audio"].includes(DD) && "autoplay" === KD(ED)
    }

    function cE(DD, ED, aD) {
      if (!DD) return !1;
      if (DD.nodeType !== DD.ELEMENT_NODE) return !!aD && cE(bD.parentNode(DD), ED, aD);
      for (let cD = DD.classList.length; cD--;) {
        const aD = DD.classList[cD];
        if (ED.test(aD)) return !0
      }
      return !!aD && cE(bD.parentNode(DD), ED, aD)
    }

    function mE(DD, ED, aD, cD) {
      let mD;
      if (WD(DD)) {
        if (mD = DD, !bD.childNodes(mD).length) return !1
      } else {
        if (null === bD.parentElement(DD)) return !1;
        mD = bD.parentElement(DD)
      }
      try {
        if ("string" === typeof ED) {
          if (cD) {
            if (mD.closest(`.${ED}`)) return !0
          } else if (mD.classList.contains(ED)) return !0
        } else if (cE(mD, ED, cD)) return !0;
        if (aD)
          if (cD) {
            if (mD.closest(aD)) return !0
          } else if (mD.matches(aD)) return !0
      } catch (kD) {}
      return !1
    }

    function kE(DD, ED) {
      const {
        doc: aD,
        mirror: cD,
        blockClass: mD,
        blockSelector: kD,
        needsMask: TD,
        inlineStylesheet: vD,
        maskInputOptions: sD = {},
        maskTextFn: ID,
        maskInputFn: uD,
        dataURLOptions: yD = {},
        inlineImages: SD,
        recordCanvas: CD,
        keepIframeSrcFn: FD,
        newlyAddedElement: jD = !1,
        cssCaptured: VD = !1
      } = ED, eD = function(DD, ED) {
        if (!ED.hasNode(DD)) return;
        const aD = ED.getId(DD);
        return 1 === aD ? void 0 : aD
      }(aD, cD);
      switch (DD.nodeType) {
        case DD.DOCUMENT_NODE:
          return "CSS1Compat" !== DD.compatMode ? {
            type: nD.Document,
            childNodes: [],
            compatMode: DD.compatMode
          } : {
            type: nD.Document,
            childNodes: []
          };
        case DD.DOCUMENT_TYPE_NODE:
          return {
            type: nD.DocumentType, name: DD.name, publicId: DD.publicId, systemId: DD.systemId, rootId: eD
          };
        case DD.ELEMENT_NODE:
          return function(DD, ED) {
            const {
              doc: aD,
              blockClass: cD,
              blockSelector: mD,
              inlineStylesheet: kD,
              maskInputOptions: TD = {},
              maskInputFn: vD,
              dataURLOptions: sD = {},
              inlineImages: ID,
              recordCanvas: uD,
              keepIframeSrcFn: yD,
              newlyAddedElement: SD = !1,
              rootId: CD
            } = ED, FD = function(DD, ED, aD) {
              try {
                if ("string" === typeof ED) {
                  if (DD.classList.contains(ED)) return !0
                } else
                  for (let aD = DD.classList.length; aD--;) {
                    const cD = DD.classList[aD];
                    if (ED.test(cD)) return !0
                  }
                if (aD) return DD.matches(aD)
              } catch (cD) {}
              return !1
            }(DD, cD, mD), jD = function(DD) {
              if (DD instanceof HTMLFormElement) return "form";
              const ED = KD(DD.tagName);
              return lD.test(ED) ? "div" : ED
            }(DD);
            let VD = {};
            const eD = DD.attributes.length;
            for (let nD = 0; nD < eD; nD++) {
              const ED = DD.attributes[nD];
              aE(jD, ED.name, ED.value) || (VD[ED.name] = EE(aD, jD, KD(ED.name), ED.value))
            }
            if ("link" === jD && kD) {
              const ED = Array.from(aD.styleSheets).find((ED => ED.href === DD.href));
              let cD = null;
              ED && (cD = AD(ED)), cD && (delete VD.rel, delete VD.href, VD._cssText = cD)
            }
            if ("style" === jD && DD.sheet) {
              let ED = AD(DD.sheet);
              ED && (DD.childNodes.length > 1 && (ED = zD(ED, DD)), VD._cssText = ED)
            }
            if (["input", "textarea", "select"].includes(jD)) {
              const ED = DD.value,
                aD = DD.checked;
              "radio" !== VD.type && "checkbox" !== VD.type && "submit" !== VD.type && "button" !== VD.type && ED ? VD.value = tD({
                element: DD,
                type: QD(DD),
                tagName: jD,
                value: ED,
                maskInputOptions: TD,
                maskInputFn: vD
              }) : aD && (VD.checked = aD)
            }
            "option" === jD && (DD.selected && !TD.select ? VD.selected = !0 : delete VD.selected);
            "dialog" === jD && DD.open && (VD.rr_open_mode = DD.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === jD && uD)
              if ("2d" === DD.__context)(function(DD) {
                const ED = DD.getContext("2d");
                if (!ED) return !0;
                for (let aD = 0; aD < DD.width; aD += 50)
                  for (let cD = 0; cD < DD.height; cD += 50) {
                    const mD = ED.getImageData,
                      kD = HD in mD ? mD[HD] : mD;
                    if (new Uint32Array(kD.call(ED, aD, cD, Math.min(50, DD.width - aD), Math.min(50, DD.height - cD)).data.buffer).some((DD => 0 !== DD))) return !1
                  }
                return !0
              })(DD) || (VD.rr_dataURL = DD.toDataURL(sD.type, sD.quality));
              else if (!("__context" in DD)) {
              const ED = DD.toDataURL(sD.type, sD.quality),
                cD = aD.createElement("canvas");
              cD.width = DD.width, cD.height = DD.height;
              ED !== cD.toDataURL(sD.type, sD.quality) && (VD.rr_dataURL = ED)
            }
            if ("img" === jD && ID) {
              YD || (YD = aD.createElement("canvas"), UD = YD.getContext("2d"));
              const ED = DD,
                cD = ED.currentSrc || ED.getAttribute("src") || "<unknown-src>",
                mD = ED.crossOrigin,
                kD = () => {
                  ED.removeEventListener("load", kD);
                  try {
                    YD.width = ED.naturalWidth, YD.height = ED.naturalHeight, UD.drawImage(ED, 0, 0), VD.rr_dataURL = YD.toDataURL(sD.type, sD.quality)
                  } catch (DD) {
                    if ("anonymous" !== ED.crossOrigin) return ED.crossOrigin = "anonymous", void(ED.complete && 0 !== ED.naturalWidth ? kD() : ED.addEventListener("load", kD));
                    console.warn(`Cannot inline img src=${cD}! Error: ${DD}`)
                  }
                  "anonymous" === ED.crossOrigin && (mD ? VD.crossOrigin = mD : ED.removeAttribute("crossorigin"))
                };
              ED.complete && 0 !== ED.naturalWidth ? kD() : ED.addEventListener("load", kD)
            }
            if (["audio", "video"].includes(jD)) {
              const ED = VD;
              ED.rr_mediaState = DD.paused ? "paused" : "played", ED.rr_mediaCurrentTime = DD.currentTime, ED.rr_mediaPlaybackRate = DD.playbackRate, ED.rr_mediaMuted = DD.muted, ED.rr_mediaLoop = DD.loop, ED.rr_mediaVolume = DD.volume
            }
            SD || (DD.scrollLeft && (VD.rr_scrollLeft = DD.scrollLeft), DD.scrollTop && (VD.rr_scrollTop = DD.scrollTop));
            if (FD) {
              const {
                width: ED,
                height: aD
              } = DD.getBoundingClientRect();
              VD = {
                class: VD.class,
                rr_width: `${ED}px`,
                rr_height: `${aD}px`
              }
            }
            "iframe" !== jD || yD(VD.src) || (DD.contentDocument || (VD.rr_src = VD.src), delete VD.src);
            let bD;
            try {
              customElements.get(jD) && (bD = !0)
            } catch (WD) {}
            return {
              type: nD.Element,
              tagName: jD,
              attributes: VD,
              childNodes: [],
              isSVG: dD(DD) || void 0,
              needBlock: FD,
              rootId: CD,
              isCustom: bD
            }
          }(DD, {
            doc: aD,
            blockClass: mD,
            blockSelector: kD,
            inlineStylesheet: vD,
            maskInputOptions: sD,
            maskInputFn: uD,
            dataURLOptions: yD,
            inlineImages: SD,
            recordCanvas: CD,
            keepIframeSrcFn: FD,
            newlyAddedElement: jD,
            rootId: eD
          });
        case DD.TEXT_NODE:
          return function(DD, ED) {
            const {
              needsMask: aD,
              maskTextFn: cD,
              rootId: mD,
              cssCaptured: kD
            } = ED, TD = bD.parentNode(DD), vD = TD && TD.tagName;
            let sD = "";
            const ID = "STYLE" === vD || void 0,
              uD = "SCRIPT" === vD || void 0;
            uD ? sD = "SCRIPT_PLACEHOLDER" : kD || (sD = bD.textContent(DD), ID && sD && (sD = XD(sD, DE(ED.doc))));
            !ID && !uD && sD && aD && (sD = cD ? cD(sD, bD.parentElement(DD)) : sD.replace(/[\S]/g, "*"));
            return {
              type: nD.Text,
              textContent: sD || "",
              rootId: mD
            }
          }(DD, {
            doc: aD,
            needsMask: TD,
            maskTextFn: ID,
            rootId: eD,
            cssCaptured: VD
          });
        case DD.CDATA_SECTION_NODE:
          return {
            type: nD.CDATA, textContent: "", rootId: eD
          };
        case DD.COMMENT_NODE:
          return {
            type: nD.Comment, textContent: bD.textContent(DD) || "", rootId: eD
          };
        default:
          return !1
      }
    }

    function TE(DD) {
      return void 0 === DD || null === DD ? "" : DD.toLowerCase()
    }

    function vE(DD) {
      return !0 === DD || "all" === DD ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === DD,
        headMetaDescKeywords: "all" === DD,
        headTitleMutations: "all" === DD
      } : DD || {}
    }

    function nE(DD, ED) {
      const {
        doc: aD,
        mirror: cD,
        blockClass: mD,
        blockSelector: kD,
        maskTextClass: TD,
        maskTextSelector: vD,
        skipChild: sD = !1,
        inlineStylesheet: ID = !0,
        maskInputOptions: uD = {},
        maskTextFn: yD,
        maskInputFn: SD,
        slimDOMOptions: CD,
        dataURLOptions: FD = {},
        inlineImages: jD = !1,
        recordCanvas: VD = !1,
        onSerialize: eD,
        onIframeLoad: AD,
        iframeLoadTimeout: PD = 5e3,
        onStylesheetLoad: ND,
        stylesheetLoadTimeout: GD = 5e3,
        keepIframeSrcFn: tD = () => !1,
        newlyAddedElement: KD = !1,
        cssCaptured: HD = !1
      } = ED;
      let {
        needsMask: QD
      } = ED, {
        preserveWhiteSpace: qD = !0
      } = ED;
      if (!QD) {
        QD = mE(DD, TD, vD, void 0 === QD)
      }
      const BD = kE(DD, {
        doc: aD,
        mirror: cD,
        blockClass: mD,
        blockSelector: kD,
        needsMask: QD,
        inlineStylesheet: ID,
        maskInputOptions: uD,
        maskTextFn: yD,
        maskInputFn: SD,
        dataURLOptions: FD,
        inlineImages: jD,
        recordCanvas: VD,
        keepIframeSrcFn: tD,
        newlyAddedElement: KD,
        cssCaptured: HD
      });
      if (!BD) return console.warn(DD, "not serialized"), null;
      let JD;
      JD = cD.hasNode(DD) ? cD.getId(DD) : function(DD, ED) {
        if (ED.comment && DD.type === nD.Comment) return !0;
        if (DD.type === nD.Element) {
          if (ED.script && ("script" === DD.tagName || "link" === DD.tagName && ("preload" === DD.attributes.rel && "script" === DD.attributes.as || "modulepreload" === DD.attributes.rel) || "link" === DD.tagName && "prefetch" === DD.attributes.rel && "string" === typeof DD.attributes.href && "js" === rD(DD.attributes.href))) return !0;
          if (ED.headFavicon && ("link" === DD.tagName && "shortcut icon" === DD.attributes.rel || "meta" === DD.tagName && (TE(DD.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === TE(DD.attributes.name) || "icon" === TE(DD.attributes.rel) || "apple-touch-icon" === TE(DD.attributes.rel) || "shortcut icon" === TE(DD.attributes.rel)))) return !0;
          if ("meta" === DD.tagName) {
            if (ED.headMetaDescKeywords && TE(DD.attributes.name).match(/^description|keywords$/)) return !0;
            if (ED.headMetaSocial && (TE(DD.attributes.property).match(/^(og|twitter|fb):/) || TE(DD.attributes.name).match(/^(og|twitter):/) || "pinterest" === TE(DD.attributes.name))) return !0;
            if (ED.headMetaRobots && ("robots" === TE(DD.attributes.name) || "googlebot" === TE(DD.attributes.name) || "bingbot" === TE(DD.attributes.name))) return !0;
            if (ED.headMetaHttpEquiv && void 0 !== DD.attributes["http-equiv"]) return !0;
            if (ED.headMetaAuthorship && ("author" === TE(DD.attributes.name) || "generator" === TE(DD.attributes.name) || "framework" === TE(DD.attributes.name) || "publisher" === TE(DD.attributes.name) || "progid" === TE(DD.attributes.name) || TE(DD.attributes.property).match(/^article:/) || TE(DD.attributes.property).match(/^product:/))) return !0;
            if (ED.headMetaVerification && ("google-site-verification" === TE(DD.attributes.name) || "yandex-verification" === TE(DD.attributes.name) || "csrf-token" === TE(DD.attributes.name) || "p:domain_verify" === TE(DD.attributes.name) || "verify-v1" === TE(DD.attributes.name) || "verification" === TE(DD.attributes.name) || "shopify-checkout-api-token" === TE(DD.attributes.name))) return !0
          }
        }
        return !1
      }(BD, CD) || !qD && BD.type === nD.Text && !BD.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : hD();
      const RD = Object.assign(BD, {
        id: JD
      });
      if (cD.add(DD, RD), -2 === JD) return null;
      eD && eD(DD);
      let XD = !sD;
      if (RD.type === nD.Element) {
        XD = XD && !RD.needBlock, delete RD.needBlock;
        const ED = bD.shadowRoot(DD);
        ED && MD(ED) && (RD.isShadowHost = !0)
      }
      if ((RD.type === nD.Document || RD.type === nD.Element) && XD) {
        CD.headWhitespace && RD.type === nD.Element && "head" === RD.tagName && (qD = !1);
        const ED = {
          doc: aD,
          mirror: cD,
          blockClass: mD,
          blockSelector: kD,
          needsMask: QD,
          maskTextClass: TD,
          maskTextSelector: vD,
          skipChild: sD,
          inlineStylesheet: ID,
          maskInputOptions: uD,
          maskTextFn: yD,
          maskInputFn: SD,
          slimDOMOptions: CD,
          dataURLOptions: FD,
          inlineImages: jD,
          recordCanvas: VD,
          preserveWhiteSpace: qD,
          onSerialize: eD,
          onIframeLoad: AD,
          iframeLoadTimeout: PD,
          onStylesheetLoad: ND,
          stylesheetLoadTimeout: GD,
          keepIframeSrcFn: tD,
          cssCaptured: !1
        };
        if (RD.type === nD.Element && "textarea" === RD.tagName && void 0 !== RD.attributes.value);
        else {
          RD.type === nD.Element && void 0 !== RD.attributes._cssText && "string" === typeof RD.attributes._cssText && (ED.cssCaptured = !0);
          for (const aD of Array.from(bD.childNodes(DD))) {
            const DD = nE(aD, ED);
            DD && RD.childNodes.push(DD)
          }
        }
        let wD = null;
        if (WD(DD) && (wD = bD.shadowRoot(DD)))
          for (const DD of Array.from(bD.childNodes(wD))) {
            const aD = nE(DD, ED);
            aD && (MD(wD) && (aD.isShadow = !0), RD.childNodes.push(aD))
          }
      }
      const oD = bD.parentNode(DD);
      return oD && wD(oD) && MD(oD) && (RD.isShadow = !0), RD.type === nD.Element && "iframe" === RD.tagName && function(DD, ED, aD) {
        const cD = DD.contentWindow;
        if (!cD) return;
        let mD, kD = !1;
        try {
          mD = cD.document.readyState
        } catch (vD) {
          return
        }
        if ("complete" !== mD) {
          const cD = setTimeout((() => {
            kD || (ED(), kD = !0)
          }), aD);
          return void DD.addEventListener("load", (() => {
            clearTimeout(cD), kD = !0, ED()
          }))
        }
        const TD = "about:blank";
        if (cD.location.href !== TD || DD.src === TD || "" === DD.src) return setTimeout(ED, 0), DD.addEventListener("load", ED);
        DD.addEventListener("load", ED)
      }(DD, (() => {
        const ED = DD.contentDocument;
        if (ED && AD) {
          const aD = nE(ED, {
            doc: ED,
            mirror: cD,
            blockClass: mD,
            blockSelector: kD,
            needsMask: QD,
            maskTextClass: TD,
            maskTextSelector: vD,
            skipChild: !1,
            inlineStylesheet: ID,
            maskInputOptions: uD,
            maskTextFn: yD,
            maskInputFn: SD,
            slimDOMOptions: CD,
            dataURLOptions: FD,
            inlineImages: jD,
            recordCanvas: VD,
            preserveWhiteSpace: qD,
            onSerialize: eD,
            onIframeLoad: AD,
            iframeLoadTimeout: PD,
            onStylesheetLoad: ND,
            stylesheetLoadTimeout: GD,
            keepIframeSrcFn: tD
          });
          aD && AD(DD, aD)
        }
      }), PD), RD.type === nD.Element && "link" === RD.tagName && "string" === typeof RD.attributes.rel && ("stylesheet" === RD.attributes.rel || "preload" === RD.attributes.rel && "string" === typeof RD.attributes.href && "css" === rD(RD.attributes.href)) && function(DD, ED, aD) {
        let cD, mD = !1;
        try {
          cD = DD.sheet
        } catch (TD) {
          return
        }
        if (cD) return;
        const kD = setTimeout((() => {
          mD || (ED(), mD = !0)
        }), aD);
        DD.addEventListener("load", (() => {
          clearTimeout(kD), mD = !0, ED()
        }))
      }(DD, (() => {
        if (ND) {
          const ED = nE(DD, {
            doc: aD,
            mirror: cD,
            blockClass: mD,
            blockSelector: kD,
            needsMask: QD,
            maskTextClass: TD,
            maskTextSelector: vD,
            skipChild: !1,
            inlineStylesheet: ID,
            maskInputOptions: uD,
            maskTextFn: yD,
            maskInputFn: SD,
            slimDOMOptions: CD,
            dataURLOptions: FD,
            inlineImages: jD,
            recordCanvas: VD,
            preserveWhiteSpace: qD,
            onSerialize: eD,
            onIframeLoad: AD,
            iframeLoadTimeout: PD,
            onStylesheetLoad: ND,
            stylesheetLoadTimeout: GD,
            keepIframeSrcFn: tD
          });
          ED && ND(DD, ED)
        }
      }), GD), RD
    }
    const sE = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      IE = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(DD) {
            DD.params.match(sE) && (DD.params = DD.params.replace(sE, "$1-$2"))
          }
        })
      },
      uE = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const DD = [];
          return {
            Rule: function(ED) {
              -1 === DD.indexOf(ED) && (DD.push(ED), ED.selectors.forEach((function(DD) {
                DD.includes(":hover") && (ED.selector += ",\n" + DD.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function yE(DD) {
      return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
    }

    function SE(DD) {
      if (DD.__esModule) return DD;
      var ED = DD.default;
      if ("function" == typeof ED) {
        var aD = function DD() {
          return this instanceof DD ? Reflect.construct(ED, arguments, this.constructor) : ED.apply(this, arguments)
        };
        aD.prototype = ED.prototype
      } else aD = {};
      return Object.defineProperty(aD, "__esModule", {
        value: !0
      }), Object.keys(DD).forEach((function(ED) {
        var cD = Object.getOwnPropertyDescriptor(DD, ED);
        Object.defineProperty(aD, ED, cD.get ? cD : {
          enumerable: !0,
          get: function() {
            return DD[ED]
          }
        })
      })), aD
    }
    var CE, FE = {
      exports: {}
    };

    function jE() {
      if (CE) return FE.exports;
      CE = 1;
      var DD = String,
        ED = function() {
          return {
            isColorSupported: !1,
            reset: DD,
            bold: DD,
            dim: DD,
            italic: DD,
            underline: DD,
            inverse: DD,
            hidden: DD,
            strikethrough: DD,
            black: DD,
            red: DD,
            green: DD,
            yellow: DD,
            blue: DD,
            magenta: DD,
            cyan: DD,
            white: DD,
            gray: DD,
            bgBlack: DD,
            bgRed: DD,
            bgGreen: DD,
            bgYellow: DD,
            bgBlue: DD,
            bgMagenta: DD,
            bgCyan: DD,
            bgWhite: DD
          }
        };
      return FE.exports = ED(), FE.exports.createColors = ED, FE.exports
    }
    const VE = SE(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var eE, bE;

    function WE() {
      if (bE) return eE;
      bE = 1;
      let DD = jE(),
        ED = VE;
      class aD extends Error {
        constructor(DD, ED, cD, mD, kD, TD) {
          super(DD), this.name = "CssSyntaxError", this.reason = DD, kD && (this.file = kD), mD && (this.source = mD), TD && (this.plugin = TD), "undefined" !== typeof ED && "undefined" !== typeof cD && ("number" === typeof ED ? (this.line = ED, this.column = cD) : (this.line = ED.line, this.column = ED.column, this.endLine = cD.line, this.endColumn = cD.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, aD)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(aD) {
          if (!this.source) return "";
          let cD = this.source;
          null == aD && (aD = DD.isColorSupported), ED && aD && (cD = ED(cD));
          let mD, kD, TD = cD.split(/\r?\n/),
            vD = Math.max(this.line - 3, 0),
            nD = Math.min(this.line + 2, TD.length),
            sD = String(nD).length;
          if (aD) {
            let {
              bold: ED,
              gray: aD,
              red: cD
            } = DD.createColors(!0);
            mD = DD => ED(cD(DD)), kD = DD => aD(DD)
          } else mD = kD = DD => DD;
          return TD.slice(vD, nD).map(((DD, ED) => {
            let aD = vD + 1 + ED,
              cD = " " + (" " + aD).slice(-sD) + " | ";
            if (aD === this.line) {
              let ED = kD(cD.replace(/\d/g, " ")) + DD.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return mD(">") + kD(cD) + DD + "\n " + ED + mD("^")
            }
            return " " + kD(cD) + DD
          })).join("\n")
        }
        toString() {
          let DD = this.showSourceCode();
          return DD && (DD = "\n\n" + DD + "\n"), this.name + ": " + this.message + DD
        }
      }
      return eE = aD, aD.default = aD, eE
    }
    var wE, ME, AE, PE, NE, GE, tE, KE, HE, QE, rE, qE, BE, JE, RE, XE, oE, LE, xE, iE, zE, fE, lE, hE, YE, UE, pE, gE, ZE, OE, dE, Da, Ea, aa, ca, ma, ka, Ta, va, na, sa, Ia, ua, ya, Sa, Ca, Fa, ja, Va, ea, ba, Wa, wa, Ma = {};

    function Aa() {
      return wE || (wE = 1, Ma.isClean = Symbol("isClean"), Ma.my = Symbol("my")), Ma
    }

    function Pa() {
      if (AE) return ME;
      AE = 1;
      const DD = {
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
      class ED {
        constructor(DD) {
          this.builder = DD
        }
        atrule(DD, ED) {
          let aD = "@" + DD.name,
            cD = DD.params ? this.rawValue(DD, "params") : "";
          if ("undefined" !== typeof DD.raws.afterName ? aD += DD.raws.afterName : cD && (aD += " "), DD.nodes) this.block(DD, aD + cD);
          else {
            let mD = (DD.raws.between || "") + (ED ? ";" : "");
            this.builder(aD + cD + mD, DD)
          }
        }
        beforeAfter(DD, ED) {
          let aD;
          aD = "decl" === DD.type ? this.raw(DD, null, "beforeDecl") : "comment" === DD.type ? this.raw(DD, null, "beforeComment") : "before" === ED ? this.raw(DD, null, "beforeRule") : this.raw(DD, null, "beforeClose");
          let cD = DD.parent,
            mD = 0;
          for (; cD && "root" !== cD.type;) mD += 1, cD = cD.parent;
          if (aD.includes("\n")) {
            let ED = this.raw(DD, null, "indent");
            if (ED.length)
              for (let DD = 0; DD < mD; DD++) aD += ED
          }
          return aD
        }
        block(DD, ED) {
          let aD, cD = this.raw(DD, "between", "beforeOpen");
          this.builder(ED + cD + "{", DD, "start"), DD.nodes && DD.nodes.length ? (this.body(DD), aD = this.raw(DD, "after")) : aD = this.raw(DD, "after", "emptyBody"), aD && this.builder(aD), this.builder("}", DD, "end")
        }
        body(DD) {
          let ED = DD.nodes.length - 1;
          for (; ED > 0 && "comment" === DD.nodes[ED].type;) ED -= 1;
          let aD = this.raw(DD, "semicolon");
          for (let cD = 0; cD < DD.nodes.length; cD++) {
            let mD = DD.nodes[cD],
              kD = this.raw(mD, "before");
            kD && this.builder(kD), this.stringify(mD, ED !== cD || aD)
          }
        }
        comment(DD) {
          let ED = this.raw(DD, "left", "commentLeft"),
            aD = this.raw(DD, "right", "commentRight");
          this.builder("/*" + ED + DD.text + aD + "*/", DD)
        }
        decl(DD, ED) {
          let aD = this.raw(DD, "between", "colon"),
            cD = DD.prop + aD + this.rawValue(DD, "value");
          DD.important && (cD += DD.raws.important || " !important"), ED && (cD += ";"), this.builder(cD, DD)
        }
        document(DD) {
          this.body(DD)
        }
        raw(ED, aD, cD) {
          let mD;
          if (cD || (cD = aD), aD && (mD = ED.raws[aD], "undefined" !== typeof mD)) return mD;
          let kD = ED.parent;
          if ("before" === cD) {
            if (!kD || "root" === kD.type && kD.first === ED) return "";
            if (kD && "document" === kD.type) return ""
          }
          if (!kD) return DD[cD];
          let TD = ED.root();
          if (TD.rawCache || (TD.rawCache = {}), "undefined" !== typeof TD.rawCache[cD]) return TD.rawCache[cD];
          if ("before" === cD || "after" === cD) return this.beforeAfter(ED, cD);
          {
            let DD = "raw" + ((vD = cD)[0].toUpperCase() + vD.slice(1));
            this[DD] ? mD = this[DD](TD, ED) : TD.walk((DD => {
              if (mD = DD.raws[aD], "undefined" !== typeof mD) return !1
            }))
          }
          var vD;
          return "undefined" === typeof mD && (mD = DD[cD]), TD.rawCache[cD] = mD, mD
        }
        rawBeforeClose(DD) {
          let ED;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return ED = DD.raws.after, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
          })), ED && (ED = ED.replace(/\S/g, "")), ED
        }
        rawBeforeComment(DD, ED) {
          let aD;
          return DD.walkComments((DD => {
            if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeDecl") : aD && (aD = aD.replace(/\S/g, "")), aD
        }
        rawBeforeDecl(DD, ED) {
          let aD;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeRule") : aD && (aD = aD.replace(/\S/g, "")), aD
        }
        rawBeforeOpen(DD) {
          let ED;
          return DD.walk((DD => {
            if ("decl" !== DD.type && (ED = DD.raws.between, "undefined" !== typeof ED)) return !1
          })), ED
        }
        rawBeforeRule(DD) {
          let ED;
          return DD.walk((aD => {
            if (aD.nodes && (aD.parent !== DD || DD.first !== aD) && "undefined" !== typeof aD.raws.before) return ED = aD.raws.before, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
          })), ED && (ED = ED.replace(/\S/g, "")), ED
        }
        rawColon(DD) {
          let ED;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.between) return ED = DD.raws.between.replace(/[^\s:]/g, ""), !1
          })), ED
        }
        rawEmptyBody(DD) {
          let ED;
          return DD.walk((DD => {
            if (DD.nodes && 0 === DD.nodes.length && (ED = DD.raws.after, "undefined" !== typeof ED)) return !1
          })), ED
        }
        rawIndent(DD) {
          if (DD.raws.indent) return DD.raws.indent;
          let ED;
          return DD.walk((aD => {
            let cD = aD.parent;
            if (cD && cD !== DD && cD.parent && cD.parent === DD && "undefined" !== typeof aD.raws.before) {
              let DD = aD.raws.before.split("\n");
              return ED = DD[DD.length - 1], ED = ED.replace(/\S/g, ""), !1
            }
          })), ED
        }
        rawSemicolon(DD) {
          let ED;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length && "decl" === DD.last.type && (ED = DD.raws.semicolon, "undefined" !== typeof ED)) return !1
          })), ED
        }
        rawValue(DD, ED) {
          let aD = DD[ED],
            cD = DD.raws[ED];
          return cD && cD.value === aD ? cD.raw : aD
        }
        root(DD) {
          this.body(DD), DD.raws.after && this.builder(DD.raws.after)
        }
        rule(DD) {
          this.block(DD, this.rawValue(DD, "selector")), DD.raws.ownSemicolon && this.builder(DD.raws.ownSemicolon, DD, "end")
        }
        stringify(DD, ED) {
          if (!this[DD.type]) throw new Error("Unknown AST node type " + DD.type + ". Maybe you need to change PostCSS stringifier.");
          this[DD.type](DD, ED)
        }
      }
      return ME = ED, ED.default = ED, ME
    }

    function Na() {
      if (NE) return PE;
      NE = 1;
      let DD = Pa();

      function ED(ED, aD) {
        new DD(aD).stringify(ED)
      }
      return PE = ED, ED.default = ED, PE
    }

    function Ga() {
      if (tE) return GE;
      tE = 1;
      let {
        isClean: DD,
        my: ED
      } = Aa(), aD = WE(), cD = Pa(), mD = Na();

      function kD(DD, ED) {
        let aD = new DD.constructor;
        for (let cD in DD) {
          if (!Object.prototype.hasOwnProperty.call(DD, cD)) continue;
          if ("proxyCache" === cD) continue;
          let mD = DD[cD],
            TD = typeof mD;
          "parent" === cD && "object" === TD ? ED && (aD[cD] = ED) : "source" === cD ? aD[cD] = mD : Array.isArray(mD) ? aD[cD] = mD.map((DD => kD(DD, aD))) : ("object" === TD && null !== mD && (mD = kD(mD)), aD[cD] = mD)
        }
        return aD
      }
      class TD {
        constructor() {
          let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[DD] = !1, this[ED] = !0;
          for (let DD in aD)
            if ("nodes" === DD) {
              this.nodes = [];
              for (let ED of aD[DD]) "function" === typeof ED.clone ? this.append(ED.clone()) : this.append(ED)
            } else this[DD] = aD[DD]
        }
        addToError(DD) {
          if (DD.postcssNode = this, DD.stack && this.source && /\n\s{4}at /.test(DD.stack)) {
            let ED = this.source;
            DD.stack = DD.stack.replace(/\n\s{4}at /, `$&${ED.input.from}:${ED.start.line}:${ED.start.column}$&`)
          }
          return DD
        }
        after(DD) {
          return this.parent.insertAfter(this, DD), this
        }
        assign() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ED in DD) this[ED] = DD[ED];
          return this
        }
        before(DD) {
          return this.parent.insertBefore(this, DD), this
        }
        cleanRaws(DD) {
          delete this.raws.before, delete this.raws.after, DD || delete this.raws.between
        }
        clone() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ED = kD(this);
          for (let aD in DD) ED[aD] = DD[aD];
          return ED
        }
        cloneAfter() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ED = this.clone(DD);
          return this.parent.insertAfter(this, ED), ED
        }
        cloneBefore() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ED = this.clone(DD);
          return this.parent.insertBefore(this, ED), ED
        }
        error(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: aD,
              start: cD
            } = this.rangeBy(ED);
            return this.source.input.error(DD, {
              column: cD.column,
              line: cD.line
            }, {
              column: aD.column,
              line: aD.line
            }, ED)
          }
          return new aD(DD)
        }
        getProxyProcessor() {
          return {
            get: (DD, ED) => "proxyOf" === ED ? DD : "root" === ED ? () => DD.root().toProxy() : DD[ED],
            set: (DD, ED, aD) => (DD[ED] === aD || (DD[ED] = aD, "prop" !== ED && "value" !== ED && "name" !== ED && "params" !== ED && "important" !== ED && "text" !== ED || DD.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[DD]) {
            this[DD] = !1;
            let ED = this;
            for (; ED = ED.parent;) ED[DD] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD + 1]
        }
        positionBy(DD, ED) {
          let aD = this.source.start;
          if (DD.index) aD = this.positionInside(DD.index, ED);
          else if (DD.word) {
            let cD = (ED = this.toString()).indexOf(DD.word); - 1 !== cD && (aD = this.positionInside(cD, ED))
          }
          return aD
        }
        positionInside(DD, ED) {
          let aD = ED || this.toString(),
            cD = this.source.start.column,
            mD = this.source.start.line;
          for (let kD = 0; kD < DD; kD++) "\n" === aD[kD] ? (cD = 1, mD += 1) : cD += 1;
          return {
            column: cD,
            line: mD
          }
        }
        prev() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD - 1]
        }
        rangeBy(DD) {
          let ED = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            aD = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ED.column + 1,
              line: ED.line
            };
          if (DD.word) {
            let cD = this.toString(),
              mD = cD.indexOf(DD.word); - 1 !== mD && (ED = this.positionInside(mD, cD), aD = this.positionInside(mD + DD.word.length, cD))
          } else DD.start ? ED = {
            column: DD.start.column,
            line: DD.start.line
          } : DD.index && (ED = this.positionInside(DD.index)), DD.end ? aD = {
            column: DD.end.column,
            line: DD.end.line
          } : "number" === typeof DD.endIndex ? aD = this.positionInside(DD.endIndex) : DD.index && (aD = this.positionInside(DD.index + 1));
          return (aD.line < ED.line || aD.line === ED.line && aD.column <= ED.column) && (aD = {
            column: ED.column + 1,
            line: ED.line
          }), {
            end: aD,
            start: ED
          }
        }
        raw(DD, ED) {
          return (new cD).raw(this, DD, ED)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let cD = this,
              mD = !1;
            for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
            for (let DD of ED) DD === this ? mD = !0 : mD ? (this.parent.insertAfter(cD, DD), cD = DD) : this.parent.insertBefore(cD, DD);
            mD || this.remove()
          }
          return this
        }
        root() {
          let DD = this;
          for (; DD.parent && "document" !== DD.parent.type;) DD = DD.parent;
          return DD
        }
        toJSON(DD, ED) {
          let aD = {},
            cD = null == ED;
          ED = ED || new Map;
          let mD = 0;
          for (let kD in this) {
            if (!Object.prototype.hasOwnProperty.call(this, kD)) continue;
            if ("parent" === kD || "proxyCache" === kD) continue;
            let DD = this[kD];
            if (Array.isArray(DD)) aD[kD] = DD.map((DD => "object" === typeof DD && DD.toJSON ? DD.toJSON(null, ED) : DD));
            else if ("object" === typeof DD && DD.toJSON) aD[kD] = DD.toJSON(null, ED);
            else if ("source" === kD) {
              let cD = ED.get(DD.input);
              null == cD && (cD = mD, ED.set(DD.input, mD), mD++), aD[kD] = {
                end: DD.end,
                inputId: cD,
                start: DD.start
              }
            } else aD[kD] = DD
          }
          return cD && (aD.inputs = [...ED.keys()].map((DD => DD.toJSON()))), aD
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD;
          DD.stringify && (DD = DD.stringify);
          let ED = "";
          return DD(this, (DD => {
            ED += DD
          })), ED
        }
        warn(DD, ED, aD) {
          let cD = {
            node: this
          };
          for (let mD in aD) cD[mD] = aD[mD];
          return DD.warn(ED, cD)
        }
        get proxyOf() {
          return this
        }
      }
      return GE = TD, TD.default = TD, GE
    }

    function ta() {
      if (HE) return KE;
      HE = 1;
      let DD = Ga();
      class ED extends DD {
        constructor(DD) {
          DD && "undefined" !== typeof DD.value && "string" !== typeof DD.value && (DD = {
            ...DD,
            value: String(DD.value)
          }), super(DD), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return KE = ED, ED.default = ED, KE
    }

    function Ka() {
      if (rE) return QE;
      rE = 1;
      return QE = {
        nanoid: function() {
          let DD = "",
            ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ED--;) DD += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return DD
        },
        customAlphabet: function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let aD = "",
              cD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ED;
            for (; cD--;) aD += DD[Math.random() * DD.length | 0];
            return aD
          }
        }
      }, QE
    }

    function Ha() {
      if (BE) return qE;
      BE = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: ED
      } = VE, {
        existsSync: aD,
        readFileSync: cD
      } = VE, {
        dirname: mD,
        join: kD
      } = VE;
      class TD {
        constructor(DD, ED) {
          if (!1 === ED.map) return;
          this.loadAnnotation(DD), this.inline = this.startWith(this.annotation, "data:");
          let aD = ED.map ? ED.map.prev : void 0,
            cD = this.loadMap(ED.from, aD);
          !this.mapFile && ED.from && (this.mapFile = ED.from), this.mapFile && (this.root = mD(this.mapFile)), cD && (this.text = cD)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new DD(this.text)), this.consumerCache
        }
        decodeInline(DD) {
          if (/^data:application\/json;charset=utf-?8,/.test(DD) || /^data:application\/json,/.test(DD)) return decodeURIComponent(DD.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(DD) || /^data:application\/json;base64,/.test(DD)) return ED = DD.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ED, "base64").toString() : window.atob(ED);
          var ED;
          let aD = DD.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + aD)
        }
        getAnnotationURL(DD) {
          return DD.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(DD) {
          return "object" === typeof DD && ("string" === typeof DD.mappings || "string" === typeof DD._mappings || Array.isArray(DD.sections))
        }
        loadAnnotation(DD) {
          let ED = DD.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ED) return;
          let aD = DD.lastIndexOf(ED.pop()),
            cD = DD.indexOf("*/", aD);
          aD > -1 && cD > -1 && (this.annotation = this.getAnnotationURL(DD.substring(aD, cD)))
        }
        loadFile(DD) {
          if (this.root = mD(DD), aD(DD)) return this.mapFile = DD, cD(DD, "utf-8").toString().trim()
        }
        loadMap(aD, cD) {
          if (!1 === cD) return !1;
          if (cD) {
            if ("string" === typeof cD) return cD;
            if ("function" !== typeof cD) {
              if (cD instanceof DD) return ED.fromSourceMap(cD).toString();
              if (cD instanceof ED) return cD.toString();
              if (this.isMap(cD)) return JSON.stringify(cD);
              throw new Error("Unsupported previous source map format: " + cD.toString())
            } {
              let DD = cD(aD);
              if (DD) {
                let ED = this.loadFile(DD);
                if (!ED) throw new Error("Unable to load previous source map: " + DD.toString());
                return ED
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let DD = this.annotation;
              return aD && (DD = kD(mD(aD), DD)), this.loadFile(DD)
            }
          }
        }
        startWith(DD, ED) {
          return !!DD && DD.substr(0, ED.length) === ED
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return qE = TD, TD.default = TD, qE
    }

    function Qa() {
      if (RE) return JE;
      RE = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: ED
      } = VE, {
        fileURLToPath: aD,
        pathToFileURL: cD
      } = VE, {
        isAbsolute: mD,
        resolve: kD
      } = VE, {
        nanoid: TD
      } = Ka(), vD = VE, nD = WE(), sD = Ha(), ID = Symbol("fromOffsetCache"), uD = Boolean(DD && ED), yD = Boolean(kD && mD);
      class SD {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === DD || "undefined" === typeof DD || "object" === typeof DD && !DD.toString) throw new Error(`PostCSS received ${DD} instead of CSS string`);
          if (this.css = DD.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ED.from && (!yD || /^\w+:\/\//.test(ED.from) || mD(ED.from) ? this.file = ED.from : this.file = kD(ED.from)), yD && uD) {
            let DD = new sD(this.css, ED);
            if (DD.text) {
              this.map = DD;
              let ED = DD.consumer().file;
              !this.file && ED && (this.file = this.mapResolve(ED))
            }
          }
          this.file || (this.id = "<input css " + TD(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(DD, ED, aD) {
          let mD, kD, TD, vD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ED && "object" === typeof ED) {
            let DD = ED,
              cD = aD;
            if ("number" === typeof DD.offset) {
              let cD = this.fromOffset(DD.offset);
              ED = cD.line, aD = cD.col
            } else ED = DD.line, aD = DD.column;
            if ("number" === typeof cD.offset) {
              let DD = this.fromOffset(cD.offset);
              kD = DD.line, TD = DD.col
            } else kD = cD.line, TD = cD.column
          } else if (!aD) {
            let DD = this.fromOffset(ED);
            ED = DD.line, aD = DD.col
          }
          let sD = this.origin(ED, aD, kD, TD);
          return mD = sD ? new nD(DD, void 0 === sD.endLine ? sD.line : {
            column: sD.column,
            line: sD.line
          }, void 0 === sD.endLine ? sD.column : {
            column: sD.endColumn,
            line: sD.endLine
          }, sD.source, sD.file, vD.plugin) : new nD(DD, void 0 === kD ? ED : {
            column: aD,
            line: ED
          }, void 0 === kD ? aD : {
            column: TD,
            line: kD
          }, this.css, this.file, vD.plugin), mD.input = {
            column: aD,
            endColumn: TD,
            endLine: kD,
            line: ED,
            source: this.css
          }, this.file && (cD && (mD.input.url = cD(this.file).toString()), mD.input.file = this.file), mD
        }
        fromOffset(DD) {
          let ED, aD;
          if (this[ID]) aD = this[ID];
          else {
            let DD = this.css.split("\n");
            aD = new Array(DD.length);
            let ED = 0;
            for (let cD = 0, mD = DD.length; cD < mD; cD++) aD[cD] = ED, ED += DD[cD].length + 1;
            this[ID] = aD
          }
          ED = aD[aD.length - 1];
          let cD = 0;
          if (DD >= ED) cD = aD.length - 1;
          else {
            let ED, mD = aD.length - 2;
            for (; cD < mD;)
              if (ED = cD + (mD - cD >> 1), DD < aD[ED]) mD = ED - 1;
              else {
                if (!(DD >= aD[ED + 1])) {
                  cD = ED;
                  break
                }
                cD = ED + 1
              }
          }
          return {
            col: DD - aD[cD] + 1,
            line: cD + 1
          }
        }
        mapResolve(DD) {
          return /^\w+:\/\//.test(DD) ? DD : kD(this.map.consumer().sourceRoot || this.map.root || ".", DD)
        }
        origin(DD, ED, kD, TD) {
          if (!this.map) return !1;
          let vD, nD, sD = this.map.consumer(),
            ID = sD.originalPositionFor({
              column: ED,
              line: DD
            });
          if (!ID.source) return !1;
          "number" === typeof kD && (vD = sD.originalPositionFor({
            column: TD,
            line: kD
          })), nD = mD(ID.source) ? cD(ID.source) : new URL(ID.source, this.map.consumer().sourceRoot || cD(this.map.mapFile));
          let uD = {
            column: ID.column,
            endColumn: vD && vD.column,
            endLine: vD && vD.line,
            line: ID.line,
            url: nD.toString()
          };
          if ("file:" === nD.protocol) {
            if (!aD) throw new Error("file: protocol is not available in this PostCSS build");
            uD.file = aD(nD)
          }
          let yD = sD.sourceContentFor(ID.source);
          return yD && (uD.source = yD), uD
        }
        toJSON() {
          let DD = {};
          for (let ED of ["hasBOM", "css", "file", "id"]) null != this[ED] && (DD[ED] = this[ED]);
          return this.map && (DD.map = {
            ...this.map
          }, DD.map.consumerCache && (DD.map.consumerCache = void 0)), DD
        }
        get from() {
          return this.file || this.id
        }
      }
      return JE = SD, SD.default = SD, vD && vD.registerInput && vD.registerInput(SD), JE
    }

    function ra() {
      if (oE) return XE;
      oE = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: ED
      } = VE, {
        dirname: aD,
        relative: cD,
        resolve: mD,
        sep: kD
      } = VE, {
        pathToFileURL: TD
      } = VE, vD = Qa(), nD = Boolean(DD && ED), sD = Boolean(aD && mD && cD && kD);
      return XE = class {
        constructor(DD, ED, aD, cD) {
          this.stringify = DD, this.mapOpts = aD.map || {}, this.root = ED, this.opts = aD, this.css = cD, this.originalCSS = cD, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let DD;
          DD = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ED = "\n";
          this.css.includes("\r\n") && (ED = "\r\n"), this.css += ED + "/*# sourceMappingURL=" + DD + " */"
        }
        applyPrevMaps() {
          for (let ED of this.previous()) {
            let cD, mD = this.toUrl(this.path(ED.file)),
              kD = ED.root || aD(ED.file);
            !1 === this.mapOpts.sourcesContent ? (cD = new DD(ED.text), cD.sourcesContent && (cD.sourcesContent = null)) : cD = ED.consumer(), this.map.applySourceMap(cD, mD, this.toUrl(this.path(kD)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let DD;
              for (let ED = this.root.nodes.length - 1; ED >= 0; ED--) DD = this.root.nodes[ED], "comment" === DD.type && 0 === DD.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ED)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), sD && nD && this.isMap()) return this.generateMap();
          {
            let DD = "";
            return this.stringify(this.root, (ED => {
              DD += ED
            })), [DD]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let DD = this.previous()[0].consumer();
            DD.file = this.outputFile(), this.map = ED.fromSourceMap(DD, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ED({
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
          this.css = "", this.map = new ED({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let DD, aD, cD = 1,
            mD = 1,
            kD = "<no source>",
            TD = {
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
          this.stringify(this.root, ((ED, vD, nD) => {
            if (this.css += ED, vD && "end" !== nD && (TD.generated.line = cD, TD.generated.column = mD - 1, vD.source && vD.source.start ? (TD.source = this.sourcePath(vD), TD.original.line = vD.source.start.line, TD.original.column = vD.source.start.column - 1, this.map.addMapping(TD)) : (TD.source = kD, TD.original.line = 1, TD.original.column = 0, this.map.addMapping(TD))), DD = ED.match(/\n/g), DD ? (cD += DD.length, aD = ED.lastIndexOf("\n"), mD = ED.length - aD) : mD += ED.length, vD && "start" !== nD) {
              let DD = vD.parent || {
                raws: {}
              };
              ("decl" === vD.type || "atrule" === vD.type && !vD.nodes) && vD === DD.last && !DD.raws.semicolon || (vD.source && vD.source.end ? (TD.source = this.sourcePath(vD), TD.original.line = vD.source.end.line, TD.original.column = vD.source.end.column - 1, TD.generated.line = cD, TD.generated.column = mD - 2, this.map.addMapping(TD)) : (TD.source = kD, TD.original.line = 1, TD.original.column = 0, TD.generated.line = cD, TD.generated.column = mD - 1, this.map.addMapping(TD)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((DD => DD.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let DD = this.mapOpts.annotation;
          return ("undefined" === typeof DD || !0 === DD) && (!this.previous().length || this.previous().some((DD => DD.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((DD => DD.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(DD) {
          if (this.mapOpts.absolute) return DD;
          if (60 === DD.charCodeAt(0)) return DD;
          if (/^\w+:\/\//.test(DD)) return DD;
          let ED = this.memoizedPaths.get(DD);
          if (ED) return ED;
          let kD = this.opts.to ? aD(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (kD = aD(mD(kD, this.mapOpts.annotation)));
          let TD = cD(kD, DD);
          return this.memoizedPaths.set(DD, TD), TD
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((DD => {
              if (DD.source && DD.source.input.map) {
                let ED = DD.source.input.map;
                this.previousMaps.includes(ED) || this.previousMaps.push(ED)
              }
            }));
            else {
              let DD = new vD(this.originalCSS, this.opts);
              DD.map && this.previousMaps.push(DD.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let DD = {};
          if (this.root) this.root.walk((ED => {
            if (ED.source) {
              let aD = ED.source.input.from;
              if (aD && !DD[aD]) {
                DD[aD] = !0;
                let cD = this.usesFileUrls ? this.toFileUrl(aD) : this.toUrl(this.path(aD));
                this.map.setSourceContent(cD, ED.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let DD = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(DD, this.css)
          }
        }
        sourcePath(DD) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(DD.source.input.from) : this.toUrl(this.path(DD.source.input.from))
        }
        toBase64(DD) {
          return Buffer ? Buffer.from(DD).toString("base64") : window.btoa(unescape(encodeURIComponent(DD)))
        }
        toFileUrl(DD) {
          let ED = this.memoizedFileURLs.get(DD);
          if (ED) return ED;
          if (TD) {
            let ED = TD(DD).toString();
            return this.memoizedFileURLs.set(DD, ED), ED
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(DD) {
          let ED = this.memoizedURLs.get(DD);
          if (ED) return ED;
          "\\" === kD && (DD = DD.replace(/\\/g, "/"));
          let aD = encodeURI(DD).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(DD, aD), aD
        }
      }
    }

    function qa() {
      if (xE) return LE;
      xE = 1;
      let DD = Ga();
      class ED extends DD {
        constructor(DD) {
          super(DD), this.type = "comment"
        }
      }
      return LE = ED, ED.default = ED, LE
    }

    function Ba() {
      if (zE) return iE;
      zE = 1;
      let DD, ED, aD, cD, {
          isClean: mD,
          my: kD
        } = Aa(),
        TD = ta(),
        vD = qa(),
        nD = Ga();

      function sD(DD) {
        return DD.map((DD => (DD.nodes && (DD.nodes = sD(DD.nodes)), delete DD.source, DD)))
      }

      function ID(DD) {
        if (DD[mD] = !1, DD.proxyOf.nodes)
          for (let ED of DD.proxyOf.nodes) ID(ED)
      }
      class uD extends nD {
        append() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          for (let cD of ED) {
            let DD = this.normalize(cD, this.last);
            for (let ED of DD) this.proxyOf.nodes.push(ED)
          }
          return this.markDirty(), this
        }
        cleanRaws(DD) {
          if (super.cleanRaws(DD), this.nodes)
            for (let ED of this.nodes) ED.cleanRaws(DD)
        }
        each(DD) {
          if (!this.proxyOf.nodes) return;
          let ED, aD, cD = this.getIterator();
          for (; this.indexes[cD] < this.proxyOf.nodes.length && (ED = this.indexes[cD], aD = DD(this.proxyOf.nodes[ED], ED), !1 !== aD);) this.indexes[cD] += 1;
          return delete this.indexes[cD], aD
        }
        every(DD) {
          return this.nodes.every(DD)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let DD = this.lastEach;
          return this.indexes[DD] = 0, DD
        }
        getProxyProcessor() {
          return {
            get: (DD, ED) => "proxyOf" === ED ? DD : DD[ED] ? "each" === ED || "string" === typeof ED && ED.startsWith("walk") ? function() {
              for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
              return DD[ED](...cD.map((DD => "function" === typeof DD ? (ED, aD) => DD(ED.toProxy(), aD) : DD)))
            } : "every" === ED || "some" === ED ? aD => DD[ED]((function(DD) {
              for (var ED = arguments.length, cD = new Array(ED > 1 ? ED - 1 : 0), mD = 1; mD < ED; mD++) cD[mD - 1] = arguments[mD];
              return aD(DD.toProxy(), ...cD)
            })) : "root" === ED ? () => DD.root().toProxy() : "nodes" === ED ? DD.nodes.map((DD => DD.toProxy())) : "first" === ED || "last" === ED ? DD[ED].toProxy() : DD[ED] : DD[ED],
            set: (DD, ED, aD) => (DD[ED] === aD || (DD[ED] = aD, "name" !== ED && "params" !== ED && "selector" !== ED || DD.markDirty()), !0)
          }
        }
        index(DD) {
          return "number" === typeof DD ? DD : (DD.proxyOf && (DD = DD.proxyOf), this.proxyOf.nodes.indexOf(DD))
        }
        insertAfter(DD, ED) {
          let aD, cD = this.index(DD),
            mD = this.normalize(ED, this.proxyOf.nodes[cD]).reverse();
          cD = this.index(DD);
          for (let kD of mD) this.proxyOf.nodes.splice(cD + 1, 0, kD);
          for (let kD in this.indexes) aD = this.indexes[kD], cD < aD && (this.indexes[kD] = aD + mD.length);
          return this.markDirty(), this
        }
        insertBefore(DD, ED) {
          let aD, cD = this.index(DD),
            mD = 0 === cD && "prepend",
            kD = this.normalize(ED, this.proxyOf.nodes[cD], mD).reverse();
          cD = this.index(DD);
          for (let TD of kD) this.proxyOf.nodes.splice(cD, 0, TD);
          for (let TD in this.indexes) aD = this.indexes[TD], cD <= aD && (this.indexes[TD] = aD + kD.length);
          return this.markDirty(), this
        }
        normalize(cD, nD) {
          if ("string" === typeof cD) cD = sD(DD(cD).nodes);
          else if ("undefined" === typeof cD) cD = [];
          else if (Array.isArray(cD)) {
            cD = cD.slice(0);
            for (let DD of cD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if ("root" === cD.type && "document" !== this.type) {
            cD = cD.nodes.slice(0);
            for (let DD of cD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if (cD.type) cD = [cD];
          else if (cD.prop) {
            if ("undefined" === typeof cD.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof cD.value && (cD.value = String(cD.value)), cD = [new TD(cD)]
          } else if (cD.selector) cD = [new ED(cD)];
          else if (cD.name) cD = [new aD(cD)];
          else {
            if (!cD.text) throw new Error("Unknown node type in node creation");
            cD = [new vD(cD)]
          }
          return cD.map((DD => (DD[kD] || uD.rebuild(DD), (DD = DD.proxyOf).parent && DD.parent.removeChild(DD), DD[mD] && ID(DD), "undefined" === typeof DD.raws.before && nD && "undefined" !== typeof nD.raws.before && (DD.raws.before = nD.raws.before.replace(/\S/g, "")), DD.parent = this.proxyOf, DD)))
        }
        prepend() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          ED = ED.reverse();
          for (let cD of ED) {
            let DD = this.normalize(cD, this.first, "prepend").reverse();
            for (let ED of DD) this.proxyOf.nodes.unshift(ED);
            for (let ED in this.indexes) this.indexes[ED] = this.indexes[ED] + DD.length
          }
          return this.markDirty(), this
        }
        push(DD) {
          return DD.parent = this, this.proxyOf.nodes.push(DD), this
        }
        removeAll() {
          for (let DD of this.proxyOf.nodes) DD.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(DD) {
          let ED;
          DD = this.index(DD), this.proxyOf.nodes[DD].parent = void 0, this.proxyOf.nodes.splice(DD, 1);
          for (let aD in this.indexes) ED = this.indexes[aD], ED >= DD && (this.indexes[aD] = ED - 1);
          return this.markDirty(), this
        }
        replaceValues(DD, ED, aD) {
          return aD || (aD = ED, ED = {}), this.walkDecls((cD => {
            ED.props && !ED.props.includes(cD.prop) || ED.fast && !cD.value.includes(ED.fast) || (cD.value = cD.value.replace(DD, aD))
          })), this.markDirty(), this
        }
        some(DD) {
          return this.nodes.some(DD)
        }
        walk(DD) {
          return this.each(((ED, aD) => {
            let cD;
            try {
              cD = DD(ED, aD)
            } catch (mD) {
              throw ED.addToError(mD)
            }
            return !1 !== cD && ED.walk && (cD = ED.walk(DD)), cD
          }))
        }
        walkAtRules(DD, ED) {
          return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
            if ("atrule" === aD.type && DD.test(aD.name)) return ED(aD, cD)
          })) : this.walk(((aD, cD) => {
            if ("atrule" === aD.type && aD.name === DD) return ED(aD, cD)
          })) : (ED = DD, this.walk(((DD, aD) => {
            if ("atrule" === DD.type) return ED(DD, aD)
          })))
        }
        walkComments(DD) {
          return this.walk(((ED, aD) => {
            if ("comment" === ED.type) return DD(ED, aD)
          }))
        }
        walkDecls(DD, ED) {
          return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
            if ("decl" === aD.type && DD.test(aD.prop)) return ED(aD, cD)
          })) : this.walk(((aD, cD) => {
            if ("decl" === aD.type && aD.prop === DD) return ED(aD, cD)
          })) : (ED = DD, this.walk(((DD, aD) => {
            if ("decl" === DD.type) return ED(DD, aD)
          })))
        }
        walkRules(DD, ED) {
          return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
            if ("rule" === aD.type && DD.test(aD.selector)) return ED(aD, cD)
          })) : this.walk(((aD, cD) => {
            if ("rule" === aD.type && aD.selector === DD) return ED(aD, cD)
          })) : (ED = DD, this.walk(((DD, aD) => {
            if ("rule" === DD.type) return ED(DD, aD)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return uD.registerParse = ED => {
        DD = ED
      }, uD.registerRule = DD => {
        ED = DD
      }, uD.registerAtRule = DD => {
        aD = DD
      }, uD.registerRoot = DD => {
        cD = DD
      }, iE = uD, uD.default = uD, uD.rebuild = DD => {
        "atrule" === DD.type ? Object.setPrototypeOf(DD, aD.prototype) : "rule" === DD.type ? Object.setPrototypeOf(DD, ED.prototype) : "decl" === DD.type ? Object.setPrototypeOf(DD, TD.prototype) : "comment" === DD.type ? Object.setPrototypeOf(DD, vD.prototype) : "root" === DD.type && Object.setPrototypeOf(DD, cD.prototype), DD[kD] = !0, DD.nodes && DD.nodes.forEach((DD => {
          uD.rebuild(DD)
        }))
      }, iE
    }

    function Ja() {
      if (lE) return fE;
      lE = 1;
      let DD, ED, aD = Ba();
      class cD extends aD {
        constructor(DD) {
          super({
            type: "document",
            ...DD
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new ED, this, aD).stringify()
        }
      }
      return cD.registerLazyResult = ED => {
        DD = ED
      }, cD.registerProcessor = DD => {
        ED = DD
      }, fE = cD, cD.default = cD, fE
    }

    function Ra() {
      if (YE) return hE;
      YE = 1;
      let DD = {};
      return hE = function(ED) {
        DD[ED] || (DD[ED] = !0, "undefined" !== typeof console && console.warn && console.warn(ED))
      }
    }

    function Xa() {
      if (pE) return UE;
      pE = 1;
      class DD {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = DD, ED.node && ED.node.source) {
            let DD = ED.node.rangeBy(ED);
            this.line = DD.start.line, this.column = DD.start.column, this.endLine = DD.end.line, this.endColumn = DD.end.column
          }
          for (let aD in ED) this[aD] = ED[aD]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return UE = DD, DD.default = DD, UE
    }

    function oa() {
      if (ZE) return gE;
      ZE = 1;
      let DD = Xa();
      class ED {
        constructor(DD, ED, aD) {
          this.processor = DD, this.messages = [], this.root = ED, this.opts = aD, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ED) {
          let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          aD.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (aD.plugin = this.lastPlugin.postcssPlugin);
          let cD = new DD(ED, aD);
          return this.messages.push(cD), cD
        }
        warnings() {
          return this.messages.filter((DD => "warning" === DD.type))
        }
        get content() {
          return this.css
        }
      }
      return gE = ED, ED.default = ED, gE
    }

    function La() {
      if (Ea) return Da;
      Ea = 1;
      let DD = Ba();
      class ED extends DD {
        constructor(DD) {
          super(DD), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Da = ED, ED.default = ED, DD.registerAtRule(ED), Da
    }

    function xa() {
      if (ca) return aa;
      ca = 1;
      let DD, ED, aD = Ba();
      class cD extends aD {
        constructor(DD) {
          super(DD), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(DD, ED, aD) {
          let cD = super.normalize(DD);
          if (ED)
            if ("prepend" === aD) this.nodes.length > 1 ? ED.raws.before = this.nodes[1].raws.before : delete ED.raws.before;
            else if (this.first !== ED)
            for (let mD of cD) mD.raws.before = ED.raws.before;
          return cD
        }
        removeChild(DD, ED) {
          let aD = this.index(DD);
          return !ED && 0 === aD && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[aD].raws.before), super.removeChild(DD)
        }
        toResult() {
          let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new ED, this, aD).stringify()
        }
      }
      return cD.registerLazyResult = ED => {
        DD = ED
      }, cD.registerProcessor = DD => {
        ED = DD
      }, aa = cD, cD.default = cD, aD.registerRoot(cD), aa
    }

    function ia() {
      if (ka) return ma;
      ka = 1;
      let DD = {
        comma: ED => DD.split(ED, [","], !0),
        space: ED => DD.split(ED, [" ", "\n", "\t"]),
        split(DD, ED, aD) {
          let cD = [],
            mD = "",
            kD = !1,
            TD = 0,
            vD = !1,
            nD = "",
            sD = !1;
          for (let ID of DD) sD ? sD = !1 : "\\" === ID ? sD = !0 : vD ? ID === nD && (vD = !1) : '"' === ID || "'" === ID ? (vD = !0, nD = ID) : "(" === ID ? TD += 1 : ")" === ID ? TD > 0 && (TD -= 1) : 0 === TD && ED.includes(ID) && (kD = !0), kD ? ("" !== mD && cD.push(mD.trim()), mD = "", kD = !1) : mD += ID;
          return (aD || "" !== mD) && cD.push(mD.trim()), cD
        }
      };
      return ma = DD, DD.default = DD, ma
    }

    function za() {
      if (va) return Ta;
      va = 1;
      let DD = Ba(),
        ED = ia();
      class aD extends DD {
        constructor(DD) {
          super(DD), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ED.comma(this.selector)
        }
        set selectors(DD) {
          let ED = this.selector ? this.selector.match(/,\s*/) : null,
            aD = ED ? ED[0] : "," + this.raw("between", "beforeOpen");
          this.selector = DD.join(aD)
        }
      }
      return Ta = aD, aD.default = aD, DD.registerRule(aD), Ta
    }

    function fa() {
      if (sa) return na;
      sa = 1;
      let DD = ta(),
        ED = function() {
          if (dE) return OE;
          dE = 1;
          const DD = "'".charCodeAt(0),
            ED = '"'.charCodeAt(0),
            aD = "\\".charCodeAt(0),
            cD = "/".charCodeAt(0),
            mD = "\n".charCodeAt(0),
            kD = " ".charCodeAt(0),
            TD = "\f".charCodeAt(0),
            vD = "\t".charCodeAt(0),
            nD = "\r".charCodeAt(0),
            sD = "[".charCodeAt(0),
            ID = "]".charCodeAt(0),
            uD = "(".charCodeAt(0),
            yD = ")".charCodeAt(0),
            SD = "{".charCodeAt(0),
            CD = "}".charCodeAt(0),
            FD = ";".charCodeAt(0),
            jD = "*".charCodeAt(0),
            VD = ":".charCodeAt(0),
            eD = "@".charCodeAt(0),
            bD = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            WD = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            wD = /.[\r\n"'(/\\]/,
            MD = /[\da-f]/i;
          return OE = function(AD) {
            let PD, ND, GD, tD, KD, HD, QD, rD, qD, BD, JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              RD = AD.css.valueOf(),
              XD = JD.ignoreErrors,
              oD = RD.length,
              LD = 0,
              xD = [],
              iD = [];

            function zD(DD) {
              throw AD.error("Unclosed " + DD, LD)
            }
            return {
              back: function(DD) {
                iD.push(DD)
              },
              endOfFile: function() {
                return 0 === iD.length && LD >= oD
              },
              nextToken: function(AD) {
                if (iD.length) return iD.pop();
                if (LD >= oD) return;
                let JD = !!AD && AD.ignoreUnclosed;
                switch (PD = RD.charCodeAt(LD), PD) {
                  case mD:
                  case kD:
                  case vD:
                  case nD:
                  case TD:
                    ND = LD;
                    do {
                      ND += 1, PD = RD.charCodeAt(ND)
                    } while (PD === kD || PD === mD || PD === vD || PD === nD || PD === TD);
                    BD = ["space", RD.slice(LD, ND)], LD = ND - 1;
                    break;
                  case sD:
                  case ID:
                  case SD:
                  case CD:
                  case VD:
                  case FD:
                  case yD: {
                    let DD = String.fromCharCode(PD);
                    BD = [DD, DD, LD];
                    break
                  }
                  case uD:
                    if (rD = xD.length ? xD.pop()[1] : "", qD = RD.charCodeAt(LD + 1), "url" === rD && qD !== DD && qD !== ED && qD !== kD && qD !== mD && qD !== vD && qD !== TD && qD !== nD) {
                      ND = LD;
                      do {
                        if (HD = !1, ND = RD.indexOf(")", ND + 1), -1 === ND) {
                          if (XD || JD) {
                            ND = LD;
                            break
                          }
                          zD("bracket")
                        }
                        for (QD = ND; RD.charCodeAt(QD - 1) === aD;) QD -= 1, HD = !HD
                      } while (HD);
                      BD = ["brackets", RD.slice(LD, ND + 1), LD, ND], LD = ND
                    } else ND = RD.indexOf(")", LD + 1), tD = RD.slice(LD, ND + 1), -1 === ND || wD.test(tD) ? BD = ["(", "(", LD] : (BD = ["brackets", tD, LD, ND], LD = ND);
                    break;
                  case DD:
                  case ED:
                    GD = PD === DD ? "'" : '"', ND = LD;
                    do {
                      if (HD = !1, ND = RD.indexOf(GD, ND + 1), -1 === ND) {
                        if (XD || JD) {
                          ND = LD + 1;
                          break
                        }
                        zD("string")
                      }
                      for (QD = ND; RD.charCodeAt(QD - 1) === aD;) QD -= 1, HD = !HD
                    } while (HD);
                    BD = ["string", RD.slice(LD, ND + 1), LD, ND], LD = ND;
                    break;
                  case eD:
                    bD.lastIndex = LD + 1, bD.test(RD), ND = 0 === bD.lastIndex ? RD.length - 1 : bD.lastIndex - 2, BD = ["at-word", RD.slice(LD, ND + 1), LD, ND], LD = ND;
                    break;
                  case aD:
                    for (ND = LD, KD = !0; RD.charCodeAt(ND + 1) === aD;) ND += 1, KD = !KD;
                    if (PD = RD.charCodeAt(ND + 1), KD && PD !== cD && PD !== kD && PD !== mD && PD !== vD && PD !== nD && PD !== TD && (ND += 1, MD.test(RD.charAt(ND)))) {
                      for (; MD.test(RD.charAt(ND + 1));) ND += 1;
                      RD.charCodeAt(ND + 1) === kD && (ND += 1)
                    }
                    BD = ["word", RD.slice(LD, ND + 1), LD, ND], LD = ND;
                    break;
                  default:
                    PD === cD && RD.charCodeAt(LD + 1) === jD ? (ND = RD.indexOf("*/", LD + 2) + 1, 0 === ND && (XD || JD ? ND = RD.length : zD("comment")), BD = ["comment", RD.slice(LD, ND + 1), LD, ND], LD = ND) : (WD.lastIndex = LD + 1, WD.test(RD), ND = 0 === WD.lastIndex ? RD.length - 1 : WD.lastIndex - 2, BD = ["word", RD.slice(LD, ND + 1), LD, ND], xD.push(BD), LD = ND)
                }
                return LD++, BD
              },
              position: function() {
                return LD
              }
            }
          }, OE
        }(),
        aD = qa(),
        cD = La(),
        mD = xa(),
        kD = za();
      const TD = {
        empty: !0,
        space: !0
      };
      return na = class {
        constructor(DD) {
          this.input = DD, this.root = new mD, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: DD,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(DD) {
          let ED, aD, mD, kD = new cD;
          kD.name = DD[1].slice(1), "" === kD.name && this.unnamedAtrule(kD, DD), this.init(kD, DD[2]);
          let TD = !1,
            vD = !1,
            nD = [],
            sD = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ED = (DD = this.tokenizer.nextToken())[0], "(" === ED || "[" === ED ? sD.push("(" === ED ? ")" : "]") : "{" === ED && sD.length > 0 ? sD.push("}") : ED === sD[sD.length - 1] && sD.pop(), 0 === sD.length) {
              if (";" === ED) {
                kD.source.end = this.xW(DD[2]), kD.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ED) {
                vD = !0;
                break
              }
              if ("}" === ED) {
                if (nD.length > 0) {
                  for (mD = nD.length - 1, aD = nD[mD]; aD && "space" === aD[0];) aD = nD[--mD];
                  aD && (kD.source.end = this.xW(aD[3] || aD[2]), kD.source.end.offset++)
                }
                this.end(DD);
                break
              }
              nD.push(DD)
            } else nD.push(DD);
            if (this.tokenizer.endOfFile()) {
              TD = !0;
              break
            }
          }
          kD.raws.between = this.spacesAndCommentsFromEnd(nD), nD.length ? (kD.raws.afterName = this.spacesAndCommentsFromStart(nD), this.raw(kD, "params", nD), TD && (DD = nD[nD.length - 1], kD.source.end = this.xW(DD[3] || DD[2]), kD.source.end.offset++, this.spaces = kD.raws.between, kD.raws.between = "")) : (kD.raws.afterName = "", kD.params = ""), vD && (kD.nodes = [], this.current = kD)
        }
        checkMissedSemicolon(DD) {
          let ED = this.colon(DD);
          if (!1 === ED) return;
          let aD, cD = 0;
          for (let mD = ED - 1; mD >= 0 && (aD = DD[mD], "space" === aD[0] || (cD += 1, 2 !== cD)); mD--);
          throw this.input.error("Missed semicolon", "word" === aD[0] ? aD[3] + 1 : aD[2])
        }
        colon(DD) {
          let ED, aD, cD, mD = 0;
          for (let [kD, TD] of DD.entries()) {
            if (ED = TD, aD = ED[0], "(" === aD && (mD += 1), ")" === aD && (mD -= 1), 0 === mD && ":" === aD) {
              if (cD) {
                if ("word" === cD[0] && "progid" === cD[1]) continue;
                return kD
              }
              this.doubleColon(ED)
            }
            cD = ED
          }
          return !1
        }
        comment(DD) {
          let ED = new aD;
          this.init(ED, DD[2]), ED.source.end = this.xW(DD[3] || DD[2]), ED.source.end.offset++;
          let cD = DD[1].slice(2, -2);
          if (/^\s*$/.test(cD)) ED.text = "", ED.raws.left = cD, ED.raws.right = "";
          else {
            let DD = cD.match(/^(\s*)([^]*\S)(\s*)$/);
            ED.text = DD[2], ED.raws.left = DD[1], ED.raws.right = DD[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ED(this.input)
        }
        decl(ED, aD) {
          let cD = new DD;
          this.init(cD, ED[0][2]);
          let mD, kD = ED[ED.length - 1];
          for (";" === kD[0] && (this.semicolon = !0, ED.pop()), cD.source.end = this.xW(kD[3] || kD[2] || function(DD) {
              for (let ED = DD.length - 1; ED >= 0; ED--) {
                let aD = DD[ED],
                  cD = aD[3] || aD[2];
                if (cD) return cD
              }
            }(ED)), cD.source.end.offset++;
            "word" !== ED[0][0];) 1 === ED.length && this.unknownWord(ED), cD.raws.before += ED.shift()[1];
          for (cD.source.start = this.xW(ED[0][2]), cD.prop = ""; ED.length;) {
            let DD = ED[0][0];
            if (":" === DD || "space" === DD || "comment" === DD) break;
            cD.prop += ED.shift()[1]
          }
          for (cD.raws.between = ""; ED.length;) {
            if (mD = ED.shift(), ":" === mD[0]) {
              cD.raws.between += mD[1];
              break
            }
            "word" === mD[0] && /\w/.test(mD[1]) && this.unknownWord([mD]), cD.raws.between += mD[1]
          }
          "_" !== cD.prop[0] && "*" !== cD.prop[0] || (cD.raws.before += cD.prop[0], cD.prop = cD.prop.slice(1));
          let TD, vD = [];
          for (; ED.length && (TD = ED[0][0], "space" === TD || "comment" === TD);) vD.push(ED.shift());
          this.precheckMissedSemicolon(ED);
          for (let DD = ED.length - 1; DD >= 0; DD--) {
            if (mD = ED[DD], "!important" === mD[1].toLowerCase()) {
              cD.important = !0;
              let aD = this.stringFrom(ED, DD);
              aD = this.spacesFromEnd(ED) + aD, " !important" !== aD && (cD.raws.important = aD);
              break
            }
            if ("important" === mD[1].toLowerCase()) {
              let aD = ED.slice(0),
                mD = "";
              for (let ED = DD; ED > 0; ED--) {
                let DD = aD[ED][0];
                if (0 === mD.trim().indexOf("!") && "space" !== DD) break;
                mD = aD.pop()[1] + mD
              }
              0 === mD.trim().indexOf("!") && (cD.important = !0, cD.raws.important = mD, ED = aD)
            }
            if ("space" !== mD[0] && "comment" !== mD[0]) break
          }
          ED.some((DD => "space" !== DD[0] && "comment" !== DD[0])) && (cD.raws.between += vD.map((DD => DD[1])).join(""), vD = []), this.raw(cD, "value", vD.concat(ED), aD), cD.value.includes(":") && !aD && this.checkMissedSemicolon(ED)
        }
        doubleColon(DD) {
          throw this.input.error("Double colon", {
            offset: DD[2]
          }, {
            offset: DD[2] + DD[1].length
          })
        }
        emptyRule(DD) {
          let ED = new kD;
          this.init(ED, DD[2]), ED.selector = "", ED.raws.between = "", this.current = ED
        }
        end(DD) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.xW(DD[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(DD)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.xW(this.tokenizer.position())
        }
        freeSemicolon(DD) {
          if (this.spaces += DD[1], this.current.nodes) {
            let DD = this.current.nodes[this.current.nodes.length - 1];
            DD && "rule" === DD.type && !DD.raws.ownSemicolon && (DD.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        xW(DD) {
          let ED = this.input.fromOffset(DD);
          return {
            column: ED.col,
            line: ED.line,
            offset: DD
          }
        }
        init(DD, ED) {
          this.current.push(DD), DD.source = {
            input: this.input,
            start: this.xW(ED)
          }, DD.raws.before = this.spaces, this.spaces = "", "comment" !== DD.type && (this.semicolon = !1)
        }
        other(DD) {
          let ED = !1,
            aD = null,
            cD = !1,
            mD = null,
            kD = [],
            TD = DD[1].startsWith("--"),
            vD = [],
            nD = DD;
          for (; nD;) {
            if (aD = nD[0], vD.push(nD), "(" === aD || "[" === aD) mD || (mD = nD), kD.push("(" === aD ? ")" : "]");
            else if (TD && cD && "{" === aD) mD || (mD = nD), kD.push("}");
            else if (0 === kD.length) {
              if (";" === aD) {
                if (cD) return void this.decl(vD, TD);
                break
              }
              if ("{" === aD) return void this.rule(vD);
              if ("}" === aD) {
                this.tokenizer.back(vD.pop()), ED = !0;
                break
              }
              ":" === aD && (cD = !0)
            } else aD === kD[kD.length - 1] && (kD.pop(), 0 === kD.length && (mD = null));
            nD = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ED = !0), kD.length > 0 && this.unclosedBracket(mD), ED && cD) {
            if (!TD)
              for (; vD.length && (nD = vD[vD.length - 1][0], "space" === nD || "comment" === nD);) this.tokenizer.back(vD.pop());
            this.decl(vD, TD)
          } else this.unknownWord(vD)
        }
        parse() {
          let DD;
          for (; !this.tokenizer.endOfFile();) switch (DD = this.tokenizer.nextToken(), DD[0]) {
            case "space":
              this.spaces += DD[1];
              break;
            case ";":
              this.freeSemicolon(DD);
              break;
            case "}":
              this.end(DD);
              break;
            case "comment":
              this.comment(DD);
              break;
            case "at-word":
              this.atrule(DD);
              break;
            case "{":
              this.emptyRule(DD);
              break;
            default:
              this.other(DD)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(DD, ED, aD, cD) {
          let mD, kD, vD, nD, sD = aD.length,
            ID = "",
            uD = !0;
          for (let yD = 0; yD < sD; yD += 1) mD = aD[yD], kD = mD[0], "space" !== kD || yD !== sD - 1 || cD ? "comment" === kD ? (nD = aD[yD - 1] ? aD[yD - 1][0] : "empty", vD = aD[yD + 1] ? aD[yD + 1][0] : "empty", TD[nD] || TD[vD] || "," === ID.slice(-1) ? uD = !1 : ID += mD[1]) : ID += mD[1] : uD = !1;
          if (!uD) {
            let cD = aD.reduce(((DD, ED) => DD + ED[1]), "");
            DD.raws[ED] = {
              raw: cD,
              value: ID
            }
          }
          DD[ED] = ID
        }
        rule(DD) {
          DD.pop();
          let ED = new kD;
          this.init(ED, DD[0][2]), ED.raws.between = this.spacesAndCommentsFromEnd(DD), this.raw(ED, "selector", DD), this.current = ED
        }
        spacesAndCommentsFromEnd(DD) {
          let ED, aD = "";
          for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED || "comment" === ED);) aD = DD.pop()[1] + aD;
          return aD
        }
        spacesAndCommentsFromStart(DD) {
          let ED, aD = "";
          for (; DD.length && (ED = DD[0][0], "space" === ED || "comment" === ED);) aD += DD.shift()[1];
          return aD
        }
        spacesFromEnd(DD) {
          let ED, aD = "";
          for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED);) aD = DD.pop()[1] + aD;
          return aD
        }
        stringFrom(DD, ED) {
          let aD = "";
          for (let cD = ED; cD < DD.length; cD++) aD += DD[cD][1];
          return DD.splice(ED, DD.length - ED), aD
        }
        unclosedBlock() {
          let DD = this.current.source.start;
          throw this.input.error("Unclosed block", DD.line, DD.column)
        }
        unclosedBracket(DD) {
          throw this.input.error("Unclosed bracket", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unexpectedClose(DD) {
          throw this.input.error("Unexpected }", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unknownWord(DD) {
          throw this.input.error("Unknown word", {
            offset: DD[0][2]
          }, {
            offset: DD[0][2] + DD[0][1].length
          })
        }
        unnamedAtrule(DD, ED) {
          throw this.input.error("At-rule without name", {
            offset: ED[2]
          }, {
            offset: ED[2] + ED[1].length
          })
        }
      }
    }

    function la() {
      if (ua) return Ia;
      ua = 1;
      let DD = Ba(),
        ED = fa(),
        aD = Qa();

      function cD(DD, cD) {
        let mD = new aD(DD, cD),
          kD = new ED(mD);
        try {
          kD.parse()
        } catch (TD) {
          throw TD
        }
        return kD.root
      }
      return Ia = cD, cD.default = cD, DD.registerParse(cD), Ia
    }

    function ha() {
      if (Sa) return ya;
      Sa = 1;
      let {
        isClean: DD,
        my: ED
      } = Aa(), aD = ra(), cD = Na(), mD = Ba(), kD = Ja(), TD = (Ra(), oa()), vD = la(), nD = xa();
      const sD = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        ID = {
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
        uD = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function yD(DD) {
        return "object" === typeof DD && "function" === typeof DD.then
      }

      function SD(DD) {
        let ED = !1,
          aD = sD[DD.type];
        return "decl" === DD.type ? ED = DD.prop.toLowerCase() : "atrule" === DD.type && (ED = DD.name.toLowerCase()), ED && DD.append ? [aD, aD + "-" + ED, 0, aD + "Exit", aD + "Exit-" + ED] : ED ? [aD, aD + "-" + ED, aD + "Exit", aD + "Exit-" + ED] : DD.append ? [aD, 0, aD + "Exit"] : [aD, aD + "Exit"]
      }

      function CD(DD) {
        let ED;
        return ED = "document" === DD.type ? ["Document", 0, "DocumentExit"] : "root" === DD.type ? ["Root", 0, "RootExit"] : SD(DD), {
          eventIndex: 0,
          events: ED,
          iterator: 0,
          node: DD,
          visitorIndex: 0,
          visitors: []
        }
      }

      function FD(ED) {
        return ED[DD] = !1, ED.nodes && ED.nodes.forEach((DD => FD(DD))), ED
      }
      let jD = {};
      class VD {
        constructor(DD, aD, cD) {
          let kD;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof aD || null === aD || "root" !== aD.type && "document" !== aD.type)
            if (aD instanceof VD || aD instanceof TD) kD = FD(aD.root), aD.map && ("undefined" === typeof cD.map && (cD.map = {}), cD.map.inline || (cD.map.inline = !1), cD.map.prev = aD.map);
            else {
              let DD = vD;
              cD.syntax && (DD = cD.syntax.parse), cD.parser && (DD = cD.parser), DD.parse && (DD = DD.parse);
              try {
                kD = DD(aD, cD)
              } catch (nD) {
                this.processed = !0, this.error = nD
              }
              kD && !kD[ED] && mD.rebuild(kD)
            }
          else kD = FD(aD);
          this.result = new TD(DD, kD, cD), this.helpers = {
            ...jD,
            postcss: jD,
            result: this.result
          }, this.plugins = this.processor.plugins.map((DD => "object" === typeof DD && DD.prepare ? {
            ...DD,
            ...DD.prepare(this.result)
          } : DD))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (DD) {
          return this.async().catch(DD)
        } finally(DD) {
          return this.async().then(DD, DD)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(DD, ED) {
          let aD = this.result.lastPlugin;
          try {
            ED && ED.addToError(DD), this.error = DD, "CssSyntaxError" !== DD.name || DD.plugin ? aD.postcssVersion : (DD.plugin = aD.postcssPlugin, DD.setMessage())
          } catch (cD) {
            console && console.error && console.error(cD)
          }
          return DD
        }
        prepareVisitors() {
          this.listeners = {};
          let DD = (DD, ED, aD) => {
            this.listeners[ED] || (this.listeners[ED] = []), this.listeners[ED].push([DD, aD])
          };
          for (let ED of this.plugins)
            if ("object" === typeof ED)
              for (let aD in ED) {
                if (!ID[aD] && /^[A-Z]/.test(aD)) throw new Error(`Unknown event ${aD} in ${ED.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!uD[aD])
                  if ("object" === typeof ED[aD])
                    for (let cD in ED[aD]) DD(ED, "*" === cD ? aD : aD + "-" + cD.toLowerCase(), ED[aD][cD]);
                  else "function" === typeof ED[aD] && DD(ED, aD, ED[aD])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let DD = 0; DD < this.plugins.length; DD++) {
            let aD = this.plugins[DD],
              cD = this.runOnRoot(aD);
            if (yD(cD)) try {
              await cD
            } catch (ED) {
              throw this.handleError(ED)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ED = this.result.root;
            for (; !ED[DD];) {
              ED[DD] = !0;
              let cD = [CD(ED)];
              for (; cD.length > 0;) {
                let DD = this.visitTick(cD);
                if (yD(DD)) try {
                  await DD
                } catch (aD) {
                  let DD = cD[cD.length - 1].node;
                  throw this.handleError(aD, DD)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [DD, cD] of this.listeners.OnceExit) {
                this.result.lastPlugin = DD;
                try {
                  if ("document" === ED.type) {
                    let DD = ED.nodes.map((DD => cD(DD, this.helpers)));
                    await Promise.all(DD)
                  } else await cD(ED, this.helpers)
                } catch (aD) {
                  throw this.handleError(aD)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(DD) {
          this.result.lastPlugin = DD;
          try {
            if ("object" === typeof DD && DD.Once) {
              if ("document" === this.result.root.type) {
                let ED = this.result.root.nodes.map((ED => DD.Once(ED, this.helpers)));
                return yD(ED[0]) ? Promise.all(ED) : ED
              }
              return DD.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof DD) return DD(this.result.root, this.result)
          } catch (ED) {
            throw this.handleError(ED)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let DD = this.result.opts,
            ED = cD;
          DD.syntax && (ED = DD.syntax.stringify), DD.stringifier && (ED = DD.stringifier), ED.stringify && (ED = ED.stringify);
          let mD = new aD(ED, this.result.root, this.result.opts).generate();
          return this.result.css = mD[0], this.result.map = mD[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let DD of this.plugins) {
            if (yD(this.runOnRoot(DD))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ED = this.result.root;
            for (; !ED[DD];) ED[DD] = !0, this.walkSync(ED);
            if (this.listeners.OnceExit)
              if ("document" === ED.type)
                for (let DD of ED.nodes) this.visitSync(this.listeners.OnceExit, DD);
              else this.visitSync(this.listeners.OnceExit, ED)
          }
          return this.result
        }
        then(DD, ED) {
          return this.async().then(DD, ED)
        }
        toString() {
          return this.css
        }
        visitSync(DD, ED) {
          for (let [cD, mD] of DD) {
            let DD;
            this.result.lastPlugin = cD;
            try {
              DD = mD(ED, this.helpers)
            } catch (aD) {
              throw this.handleError(aD, ED.proxyOf)
            }
            if ("root" !== ED.type && "document" !== ED.type && !ED.parent) return !0;
            if (yD(DD)) throw this.getAsyncError()
          }
        }
        visitTick(ED) {
          let aD = ED[ED.length - 1],
            {
              node: cD,
              visitors: mD
            } = aD;
          if ("root" !== cD.type && "document" !== cD.type && !cD.parent) return void ED.pop();
          if (mD.length > 0 && aD.visitorIndex < mD.length) {
            let [DD, ED] = mD[aD.visitorIndex];
            aD.visitorIndex += 1, aD.visitorIndex === mD.length && (aD.visitors = [], aD.visitorIndex = 0), this.result.lastPlugin = DD;
            try {
              return ED(cD.toProxy(), this.helpers)
            } catch (TD) {
              throw this.handleError(TD, cD)
            }
          }
          if (0 !== aD.iterator) {
            let mD, kD = aD.iterator;
            for (; mD = cD.nodes[cD.indexes[kD]];)
              if (cD.indexes[kD] += 1, !mD[DD]) return mD[DD] = !0, void ED.push(CD(mD));
            aD.iterator = 0, delete cD.indexes[kD]
          }
          let kD = aD.events;
          for (; aD.eventIndex < kD.length;) {
            let ED = kD[aD.eventIndex];
            if (aD.eventIndex += 1, 0 === ED) return void(cD.nodes && cD.nodes.length && (cD[DD] = !0, aD.iterator = cD.getIterator()));
            if (this.listeners[ED]) return void(aD.visitors = this.listeners[ED])
          }
          ED.pop()
        }
        walkSync(ED) {
          ED[DD] = !0;
          let aD = SD(ED);
          for (let cD of aD)
            if (0 === cD) ED.nodes && ED.each((ED => {
              ED[DD] || this.walkSync(ED)
            }));
            else {
              let DD = this.listeners[cD];
              if (DD && this.visitSync(DD, ED.toProxy())) return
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
      return VD.registerPostcss = DD => {
        jD = DD
      }, ya = VD, VD.default = VD, nD.registerLazyResult(VD), kD.registerLazyResult(VD), ya
    }

    function Ya() {
      if (Va) return ja;
      Va = 1;
      let DD = function() {
          if (Fa) return Ca;
          Fa = 1;
          let DD = ra(),
            ED = Na(),
            aD = (Ra(), la());
          const cD = oa();
          class mD {
            constructor(aD, mD, kD) {
              let TD;
              mD = mD.toString(), this.stringified = !1, this._processor = aD, this._css = mD, this._opts = kD, this._map = void 0;
              let vD = ED;
              this.result = new cD(this._processor, TD, this._opts), this.result.css = mD;
              let nD = this;
              Object.defineProperty(this.result, "root", {
                get: () => nD.root
              });
              let sD = new DD(vD, TD, this._opts, mD);
              if (sD.isMap()) {
                let [DD, ED] = sD.generate();
                DD && (this.result.css = DD), ED && (this.result.map = ED)
              } else sD.clearAnnotation(), this.result.css = sD.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (DD) {
              return this.async().catch(DD)
            } finally(DD) {
              return this.async().then(DD, DD)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(DD, ED) {
              return this.async().then(DD, ED)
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
              let DD, ED = aD;
              try {
                DD = ED(this._css, this._opts)
              } catch (cD) {
                this.error = cD
              }
              if (this.error) throw this.error;
              return this._root = DD, DD
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ca = mD, mD.default = mD, Ca
        }(),
        ED = ha(),
        aD = Ja(),
        cD = xa();
      class mD {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(DD)
        }
        normalize(DD) {
          let ED = [];
          for (let aD of DD)
            if (!0 === aD.postcss ? aD = aD() : aD.postcss && (aD = aD.postcss), "object" === typeof aD && Array.isArray(aD.plugins)) ED = ED.concat(aD.plugins);
            else if ("object" === typeof aD && aD.postcssPlugin) ED.push(aD);
          else if ("function" === typeof aD) ED.push(aD);
          else {
            if ("object" !== typeof aD || !aD.parse && !aD.stringify) throw new Error(aD + " is not a PostCSS plugin")
          }
          return ED
        }
        process(aD) {
          let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || cD.parser || cD.stringifier || cD.syntax ? new ED(this, aD, cD) : new DD(this, aD, cD)
        }
        use(DD) {
          return this.plugins = this.plugins.concat(this.normalize([DD])), this
        }
      }
      return ja = mD, mD.default = mD, cD.registerProcessor(mD), aD.registerProcessor(mD), ja
    }
    const Ua = yE(function() {
      if (wa) return Wa;
      wa = 1;
      let DD = WE(),
        ED = ta(),
        aD = ha(),
        cD = Ba(),
        mD = Ya(),
        kD = Na(),
        TD = function() {
          if (ba) return ea;
          ba = 1;
          let DD = ta(),
            ED = Ha(),
            aD = qa(),
            cD = La(),
            mD = Qa(),
            kD = xa(),
            TD = za();

          function vD(nD, sD) {
            if (Array.isArray(nD)) return nD.map((DD => vD(DD)));
            let {
              inputs: ID,
              ...uD
            } = nD;
            if (ID) {
              sD = [];
              for (let DD of ID) {
                let aD = {
                  ...DD,
                  __proto__: mD.prototype
                };
                aD.map && (aD.map = {
                  ...aD.map,
                  __proto__: ED.prototype
                }), sD.push(aD)
              }
            }
            if (uD.nodes && (uD.nodes = nD.nodes.map((DD => vD(DD, sD)))), uD.source) {
              let {
                inputId: DD,
                ...ED
              } = uD.source;
              uD.source = ED, null != DD && (uD.source.input = sD[DD])
            }
            if ("root" === uD.type) return new kD(uD);
            if ("decl" === uD.type) return new DD(uD);
            if ("rule" === uD.type) return new TD(uD);
            if ("comment" === uD.type) return new aD(uD);
            if ("atrule" === uD.type) return new cD(uD);
            throw new Error("Unknown node type: " + nD.type)
          }
          return ea = vD, vD.default = vD, ea
        }(),
        vD = Ja(),
        nD = Xa(),
        sD = qa(),
        ID = La(),
        uD = oa(),
        yD = Qa(),
        SD = la(),
        CD = ia(),
        FD = za(),
        jD = xa(),
        VD = Ga();

      function eD() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return 1 === ED.length && Array.isArray(ED[0]) && (ED = ED[0]), new mD(ED)
      }
      return eD.plugin = function(DD, ED) {
        let aD, cD = !1;

        function kD() {
          console && console.warn && !cD && (cD = !0, console.warn(DD + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(DD + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let aD = ED(...arguments);
          return aD.postcssPlugin = DD, aD.postcssVersion = (new mD).version, aD
        }
        return Object.defineProperty(kD, "postcss", {
          get: () => (aD || (aD = kD()), aD)
        }), kD.process = function(DD, ED, aD) {
          return eD([kD(aD)]).process(DD, ED)
        }, kD
      }, eD.stringify = kD, eD.parse = SD, eD.fromJSON = TD, eD.list = CD, eD.comment = DD => new sD(DD), eD.atRule = DD => new ID(DD), eD.decl = DD => new ED(DD), eD.rule = DD => new FD(DD), eD.root = DD => new jD(DD), eD.document = DD => new vD(DD), eD.CssSyntaxError = DD, eD.Declaration = ED, eD.Container = cD, eD.Processor = mD, eD.Document = vD, eD.Comment = sD, eD.Warning = nD, eD.AtRule = ID, eD.Result = uD, eD.Input = yD, eD.Rule = FD, eD.Root = jD, eD.Node = VD, aD.registerPostcss(eD), Wa = eD, eD.default = eD, Wa
    }());
    Ua.stringify, Ua.fromJSON, Ua.plugin, Ua.parse, Ua.list, Ua.document, Ua.comment, Ua.atRule, Ua.rule, Ua.decl, Ua.root, Ua.CssSyntaxError, Ua.Declaration, Ua.Container, Ua.Processor, Ua.Document, Ua.Comment, Ua.Warning, Ua.AtRule, Ua.Result, Ua.Input, Ua.Rule, Ua.Root, Ua.Node;
    const pa = {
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

    function ga(DD, ED) {
      const aD = null == ED ? void 0 : ED.stylesWithHoverClass.get(DD);
      if (aD) return aD;
      let cD = DD;
      try {
        cD = Ua([IE, uE]).process(DD).css
      } catch (mD) {
        console.warn("Failed to adapt css for replay", mD)
      }
      return null == ED || ED.stylesWithHoverClass.set(DD, cD), cD
    }

    function Za() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Oa = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      da = new WeakSet;

    function Dc(DD) {
      if (DD.UNSAFE_allowUnprotectedRebuild) return;
      const ED = DD.doc.defaultView;
      if (ED && (!da.has(DD.doc) || ! function(DD) {
          if (!DD || "IFRAME" !== DD.tagName) return !1;
          if (!("sandbox" in DD)) return !1;
          const ED = Array.from(DD.sandbox);
          return 1 === ED.length && "allow-same-origin" === ED[0]
        }(ED.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ec(DD, ED, aD, cD) {
      const {
        doc: mD,
        hackCss: kD,
        cache: TD
      } = cD;
      DD.childNodes.length ? function(DD, ED, aD, cD) {
        const mD = [];
        for (const ID of DD.childNodes) ID.type === nD.Text && mD.push(ID);
        const kD = ED.split("/* rr_split */");
        for (; kD.length > 1 && kD.length > mD.length;) kD.splice(-2, 2, kD.slice(-2).join(""));
        let TD = "";
        aD && (TD = ga(kD.join(""), cD));
        let vD = 0,
          sD = -1;
        for (let nD = 0; nD < mD.length && nD !== kD.length; nD++) {
          const DD = mD[nD];
          let ED = kD[nD];
          const cD = nD < kD.length - 1 ? kD[nD + 1] : null;
          if (aD && cD) {
            let DD = vD,
              aD = cD.length;
            aD = Math.min(aD, 30);
            let mD = !1;
            for (; aD > 2; aD--) {
              const ED = cD.substring(0, aD),
                kD = TD.substring(vD).indexOf(ED);
              if (mD = -1 !== kD, mD) {
                DD += kD;
                break
              }
            }
            mD || (DD += ED.length), ED = TD.substring(vD, DD), vD = DD
          } else aD && (ED = TD.substring(vD)); - 1 !== sD && (ED = ED.substring(sD)), cD && (-1 !== sD || ED.endsWith("0p") && cD.startsWith("x")) && (sD = cD.indexOf("}"), -1 !== sD && (sD += 1, ED += cD.substring(0, sD))), DD.textContent = ED
        }
      }(DD, aD, kD, TD) : (kD && (aD = ga(aD, TD)), ED.appendChild(mD.createTextNode(aD)))
    }

    function ac(DD, ED) {
      var aD;
      const {
        doc: cD,
        hackCss: mD,
        cache: kD
      } = ED;
      switch (DD.type) {
        case nD.Document:
          return cD.implementation.createDocument(null, "", null);
        case nD.DocumentType:
          return cD.implementation.createDocumentType(DD.name || "html", DD.publicId, DD.systemId);
        case nD.Element: {
          const mD = function(DD) {
            let ED = pa[DD.tagName] ? pa[DD.tagName] : DD.tagName;
            return "link" === ED && DD.attributes._cssText && (ED = "style"), ED
          }(DD);
          let kD;
          DD.isSVG ? kD = cD.createElementNS("http://www.w3.org/2000/svg", mD) : (DD.isCustom && (null == (aD = cD.defaultView) ? void 0 : aD.customElements) && !cD.defaultView.customElements.get(DD.tagName) && cD.defaultView.customElements.define(DD.tagName, class extends cD.defaultView.HTMLElement {}), kD = cD.createElement(mD));
          const vD = {};
          for (const aD in DD.attributes) {
            if (!Object.prototype.hasOwnProperty.call(DD.attributes, aD)) continue;
            let nD = DD.attributes[aD];
            if (("option" !== mD || "selected" !== aD || !1 !== nD) && null !== nD)
              if (!0 === nD && (nD = ""), aD.startsWith("rr_")) vD[aD] = nD;
              else {
                if ("string" !== typeof nD);
                else {
                  if ("style" === mD && "_cssText" === aD) {
                    Ec(DD, kD, nD, ED);
                    continue
                  }
                  if ("textarea" === mD && "value" === aD) {
                    kD.appendChild(cD.createTextNode(nD)), DD.childNodes = [];
                    continue
                  }
                }
                try {
                  if (DD.isSVG && "xlink:href" === aD) kD.setAttributeNS("http://www.w3.org/1999/xlink", aD, nD.toString());
                  else if ("onload" === aD || "onclick" === aD || "onmouse" === aD.substring(0, 7)) kD.setAttribute("_" + aD, nD.toString());
                  else {
                    if ("meta" === mD && "Content-Security-Policy" === DD.attributes["http-equiv"] && "content" === aD) {
                      kD.setAttribute("csp-content", nD.toString());
                      continue
                    }
                    "link" === mD && ("preload" === DD.attributes.rel && "script" === DD.attributes.as || "modulepreload" === DD.attributes.rel) || "link" === mD && "prefetch" === DD.attributes.rel && "string" === typeof DD.attributes.href && "js" === rD(DD.attributes.href) || ("img" === mD && DD.attributes.srcset && DD.attributes.rr_dataURL ? kD.setAttribute("rrweb-original-srcset", DD.attributes.srcset) : kD.setAttribute(aD, nD.toString()))
                  }
                } catch (TD) {}
              }
          }
          for (const ED in vD) {
            const aD = vD[ED];
            if ("canvas" === mD && "rr_dataURL" === ED) {
              const DD = cD.createElement("img");
              DD.onload = () => {
                const ED = kD.getContext("2d");
                ED && ED.drawImage(DD, 0, 0, DD.width, DD.height)
              }, DD.src = aD.toString(), kD.RRNodeType && (kD.rr_dataURL = aD.toString())
            } else if ("img" === mD && "rr_dataURL" === ED) {
              const ED = kD;
              ED.currentSrc.startsWith("data:") || (ED.setAttribute("rrweb-original-src", DD.attributes.src), ED.src = aD.toString())
            }
            if ("rr_width" === ED) kD.style.setProperty("width", aD.toString());
            else if ("rr_height" === ED) kD.style.setProperty("height", aD.toString());
            else if ("rr_mediaCurrentTime" === ED && "number" === typeof aD) kD.currentTime = aD;
            else if ("rr_mediaState" === ED) switch (aD) {
              case "played":
                kD.play().catch((DD => console.warn("media playback error", DD)));
                break;
              case "paused":
                kD.pause()
            } else "rr_mediaPlaybackRate" === ED && "number" === typeof aD ? kD.playbackRate = aD : "rr_mediaMuted" === ED && "boolean" === typeof aD ? kD.muted = aD : "rr_mediaLoop" === ED && "boolean" === typeof aD ? kD.loop = aD : "rr_mediaVolume" === ED && "number" === typeof aD ? kD.volume = aD : "rr_open_mode" === ED && kD.setAttribute("rr_open_mode", aD)
          }
          if (DD.isShadowHost)
            if (kD.shadowRoot)
              for (; kD.shadowRoot.firstChild;) kD.shadowRoot.removeChild(kD.shadowRoot.firstChild);
            else kD.attachShadow({
              mode: "open"
            });
          return "input" !== mD && "textarea" !== mD || kD.setAttribute("autocomplete", "off"), kD
        }
        case nD.Text:
          return DD.isStyle && mD ? cD.createTextNode(ga(DD.textContent, kD)) : cD.createTextNode(DD.textContent);
        case nD.CDATA:
          return cD.createCDATASection(DD.textContent);
        case nD.Comment:
          return cD.createComment(DD.textContent);
        default:
          return null
      }
    }

    function cc(DD, ED) {
      const {
        doc: aD,
        mirror: cD,
        skipChild: mD = !1,
        hackCss: kD = !0,
        afterAppend: TD,
        cache: vD
      } = ED;
      if (cD.has(DD.id)) {
        const ED = cD.getNode(DD.id),
          aD = cD.getMeta(ED);
        if (ID = DD, (sD = aD) && ID && sD.type === ID.type && (sD.type === nD.Document ? sD.compatMode === ID.compatMode : sD.type === nD.DocumentType ? sD.name === ID.name && sD.publicId === ID.publicId && sD.systemId === ID.systemId : sD.type === nD.Comment || sD.type === nD.Text || sD.type === nD.CDATA ? sD.textContent === ID.textContent : sD.type === nD.Element && sD.tagName === ID.tagName && JSON.stringify(sD.attributes) === JSON.stringify(ID.attributes) && sD.isSVG === ID.isSVG && sD.needBlock === ID.needBlock)) return cD.getNode(DD.id)
      }
      var sD, ID;
      let uD = ac(DD, {
        doc: aD,
        hackCss: kD,
        cache: vD
      });
      if (!uD) return null;
      if (DD.rootId && cD.getNode(DD.rootId) !== aD && cD.replace(DD.rootId, aD), DD.type === nD.Document && (aD.close(), aD.open(), "BackCompat" === DD.compatMode && DD.childNodes && DD.childNodes[0].type !== nD.DocumentType && (DD.childNodes[0].type === nD.Element && "xmlns" in DD.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === DD.childNodes[0].attributes.xmlns ? aD.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : aD.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), uD = aD), cD.add(uD, DD), (DD.type === nD.Document || DD.type === nD.Element) && !mD)
        for (const yD of DD.childNodes) {
          const ED = cc(yD, {
            doc: aD,
            mirror: cD,
            skipChild: !1,
            hackCss: kD,
            afterAppend: TD,
            cache: vD
          });
          if (ED) {
            if (yD.isShadow && WD(uD) && uD.shadowRoot) uD.shadowRoot.appendChild(ED);
            else if (DD.type === nD.Document && yD.type == nD.Element) {
              const DD = ED;
              let aD = null;
              DD.childNodes.forEach((DD => {
                "BODY" === DD.nodeName && (aD = DD)
              })), aD ? (DD.removeChild(aD), uD.appendChild(ED), DD.appendChild(aD)) : uD.appendChild(ED)
            } else uD.appendChild(ED);
            TD && TD(ED, yD.id)
          } else console.warn("Failed to rebuild", yD)
        }
      return uD
    }

    function mc(DD, ED) {
      Dc(ED);
      const {
        doc: aD,
        onVisit: cD,
        hackCss: mD = !0,
        afterAppend: kD,
        cache: TD,
        mirror: vD = new ND
      } = ED, sD = cc(DD, {
        doc: aD,
        mirror: vD,
        skipChild: !1,
        hackCss: mD,
        afterAppend: kD,
        cache: TD
      });
      return function(DD, ED) {
        for (const cD of DD.getIds()) DD.has(cD) && (aD = DD.getNode(cD), ED(aD));
        var aD
      }(vD, (DD => {
        cD && cD(DD),
          function(DD, ED) {
            const aD = ED.getMeta(DD);
            if ((null == aD ? void 0 : aD.type) !== nD.Element) return;
            const cD = DD;
            for (const mD in aD.attributes) {
              if (!Object.prototype.hasOwnProperty.call(aD.attributes, mD) || !mD.startsWith("rr_")) continue;
              const DD = aD.attributes[mD];
              "rr_scrollLeft" === mD && (cD.scrollLeft = DD), "rr_scrollTop" === mD && (cD.scrollTop = DD)
            }
          }(DD, vD)
      })), sD
    }
    var kc = Object.defineProperty,
      Tc = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? kc(DD, ED, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aD
      }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD),
      vc = Object.defineProperty,
      nc = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? vc(DD, ED, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aD
      }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD);
    Date.now().toString();
    let sc = class {
      constructor() {
        nc(this, "idNodeMap", new Map), nc(this, "nodeMetaMap", new WeakMap)
      }
      getId(DD) {
        var ED;
        if (!DD) return -1;
        return (null == (ED = this.getMeta(DD)) ? void 0 : ED.id) ?? -1
      }
      getNode(DD) {
        return this.idNodeMap.get(DD) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(DD) {
        return this.nodeMetaMap.get(DD) || null
      }
      removeNodeFromMap(DD) {
        const ED = this.getId(DD);
        this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
      }
      has(DD) {
        return this.idNodeMap.has(DD)
      }
      hasNode(DD) {
        return this.nodeMetaMap.has(DD)
      }
      add(DD, ED) {
        const aD = ED.id;
        this.idNodeMap.set(aD, DD), this.nodeMetaMap.set(DD, ED)
      }
      replace(DD, ED) {
        const aD = this.getNode(DD);
        if (aD) {
          const DD = this.nodeMetaMap.get(aD);
          DD && this.nodeMetaMap.set(ED, DD)
        }
        this.idNodeMap.set(DD, ED)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Ic(DD) {
      return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
    }

    function uc(DD) {
      if (DD.__esModule) return DD;
      var ED = DD.default;
      if ("function" == typeof ED) {
        var aD = function DD() {
          return this instanceof DD ? Reflect.construct(ED, arguments, this.constructor) : ED.apply(this, arguments)
        };
        aD.prototype = ED.prototype
      } else aD = {};
      return Object.defineProperty(aD, "__esModule", {
        value: !0
      }), Object.keys(DD).forEach((function(ED) {
        var cD = Object.getOwnPropertyDescriptor(DD, ED);
        Object.defineProperty(aD, ED, cD.get ? cD : {
          enumerable: !0,
          get: function() {
            return DD[ED]
          }
        })
      })), aD
    }
    var yc, Sc = {
      exports: {}
    };

    function Cc() {
      if (yc) return Sc.exports;
      yc = 1;
      var DD = String,
        ED = function() {
          return {
            isColorSupported: !1,
            reset: DD,
            bold: DD,
            dim: DD,
            italic: DD,
            underline: DD,
            inverse: DD,
            hidden: DD,
            strikethrough: DD,
            black: DD,
            red: DD,
            green: DD,
            yellow: DD,
            blue: DD,
            magenta: DD,
            cyan: DD,
            white: DD,
            gray: DD,
            bgBlack: DD,
            bgRed: DD,
            bgGreen: DD,
            bgYellow: DD,
            bgBlue: DD,
            bgMagenta: DD,
            bgCyan: DD,
            bgWhite: DD
          }
        };
      return Sc.exports = ED(), Sc.exports.createColors = ED, Sc.exports
    }
    const Fc = uc(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var jc, Vc;

    function ec() {
      if (Vc) return jc;
      Vc = 1;
      let DD = Cc(),
        ED = Fc;
      class aD extends Error {
        constructor(DD, ED, cD, mD, kD, TD) {
          super(DD), this.name = "CssSyntaxError", this.reason = DD, kD && (this.file = kD), mD && (this.source = mD), TD && (this.plugin = TD), "undefined" !== typeof ED && "undefined" !== typeof cD && ("number" === typeof ED ? (this.line = ED, this.column = cD) : (this.line = ED.line, this.column = ED.column, this.endLine = cD.line, this.endColumn = cD.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, aD)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(aD) {
          if (!this.source) return "";
          let cD = this.source;
          null == aD && (aD = DD.isColorSupported), ED && aD && (cD = ED(cD));
          let mD, kD, TD = cD.split(/\r?\n/),
            vD = Math.max(this.line - 3, 0),
            nD = Math.min(this.line + 2, TD.length),
            sD = String(nD).length;
          if (aD) {
            let {
              bold: ED,
              gray: aD,
              red: cD
            } = DD.createColors(!0);
            mD = DD => ED(cD(DD)), kD = DD => aD(DD)
          } else mD = kD = DD => DD;
          return TD.slice(vD, nD).map(((DD, ED) => {
            let aD = vD + 1 + ED,
              cD = " " + (" " + aD).slice(-sD) + " | ";
            if (aD === this.line) {
              let ED = kD(cD.replace(/\d/g, " ")) + DD.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return mD(">") + kD(cD) + DD + "\n " + ED + mD("^")
            }
            return " " + kD(cD) + DD
          })).join("\n")
        }
        toString() {
          let DD = this.showSourceCode();
          return DD && (DD = "\n\n" + DD + "\n"), this.name + ": " + this.message + DD
        }
      }
      return jc = aD, aD.default = aD, jc
    }
    var bc, Wc, wc, Mc, Ac, Pc, Nc, Gc, tc, Kc, Hc, Qc, rc, qc, Bc, Jc, Rc, Xc, oc, Lc, xc, ic, zc, fc, lc, hc, Yc, Uc, pc, gc, Zc, Oc, dc, Dm, Em, am, cm, mm, km, Tm, nm, sm, Im, um, ym, Sm, Cm, Fm, jm, Vm, em, bm, Wm, wm = {};

    function Mm() {
      return bc || (bc = 1, wm.isClean = Symbol("isClean"), wm.my = Symbol("my")), wm
    }

    function Am() {
      if (wc) return Wc;
      wc = 1;
      const DD = {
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
      class ED {
        constructor(DD) {
          this.builder = DD
        }
        atrule(DD, ED) {
          let aD = "@" + DD.name,
            cD = DD.params ? this.rawValue(DD, "params") : "";
          if ("undefined" !== typeof DD.raws.afterName ? aD += DD.raws.afterName : cD && (aD += " "), DD.nodes) this.block(DD, aD + cD);
          else {
            let mD = (DD.raws.between || "") + (ED ? ";" : "");
            this.builder(aD + cD + mD, DD)
          }
        }
        beforeAfter(DD, ED) {
          let aD;
          aD = "decl" === DD.type ? this.raw(DD, null, "beforeDecl") : "comment" === DD.type ? this.raw(DD, null, "beforeComment") : "before" === ED ? this.raw(DD, null, "beforeRule") : this.raw(DD, null, "beforeClose");
          let cD = DD.parent,
            mD = 0;
          for (; cD && "root" !== cD.type;) mD += 1, cD = cD.parent;
          if (aD.includes("\n")) {
            let ED = this.raw(DD, null, "indent");
            if (ED.length)
              for (let DD = 0; DD < mD; DD++) aD += ED
          }
          return aD
        }
        block(DD, ED) {
          let aD, cD = this.raw(DD, "between", "beforeOpen");
          this.builder(ED + cD + "{", DD, "start"), DD.nodes && DD.nodes.length ? (this.body(DD), aD = this.raw(DD, "after")) : aD = this.raw(DD, "after", "emptyBody"), aD && this.builder(aD), this.builder("}", DD, "end")
        }
        body(DD) {
          let ED = DD.nodes.length - 1;
          for (; ED > 0 && "comment" === DD.nodes[ED].type;) ED -= 1;
          let aD = this.raw(DD, "semicolon");
          for (let cD = 0; cD < DD.nodes.length; cD++) {
            let mD = DD.nodes[cD],
              kD = this.raw(mD, "before");
            kD && this.builder(kD), this.stringify(mD, ED !== cD || aD)
          }
        }
        comment(DD) {
          let ED = this.raw(DD, "left", "commentLeft"),
            aD = this.raw(DD, "right", "commentRight");
          this.builder("/*" + ED + DD.text + aD + "*/", DD)
        }
        decl(DD, ED) {
          let aD = this.raw(DD, "between", "colon"),
            cD = DD.prop + aD + this.rawValue(DD, "value");
          DD.important && (cD += DD.raws.important || " !important"), ED && (cD += ";"), this.builder(cD, DD)
        }
        document(DD) {
          this.body(DD)
        }
        raw(ED, aD, cD) {
          let mD;
          if (cD || (cD = aD), aD && (mD = ED.raws[aD], "undefined" !== typeof mD)) return mD;
          let kD = ED.parent;
          if ("before" === cD) {
            if (!kD || "root" === kD.type && kD.first === ED) return "";
            if (kD && "document" === kD.type) return ""
          }
          if (!kD) return DD[cD];
          let TD = ED.root();
          if (TD.rawCache || (TD.rawCache = {}), "undefined" !== typeof TD.rawCache[cD]) return TD.rawCache[cD];
          if ("before" === cD || "after" === cD) return this.beforeAfter(ED, cD);
          {
            let DD = "raw" + ((vD = cD)[0].toUpperCase() + vD.slice(1));
            this[DD] ? mD = this[DD](TD, ED) : TD.walk((DD => {
              if (mD = DD.raws[aD], "undefined" !== typeof mD) return !1
            }))
          }
          var vD;
          return "undefined" === typeof mD && (mD = DD[cD]), TD.rawCache[cD] = mD, mD
        }
        rawBeforeClose(DD) {
          let ED;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return ED = DD.raws.after, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
          })), ED && (ED = ED.replace(/\S/g, "")), ED
        }
        rawBeforeComment(DD, ED) {
          let aD;
          return DD.walkComments((DD => {
            if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeDecl") : aD && (aD = aD.replace(/\S/g, "")), aD
        }
        rawBeforeDecl(DD, ED) {
          let aD;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeRule") : aD && (aD = aD.replace(/\S/g, "")), aD
        }
        rawBeforeOpen(DD) {
          let ED;
          return DD.walk((DD => {
            if ("decl" !== DD.type && (ED = DD.raws.between, "undefined" !== typeof ED)) return !1
          })), ED
        }
        rawBeforeRule(DD) {
          let ED;
          return DD.walk((aD => {
            if (aD.nodes && (aD.parent !== DD || DD.first !== aD) && "undefined" !== typeof aD.raws.before) return ED = aD.raws.before, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
          })), ED && (ED = ED.replace(/\S/g, "")), ED
        }
        rawColon(DD) {
          let ED;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.between) return ED = DD.raws.between.replace(/[^\s:]/g, ""), !1
          })), ED
        }
        rawEmptyBody(DD) {
          let ED;
          return DD.walk((DD => {
            if (DD.nodes && 0 === DD.nodes.length && (ED = DD.raws.after, "undefined" !== typeof ED)) return !1
          })), ED
        }
        rawIndent(DD) {
          if (DD.raws.indent) return DD.raws.indent;
          let ED;
          return DD.walk((aD => {
            let cD = aD.parent;
            if (cD && cD !== DD && cD.parent && cD.parent === DD && "undefined" !== typeof aD.raws.before) {
              let DD = aD.raws.before.split("\n");
              return ED = DD[DD.length - 1], ED = ED.replace(/\S/g, ""), !1
            }
          })), ED
        }
        rawSemicolon(DD) {
          let ED;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length && "decl" === DD.last.type && (ED = DD.raws.semicolon, "undefined" !== typeof ED)) return !1
          })), ED
        }
        rawValue(DD, ED) {
          let aD = DD[ED],
            cD = DD.raws[ED];
          return cD && cD.value === aD ? cD.raw : aD
        }
        root(DD) {
          this.body(DD), DD.raws.after && this.builder(DD.raws.after)
        }
        rule(DD) {
          this.block(DD, this.rawValue(DD, "selector")), DD.raws.ownSemicolon && this.builder(DD.raws.ownSemicolon, DD, "end")
        }
        stringify(DD, ED) {
          if (!this[DD.type]) throw new Error("Unknown AST node type " + DD.type + ". Maybe you need to change PostCSS stringifier.");
          this[DD.type](DD, ED)
        }
      }
      return Wc = ED, ED.default = ED, Wc
    }

    function Pm() {
      if (Ac) return Mc;
      Ac = 1;
      let DD = Am();

      function ED(ED, aD) {
        new DD(aD).stringify(ED)
      }
      return Mc = ED, ED.default = ED, Mc
    }

    function Nm() {
      if (Nc) return Pc;
      Nc = 1;
      let {
        isClean: DD,
        my: ED
      } = Mm(), aD = ec(), cD = Am(), mD = Pm();

      function kD(DD, ED) {
        let aD = new DD.constructor;
        for (let cD in DD) {
          if (!Object.prototype.hasOwnProperty.call(DD, cD)) continue;
          if ("proxyCache" === cD) continue;
          let mD = DD[cD],
            TD = typeof mD;
          "parent" === cD && "object" === TD ? ED && (aD[cD] = ED) : "source" === cD ? aD[cD] = mD : Array.isArray(mD) ? aD[cD] = mD.map((DD => kD(DD, aD))) : ("object" === TD && null !== mD && (mD = kD(mD)), aD[cD] = mD)
        }
        return aD
      }
      class TD {
        constructor() {
          let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[DD] = !1, this[ED] = !0;
          for (let DD in aD)
            if ("nodes" === DD) {
              this.nodes = [];
              for (let ED of aD[DD]) "function" === typeof ED.clone ? this.append(ED.clone()) : this.append(ED)
            } else this[DD] = aD[DD]
        }
        addToError(DD) {
          if (DD.postcssNode = this, DD.stack && this.source && /\n\s{4}at /.test(DD.stack)) {
            let ED = this.source;
            DD.stack = DD.stack.replace(/\n\s{4}at /, `$&${ED.input.from}:${ED.start.line}:${ED.start.column}$&`)
          }
          return DD
        }
        after(DD) {
          return this.parent.insertAfter(this, DD), this
        }
        assign() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ED in DD) this[ED] = DD[ED];
          return this
        }
        before(DD) {
          return this.parent.insertBefore(this, DD), this
        }
        cleanRaws(DD) {
          delete this.raws.before, delete this.raws.after, DD || delete this.raws.between
        }
        clone() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ED = kD(this);
          for (let aD in DD) ED[aD] = DD[aD];
          return ED
        }
        cloneAfter() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ED = this.clone(DD);
          return this.parent.insertAfter(this, ED), ED
        }
        cloneBefore() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ED = this.clone(DD);
          return this.parent.insertBefore(this, ED), ED
        }
        error(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: aD,
              start: cD
            } = this.rangeBy(ED);
            return this.source.input.error(DD, {
              column: cD.column,
              line: cD.line
            }, {
              column: aD.column,
              line: aD.line
            }, ED)
          }
          return new aD(DD)
        }
        getProxyProcessor() {
          return {
            get: (DD, ED) => "proxyOf" === ED ? DD : "root" === ED ? () => DD.root().toProxy() : DD[ED],
            set: (DD, ED, aD) => (DD[ED] === aD || (DD[ED] = aD, "prop" !== ED && "value" !== ED && "name" !== ED && "params" !== ED && "important" !== ED && "text" !== ED || DD.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[DD]) {
            this[DD] = !1;
            let ED = this;
            for (; ED = ED.parent;) ED[DD] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD + 1]
        }
        positionBy(DD, ED) {
          let aD = this.source.start;
          if (DD.index) aD = this.positionInside(DD.index, ED);
          else if (DD.word) {
            let cD = (ED = this.toString()).indexOf(DD.word); - 1 !== cD && (aD = this.positionInside(cD, ED))
          }
          return aD
        }
        positionInside(DD, ED) {
          let aD = ED || this.toString(),
            cD = this.source.start.column,
            mD = this.source.start.line;
          for (let kD = 0; kD < DD; kD++) "\n" === aD[kD] ? (cD = 1, mD += 1) : cD += 1;
          return {
            column: cD,
            line: mD
          }
        }
        prev() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD - 1]
        }
        rangeBy(DD) {
          let ED = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            aD = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ED.column + 1,
              line: ED.line
            };
          if (DD.word) {
            let cD = this.toString(),
              mD = cD.indexOf(DD.word); - 1 !== mD && (ED = this.positionInside(mD, cD), aD = this.positionInside(mD + DD.word.length, cD))
          } else DD.start ? ED = {
            column: DD.start.column,
            line: DD.start.line
          } : DD.index && (ED = this.positionInside(DD.index)), DD.end ? aD = {
            column: DD.end.column,
            line: DD.end.line
          } : "number" === typeof DD.endIndex ? aD = this.positionInside(DD.endIndex) : DD.index && (aD = this.positionInside(DD.index + 1));
          return (aD.line < ED.line || aD.line === ED.line && aD.column <= ED.column) && (aD = {
            column: ED.column + 1,
            line: ED.line
          }), {
            end: aD,
            start: ED
          }
        }
        raw(DD, ED) {
          return (new cD).raw(this, DD, ED)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let cD = this,
              mD = !1;
            for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
            for (let DD of ED) DD === this ? mD = !0 : mD ? (this.parent.insertAfter(cD, DD), cD = DD) : this.parent.insertBefore(cD, DD);
            mD || this.remove()
          }
          return this
        }
        root() {
          let DD = this;
          for (; DD.parent && "document" !== DD.parent.type;) DD = DD.parent;
          return DD
        }
        toJSON(DD, ED) {
          let aD = {},
            cD = null == ED;
          ED = ED || new Map;
          let mD = 0;
          for (let kD in this) {
            if (!Object.prototype.hasOwnProperty.call(this, kD)) continue;
            if ("parent" === kD || "proxyCache" === kD) continue;
            let DD = this[kD];
            if (Array.isArray(DD)) aD[kD] = DD.map((DD => "object" === typeof DD && DD.toJSON ? DD.toJSON(null, ED) : DD));
            else if ("object" === typeof DD && DD.toJSON) aD[kD] = DD.toJSON(null, ED);
            else if ("source" === kD) {
              let cD = ED.get(DD.input);
              null == cD && (cD = mD, ED.set(DD.input, mD), mD++), aD[kD] = {
                end: DD.end,
                inputId: cD,
                start: DD.start
              }
            } else aD[kD] = DD
          }
          return cD && (aD.inputs = [...ED.keys()].map((DD => DD.toJSON()))), aD
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD;
          DD.stringify && (DD = DD.stringify);
          let ED = "";
          return DD(this, (DD => {
            ED += DD
          })), ED
        }
        warn(DD, ED, aD) {
          let cD = {
            node: this
          };
          for (let mD in aD) cD[mD] = aD[mD];
          return DD.warn(ED, cD)
        }
        get proxyOf() {
          return this
        }
      }
      return Pc = TD, TD.default = TD, Pc
    }

    function Gm() {
      if (tc) return Gc;
      tc = 1;
      let DD = Nm();
      class ED extends DD {
        constructor(DD) {
          DD && "undefined" !== typeof DD.value && "string" !== typeof DD.value && (DD = {
            ...DD,
            value: String(DD.value)
          }), super(DD), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Gc = ED, ED.default = ED, Gc
    }

    function tm() {
      if (Hc) return Kc;
      Hc = 1;
      return Kc = {
        nanoid: function() {
          let DD = "",
            ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ED--;) DD += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return DD
        },
        customAlphabet: function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let aD = "",
              cD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ED;
            for (; cD--;) aD += DD[Math.random() * DD.length | 0];
            return aD
          }
        }
      }, Kc
    }

    function Km() {
      if (rc) return Qc;
      rc = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: ED
      } = Fc, {
        existsSync: aD,
        readFileSync: cD
      } = Fc, {
        dirname: mD,
        join: kD
      } = Fc;
      class TD {
        constructor(DD, ED) {
          if (!1 === ED.map) return;
          this.loadAnnotation(DD), this.inline = this.startWith(this.annotation, "data:");
          let aD = ED.map ? ED.map.prev : void 0,
            cD = this.loadMap(ED.from, aD);
          !this.mapFile && ED.from && (this.mapFile = ED.from), this.mapFile && (this.root = mD(this.mapFile)), cD && (this.text = cD)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new DD(this.text)), this.consumerCache
        }
        decodeInline(DD) {
          if (/^data:application\/json;charset=utf-?8,/.test(DD) || /^data:application\/json,/.test(DD)) return decodeURIComponent(DD.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(DD) || /^data:application\/json;base64,/.test(DD)) return ED = DD.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ED, "base64").toString() : window.atob(ED);
          var ED;
          let aD = DD.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + aD)
        }
        getAnnotationURL(DD) {
          return DD.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(DD) {
          return "object" === typeof DD && ("string" === typeof DD.mappings || "string" === typeof DD._mappings || Array.isArray(DD.sections))
        }
        loadAnnotation(DD) {
          let ED = DD.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ED) return;
          let aD = DD.lastIndexOf(ED.pop()),
            cD = DD.indexOf("*/", aD);
          aD > -1 && cD > -1 && (this.annotation = this.getAnnotationURL(DD.substring(aD, cD)))
        }
        loadFile(DD) {
          if (this.root = mD(DD), aD(DD)) return this.mapFile = DD, cD(DD, "utf-8").toString().trim()
        }
        loadMap(aD, cD) {
          if (!1 === cD) return !1;
          if (cD) {
            if ("string" === typeof cD) return cD;
            if ("function" !== typeof cD) {
              if (cD instanceof DD) return ED.fromSourceMap(cD).toString();
              if (cD instanceof ED) return cD.toString();
              if (this.isMap(cD)) return JSON.stringify(cD);
              throw new Error("Unsupported previous source map format: " + cD.toString())
            } {
              let DD = cD(aD);
              if (DD) {
                let ED = this.loadFile(DD);
                if (!ED) throw new Error("Unable to load previous source map: " + DD.toString());
                return ED
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let DD = this.annotation;
              return aD && (DD = kD(mD(aD), DD)), this.loadFile(DD)
            }
          }
        }
        startWith(DD, ED) {
          return !!DD && DD.substr(0, ED.length) === ED
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Qc = TD, TD.default = TD, Qc
    }

    function Hm() {
      if (Bc) return qc;
      Bc = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: ED
      } = Fc, {
        fileURLToPath: aD,
        pathToFileURL: cD
      } = Fc, {
        isAbsolute: mD,
        resolve: kD
      } = Fc, {
        nanoid: TD
      } = tm(), vD = Fc, nD = ec(), sD = Km(), ID = Symbol("fromOffsetCache"), uD = Boolean(DD && ED), yD = Boolean(kD && mD);
      class SD {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === DD || "undefined" === typeof DD || "object" === typeof DD && !DD.toString) throw new Error(`PostCSS received ${DD} instead of CSS string`);
          if (this.css = DD.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ED.from && (!yD || /^\w+:\/\//.test(ED.from) || mD(ED.from) ? this.file = ED.from : this.file = kD(ED.from)), yD && uD) {
            let DD = new sD(this.css, ED);
            if (DD.text) {
              this.map = DD;
              let ED = DD.consumer().file;
              !this.file && ED && (this.file = this.mapResolve(ED))
            }
          }
          this.file || (this.id = "<input css " + TD(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(DD, ED, aD) {
          let mD, kD, TD, vD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ED && "object" === typeof ED) {
            let DD = ED,
              cD = aD;
            if ("number" === typeof DD.offset) {
              let cD = this.fromOffset(DD.offset);
              ED = cD.line, aD = cD.col
            } else ED = DD.line, aD = DD.column;
            if ("number" === typeof cD.offset) {
              let DD = this.fromOffset(cD.offset);
              kD = DD.line, TD = DD.col
            } else kD = cD.line, TD = cD.column
          } else if (!aD) {
            let DD = this.fromOffset(ED);
            ED = DD.line, aD = DD.col
          }
          let sD = this.origin(ED, aD, kD, TD);
          return mD = sD ? new nD(DD, void 0 === sD.endLine ? sD.line : {
            column: sD.column,
            line: sD.line
          }, void 0 === sD.endLine ? sD.column : {
            column: sD.endColumn,
            line: sD.endLine
          }, sD.source, sD.file, vD.plugin) : new nD(DD, void 0 === kD ? ED : {
            column: aD,
            line: ED
          }, void 0 === kD ? aD : {
            column: TD,
            line: kD
          }, this.css, this.file, vD.plugin), mD.input = {
            column: aD,
            endColumn: TD,
            endLine: kD,
            line: ED,
            source: this.css
          }, this.file && (cD && (mD.input.url = cD(this.file).toString()), mD.input.file = this.file), mD
        }
        fromOffset(DD) {
          let ED, aD;
          if (this[ID]) aD = this[ID];
          else {
            let DD = this.css.split("\n");
            aD = new Array(DD.length);
            let ED = 0;
            for (let cD = 0, mD = DD.length; cD < mD; cD++) aD[cD] = ED, ED += DD[cD].length + 1;
            this[ID] = aD
          }
          ED = aD[aD.length - 1];
          let cD = 0;
          if (DD >= ED) cD = aD.length - 1;
          else {
            let ED, mD = aD.length - 2;
            for (; cD < mD;)
              if (ED = cD + (mD - cD >> 1), DD < aD[ED]) mD = ED - 1;
              else {
                if (!(DD >= aD[ED + 1])) {
                  cD = ED;
                  break
                }
                cD = ED + 1
              }
          }
          return {
            col: DD - aD[cD] + 1,
            line: cD + 1
          }
        }
        mapResolve(DD) {
          return /^\w+:\/\//.test(DD) ? DD : kD(this.map.consumer().sourceRoot || this.map.root || ".", DD)
        }
        origin(DD, ED, kD, TD) {
          if (!this.map) return !1;
          let vD, nD, sD = this.map.consumer(),
            ID = sD.originalPositionFor({
              column: ED,
              line: DD
            });
          if (!ID.source) return !1;
          "number" === typeof kD && (vD = sD.originalPositionFor({
            column: TD,
            line: kD
          })), nD = mD(ID.source) ? cD(ID.source) : new URL(ID.source, this.map.consumer().sourceRoot || cD(this.map.mapFile));
          let uD = {
            column: ID.column,
            endColumn: vD && vD.column,
            endLine: vD && vD.line,
            line: ID.line,
            url: nD.toString()
          };
          if ("file:" === nD.protocol) {
            if (!aD) throw new Error("file: protocol is not available in this PostCSS build");
            uD.file = aD(nD)
          }
          let yD = sD.sourceContentFor(ID.source);
          return yD && (uD.source = yD), uD
        }
        toJSON() {
          let DD = {};
          for (let ED of ["hasBOM", "css", "file", "id"]) null != this[ED] && (DD[ED] = this[ED]);
          return this.map && (DD.map = {
            ...this.map
          }, DD.map.consumerCache && (DD.map.consumerCache = void 0)), DD
        }
        get from() {
          return this.file || this.id
        }
      }
      return qc = SD, SD.default = SD, vD && vD.registerInput && vD.registerInput(SD), qc
    }

    function Qm() {
      if (Rc) return Jc;
      Rc = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: ED
      } = Fc, {
        dirname: aD,
        relative: cD,
        resolve: mD,
        sep: kD
      } = Fc, {
        pathToFileURL: TD
      } = Fc, vD = Hm(), nD = Boolean(DD && ED), sD = Boolean(aD && mD && cD && kD);
      return Jc = class {
        constructor(DD, ED, aD, cD) {
          this.stringify = DD, this.mapOpts = aD.map || {}, this.root = ED, this.opts = aD, this.css = cD, this.originalCSS = cD, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let DD;
          DD = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ED = "\n";
          this.css.includes("\r\n") && (ED = "\r\n"), this.css += ED + "/*# sourceMappingURL=" + DD + " */"
        }
        applyPrevMaps() {
          for (let ED of this.previous()) {
            let cD, mD = this.toUrl(this.path(ED.file)),
              kD = ED.root || aD(ED.file);
            !1 === this.mapOpts.sourcesContent ? (cD = new DD(ED.text), cD.sourcesContent && (cD.sourcesContent = null)) : cD = ED.consumer(), this.map.applySourceMap(cD, mD, this.toUrl(this.path(kD)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let DD;
              for (let ED = this.root.nodes.length - 1; ED >= 0; ED--) DD = this.root.nodes[ED], "comment" === DD.type && 0 === DD.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ED)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), sD && nD && this.isMap()) return this.generateMap();
          {
            let DD = "";
            return this.stringify(this.root, (ED => {
              DD += ED
            })), [DD]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let DD = this.previous()[0].consumer();
            DD.file = this.outputFile(), this.map = ED.fromSourceMap(DD, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ED({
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
          this.css = "", this.map = new ED({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let DD, aD, cD = 1,
            mD = 1,
            kD = "<no source>",
            TD = {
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
          this.stringify(this.root, ((ED, vD, nD) => {
            if (this.css += ED, vD && "end" !== nD && (TD.generated.line = cD, TD.generated.column = mD - 1, vD.source && vD.source.start ? (TD.source = this.sourcePath(vD), TD.original.line = vD.source.start.line, TD.original.column = vD.source.start.column - 1, this.map.addMapping(TD)) : (TD.source = kD, TD.original.line = 1, TD.original.column = 0, this.map.addMapping(TD))), DD = ED.match(/\n/g), DD ? (cD += DD.length, aD = ED.lastIndexOf("\n"), mD = ED.length - aD) : mD += ED.length, vD && "start" !== nD) {
              let DD = vD.parent || {
                raws: {}
              };
              ("decl" === vD.type || "atrule" === vD.type && !vD.nodes) && vD === DD.last && !DD.raws.semicolon || (vD.source && vD.source.end ? (TD.source = this.sourcePath(vD), TD.original.line = vD.source.end.line, TD.original.column = vD.source.end.column - 1, TD.generated.line = cD, TD.generated.column = mD - 2, this.map.addMapping(TD)) : (TD.source = kD, TD.original.line = 1, TD.original.column = 0, TD.generated.line = cD, TD.generated.column = mD - 1, this.map.addMapping(TD)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((DD => DD.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let DD = this.mapOpts.annotation;
          return ("undefined" === typeof DD || !0 === DD) && (!this.previous().length || this.previous().some((DD => DD.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((DD => DD.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(DD) {
          if (this.mapOpts.absolute) return DD;
          if (60 === DD.charCodeAt(0)) return DD;
          if (/^\w+:\/\//.test(DD)) return DD;
          let ED = this.memoizedPaths.get(DD);
          if (ED) return ED;
          let kD = this.opts.to ? aD(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (kD = aD(mD(kD, this.mapOpts.annotation)));
          let TD = cD(kD, DD);
          return this.memoizedPaths.set(DD, TD), TD
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((DD => {
              if (DD.source && DD.source.input.map) {
                let ED = DD.source.input.map;
                this.previousMaps.includes(ED) || this.previousMaps.push(ED)
              }
            }));
            else {
              let DD = new vD(this.originalCSS, this.opts);
              DD.map && this.previousMaps.push(DD.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let DD = {};
          if (this.root) this.root.walk((ED => {
            if (ED.source) {
              let aD = ED.source.input.from;
              if (aD && !DD[aD]) {
                DD[aD] = !0;
                let cD = this.usesFileUrls ? this.toFileUrl(aD) : this.toUrl(this.path(aD));
                this.map.setSourceContent(cD, ED.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let DD = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(DD, this.css)
          }
        }
        sourcePath(DD) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(DD.source.input.from) : this.toUrl(this.path(DD.source.input.from))
        }
        toBase64(DD) {
          return Buffer ? Buffer.from(DD).toString("base64") : window.btoa(unescape(encodeURIComponent(DD)))
        }
        toFileUrl(DD) {
          let ED = this.memoizedFileURLs.get(DD);
          if (ED) return ED;
          if (TD) {
            let ED = TD(DD).toString();
            return this.memoizedFileURLs.set(DD, ED), ED
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(DD) {
          let ED = this.memoizedURLs.get(DD);
          if (ED) return ED;
          "\\" === kD && (DD = DD.replace(/\\/g, "/"));
          let aD = encodeURI(DD).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(DD, aD), aD
        }
      }
    }

    function rm() {
      if (oc) return Xc;
      oc = 1;
      let DD = Nm();
      class ED extends DD {
        constructor(DD) {
          super(DD), this.type = "comment"
        }
      }
      return Xc = ED, ED.default = ED, Xc
    }

    function qm() {
      if (xc) return Lc;
      xc = 1;
      let DD, ED, aD, cD, {
          isClean: mD,
          my: kD
        } = Mm(),
        TD = Gm(),
        vD = rm(),
        nD = Nm();

      function sD(DD) {
        return DD.map((DD => (DD.nodes && (DD.nodes = sD(DD.nodes)), delete DD.source, DD)))
      }

      function ID(DD) {
        if (DD[mD] = !1, DD.proxyOf.nodes)
          for (let ED of DD.proxyOf.nodes) ID(ED)
      }
      class uD extends nD {
        append() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          for (let cD of ED) {
            let DD = this.normalize(cD, this.last);
            for (let ED of DD) this.proxyOf.nodes.push(ED)
          }
          return this.markDirty(), this
        }
        cleanRaws(DD) {
          if (super.cleanRaws(DD), this.nodes)
            for (let ED of this.nodes) ED.cleanRaws(DD)
        }
        each(DD) {
          if (!this.proxyOf.nodes) return;
          let ED, aD, cD = this.getIterator();
          for (; this.indexes[cD] < this.proxyOf.nodes.length && (ED = this.indexes[cD], aD = DD(this.proxyOf.nodes[ED], ED), !1 !== aD);) this.indexes[cD] += 1;
          return delete this.indexes[cD], aD
        }
        every(DD) {
          return this.nodes.every(DD)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let DD = this.lastEach;
          return this.indexes[DD] = 0, DD
        }
        getProxyProcessor() {
          return {
            get: (DD, ED) => "proxyOf" === ED ? DD : DD[ED] ? "each" === ED || "string" === typeof ED && ED.startsWith("walk") ? function() {
              for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
              return DD[ED](...cD.map((DD => "function" === typeof DD ? (ED, aD) => DD(ED.toProxy(), aD) : DD)))
            } : "every" === ED || "some" === ED ? aD => DD[ED]((function(DD) {
              for (var ED = arguments.length, cD = new Array(ED > 1 ? ED - 1 : 0), mD = 1; mD < ED; mD++) cD[mD - 1] = arguments[mD];
              return aD(DD.toProxy(), ...cD)
            })) : "root" === ED ? () => DD.root().toProxy() : "nodes" === ED ? DD.nodes.map((DD => DD.toProxy())) : "first" === ED || "last" === ED ? DD[ED].toProxy() : DD[ED] : DD[ED],
            set: (DD, ED, aD) => (DD[ED] === aD || (DD[ED] = aD, "name" !== ED && "params" !== ED && "selector" !== ED || DD.markDirty()), !0)
          }
        }
        index(DD) {
          return "number" === typeof DD ? DD : (DD.proxyOf && (DD = DD.proxyOf), this.proxyOf.nodes.indexOf(DD))
        }
        insertAfter(DD, ED) {
          let aD, cD = this.index(DD),
            mD = this.normalize(ED, this.proxyOf.nodes[cD]).reverse();
          cD = this.index(DD);
          for (let kD of mD) this.proxyOf.nodes.splice(cD + 1, 0, kD);
          for (let kD in this.indexes) aD = this.indexes[kD], cD < aD && (this.indexes[kD] = aD + mD.length);
          return this.markDirty(), this
        }
        insertBefore(DD, ED) {
          let aD, cD = this.index(DD),
            mD = 0 === cD && "prepend",
            kD = this.normalize(ED, this.proxyOf.nodes[cD], mD).reverse();
          cD = this.index(DD);
          for (let TD of kD) this.proxyOf.nodes.splice(cD, 0, TD);
          for (let TD in this.indexes) aD = this.indexes[TD], cD <= aD && (this.indexes[TD] = aD + kD.length);
          return this.markDirty(), this
        }
        normalize(cD, nD) {
          if ("string" === typeof cD) cD = sD(DD(cD).nodes);
          else if ("undefined" === typeof cD) cD = [];
          else if (Array.isArray(cD)) {
            cD = cD.slice(0);
            for (let DD of cD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if ("root" === cD.type && "document" !== this.type) {
            cD = cD.nodes.slice(0);
            for (let DD of cD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if (cD.type) cD = [cD];
          else if (cD.prop) {
            if ("undefined" === typeof cD.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof cD.value && (cD.value = String(cD.value)), cD = [new TD(cD)]
          } else if (cD.selector) cD = [new ED(cD)];
          else if (cD.name) cD = [new aD(cD)];
          else {
            if (!cD.text) throw new Error("Unknown node type in node creation");
            cD = [new vD(cD)]
          }
          return cD.map((DD => (DD[kD] || uD.rebuild(DD), (DD = DD.proxyOf).parent && DD.parent.removeChild(DD), DD[mD] && ID(DD), "undefined" === typeof DD.raws.before && nD && "undefined" !== typeof nD.raws.before && (DD.raws.before = nD.raws.before.replace(/\S/g, "")), DD.parent = this.proxyOf, DD)))
        }
        prepend() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          ED = ED.reverse();
          for (let cD of ED) {
            let DD = this.normalize(cD, this.first, "prepend").reverse();
            for (let ED of DD) this.proxyOf.nodes.unshift(ED);
            for (let ED in this.indexes) this.indexes[ED] = this.indexes[ED] + DD.length
          }
          return this.markDirty(), this
        }
        push(DD) {
          return DD.parent = this, this.proxyOf.nodes.push(DD), this
        }
        removeAll() {
          for (let DD of this.proxyOf.nodes) DD.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(DD) {
          let ED;
          DD = this.index(DD), this.proxyOf.nodes[DD].parent = void 0, this.proxyOf.nodes.splice(DD, 1);
          for (let aD in this.indexes) ED = this.indexes[aD], ED >= DD && (this.indexes[aD] = ED - 1);
          return this.markDirty(), this
        }
        replaceValues(DD, ED, aD) {
          return aD || (aD = ED, ED = {}), this.walkDecls((cD => {
            ED.props && !ED.props.includes(cD.prop) || ED.fast && !cD.value.includes(ED.fast) || (cD.value = cD.value.replace(DD, aD))
          })), this.markDirty(), this
        }
        some(DD) {
          return this.nodes.some(DD)
        }
        walk(DD) {
          return this.each(((ED, aD) => {
            let cD;
            try {
              cD = DD(ED, aD)
            } catch (mD) {
              throw ED.addToError(mD)
            }
            return !1 !== cD && ED.walk && (cD = ED.walk(DD)), cD
          }))
        }
        walkAtRules(DD, ED) {
          return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
            if ("atrule" === aD.type && DD.test(aD.name)) return ED(aD, cD)
          })) : this.walk(((aD, cD) => {
            if ("atrule" === aD.type && aD.name === DD) return ED(aD, cD)
          })) : (ED = DD, this.walk(((DD, aD) => {
            if ("atrule" === DD.type) return ED(DD, aD)
          })))
        }
        walkComments(DD) {
          return this.walk(((ED, aD) => {
            if ("comment" === ED.type) return DD(ED, aD)
          }))
        }
        walkDecls(DD, ED) {
          return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
            if ("decl" === aD.type && DD.test(aD.prop)) return ED(aD, cD)
          })) : this.walk(((aD, cD) => {
            if ("decl" === aD.type && aD.prop === DD) return ED(aD, cD)
          })) : (ED = DD, this.walk(((DD, aD) => {
            if ("decl" === DD.type) return ED(DD, aD)
          })))
        }
        walkRules(DD, ED) {
          return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
            if ("rule" === aD.type && DD.test(aD.selector)) return ED(aD, cD)
          })) : this.walk(((aD, cD) => {
            if ("rule" === aD.type && aD.selector === DD) return ED(aD, cD)
          })) : (ED = DD, this.walk(((DD, aD) => {
            if ("rule" === DD.type) return ED(DD, aD)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return uD.registerParse = ED => {
        DD = ED
      }, uD.registerRule = DD => {
        ED = DD
      }, uD.registerAtRule = DD => {
        aD = DD
      }, uD.registerRoot = DD => {
        cD = DD
      }, Lc = uD, uD.default = uD, uD.rebuild = DD => {
        "atrule" === DD.type ? Object.setPrototypeOf(DD, aD.prototype) : "rule" === DD.type ? Object.setPrototypeOf(DD, ED.prototype) : "decl" === DD.type ? Object.setPrototypeOf(DD, TD.prototype) : "comment" === DD.type ? Object.setPrototypeOf(DD, vD.prototype) : "root" === DD.type && Object.setPrototypeOf(DD, cD.prototype), DD[kD] = !0, DD.nodes && DD.nodes.forEach((DD => {
          uD.rebuild(DD)
        }))
      }, Lc
    }

    function Bm() {
      if (zc) return ic;
      zc = 1;
      let DD, ED, aD = qm();
      class cD extends aD {
        constructor(DD) {
          super({
            type: "document",
            ...DD
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new ED, this, aD).stringify()
        }
      }
      return cD.registerLazyResult = ED => {
        DD = ED
      }, cD.registerProcessor = DD => {
        ED = DD
      }, ic = cD, cD.default = cD, ic
    }

    function Jm() {
      if (lc) return fc;
      lc = 1;
      let DD = {};
      return fc = function(ED) {
        DD[ED] || (DD[ED] = !0, "undefined" !== typeof console && console.warn && console.warn(ED))
      }
    }

    function Rm() {
      if (Yc) return hc;
      Yc = 1;
      class DD {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = DD, ED.node && ED.node.source) {
            let DD = ED.node.rangeBy(ED);
            this.line = DD.start.line, this.column = DD.start.column, this.endLine = DD.end.line, this.endColumn = DD.end.column
          }
          for (let aD in ED) this[aD] = ED[aD]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return hc = DD, DD.default = DD, hc
    }

    function Xm() {
      if (pc) return Uc;
      pc = 1;
      let DD = Rm();
      class ED {
        constructor(DD, ED, aD) {
          this.processor = DD, this.messages = [], this.root = ED, this.opts = aD, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ED) {
          let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          aD.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (aD.plugin = this.lastPlugin.postcssPlugin);
          let cD = new DD(ED, aD);
          return this.messages.push(cD), cD
        }
        warnings() {
          return this.messages.filter((DD => "warning" === DD.type))
        }
        get content() {
          return this.css
        }
      }
      return Uc = ED, ED.default = ED, Uc
    }

    function om() {
      if (dc) return Oc;
      dc = 1;
      let DD = qm();
      class ED extends DD {
        constructor(DD) {
          super(DD), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Oc = ED, ED.default = ED, DD.registerAtRule(ED), Oc
    }

    function Lm() {
      if (Em) return Dm;
      Em = 1;
      let DD, ED, aD = qm();
      class cD extends aD {
        constructor(DD) {
          super(DD), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(DD, ED, aD) {
          let cD = super.normalize(DD);
          if (ED)
            if ("prepend" === aD) this.nodes.length > 1 ? ED.raws.before = this.nodes[1].raws.before : delete ED.raws.before;
            else if (this.first !== ED)
            for (let mD of cD) mD.raws.before = ED.raws.before;
          return cD
        }
        removeChild(DD, ED) {
          let aD = this.index(DD);
          return !ED && 0 === aD && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[aD].raws.before), super.removeChild(DD)
        }
        toResult() {
          let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new ED, this, aD).stringify()
        }
      }
      return cD.registerLazyResult = ED => {
        DD = ED
      }, cD.registerProcessor = DD => {
        ED = DD
      }, Dm = cD, cD.default = cD, aD.registerRoot(cD), Dm
    }

    function xm() {
      if (cm) return am;
      cm = 1;
      let DD = {
        comma: ED => DD.split(ED, [","], !0),
        space: ED => DD.split(ED, [" ", "\n", "\t"]),
        split(DD, ED, aD) {
          let cD = [],
            mD = "",
            kD = !1,
            TD = 0,
            vD = !1,
            nD = "",
            sD = !1;
          for (let ID of DD) sD ? sD = !1 : "\\" === ID ? sD = !0 : vD ? ID === nD && (vD = !1) : '"' === ID || "'" === ID ? (vD = !0, nD = ID) : "(" === ID ? TD += 1 : ")" === ID ? TD > 0 && (TD -= 1) : 0 === TD && ED.includes(ID) && (kD = !0), kD ? ("" !== mD && cD.push(mD.trim()), mD = "", kD = !1) : mD += ID;
          return (aD || "" !== mD) && cD.push(mD.trim()), cD
        }
      };
      return am = DD, DD.default = DD, am
    }

    function im() {
      if (km) return mm;
      km = 1;
      let DD = qm(),
        ED = xm();
      class aD extends DD {
        constructor(DD) {
          super(DD), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ED.comma(this.selector)
        }
        set selectors(DD) {
          let ED = this.selector ? this.selector.match(/,\s*/) : null,
            aD = ED ? ED[0] : "," + this.raw("between", "beforeOpen");
          this.selector = DD.join(aD)
        }
      }
      return mm = aD, aD.default = aD, DD.registerRule(aD), mm
    }

    function zm() {
      if (nm) return Tm;
      nm = 1;
      let DD = Gm(),
        ED = function() {
          if (Zc) return gc;
          Zc = 1;
          const DD = "'".charCodeAt(0),
            ED = '"'.charCodeAt(0),
            aD = "\\".charCodeAt(0),
            cD = "/".charCodeAt(0),
            mD = "\n".charCodeAt(0),
            kD = " ".charCodeAt(0),
            TD = "\f".charCodeAt(0),
            vD = "\t".charCodeAt(0),
            nD = "\r".charCodeAt(0),
            sD = "[".charCodeAt(0),
            ID = "]".charCodeAt(0),
            uD = "(".charCodeAt(0),
            yD = ")".charCodeAt(0),
            SD = "{".charCodeAt(0),
            CD = "}".charCodeAt(0),
            FD = ";".charCodeAt(0),
            jD = "*".charCodeAt(0),
            VD = ":".charCodeAt(0),
            eD = "@".charCodeAt(0),
            bD = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            WD = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            wD = /.[\r\n"'(/\\]/,
            MD = /[\da-f]/i;
          return gc = function(AD) {
            let PD, ND, GD, tD, KD, HD, QD, rD, qD, BD, JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              RD = AD.css.valueOf(),
              XD = JD.ignoreErrors,
              oD = RD.length,
              LD = 0,
              xD = [],
              iD = [];

            function zD(DD) {
              throw AD.error("Unclosed " + DD, LD)
            }
            return {
              back: function(DD) {
                iD.push(DD)
              },
              endOfFile: function() {
                return 0 === iD.length && LD >= oD
              },
              nextToken: function(AD) {
                if (iD.length) return iD.pop();
                if (LD >= oD) return;
                let JD = !!AD && AD.ignoreUnclosed;
                switch (PD = RD.charCodeAt(LD), PD) {
                  case mD:
                  case kD:
                  case vD:
                  case nD:
                  case TD:
                    ND = LD;
                    do {
                      ND += 1, PD = RD.charCodeAt(ND)
                    } while (PD === kD || PD === mD || PD === vD || PD === nD || PD === TD);
                    BD = ["space", RD.slice(LD, ND)], LD = ND - 1;
                    break;
                  case sD:
                  case ID:
                  case SD:
                  case CD:
                  case VD:
                  case FD:
                  case yD: {
                    let DD = String.fromCharCode(PD);
                    BD = [DD, DD, LD];
                    break
                  }
                  case uD:
                    if (rD = xD.length ? xD.pop()[1] : "", qD = RD.charCodeAt(LD + 1), "url" === rD && qD !== DD && qD !== ED && qD !== kD && qD !== mD && qD !== vD && qD !== TD && qD !== nD) {
                      ND = LD;
                      do {
                        if (HD = !1, ND = RD.indexOf(")", ND + 1), -1 === ND) {
                          if (XD || JD) {
                            ND = LD;
                            break
                          }
                          zD("bracket")
                        }
                        for (QD = ND; RD.charCodeAt(QD - 1) === aD;) QD -= 1, HD = !HD
                      } while (HD);
                      BD = ["brackets", RD.slice(LD, ND + 1), LD, ND], LD = ND
                    } else ND = RD.indexOf(")", LD + 1), tD = RD.slice(LD, ND + 1), -1 === ND || wD.test(tD) ? BD = ["(", "(", LD] : (BD = ["brackets", tD, LD, ND], LD = ND);
                    break;
                  case DD:
                  case ED:
                    GD = PD === DD ? "'" : '"', ND = LD;
                    do {
                      if (HD = !1, ND = RD.indexOf(GD, ND + 1), -1 === ND) {
                        if (XD || JD) {
                          ND = LD + 1;
                          break
                        }
                        zD("string")
                      }
                      for (QD = ND; RD.charCodeAt(QD - 1) === aD;) QD -= 1, HD = !HD
                    } while (HD);
                    BD = ["string", RD.slice(LD, ND + 1), LD, ND], LD = ND;
                    break;
                  case eD:
                    bD.lastIndex = LD + 1, bD.test(RD), ND = 0 === bD.lastIndex ? RD.length - 1 : bD.lastIndex - 2, BD = ["at-word", RD.slice(LD, ND + 1), LD, ND], LD = ND;
                    break;
                  case aD:
                    for (ND = LD, KD = !0; RD.charCodeAt(ND + 1) === aD;) ND += 1, KD = !KD;
                    if (PD = RD.charCodeAt(ND + 1), KD && PD !== cD && PD !== kD && PD !== mD && PD !== vD && PD !== nD && PD !== TD && (ND += 1, MD.test(RD.charAt(ND)))) {
                      for (; MD.test(RD.charAt(ND + 1));) ND += 1;
                      RD.charCodeAt(ND + 1) === kD && (ND += 1)
                    }
                    BD = ["word", RD.slice(LD, ND + 1), LD, ND], LD = ND;
                    break;
                  default:
                    PD === cD && RD.charCodeAt(LD + 1) === jD ? (ND = RD.indexOf("*/", LD + 2) + 1, 0 === ND && (XD || JD ? ND = RD.length : zD("comment")), BD = ["comment", RD.slice(LD, ND + 1), LD, ND], LD = ND) : (WD.lastIndex = LD + 1, WD.test(RD), ND = 0 === WD.lastIndex ? RD.length - 1 : WD.lastIndex - 2, BD = ["word", RD.slice(LD, ND + 1), LD, ND], xD.push(BD), LD = ND)
                }
                return LD++, BD
              },
              position: function() {
                return LD
              }
            }
          }, gc
        }(),
        aD = rm(),
        cD = om(),
        mD = Lm(),
        kD = im();
      const TD = {
        empty: !0,
        space: !0
      };
      return Tm = class {
        constructor(DD) {
          this.input = DD, this.root = new mD, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: DD,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(DD) {
          let ED, aD, mD, kD = new cD;
          kD.name = DD[1].slice(1), "" === kD.name && this.unnamedAtrule(kD, DD), this.init(kD, DD[2]);
          let TD = !1,
            vD = !1,
            nD = [],
            sD = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ED = (DD = this.tokenizer.nextToken())[0], "(" === ED || "[" === ED ? sD.push("(" === ED ? ")" : "]") : "{" === ED && sD.length > 0 ? sD.push("}") : ED === sD[sD.length - 1] && sD.pop(), 0 === sD.length) {
              if (";" === ED) {
                kD.source.end = this.xW(DD[2]), kD.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ED) {
                vD = !0;
                break
              }
              if ("}" === ED) {
                if (nD.length > 0) {
                  for (mD = nD.length - 1, aD = nD[mD]; aD && "space" === aD[0];) aD = nD[--mD];
                  aD && (kD.source.end = this.xW(aD[3] || aD[2]), kD.source.end.offset++)
                }
                this.end(DD);
                break
              }
              nD.push(DD)
            } else nD.push(DD);
            if (this.tokenizer.endOfFile()) {
              TD = !0;
              break
            }
          }
          kD.raws.between = this.spacesAndCommentsFromEnd(nD), nD.length ? (kD.raws.afterName = this.spacesAndCommentsFromStart(nD), this.raw(kD, "params", nD), TD && (DD = nD[nD.length - 1], kD.source.end = this.xW(DD[3] || DD[2]), kD.source.end.offset++, this.spaces = kD.raws.between, kD.raws.between = "")) : (kD.raws.afterName = "", kD.params = ""), vD && (kD.nodes = [], this.current = kD)
        }
        checkMissedSemicolon(DD) {
          let ED = this.colon(DD);
          if (!1 === ED) return;
          let aD, cD = 0;
          for (let mD = ED - 1; mD >= 0 && (aD = DD[mD], "space" === aD[0] || (cD += 1, 2 !== cD)); mD--);
          throw this.input.error("Missed semicolon", "word" === aD[0] ? aD[3] + 1 : aD[2])
        }
        colon(DD) {
          let ED, aD, cD, mD = 0;
          for (let [kD, TD] of DD.entries()) {
            if (ED = TD, aD = ED[0], "(" === aD && (mD += 1), ")" === aD && (mD -= 1), 0 === mD && ":" === aD) {
              if (cD) {
                if ("word" === cD[0] && "progid" === cD[1]) continue;
                return kD
              }
              this.doubleColon(ED)
            }
            cD = ED
          }
          return !1
        }
        comment(DD) {
          let ED = new aD;
          this.init(ED, DD[2]), ED.source.end = this.xW(DD[3] || DD[2]), ED.source.end.offset++;
          let cD = DD[1].slice(2, -2);
          if (/^\s*$/.test(cD)) ED.text = "", ED.raws.left = cD, ED.raws.right = "";
          else {
            let DD = cD.match(/^(\s*)([^]*\S)(\s*)$/);
            ED.text = DD[2], ED.raws.left = DD[1], ED.raws.right = DD[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ED(this.input)
        }
        decl(ED, aD) {
          let cD = new DD;
          this.init(cD, ED[0][2]);
          let mD, kD = ED[ED.length - 1];
          for (";" === kD[0] && (this.semicolon = !0, ED.pop()), cD.source.end = this.xW(kD[3] || kD[2] || function(DD) {
              for (let ED = DD.length - 1; ED >= 0; ED--) {
                let aD = DD[ED],
                  cD = aD[3] || aD[2];
                if (cD) return cD
              }
            }(ED)), cD.source.end.offset++;
            "word" !== ED[0][0];) 1 === ED.length && this.unknownWord(ED), cD.raws.before += ED.shift()[1];
          for (cD.source.start = this.xW(ED[0][2]), cD.prop = ""; ED.length;) {
            let DD = ED[0][0];
            if (":" === DD || "space" === DD || "comment" === DD) break;
            cD.prop += ED.shift()[1]
          }
          for (cD.raws.between = ""; ED.length;) {
            if (mD = ED.shift(), ":" === mD[0]) {
              cD.raws.between += mD[1];
              break
            }
            "word" === mD[0] && /\w/.test(mD[1]) && this.unknownWord([mD]), cD.raws.between += mD[1]
          }
          "_" !== cD.prop[0] && "*" !== cD.prop[0] || (cD.raws.before += cD.prop[0], cD.prop = cD.prop.slice(1));
          let TD, vD = [];
          for (; ED.length && (TD = ED[0][0], "space" === TD || "comment" === TD);) vD.push(ED.shift());
          this.precheckMissedSemicolon(ED);
          for (let DD = ED.length - 1; DD >= 0; DD--) {
            if (mD = ED[DD], "!important" === mD[1].toLowerCase()) {
              cD.important = !0;
              let aD = this.stringFrom(ED, DD);
              aD = this.spacesFromEnd(ED) + aD, " !important" !== aD && (cD.raws.important = aD);
              break
            }
            if ("important" === mD[1].toLowerCase()) {
              let aD = ED.slice(0),
                mD = "";
              for (let ED = DD; ED > 0; ED--) {
                let DD = aD[ED][0];
                if (0 === mD.trim().indexOf("!") && "space" !== DD) break;
                mD = aD.pop()[1] + mD
              }
              0 === mD.trim().indexOf("!") && (cD.important = !0, cD.raws.important = mD, ED = aD)
            }
            if ("space" !== mD[0] && "comment" !== mD[0]) break
          }
          ED.some((DD => "space" !== DD[0] && "comment" !== DD[0])) && (cD.raws.between += vD.map((DD => DD[1])).join(""), vD = []), this.raw(cD, "value", vD.concat(ED), aD), cD.value.includes(":") && !aD && this.checkMissedSemicolon(ED)
        }
        doubleColon(DD) {
          throw this.input.error("Double colon", {
            offset: DD[2]
          }, {
            offset: DD[2] + DD[1].length
          })
        }
        emptyRule(DD) {
          let ED = new kD;
          this.init(ED, DD[2]), ED.selector = "", ED.raws.between = "", this.current = ED
        }
        end(DD) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.xW(DD[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(DD)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.xW(this.tokenizer.position())
        }
        freeSemicolon(DD) {
          if (this.spaces += DD[1], this.current.nodes) {
            let DD = this.current.nodes[this.current.nodes.length - 1];
            DD && "rule" === DD.type && !DD.raws.ownSemicolon && (DD.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        xW(DD) {
          let ED = this.input.fromOffset(DD);
          return {
            column: ED.col,
            line: ED.line,
            offset: DD
          }
        }
        init(DD, ED) {
          this.current.push(DD), DD.source = {
            input: this.input,
            start: this.xW(ED)
          }, DD.raws.before = this.spaces, this.spaces = "", "comment" !== DD.type && (this.semicolon = !1)
        }
        other(DD) {
          let ED = !1,
            aD = null,
            cD = !1,
            mD = null,
            kD = [],
            TD = DD[1].startsWith("--"),
            vD = [],
            nD = DD;
          for (; nD;) {
            if (aD = nD[0], vD.push(nD), "(" === aD || "[" === aD) mD || (mD = nD), kD.push("(" === aD ? ")" : "]");
            else if (TD && cD && "{" === aD) mD || (mD = nD), kD.push("}");
            else if (0 === kD.length) {
              if (";" === aD) {
                if (cD) return void this.decl(vD, TD);
                break
              }
              if ("{" === aD) return void this.rule(vD);
              if ("}" === aD) {
                this.tokenizer.back(vD.pop()), ED = !0;
                break
              }
              ":" === aD && (cD = !0)
            } else aD === kD[kD.length - 1] && (kD.pop(), 0 === kD.length && (mD = null));
            nD = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ED = !0), kD.length > 0 && this.unclosedBracket(mD), ED && cD) {
            if (!TD)
              for (; vD.length && (nD = vD[vD.length - 1][0], "space" === nD || "comment" === nD);) this.tokenizer.back(vD.pop());
            this.decl(vD, TD)
          } else this.unknownWord(vD)
        }
        parse() {
          let DD;
          for (; !this.tokenizer.endOfFile();) switch (DD = this.tokenizer.nextToken(), DD[0]) {
            case "space":
              this.spaces += DD[1];
              break;
            case ";":
              this.freeSemicolon(DD);
              break;
            case "}":
              this.end(DD);
              break;
            case "comment":
              this.comment(DD);
              break;
            case "at-word":
              this.atrule(DD);
              break;
            case "{":
              this.emptyRule(DD);
              break;
            default:
              this.other(DD)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(DD, ED, aD, cD) {
          let mD, kD, vD, nD, sD = aD.length,
            ID = "",
            uD = !0;
          for (let yD = 0; yD < sD; yD += 1) mD = aD[yD], kD = mD[0], "space" !== kD || yD !== sD - 1 || cD ? "comment" === kD ? (nD = aD[yD - 1] ? aD[yD - 1][0] : "empty", vD = aD[yD + 1] ? aD[yD + 1][0] : "empty", TD[nD] || TD[vD] || "," === ID.slice(-1) ? uD = !1 : ID += mD[1]) : ID += mD[1] : uD = !1;
          if (!uD) {
            let cD = aD.reduce(((DD, ED) => DD + ED[1]), "");
            DD.raws[ED] = {
              raw: cD,
              value: ID
            }
          }
          DD[ED] = ID
        }
        rule(DD) {
          DD.pop();
          let ED = new kD;
          this.init(ED, DD[0][2]), ED.raws.between = this.spacesAndCommentsFromEnd(DD), this.raw(ED, "selector", DD), this.current = ED
        }
        spacesAndCommentsFromEnd(DD) {
          let ED, aD = "";
          for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED || "comment" === ED);) aD = DD.pop()[1] + aD;
          return aD
        }
        spacesAndCommentsFromStart(DD) {
          let ED, aD = "";
          for (; DD.length && (ED = DD[0][0], "space" === ED || "comment" === ED);) aD += DD.shift()[1];
          return aD
        }
        spacesFromEnd(DD) {
          let ED, aD = "";
          for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED);) aD = DD.pop()[1] + aD;
          return aD
        }
        stringFrom(DD, ED) {
          let aD = "";
          for (let cD = ED; cD < DD.length; cD++) aD += DD[cD][1];
          return DD.splice(ED, DD.length - ED), aD
        }
        unclosedBlock() {
          let DD = this.current.source.start;
          throw this.input.error("Unclosed block", DD.line, DD.column)
        }
        unclosedBracket(DD) {
          throw this.input.error("Unclosed bracket", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unexpectedClose(DD) {
          throw this.input.error("Unexpected }", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unknownWord(DD) {
          throw this.input.error("Unknown word", {
            offset: DD[0][2]
          }, {
            offset: DD[0][2] + DD[0][1].length
          })
        }
        unnamedAtrule(DD, ED) {
          throw this.input.error("At-rule without name", {
            offset: ED[2]
          }, {
            offset: ED[2] + ED[1].length
          })
        }
      }
    }

    function fm() {
      if (Im) return sm;
      Im = 1;
      let DD = qm(),
        ED = zm(),
        aD = Hm();

      function cD(DD, cD) {
        let mD = new aD(DD, cD),
          kD = new ED(mD);
        try {
          kD.parse()
        } catch (TD) {
          throw TD
        }
        return kD.root
      }
      return sm = cD, cD.default = cD, DD.registerParse(cD), sm
    }

    function lm() {
      if (ym) return um;
      ym = 1;
      let {
        isClean: DD,
        my: ED
      } = Mm(), aD = Qm(), cD = Pm(), mD = qm(), kD = Bm(), TD = (Jm(), Xm()), vD = fm(), nD = Lm();
      const sD = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        ID = {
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
        uD = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function yD(DD) {
        return "object" === typeof DD && "function" === typeof DD.then
      }

      function SD(DD) {
        let ED = !1,
          aD = sD[DD.type];
        return "decl" === DD.type ? ED = DD.prop.toLowerCase() : "atrule" === DD.type && (ED = DD.name.toLowerCase()), ED && DD.append ? [aD, aD + "-" + ED, 0, aD + "Exit", aD + "Exit-" + ED] : ED ? [aD, aD + "-" + ED, aD + "Exit", aD + "Exit-" + ED] : DD.append ? [aD, 0, aD + "Exit"] : [aD, aD + "Exit"]
      }

      function CD(DD) {
        let ED;
        return ED = "document" === DD.type ? ["Document", 0, "DocumentExit"] : "root" === DD.type ? ["Root", 0, "RootExit"] : SD(DD), {
          eventIndex: 0,
          events: ED,
          iterator: 0,
          node: DD,
          visitorIndex: 0,
          visitors: []
        }
      }

      function FD(ED) {
        return ED[DD] = !1, ED.nodes && ED.nodes.forEach((DD => FD(DD))), ED
      }
      let jD = {};
      class VD {
        constructor(DD, aD, cD) {
          let kD;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof aD || null === aD || "root" !== aD.type && "document" !== aD.type)
            if (aD instanceof VD || aD instanceof TD) kD = FD(aD.root), aD.map && ("undefined" === typeof cD.map && (cD.map = {}), cD.map.inline || (cD.map.inline = !1), cD.map.prev = aD.map);
            else {
              let DD = vD;
              cD.syntax && (DD = cD.syntax.parse), cD.parser && (DD = cD.parser), DD.parse && (DD = DD.parse);
              try {
                kD = DD(aD, cD)
              } catch (nD) {
                this.processed = !0, this.error = nD
              }
              kD && !kD[ED] && mD.rebuild(kD)
            }
          else kD = FD(aD);
          this.result = new TD(DD, kD, cD), this.helpers = {
            ...jD,
            postcss: jD,
            result: this.result
          }, this.plugins = this.processor.plugins.map((DD => "object" === typeof DD && DD.prepare ? {
            ...DD,
            ...DD.prepare(this.result)
          } : DD))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (DD) {
          return this.async().catch(DD)
        } finally(DD) {
          return this.async().then(DD, DD)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(DD, ED) {
          let aD = this.result.lastPlugin;
          try {
            ED && ED.addToError(DD), this.error = DD, "CssSyntaxError" !== DD.name || DD.plugin ? aD.postcssVersion : (DD.plugin = aD.postcssPlugin, DD.setMessage())
          } catch (cD) {
            console && console.error && console.error(cD)
          }
          return DD
        }
        prepareVisitors() {
          this.listeners = {};
          let DD = (DD, ED, aD) => {
            this.listeners[ED] || (this.listeners[ED] = []), this.listeners[ED].push([DD, aD])
          };
          for (let ED of this.plugins)
            if ("object" === typeof ED)
              for (let aD in ED) {
                if (!ID[aD] && /^[A-Z]/.test(aD)) throw new Error(`Unknown event ${aD} in ${ED.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!uD[aD])
                  if ("object" === typeof ED[aD])
                    for (let cD in ED[aD]) DD(ED, "*" === cD ? aD : aD + "-" + cD.toLowerCase(), ED[aD][cD]);
                  else "function" === typeof ED[aD] && DD(ED, aD, ED[aD])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let DD = 0; DD < this.plugins.length; DD++) {
            let aD = this.plugins[DD],
              cD = this.runOnRoot(aD);
            if (yD(cD)) try {
              await cD
            } catch (ED) {
              throw this.handleError(ED)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ED = this.result.root;
            for (; !ED[DD];) {
              ED[DD] = !0;
              let cD = [CD(ED)];
              for (; cD.length > 0;) {
                let DD = this.visitTick(cD);
                if (yD(DD)) try {
                  await DD
                } catch (aD) {
                  let DD = cD[cD.length - 1].node;
                  throw this.handleError(aD, DD)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [DD, cD] of this.listeners.OnceExit) {
                this.result.lastPlugin = DD;
                try {
                  if ("document" === ED.type) {
                    let DD = ED.nodes.map((DD => cD(DD, this.helpers)));
                    await Promise.all(DD)
                  } else await cD(ED, this.helpers)
                } catch (aD) {
                  throw this.handleError(aD)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(DD) {
          this.result.lastPlugin = DD;
          try {
            if ("object" === typeof DD && DD.Once) {
              if ("document" === this.result.root.type) {
                let ED = this.result.root.nodes.map((ED => DD.Once(ED, this.helpers)));
                return yD(ED[0]) ? Promise.all(ED) : ED
              }
              return DD.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof DD) return DD(this.result.root, this.result)
          } catch (ED) {
            throw this.handleError(ED)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let DD = this.result.opts,
            ED = cD;
          DD.syntax && (ED = DD.syntax.stringify), DD.stringifier && (ED = DD.stringifier), ED.stringify && (ED = ED.stringify);
          let mD = new aD(ED, this.result.root, this.result.opts).generate();
          return this.result.css = mD[0], this.result.map = mD[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let DD of this.plugins) {
            if (yD(this.runOnRoot(DD))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ED = this.result.root;
            for (; !ED[DD];) ED[DD] = !0, this.walkSync(ED);
            if (this.listeners.OnceExit)
              if ("document" === ED.type)
                for (let DD of ED.nodes) this.visitSync(this.listeners.OnceExit, DD);
              else this.visitSync(this.listeners.OnceExit, ED)
          }
          return this.result
        }
        then(DD, ED) {
          return this.async().then(DD, ED)
        }
        toString() {
          return this.css
        }
        visitSync(DD, ED) {
          for (let [cD, mD] of DD) {
            let DD;
            this.result.lastPlugin = cD;
            try {
              DD = mD(ED, this.helpers)
            } catch (aD) {
              throw this.handleError(aD, ED.proxyOf)
            }
            if ("root" !== ED.type && "document" !== ED.type && !ED.parent) return !0;
            if (yD(DD)) throw this.getAsyncError()
          }
        }
        visitTick(ED) {
          let aD = ED[ED.length - 1],
            {
              node: cD,
              visitors: mD
            } = aD;
          if ("root" !== cD.type && "document" !== cD.type && !cD.parent) return void ED.pop();
          if (mD.length > 0 && aD.visitorIndex < mD.length) {
            let [DD, ED] = mD[aD.visitorIndex];
            aD.visitorIndex += 1, aD.visitorIndex === mD.length && (aD.visitors = [], aD.visitorIndex = 0), this.result.lastPlugin = DD;
            try {
              return ED(cD.toProxy(), this.helpers)
            } catch (TD) {
              throw this.handleError(TD, cD)
            }
          }
          if (0 !== aD.iterator) {
            let mD, kD = aD.iterator;
            for (; mD = cD.nodes[cD.indexes[kD]];)
              if (cD.indexes[kD] += 1, !mD[DD]) return mD[DD] = !0, void ED.push(CD(mD));
            aD.iterator = 0, delete cD.indexes[kD]
          }
          let kD = aD.events;
          for (; aD.eventIndex < kD.length;) {
            let ED = kD[aD.eventIndex];
            if (aD.eventIndex += 1, 0 === ED) return void(cD.nodes && cD.nodes.length && (cD[DD] = !0, aD.iterator = cD.getIterator()));
            if (this.listeners[ED]) return void(aD.visitors = this.listeners[ED])
          }
          ED.pop()
        }
        walkSync(ED) {
          ED[DD] = !0;
          let aD = SD(ED);
          for (let cD of aD)
            if (0 === cD) ED.nodes && ED.each((ED => {
              ED[DD] || this.walkSync(ED)
            }));
            else {
              let DD = this.listeners[cD];
              if (DD && this.visitSync(DD, ED.toProxy())) return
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
      return VD.registerPostcss = DD => {
        jD = DD
      }, um = VD, VD.default = VD, nD.registerLazyResult(VD), kD.registerLazyResult(VD), um
    }

    function hm() {
      if (jm) return Fm;
      jm = 1;
      let DD = function() {
          if (Cm) return Sm;
          Cm = 1;
          let DD = Qm(),
            ED = Pm(),
            aD = (Jm(), fm());
          const cD = Xm();
          class mD {
            constructor(aD, mD, kD) {
              let TD;
              mD = mD.toString(), this.stringified = !1, this._processor = aD, this._css = mD, this._opts = kD, this._map = void 0;
              let vD = ED;
              this.result = new cD(this._processor, TD, this._opts), this.result.css = mD;
              let nD = this;
              Object.defineProperty(this.result, "root", {
                get: () => nD.root
              });
              let sD = new DD(vD, TD, this._opts, mD);
              if (sD.isMap()) {
                let [DD, ED] = sD.generate();
                DD && (this.result.css = DD), ED && (this.result.map = ED)
              } else sD.clearAnnotation(), this.result.css = sD.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (DD) {
              return this.async().catch(DD)
            } finally(DD) {
              return this.async().then(DD, DD)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(DD, ED) {
              return this.async().then(DD, ED)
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
              let DD, ED = aD;
              try {
                DD = ED(this._css, this._opts)
              } catch (cD) {
                this.error = cD
              }
              if (this.error) throw this.error;
              return this._root = DD, DD
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Sm = mD, mD.default = mD, Sm
        }(),
        ED = lm(),
        aD = Bm(),
        cD = Lm();
      class mD {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(DD)
        }
        normalize(DD) {
          let ED = [];
          for (let aD of DD)
            if (!0 === aD.postcss ? aD = aD() : aD.postcss && (aD = aD.postcss), "object" === typeof aD && Array.isArray(aD.plugins)) ED = ED.concat(aD.plugins);
            else if ("object" === typeof aD && aD.postcssPlugin) ED.push(aD);
          else if ("function" === typeof aD) ED.push(aD);
          else {
            if ("object" !== typeof aD || !aD.parse && !aD.stringify) throw new Error(aD + " is not a PostCSS plugin")
          }
          return ED
        }
        process(aD) {
          let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || cD.parser || cD.stringifier || cD.syntax ? new ED(this, aD, cD) : new DD(this, aD, cD)
        }
        use(DD) {
          return this.plugins = this.plugins.concat(this.normalize([DD])), this
        }
      }
      return Fm = mD, mD.default = mD, cD.registerProcessor(mD), aD.registerProcessor(mD), Fm
    }
    const Ym = Ic(function() {
      if (Wm) return bm;
      Wm = 1;
      let DD = ec(),
        ED = Gm(),
        aD = lm(),
        cD = qm(),
        mD = hm(),
        kD = Pm(),
        TD = function() {
          if (em) return Vm;
          em = 1;
          let DD = Gm(),
            ED = Km(),
            aD = rm(),
            cD = om(),
            mD = Hm(),
            kD = Lm(),
            TD = im();

          function vD(nD, sD) {
            if (Array.isArray(nD)) return nD.map((DD => vD(DD)));
            let {
              inputs: ID,
              ...uD
            } = nD;
            if (ID) {
              sD = [];
              for (let DD of ID) {
                let aD = {
                  ...DD,
                  __proto__: mD.prototype
                };
                aD.map && (aD.map = {
                  ...aD.map,
                  __proto__: ED.prototype
                }), sD.push(aD)
              }
            }
            if (uD.nodes && (uD.nodes = nD.nodes.map((DD => vD(DD, sD)))), uD.source) {
              let {
                inputId: DD,
                ...ED
              } = uD.source;
              uD.source = ED, null != DD && (uD.source.input = sD[DD])
            }
            if ("root" === uD.type) return new kD(uD);
            if ("decl" === uD.type) return new DD(uD);
            if ("rule" === uD.type) return new TD(uD);
            if ("comment" === uD.type) return new aD(uD);
            if ("atrule" === uD.type) return new cD(uD);
            throw new Error("Unknown node type: " + nD.type)
          }
          return Vm = vD, vD.default = vD, Vm
        }(),
        vD = Bm(),
        nD = Rm(),
        sD = rm(),
        ID = om(),
        uD = Xm(),
        yD = Hm(),
        SD = fm(),
        CD = xm(),
        FD = im(),
        jD = Lm(),
        VD = Nm();

      function eD() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return 1 === ED.length && Array.isArray(ED[0]) && (ED = ED[0]), new mD(ED)
      }
      return eD.plugin = function(DD, ED) {
        let aD, cD = !1;

        function kD() {
          console && console.warn && !cD && (cD = !0, console.warn(DD + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(DD + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let aD = ED(...arguments);
          return aD.postcssPlugin = DD, aD.postcssVersion = (new mD).version, aD
        }
        return Object.defineProperty(kD, "postcss", {
          get: () => (aD || (aD = kD()), aD)
        }), kD.process = function(DD, ED, aD) {
          return eD([kD(aD)]).process(DD, ED)
        }, kD
      }, eD.stringify = kD, eD.parse = SD, eD.fromJSON = TD, eD.list = CD, eD.comment = DD => new sD(DD), eD.atRule = DD => new ID(DD), eD.decl = DD => new ED(DD), eD.rule = DD => new FD(DD), eD.root = DD => new jD(DD), eD.document = DD => new vD(DD), eD.CssSyntaxError = DD, eD.Declaration = ED, eD.Container = cD, eD.Processor = mD, eD.Document = vD, eD.Comment = sD, eD.Warning = nD, eD.AtRule = ID, eD.Result = uD, eD.Input = yD, eD.Rule = FD, eD.Root = jD, eD.Node = VD, aD.registerPostcss(eD), bm = eD, eD.default = eD, bm
    }());
    Ym.stringify, Ym.fromJSON, Ym.plugin, Ym.parse, Ym.list, Ym.document, Ym.comment, Ym.atRule, Ym.rule, Ym.decl, Ym.root, Ym.CssSyntaxError, Ym.Declaration, Ym.Container, Ym.Processor, Ym.Document, Ym.Comment, Ym.Warning, Ym.AtRule, Ym.Result, Ym.Input, Ym.Rule, Ym.Root, Ym.Node;
    var Um = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(Um || {});

    function pm(DD) {
      const ED = [];
      for (const aD in DD) {
        const cD = DD[aD];
        if ("string" !== typeof cD) continue;
        const mD = Dk(aD);
        ED.push(`${mD}: ${cD};`)
      }
      return ED.join(" ")
    }
    const gm = /-([a-z])/g,
      Zm = /^--[a-zA-Z0-9-]+$/,
      Om = DD => Zm.test(DD) ? DD : DD.replace(gm, ((DD, ED) => ED ? ED.toUpperCase() : "")),
      dm = /\B([A-Z])/g,
      Dk = DD => DD.replace(dm, "-$1").toLowerCase();
    class Ek {
      constructor() {
        Tc(this, "parentElement", null), Tc(this, "parentNode", null), Tc(this, "ownerDocument"), Tc(this, "firstChild", null), Tc(this, "lastChild", null), Tc(this, "previousSibling", null), Tc(this, "nextSibling", null), Tc(this, "ELEMENT_NODE", 1), Tc(this, "TEXT_NODE", 3), Tc(this, "nodeType"), Tc(this, "nodeName"), Tc(this, "RRNodeType")
      }
      get childNodes() {
        const DD = [];
        let ED = this.firstChild;
        for (; ED;) DD.push(ED), ED = ED.nextSibling;
        return DD
      }
      contains(DD) {
        if (!(DD instanceof Ek)) return !1;
        if (DD.ownerDocument !== this.ownerDocument) return !1;
        if (DD === this) return !0;
        for (; DD.parentNode;) {
          if (DD.parentNode === this) return !0;
          DD = DD.parentNode
        }
        return !1
      }
      appendChild(DD) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(DD, ED) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(DD) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class ak extends Ek {
      constructor() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        super(ED), Tc(this, "nodeType", 9), Tc(this, "nodeName", "#document"), Tc(this, "compatMode", "CSS1Compat"), Tc(this, "RRNodeType", Um.Document), Tc(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((DD => DD.RRNodeType === Um.Element && "HTML" === DD.tagName)) || null
      }
      get body() {
        var DD;
        return (null == (DD = this.documentElement) ? void 0 : DD.childNodes.find((DD => DD.RRNodeType === Um.Element && "BODY" === DD.tagName))) || null
      }
      get head() {
        var DD;
        return (null == (DD = this.documentElement) ? void 0 : DD.childNodes.find((DD => DD.RRNodeType === Um.Element && "HEAD" === DD.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(DD) {
        const ED = DD.RRNodeType;
        if ((ED === Um.Element || ED === Um.DocumentType) && this.childNodes.some((DD => DD.RRNodeType === ED))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ED===Um.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const aD = uk(this, DD);
        return aD.parentElement = null, aD
      }
      insertBefore(DD, ED) {
        const aD = DD.RRNodeType;
        if ((aD === Um.Element || aD === Um.DocumentType) && this.childNodes.some((DD => DD.RRNodeType === aD))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${aD===Um.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const cD = yk(this, DD, ED);
        return cD.parentElement = null, cD
      }
      removeChild(DD) {
        return Sk(this, DD)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(DD) {
        let ED;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === DD ? ED = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === DD && (ED = "-//W3C//DTD HTML 4.0 Transitional//EN"), ED) {
          const DD = this.createDocumentType("html", ED, "");
          this.open(), this.appendChild(DD)
        }
      }
      createDocument(DD, ED, aD) {
        return new ak
      }
      createDocumentType(DD, ED, aD) {
        const cD = new ck(DD, ED, aD);
        return cD.ownerDocument = this, cD
      }
      createElement(DD) {
        const ED = new mk(DD);
        return ED.ownerDocument = this, ED
      }
      createElementNS(DD, ED) {
        return this.createElement(ED)
      }
      createTextNode(DD) {
        const ED = new vk(DD);
        return ED.ownerDocument = this, ED
      }
      createComment(DD) {
        const ED = new nk(DD);
        return ED.ownerDocument = this, ED
      }
      createCDATASection(DD) {
        const ED = new sk(DD);
        return ED.ownerDocument = this, ED
      }
      toString() {
        return "RRDocument"
      }
    }
    class ck extends Ek {
      constructor(DD, ED, aD) {
        super(), Tc(this, "nodeType", 10), Tc(this, "RRNodeType", Um.DocumentType), Tc(this, "name"), Tc(this, "publicId"), Tc(this, "systemId"), Tc(this, "textContent", null), this.name = DD, this.publicId = ED, this.systemId = aD, this.nodeName = DD
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class mk extends Ek {
      constructor(DD) {
        super(), Tc(this, "nodeType", 1), Tc(this, "RRNodeType", Um.Element), Tc(this, "tagName"), Tc(this, "attributes", {}), Tc(this, "shadowRoot", null), Tc(this, "scrollLeft"), Tc(this, "scrollTop"), this.tagName = DD.toUpperCase(), this.nodeName = DD.toUpperCase()
      }
      get textContent() {
        let DD = "";
        return this.childNodes.forEach((ED => DD += ED.textContent)), DD
      }
      set textContent(DD) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(DD))
      }
      get classList() {
        return new Ik(this.attributes.class, (DD => {
          this.attributes.class = DD
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const DD = this.attributes.style ? function(DD) {
            const ED = {},
              aD = /:(.+)/;
            return DD.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(DD) {
              if (DD) {
                const cD = DD.split(aD);
                cD.length > 1 && (ED[Om(cD[0].trim())] = cD[1].trim())
              }
            })), ED
          }(this.attributes.style) : {},
          ED = /\B([A-Z])/g;
        return DD.setProperty = (aD, cD, mD) => {
          if (ED.test(aD)) return;
          const kD = Om(aD);
          cD ? DD[kD] = cD : delete DD[kD], "important" === mD && (DD[kD] += " !important"), this.attributes.style = pm(DD)
        }, DD.removeProperty = aD => {
          if (ED.test(aD)) return "";
          const cD = Om(aD),
            mD = DD[cD] || "";
          return delete DD[cD], this.attributes.style = pm(DD), mD
        }, DD
      }
      getAttribute(DD) {
        return void 0 === this.attributes[DD] ? null : this.attributes[DD]
      }
      setAttribute(DD, ED) {
        this.attributes[DD] = ED
      }
      setAttributeNS(DD, ED, aD) {
        this.setAttribute(ED, aD)
      }
      removeAttribute(DD) {
        delete this.attributes[DD]
      }
      appendChild(DD) {
        return uk(this, DD)
      }
      insertBefore(DD, ED) {
        return yk(this, DD, ED)
      }
      removeChild(DD) {
        return Sk(this, DD)
      }
      attachShadow(DD) {
        const ED = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = ED, ED
      }
      dispatchEvent(DD) {
        return !0
      }
      toString() {
        let DD = "";
        for (const ED in this.attributes) DD += `${ED}="${this.attributes[ED]}" `;
        return `${this.tagName} ${DD}`
      }
    }
    class kk extends mk {
      constructor() {
        super(...arguments), Tc(this, "currentTime"), Tc(this, "volume"), Tc(this, "paused"), Tc(this, "muted"), Tc(this, "playbackRate"), Tc(this, "loop")
      }
      attachShadow(DD) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Tk extends mk {
      constructor() {
        super(...arguments), Tc(this, "tagName", "DIALOG"), Tc(this, "nodeName", "DIALOG")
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
    class vk extends Ek {
      constructor(DD) {
        super(), Tc(this, "nodeType", 3), Tc(this, "nodeName", "#text"), Tc(this, "RRNodeType", Um.Text), Tc(this, "data"), this.data = DD
      }
      get textContent() {
        return this.data
      }
      set textContent(DD) {
        this.data = DD
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class nk extends Ek {
      constructor(DD) {
        super(), Tc(this, "nodeType", 8), Tc(this, "nodeName", "#comment"), Tc(this, "RRNodeType", Um.Comment), Tc(this, "data"), this.data = DD
      }
      get textContent() {
        return this.data
      }
      set textContent(DD) {
        this.data = DD
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class sk extends Ek {
      constructor(DD) {
        super(), Tc(this, "nodeName", "#cdata-section"), Tc(this, "nodeType", 4), Tc(this, "RRNodeType", Um.CDATA), Tc(this, "data"), this.data = DD
      }
      get textContent() {
        return this.data
      }
      set textContent(DD) {
        this.data = DD
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Ik {
      constructor(DD, ED) {
        var aD = this;
        if (Tc(this, "onChange"), Tc(this, "classes", []), Tc(this, "add", (function() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            for (const mD of ED) {
              const DD = String(mD);
              aD.classes.indexOf(DD) >= 0 || aD.classes.push(DD)
            }
            aD.onChange && aD.onChange(aD.classes.join(" "))
          })), Tc(this, "remove", (function() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            aD.classes = aD.classes.filter((DD => -1 === ED.indexOf(DD))), aD.onChange && aD.onChange(aD.classes.join(" "))
          })), DD) {
          const ED = DD.trim().split(/\s+/);
          this.classes.push(...ED)
        }
        this.onChange = ED
      }
    }

    function uk(DD, ED) {
      return ED.parentNode && ED.parentNode.removeChild(ED), DD.lastChild ? (DD.lastChild.nextSibling = ED, ED.previousSibling = DD.lastChild) : (DD.firstChild = ED, ED.previousSibling = null), DD.lastChild = ED, ED.nextSibling = null, ED.parentNode = DD, ED.parentElement = DD, ED.ownerDocument = DD.ownerDocument, ED
    }

    function yk(DD, ED, aD) {
      if (!aD) return uk(DD, ED);
      if (aD.parentNode !== DD) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return ED === aD || (ED.parentNode && ED.parentNode.removeChild(ED), ED.previousSibling = aD.previousSibling, aD.previousSibling = ED, ED.nextSibling = aD, ED.previousSibling ? ED.previousSibling.nextSibling = ED : DD.firstChild = ED, ED.parentElement = DD, ED.parentNode = DD, ED.ownerDocument = DD.ownerDocument), ED
    }

    function Sk(DD, ED) {
      if (ED.parentNode !== DD) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return ED.previousSibling ? ED.previousSibling.nextSibling = ED.nextSibling : DD.firstChild = ED.nextSibling, ED.nextSibling ? ED.nextSibling.previousSibling = ED.previousSibling : DD.lastChild = ED.previousSibling, ED.previousSibling = null, ED.nextSibling = null, ED.parentElement = null, ED.parentNode = null, ED
    }
    var Ck = (DD => (DD[DD.PLACEHOLDER = 0] = "PLACEHOLDER", DD[DD.ELEMENT_NODE = 1] = "ELEMENT_NODE", DD[DD.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", DD[DD.TEXT_NODE = 3] = "TEXT_NODE", DD[DD.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", DD[DD.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", DD[DD.ENTITY_NODE = 6] = "ENTITY_NODE", DD[DD.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", DD[DD.COMMENT_NODE = 8] = "COMMENT_NODE", DD[DD.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", DD[DD.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", DD[DD.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", DD))(Ck || {});
    const Fk = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      jk = {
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
    let Vk = null;

    function ek(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ED.mirror || ED.ownerDocument.mirror;
      DD = function(DD, ED, aD, cD) {
          var mD;
          aD.afterAppend && !Vk && (Vk = new WeakSet, setTimeout((() => {
            Vk = null
          }), 0));
          if (!wk(DD, ED)) {
            const kD = Wk(ED, aD.mirror, cD);
            null == (mD = DD.parentNode) || mD.replaceChild(kD, DD), DD = kD
          }
          switch (ED.RRNodeType) {
            case Um.Document:
              if (!Mk(DD, ED, aD.mirror, cD)) {
                const mD = cD.getMeta(ED);
                mD && (aD.mirror.removeNodeFromMap(DD), DD.close(), DD.open(), aD.mirror.add(DD, mD), null == Vk || Vk.add(DD))
              }
              break;
            case Um.Element: {
              const mD = DD,
                kD = ED;
              switch (kD.tagName) {
                case "IFRAME": {
                  const mD = DD.contentDocument;
                  if (!mD) break;
                  ek(mD, ED.contentDocument, aD, cD);
                  break
                }
              }
              kD.shadowRoot && (mD.shadowRoot || mD.attachShadow({
                  mode: "open"
                }), bk(mD.shadowRoot, kD.shadowRoot, aD, cD)),
                function(DD, ED, aD) {
                  const cD = DD.attributes,
                    mD = ED.attributes;
                  for (const TD in mD) {
                    const cD = mD[TD],
                      vD = aD.getMeta(ED);
                    if ((null == vD ? void 0 : vD.isSVG) && Fk[TD]) DD.setAttributeNS(Fk[TD], TD, cD);
                    else if ("CANVAS" === ED.tagName && "rr_dataURL" === TD) {
                      const ED = document.createElement("img");
                      ED.src = cD, ED.onload = () => {
                        const aD = DD.getContext("2d");
                        aD && aD.drawImage(ED, 0, 0, ED.width, ED.height)
                      }
                    } else {
                      if ("IFRAME" === ED.tagName && "srcdoc" === TD) continue;
                      try {
                        DD.setAttribute(TD, cD)
                      } catch (kD) {
                        console.warn(kD)
                      }
                    }
                  }
                  for (const {
                      name: TD
                    }
                    of Array.from(cD)) TD in mD || DD.removeAttribute(TD);
                  ED.scrollLeft && (DD.scrollLeft = ED.scrollLeft), ED.scrollTop && (DD.scrollTop = ED.scrollTop)
                }(mD, kD, cD);
              break
            }
          }
          return DD
        }(DD, ED, aD, cD), bk(DD, ED, aD, cD),
        function(DD, ED, aD) {
          var cD;
          switch (ED.RRNodeType) {
            case Um.Document: {
              const DD = ED.scrollData;
              DD && aD.applyScroll(DD, !0);
              break
            }
            case Um.Element: {
              const cD = DD,
                kD = ED;
              switch (kD.scrollData && aD.applyScroll(kD.scrollData, !0), kD.inputData && aD.applyInput(kD.inputData), kD.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const ED = DD,
                    aD = kD;
                  void 0 !== aD.paused && (aD.paused ? ED.pause() : ED.play()), void 0 !== aD.muted && (ED.muted = aD.muted), void 0 !== aD.volume && (ED.volume = aD.volume), void 0 !== aD.currentTime && (ED.currentTime = aD.currentTime), void 0 !== aD.playbackRate && (ED.playbackRate = aD.playbackRate), void 0 !== aD.loop && (ED.loop = aD.loop);
                  break
                }
                case "CANVAS": {
                  const mD = ED;
                  if (null !== mD.rr_dataURL) {
                    const DD = document.createElement("img");
                    DD.onload = () => {
                      const ED = cD.getContext("2d");
                      ED && ED.drawImage(DD, 0, 0, DD.width, DD.height)
                    }, DD.src = mD.rr_dataURL
                  }
                  mD.canvasMutations.forEach((ED => aD.applyCanvas(ED.event, ED.mutation, DD)));
                  break
                }
                case "STYLE": {
                  const DD = cD.sheet;
                  DD && ED.rules.forEach((ED => aD.applyStyleSheetMutation(ED, DD)));
                  break
                }
                case "DIALOG": {
                  const DD = cD,
                    ED = kD,
                    aD = DD.open,
                    TD = DD.matches("dialog:modal"),
                    vD = ED.open,
                    nD = ED.isModal,
                    sD = TD !== nD,
                    ID = aD !== vD;
                  if ((sD || aD && ID) && DD.close(), vD && (ID || sD)) try {
                    nD ? DD.showModal() : DD.show()
                  } catch (mD) {
                    console.warn(mD)
                  }
                  break
                }
              }
              break
            }
            case Um.Text:
            case Um.Comment:
            case Um.CDATA:
              DD.textContent !== ED.data && (DD.textContent = ED.data)
          }(null == Vk ? void 0 : Vk.has(DD)) && (Vk.delete(DD), null == (cD = aD.afterAppend) || cD.call(aD, DD, aD.mirror.getId(DD)))
        }(DD, ED, aD)
    }

    function bk(DD, ED, aD, cD) {
      const mD = Array.from(DD.childNodes),
        kD = ED.childNodes;
      if (0 === mD.length && 0 === kD.length) return;
      let TD, vD, nD = 0,
        sD = mD.length - 1,
        ID = 0,
        uD = kD.length - 1,
        yD = mD[nD],
        SD = mD[sD],
        CD = kD[ID],
        FD = kD[uD];
      for (; nD <= sD && ID <= uD;)
        if (void 0 === yD) yD = mD[++nD];
        else if (void 0 === SD) SD = mD[--sD];
      else if (Mk(yD, CD, aD.mirror, cD)) yD = mD[++nD], CD = kD[++ID];
      else if (Mk(SD, FD, aD.mirror, cD)) SD = mD[--sD], FD = kD[--uD];
      else if (Mk(yD, FD, aD.mirror, cD)) {
        try {
          DD.insertBefore(yD, SD.nextSibling)
        } catch (eD) {
          console.warn(eD)
        }
        yD = mD[++nD], FD = kD[--uD]
      } else if (Mk(SD, CD, aD.mirror, cD)) {
        try {
          DD.insertBefore(SD, yD)
        } catch (eD) {
          console.warn(eD)
        }
        SD = mD[--sD], CD = kD[++ID]
      } else {
        if (!TD) {
          TD = {};
          for (let DD = nD; DD <= sD; DD++) {
            const ED = mD[DD];
            ED && aD.mirror.hasNode(ED) && (TD[aD.mirror.getId(ED)] = DD)
          }
        }
        vD = TD[cD.getId(CD)];
        const ED = mD[vD];
        if (void 0 !== vD && ED && Mk(ED, CD, aD.mirror, cD)) {
          try {
            DD.insertBefore(ED, yD)
          } catch (eD) {
            console.warn(eD)
          }
          mD[vD] = void 0
        } else {
          const ED = Wk(CD, aD.mirror, cD);
          "#document" === DD.nodeName && yD && (ED.nodeType === ED.DOCUMENT_TYPE_NODE && yD.nodeType === yD.DOCUMENT_TYPE_NODE || ED.nodeType === ED.ELEMENT_NODE && yD.nodeType === yD.ELEMENT_NODE) && (DD.removeChild(yD), aD.mirror.removeNodeFromMap(yD), yD = mD[++nD]);
          try {
            DD.insertBefore(ED, yD || null)
          } catch (eD) {
            console.warn(eD)
          }
        }
        CD = kD[++ID]
      }
      if (nD > sD) {
        const ED = kD[uD + 1];
        let mD = null;
        for (ED && (mD = aD.mirror.getNode(cD.getId(ED))); ID <= uD; ++ID) {
          const ED = Wk(kD[ID], aD.mirror, cD);
          try {
            DD.insertBefore(ED, mD)
          } catch (eD) {
            console.warn(eD)
          }
        }
      } else if (ID > uD)
        for (; nD <= sD; nD++) {
          const ED = mD[nD];
          if (ED && ED.parentNode === DD) try {
            DD.removeChild(ED), aD.mirror.removeNodeFromMap(ED)
          } catch (eD) {
            console.warn(eD)
          }
        }
      let jD = DD.firstChild,
        VD = ED.firstChild;
      for (; null !== jD && null !== VD;) ek(jD, VD, aD, cD), jD = jD.nextSibling, VD = VD.nextSibling
    }

    function Wk(DD, ED, aD) {
      const cD = aD.getId(DD),
        mD = aD.getMeta(DD);
      let kD = null;
      if (cD > -1 && (kD = ED.getNode(cD)), null !== kD && wk(kD, DD)) return kD;
      switch (DD.RRNodeType) {
        case Um.Document:
          kD = new Document;
          break;
        case Um.DocumentType:
          kD = document.implementation.createDocumentType(DD.name, DD.publicId, DD.systemId);
          break;
        case Um.Element: {
          let ED = DD.tagName.toLowerCase();
          ED = jk[ED] || ED, kD = mD && "isSVG" in mD && (null == mD ? void 0 : mD.isSVG) ? document.createElementNS(Fk.svg, ED) : document.createElement(DD.tagName);
          break
        }
        case Um.Text:
          kD = document.createTextNode(DD.data);
          break;
        case Um.Comment:
          kD = document.createComment(DD.data);
          break;
        case Um.CDATA:
          kD = document.createCDATASection(DD.data)
      }
      mD && ED.add(kD, {
        ...mD
      });
      try {
        null == Vk || Vk.add(kD)
      } catch (TD) {}
      return kD
    }

    function wk(DD, ED) {
      return DD.nodeType === ED.nodeType && (DD.nodeType !== DD.ELEMENT_NODE || DD.tagName.toUpperCase() === ED.tagName)
    }

    function Mk(DD, ED, aD, cD) {
      const mD = aD.getId(DD),
        kD = cD.getId(ED);
      return -1 !== mD && mD === kD && wk(DD, ED)
    }
    class Ak extends ak {
      constructor(DD) {
        super(), Tc(this, "UNSERIALIZED_STARTING_ID", -2), Tc(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Tc(this, "mirror", new Xk), Tc(this, "scrollData", null), DD && (this.mirror = DD)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(DD, ED, aD) {
        return new Ak
      }
      createDocumentType(DD, ED, aD) {
        const cD = new Pk(DD, ED, aD);
        return cD.ownerDocument = this, cD
      }
      createElement(DD) {
        const ED = DD.toUpperCase();
        let aD;
        switch (ED) {
          case "AUDIO":
          case "VIDEO":
            aD = new Gk(ED);
            break;
          case "IFRAME":
            aD = new Qk(ED, this.mirror);
            break;
          case "CANVAS":
            aD = new Kk(ED);
            break;
          case "STYLE":
            aD = new Hk(ED);
            break;
          case "DIALOG":
            aD = new tk(ED);
            break;
          default:
            aD = new Nk(ED)
        }
        return aD.ownerDocument = this, aD
      }
      createComment(DD) {
        const ED = new qk(DD);
        return ED.ownerDocument = this, ED
      }
      createCDATASection(DD) {
        const ED = new Bk(DD);
        return ED.ownerDocument = this, ED
      }
      createTextNode(DD) {
        const ED = new rk(DD);
        return ED.ownerDocument = this, ED
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Pk = ck;
    class Nk extends mk {
      constructor() {
        super(...arguments), Tc(this, "inputData", null), Tc(this, "scrollData", null)
      }
    }
    class Gk extends kk {}
    class tk extends Tk {}
    class Kk extends Nk {
      constructor() {
        super(...arguments), Tc(this, "rr_dataURL", null), Tc(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Hk extends Nk {
      constructor() {
        super(...arguments), Tc(this, "rules", [])
      }
    }
    class Qk extends Nk {
      constructor(DD, ED) {
        super(DD), Tc(this, "contentDocument", new Ak), this.contentDocument.mirror = ED
      }
    }
    const rk = vk,
      qk = nk,
      Bk = sk;

    function Jk(DD, ED, aD, cD) {
      let mD;
      switch (DD.nodeType) {
        case Ck.DOCUMENT_NODE:
          cD && "IFRAME" === cD.nodeName ? mD = cD.contentDocument : (mD = ED, mD.compatMode = DD.compatMode);
          break;
        case Ck.DOCUMENT_TYPE_NODE: {
          const aD = DD;
          mD = ED.createDocumentType(aD.name, aD.publicId, aD.systemId);
          break
        }
        case Ck.ELEMENT_NODE: {
          const aD = DD,
            cD = (kD = aD) instanceof HTMLFormElement ? "FORM" : kD.tagName.toUpperCase();
          mD = ED.createElement(cD);
          const TD = mD;
          for (const {
              name: DD,
              value: ED
            }
            of Array.from(aD.attributes)) TD.attributes[DD] = ED;
          aD.scrollLeft && (TD.scrollLeft = aD.scrollLeft), aD.scrollTop && (TD.scrollTop = aD.scrollTop);
          break
        }
        case Ck.TEXT_NODE:
          mD = ED.createTextNode(DD.textContent || "");
          break;
        case Ck.CDATA_SECTION_NODE:
          mD = ED.createCDATASection(DD.data);
          break;
        case Ck.COMMENT_NODE:
          mD = ED.createComment(DD.textContent || "");
          break;
        case Ck.DOCUMENT_FRAGMENT_NODE:
          mD = cD.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var kD;
      let TD = aD.getMeta(DD);
      return ED instanceof Ak && (TD || (TD = Lk(mD, ED.unserializedId), aD.add(DD, TD)), ED.mirror.add(mD, {
        ...TD
      })), mD
    }

    function Rk(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new sc,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ak;
      return function DD(cD, mD) {
        const kD = Jk(cD, aD, ED, mD);
        if (null !== kD)
          if ("IFRAME" !== (null == mD ? void 0 : mD.nodeName) && cD.nodeType !== Ck.DOCUMENT_FRAGMENT_NODE && (null == mD || mD.appendChild(kD), kD.parentNode = mD, kD.parentElement = mD), "IFRAME" === cD.nodeName) {
            const ED = cD.contentDocument;
            ED && DD(ED, kD)
          } else cD.nodeType !== Ck.DOCUMENT_NODE && cD.nodeType !== Ck.ELEMENT_NODE && cD.nodeType !== Ck.DOCUMENT_FRAGMENT_NODE || (cD.nodeType === Ck.ELEMENT_NODE && cD.shadowRoot && DD(cD.shadowRoot, kD), cD.childNodes.forEach((ED => DD(ED, kD))))
      }(DD, null), aD
    }
    class Xk {
      constructor() {
        Tc(this, "idNodeMap", new Map), Tc(this, "nodeMetaMap", new WeakMap)
      }
      getId(DD) {
        var ED;
        if (!DD) return -1;
        return (null == (ED = this.getMeta(DD)) ? void 0 : ED.id) ?? -1
      }
      getNode(DD) {
        return this.idNodeMap.get(DD) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(DD) {
        return this.nodeMetaMap.get(DD) || null
      }
      removeNodeFromMap(DD) {
        const ED = this.getId(DD);
        this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
      }
      has(DD) {
        return this.idNodeMap.has(DD)
      }
      hasNode(DD) {
        return this.nodeMetaMap.has(DD)
      }
      add(DD, ED) {
        const aD = ED.id;
        this.idNodeMap.set(aD, DD), this.nodeMetaMap.set(DD, ED)
      }
      replace(DD, ED) {
        const aD = this.getNode(DD);
        if (aD) {
          const DD = this.nodeMetaMap.get(aD);
          DD && this.nodeMetaMap.set(ED, DD)
        }
        this.idNodeMap.set(DD, ED)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Lk(DD, ED) {
      switch (DD.RRNodeType) {
        case Um.Document:
          return {
            id: ED, type: DD.RRNodeType, childNodes: []
          };
        case Um.DocumentType: {
          const aD = DD;
          return {
            id: ED,
            type: DD.RRNodeType,
            name: aD.name,
            publicId: aD.publicId,
            systemId: aD.systemId
          }
        }
        case Um.Element:
          return {
            id: ED, type: DD.RRNodeType, tagName: DD.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Um.Text:
        case Um.Comment:
          return {
            id: ED, type: DD.RRNodeType, textContent: DD.textContent || ""
          };
        case Um.CDATA:
          return {
            id: ED, type: DD.RRNodeType, textContent: ""
          }
      }
    }
    const xk = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ik = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      zk = {},
      fk = {};

    function lk(DD) {
      if (zk[DD]) return zk[DD];
      const ED = globalThis[DD],
        aD = ED.prototype,
        cD = DD in xk ? xk[DD] : void 0,
        mD = Boolean(cD && cD.every((DD => {
          var ED, cD;
          return Boolean(null == (cD = null == (ED = Object.getOwnPropertyDescriptor(aD, DD)) ? void 0 : ED.get) ? void 0 : cD.toString().includes("[native code]"))
        }))),
        kD = DD in ik ? ik[DD] : void 0,
        TD = Boolean(kD && kD.every((DD => {
          var ED;
          return "function" === typeof aD[DD] && (null == (ED = aD[DD]) ? void 0 : ED.toString().includes("[native code]"))
        })));
      if (mD && TD && !globalThis.Zone) return zk[DD] = ED.prototype, ED.prototype;
      try {
        const cD = document.createElement("iframe");
        cD.style.display = "none", document.body.appendChild(cD);
        const mD = cD.contentWindow;
        if (!mD) return ED.prototype;
        const kD = mD[DD].prototype;
        if (!kD) return cD.remove(), aD;
        const TD = navigator.userAgent;
        return TD.includes("Safari") && !TD.includes("Chrome") ? (cD.classList.add("rr-block"), cD.setAttribute("__rrwebUntaintedMutationObserver", ""), fk[DD] = () => cD.remove()) : cD.remove(), zk[DD] = kD
      } catch {
        return aD
      }
    }
    const hk = {};

    function Yk(DD, ED, aD) {
      var cD, mD;
      const kD = null == (cD = hk[DD]) ? void 0 : cD[aD];
      if (kD) return kD.call(ED);
      const TD = lk(DD),
        vD = null == (mD = Object.getOwnPropertyDescriptor(TD, aD)) ? void 0 : mD.get;
      return vD ? ((hk[DD] || (hk[DD] = {}))[aD] = vD, vD.call(ED)) : ED[aD]
    }
    const Uk = {};

    function pk(DD, ED, aD) {
      const cD = `${DD}.${String(aD)}`;
      if (Uk[cD]) return Uk[cD].bind(ED);
      const mD = lk(DD)[aD];
      return "function" !== typeof mD ? ED[aD] : (Uk[cD] = mD, mD.bind(ED))
    }

    function gk() {
      return [lk("MutationObserver").constructor, fk.MutationObserver ?? (() => {})]
    }
    let Zk = Date.now;

    function Ok(DD, ED, aD) {
      try {
        if (!(ED in DD)) return () => {};
        const cD = DD[ED],
          mD = aD(cD);
        return "function" === typeof mD && (mD.prototype = mD.prototype || {}, Object.defineProperties(mD, {
          __rrweb_original__: {
            enumerable: !1,
            value: cD
          }
        })), DD[ED] = mD, () => {
          DD[ED] = cD
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Zk = () => (new Date).getTime());
    const dk = {
      ownerDocument: function(DD) {
        return Yk("Node", DD, "ownerDocument")
      },
      childNodes: function(DD) {
        return Yk("Node", DD, "childNodes")
      },
      parentNode: function(DD) {
        return Yk("Node", DD, "parentNode")
      },
      parentElement: function(DD) {
        return Yk("Node", DD, "parentElement")
      },
      textContent: function(DD) {
        return Yk("Node", DD, "textContent")
      },
      firstChild: function(DD) {
        return Yk("Node", DD, "firstChild")
      },
      lastChild: function(DD) {
        return Yk("Node", DD, "lastChild")
      },
      nextSibling: function(DD) {
        return Yk("Node", DD, "nextSibling")
      },
      previousSibling: function(DD) {
        return Yk("Node", DD, "previousSibling")
      },
      contains: function(DD, ED) {
        return pk("Node", DD, "contains")(ED)
      },
      getRootNode: function(DD) {
        return pk("Node", DD, "getRootNode")()
      },
      host: function(DD) {
        return DD && "host" in DD ? Yk("ShadowRoot", DD, "host") : null
      },
      styleSheets: function(DD) {
        return DD.styleSheets
      },
      shadowRoot: function(DD) {
        return DD && "shadowRoot" in DD ? Yk("Element", DD, "shadowRoot") : null
      },
      querySelector: function(DD, ED) {
        return Yk("Element", DD, "querySelector")(ED)
      },
      querySelectorAll: function(DD, ED) {
        return Yk("Element", DD, "querySelectorAll")(ED)
      },
      nowTimestamp: Zk,
      mutationObserverCtor: gk,
      patch: Ok
    };

    function DT(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const cD = {
        capture: !0,
        passive: !0
      };
      return aD.addEventListener(DD, ED, cD), () => aD.removeEventListener(DD, ED, cD)
    }
    const ET = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let aT = {
      map: {},
      getId: () => (console.error(ET), -1),
      getNode: () => (console.error(ET), null),
      removeNodeFromMap() {
        console.error(ET)
      },
      has: () => (console.error(ET), !1),
      reset() {
        console.error(ET)
      }
    };

    function cT(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        cD = null,
        mD = 0;
      return function() {
        for (var kD = arguments.length, TD = new Array(kD), vD = 0; vD < kD; vD++) TD[vD] = arguments[vD];
        const nD = Date.now();
        mD || !1 !== aD.leading || (mD = nD);
        const sD = ED - (nD - mD),
          ID = this;
        sD <= 0 || sD > ED ? (cD && (clearTimeout(cD), cD = null), mD = nD, DD.apply(ID, TD)) : cD || !1 === aD.trailing || (cD = setTimeout((() => {
          mD = !1 === aD.leading ? 0 : Date.now(), cD = null, DD.apply(ID, TD)
        }), sD))
      }
    }

    function mT(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const kD = mD.Object.getOwnPropertyDescriptor(DD, ED);
      return mD.Object.defineProperty(DD, ED, cD ? aD : {
        set(DD) {
          setTimeout((() => {
            aD.set.call(this, DD)
          }), 0), kD && kD.set && kD.set.call(this, DD)
        }
      }), () => mT(DD, ED, kD || {}, !0)
    }

    function kT(DD) {
      var ED, aD, cD, mD;
      const kD = DD.document;
      return {
        left: kD.scrollingElement ? kD.scrollingElement.scrollLeft : void 0 !== DD.pageXOffset ? DD.pageXOffset : kD.documentElement.scrollLeft || (null == kD ? void 0 : kD.body) && (null == (ED = dk.parentElement(kD.body)) ? void 0 : ED.scrollLeft) || (null == (aD = null == kD ? void 0 : kD.body) ? void 0 : aD.scrollLeft) || 0,
        top: kD.scrollingElement ? kD.scrollingElement.scrollTop : void 0 !== DD.pageYOffset ? DD.pageYOffset : (null == kD ? void 0 : kD.documentElement.scrollTop) || (null == kD ? void 0 : kD.body) && (null == (cD = dk.parentElement(kD.body)) ? void 0 : cD.scrollTop) || (null == (mD = null == kD ? void 0 : kD.body) ? void 0 : mD.scrollTop) || 0
      }
    }

    function TT() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function vT() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function nT(DD) {
      if (!DD) return null;
      return DD.nodeType === DD.ELEMENT_NODE ? DD : dk.parentElement(DD)
    }

    function sT(DD, ED, aD, cD) {
      if (!DD) return !1;
      const mD = nT(DD);
      if (!mD) return !1;
      try {
        if ("string" === typeof ED) {
          if (mD.classList.contains(ED)) return !0;
          if (cD && null !== mD.closest("." + ED)) return !0
        } else if (cE(mD, ED, cD)) return !0
      } catch (kD) {}
      if (aD) {
        if (mD.matches(aD)) return !0;
        if (cD && null !== mD.closest(aD)) return !0
      }
      return !1
    }

    function IT(DD, ED) {
      return -1 !== ED.getId(DD)
    }

    function uT(DD, ED, aD) {
      return !("TITLE" !== DD.tagName || !aD.headTitleMutations) || -2 === ED.getId(DD)
    }

    function yT(DD, ED) {
      if (wD(DD)) return !1;
      const aD = ED.getId(DD);
      if (!ED.has(aD)) return !0;
      const cD = dk.parentNode(DD);
      return (!cD || cD.nodeType !== DD.DOCUMENT_NODE) && (!cD || yT(cD, ED))
    }

    function ST(DD) {
      return Boolean(DD.changedTouches)
    }

    function CT() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in DD && !DD.NodeList.prototype.forEach && (DD.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in DD && !DD.DOMTokenList.prototype.forEach && (DD.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function FT(DD) {
      const ED = {},
        aD = (DD, aD) => {
          const cD = {
            value: DD,
            parent: aD,
            children: []
          };
          return ED[DD.node.id] = cD, cD
        },
        cD = [];
      for (const mD of DD) {
        const {
          nextId: DD,
          parentId: kD
        } = mD;
        if (DD && DD in ED) {
          const kD = ED[DD];
          if (kD.parent) {
            const DD = kD.parent.children.indexOf(kD);
            kD.parent.children.splice(DD, 0, aD(mD, kD.parent))
          } else {
            const DD = cD.indexOf(kD);
            cD.splice(DD, 0, aD(mD, null))
          }
        } else if (kD in ED) {
          const DD = ED[kD];
          DD.children.push(aD(mD, DD))
        } else cD.push(aD(mD, null))
      }
      return cD
    }

    function jT(DD, ED) {
      ED(DD.value);
      for (let aD = DD.children.length - 1; aD >= 0; aD--) jT(DD.children[aD], ED)
    }

    function VT(DD, ED) {
      return Boolean("IFRAME" === DD.nodeName && ED.getMeta(DD))
    }

    function eT(DD, ED) {
      return Boolean("LINK" === DD.nodeName && DD.nodeType === DD.ELEMENT_NODE && DD.getAttribute && "stylesheet" === DD.getAttribute("rel") && ED.getMeta(DD))
    }

    function bT(DD, ED) {
      var aD, cD;
      const mD = null == (cD = null == (aD = DD.ownerDocument) ? void 0 : aD.defaultView) ? void 0 : cD.frameElement;
      if (!mD || mD === ED) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const kD = mD.getBoundingClientRect(),
        TD = bT(mD, ED),
        vD = kD.height / mD.clientHeight;
      return {
        x: kD.x * TD.relativeScale + TD.x,
        y: kD.y * TD.relativeScale + TD.y,
        relativeScale: vD,
        absoluteScale: TD.absoluteScale * vD
      }
    }

    function WT(DD) {
      return !!DD && (DD instanceof Ek && "shadowRoot" in DD ? Boolean(DD.shadowRoot) : Boolean(dk.shadowRoot(DD)))
    }

    function wT(DD, ED) {
      const aD = null == DD ? void 0 : DD[ED[0]];
      return aD ? 1 === ED.length ? aD : wT(aD.cssRules, ED.slice(1)) : null
    }

    function MT(DD) {
      const ED = [...DD],
        aD = ED.pop();
      return {
        positions: ED,
        index: aD
      }
    }

    function AT(DD) {
      const ED = new Set,
        aD = [];
      for (let cD = DD.length; cD--;) {
        const mD = DD[cD];
        ED.has(mD.id) || (aD.push(mD), ED.add(mD.id))
      }
      return aD
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (aT = new Proxy(aT, {
      get: (DD, ED, aD) => ("map" === ED && console.error(ET), Reflect.get(DD, ED, aD))
    }));
    class PT {
      constructor() {
        kD(this, "id", 1), kD(this, "styleIDMap", new WeakMap), kD(this, "idStyleMap", new Map)
      }
      getId(DD) {
        return this.styleIDMap.get(DD) ?? -1
      }
      has(DD) {
        return this.styleIDMap.has(DD)
      }
      add(DD, ED) {
        if (this.has(DD)) return this.getId(DD);
        let aD;
        return aD = void 0 === ED ? this.id++ : ED, this.styleIDMap.set(DD, aD), this.idStyleMap.set(aD, DD), aD
      }
      getStyle(DD) {
        return this.idStyleMap.get(DD) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function NT(DD) {
      var ED;
      let aD = null;
      return "getRootNode" in DD && (null == (ED = dk.getRootNode(DD)) ? void 0 : ED.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && dk.host(dk.getRootNode(DD)) && (aD = dk.host(dk.getRootNode(DD))), aD
    }

    function GT(DD) {
      let ED, aD = DD;
      for (; ED = NT(aD);) aD = ED;
      return aD
    }

    function tT(DD) {
      const ED = dk.ownerDocument(DD);
      if (!ED) return !1;
      const aD = GT(DD);
      return dk.contains(ED, aD)
    }

    function KT(DD) {
      const ED = dk.ownerDocument(DD);
      return !!ED && (dk.contains(ED, DD) || tT(DD))
    }
    Symbol.toStringTag;
    var HT = (DD => (DD[DD.DomContentLoaded = 0] = "DomContentLoaded", DD[DD.Load = 1] = "Load", DD[DD.FullSnapshot = 2] = "FullSnapshot", DD[DD.IncrementalSnapshot = 3] = "IncrementalSnapshot", DD[DD.Meta = 4] = "Meta", DD[DD.Custom = 5] = "Custom", DD[DD.Plugin = 6] = "Plugin", DD[DD.Asset = 7] = "Asset", DD))(HT || {}),
      QT = (DD => (DD[DD.Mutation = 0] = "Mutation", DD[DD.MouseMove = 1] = "MouseMove", DD[DD.MouseInteraction = 2] = "MouseInteraction", DD[DD.Scroll = 3] = "Scroll", DD[DD.ViewportResize = 4] = "ViewportResize", DD[DD.Input = 5] = "Input", DD[DD.TouchMove = 6] = "TouchMove", DD[DD.MediaInteraction = 7] = "MediaInteraction", DD[DD.StyleSheetRule = 8] = "StyleSheetRule", DD[DD.CanvasMutation = 9] = "CanvasMutation", DD[DD.Font = 10] = "Font", DD[DD.Log = 11] = "Log", DD[DD.Drag = 12] = "Drag", DD[DD.StyleDeclaration = 13] = "StyleDeclaration", DD[DD.Selection = 14] = "Selection", DD[DD.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", DD[DD.CustomElement = 16] = "CustomElement", DD))(QT || {}),
      rT = (DD => (DD[DD.MouseUp = 0] = "MouseUp", DD[DD.MouseDown = 1] = "MouseDown", DD[DD.Click = 2] = "Click", DD[DD.ContextMenu = 3] = "ContextMenu", DD[DD.DblClick = 4] = "DblClick", DD[DD.Focus = 5] = "Focus", DD[DD.Blur = 6] = "Blur", DD[DD.TouchStart = 7] = "TouchStart", DD[DD.TouchMove_Departed = 8] = "TouchMove_Departed", DD[DD.TouchEnd = 9] = "TouchEnd", DD[DD.TouchCancel = 10] = "TouchCancel", DD))(rT || {}),
      qT = (DD => (DD[DD.Mouse = 0] = "Mouse", DD[DD.Pen = 1] = "Pen", DD[DD.Touch = 2] = "Touch", DD))(qT || {}),
      BT = (DD => (DD[DD["2D"] = 0] = "2D", DD[DD.WebGL = 1] = "WebGL", DD[DD.WebGL2 = 2] = "WebGL2", DD))(BT || {}),
      JT = (DD => (DD[DD.Play = 0] = "Play", DD[DD.Pause = 1] = "Pause", DD[DD.Seeked = 2] = "Seeked", DD[DD.VolumeChange = 3] = "VolumeChange", DD[DD.RateChange = 4] = "RateChange", DD))(JT || {}),
      RT = (DD => (DD.Start = "start", DD.Pause = "pause", DD.Resume = "resume", DD.Resize = "resize", DD.Finish = "finish", DD.FullsnapshotRebuilded = "fullsnapshot-rebuilded", DD.LoadStylesheetStart = "load-stylesheet-start", DD.LoadStylesheetEnd = "load-stylesheet-end", DD.SkipStart = "skip-start", DD.SkipEnd = "skip-end", DD.MouseInteraction = "mouse-interaction", DD.EventCast = "event-cast", DD.CustomEvent = "custom-event", DD.Flush = "flush", DD.StateChange = "state-change", DD.PlayBack = "play-back", DD.Destroy = "destroy", DD))(RT || {}),
      XT = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(XT || {});
    const oT = (DD, ED) => `${DD}@${ED}`;
    class LT {
      constructor() {
        kD(this, "frozen", !1), kD(this, "locked", !1), kD(this, "texts", []), kD(this, "attributes", []), kD(this, "attributeMap", new WeakMap), kD(this, "removes", []), kD(this, "mapRemoves", []), kD(this, "movedMap", {}), kD(this, "addedSet", new Set), kD(this, "movedSet", new Set), kD(this, "droppedSet", new Set), kD(this, "removesSubTreeCache", new Set), kD(this, "mutationCb"), kD(this, "blockClass"), kD(this, "blockSelector"), kD(this, "maskTextClass"), kD(this, "maskTextSelector"), kD(this, "inlineStylesheet"), kD(this, "maskInputOptions"), kD(this, "maskTextFn"), kD(this, "maskInputFn"), kD(this, "keepIframeSrcFn"), kD(this, "recordCanvas"), kD(this, "inlineImages"), kD(this, "slimDOMOptions"), kD(this, "dataURLOptions"), kD(this, "doc"), kD(this, "mirror"), kD(this, "iframeManager"), kD(this, "stylesheetManager"), kD(this, "shadowDomManager"), kD(this, "canvasManager"), kD(this, "processedNodeManager"), kD(this, "unattachedDoc"), kD(this, "processMutations", (DD => {
          DD.forEach(this.processMutation), this.emit()
        })), kD(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const DD = [],
            ED = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const uD of this.movedSet) {
            const DD = dk.parentNode(uD);
            this.removesSubTreeCache.has(DD) && !this.movedSet.has(DD) || this.addedSet.add(uD)
          }
          let aD = null,
            cD = null,
            mD = -1,
            kD = null,
            TD = !1;
          const vD = new Set,
            nD = this.addedSet.values();
          let sD = nD.next();
          for (; this.addedSet.size;) {
            if (null !== aD && this.addedSet.has(dk.previousSibling(aD))) kD = aD, aD = dk.previousSibling(aD);
            else {
              for (this.addedSet.has(sD.value) || (sD = nD.next()), aD = sD.value; cD = dk.parentNode(aD), this.addedSet.has(cD);) aD = cD;
              if (vD.has(cD)) cD = null;
              else if (cD) {
                if (KT(cD) ? (TD = iT(this.droppedSet, cD) || this.removesSubTreeCache.has(cD), TD && iT(this.movedSet, aD) && (TD = !1)) : TD = !0, this.addedSet.has(dk.lastChild(cD))) aD = dk.lastChild(cD), kD = null;
                else
                  for (; kD = dk.nextSibling(aD), this.addedSet.has(kD);) aD = kD;
                if (mD = wD(cD) ? this.mirror.getId(NT(aD)) : this.mirror.getId(cD), -1 === mD && cD.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const DD = dk.host(cD);
                  mD = this.mirror.getId(DD)
                }
              }
            }
            if (this.addedSet.delete(aD), !cD || -1 === mD) {
              vD.add(aD);
              continue
            }
            if (TD) {
              this.droppedSet.add(aD);
              continue
            }
            let ID = !1;
            if (aD.nodeType === Node.TEXT_NODE) {
              const DD = cD.tagName;
              if ("TEXTAREA" === DD) continue;
              "STYLE" === DD && ED.has(mD) && (ID = !0)
            }
            let uD = kD ? this.mirror.getId(kD) : null;
            for (; - 2 === uD;) kD = kD && dk.nextSibling(kD), uD = kD && this.mirror.getId(kD);
            if (-1 === uD) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", kD), aD = null;
              continue
            }
            const yD = nE(aD, {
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
              onSerialize: DD => {
                VT(DD, this.mirror) && this.iframeManager.addIframe(DD), eT(DD, this.mirror) && this.stylesheetManager.trackLinkElement(DD), WT(aD) && this.shadowDomManager.addShadowRoot(dk.shadowRoot(aD), this.doc)
              },
              onIframeLoad: (DD, ED) => {
                this.iframeManager.attachIframe(DD, ED), this.shadowDomManager.observeAttachShadow(DD)
              },
              onStylesheetLoad: (DD, ED) => {
                this.stylesheetManager.attachLinkElement(DD, ED)
              },
              cssCaptured: ID
            });
            yD && (DD.push({
              parentId: mD,
              nextId: uD,
              node: yD
            }), ED.add(yD.id))
          }
          const ID = {
            texts: this.texts.map((DD => {
              const ED = DD.node,
                aD = dk.parentNode(ED);
              return aD && "TEXTAREA" === aD.tagName && this.genTextAreaValueMutation(aD), {
                id: this.mirror.getId(ED),
                value: DD.value
              }
            })).filter((DD => !ED.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
            attributes: this.attributes.map((DD => {
              const {
                attributes: ED
              } = DD;
              if ("string" === typeof ED.style) {
                const aD = JSON.stringify(DD.styleDiff),
                  cD = JSON.stringify(DD._unchangedStyles);
                aD.length < ED.style.length && (aD + cD).split("var(").length === ED.style.split("var(").length && (ED.style = DD.styleDiff)
              }
              return {
                id: this.mirror.getId(DD.node),
                attributes: ED
              }
            })).filter((DD => !ED.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
            removes: this.removes,
            adds: DD
          };
          (ID.texts.length || ID.attributes.length || ID.removes.length || ID.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(ID))
        })), kD(this, "genTextAreaValueMutation", (DD => {
          let ED = this.attributeMap.get(DD);
          ED || (ED = {
            node: DD,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(ED), this.attributeMap.set(DD, ED));
          const aD = Array.from(dk.childNodes(DD), (DD => dk.textContent(DD) || "")).join("");
          ED.attributes.value = tD({
            element: DD,
            maskInputOptions: this.maskInputOptions,
            tagName: DD.tagName,
            type: QD(DD),
            value: aD,
            maskInputFn: this.maskInputFn
          })
        })), kD(this, "processMutation", (DD => {
          if (!uT(DD.target, this.mirror, this.slimDOMOptions)) switch (DD.type) {
            case "characterData": {
              const ED = dk.textContent(DD.target);
              sT(DD.target, this.blockClass, this.blockSelector, !1) || ED === DD.oldValue || this.texts.push({
                value: mE(DD.target, this.maskTextClass, this.maskTextSelector, !0) && ED ? this.maskTextFn ? this.maskTextFn(ED, nT(DD.target)) : ED.replace(/[\S]/g, "*") : ED,
                node: DD.target
              });
              break
            }
            case "attributes": {
              const aD = DD.target,
                cD = KD(aD.tagName);
              let mD = DD.attributeName,
                kD = DD.target.getAttribute(mD);
              if ("value" === mD) {
                const DD = QD(aD);
                kD = tD({
                  element: aD,
                  maskInputOptions: this.maskInputOptions,
                  tagName: aD.tagName,
                  type: DD,
                  value: kD,
                  maskInputFn: this.maskInputFn
                })
              }
              if (sT(DD.target, this.blockClass, this.blockSelector, !1) || kD === DD.oldValue) return;
              let TD = this.attributeMap.get(DD.target);
              if ("iframe" === cD && "src" === mD && !this.keepIframeSrcFn(kD)) {
                if (aD.contentDocument) return;
                mD = "rr_src"
              }
              if (TD || (TD = {
                  node: DD.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(TD), this.attributeMap.set(DD.target, TD)), "type" === mD && "input" === cD && "password" === (DD.oldValue || "").toLowerCase() && aD.setAttribute("data-rr-is-password", "true"), !aE(cD, mD))
                if (TD.attributes[mD] = EE(this.doc, cD, KD(mD), kD), "style" === mD) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (ED) {
                    this.unattachedDoc = this.doc
                  }
                  const cD = this.unattachedDoc.createElement("span");
                  DD.oldValue && cD.setAttribute("style", DD.oldValue);
                  for (const DD of Array.from(aD.style)) {
                    const ED = aD.style.getPropertyValue(DD),
                      mD = aD.style.getPropertyPriority(DD);
                    ED !== cD.style.getPropertyValue(DD) || mD !== cD.style.getPropertyPriority(DD) ? TD.styleDiff[DD] = "" === mD ? ED : [ED, mD] : TD._unchangedStyles[DD] = [ED, mD]
                  }
                  for (const DD of Array.from(cD.style)) "" === aD.style.getPropertyValue(DD) && (TD.styleDiff[DD] = !1)
                } else "open" === mD && "DIALOG" === aD.tagName && (aD.matches("dialog:modal") ? TD.attributes.rr_open_mode = "modal" : TD.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (sT(DD.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === DD.target.tagName) return void this.genTextAreaValueMutation(DD.target);
              DD.addedNodes.forEach((ED => this.genAdds(ED, DD.target))), DD.removedNodes.forEach((ED => {
                const aD = this.mirror.getId(ED),
                  cD = wD(DD.target) ? this.mirror.getId(dk.host(DD.target)) : this.mirror.getId(DD.target);
                sT(DD.target, this.blockClass, this.blockSelector, !1) || uT(ED, this.mirror, this.slimDOMOptions) || !IT(ED, this.mirror) || (this.addedSet.has(ED) ? (xT(this.addedSet, ED), this.droppedSet.add(ED)) : this.addedSet.has(DD.target) && -1 === aD || yT(DD.target, this.mirror) || (this.movedSet.has(ED) && this.movedMap[oT(aD, cD)] ? xT(this.movedSet, ED) : (this.removes.push({
                  parentId: cD,
                  id: aD,
                  isShadow: !(!wD(DD.target) || !MD(DD.target)) || void 0
                }), function(DD, ED) {
                  const aD = [DD];
                  for (; aD.length;) {
                    const DD = aD.pop();
                    ED.has(DD) || (ED.add(DD), dk.childNodes(DD).forEach((DD => aD.push(DD))))
                  }
                }(ED, this.removesSubTreeCache))), this.mapRemoves.push(ED))
              }))
          }
        })), kD(this, "genAdds", ((DD, ED) => {
          if (!this.processedNodeManager.inOtherBuffer(DD, this) && !this.addedSet.has(DD) && !this.movedSet.has(DD)) {
            if (this.mirror.hasNode(DD)) {
              if (uT(DD, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(DD);
              let aD = null;
              ED && this.mirror.hasNode(ED) && (aD = this.mirror.getId(ED)), aD && -1 !== aD && (this.movedMap[oT(this.mirror.getId(DD), aD)] = !0)
            } else this.addedSet.add(DD), this.droppedSet.delete(DD);
            sT(DD, this.blockClass, this.blockSelector, !1) || (dk.childNodes(DD).forEach((DD => this.genAdds(DD))), WT(DD) && dk.childNodes(dk.shadowRoot(DD)).forEach((ED => {
              this.processedNodeManager.add(ED, this), this.genAdds(ED, DD)
            })))
          }
        }))
      }
      init(DD) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ED => {
          this[ED] = DD[ED]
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

    function xT(DD, ED) {
      DD.delete(ED), dk.childNodes(ED).forEach((ED => xT(DD, ED)))
    }

    function iT(DD, ED) {
      return 0 !== DD.size && zT(DD, ED)
    }

    function zT(DD, ED) {
      if (DD.has(ED)) return !0;
      const aD = dk.parentNode(ED);
      return !!aD && zT(DD, aD)
    }
    let fT;
    const lT = DD => {
        if (!fT) return DD;
        return function() {
          try {
            return DD(...arguments)
          } catch (ED) {
            if (fT && !0 === fT(ED)) return;
            throw ED
          }
        }
      },
      hT = [];

    function YT(DD) {
      try {
        if ("composedPath" in DD) {
          const ED = DD.composedPath();
          if (ED.length) return ED[0]
        } else if ("path" in DD && DD.path.length) return DD.path[0]
      } catch {}
      return DD && DD.target
    }

    function UT(DD, ED) {
      const aD = new LT;
      hT.push(aD), aD.init(DD);
      const [cD, mD] = gk(), kD = new cD(lT(aD.processMutations.bind(aD)));
      return kD.observe(ED, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [kD, mD]
    }

    function pT(DD) {
      let {
        mouseInteractionCb: ED,
        doc: aD,
        mirror: cD,
        blockClass: mD,
        blockSelector: kD,
        sampling: TD
      } = DD;
      if (!1 === TD.mouseInteraction) return () => {};
      const vD = !0 === TD.mouseInteraction || void 0 === TD.mouseInteraction ? {} : TD.mouseInteraction,
        nD = [];
      let sD = null;
      return Object.keys(rT).filter((DD => Number.isNaN(Number(DD)) && !DD.endsWith("_Departed") && !1 !== vD[DD])).forEach((DD => {
        let TD = KD(DD);
        const vD = (DD => aD => {
          const TD = YT(aD);
          if (sT(TD, mD, kD, !0)) return;
          let vD = null,
            nD = DD;
          if ("pointerType" in aD) {
            switch (aD.pointerType) {
              case "mouse":
                vD = qT.Mouse;
                break;
              case "touch":
                vD = qT.Touch;
                break;
              case "pen":
                vD = qT.Pen
            }
            vD === qT.Touch ? rT[DD] === rT.MouseDown ? nD = "TouchStart" : rT[DD] === rT.MouseUp && (nD = "TouchEnd") : qT.Pen
          } else ST(aD) && (vD = qT.Touch);
          null !== vD ? (sD = vD, (nD.startsWith("Touch") && vD === qT.Touch || nD.startsWith("Mouse") && vD === qT.Mouse) && (vD = null)) : rT[DD] === rT.Click && (vD = sD, sD = null);
          const ID = ST(aD) ? aD.changedTouches[0] : aD;
          if (!ID) return;
          const uD = cD.getId(TD),
            {
              clientX: yD,
              clientY: SD
            } = ID;
          lT(ED)({
            type: rT[nD],
            id: uD,
            x: yD,
            y: SD,
            ...null !== vD && {
              pointerType: vD
            }
          })
        })(DD);
        if (window.PointerEvent) switch (rT[DD]) {
          case rT.MouseDown:
          case rT.MouseUp:
            TD = TD.replace("mouse", "pointer");
            break;
          case rT.TouchStart:
          case rT.TouchEnd:
            return
        }
        nD.push(DT(TD, vD, aD))
      })), lT((() => {
        nD.forEach((DD => DD()))
      }))
    }

    function gT(DD) {
      let {
        scrollCb: ED,
        doc: aD,
        mirror: cD,
        blockClass: mD,
        blockSelector: kD,
        sampling: TD
      } = DD;
      const vD = lT(cT(lT((DD => {
        const TD = YT(DD);
        if (!TD || sT(TD, mD, kD, !0)) return;
        const vD = cD.getId(TD);
        if (TD === aD && aD.defaultView) {
          const DD = kT(aD.defaultView);
          ED({
            id: vD,
            x: DD.left,
            y: DD.top
          })
        } else ED({
          id: vD,
          x: TD.scrollLeft,
          y: TD.scrollTop
        })
      })), TD.scroll || 100));
      return DT("scroll", vD, aD)
    }
    const ZT = ["INPUT", "TEXTAREA", "SELECT"],
      OT = new WeakMap;

    function dT(DD) {
      return function DD(ED, aD) {
        if (cv("CSSGroupingRule") && ED.parentRule instanceof CSSGroupingRule || cv("CSSMediaRule") && ED.parentRule instanceof CSSMediaRule || cv("CSSSupportsRule") && ED.parentRule instanceof CSSSupportsRule || cv("CSSConditionRule") && ED.parentRule instanceof CSSConditionRule) {
          const cD = Array.from(ED.parentRule.cssRules).indexOf(ED);
          return aD.unshift(cD), DD(ED.parentRule, aD)
        }
        if (ED.parentStyleSheet) {
          const DD = Array.from(ED.parentStyleSheet.cssRules).indexOf(ED);
          aD.unshift(DD)
        }
        return aD
      }(DD, [])
    }

    function Dv(DD, ED, aD) {
      let cD, mD;
      return DD ? (DD.ownerNode ? cD = ED.getId(DD.ownerNode) : mD = aD.getId(DD), {
        styleId: mD,
        id: cD
      }) : {}
    }

    function Ev(DD, ED) {
      let {
        mirror: aD,
        stylesheetManager: cD
      } = DD;
      var mD, kD, TD;
      let vD = null;
      vD = "#document" === ED.nodeName ? aD.getId(ED) : aD.getId(dk.host(ED));
      const nD = "#document" === ED.nodeName ? null == (mD = ED.defaultView) ? void 0 : mD.Document : null == (TD = null == (kD = ED.ownerDocument) ? void 0 : kD.defaultView) ? void 0 : TD.ShadowRoot,
        sD = (null == nD ? void 0 : nD.prototype) ? Object.getOwnPropertyDescriptor(null == nD ? void 0 : nD.prototype, "adoptedStyleSheets") : void 0;
      return null !== vD && -1 !== vD && nD && sD ? (Object.defineProperty(ED, "adoptedStyleSheets", {
        configurable: sD.configurable,
        enumerable: sD.enumerable,
        get() {
          var DD;
          return null == (DD = sD.get) ? void 0 : DD.call(this)
        },
        set(DD) {
          var ED;
          const aD = null == (ED = sD.set) ? void 0 : ED.call(this, DD);
          if (null !== vD && -1 !== vD) try {
            cD.adoptStyleSheets(DD, vD)
          } catch (mD) {}
          return aD
        }
      }), lT((() => {
        Object.defineProperty(ED, "adoptedStyleSheets", {
          configurable: sD.configurable,
          enumerable: sD.enumerable,
          get: sD.get,
          set: sD.set
        })
      }))) : () => {}
    }

    function av(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aD = DD.doc.defaultView;
      if (!aD) return () => {};
      let cD;
      ! function(DD, ED) {
        const {
          mutationCb: aD,
          mousemoveCb: cD,
          mouseInteractionCb: mD,
          scrollCb: kD,
          viewportResizeCb: TD,
          inputCb: vD,
          mediaInteractionCb: nD,
          styleSheetRuleCb: sD,
          styleDeclarationCb: ID,
          canvasMutationCb: uD,
          fontCb: yD,
          selectionCb: SD,
          customElementCb: CD
        } = DD;
        DD.mutationCb = function() {
          ED.mutation && ED.mutation(...arguments), aD(...arguments)
        }, DD.mousemoveCb = function() {
          ED.mousemove && ED.mousemove(...arguments), cD(...arguments)
        }, DD.mouseInteractionCb = function() {
          ED.mouseInteraction && ED.mouseInteraction(...arguments), mD(...arguments)
        }, DD.scrollCb = function() {
          ED.scroll && ED.scroll(...arguments), kD(...arguments)
        }, DD.viewportResizeCb = function() {
          ED.viewportResize && ED.viewportResize(...arguments), TD(...arguments)
        }, DD.inputCb = function() {
          ED.input && ED.input(...arguments), vD(...arguments)
        }, DD.mediaInteractionCb = function() {
          ED.mediaInteaction && ED.mediaInteaction(...arguments), nD(...arguments)
        }, DD.styleSheetRuleCb = function() {
          ED.styleSheetRule && ED.styleSheetRule(...arguments), sD(...arguments)
        }, DD.styleDeclarationCb = function() {
          ED.styleDeclaration && ED.styleDeclaration(...arguments), ID(...arguments)
        }, DD.canvasMutationCb = function() {
          ED.canvasMutation && ED.canvasMutation(...arguments), uD(...arguments)
        }, DD.fontCb = function() {
          ED.font && ED.font(...arguments), yD(...arguments)
        }, DD.selectionCb = function() {
          ED.selection && ED.selection(...arguments), SD(...arguments)
        }, DD.customElementCb = function() {
          ED.customElement && ED.customElement(...arguments), CD(...arguments)
        }
      }(DD, ED);
      let mD = () => {};
      DD.recordDOM && ([cD, mD] = UT(DD, DD.doc));
      const kD = function(DD) {
          let {
            mousemoveCb: ED,
            sampling: aD,
            doc: cD,
            mirror: mD
          } = DD;
          if (!1 === aD.mousemove) return () => {};
          const kD = "number" === typeof aD.mousemove ? aD.mousemove : 50,
            TD = "number" === typeof aD.mousemoveCallback ? aD.mousemoveCallback : 500;
          let vD, nD = [];
          const sD = cT(lT((DD => {
              const aD = Date.now() - vD;
              ED(nD.map((DD => (DD.timeOffset -= aD, DD))), DD), nD = [], vD = null
            })), TD),
            ID = lT(cT(lT((DD => {
              const ED = YT(DD),
                {
                  clientX: aD,
                  clientY: cD
                } = ST(DD) ? DD.changedTouches[0] : DD;
              vD || (vD = Zk()), nD.push({
                x: aD,
                y: cD,
                id: mD.getId(ED),
                timeOffset: Zk() - vD
              }), sD("undefined" !== typeof DragEvent && DD instanceof DragEvent ? QT.Drag : DD instanceof MouseEvent ? QT.MouseMove : QT.TouchMove)
            })), kD, {
              trailing: !1
            })),
            uD = [DT("mousemove", ID, cD), DT("touchmove", ID, cD), DT("drag", ID, cD)];
          return lT((() => {
            uD.forEach((DD => DD()))
          }))
        }(DD),
        TD = pT(DD),
        vD = gT(DD),
        nD = function(DD, ED) {
          let {
            viewportResizeCb: aD
          } = DD, {
            win: cD
          } = ED, mD = -1, kD = -1;
          return DT("resize", lT(cT(lT((() => {
            const DD = TT(),
              ED = vT();
            mD === DD && kD === ED || (aD({
              width: Number(ED),
              height: Number(DD)
            }), mD = DD, kD = ED)
          })), 200)), cD)
        }(DD, {
          win: aD
        }),
        sD = function(DD) {
          let {
            inputCb: ED,
            doc: aD,
            mirror: cD,
            blockClass: mD,
            blockSelector: kD,
            ignoreClass: TD,
            ignoreSelector: vD,
            maskInputOptions: nD,
            maskInputFn: sD,
            sampling: ID,
            userTriggeredOnInput: uD
          } = DD;

          function yD(DD) {
            let ED = YT(DD);
            const cD = DD.isTrusted,
              ID = ED && ED.tagName;
            if (ED && "OPTION" === ID && (ED = dk.parentElement(ED)), !ED || !ID || ZT.indexOf(ID) < 0 || sT(ED, mD, kD, !0)) return;
            if (ED.classList.contains(TD) || vD && ED.matches(vD)) return;
            let yD = ED.value,
              CD = !1;
            const FD = QD(ED) || "";
            "radio" === FD || "checkbox" === FD ? CD = ED.checked : (nD[ID.toLowerCase()] || nD[FD]) && (yD = tD({
              element: ED,
              maskInputOptions: nD,
              tagName: ID,
              type: FD,
              value: yD,
              maskInputFn: sD
            })), SD(ED, uD ? {
              text: yD,
              isChecked: CD,
              userTriggered: cD
            } : {
              text: yD,
              isChecked: CD
            });
            const jD = ED.name;
            "radio" === FD && jD && CD && aD.querySelectorAll(`input[type="radio"][name="${jD}"]`).forEach((DD => {
              if (DD !== ED) {
                const ED = DD.value;
                SD(DD, uD ? {
                  text: ED,
                  isChecked: !CD,
                  userTriggered: !1
                } : {
                  text: ED,
                  isChecked: !CD
                })
              }
            }))
          }

          function SD(DD, aD) {
            const mD = OT.get(DD);
            if (!mD || mD.text !== aD.text || mD.isChecked !== aD.isChecked) {
              OT.set(DD, aD);
              const mD = cD.getId(DD);
              lT(ED)({
                ...aD,
                id: mD
              })
            }
          }
          const CD = ("last" === ID.input ? ["change"] : ["input", "change"]).map((DD => DT(DD, lT(yD), aD))),
            FD = aD.defaultView;
          if (!FD) return () => {
            CD.forEach((DD => DD()))
          };
          const jD = FD.Object.getOwnPropertyDescriptor(FD.HTMLInputElement.prototype, "value"),
            VD = [
              [FD.HTMLInputElement.prototype, "value"],
              [FD.HTMLInputElement.prototype, "checked"],
              [FD.HTMLSelectElement.prototype, "value"],
              [FD.HTMLTextAreaElement.prototype, "value"],
              [FD.HTMLSelectElement.prototype, "selectedIndex"],
              [FD.HTMLOptionElement.prototype, "selected"]
            ];
          return jD && jD.set && CD.push(...VD.map((DD => mT(DD[0], DD[1], {
            set() {
              lT(yD)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, FD)))), lT((() => {
            CD.forEach((DD => DD()))
          }))
        }(DD),
        ID = function(DD) {
          let {
            mediaInteractionCb: ED,
            blockClass: aD,
            blockSelector: cD,
            mirror: mD,
            sampling: kD,
            doc: TD
          } = DD;
          const vD = lT((DD => cT(lT((kD => {
              const TD = YT(kD);
              if (!TD || sT(TD, aD, cD, !0)) return;
              const {
                currentTime: vD,
                volume: nD,
                muted: sD,
                playbackRate: ID,
                loop: uD
              } = TD;
              ED({
                type: DD,
                id: mD.getId(TD),
                currentTime: vD,
                volume: nD,
                muted: sD,
                playbackRate: ID,
                loop: uD
              })
            })), kD.media || 500))),
            nD = [DT("play", vD(JT.Play), TD), DT("pause", vD(JT.Pause), TD), DT("seeked", vD(JT.Seeked), TD), DT("volumechange", vD(JT.VolumeChange), TD), DT("ratechange", vD(JT.RateChange), TD)];
          return lT((() => {
            nD.forEach((DD => DD()))
          }))
        }(DD);
      let uD = () => {},
        yD = () => {},
        SD = () => {},
        CD = () => {};
      DD.recordDOM && (uD = function(DD, ED) {
        let {
          styleSheetRuleCb: aD,
          mirror: cD,
          stylesheetManager: mD
        } = DD, {
          win: kD
        } = ED;
        if (!kD.CSSStyleSheet || !kD.CSSStyleSheet.prototype) return () => {};
        const TD = kD.CSSStyleSheet.prototype.insertRule;
        kD.CSSStyleSheet.prototype.insertRule = new Proxy(TD, {
          apply: lT(((DD, ED, kD) => {
            const [TD, vD] = kD, {
              id: nD,
              styleId: sD
            } = Dv(ED, cD, mD.styleMirror);
            return (nD && -1 !== nD || sD && -1 !== sD) && aD({
              id: nD,
              styleId: sD,
              adds: [{
                rule: TD,
                index: vD
              }]
            }), DD.apply(ED, kD)
          }))
        }), kD.CSSStyleSheet.prototype.addRule = function(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const cD = `${DD} { ${ED} }`;
          return kD.CSSStyleSheet.prototype.insertRule.apply(this, [cD, aD])
        };
        const vD = kD.CSSStyleSheet.prototype.deleteRule;
        let nD, sD;
        kD.CSSStyleSheet.prototype.deleteRule = new Proxy(vD, {
          apply: lT(((DD, ED, kD) => {
            const [TD] = kD, {
              id: vD,
              styleId: nD
            } = Dv(ED, cD, mD.styleMirror);
            return (vD && -1 !== vD || nD && -1 !== nD) && aD({
              id: vD,
              styleId: nD,
              removes: [{
                index: TD
              }]
            }), DD.apply(ED, kD)
          }))
        }), kD.CSSStyleSheet.prototype.removeRule = function(DD) {
          return kD.CSSStyleSheet.prototype.deleteRule.apply(this, [DD])
        }, kD.CSSStyleSheet.prototype.replace && (nD = kD.CSSStyleSheet.prototype.replace, kD.CSSStyleSheet.prototype.replace = new Proxy(nD, {
          apply: lT(((DD, ED, kD) => {
            const [TD] = kD, {
              id: vD,
              styleId: nD
            } = Dv(ED, cD, mD.styleMirror);
            return (vD && -1 !== vD || nD && -1 !== nD) && aD({
              id: vD,
              styleId: nD,
              replace: TD
            }), DD.apply(ED, kD)
          }))
        })), kD.CSSStyleSheet.prototype.replaceSync && (sD = kD.CSSStyleSheet.prototype.replaceSync, kD.CSSStyleSheet.prototype.replaceSync = new Proxy(sD, {
          apply: lT(((DD, ED, kD) => {
            const [TD] = kD, {
              id: vD,
              styleId: nD
            } = Dv(ED, cD, mD.styleMirror);
            return (vD && -1 !== vD || nD && -1 !== nD) && aD({
              id: vD,
              styleId: nD,
              replaceSync: TD
            }), DD.apply(ED, kD)
          }))
        }));
        const ID = {};
        mv("CSSGroupingRule") ? ID.CSSGroupingRule = kD.CSSGroupingRule : (mv("CSSMediaRule") && (ID.CSSMediaRule = kD.CSSMediaRule), mv("CSSConditionRule") && (ID.CSSConditionRule = kD.CSSConditionRule), mv("CSSSupportsRule") && (ID.CSSSupportsRule = kD.CSSSupportsRule));
        const uD = {};
        return Object.entries(ID).forEach((DD => {
          let [ED, kD] = DD;
          uD[ED] = {
            insertRule: kD.prototype.insertRule,
            deleteRule: kD.prototype.deleteRule
          }, kD.prototype.insertRule = new Proxy(uD[ED].insertRule, {
            apply: lT(((DD, ED, kD) => {
              const [TD, vD] = kD, {
                id: nD,
                styleId: sD
              } = Dv(ED.parentStyleSheet, cD, mD.styleMirror);
              return (nD && -1 !== nD || sD && -1 !== sD) && aD({
                id: nD,
                styleId: sD,
                adds: [{
                  rule: TD,
                  index: [...dT(ED), vD || 0]
                }]
              }), DD.apply(ED, kD)
            }))
          }), kD.prototype.deleteRule = new Proxy(uD[ED].deleteRule, {
            apply: lT(((DD, ED, kD) => {
              const [TD] = kD, {
                id: vD,
                styleId: nD
              } = Dv(ED.parentStyleSheet, cD, mD.styleMirror);
              return (vD && -1 !== vD || nD && -1 !== nD) && aD({
                id: vD,
                styleId: nD,
                removes: [{
                  index: [...dT(ED), TD]
                }]
              }), DD.apply(ED, kD)
            }))
          })
        })), lT((() => {
          kD.CSSStyleSheet.prototype.insertRule = TD, kD.CSSStyleSheet.prototype.deleteRule = vD, nD && (kD.CSSStyleSheet.prototype.replace = nD), sD && (kD.CSSStyleSheet.prototype.replaceSync = sD), Object.entries(ID).forEach((DD => {
            let [ED, aD] = DD;
            aD.prototype.insertRule = uD[ED].insertRule, aD.prototype.deleteRule = uD[ED].deleteRule
          }))
        }))
      }(DD, {
        win: aD
      }), yD = Ev(DD, DD.doc), SD = function(DD, ED) {
        let {
          styleDeclarationCb: aD,
          mirror: cD,
          ignoreCSSAttributes: mD,
          stylesheetManager: kD
        } = DD, {
          win: TD
        } = ED;
        const vD = TD.CSSStyleDeclaration.prototype.setProperty;
        TD.CSSStyleDeclaration.prototype.setProperty = new Proxy(vD, {
          apply: lT(((DD, ED, TD) => {
            var nD;
            const [sD, ID, uD] = TD;
            if (mD.has(sD)) return vD.apply(ED, [sD, ID, uD]);
            const {
              id: yD,
              styleId: SD
            } = Dv(null == (nD = ED.parentRule) ? void 0 : nD.parentStyleSheet, cD, kD.styleMirror);
            return (yD && -1 !== yD || SD && -1 !== SD) && aD({
              id: yD,
              styleId: SD,
              set: {
                property: sD,
                value: ID,
                priority: uD
              },
              index: dT(ED.parentRule)
            }), DD.apply(ED, TD)
          }))
        });
        const nD = TD.CSSStyleDeclaration.prototype.removeProperty;
        return TD.CSSStyleDeclaration.prototype.removeProperty = new Proxy(nD, {
          apply: lT(((DD, ED, TD) => {
            var vD;
            const [sD] = TD;
            if (mD.has(sD)) return nD.apply(ED, [sD]);
            const {
              id: ID,
              styleId: uD
            } = Dv(null == (vD = ED.parentRule) ? void 0 : vD.parentStyleSheet, cD, kD.styleMirror);
            return (ID && -1 !== ID || uD && -1 !== uD) && aD({
              id: ID,
              styleId: uD,
              remove: {
                property: sD
              },
              index: dT(ED.parentRule)
            }), DD.apply(ED, TD)
          }))
        }), lT((() => {
          TD.CSSStyleDeclaration.prototype.setProperty = vD, TD.CSSStyleDeclaration.prototype.removeProperty = nD
        }))
      }(DD, {
        win: aD
      }), DD.collectFonts && (CD = function(DD) {
        let {
          fontCb: ED,
          doc: aD
        } = DD;
        const cD = aD.defaultView;
        if (!cD) return () => {};
        const mD = [],
          kD = new WeakMap,
          TD = cD.FontFace;
        cD.FontFace = function(DD, ED, aD) {
          const cD = new TD(DD, ED, aD);
          return kD.set(cD, {
            family: DD,
            buffer: "string" !== typeof ED,
            descriptors: aD,
            fontSource: "string" === typeof ED ? ED : JSON.stringify(Array.from(new Uint8Array(ED)))
          }), cD
        };
        const vD = Ok(aD.fonts, "add", (function(DD) {
          return function(aD) {
            return setTimeout(lT((() => {
              const DD = kD.get(aD);
              DD && (ED(DD), kD.delete(aD))
            })), 0), DD.apply(this, [aD])
          }
        }));
        return mD.push((() => {
          cD.FontFace = TD
        })), mD.push(vD), lT((() => {
          mD.forEach((DD => DD()))
        }))
      }(DD)));
      const FD = function(DD) {
          const {
            doc: ED,
            mirror: aD,
            blockClass: cD,
            blockSelector: mD,
            selectionCb: kD
          } = DD;
          let TD = !0;
          const vD = lT((() => {
            const DD = ED.getSelection();
            if (!DD || TD && (null == DD ? void 0 : DD.isCollapsed)) return;
            TD = DD.isCollapsed || !1;
            const vD = [],
              nD = DD.rangeCount || 0;
            for (let ED = 0; ED < nD; ED++) {
              const kD = DD.getRangeAt(ED),
                {
                  startContainer: TD,
                  startOffset: nD,
                  endContainer: sD,
                  endOffset: ID
                } = kD;
              sT(TD, cD, mD, !0) || sT(sD, cD, mD, !0) || vD.push({
                start: aD.getId(TD),
                startOffset: nD,
                end: aD.getId(sD),
                endOffset: ID
              })
            }
            kD({
              zy: vD
            })
          }));
          return vD(), DT("selectionchange", vD)
        }(DD),
        jD = function(DD) {
          let {
            doc: ED,
            customElementCb: aD
          } = DD;
          const cD = ED.defaultView;
          return cD && cD.customElements ? Ok(cD.customElements, "define", (function(DD) {
            return function(ED, cD, mD) {
              try {
                aD({
                  define: {
                    name: ED
                  }
                })
              } catch (kD) {
                console.warn(`Custom element callback failed for ${ED}`)
              }
              return DD.apply(this, [ED, cD, mD])
            }
          })) : () => {}
        }(DD),
        VD = [];
      for (const eD of DD.plugins) VD.push(eD.observer(eD.callback, aD, eD.options));
      return lT((() => {
        hT.forEach((DD => DD.reset())), null == cD || cD.disconnect(), mD(), kD(), TD(), vD(), nD(), sD(), ID(), uD(), yD(), SD(), CD(), FD(), jD(), VD.forEach((DD => DD()))
      }))
    }

    function cv(DD) {
      return "undefined" !== typeof window[DD]
    }

    function mv(DD) {
      return Boolean("undefined" !== typeof window[DD] && window[DD].prototype && "insertRule" in window[DD].prototype && "deleteRule" in window[DD].prototype)
    }
    class kv {
      constructor(DD) {
        kD(this, "iframeIdToRemoteIdMap", new WeakMap), kD(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = DD
      }
      getId(DD, ED, aD, cD) {
        const mD = aD || this.getIdToRemoteIdMap(DD),
          kD = cD || this.getRemoteIdToIdMap(DD);
        let TD = mD.get(ED);
        return TD || (TD = this.generateIdFn(), mD.set(ED, TD), kD.set(TD, ED)), TD
      }
      getIds(DD, ED) {
        const aD = this.getIdToRemoteIdMap(DD),
          cD = this.getRemoteIdToIdMap(DD);
        return ED.map((ED => this.getId(DD, ED, aD, cD)))
      }
      getRemoteId(DD, ED, aD) {
        const cD = aD || this.getRemoteIdToIdMap(DD);
        if ("number" !== typeof ED) return ED;
        const mD = cD.get(ED);
        return mD || -1
      }
      getRemoteIds(DD, ED) {
        const aD = this.getRemoteIdToIdMap(DD);
        return ED.map((ED => this.getRemoteId(DD, ED, aD)))
      }
      reset(DD) {
        if (!DD) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(DD), this.iframeRemoteIdToIdMap.delete(DD)
      }
      getIdToRemoteIdMap(DD) {
        let ED = this.iframeIdToRemoteIdMap.get(DD);
        return ED || (ED = new Map, this.iframeIdToRemoteIdMap.set(DD, ED)), ED
      }
      getRemoteIdToIdMap(DD) {
        let ED = this.iframeRemoteIdToIdMap.get(DD);
        return ED || (ED = new Map, this.iframeRemoteIdToIdMap.set(DD, ED)), ED
      }
    }
    class Tv {
      constructor(DD) {
        kD(this, "iframes", new WeakMap), kD(this, "crossOriginIframeMap", new WeakMap), kD(this, "crossOriginIframeMirror", new kv(hD)), kD(this, "crossOriginIframeStyleMirror"), kD(this, "crossOriginIframeRootIdMap", new WeakMap), kD(this, "mirror"), kD(this, "mutationCb"), kD(this, "wrappedEmit"), kD(this, "loadListener"), kD(this, "stylesheetManager"), kD(this, "recordCrossOriginIframes"), this.mutationCb = DD.mutationCb, this.wrappedEmit = DD.wrappedEmit, this.stylesheetManager = DD.stylesheetManager, this.recordCrossOriginIframes = DD.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new kv(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = DD.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(DD) {
        this.iframes.set(DD, !0), DD.contentWindow && this.crossOriginIframeMap.set(DD.contentWindow, DD)
      }
      addLoadListener(DD) {
        this.loadListener = DD
      }
      attachIframe(DD, ED) {
        var aD, cD;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(DD),
            nextId: null,
            node: ED
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (aD = DD.contentWindow) || aD.addEventListener("message", this.handleMessage.bind(this))), null == (cD = this.loadListener) || cD.call(this, DD), DD.contentDocument && DD.contentDocument.adoptedStyleSheets && DD.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(DD.contentDocument.adoptedStyleSheets, this.mirror.getId(DD.contentDocument))
      }
      handleMessage(DD) {
        const ED = DD;
        if ("rrweb" !== ED.data.type || ED.origin !== ED.data.origin) return;
        if (!DD.source) return;
        const aD = this.crossOriginIframeMap.get(DD.source);
        if (!aD) return;
        const cD = this.transformCrossOriginEvent(aD, ED.data.event);
        cD && this.wrappedEmit(cD, ED.data.isCheckout)
      }
      transformCrossOriginEvent(DD, ED) {
        var aD;
        switch (ED.type) {
          case HT.FullSnapshot: {
            this.crossOriginIframeMirror.reset(DD), this.crossOriginIframeStyleMirror.reset(DD), this.replaceIdOnNode(ED.data.node, DD);
            const aD = ED.data.node.id;
            return this.crossOriginIframeRootIdMap.set(DD, aD), this.patchRootIdOnNode(ED.data.node, aD), {
              timestamp: ED.timestamp,
              type: HT.IncrementalSnapshot,
              data: {
                source: QT.Mutation,
                adds: [{
                  parentId: this.mirror.getId(DD),
                  nextId: null,
                  node: ED.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case HT.Meta:
          case HT.Load:
          case HT.DomContentLoaded:
            return !1;
          case HT.Plugin:
            return ED;
          case HT.Custom:
            return this.replaceIds(ED.data.payload, DD, ["id", "parentId", "previousId", "nextId"]), ED;
          case HT.IncrementalSnapshot:
            switch (ED.data.source) {
              case QT.Mutation:
                return ED.data.adds.forEach((ED => {
                  this.replaceIds(ED, DD, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ED.node, DD);
                  const aD = this.crossOriginIframeRootIdMap.get(DD);
                  aD && this.patchRootIdOnNode(ED.node, aD)
                })), ED.data.removes.forEach((ED => {
                  this.replaceIds(ED, DD, ["parentId", "id"])
                })), ED.data.attributes.forEach((ED => {
                  this.replaceIds(ED, DD, ["id"])
                })), ED.data.texts.forEach((ED => {
                  this.replaceIds(ED, DD, ["id"])
                })), ED;
              case QT.Drag:
              case QT.TouchMove:
              case QT.MouseMove:
                return ED.data.positions.forEach((ED => {
                  this.replaceIds(ED, DD, ["id"])
                })), ED;
              case QT.ViewportResize:
                return !1;
              case QT.MediaInteraction:
              case QT.MouseInteraction:
              case QT.Scroll:
              case QT.CanvasMutation:
              case QT.Input:
                return this.replaceIds(ED.data, DD, ["id"]), ED;
              case QT.StyleSheetRule:
              case QT.StyleDeclaration:
                return this.replaceIds(ED.data, DD, ["id"]), this.replaceStyleIds(ED.data, DD, ["styleId"]), ED;
              case QT.Font:
                return ED;
              case QT.Selection:
                return ED.data.zy.forEach((ED => {
                  this.replaceIds(ED, DD, ["start", "end"])
                })), ED;
              case QT.AdoptedStyleSheet:
                return this.replaceIds(ED.data, DD, ["id"]), this.replaceStyleIds(ED.data, DD, ["styleIds"]), null == (aD = ED.data.styles) || aD.forEach((ED => {
                  this.replaceStyleIds(ED, DD, ["styleId"])
                })), ED
            }
        }
        return !1
      }
      replace(DD, ED, aD, cD) {
        for (const mD of cD)(Array.isArray(ED[mD]) || "number" === typeof ED[mD]) && (Array.isArray(ED[mD]) ? ED[mD] = DD.getIds(aD, ED[mD]) : ED[mD] = DD.getId(aD, ED[mD]));
        return ED
      }
      replaceIds(DD, ED, aD) {
        return this.replace(this.crossOriginIframeMirror, DD, ED, aD)
      }
      replaceStyleIds(DD, ED, aD) {
        return this.replace(this.crossOriginIframeStyleMirror, DD, ED, aD)
      }
      replaceIdOnNode(DD, ED) {
        this.replaceIds(DD, ED, ["id", "rootId"]), "childNodes" in DD && DD.childNodes.forEach((DD => {
          this.replaceIdOnNode(DD, ED)
        }))
      }
      patchRootIdOnNode(DD, ED) {
        DD.type === XT.Document || DD.rootId || (DD.rootId = ED), "childNodes" in DD && DD.childNodes.forEach((DD => {
          this.patchRootIdOnNode(DD, ED)
        }))
      }
    }
    class vv {
      constructor(DD) {
        kD(this, "shadowDoms", new WeakSet), kD(this, "mutationCb"), kD(this, "scrollCb"), kD(this, "bypassOptions"), kD(this, "mirror"), kD(this, "restoreHandlers", []), this.mutationCb = DD.mutationCb, this.scrollCb = DD.scrollCb, this.bypassOptions = DD.bypassOptions, this.mirror = DD.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(DD, ED) {
        if (!MD(DD)) return;
        if (this.shadowDoms.has(DD)) return;
        this.shadowDoms.add(DD);
        const [aD] = UT({
          ...this.bypassOptions,
          doc: ED,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, DD);
        this.restoreHandlers.push((() => aD.disconnect())), this.restoreHandlers.push(gT({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: DD,
          mirror: this.mirror
        })), setTimeout((() => {
          DD.adoptedStyleSheets && DD.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(DD.adoptedStyleSheets, this.mirror.getId(dk.host(DD))), this.restoreHandlers.push(Ev({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, DD))
        }), 0)
      }
      observeAttachShadow(DD) {
        DD.contentWindow && DD.contentDocument && this.patchAttachShadow(DD.contentWindow.Element, DD.contentDocument)
      }
      patchAttachShadow(DD, ED) {
        const aD = this;
        this.restoreHandlers.push(Ok(DD.prototype, "attachShadow", (function(DD) {
          return function(cD) {
            const mD = DD.call(this, cD),
              kD = dk.shadowRoot(this);
            return kD && KT(this) && aD.addShadowRoot(kD, ED), mD
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((DD => {
          try {
            DD()
          } catch (ED) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var nv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", sv = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Iv = 0; Iv < 64; Iv++) sv[nv.charCodeAt(Iv)] = Iv;
    const uv = new Map;
    const yv = (DD, ED, aD) => {
      if (!DD || !Fv(DD, ED) && "object" !== typeof DD) return;
      const cD = function(DD, ED) {
        let aD = uv.get(DD);
        return aD || (aD = new Map, uv.set(DD, aD)), aD.has(ED) || aD.set(ED, []), aD.get(ED)
      }(aD, DD.constructor.name);
      let mD = cD.indexOf(DD);
      return -1 === mD && (mD = cD.length, cD.push(DD)), mD
    };

    function Sv(DD, ED, aD) {
      if (DD instanceof Array) return DD.map((DD => Sv(DD, ED, aD)));
      if (null === DD) return DD;
      if (DD instanceof Float32Array || DD instanceof Float64Array || DD instanceof Int32Array || DD instanceof Uint32Array || DD instanceof Uint8Array || DD instanceof Uint16Array || DD instanceof Int16Array || DD instanceof Int8Array || DD instanceof Uint8ClampedArray) {
        return {
          rr_type: DD.constructor.name,
          args: [Object.values(DD)]
        }
      }
      if (DD instanceof ArrayBuffer) {
        return {
          rr_type: DD.constructor.name,
          base64: function(DD) {
            var ED, aD = new Uint8Array(DD),
              cD = aD.length,
              mD = "";
            for (ED = 0; ED < cD; ED += 3) mD += nv[aD[ED] >> 2], mD += nv[(3 & aD[ED]) << 4 | aD[ED + 1] >> 4], mD += nv[(15 & aD[ED + 1]) << 2 | aD[ED + 2] >> 6], mD += nv[63 & aD[ED + 2]];
            return cD % 3 === 2 ? mD = mD.substring(0, mD.length - 1) + "=" : cD % 3 === 1 && (mD = mD.substring(0, mD.length - 2) + "=="), mD
          }(DD)
        }
      }
      if (DD instanceof DataView) {
        return {
          rr_type: DD.constructor.name,
          args: [Sv(DD.buffer, ED, aD), DD.byteOffset, DD.byteLength]
        }
      }
      if (DD instanceof HTMLImageElement) {
        const ED = DD.constructor.name,
          {
            src: aD
          } = DD;
        return {
          rr_type: ED,
          src: aD
        }
      }
      if (DD instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: DD.toDataURL()
        }
      }
      if (DD instanceof ImageData) {
        return {
          rr_type: DD.constructor.name,
          args: [Sv(DD.data, ED, aD), DD.width, DD.height]
        }
      }
      if (Fv(DD, ED) || "object" === typeof DD) {
        return {
          rr_type: DD.constructor.name,
          index: yv(DD, ED, aD)
        }
      }
      return DD
    }
    const Cv = (DD, ED, aD) => DD.map((DD => Sv(DD, ED, aD))),
      Fv = (DD, ED) => {
        const aD = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((DD => "function" === typeof ED[DD]));
        return Boolean(aD.find((aD => DD instanceof ED[aD])))
      };

    function jv(DD, ED, aD, cD) {
      const mD = [];
      try {
        const kD = Ok(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
          return function(mD) {
            for (var kD = arguments.length, TD = new Array(kD > 1 ? kD - 1 : 0), vD = 1; vD < kD; vD++) TD[vD - 1] = arguments[vD];
            if (!sT(this, ED, aD, !0)) {
              const DD = function(DD) {
                return "experimental-webgl" === DD ? "webgl" : DD
              }(mD);
              if ("__context" in this || (this.__context = DD), cD && ["webgl", "webgl2"].includes(DD))
                if (TD[0] && "object" === typeof TD[0]) {
                  const DD = TD[0];
                  DD.preserveDrawingBuffer || (DD.preserveDrawingBuffer = !0)
                } else TD.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return DD.apply(this, [mD, ...TD])
          }
        }));
        mD.push(kD)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        mD.forEach((DD => DD()))
      }
    }

    function Vv(DD, ED, aD, cD, mD, kD) {
      const TD = [],
        vD = Object.getOwnPropertyNames(DD);
      for (const nD of vD)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(nD)) try {
          if ("function" !== typeof DD[nD]) continue;
          const vD = Ok(DD, nD, (function(DD) {
            return function() {
              for (var TD = arguments.length, vD = new Array(TD), sD = 0; sD < TD; sD++) vD[sD] = arguments[sD];
              const ID = DD.apply(this, vD);
              if (yv(ID, kD, this), "tagName" in this.canvas && !sT(this.canvas, cD, mD, !0)) {
                const DD = Cv(vD, kD, this),
                  cD = {
                    type: ED,
                    property: nD,
                    args: DD
                  };
                aD(this.canvas, cD)
              }
              return ID
            }
          }));
          TD.push(vD)
        } catch {
          const cD = mT(DD, nD, {
            set(DD) {
              aD(this.canvas, {
                type: ED,
                property: nD,
                args: [DD],
                setter: !0
              })
            }
          });
          TD.push(cD)
        }
      return TD
    }
    const ev = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      bv = "undefined" !== typeof self && self.Blob && new Blob([ev], {
        type: "text/javascript;charset=utf-8"
      });

    function Wv(DD) {
      let ED;
      try {
        if (ED = bv && (self.URL || self.webkitURL).createObjectURL(bv), !ED) throw "";
        const aD = new Worker(ED, {
          name: null == DD ? void 0 : DD.name
        });
        return aD.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(ED)
        })), aD
      } catch (aD) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ev), {
          name: null == DD ? void 0 : DD.name
        })
      } finally {
        ED && (self.URL || self.webkitURL).revokeObjectURL(ED)
      }
    }
    class wv {
      constructor(DD) {
        kD(this, "pendingCanvasMutations", new Map), kD(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), kD(this, "mirror"), kD(this, "mutationCb"), kD(this, "resetObservers"), kD(this, "frozen", !1), kD(this, "locked", !1), kD(this, "processMutation", ((DD, ED) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(DD) || this.pendingCanvasMutations.set(DD, []), this.pendingCanvasMutations.get(DD).push(ED)
        }));
        const {
          sampling: ED = "all",
          win: aD,
          blockClass: cD,
          blockSelector: mD,
          recordCanvas: TD,
          dataURLOptions: vD
        } = DD;
        this.mutationCb = DD.mutationCb, this.mirror = DD.mirror, TD && "all" === ED && this.initCanvasMutationObserver(aD, cD, mD), TD && "number" === typeof ED && this.initCanvasFPSObserver(ED, aD, cD, mD, {
          dataURLOptions: vD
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
      initCanvasFPSObserver(DD, ED, aD, cD, mD) {
        const kD = jv(ED, aD, cD, !0),
          TD = new Map,
          vD = new Wv;
        vD.onmessage = DD => {
          const {
            id: ED
          } = DD.data;
          if (TD.set(ED, !1), !("base64" in DD.data)) return;
          const {
            base64: aD,
            type: cD,
            width: mD,
            height: kD
          } = DD.data;
          this.mutationCb({
            id: ED,
            type: BT["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, mD, kD]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: aD
                  }],
                  type: cD
                }]
              }, 0, 0]
            }]
          })
        };
        const nD = 1e3 / DD;
        let sD, ID = 0;
        const uD = DD => {
          ID && DD - ID < nD || (ID = DD, (() => {
            const DD = [];
            return ED.document.querySelectorAll("canvas").forEach((ED => {
              sT(ED, aD, cD, !0) || DD.push(ED)
            })), DD
          })().forEach((async DD => {
            var ED;
            const aD = this.mirror.getId(DD);
            if (TD.get(aD)) return;
            if (0 === DD.width || 0 === DD.height) return;
            if (TD.set(aD, !0), ["webgl", "webgl2"].includes(DD.__context)) {
              const aD = DD.getContext(DD.__context);
              !1 === (null == (ED = null == aD ? void 0 : aD.getContextAttributes()) ? void 0 : ED.preserveDrawingBuffer) && aD.clear(aD.COLOR_BUFFER_BIT)
            }
            const cD = await createImageBitmap(DD);
            vD.postMessage({
              id: aD,
              bitmap: cD,
              width: DD.width,
              height: DD.height,
              dataURLOptions: mD.dataURLOptions
            }, [cD])
          }))), sD = requestAnimationFrame(uD)
        };
        sD = requestAnimationFrame(uD), this.resetObservers = () => {
          kD(), cancelAnimationFrame(sD)
        }
      }
      initCanvasMutationObserver(DD, ED, aD) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const cD = jv(DD, ED, aD, !1),
          mD = function(DD, ED, aD, cD) {
            const mD = [],
              kD = Object.getOwnPropertyNames(ED.CanvasRenderingContext2D.prototype);
            for (const TD of kD) try {
              if ("function" !== typeof ED.CanvasRenderingContext2D.prototype[TD]) continue;
              const kD = Ok(ED.CanvasRenderingContext2D.prototype, TD, (function(mD) {
                return function() {
                  for (var kD = arguments.length, vD = new Array(kD), nD = 0; nD < kD; nD++) vD[nD] = arguments[nD];
                  return sT(this.canvas, aD, cD, !0) || setTimeout((() => {
                    const aD = Cv(vD, ED, this);
                    DD(this.canvas, {
                      type: BT["2D"],
                      property: TD,
                      args: aD
                    })
                  }), 0), mD.apply(this, vD)
                }
              }));
              mD.push(kD)
            } catch {
              const aD = mT(ED.CanvasRenderingContext2D.prototype, TD, {
                set(ED) {
                  DD(this.canvas, {
                    type: BT["2D"],
                    property: TD,
                    args: [ED],
                    setter: !0
                  })
                }
              });
              mD.push(aD)
            }
            return () => {
              mD.forEach((DD => DD()))
            }
          }(this.processMutation.bind(this), DD, ED, aD),
          kD = function(DD, ED, aD, cD) {
            const mD = [];
            return "undefined" !== typeof ED.WebGLRenderingContext && mD.push(...Vv(ED.WebGLRenderingContext.prototype, BT.WebGL, DD, aD, cD, ED)), "undefined" !== typeof ED.WebGL2RenderingContext && mD.push(...Vv(ED.WebGL2RenderingContext.prototype, BT.WebGL2, DD, aD, cD, ED)), () => {
              mD.forEach((DD => DD()))
            }
          }(this.processMutation.bind(this), DD, ED, aD);
        this.resetObservers = () => {
          cD(), mD(), kD()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const DD = ED => {
          this.rafStamps.latestId = ED, requestAnimationFrame(DD)
        };
        requestAnimationFrame(DD)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((DD, ED) => {
          const aD = this.mirror.getId(ED);
          this.flushPendingCanvasMutationFor(ED, aD)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(DD, ED) {
        if (this.frozen || this.locked) return;
        const aD = this.pendingCanvasMutations.get(DD);
        if (!aD || -1 === ED) return;
        const cD = aD.map((DD => {
            const {
              type: ED,
              ...aD
            } = DD;
            return aD
          })),
          {
            type: mD
          } = aD[0];
        this.mutationCb({
          id: ED,
          type: mD,
          commands: cD
        }), this.pendingCanvasMutations.delete(DD)
      }
    }
    class Mv {
      constructor(DD) {
        kD(this, "trackedLinkElements", new WeakSet), kD(this, "mutationCb"), kD(this, "adoptedStyleSheetCb"), kD(this, "styleMirror", new PT), this.mutationCb = DD.mutationCb, this.adoptedStyleSheetCb = DD.adoptedStyleSheetCb
      }
      attachLinkElement(DD, ED) {
        "_cssText" in ED.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: ED.id,
            attributes: ED.attributes
          }]
        }), this.trackLinkElement(DD)
      }
      trackLinkElement(DD) {
        this.trackedLinkElements.has(DD) || (this.trackedLinkElements.add(DD), this.trackStylesheetInLinkElement(DD))
      }
      adoptStyleSheets(DD, ED) {
        if (0 === DD.length) return;
        const aD = {
            id: ED,
            styleIds: []
          },
          cD = [];
        for (const mD of DD) {
          let DD;
          this.styleMirror.has(mD) ? DD = this.styleMirror.getId(mD) : (DD = this.styleMirror.add(mD), cD.push({
            styleId: DD,
            rules: Array.from(mD.rules || CSSRule, ((DD, ED) => ({
              rule: PD(DD, mD.href),
              index: ED
            })))
          })), aD.styleIds.push(DD)
        }
        cD.length > 0 && (aD.styles = cD), this.adoptedStyleSheetCb(aD)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(DD) {}
    }
    class Av {
      constructor() {
        kD(this, "nodeMap", new WeakMap), kD(this, "active", !1)
      }
      inOtherBuffer(DD, ED) {
        const aD = this.nodeMap.get(DD);
        return aD && Array.from(aD).some((DD => DD !== ED))
      }
      add(DD, ED) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(DD, (this.nodeMap.get(DD) || new Set).add(ED))
      }
      destroy() {}
    }
    let Pv, Nv, Gv, tv = !1;
    try {
      if (2 !== Array.from([1], (DD => 2 * DD))[0]) {
        const DD = document.createElement("iframe");
        document.body.appendChild(DD), Array.from = (null == (cD = DD.contentWindow) ? void 0 : cD.Array.from) || Array.from, document.body.removeChild(DD)
      }
    } catch (Sn) {
      console.debug("Unable to override Array.from", Sn)
    }
    const Kv = GD();

    function Hv() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: ED,
        checkoutEveryNms: aD,
        checkoutEveryNth: cD,
        blockClass: mD = "rr-block",
        blockSelector: kD = null,
        ignoreClass: TD = "rr-ignore",
        ignoreSelector: vD = null,
        maskTextClass: nD = "rr-mask",
        maskTextSelector: sD = null,
        inlineStylesheet: ID = !0,
        maskAllInputs: uD,
        maskInputOptions: yD,
        slimDOMOptions: SD,
        maskInputFn: CD,
        maskTextFn: FD,
        hooks: jD,
        packFn: VD,
        sampling: eD = {},
        dataURLOptions: bD = {},
        mousemoveWait: WD,
        recordDOM: wD = !0,
        recordCanvas: MD = !1,
        recordCrossOriginIframes: AD = !1,
        recordAfter: PD = ("DOMContentLoaded" === DD.recordAfter ? DD.recordAfter : "load"),
        userTriggeredOnInput: GD = !1,
        collectFonts: tD = !1,
        inlineImages: KD = !1,
        plugins: HD,
        keepIframeSrcFn: QD = () => !1,
        ignoreCSSAttributes: rD = new Set([]),
        errorHandler: qD
      } = DD;
      fT = qD;
      const BD = !AD || window.parent === window;
      let JD = !1;
      if (!BD) try {
        window.parent.document && (JD = !1)
      } catch (pD) {
        JD = !0
      }
      if (BD && !ED) throw new Error("emit function is required");
      if (!BD && !JD) return () => {};
      void 0 !== WD && void 0 === eD.mousemove && (eD.mousemove = WD), Kv.reset();
      const RD = !0 === uD ? {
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
        } : void 0 !== yD ? yD : {
          password: !0
        },
        XD = vE(SD);
      let oD;
      CT();
      let LD = 0;
      const xD = DD => {
        for (const ED of HD || []) ED.eventProcessor && (DD = ED.eventProcessor(DD));
        return VD && !JD && (DD = VD(DD)), DD
      };
      Pv = (DD, mD) => {
        var kD;
        const TD = DD;
        if (TD.timestamp = Zk(), !(null == (kD = hT[0]) ? void 0 : kD.isFrozen()) || TD.type === HT.FullSnapshot || TD.type === HT.IncrementalSnapshot && TD.data.source === QT.Mutation || hT.forEach((DD => DD.unfreeze())), BD) null == ED || ED(xD(TD), mD);
        else if (JD) {
          const DD = {
            type: "rrweb",
            event: xD(TD),
            origin: window.location.origin,
            isCheckout: mD
          };
          window.parent.postMessage(DD, "*")
        }
        if (TD.type === HT.FullSnapshot) oD = TD, LD = 0;
        else if (TD.type === HT.IncrementalSnapshot) {
          if (TD.data.source === QT.Mutation && TD.data.isAttachIframe) return;
          LD++;
          const DD = cD && LD >= cD,
            ED = aD && TD.timestamp - oD.timestamp > aD;
          (DD || ED) && Nv(!0)
        }
      };
      const iD = DD => {
          Pv({
            type: HT.IncrementalSnapshot,
            data: {
              source: QT.Mutation,
              ...DD
            }
          })
        },
        zD = DD => Pv({
          type: HT.IncrementalSnapshot,
          data: {
            source: QT.Scroll,
            ...DD
          }
        }),
        fD = DD => Pv({
          type: HT.IncrementalSnapshot,
          data: {
            source: QT.CanvasMutation,
            ...DD
          }
        }),
        lD = new Mv({
          mutationCb: iD,
          adoptedStyleSheetCb: DD => Pv({
            type: HT.IncrementalSnapshot,
            data: {
              source: QT.AdoptedStyleSheet,
              ...DD
            }
          })
        }),
        hD = new Tv({
          mirror: Kv,
          mutationCb: iD,
          stylesheetManager: lD,
          recordCrossOriginIframes: AD,
          wrappedEmit: Pv
        });
      for (const ND of HD || []) ND.getMirror && ND.getMirror({
        nodeMirror: Kv,
        crossOriginIframeMirror: hD.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: hD.crossOriginIframeStyleMirror
      });
      const YD = new Av;
      Gv = new wv({
        recordCanvas: MD,
        mutationCb: fD,
        win: window,
        blockClass: mD,
        blockSelector: kD,
        mirror: Kv,
        sampling: eD.canvas,
        dataURLOptions: bD
      });
      const UD = new vv({
        mutationCb: iD,
        scrollCb: zD,
        bypassOptions: {
          blockClass: mD,
          blockSelector: kD,
          maskTextClass: nD,
          maskTextSelector: sD,
          inlineStylesheet: ID,
          maskInputOptions: RD,
          dataURLOptions: bD,
          maskTextFn: FD,
          maskInputFn: CD,
          recordCanvas: MD,
          inlineImages: KD,
          sampling: eD,
          slimDOMOptions: XD,
          iframeManager: hD,
          stylesheetManager: lD,
          canvasManager: Gv,
          keepIframeSrcFn: QD,
          processedNodeManager: YD
        },
        mirror: Kv
      });
      Nv = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!wD) return;
        Pv({
          type: HT.Meta,
          data: {
            href: window.location.href,
            width: vT(),
            height: TT()
          }
        }, DD), lD.reset(), UD.init(), hT.forEach((DD => DD.lock()));
        const ED = function(DD, ED) {
          const {
            mirror: aD = new ND,
            blockClass: cD = "rr-block",
            blockSelector: mD = null,
            maskTextClass: kD = "rr-mask",
            maskTextSelector: TD = null,
            inlineStylesheet: vD = !0,
            inlineImages: nD = !1,
            recordCanvas: sD = !1,
            maskAllInputs: ID = !1,
            maskTextFn: uD,
            maskInputFn: yD,
            slimDOM: SD = !1,
            dataURLOptions: CD,
            preserveWhiteSpace: FD,
            onSerialize: jD,
            onIframeLoad: VD,
            iframeLoadTimeout: eD,
            onStylesheetLoad: bD,
            stylesheetLoadTimeout: WD,
            keepIframeSrcFn: wD = () => !1
          } = ED;
          return nE(DD, {
            doc: DD,
            mirror: aD,
            blockClass: cD,
            blockSelector: mD,
            maskTextClass: kD,
            maskTextSelector: TD,
            skipChild: !1,
            inlineStylesheet: vD,
            maskInputOptions: !0 === ID ? {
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
            } : !1 === ID ? {
              password: !0
            } : ID,
            maskTextFn: uD,
            maskInputFn: yD,
            slimDOMOptions: vE(SD),
            dataURLOptions: CD,
            inlineImages: nD,
            recordCanvas: sD,
            preserveWhiteSpace: FD,
            onSerialize: jD,
            onIframeLoad: VD,
            iframeLoadTimeout: eD,
            onStylesheetLoad: bD,
            stylesheetLoadTimeout: WD,
            keepIframeSrcFn: wD,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Kv,
          blockClass: mD,
          blockSelector: kD,
          maskTextClass: nD,
          maskTextSelector: sD,
          inlineStylesheet: ID,
          maskAllInputs: RD,
          maskTextFn: FD,
          maskInputFn: CD,
          slimDOM: XD,
          dataURLOptions: bD,
          recordCanvas: MD,
          inlineImages: KD,
          onSerialize: DD => {
            VT(DD, Kv) && hD.addIframe(DD), eT(DD, Kv) && lD.trackLinkElement(DD), WT(DD) && UD.addShadowRoot(dk.shadowRoot(DD), document)
          },
          onIframeLoad: (DD, ED) => {
            hD.attachIframe(DD, ED), UD.observeAttachShadow(DD)
          },
          onStylesheetLoad: (DD, ED) => {
            lD.attachLinkElement(DD, ED)
          },
          keepIframeSrcFn: QD
        });
        if (!ED) return console.warn("Failed to snapshot the document");
        Pv({
          type: HT.FullSnapshot,
          data: {
            node: ED,
            initialOffset: kT(window)
          }
        }, DD), hT.forEach((DD => DD.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && lD.adoptStyleSheets(document.adoptedStyleSheets, Kv.getId(document))
      };
      try {
        const DD = [],
          ED = DD => {
            var ED;
            return lT(av)({
              mutationCb: iD,
              mousemoveCb: (DD, ED) => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: ED,
                  positions: DD
                }
              }),
              mouseInteractionCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.MouseInteraction,
                  ...DD
                }
              }),
              scrollCb: zD,
              viewportResizeCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.ViewportResize,
                  ...DD
                }
              }),
              inputCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.Input,
                  ...DD
                }
              }),
              mediaInteractionCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.MediaInteraction,
                  ...DD
                }
              }),
              styleSheetRuleCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.StyleSheetRule,
                  ...DD
                }
              }),
              styleDeclarationCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.StyleDeclaration,
                  ...DD
                }
              }),
              canvasMutationCb: fD,
              fontCb: DD => Pv({
                type: HT.IncrementalSnapshot,
                data: {
                  source: QT.Font,
                  ...DD
                }
              }),
              selectionCb: DD => {
                Pv({
                  type: HT.IncrementalSnapshot,
                  data: {
                    source: QT.Selection,
                    ...DD
                  }
                })
              },
              customElementCb: DD => {
                Pv({
                  type: HT.IncrementalSnapshot,
                  data: {
                    source: QT.CustomElement,
                    ...DD
                  }
                })
              },
              blockClass: mD,
              ignoreClass: TD,
              ignoreSelector: vD,
              maskTextClass: nD,
              maskTextSelector: sD,
              maskInputOptions: RD,
              inlineStylesheet: ID,
              sampling: eD,
              recordDOM: wD,
              recordCanvas: MD,
              inlineImages: KD,
              userTriggeredOnInput: GD,
              collectFonts: tD,
              doc: DD,
              maskInputFn: CD,
              maskTextFn: FD,
              keepIframeSrcFn: QD,
              blockSelector: kD,
              slimDOMOptions: XD,
              dataURLOptions: bD,
              mirror: Kv,
              iframeManager: hD,
              stylesheetManager: lD,
              shadowDomManager: UD,
              processedNodeManager: YD,
              canvasManager: Gv,
              ignoreCSSAttributes: rD,
              plugins: (null == (ED = null == HD ? void 0 : HD.filter((DD => DD.observer))) ? void 0 : ED.map((DD => ({
                observer: DD.observer,
                options: DD.options,
                callback: ED => Pv({
                  type: HT.Plugin,
                  data: {
                    plugin: DD.name,
                    payload: ED
                  }
                })
              })))) || []
            }, jD)
          };
        hD.addLoadListener((aD => {
          try {
            DD.push(ED(aD.contentDocument))
          } catch (cD) {
            console.warn(cD)
          }
        }));
        const aD = () => {
          Nv(), DD.push(ED(document)), tv = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? aD() : (DD.push(DT("DOMContentLoaded", (() => {
          Pv({
            type: HT.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === PD && aD()
        }))), DD.push(DT("load", (() => {
          Pv({
            type: HT.Load,
            data: {}
          }), "load" === PD && aD()
        }), window))), () => {
          DD.forEach((DD => {
            try {
              DD()
            } catch (ED) {
              String(ED).toLowerCase().includes("cross-origin") || console.warn(ED)
            }
          })), YD.destroy(), tv = !1, fT = void 0
        }
      } catch (gD) {
        console.warn(gD)
      }
    }

    function Qv() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in ED.documentElement.style && !0 !== DD.__forceSmoothScrollPolyfill__) return;
      const aD = DD.HTMLElement || DD.Element,
        cD = {
          scroll: DD.scroll || DD.scrollTo,
          scrollBy: DD.scrollBy,
          elementScroll: aD.prototype.scroll || vD,
          scrollIntoView: aD.prototype.scrollIntoView
        },
        mD = DD.performance && DD.performance.now ? DD.performance.now.bind(DD.performance) : Date.now;
      const kD = (TD = DD.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(TD) ? 1 : 0);
      var TD;

      function vD(DD, ED) {
        this.scrollLeft = DD, this.scrollTop = ED
      }

      function nD(DD) {
        if (null === DD || "object" !== typeof DD || void 0 === DD.behavior || "auto" === DD.behavior || "instant" === DD.behavior) return !0;
        if ("object" === typeof DD && "smooth" === DD.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + DD.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function sD(DD, ED) {
        return "Y" === ED ? DD.clientHeight + kD < DD.scrollHeight : "X" === ED ? DD.clientWidth + kD < DD.scrollWidth : void 0
      }

      function ID(ED, aD) {
        const cD = DD.getComputedStyle(ED, null)["overflow" + aD];
        return "auto" === cD || "scroll" === cD
      }

      function uD(DD) {
        const ED = sD(DD, "Y") && ID(DD, "Y"),
          aD = sD(DD, "X") && ID(DD, "X");
        return ED || aD
      }

      function yD(ED) {
        let aD, cD, kD, TD = (mD() - ED.startTime) / 468;
        var vD;
        TD = TD > 1 ? 1 : TD, vD = TD, aD = .5 * (1 - Math.cos(Math.PI * vD)), cD = ED.startX + (ED.x - ED.startX) * aD, kD = ED.startY + (ED.y - ED.startY) * aD, ED.method.call(ED.scrollable, cD, kD), cD === ED.x && kD === ED.y || DD.requestAnimationFrame(yD.bind(DD, ED))
      }

      function SD(aD, kD, TD) {
        let nD, sD, ID, uD;
        const SD = mD();
        aD === ED.body ? (nD = DD, sD = DD.scrollX || DD.pageXOffset, ID = DD.scrollY || DD.pageYOffset, uD = cD.scroll) : (nD = aD, sD = aD.scrollLeft, ID = aD.scrollTop, uD = vD), yD({
          scrollable: nD,
          method: uD,
          startTime: SD,
          startX: sD,
          startY: ID,
          x: kD,
          y: TD
        })
      }
      DD.scroll = DD.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== nD(arguments[0]) ? SD.call(DD, ED.body, void 0 !== arguments[0].left ? ~~arguments[0].left : DD.scrollX || DD.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : DD.scrollY || DD.pageYOffset) : cD.scroll.call(DD, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : DD.scrollX || DD.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : DD.scrollY || DD.pageYOffset))
      }, DD.scrollBy = function() {
        void 0 !== arguments[0] && (nD(arguments[0]) ? cD.scrollBy.call(DD, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : SD.call(DD, ED.body, ~~arguments[0].left + (DD.scrollX || DD.pageXOffset), ~~arguments[0].top + (DD.scrollY || DD.pageYOffset)))
      }, aD.prototype.scroll = aD.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === nD(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void cD.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const DD = arguments[0].left,
          ED = arguments[0].top;
        SD.call(this, this, "undefined" === typeof DD ? this.scrollLeft : ~~DD, "undefined" === typeof ED ? this.scrollTop : ~~ED)
      }, aD.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== nD(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : cD.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, aD.prototype.scrollIntoView = function() {
        if (!0 === nD(arguments[0])) return void cD.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const aD = function(DD) {
            for (; DD !== ED.body && !1 === uD(DD);) DD = DD.parentNode || DD.host;
            return DD
          }(this),
          mD = aD.getBoundingClientRect(),
          kD = this.getBoundingClientRect();
        aD !== ED.body ? (SD.call(this, aD, aD.scrollLeft + kD.left - mD.left, aD.scrollTop + kD.top - mD.top), "fixed" !== DD.getComputedStyle(aD).position && DD.scrollBy({
          left: mD.left,
          top: mD.top,
          behavior: "smooth"
        })) : DD.scrollBy({
          left: kD.left,
          top: kD.top,
          behavior: "smooth"
        })
      }
    }
    Hv.addCustomEvent = (DD, ED) => {
      if (!tv) throw new Error("please add custom event after start recording");
      Pv({
        type: HT.Custom,
        data: {
          tag: DD,
          payload: ED
        }
      })
    }, Hv.freezePage = () => {
      hT.forEach((DD => DD.freeze()))
    }, Hv.takeFullSnapshot = DD => {
      if (!tv) throw new Error("please take full snapshot after start recording");
      Nv(DD)
    }, Hv.mirror = Kv;
    class rv {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ED = arguments.length > 1 ? arguments[1] : void 0;
        kD(this, "timeOffset", 0), kD(this, "speed"), kD(this, "actions"), kD(this, "raf", null), kD(this, "lastTimestamp"), this.actions = DD, this.speed = ED.speed
      }
      addAction(DD) {
        const ED = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= DD.delay) this.actions.push(DD);
        else {
          const ED = this.findActionIndex(DD);
          this.actions.splice(ED, 0, DD)
        }
        ED && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const DD = performance.now();
        for (this.timeOffset += (DD - this.lastTimestamp) * this.speed, this.lastTimestamp = DD; this.actions.length;) {
          const DD = this.actions[0];
          if (!(this.timeOffset >= DD.delay)) break;
          this.actions.shift(), DD.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(DD) {
        this.speed = DD
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(DD) {
        let ED = 0,
          aD = this.actions.length - 1;
        for (; ED <= aD;) {
          const cD = Math.floor((ED + aD) / 2);
          if (this.actions[cD].delay < DD.delay) ED = cD + 1;
          else {
            if (!(this.actions[cD].delay > DD.delay)) return cD + 1;
            aD = cD - 1
          }
        }
        return ED
      }
    }

    function qv(DD, ED) {
      if (DD.type === HT.IncrementalSnapshot && DD.data.source === QT.MouseMove && DD.data.positions && DD.data.positions.length) {
        const aD = DD.data.positions[0].timeOffset,
          cD = DD.timestamp + aD;
        return DD.delay = cD - ED, cD - ED
      }
      return DD.delay = DD.timestamp - ED, DD.delay
    }

    function Bv(DD, ED) {
      var aD = "function" == typeof Symbol && DD[Symbol.iterator];
      if (!aD) return DD;
      var cD, mD, kD = aD.call(DD),
        TD = [];
      try {
        for (;
          (void 0 === ED || ED-- > 0) && !(cD = kD.next()).done;) TD.push(cD.value)
      } catch (vD) {
        mD = {
          error: vD
        }
      } finally {
        try {
          cD && !cD.done && (aD = kD.return) && aD.call(kD)
        } finally {
          if (mD) throw mD.error
        }
      }
      return TD
    }
    var Jv, Rv;
    (Rv = Jv || (Jv = {}))[Rv.NotStarted = 0] = "NotStarted", Rv[Rv.Running = 1] = "Running", Rv[Rv.Stopped = 2] = "Stopped";
    var Xv = {
      type: "xstate.init"
    };

    function ov(DD) {
      return void 0 === DD ? [] : [].concat(DD)
    }

    function Lv(DD) {
      return {
        type: "xstate.assign",
        assignment: DD
      }
    }

    function xv(DD, ED) {
      return "string" == typeof(DD = "string" == typeof DD && ED && ED[DD] ? ED[DD] : DD) ? {
        type: DD
      } : "function" == typeof DD ? {
        type: DD.name,
        exec: DD
      } : DD
    }

    function iv(DD) {
      return function(ED) {
        return DD === ED
      }
    }

    function zv(DD) {
      return "string" == typeof DD ? {
        type: DD
      } : DD
    }

    function fv(DD, ED) {
      return {
        value: DD,
        context: ED,
        actions: [],
        changed: !1,
        matches: iv(DD)
      }
    }

    function lv(DD, ED, aD) {
      var cD = ED,
        mD = !1;
      return [DD.filter((function(DD) {
        if ("xstate.assign" === DD.type) {
          mD = !0;
          var ED = Object.assign({}, cD);
          return "function" == typeof DD.assignment ? ED = DD.assignment(cD, aD) : Object.keys(DD.assignment).forEach((function(mD) {
            ED[mD] = "function" == typeof DD.assignment[mD] ? DD.assignment[mD](cD, aD) : DD.assignment[mD]
          })), cD = ED, !1
        }
        return !0
      })), cD, mD]
    }

    function hv(DD, ED) {
      void 0 === ED && (ED = {});
      var aD = Bv(lv(ov(DD.states[DD.initial].entry).map((function(DD) {
          return xv(DD, ED.actions)
        })), DD.context, Xv), 2),
        cD = aD[0],
        mD = aD[1],
        kD = {
          config: DD,
          _options: ED,
          initialState: {
            value: DD.initial,
            actions: cD,
            context: mD,
            matches: iv(DD.initial)
          },
          transition: function(ED, aD) {
            var cD, mD, TD = "string" == typeof ED ? {
                value: ED,
                context: DD.context
              } : ED,
              vD = TD.value,
              nD = TD.context,
              sD = zv(aD),
              ID = DD.states[vD];
            if (ID.on) {
              var uD = ov(ID.on[sD.type]);
              try {
                for (var yD = function(DD) {
                    var ED = "function" == typeof Symbol && Symbol.iterator,
                      aD = ED && DD[ED],
                      cD = 0;
                    if (aD) return aD.call(DD);
                    if (DD && "number" == typeof DD.length) return {
                      next: function() {
                        return DD && cD >= DD.length && (DD = void 0), {
                          value: DD && DD[cD++],
                          done: !DD
                        }
                      }
                    };
                    throw new TypeError(ED ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(uD), SD = yD.next(); !SD.done; SD = yD.next()) {
                  var CD = SD.value;
                  if (void 0 === CD) return fv(vD, nD);
                  var FD = "string" == typeof CD ? {
                      target: CD
                    } : CD,
                    jD = FD.target,
                    VD = FD.actions,
                    eD = void 0 === VD ? [] : VD,
                    bD = FD.cond,
                    WD = void 0 === bD ? function() {
                      return !0
                    } : bD,
                    wD = void 0 === jD,
                    MD = null != jD ? jD : vD,
                    AD = DD.states[MD];
                  if (WD(nD, sD)) {
                    var PD = Bv(lv((wD ? ov(eD) : [].concat(ID.exit, eD, AD.entry).filter((function(DD) {
                        return DD
                      }))).map((function(DD) {
                        return xv(DD, kD._options.actions)
                      })), nD, sD), 3),
                      ND = PD[0],
                      GD = PD[1],
                      tD = PD[2],
                      KD = null != jD ? jD : vD;
                    return {
                      value: KD,
                      context: GD,
                      actions: ND,
                      changed: jD !== vD || ND.length > 0 || tD,
                      matches: iv(KD)
                    }
                  }
                }
              } catch (Rv) {
                cD = {
                  error: Rv
                }
              } finally {
                try {
                  SD && !SD.done && (mD = yD.return) && mD.call(yD)
                } finally {
                  if (cD) throw cD.error
                }
              }
            }
            return fv(vD, nD)
          }
        };
      return kD
    }
    var Yv = function(DD, ED) {
      return DD.actions.forEach((function(aD) {
        var cD = aD.exec;
        return cD && cD(DD.context, ED)
      }))
    };

    function Uv(DD) {
      var ED = DD.initialState,
        aD = Jv.NotStarted,
        cD = new Set,
        mD = {
          _machine: DD,
          send: function(mD) {
            aD === Jv.Running && (ED = DD.transition(ED, mD), Yv(ED, zv(mD)), cD.forEach((function(DD) {
              return DD(ED)
            })))
          },
          subscribe: function(DD) {
            return cD.add(DD), DD(ED), {
              unsubscribe: function() {
                return cD.delete(DD)
              }
            }
          },
          start: function(cD) {
            if (cD) {
              var kD = "object" == typeof cD ? cD : {
                context: DD.config.context,
                value: cD
              };
              ED = {
                value: kD.value,
                actions: [],
                context: kD.context,
                matches: iv(kD.value)
              }
            }
            return aD = Jv.Running, Yv(ED, Xv), mD
          },
          stop: function() {
            return aD = Jv.Stopped, cD.clear(), mD
          },
          get state() {
            return ED
          },
          get status() {
            return aD
          }
        };
      return mD
    }

    function pv(DD, ED) {
      let {
        getCastFn: aD,
        applyEventsSynchronously: cD,
        emitter: mD
      } = ED;
      return Uv(hv({
        id: "player",
        context: DD,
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
          castEvent: Lv({
            lastPlayedEvent: (DD, ED) => "CAST_EVENT" === ED.type ? ED.payload.event : DD.lastPlayedEvent
          }),
          recordTimeOffset: Lv(((DD, ED) => {
            let aD = DD.timeOffset;
            return "payload" in ED && "timeOffset" in ED.payload && (aD = ED.payload.timeOffset), {
              ...DD,
              timeOffset: aD,
              baselineTime: DD.events[0].timestamp + aD
            }
          })),
          play(DD) {
            var ED;
            const {
              timer: kD,
              events: TD,
              baselineTime: vD,
              lastPlayedEvent: nD
            } = DD;
            kD.clear();
            for (const aD of TD) qv(aD, vD);
            const sD = function(DD, ED) {
              for (let aD = DD.length - 1; aD >= 0; aD--) {
                const cD = DD[aD];
                if (cD.type === HT.Meta && cD.timestamp <= ED) return DD.slice(aD)
              }
              return DD
            }(TD, vD);
            let ID = null == nD ? void 0 : nD.timestamp;
            (null == nD ? void 0 : nD.type) === HT.IncrementalSnapshot && nD.data.source === QT.MouseMove && (ID = nD.timestamp + (null == (ED = nD.data.positions[0]) ? void 0 : ED.timeOffset)), vD < (ID || 0) && mD.emit(RT.PlayBack);
            const uD = new Array;
            for (const cD of sD)
              if (!(ID && ID < vD && (cD.timestamp <= ID || cD === nD)))
                if (cD.timestamp < vD) uD.push(cD);
                else {
                  const DD = aD(cD, !1);
                  kD.addAction({
                    doAction: () => {
                      DD()
                    },
                    delay: cD.delay
                  })
                } cD(uD), mD.emit(RT.Flush), kD.start()
          },
          pause(DD) {
            DD.timer.clear()
          },
          resetLastPlayedEvent: Lv((DD => ({
            ...DD,
            lastPlayedEvent: null
          }))),
          startLive: Lv({
            baselineTime: (DD, ED) => (DD.timer.start(), "TO_LIVE" === ED.type && ED.payload.baselineTime ? ED.payload.baselineTime : Date.now())
          }),
          addEvent: Lv(((DD, ED) => {
            const {
              baselineTime: cD,
              timer: mD,
              events: kD
            } = DD;
            if ("ADD_EVENT" === ED.type) {
              const {
                event: DD
              } = ED.payload;
              qv(DD, cD);
              let TD = kD.length - 1;
              if (!kD[TD] || kD[TD].timestamp <= DD.timestamp) kD.push(DD);
              else {
                let ED = -1,
                  aD = 0;
                for (; aD <= TD;) {
                  const ED = Math.floor((aD + TD) / 2);
                  kD[ED].timestamp <= DD.timestamp ? aD = ED + 1 : TD = ED - 1
                } - 1 === ED && (ED = aD), kD.splice(ED, 0, DD)
              }
              const vD = DD.timestamp < cD,
                nD = aD(DD, vD);
              vD ? nD() : mD.isActive() && mD.addAction({
                doAction: () => {
                  nD()
                },
                delay: DD.delay
              })
            }
            return {
              ...DD,
              events: kD
            }
          }))
        }
      }))
    }
    const gv = new Map;

    function Zv(DD, ED) {
      let aD = gv.get(DD);
      return aD || (aD = new Map, gv.set(DD, aD)), aD.has(ED) || aD.set(ED, []), aD.get(ED)
    }

    function Ov(DD, ED, aD) {
      return async cD => {
        if (cD && "object" === typeof cD && "rr_type" in cD) {
          if (aD && (aD.isUnchanged = !1), "ImageBitmap" === cD.rr_type && "args" in cD) {
            const mD = await Ov(DD, ED, aD)(cD.args);
            return await createImageBitmap.apply(null, mD)
          }
          if ("index" in cD) {
            if (aD || null === ED) return cD;
            const {
              rr_type: DD,
              index: mD
            } = cD;
            return Zv(ED, DD)[mD]
          }
          if ("args" in cD) {
            const {
              rr_type: mD,
              args: kD
            } = cD;
            return new(0, window[mD])(...await Promise.all(kD.map(Ov(DD, ED, aD))))
          }
          if ("base64" in cD) return function(DD) {
            var ED, aD, cD, mD, kD, TD = .75 * DD.length,
              vD = DD.length,
              nD = 0;
            "=" === DD[DD.length - 1] && (TD--, "=" === DD[DD.length - 2] && TD--);
            var sD = new ArrayBuffer(TD),
              ID = new Uint8Array(sD);
            for (ED = 0; ED < vD; ED += 4) aD = sv[DD.charCodeAt(ED)], cD = sv[DD.charCodeAt(ED + 1)], mD = sv[DD.charCodeAt(ED + 2)], kD = sv[DD.charCodeAt(ED + 3)], ID[nD++] = aD << 2 | cD >> 4, ID[nD++] = (15 & cD) << 4 | mD >> 2, ID[nD++] = (3 & mD) << 6 | 63 & kD;
            return sD
          }(cD.base64);
          if ("src" in cD) {
            const ED = DD.get(cD.src);
            if (ED) return ED;
            {
              const ED = new Image;
              return ED.src = cD.src, DD.set(cD.src, ED), ED
            }
          }
          if ("data" in cD && "Blob" === cD.rr_type) {
            const mD = await Promise.all(cD.data.map(Ov(DD, ED, aD)));
            return new Blob(mD, {
              type: cD.type
            })
          }
        } else if (Array.isArray(cD)) {
          return await Promise.all(cD.map(Ov(DD, ED, aD)))
        }
        return cD
      }
    }
    const dv = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Dn(DD) {
      let {
        mutation: ED,
        target: aD,
        type: cD,
        imageMap: mD,
        errorHandler: kD
      } = DD;
      try {
        const DD = function(DD, ED) {
          try {
            return ED === BT.WebGL ? DD.getContext("webgl") || DD.getContext("experimental-webgl") : DD.getContext("webgl2")
          } catch (aD) {
            return null
          }
        }(aD, cD);
        if (!DD) return;
        if (ED.setter) return void(DD[ED.property] = ED.args[0]);
        const kD = DD[ED.property],
          TD = await Promise.all(ED.args.map(Ov(mD, DD)));
        ! function(DD, ED) {
          if (!(null == ED ? void 0 : ED.constructor)) return;
          const {
            name: aD
          } = ED.constructor;
          if (!dv.includes(aD)) return;
          const cD = Zv(DD, aD);
          cD.includes(ED) || cD.push(ED)
        }(DD, kD.apply(DD, TD))
      } catch (TD) {
        kD(ED, TD)
      }
    }
    async function En(DD) {
      let {
        event: ED,
        mutation: aD,
        target: cD,
        imageMap: mD,
        canvasEventMap: kD,
        errorHandler: TD
      } = DD;
      try {
        const DD = kD.get(ED) || aD,
          vD = "commands" in DD ? DD.commands : [DD];
        if ([BT.WebGL, BT.WebGL2].includes(aD.type)) {
          for (let DD = 0; DD < vD.length; DD++) {
            const ED = vD[DD];
            await Dn({
              mutation: ED,
              type: aD.type,
              target: cD,
              imageMap: mD,
              errorHandler: TD
            })
          }
          return
        }
        await async function(DD) {
          let {
            event: ED,
            mutations: aD,
            target: cD,
            imageMap: mD,
            errorHandler: kD
          } = DD;
          const TD = cD.getContext("2d");
          if (!TD) return void kD(aD[0], new Error("Canvas context is null"));
          const vD = aD.map((async DD => Promise.all(DD.args.map(Ov(mD, TD)))));
          (await Promise.all(vD)).forEach(((DD, cD) => {
            const vD = aD[cD];
            try {
              if (vD.setter) return void(TD[vD.property] = vD.args[0]);
              const aD = TD[vD.property];
              "drawImage" === vD.property && "string" === typeof vD.args[0] ? (mD.get(ED), aD.apply(TD, vD.args)) : aD.apply(TD, DD)
            } catch (nD) {
              kD(vD, nD)
            }
          }))
        }({
          event: ED,
          mutations: vD,
          target: cD,
          imageMap: mD,
          errorHandler: TD
        })
      } catch (vD) {
        TD(aD, vD)
      }
    }
    class an {
      constructor(DD) {
        kD(this, "mediaMap", new Map), kD(this, "warn"), kD(this, "service"), kD(this, "speedService"), kD(this, "emitter"), kD(this, "getCurrentTime"), kD(this, "metadataCallbackMap", new Map), this.warn = DD.warn, this.service = DD.service, this.speedService = DD.speedService, this.emitter = DD.emitter, this.getCurrentTime = DD.getCurrentTime, this.emitter.on(RT.Start, this.start.bind(this)), this.emitter.on(RT.SkipStart, this.start.bind(this)), this.emitter.on(RT.Pause, this.pause.bind(this)), this.emitter.on(RT.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((ED, aD) => {
          this.syncTargetWithState(aD), DD.pause && aD.pause()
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
      seekTo(DD) {
        let {
          time: ED,
          target: aD,
          mediaState: cD
        } = DD;
        if (cD.isPlaying) {
          const DD = (ED - cD.lastInteractionTimeOffset) / 1e3 * cD.playbackRate,
            mD = "duration" in aD && aD.duration;
          if (Number.isNaN(mD)) return void this.waitForMetadata(aD);
          let kD = cD.currentTimeAtLastInteraction + DD;
          aD.loop && !1 !== mD && (kD %= mD), aD.currentTime = kD
        } else aD.pause(), aD.currentTime = cD.currentTimeAtLastInteraction
      }
      waitForMetadata(DD) {
        if (this.metadataCallbackMap.has(DD)) return;
        if (!("addEventListener" in DD)) return;
        const ED = () => {
          this.metadataCallbackMap.delete(DD);
          const ED = this.mediaMap.get(DD);
          ED && this.seekTo({
            time: this.getCurrentTime(),
            target: DD,
            mediaState: ED
          })
        };
        this.metadataCallbackMap.set(DD, ED), DD.addEventListener("loadedmetadata", ED, {
          once: !0
        })
      }
      getMediaStateFromMutation(DD) {
        let {
          target: ED,
          timeOffset: aD,
          mutation: cD
        } = DD;
        const mD = this.mediaMap.get(ED),
          {
            type: kD,
            playbackRate: TD,
            currentTime: vD,
            muted: nD,
            volume: sD,
            loop: ID
          } = cD;
        return {
          isPlaying: kD === JT.Play || kD !== JT.Pause && ((null == mD ? void 0 : mD.isPlaying) || null !== ED.getAttribute("autoplay")),
          currentTimeAtLastInteraction: vD ?? (null == mD ? void 0 : mD.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: aD,
          playbackRate: TD ?? (null == mD ? void 0 : mD.playbackRate) ?? 1,
          volume: sD ?? (null == mD ? void 0 : mD.volume) ?? 1,
          muted: nD ?? (null == mD ? void 0 : mD.muted) ?? null === ED.getAttribute("muted"),
          loop: ID ?? (null == mD ? void 0 : mD.loop) ?? null === ED.getAttribute("loop")
        }
      }
      syncTargetWithState(DD) {
        const ED = this.mediaMap.get(DD);
        if (!ED) return;
        const {
          muted: aD,
          loop: cD,
          volume: mD,
          isPlaying: kD
        } = ED, TD = this.service.state.matches("paused"), vD = ED.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: DD,
            mediaState: ED
          }), DD.volume !== mD && (DD.volume = mD), DD.muted = aD, DD.loop = cD, DD.playbackRate !== vD && (DD.playbackRate = vD), kD && !TD ? DD.play() : DD.pause()
        } catch (nD) {
          this.warn(`Failed to replay media interactions: ${nD.message||nD}`)
        }
      }
      addMediaElements(DD, ED, aD) {
        if (!["AUDIO", "VIDEO"].includes(DD.nodeName)) return;
        const cD = DD,
          mD = aD.getMeta(cD);
        if (!mD || !("attributes" in mD)) return;
        const kD = this.service.state.matches("paused"),
          TD = mD.attributes;
        let vD = !1;
        vD = TD.rr_mediaState ? "played" === TD.rr_mediaState : null !== cD.getAttribute("autoplay"), vD && kD && cD.pause();
        let nD = 1;
        "number" === typeof TD.rr_mediaPlaybackRate && (nD = TD.rr_mediaPlaybackRate);
        let sD = !1;
        sD = "boolean" === typeof TD.rr_mediaMuted ? TD.rr_mediaMuted : null !== cD.getAttribute("muted");
        let ID = !1;
        ID = "boolean" === typeof TD.rr_mediaLoop ? TD.rr_mediaLoop : null !== cD.getAttribute("loop");
        let uD = 1;
        "number" === typeof TD.rr_mediaVolume && (uD = TD.rr_mediaVolume);
        let yD = 0;
        "number" === typeof TD.rr_mediaCurrentTime && (yD = TD.rr_mediaCurrentTime), this.mediaMap.set(cD, {
          isPlaying: vD,
          currentTimeAtLastInteraction: yD,
          lastInteractionTimeOffset: ED,
          playbackRate: nD,
          volume: uD,
          muted: sD,
          loop: ID
        }), this.syncTargetWithState(cD)
      }
      mediaMutation(DD) {
        let {
          target: ED,
          timeOffset: aD,
          mutation: cD
        } = DD;
        this.mediaMap.set(ED, this.getMediaStateFromMutation({
          target: ED,
          timeOffset: aD,
          mutation: cD
        })), this.syncTargetWithState(ED)
      }
      isSupportedMediaElement(DD) {
        return ["AUDIO", "VIDEO"].includes(DD.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function cn(DD, ED) {
      if ("DIALOG" !== DD.nodeName || DD instanceof Ek) return;
      const aD = DD,
        cD = aD.open,
        mD = cD && aD.matches("dialog:modal"),
        kD = aD.getAttribute("rr_open_mode"),
        TD = "string" === typeof(null == ED ? void 0 : ED.attributes.open) || "string" === typeof aD.getAttribute("open"),
        vD = "modal" === kD;
      cD && !(mD && "non-modal" === kD || !mD && vD) || (aD.isConnected ? (cD && aD.close(), TD && (vD ? aD.showModal() : aD.show())) : console.warn("dialog is not attached to the dom", aD))
    }

    function mn(DD, ED) {
      if ("DIALOG" !== DD.nodeName || DD instanceof Ek) return;
      const aD = DD;
      aD.isConnected ? null === ED.attributes.open && (aD.removeAttribute("open"), aD.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", aD)
    }
    const kn = function(DD) {
        return {
          all: DD = DD || new Map,
          on: function(ED, aD) {
            var cD = DD.get(ED);
            cD ? cD.push(aD) : DD.set(ED, [aD])
          },
          off: function(ED, aD) {
            var cD = DD.get(ED);
            cD && (aD ? cD.splice(cD.indexOf(aD) >>> 0, 1) : DD.set(ED, []))
          },
          emit: function(ED, aD) {
            var cD = DD.get(ED);
            cD && cD.slice().map((function(DD) {
              DD(aD)
            })), (cD = DD.get("*")) && cD.slice().map((function(DD) {
              DD(ED, aD)
            }))
          }
        }
      },
      Tn = "[replayer]",
      vn = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function nn(DD) {
      return DD.type == HT.IncrementalSnapshot && (DD.data.source == QT.TouchMove || DD.data.source == QT.MouseInteraction && DD.data.type == rT.TouchStart)
    }
    class sn {
      constructor(DD, ED) {
        var aD = this;
        if (kD(this, "wrapper"), kD(this, "iframe"), kD(this, "UNSAFE_replayCanvas", !1), kD(this, "service"), kD(this, "speedService"), kD(this, "config"), kD(this, "usingVirtualDom", !1), kD(this, "virtualDom", new Ak), kD(this, "mouse"), kD(this, "mouseTail", null), kD(this, "tailPositions", []), kD(this, "emitter", kn()), kD(this, "nextUserInteractionEvent"), kD(this, "legacy_missingNodeRetryMap", {}), kD(this, "cache", Za()), kD(this, "imageMap", new Map), kD(this, "canvasEventMap", new Map), kD(this, "mirror", GD()), kD(this, "styleMirror", new PT), kD(this, "mediaManager"), kD(this, "firstFullSnapshot", null), kD(this, "newDocumentQueue", []), kD(this, "mousePos", null), kD(this, "touchActive", null), kD(this, "lastMouseDownEvent", null), kD(this, "lastHoveredRootNode"), kD(this, "lastSelectionData", null), kD(this, "constructedStyleMutations", []), kD(this, "adoptedStyleSheets", []), kD(this, "handleResize", (DD => {
            this.iframe.style.display = "inherit";
            for (const ED of [this.mouseTail, this.iframe]) ED && (ED.setAttribute("width", String(DD.width)), ED.setAttribute("height", String(DD.height)))
          })), kD(this, "applyEventsSynchronously", (DD => {
            for (const ED of DD) {
              switch (ED.type) {
                case HT.DomContentLoaded:
                case HT.Load:
                  continue;
                case HT.FullSnapshot:
                case HT.Meta:
                case HT.Plugin:
                case HT.IncrementalSnapshot:
              }
              this.getCastFn(ED, !0)()
            }
          })), kD(this, "getCastFn", (function(DD) {
            let ED, cD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (DD.type) {
              case HT.DomContentLoaded:
              case HT.Load:
                break;
              case HT.Custom:
                ED = () => {
                  aD.emitter.emit(RT.CustomEvent, DD)
                };
                break;
              case HT.Meta:
                ED = () => aD.emitter.emit(RT.Resize, {
                  width: DD.data.width,
                  height: DD.data.height
                });
                break;
              case HT.FullSnapshot:
                ED = () => {
                  var ED;
                  if (aD.firstFullSnapshot) {
                    if (aD.firstFullSnapshot === DD) return void(aD.firstFullSnapshot = !0)
                  } else aD.firstFullSnapshot = !0;
                  aD.mediaManager.reset(), aD.styleMirror.reset(), aD.rebuildFullSnapshot(DD, cD), null == (ED = aD.iframe.contentWindow) || ED.scrollTo(DD.data.initialOffset)
                };
                break;
              case HT.IncrementalSnapshot:
                ED = () => {
                  if (aD.applyIncremental(DD, cD), !cD && (DD === aD.nextUserInteractionEvent && (aD.nextUserInteractionEvent = null, aD.backToNormal()), aD.config.skipInactive && !aD.nextUserInteractionEvent)) {
                    for (const ED of aD.service.state.context.events)
                      if (!(ED.timestamp <= DD.timestamp) && aD.isUserInteraction(ED)) {
                        ED.delay - DD.delay > aD.config.inactivePeriodThreshold * aD.speedService.state.context.timer.speed && (aD.nextUserInteractionEvent = ED);
                        break
                      } if (aD.nextUserInteractionEvent) {
                      const ED = aD.nextUserInteractionEvent.delay - DD.delay,
                        cD = {
                          speed: Math.min(Math.round(ED / 5e3), aD.config.maxSpeed)
                        };
                      aD.speedService.send({
                        type: "FAST_FORWARD",
                        payload: cD
                      }), aD.emitter.emit(RT.SkipStart, cD)
                    }
                  }
                }
            }
            return () => {
              ED && ED();
              for (const ED of aD.config.plugins || []) ED.handler && ED.handler(DD, cD, {
                replayer: aD
              });
              aD.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: DD
                }
              });
              const mD = aD.service.state.context.events.length - 1;
              if (!aD.config.liveMode && DD === aD.service.state.context.events[mD]) {
                const ED = () => {
                  mD < aD.service.state.context.events.length - 1 || (aD.backToNormal(), aD.service.send("END"), aD.emitter.emit(RT.Finish))
                };
                let cD = 50;
                DD.type === HT.IncrementalSnapshot && DD.data.source === QT.MouseMove && DD.data.positions.length && (cD += Math.max(0, -DD.data.positions[0].timeOffset)), setTimeout(ED, cD)
              }
              aD.emitter.emit(RT.EventCast, DD)
            }
          })), !(null == ED ? void 0 : ED.liveMode) && DD.length < 2) throw new Error("Replayer need at least 2 events.");
        const cD = {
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
          mouseTail: vn,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, cD, ED), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(RT.Resize, this.handleResize), this.setupDom();
        for (const kD of this.config.plugins || []) kD.getMirror && kD.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(RT.Flush, (() => {
          if (this.usingVirtualDom) {
            const aD = {
              mirror: this.mirror,
              applyCanvas: (DD, ED, aD) => {
                En({
                  event: DD,
                  mutation: ED,
                  target: aD,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (DD, ED) => {
                DD.source === QT.StyleSheetRule ? this.applyStyleSheetRule(DD, ED) : DD.source === QT.StyleDeclaration && this.applyStyleDeclaration(DD, ED)
              },
              afterAppend: (DD, ED) => {
                for (const aD of this.config.plugins || []) aD.onBuild && aD.onBuild(DD, {
                  id: ED,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              ek(this.iframe.contentDocument, this.virtualDom, aD, this.virtualDom.mirror)
            } catch (DD) {
              this.warn(DD)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const DD in this.legacy_missingNodeRetryMap) try {
                const ED = this.legacy_missingNodeRetryMap[DD],
                  cD = Wk(ED.node, this.mirror, this.virtualDom.mirror);
                ek(cD, ED.node, aD, this.virtualDom.mirror), ED.node = cD
              } catch (ED) {
                this.warn(ED)
              }
            this.constructedStyleMutations.forEach((DD => {
              this.applyStyleSheetMutation(DD)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((DD => {
              this.applyAdoptedStyleSheet(DD)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [DD, ED] = this.lastMouseDownEvent;
            DD.dispatchEvent(ED)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(RT.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const mD = new rv([], {
          speed: this.config.speed
        });
        this.service = pv({
          events: DD.map((DD => ED && ED.unpackFn ? ED.unpackFn(DD) : DD)).sort(((DD, ED) => DD.timestamp - ED.timestamp)),
          timer: mD,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((DD => {
          this.emitter.emit(RT.StateChange, {
            player: DD
          })
        })), this.speedService = Uv(hv({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: mD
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
            setSpeed: (DD, ED) => {
              "payload" in ED && DD.timer.setSpeed(ED.payload.speed)
            },
            recordSpeed: Lv({
              normalSpeed: DD => DD.timer.speed
            }),
            restoreSpeed: DD => {
              DD.timer.setSpeed(DD.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((DD => {
          this.emitter.emit(RT.StateChange, {
            speed: DD
          })
        })), this.mediaManager = new an({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const TD = this.service.state.context.events.find((DD => DD.type === HT.Meta)),
          vD = this.service.state.context.events.find((DD => DD.type === HT.FullSnapshot));
        if (TD) {
          const {
            width: DD,
            height: ED
          } = TD.data;
          setTimeout((() => {
            this.emitter.emit(RT.Resize, {
              width: DD,
              height: ED
            })
          }), 0)
        }
        vD && setTimeout((() => {
          var DD;
          this.firstFullSnapshot || (this.firstFullSnapshot = vD, this.rebuildFullSnapshot(vD), null == (DD = this.iframe.contentWindow) || DD.scrollTo(vD.data.initialOffset))
        }), 1), this.service.state.context.events.find(nn) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(DD, ED) {
        return this.emitter.on(DD, ED), this
      }
      off(DD, ED) {
        return this.emitter.off(DD, ED), this
      }
      setConfig(DD) {
        Object.keys(DD).forEach((ED => {
          DD[ED], this.config[ED] = DD[ED]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof DD.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: DD.speed
          }
        }), "undefined" !== typeof DD.mouseTail && (!1 === DD.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const DD = this.service.state.context.events[0],
          ED = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: DD.timestamp,
          endTime: ED.timestamp,
          totalTime: ED.timestamp - DD.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: DD,
          events: ED
        } = this.service.state.context;
        return DD - ED[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var ED, aD;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: DD
          }
        }), null == (aD = null == (ED = this.iframe.contentDocument) ? void 0 : ED.getElementsByTagName("html")[0]) || aD.classList.remove("rrweb-paused"), this.emitter.emit(RT.Start)
      }
      pause(DD) {
        var ED, aD;
        void 0 === DD && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof DD && (this.play(DD), this.service.send({
          type: "PAUSE"
        })), null == (aD = null == (ED = this.iframe.contentDocument) ? void 0 : ED.getElementsByTagName("html")[0]) || aD.classList.add("rrweb-paused"), this.emitter.emit(RT.Pause)
      }
      resume() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(DD), this.emitter.emit(RT.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(RT.Destroy)
      }
      startLive(DD) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: DD
          }
        })
      }
      addEvent(DD) {
        const ED = this.config.unpackFn ? this.config.unpackFn(DD) : DD;
        nn(ED) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: ED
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
        this.cache = Za()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(DD) {
          var ED;
          if (!DD.root.isConnected) throw new Error(Oa);
          const aD = DD.root.ownerDocument.createElement("iframe");
          for (const [mD, kD] of Object.entries(DD.iframeAttributes || {})) "sandbox" !== mD && aD.setAttribute(mD, kD);
          aD.setAttribute("sandbox", "allow-same-origin"), DD.root.appendChild(aD);
          const cD = aD.contentDocument;
          if (!cD || !aD.contentWindow) throw null == (ED = aD.parentNode) || ED.removeChild(aD), new Error(Oa);
          return da.add(cD), aD
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Qv(this.iframe.contentWindow, this.iframe.contentDocument), CT(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const aD = [],
          cD = new Set,
          mD = (ED, mD) => {
            if ("DIALOG" === ED.nodeName && cD.add(ED), this.collectIframeAndAttachDocument(aD, ED), this.mediaManager.isSupportedMediaElement(ED)) {
              const {
                events: aD
              } = this.service.state.context;
              this.mediaManager.addMediaElements(ED, DD.timestamp - aD[0].timestamp, this.mirror)
            }
            for (const DD of this.config.plugins || []) DD.onBuild && DD.onBuild(ED, {
              id: mD,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), mc(DD.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: mD,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), mD(this.iframe.contentDocument, DD.data.node.id);
        for (const {
            mutationInQueue: vD,
            builtNode: nD
          }
          of aD) this.attachDocumentToIframe(vD, nD), this.newDocumentQueue = this.newDocumentQueue.filter((DD => DD !== vD));
        const {
          documentElement: kD,
          head: TD
        } = this.iframe.contentDocument;
        this.insertStyleRules(kD, TD), cD.forEach((DD => cn(DD))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(RT.FullsnapshotRebuilded, DD), ED || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(DD, ED) {
        var aD;
        const cD = (mD = this.config.blockClass, [`.${mD} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var mD;
        if (this.config.pauseAnimation && cD.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), cD.length)
          if (this.usingVirtualDom) {
            const aD = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(aD, Lk(aD, this.virtualDom.unserializedId)), DD.insertBefore(aD, ED), aD.rules.push({
              source: QT.StyleSheetRule,
              adds: cD.map(((DD, ED) => ({
                rule: DD,
                index: ED
              })))
            })
          } else {
            const mD = document.createElement("style");
            DD.insertBefore(mD, ED);
            for (let DD = 0; DD < cD.length; DD++) null == (aD = mD.sheet) || aD.insertRule(cD[DD], DD)
          }
      }
      attachDocumentToIframe(DD, ED) {
        const aD = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          cD = [],
          mD = new Set,
          kD = (DD, kD) => {
            "DIALOG" === DD.nodeName && mD.add(DD), this.collectIframeAndAttachDocument(cD, DD);
            const TD = aD.getMeta(DD);
            if ((null == TD ? void 0 : TD.type) === XT.Element && "HTML" === (null == TD ? void 0 : TD.tagName.toUpperCase())) {
              const {
                documentElement: DD,
                head: aD
              } = ED.contentDocument;
              this.insertStyleRules(DD, aD)
            }
            if (!this.usingVirtualDom)
              for (const ED of this.config.plugins || []) ED.onBuild && ED.onBuild(DD, {
                id: kD,
                replayer: this
              })
          };
        cc(DD.node, {
          doc: ED.contentDocument,
          mirror: aD,
          hackCss: !0,
          skipChild: !1,
          afterAppend: kD,
          cache: this.cache
        }), kD(ED.contentDocument, DD.node.id);
        for (const {
            mutationInQueue: TD,
            builtNode: vD
          }
          of cD) this.attachDocumentToIframe(TD, vD), this.newDocumentQueue = this.newDocumentQueue.filter((DD => DD !== TD));
        mD.forEach((DD => cn(DD)))
      }
      collectIframeAndAttachDocument(DD, ED) {
        if (VT(ED, this.mirror)) {
          const aD = this.newDocumentQueue.find((DD => DD.parentId === this.mirror.getId(ED)));
          aD && DD.push({
            mutationInQueue: aD,
            builtNode: ED
          })
        }
      }
      waitForStylesheetLoad() {
        var DD;
        const ED = null == (DD = this.iframe.contentDocument) ? void 0 : DD.head;
        if (ED) {
          const DD = new Set;
          let aD, cD = this.service.state;
          const mD = () => {
            cD = this.service.state
          };
          this.emitter.on(RT.Start, mD), this.emitter.on(RT.Pause, mD);
          const kD = () => {
            this.emitter.off(RT.Start, mD), this.emitter.off(RT.Pause, mD)
          };
          ED.querySelectorAll('link[rel="stylesheet"]').forEach((ED => {
            ED.sheet || (DD.add(ED), ED.addEventListener("load", (() => {
              DD.delete(ED), 0 === DD.size && -1 !== aD && (cD.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(RT.LoadStylesheetEnd), aD && clearTimeout(aD), kD())
            })))
          })), DD.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(RT.LoadStylesheetStart), aD = setTimeout((() => {
            cD.matches("playing") && this.play(this.getCurrentTime()), aD = -1, kD()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const DD = [];
        for (const ED of this.service.state.context.events)
          if (ED.type === HT.IncrementalSnapshot && ED.data.source === QT.CanvasMutation) {
            DD.push(this.deserializeAndPreloadCanvasEvents(ED.data, ED));
            ("commands" in ED.data ? ED.data.commands : [ED.data]).forEach((DD => {
              this.preloadImages(DD, ED)
            }))
          } return Promise.all(DD)
      }
      preloadImages(DD, ED) {
        if ("drawImage" === DD.property && "string" === typeof DD.args[0] && !this.imageMap.has(ED)) {
          const DD = document.createElement("canvas"),
            ED = DD.getContext("2d"),
            aD = null == ED ? void 0 : ED.createImageData(DD.width, DD.height);
          null == ED || ED.putImageData(aD, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(DD, ED) {
        if (!this.canvasEventMap.has(ED)) {
          const aD = {
            isUnchanged: !0
          };
          if ("commands" in DD) {
            const cD = await Promise.all(DD.commands.map((async DD => {
              const ED = await Promise.all(DD.args.map(Ov(this.imageMap, null, aD)));
              return {
                ...DD,
                args: ED
              }
            })));
            !1 === aD.isUnchanged && this.canvasEventMap.set(ED, {
              ...DD,
              commands: cD
            })
          } else {
            const cD = await Promise.all(DD.args.map(Ov(this.imageMap, null, aD)));
            !1 === aD.isUnchanged && this.canvasEventMap.set(ED, {
              ...DD,
              args: cD
            })
          }
        }
      }
      applyIncremental(DD, ED) {
        var aD, cD, mD;
        const {
          data: kD
        } = DD;
        switch (kD.source) {
          case QT.Mutation:
            try {
              this.applyMutation(kD, ED)
            } catch (TD) {
              this.warn(`Exception in mutation ${TD.message||TD}`, kD)
            }
            break;
          case QT.Drag:
          case QT.TouchMove:
          case QT.MouseMove:
            if (ED) {
              const DD = kD.positions[kD.positions.length - 1];
              this.mousePos = {
                x: DD.x,
                y: DD.y,
                id: DD.id,
                debugData: kD
              }
            } else kD.positions.forEach((aD => {
              const cD = {
                doAction: () => {
                  this.moveAndHover(aD.x, aD.y, aD.id, ED, kD)
                },
                delay: aD.timeOffset + DD.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(cD)
            })), this.timer.addAction({
              doAction() {},
              delay: DD.delay - (null == (aD = kD.positions[0]) ? void 0 : aD.timeOffset)
            });
            break;
          case QT.MouseInteraction: {
            if (-1 === kD.id) break;
            const DD = new Event(KD(rT[kD.type])),
              aD = this.mirror.getNode(kD.id);
            if (!aD) return this.debugNodeNotFound(kD, kD.id);
            this.emitter.emit(RT.MouseInteraction, {
              type: kD.type,
              target: aD
            });
            const {
              triggerFocus: cD
            } = this.config;
            switch (kD.type) {
              case rT.Blur:
                "blur" in aD && aD.blur();
                break;
              case rT.Focus:
                cD && aD.focus && aD.focus({
                  preventScroll: !0
                });
                break;
              case rT.Click:
              case rT.TouchStart:
              case rT.TouchEnd:
              case rT.MouseDown:
              case rT.MouseUp:
                ED ? (kD.type === rT.TouchStart ? this.touchActive = !0 : kD.type === rT.TouchEnd && (this.touchActive = !1), kD.type === rT.MouseDown ? this.lastMouseDownEvent = [aD, DD] : kD.type === rT.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: kD.x || 0,
                  y: kD.y || 0,
                  id: kD.id,
                  debugData: kD
                }) : (kD.type === rT.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(kD.x || 0, kD.y || 0, kD.id, ED, kD), kD.type === rT.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : kD.type === rT.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : kD.type === rT.TouchEnd ? this.mouse.classList.remove("touch-active") : aD.dispatchEvent(DD));
                break;
              case rT.TouchCancel:
                ED ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                aD.dispatchEvent(DD)
            }
            break
          }
          case QT.Scroll:
            if (-1 === kD.id) break;
            if (this.usingVirtualDom) {
              const DD = this.virtualDom.mirror.getNode(kD.id);
              if (!DD) return this.debugNodeNotFound(kD, kD.id);
              DD.scrollData = kD;
              break
            }
            this.applyScroll(kD, ED);
            break;
          case QT.ViewportResize:
            this.emitter.emit(RT.Resize, {
              width: kD.width,
              height: kD.height
            });
            break;
          case QT.Input:
            if (-1 === kD.id) break;
            if (this.usingVirtualDom) {
              const DD = this.virtualDom.mirror.getNode(kD.id);
              if (!DD) return this.debugNodeNotFound(kD, kD.id);
              DD.inputData = kD;
              break
            }
            this.applyInput(kD);
            break;
          case QT.MediaInteraction: {
            const ED = this.usingVirtualDom ? this.virtualDom.mirror.getNode(kD.id) : this.mirror.getNode(kD.id);
            if (!ED) return this.debugNodeNotFound(kD, kD.id);
            const aD = ED,
              {
                events: cD
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: aD,
              timeOffset: DD.timestamp - cD[0].timestamp,
              mutation: kD
            });
            break
          }
          case QT.StyleSheetRule:
          case QT.StyleDeclaration:
            this.usingVirtualDom ? kD.styleId ? this.constructedStyleMutations.push(kD) : kD.id && (null == (cD = this.virtualDom.mirror.getNode(kD.id)) || cD.rules.push(kD)) : this.applyStyleSheetMutation(kD);
            break;
          case QT.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const ED = this.virtualDom.mirror.getNode(kD.id);
              if (!ED) return this.debugNodeNotFound(kD, kD.id);
              ED.canvasMutations.push({
                event: DD,
                mutation: kD
              })
            } else {
              const ED = this.mirror.getNode(kD.id);
              if (!ED) return this.debugNodeNotFound(kD, kD.id);
              En({
                event: DD,
                mutation: kD,
                target: ED,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case QT.Font:
            try {
              const DD = new FontFace(kD.family, kD.buffer ? new Uint8Array(JSON.parse(kD.fontSource)) : kD.fontSource, kD.descriptors);
              null == (mD = this.iframe.contentDocument) || mD.fonts.add(DD)
            } catch (TD) {
              this.warn(TD)
            }
            break;
          case QT.Selection:
            if (ED) {
              this.lastSelectionData = kD;
              break
            }
            this.applySelection(kD);
            break;
          case QT.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(kD) : this.applyAdoptedStyleSheet(kD)
        }
      }
      applyMutation(DD, ED) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && ED && (this.usingVirtualDom = !0, Rk(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const nD in this.legacy_missingNodeRetryMap) try {
            const DD = this.legacy_missingNodeRetryMap[nD],
              ED = Jk(DD.node, this.virtualDom, this.mirror);
            ED && (DD.node = ED)
          } catch (vD) {
            this.warn(vD)
          }
        const aD = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        DD.removes = DD.removes.filter((ED => !!aD.getNode(ED.id) || (this.warnNodeNotFound(DD, ED.id), !1))), DD.removes.forEach((ED => {
          var cD;
          const mD = aD.getNode(ED.id);
          if (!mD) return;
          let kD = aD.getNode(ED.parentId);
          if (!kD) return this.warnNodeNotFound(DD, ED.parentId);
          if (ED.isShadow && WT(kD) && (kD = kD.shadowRoot), aD.removeNodeFromMap(mD), kD) try {
            kD.removeChild(mD), this.usingVirtualDom && "#text" === mD.nodeName && "STYLE" === kD.nodeName && (null == (cD = kD.rules) ? void 0 : cD.length) > 0 && (kD.rules = [])
          } catch (vD) {
            if (!(vD instanceof DOMException)) throw vD;
            this.warn("parent could not remove child in mutation", kD, mD, DD)
          }
        }));
        const cD = {
            ...this.legacy_missingNodeRetryMap
          },
          mD = [],
          kD = DD => {
            var ED, kD;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let TD = aD.getNode(DD.parentId);
            if (!TD) return DD.node.type === XT.Document ? this.newDocumentQueue.push(DD) : mD.push(DD);
            DD.node.isShadow && (WT(TD) || TD.attachShadow({
              mode: "open"
            }), TD = TD.shadowRoot);
            let vD = null,
              nD = null;
            if (DD.previousId && (vD = aD.getNode(DD.previousId)), DD.nextId && (nD = aD.getNode(DD.nextId)), (DD => {
                let ED = null;
                return DD.nextId && (ED = aD.getNode(DD.nextId)), null !== DD.nextId && void 0 !== DD.nextId && -1 !== DD.nextId && !ED
              })(DD)) return mD.push(DD);
            if (DD.node.rootId && !aD.getNode(DD.node.rootId)) return;
            const sD = DD.node.rootId ? aD.getNode(DD.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (VT(TD, aD)) return void this.attachDocumentToIframe(DD, TD);
            const ID = (DD, ED) => {
                if (!this.usingVirtualDom) {
                  cn(DD);
                  for (const aD of this.config.plugins || []) aD.onBuild && aD.onBuild(DD, {
                    id: ED,
                    replayer: this
                  })
                }
              },
              uD = cc(DD.node, {
                doc: sD,
                mirror: aD,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: ID
              });
            if (-1 === DD.previousId || -1 === DD.nextId) return void(cD[DD.node.id] = {
              node: uD,
              mutation: DD
            });
            const yD = aD.getMeta(TD);
            if (yD && yD.type === XT.Element && DD.node.type === XT.Text) {
              const DD = Array.isArray(TD.childNodes) ? TD.childNodes : Array.from(TD.childNodes);
              if ("textarea" === yD.tagName)
                for (const ED of DD) ED.nodeType === TD.TEXT_NODE && TD.removeChild(ED);
              else if ("style" === yD.tagName && 1 === DD.length)
                for (const ED of DD) ED.nodeType !== TD.TEXT_NODE || aD.hasNode(ED) || (uD.textContent = ED.textContent, TD.removeChild(ED))
            } else if ((null == yD ? void 0 : yD.type) === XT.Document) {
              const aD = TD;
              DD.node.type === XT.DocumentType && (null == (ED = aD.childNodes[0]) ? void 0 : ED.nodeType) === Node.DOCUMENT_TYPE_NODE && aD.removeChild(aD.childNodes[0]), "HTML" === uD.nodeName && aD.documentElement && aD.removeChild(aD.documentElement)
            }
            if (vD && vD.nextSibling && vD.nextSibling.parentNode ? TD.insertBefore(uD, vD.nextSibling) : nD && nD.parentNode ? TD.contains(nD) ? TD.insertBefore(uD, nD) : TD.insertBefore(uD, null) : TD.appendChild(uD), ID(uD, DD.node.id), this.usingVirtualDom && "#text" === uD.nodeName && "STYLE" === TD.nodeName && (null == (kD = TD.rules) ? void 0 : kD.length) > 0 && (TD.rules = []), VT(uD, this.mirror)) {
              const DD = this.mirror.getId(uD),
                ED = this.newDocumentQueue.find((ED => ED.parentId === DD));
              ED && (this.attachDocumentToIframe(ED, uD), this.newDocumentQueue = this.newDocumentQueue.filter((DD => DD !== ED)))
            }(DD.previousId || DD.nextId) && this.legacy_resolveMissingNode(cD, TD, uD, DD)
          };
        DD.adds.forEach((DD => {
          kD(DD)
        }));
        const TD = Date.now();
        for (; mD.length;) {
          const DD = FT(mD);
          if (mD.length = 0, Date.now() - TD > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", DD);
            break
          }
          for (const ED of DD) {
            aD.getNode(ED.value.parentId) ? jT(ED, (DD => {
              kD(DD)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", ED)
          }
        }
        Object.keys(cD).length && Object.assign(this.legacy_missingNodeRetryMap, cD), AT(DD.texts).forEach((ED => {
          var cD;
          const mD = aD.getNode(ED.id);
          if (!mD) {
            if (DD.removes.find((DD => DD.id === ED.id))) return;
            return this.warnNodeNotFound(DD, ED.id)
          }
          const kD = mD.parentElement;
          if (ED.value && kD && "STYLE" === kD.tagName ? mD.textContent = ga(ED.value, this.cache) : mD.textContent = ED.value, this.usingVirtualDom) {
            const DD = mD.parentNode;
            (null == (cD = null == DD ? void 0 : DD.rules) ? void 0 : cD.length) > 0 && (DD.rules = [])
          }
        })), DD.attributes.forEach((ED => {
          var cD;
          const mD = aD.getNode(ED.id);
          if (!mD) {
            if (DD.removes.find((DD => DD.id === ED.id))) return;
            return this.warnNodeNotFound(DD, ED.id)
          }
          for (const DD in ED.attributes)
            if ("string" === typeof DD) {
              const TD = ED.attributes[DD];
              if (null === TD) mD.removeAttribute(DD), "open" === DD && mn(mD, ED);
              else if ("string" === typeof TD) try {
                if ("_cssText" === DD && ("LINK" === mD.nodeName || "STYLE" === mD.nodeName)) try {
                  const DD = aD.getMeta(mD),
                    cD = cc({
                      ...DD,
                      attributes: {
                        ...DD.attributes,
                        ...ED.attributes
                      }
                    }, {
                      doc: mD.ownerDocument,
                      mirror: aD,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(DD.attributes, ED.attributes);
                  const kD = mD.nextSibling,
                    TD = mD.parentNode;
                  if (cD && TD) {
                    TD.removeChild(mD), TD.insertBefore(cD, kD), aD.replace(ED.id, cD);
                    break
                  }
                } catch (kD) {}
                if ("value" === DD && "TEXTAREA" === mD.nodeName) {
                  const DD = mD;
                  DD.childNodes.forEach((ED => DD.removeChild(ED)));
                  const ED = null == (cD = mD.ownerDocument) ? void 0 : cD.createTextNode(TD);
                  ED && DD.appendChild(ED)
                } else mD.setAttribute(DD, TD);
                "rr_open_mode" === DD && "DIALOG" === mD.nodeName && cn(mD, ED)
              } catch (vD) {
                this.warn("An error occurred may due to the checkout feature.", vD)
              } else if ("style" === DD) {
                const DD = TD,
                  ED = mD;
                for (const aD in DD)
                  if (!1 === DD[aD]) ED.style.removeProperty(aD);
                  else if (DD[aD] instanceof Array) {
                  const cD = DD[aD];
                  ED.style.setProperty(aD, cD[0], cD[1])
                } else {
                  const cD = DD[aD];
                  ED.style.setProperty(aD, cD)
                }
              }
            }
        }))
      }
      applyScroll(DD, ED) {
        var aD, cD;
        const mD = this.mirror.getNode(DD.id);
        if (!mD) return this.debugNodeNotFound(DD, DD.id);
        const kD = this.mirror.getMeta(mD);
        if (mD === this.iframe.contentDocument) null == (aD = this.iframe.contentWindow) || aD.scrollTo({
          top: DD.y,
          left: DD.x,
          behavior: ED ? "auto" : "smooth"
        });
        else if ((null == kD ? void 0 : kD.type) === XT.Document) null == (cD = mD.defaultView) || cD.scrollTo({
          top: DD.y,
          left: DD.x,
          behavior: ED ? "auto" : "smooth"
        });
        else try {
          mD.scrollTo({
            top: DD.y,
            left: DD.x,
            behavior: ED ? "auto" : "smooth"
          })
        } catch (TD) {}
      }
      applyInput(DD) {
        const ED = this.mirror.getNode(DD.id);
        if (!ED) return this.debugNodeNotFound(DD, DD.id);
        try {
          ED.checked = DD.isChecked, ED.value = DD.text
        } catch (aD) {}
      }
      applySelection(DD) {
        try {
          const ED = new Set,
            aD = DD.zy.map((DD => {
              let {
                start: aD,
                startOffset: cD,
                end: mD,
                endOffset: kD
              } = DD;
              const TD = this.mirror.getNode(aD),
                vD = this.mirror.getNode(mD);
              if (!TD || !vD) return;
              const nD = new Range;
              nD.setStart(TD, cD), nD.setEnd(vD, kD);
              const sD = TD.ownerDocument,
                ID = null == sD ? void 0 : sD.getSelection();
              return ID && ED.add(ID), {
                range: nD,
                selection: ID
              }
            }));
          ED.forEach((DD => DD.removeAllRanges())), aD.forEach((DD => {
            var ED;
            return DD && (null == (ED = DD.selection) ? void 0 : ED.addRange(DD.range))
          }))
        } catch (ED) {}
      }
      applyStyleSheetMutation(DD) {
        var ED;
        let aD = null;
        DD.styleId ? aD = this.styleMirror.getStyle(DD.styleId) : DD.id && (aD = (null == (ED = this.mirror.getNode(DD.id)) ? void 0 : ED.sheet) || null), aD && (DD.source === QT.StyleSheetRule ? this.applyStyleSheetRule(DD, aD) : DD.source === QT.StyleDeclaration && this.applyStyleDeclaration(DD, aD))
      }
      applyStyleSheetRule(DD, ED) {
        var aD, cD, mD, kD;
        if (null == (aD = DD.adds) || aD.forEach((DD => {
            let {
              rule: aD,
              index: cD
            } = DD;
            try {
              if (Array.isArray(cD)) {
                const {
                  positions: DD,
                  index: mD
                } = MT(cD), kD = wT(ED.cssRules, DD);
                null == kD || kD.insertRule(aD, mD)
              } else {
                const DD = void 0 === cD ? void 0 : Math.min(cD, ED.cssRules.length);
                null == ED || ED.insertRule(aD, DD)
              }
            } catch (mD) {}
          })), null == (cD = DD.removes) || cD.forEach((DD => {
            let {
              index: aD
            } = DD;
            try {
              if (Array.isArray(aD)) {
                const {
                  positions: DD,
                  index: cD
                } = MT(aD), mD = wT(ED.cssRules, DD);
                null == mD || mD.deleteRule(cD || 0)
              } else null == ED || ED.deleteRule(aD)
            } catch (cD) {}
          })), "string" === typeof DD.replace) try {
          null == (mD = ED.replace) || mD.call(ED, DD.replace)
        } catch (TD) {}
        if ("string" === typeof DD.replaceSync) try {
          null == (kD = ED.replaceSync) || kD.call(ED, DD.replaceSync)
        } catch (TD) {}
      }
      applyStyleDeclaration(DD, ED) {
        if (DD.set) {
          const aD = wT(ED.rules, DD.index);
          (null == aD ? void 0 : aD.style) && aD.style.setProperty(DD.set.property, DD.set.value, DD.set.priority)
        }
        if (DD.remove) {
          const aD = wT(ED.rules, DD.index);
          (null == aD ? void 0 : aD.style) && aD.style.removeProperty(DD.remove.property)
        }
      }
      applyAdoptedStyleSheet(DD) {
        var ED;
        const aD = this.mirror.getNode(DD.id);
        if (!aD) return;
        null == (ED = DD.styles) || ED.forEach((DD => {
          var ED;
          let cD = null,
            mD = null;
          if (WT(aD) ? mD = (null == (ED = aD.ownerDocument) ? void 0 : ED.defaultView) || null : "#document" === aD.nodeName && (mD = aD.defaultView), mD) try {
            cD = new mD.CSSStyleSheet, this.styleMirror.add(cD, DD.styleId), this.applyStyleSheetRule({
              source: QT.StyleSheetRule,
              adds: DD.rules
            }, cD)
          } catch (kD) {}
        }));
        let cD = 0;
        const mD = (DD, ED) => {
          const aD = ED.map((DD => this.styleMirror.getStyle(DD))).filter((DD => null !== DD));
          WT(DD) ? DD.shadowRoot.adoptedStyleSheets = aD : "#document" === DD.nodeName && (DD.adoptedStyleSheets = aD), aD.length !== ED.length && cD < 10 && (setTimeout((() => mD(DD, ED)), 0 + 100 * cD), cD++)
        };
        mD(aD, DD.styleIds)
      }
      legacy_resolveMissingNode(DD, ED, aD, cD) {
        const {
          previousId: mD,
          nextId: kD
        } = cD, TD = mD && DD[mD], vD = kD && DD[kD];
        if (TD) {
          const {
            node: cD,
            mutation: mD
          } = TD;
          ED.insertBefore(cD, aD), delete DD[mD.node.id], delete this.legacy_missingNodeRetryMap[mD.node.id], (mD.previousId || mD.nextId) && this.legacy_resolveMissingNode(DD, ED, cD, mD)
        }
        if (vD) {
          const {
            node: cD,
            mutation: mD
          } = vD;
          ED.insertBefore(cD, aD.nextSibling), delete DD[mD.node.id], delete this.legacy_missingNodeRetryMap[mD.node.id], (mD.previousId || mD.nextId) && this.legacy_resolveMissingNode(DD, ED, cD, mD)
        }
      }
      moveAndHover(DD, ED, aD, cD, mD) {
        const kD = this.mirror.getNode(aD);
        if (!kD) return this.debugNodeNotFound(mD, aD);
        const TD = bT(kD, this.iframe),
          vD = DD * TD.absoluteScale + TD.x,
          nD = ED * TD.absoluteScale + TD.y;
        this.mouse.style.left = `${vD}px`, this.mouse.style.top = `${nD}px`, cD || this.drawMouseTail({
          x: vD,
          y: nD
        }), this.hoverElements(kD)
      }
      drawMouseTail(DD) {
        if (!this.mouseTail) return;
        const {
          lineCap: ED,
          lineWidth: aD,
          strokeStyle: cD,
          duration: mD
        } = !0 === this.config.mouseTail ? vn : Object.assign({}, vn, this.config.mouseTail), kD = () => {
          if (!this.mouseTail) return;
          const DD = this.mouseTail.getContext("2d");
          DD && this.tailPositions.length && (DD.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), DD.beginPath(), DD.lineWidth = aD, DD.lineCap = ED, DD.strokeStyle = cD, DD.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ED => DD.lineTo(ED.x, ED.y))), DD.stroke())
        };
        this.tailPositions.push(DD), kD(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((ED => ED !== DD)), kD()
        }), mD / this.speedService.state.context.timer.speed)
      }
      hoverElements(DD) {
        var ED;
        null == (ED = this.lastHoveredRootNode || this.iframe.contentDocument) || ED.querySelectorAll(".\\:hover").forEach((DD => {
          DD.classList.remove(":hover")
        })), this.lastHoveredRootNode = DD.getRootNode();
        let aD = DD;
        for (; aD;) aD.classList && aD.classList.add(":hover"), aD = aD.parentElement
      }
      isUserInteraction(DD) {
        return DD.type === HT.IncrementalSnapshot && (DD.data.source > QT.Mutation && DD.data.source <= QT.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(RT.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(DD, ED) {
        this.warn(`Node with id '${ED}' not found. `, DD)
      }
      warnCanvasMutationFailed(DD, ED) {
        this.warn("Has error on canvas update", ED, "canvas mutation:", DD)
      }
      debugNodeNotFound(DD, ED) {
        this.debug(`Node with id '${ED}' not found. `, DD)
      }
      warn() {
        if (this.config.showWarning) {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          this.config.logger.warn(Tn, ...ED)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          this.config.logger.log(Tn, ...ED)
        }
      }
    }
    const {
      addCustomEvent: In
    } = Hv, {
      freezePage: un
    } = Hv, {
      takeFullSnapshot: yn
    } = Hv
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);