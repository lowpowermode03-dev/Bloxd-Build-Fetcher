export const id = 373;
export const ids = [373];
export const modules = {
  55500: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => OC
    });
    var IC = zC(81),
      wC = zC(8634),
      cC = zC(2346),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(1992),
      GC = zC(5159),
      vC = zC(1598),
      pC = zC(8617),
      nC = zC(8669),
      MC = zC(8629),
      NC = zC(8632),
      iC = zC(1449);

    function tC(CC) {
      return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function JC(CC) {
      const FC = [];
      for (const cC of CC.split("\n")) {
        const CC = cC.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        CC && FC.push({
          indent: CC[1].replace(/\t/g, "  ").length,
          marker: CC[2],
          content: CC[3]
        })
      }
      let zC = "";
      const IC = [],
        wC = "-" !== FC[0].marker ? "ol" : "ul";
      for (const {
          indent: cC,
          content: gC
        }
        of FC) {
        for (; IC.length > 0 && cC < IC[IC.length - 1];) zC += `</${wC}></li>`, IC.pop();
        (0 === IC.length || cC > IC[IC.length - 1]) && (IC.length > 0 && (zC = zC.replace(/<\/li>$/, "")), zC += `<${wC} class="DocsList">`, IC.push(cC)), zC += `<li class="DocsListItem">${gC}</li>`
      }
      for (; IC.length > 0;) zC += `</${wC}>`, IC.pop(), IC.length > 0 && (zC += "</li>");
      return zC
    }
    pC.b.registerLanguage("javascript", MC.e), pC.b.registerLanguage("typescript", NC.c);

    function fC(CC, FC) {
      const zC = tC(CC).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${FC}" title="${zC}" aria-label="${zC}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function UC(CC, FC, zC, IC) {
      let wC = FC;
      wC = wC.replace(/\r\n/g, "\n");
      const cC = [];
      wC = wC.replace(/```(\w*)\n([\s\S]*?)```/g, ((CC, FC, IC) => {
        const wC = cC.length;
        let gC = tC(IC);
        try {
          gC = pC.b.highlight(IC.trimEnd(), {
            language: FC
          }).value
        } catch (yC) {
          console.warn("Could not highlight documentation code block", yC)
        }
        return cC.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${FC}"><code>${gC}</code></pre>${fC(zC,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${wC}\0`
      })), wC = wC.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((FC, IC, wC) => {
        const gC = cC.length,
          yC = 2 === IC.length ? wC.replace(/^ (.*) $/, "$1") : wC;
        let kC = tC(yC);
        try {
          "apiReference" !== CC && "callbacks" !== CC || (kC = pC.b.highlight(yC.trimEnd().replaceAll("\\|", "|"), {
            language: "typescript"
          }).value)
        } catch (GC) {
          console.warn("Could not highlight documentation snippet", GC)
        }
        return cC.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${kC}</code>${fC(zC,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${gC}\0`
      })), wC = tC(wC), wC = wC.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), wC = wC.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), wC = wC.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), wC = wC.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), wC = wC.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), wC = wC.replace(new RegExp(nC.e.source, "gm"), ((CC, FC, zC) => `<img class="DocsImage" src="${zC}" alt="${FC.replace(/"/g,"&quot;")}" loading="lazy">`)), wC = wC.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((CC, FC, zC) => zC.startsWith("#") ? `<a class="DocsAnchor" data-id="${zC}">${FC}</a>` : `<a href="${zC}" target="_blank" rel="noopener noreferrer">${FC}</a>`)), wC = wC.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((CC, FC, zC, IC) => `<table class="DocsTable"><thead><tr>${FC.split("|").slice(1,-1).map((CC=>`<th>${CC.trim()}</th>`)).join("")}</tr></thead><tbody>${IC.trim().split("\n").map((CC=>`<tr>${CC.split("|").slice(1,-1).map((CC=>`<td>${CC.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), wC = wC.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, JC), wC = wC.replace(/\n{2,}/g, "\n<br/>\n");
      for (let gC = 0; gC < cC.length; gC++) wC = wC.replace(`\0PLACEHOLDER_${gC}\0`, cC[gC]);
      if (IC) {
        const CC = tC(IC).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          FC = new RegExp(CC, "gi");
        wC = wC.replace(/([^<>]+)(?=<|$)/g, (CC => CC.replace(FC, (CC => `<mark class="DocsHighlight">${CC}</mark>`))))
      }
      return wC
    }

    function SC(CC) {
      if (!CC) return [];
      const FC = CC.toLowerCase(),
        zC = [];
      for (const IC of wC.e) {
        const CC = IC.content.toLowerCase();
        let wC = 0,
          cC = -1,
          gC = 0,
          yC = CC.indexOf(FC, gC);
        for (; - 1 !== yC;) - 1 === cC && (cC = yC), wC++, gC = yC + FC.length, yC = CC.indexOf(FC, gC);
        if (0 === wC) continue;
        const kC = Math.max(0, cC - 40),
          GC = Math.min(IC.content.length, cC + FC.length + 40),
          vC = (kC > 0 ? "..." : "") + IC.content.slice(kC, GC).replace(/\n/g, " ") + (GC < IC.content.length ? "..." : "");
        zC.push({
          doc: IC,
          matchCount: wC,
          snippet: vC
        })
      }
      return zC.sort(((CC, FC) => FC.matchCount - CC.matchCount)), zC
    }

    function PC(CC, FC) {
      const zC = [],
        IC = CC.toLowerCase(),
        wC = FC.toLowerCase();
      let cC = 0;
      for (; cC < CC.length;) {
        const gC = IC.indexOf(wC, cC);
        if (-1 === gC) {
          zC.push(CC.slice(cC));
          break
        }
        gC > cC && zC.push(CC.slice(cC, gC)), zC.push((0, iC.jsx)("mark", {
          className: "DocsHighlight",
          children: CC.slice(gC, gC + FC.length)
        }, gC)), cC = gC + FC.length
      }
      return zC
    }
    var WC = zC(1918),
      VC = zC(1889),
      aC = zC(39776),
      HC = zC(39784);
    const RC = {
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
      OC = (0, IC.memo)((function(CC) {
        var FC, zC, gC, pC, nC, MC, NC;
        let {
          popOutDocs: tC,
          hideDocs: JC,
          tutorialEnabled: fC
        } = CC;
        const [OC, bC] = (0, IC.useState)(wC.e[0].id), xC = (0, IC.useRef)(null), ZC = (0, IC.useRef)(null), [EC, QC] = (0, IC.useState)(""), [DC, uC] = (0, IC.useState)(0), [qC, dC] = (0, IC.useState)(null), [hC, TC] = (0, IC.useState)(!1), [BC, XC] = (0, IC.useState)(160), mC = (0, IC.useRef)(!1), LC = (0, IC.useRef)(null), lC = (0, aC.l)("docsOverview"), [eC, sC] = (0, IC.useState)(0), jC = Object.values(RC).some((CC => (null === CC || void 0 === CC ? void 0 : CC.tabStep) === lC));
        (0, IC.useEffect)((() => {
          jC && EC.length > 0 && (QC(""), sC((CC => CC + 1)))
        }), [jC, EC]);
        const KC = EC.length > 0,
          YC = (0, IC.useMemo)((() => SC(EC)), [EC]),
          rC = KC ? null !== (FC = null !== (zC = null === (gC = YC.find((CC => CC.doc.id === OC))) || void 0 === gC ? void 0 : gC.doc) && void 0 !== zC ? zC : null === (pC = YC[0]) || void 0 === pC ? void 0 : pC.doc) && void 0 !== FC ? FC : null : null !== (nC = wC.e.find((CC => CC.id === OC))) && void 0 !== nC ? nC : wC.e[0],
          {
            t: AC
          } = (0, vC.D)(),
          oC = AC("codeEditor:copySnippet"),
          CF = (0, IC.useMemo)((() => rC ? UC(rC.id, rC.content, oC, KC ? EC : void 0) : ""), [rC, oC, KC, EC]);
        (0, IC.useEffect)((() => {
          const CC = ZC.current;
          if (!CC) return;
          const FC = CC => {
            var FC, zC, IC, wC, cC;
            const gC = null === (FC = (zC = CC.target).closest) || void 0 === FC ? void 0 : FC.call(zC, ".DocsCopyButton");
            if (!gC) return;
            CC.preventDefault(), CC.stopPropagation();
            const yC = null !== (IC = null === (wC = gC.parentElement) || void 0 === wC || null === (cC = wC.querySelector("code")) || void 0 === cC ? void 0 : cC.textContent) && void 0 !== IC ? IC : "";
            (0, GC.k)(yC.trimEnd()).then((() => {
              gC.classList.add("Copied"), setTimeout((() => {
                gC.classList.remove("Copied")
              }), 1500)
            })).catch((CC => {
              console.warn("Could not copy documentation code", CC)
            }))
          };
          return CC.addEventListener("click", FC, !0), () => {
            CC.removeEventListener("click", FC, !0)
          }
        }), []);
        const [FF, zF] = (0, IC.useState)(0);
        (0, IC.useEffect)((() => {
          if (!KC || !ZC.current) return void zF(0);
          const CC = ZC.current.querySelectorAll(".DocsHighlight").length;
          zF(CC)
        }), [KC, CF]), (0, IC.useEffect)((() => {
          if (null === qC || !ZC.current) return;
          dC(null);
          const CC = ZC.current.querySelectorAll(".DocsHighlight");
          if (0 === CC.length) return;
          const FC = Math.min(qC, CC.length - 1);
          uC(FC), CC.forEach((CC => {
            CC.classList.remove("DocsHighlightActive")
          })), CC[FC].classList.add("DocsHighlightActive"), CC[FC].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [qC, CF]);
        const IF = (0, IC.useCallback)((CC => {
            if (!ZC.current) return;
            const FC = ZC.current.querySelectorAll(".DocsHighlight");
            if (0 === FC.length) return;
            const zC = (DC + CC + FC.length) % FC.length;
            uC(zC), dC(zC)
          }), [DC]),
          wF = (0, IC.useCallback)((CC => {
            var FC;
            const zC = null === (FC = RC[CC]) || void 0 === FC ? void 0 : FC.tabStep;
            zC && zC === lC && (0, HC.d)(zC), CC !== OC ? (TC(!0), bC(CC), uC(0), ZC.current && (ZC.current.scrollTop = 0), KC && dC(0)) : TC(!hC)
          }), [KC, OC, hC, lC]),
          cF = (0, IC.useCallback)((CC => {
            var FC;
            const zC = Array.from((null === (FC = ZC.current) || void 0 === FC ? void 0 : FC.querySelectorAll(".DocsH2, .DocsH3")) || []).find((FC => {
              var zC;
              return null === (zC = FC.textContent) || void 0 === zC ? void 0 : zC.includes(CC)
            }));
            zC && zC.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [ZC]),
          gF = (0, IC.useCallback)((CC => {
            var FC, zC;
            const IC = null !== (FC = null === (zC = xC.current) || void 0 === zC ? void 0 : zC.clientWidth) && void 0 !== FC ? FC : window.innerWidth,
              wC = Math.max(120, IC - 200);
            return Math.min(Math.max(CC, 120), wC)
          }), []),
          yF = (0, IC.useCallback)((() => {
            var CC;
            mC.current && (mC.current = !1, null === (CC = xC.current) || void 0 === CC || CC.classList.remove("DocsSidebarResizing"))
          }), []),
          kF = (0, IC.useCallback)((CC => {
            var FC;
            CC.preventDefault(), mC.current = !0, null === (FC = xC.current) || void 0 === FC || FC.classList.add("DocsSidebarResizing")
          }), []);
        (0, IC.useEffect)((() => {
          const CC = xC.current,
            FC = CC => {
              if (!mC.current || !xC.current) return;
              const FC = xC.current.getBoundingClientRect().left;
              XC(gF(CC.clientX - FC))
            };
          return window.addEventListener("mousemove", FC), window.addEventListener("mouseup", yF), () => {
            window.removeEventListener("mousemove", FC), window.removeEventListener("mouseup", yF), null === CC || void 0 === CC || CC.classList.remove("DocsSidebarResizing")
          }
        }), [gF, yF]);
        const GF = (0, IC.useCallback)((CC => {
          if (CC) {
            const [FC, zC] = CC.slice(1).split("-");
            zC && (LC.current = {
              docId: FC,
              subsection: zC
            }), FC && wF(FC)
          }
        }), [wF]);
        (0, IC.useEffect)((() => {
          const CC = LC.current;
          CC && OC === CC.docId && (setTimeout((() => {
            cF(CC.subsection)
          }), 0), LC.current = null)
        })), (0, IC.useEffect)((() => {
          if (!ZC.current) return;
          ZC.current.querySelectorAll("a.DocsAnchor").forEach((CC => {
            CC.addEventListener("click", (FC => {
              FC.preventDefault(), GF(CC.dataset.id)
            }))
          }))
        }), [OC, GF]);
        const vF = Object.values(RC).find((CC => (null === CC || void 0 === CC ? void 0 : CC.pageStep) === lC));
        return (0, iC.jsx)(aC.h, {
          tutorial: "docsOverview",
          step: null !== (MC = null === vF || void 0 === vF ? void 0 : vF.pageStep) && void 0 !== MC ? MC : "docsPanel",
          text: AC(null !== (NC = null === vF || void 0 === vF ? void 0 : vF.pageText) && void 0 !== NC ? NC : "codeEditor:tutorialDocsPanel"),
          enabled: fC,
          placement: "left",
          onPrevious: vF ? void 0 : JC,
          children: (0, iC.jsxs)("div", {
            className: "DocsPanel",
            ref: xC,
            children: [(0, iC.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, iC.jsx)("span", {
                className: "DocsPanelTitle",
                children: AC("general:docs")
              })
            }), (0, iC.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, iC.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: BC,
                  minWidth: BC,
                  maxWidth: BC
                },
                children: [(0, iC.jsx)(cC.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: CC => {
                    QC(CC), uC(0), dC(0)
                  }
                }, eC), (0, iC.jsx)("div", {
                  className: "DocsNavList",
                  children: KC ? YC.map((CC => (0, iC.jsxs)("div", {
                    className: yC()("DocsNavItem", "SearchResult", {
                      Active: CC.doc.id === (null === rC || void 0 === rC ? void 0 : rC.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      wF(CC.doc.id)
                    },
                    children: [(0, iC.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [CC.doc.title, (0, iC.jsx)("span", {
                        className: "SearchResultCount",
                        children: CC.matchCount
                      })]
                    }), (0, iC.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: PC(CC.snippet, EC)
                    })]
                  }, CC.doc.id))) : wC.e.map((CC => {
                    const FC = (0, iC.jsxs)("div", {
                        className: yC()("DocsNavItem", {
                          Active: CC.id === (null === rC || void 0 === rC ? void 0 : rC.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          wF(CC.id)
                        },
                        children: [(0, iC.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: CC.title
                        }), CC.subsections && CC.id === (null === rC || void 0 === rC ? void 0 : rC.id) && hC && (0, iC.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, iC.jsx)(WC.d, {
                            name: "angle-down"
                          })
                        }), CC.subsections && (CC.id !== (null === rC || void 0 === rC ? void 0 : rC.id) || !hC) && (0, iC.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, iC.jsx)(WC.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      zC = RC[CC.id];
                    return (0, iC.jsxs)(IC.Fragment, {
                      children: [zC && (0, iC.jsx)(aC.h, {
                        tutorial: "docsOverview",
                        step: zC.tabStep,
                        text: AC(zC.tabText),
                        enabled: fC,
                        placement: "left",
                        waitForClick: !0,
                        children: FC
                      }), !zC && FC, hC && CC.subsections && CC.id === (null === rC || void 0 === rC ? void 0 : rC.id) && CC.subsections.map((CC => (0, iC.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          cF(CC)
                        },
                        children: CC
                      }, CC)))]
                    }, CC.id)
                  }))
                }), (0, iC.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, iC.jsx)(VC.g, {
                    tooltipInner: AC("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, iC.jsx)(kC.h, {
                      className: "DocsSidebarButton",
                      onClick: tC,
                      children: AC("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, iC.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: kF
              }), (0, iC.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [KC && FF > 0 && (0, iC.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, iC.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [DC + 1, " / ", FF]
                  }), (0, iC.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      IF(-1)
                    },
                    children: "\u25b2"
                  }), (0, iC.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      IF(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, iC.jsx)("div", {
                  className: "DocsContent",
                  ref: ZC,
                  dangerouslySetInnerHTML: {
                    __html: CF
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
for (const CC in modules) Object.freeze(modules[CC]);