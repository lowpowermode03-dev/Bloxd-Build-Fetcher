export const id = 373;
export const ids = [373];
export const modules = {
  55886: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => PU
    });
    var EU = aU(76),
      cU = aU(8622),
      XU = aU(2370),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(2018),
      hU = aU(5157),
      DU = aU(1609),
      vU = aU(8601),
      AU = aU(8644),
      nU = aU(8612),
      MU = aU(8620),
      KU = aU(1455);

    function VU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function bU(UU) {
      const pU = [];
      for (const XU of UU.split("\n")) {
        const UU = XU.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        UU && pU.push({
          indent: UU[1].replace(/\t/g, "  ").length,
          marker: UU[2],
          content: UU[3]
        })
      }
      let aU = "";
      const EU = [],
        cU = "-" !== pU[0].marker ? "ol" : "ul";
      for (const {
          indent: XU,
          content: dU
        }
        of pU) {
        for (; EU.length > 0 && XU < EU[EU.length - 1];) aU += `</${cU}></li>`, EU.pop();
        (0 === EU.length || XU > EU[EU.length - 1]) && (EU.length > 0 && (aU = aU.replace(/<\/li>$/, "")), aU += `<${cU} class="DocsList">`, EU.push(XU)), aU += `<li class="DocsListItem">${dU}</li>`
      }
      for (; EU.length > 0;) aU += `</${cU}>`, EU.pop(), EU.length > 0 && (aU += "</li>");
      return aU
    }
    vU.b.registerLanguage("javascript", nU.b), vU.b.registerLanguage("typescript", MU.e);

    function CU(UU, pU) {
      const aU = VU(UU).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${pU}" title="${aU}" aria-label="${aU}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function rU(UU, pU, aU, EU) {
      let cU = pU;
      cU = cU.replace(/\r\n/g, "\n");
      const XU = [];
      cU = cU.replace(/```(\w*)\n([\s\S]*?)```/g, ((UU, pU, EU) => {
        const cU = XU.length;
        let dU = VU(EU);
        try {
          dU = vU.b.highlight(EU.trimEnd(), {
            language: pU
          }).value
        } catch (HU) {
          console.warn("Could not highlight documentation code block", HU)
        }
        return XU.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${pU}"><code>${dU}</code></pre>${CU(aU,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${cU}\0`
      })), cU = cU.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((pU, EU, cU) => {
        const dU = XU.length,
          HU = 2 === EU.length ? cU.replace(/^ (.*) $/, "$1") : cU;
        let sU = VU(HU);
        try {
          "apiReference" !== UU && "callbacks" !== UU || (sU = vU.b.highlight(HU.trimEnd().replaceAll("\\|", "|"), {
            language: "typescript"
          }).value)
        } catch (hU) {
          console.warn("Could not highlight documentation snippet", hU)
        }
        return XU.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${sU}</code>${CU(aU,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${dU}\0`
      })), cU = VU(cU), cU = cU.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), cU = cU.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), cU = cU.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), cU = cU.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), cU = cU.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), cU = cU.replace(new RegExp(AU.d.source, "gm"), ((UU, pU, aU) => `<img class="DocsImage" src="${aU}" alt="${pU.replace(/"/g,"&quot;")}" loading="lazy">`)), cU = cU.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((UU, pU, aU) => aU.startsWith("#") ? `<a class="DocsAnchor" data-id="${aU}">${pU}</a>` : `<a href="${aU}" target="_blank" rel="noopener noreferrer">${pU}</a>`)), cU = cU.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((UU, pU, aU, EU) => `<table class="DocsTable"><thead><tr>${pU.split("|").slice(1,-1).map((UU=>`<th>${UU.trim()}</th>`)).join("")}</tr></thead><tbody>${EU.trim().split("\n").map((UU=>`<tr>${UU.split("|").slice(1,-1).map((UU=>`<td>${UU.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), cU = cU.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, bU), cU = cU.replace(/\n{2,}/g, "\n<br/>\n");
      for (let dU = 0; dU < XU.length; dU++) cU = cU.replace(`\0PLACEHOLDER_${dU}\0`, XU[dU]);
      if (EU) {
        const UU = VU(EU).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          pU = new RegExp(UU, "gi");
        cU = cU.replace(/([^<>]+)(?=<|$)/g, (UU => UU.replace(pU, (UU => `<mark class="DocsHighlight">${UU}</mark>`))))
      }
      return cU
    }

    function TU(UU) {
      if (!UU) return [];
      const pU = UU.toLowerCase(),
        aU = [];
      for (const EU of cU.d) {
        const UU = EU.content.toLowerCase();
        let cU = 0,
          XU = -1,
          dU = 0,
          HU = UU.indexOf(pU, dU);
        for (; - 1 !== HU;) - 1 === XU && (XU = HU), cU++, dU = HU + pU.length, HU = UU.indexOf(pU, dU);
        if (0 === cU) continue;
        const sU = Math.max(0, XU - 40),
          hU = Math.min(EU.content.length, XU + pU.length + 40),
          DU = (sU > 0 ? "..." : "") + EU.content.slice(sU, hU).replace(/\n/g, " ") + (hU < EU.content.length ? "..." : "");
        aU.push({
          doc: EU,
          matchCount: cU,
          snippet: DU
        })
      }
      return aU.sort(((UU, pU) => pU.matchCount - UU.matchCount)), aU
    }

    function fU(UU, pU) {
      const aU = [],
        EU = UU.toLowerCase(),
        cU = pU.toLowerCase();
      let XU = 0;
      for (; XU < UU.length;) {
        const dU = EU.indexOf(cU, XU);
        if (-1 === dU) {
          aU.push(UU.slice(XU));
          break
        }
        dU > XU && aU.push(UU.slice(XU, dU)), aU.push((0, KU.jsx)("mark", {
          className: "DocsHighlight",
          children: UU.slice(dU, dU + pU.length)
        }, dU)), XU = dU + pU.length
      }
      return aU
    }
    var WU = aU(1932),
      qU = aU(1906),
      lU = aU(40092),
      RU = aU(40095);
    const FU = {
        clientOptions: {
          tabStep: "docsClientOptionsTab",
          tabText: "codeEditor:tutorialClientOptionsTab",
          pageStep: "docsClientOptions",
          pageText: "codeEditor:tutorialClientOptions"
        },
        apiReference: {
          tabStep: "docsApiReferenceTab",
          tabText: "codeEditor:tutorialApiReferenceTab",
          pageStep: "docsApiReference",
          pageText: "codeEditor:tutorialApiReference"
        },
        callbacks: {
          tabStep: "docsCallbacksTab",
          tabText: "codeEditor:tutorialCallbacksTab",
          pageStep: "docsCallbacks",
          pageText: "codeEditor:tutorialCallbacks"
        }
      },
      PU = (0, EU.memo)((function(UU) {
        var pU, aU, dU, vU, AU, nU, MU;
        let {
          popOutDocs: VU,
          hideDocs: bU,
          tutorialEnabled: CU
        } = UU;
        const [PU, IU] = (0, EU.useState)(cU.d[0].id), ZU = (0, EU.useRef)(null), xU = (0, EU.useRef)(null), [zU, BU] = (0, EU.useState)(""), [uU, YU] = (0, EU.useState)(0), [NU, LU] = (0, EU.useState)(null), [GU, SU] = (0, EU.useState)(!1), [iU, jU] = (0, EU.useState)(160), eU = (0, EU.useRef)(!1), QU = (0, EU.useRef)(null), tU = (0, lU.j)("docsOverview"), [JU, yU] = (0, EU.useState)(0), kU = Object.values(FU).some((UU => (null === UU || void 0 === UU ? void 0 : UU.tabStep) === tU));
        (0, EU.useEffect)((() => {
          kU && zU.length > 0 && (BU(""), yU((UU => UU + 1)))
        }), [kU, zU]);
        const oU = zU.length > 0,
          gU = (0, EU.useMemo)((() => TU(zU)), [zU]),
          mU = oU ? null !== (pU = null !== (aU = null === (dU = gU.find((UU => UU.doc.id === PU))) || void 0 === dU ? void 0 : dU.doc) && void 0 !== aU ? aU : null === (vU = gU[0]) || void 0 === vU ? void 0 : vU.doc) && void 0 !== pU ? pU : null : null !== (AU = cU.d.find((UU => UU.id === PU))) && void 0 !== AU ? AU : cU.d[0],
          {
            t: wU
          } = (0, DU.J)(),
          OU = wU("codeEditor:copySnippet"),
          Up = (0, EU.useMemo)((() => mU ? rU(mU.id, mU.content, OU, oU ? zU : void 0) : ""), [mU, OU, oU, zU]);
        (0, EU.useEffect)((() => {
          const UU = xU.current;
          if (!UU) return;
          const pU = UU => {
            var pU, aU, EU, cU, XU;
            const dU = null === (pU = (aU = UU.target).closest) || void 0 === pU ? void 0 : pU.call(aU, ".DocsCopyButton");
            if (!dU) return;
            UU.preventDefault(), UU.stopPropagation();
            const HU = null !== (EU = null === (cU = dU.parentElement) || void 0 === cU || null === (XU = cU.querySelector("code")) || void 0 === XU ? void 0 : XU.textContent) && void 0 !== EU ? EU : "";
            (0, hU.h)(HU.trimEnd()).then((() => {
              dU.classList.add("Copied"), setTimeout((() => {
                dU.classList.remove("Copied")
              }), 1500)
            })).catch((UU => {
              console.warn("Could not copy documentation code", UU)
            }))
          };
          return UU.addEventListener("click", pU, !0), () => {
            UU.removeEventListener("click", pU, !0)
          }
        }), []);
        const [pp, ap] = (0, EU.useState)(0);
        (0, EU.useEffect)((() => {
          if (!oU || !xU.current) return void ap(0);
          const UU = xU.current.querySelectorAll(".DocsHighlight").length;
          ap(UU)
        }), [oU, Up]), (0, EU.useEffect)((() => {
          if (null === NU || !xU.current) return;
          LU(null);
          const UU = xU.current.querySelectorAll(".DocsHighlight");
          if (0 === UU.length) return;
          const pU = Math.min(NU, UU.length - 1);
          YU(pU), UU.forEach((UU => {
            UU.classList.remove("DocsHighlightActive")
          })), UU[pU].classList.add("DocsHighlightActive"), UU[pU].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [NU, Up]);
        const Ep = (0, EU.useCallback)((UU => {
            if (!xU.current) return;
            const pU = xU.current.querySelectorAll(".DocsHighlight");
            if (0 === pU.length) return;
            const aU = (uU + UU + pU.length) % pU.length;
            YU(aU), LU(aU)
          }), [uU]),
          cp = (0, EU.useCallback)((UU => {
            var pU;
            const aU = null === (pU = FU[UU]) || void 0 === pU ? void 0 : pU.tabStep;
            aU && aU === tU && (0, RU.i)(aU), UU !== PU ? (SU(!0), IU(UU), YU(0), xU.current && (xU.current.scrollTop = 0), oU && LU(0)) : SU(!GU)
          }), [oU, PU, GU, tU]),
          Xp = (0, EU.useCallback)((UU => {
            var pU;
            const aU = Array.from((null === (pU = xU.current) || void 0 === pU ? void 0 : pU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((pU => {
              var aU;
              return null === (aU = pU.textContent) || void 0 === aU ? void 0 : aU.includes(UU)
            }));
            aU && aU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [xU]),
          dp = (0, EU.useCallback)((UU => {
            var pU, aU;
            const EU = null !== (pU = null === (aU = ZU.current) || void 0 === aU ? void 0 : aU.clientWidth) && void 0 !== pU ? pU : window.innerWidth,
              cU = Math.max(120, EU - 200);
            return Math.min(Math.max(UU, 120), cU)
          }), []),
          Hp = (0, EU.useCallback)((() => {
            var UU;
            eU.current && (eU.current = !1, null === (UU = ZU.current) || void 0 === UU || UU.classList.remove("DocsSidebarResizing"))
          }), []),
          sp = (0, EU.useCallback)((UU => {
            var pU;
            UU.preventDefault(), eU.current = !0, null === (pU = ZU.current) || void 0 === pU || pU.classList.add("DocsSidebarResizing")
          }), []);
        (0, EU.useEffect)((() => {
          const UU = ZU.current,
            pU = UU => {
              if (!eU.current || !ZU.current) return;
              const pU = ZU.current.getBoundingClientRect().left;
              jU(dp(UU.clientX - pU))
            };
          return window.addEventListener("mousemove", pU), window.addEventListener("mouseup", Hp), () => {
            window.removeEventListener("mousemove", pU), window.removeEventListener("mouseup", Hp), null === UU || void 0 === UU || UU.classList.remove("DocsSidebarResizing")
          }
        }), [dp, Hp]);
        const hp = (0, EU.useCallback)((UU => {
          if (UU) {
            const [pU, aU] = UU.slice(1).split("-");
            aU && (QU.current = {
              docId: pU,
              subsection: aU
            }), pU && cp(pU)
          }
        }), [cp]);
        (0, EU.useEffect)((() => {
          const UU = QU.current;
          UU && PU === UU.docId && (setTimeout((() => {
            Xp(UU.subsection)
          }), 0), QU.current = null)
        })), (0, EU.useEffect)((() => {
          if (!xU.current) return;
          xU.current.querySelectorAll("a.DocsAnchor").forEach((UU => {
            UU.addEventListener("click", (pU => {
              pU.preventDefault(), hp(UU.dataset.id)
            }))
          }))
        }), [PU, hp]);
        const Dp = Object.values(FU).find((UU => (null === UU || void 0 === UU ? void 0 : UU.pageStep) === tU));
        return (0, KU.jsx)(lU.g, {
          tutorial: "docsOverview",
          step: null !== (nU = null === Dp || void 0 === Dp ? void 0 : Dp.pageStep) && void 0 !== nU ? nU : "docsPanel",
          text: wU(null !== (MU = null === Dp || void 0 === Dp ? void 0 : Dp.pageText) && void 0 !== MU ? MU : "codeEditor:tutorialDocsPanel"),
          enabled: CU,
          placement: "left",
          onPrevious: Dp ? void 0 : bU,
          children: (0, KU.jsxs)("div", {
            className: "DocsPanel",
            ref: ZU,
            children: [(0, KU.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, KU.jsx)("span", {
                className: "DocsPanelTitle",
                children: wU("general:docs")
              })
            }), (0, KU.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, KU.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: iU,
                  minWidth: iU,
                  maxWidth: iU
                },
                children: [(0, KU.jsx)(XU.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: UU => {
                    BU(UU), YU(0), LU(0)
                  }
                }, JU), (0, KU.jsx)("div", {
                  className: "DocsNavList",
                  children: oU ? gU.map((UU => (0, KU.jsxs)("div", {
                    className: HU()("DocsNavItem", "SearchResult", {
                      Active: UU.doc.id === (null === mU || void 0 === mU ? void 0 : mU.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      cp(UU.doc.id)
                    },
                    children: [(0, KU.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [UU.doc.title, (0, KU.jsx)("span", {
                        className: "SearchResultCount",
                        children: UU.matchCount
                      })]
                    }), (0, KU.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: fU(UU.snippet, zU)
                    })]
                  }, UU.doc.id))) : cU.d.map((UU => {
                    const pU = (0, KU.jsxs)("div", {
                        className: HU()("DocsNavItem", {
                          Active: UU.id === (null === mU || void 0 === mU ? void 0 : mU.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          cp(UU.id)
                        },
                        children: [(0, KU.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: UU.title
                        }), UU.subsections && UU.id === (null === mU || void 0 === mU ? void 0 : mU.id) && GU && (0, KU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, KU.jsx)(WU.d, {
                            name: "angle-down"
                          })
                        }), UU.subsections && (UU.id !== (null === mU || void 0 === mU ? void 0 : mU.id) || !GU) && (0, KU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, KU.jsx)(WU.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      aU = FU[UU.id];
                    return (0, KU.jsxs)(EU.Fragment, {
                      children: [aU && (0, KU.jsx)(lU.g, {
                        tutorial: "docsOverview",
                        step: aU.tabStep,
                        text: wU(aU.tabText),
                        enabled: CU,
                        placement: "left",
                        waitForClick: !0,
                        children: pU
                      }), !aU && pU, GU && UU.subsections && UU.id === (null === mU || void 0 === mU ? void 0 : mU.id) && UU.subsections.map((UU => (0, KU.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Xp(UU)
                        },
                        children: UU
                      }, UU)))]
                    }, UU.id)
                  }))
                }), (0, KU.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, KU.jsx)(qU.g, {
                    tooltipInner: wU("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, KU.jsx)(sU.c, {
                      className: "DocsSidebarButton",
                      onClick: VU,
                      children: wU("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, KU.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: sp
              }), (0, KU.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [oU && pp > 0 && (0, KU.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, KU.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [uU + 1, " / ", pp]
                  }), (0, KU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Ep(-1)
                    },
                    children: "\u25b2"
                  }), (0, KU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Ep(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, KU.jsx)("div", {
                  className: "DocsContent",
                  ref: xU,
                  dangerouslySetInnerHTML: {
                    __html: Up
                  }
                })]
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);