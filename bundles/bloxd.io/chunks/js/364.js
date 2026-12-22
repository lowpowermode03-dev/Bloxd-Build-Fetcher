export const id = 364;
export const ids = [364];
export const modules = {
  54837: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => mI
    });
    var AI = eI(73),
      XI = eI(7608),
      aI = eI(2203),
      KI = eI(1309),
      SI = eI.n(KI),
      fI = eI(1853),
      GI = eI(1438),
      uI = eI(7589),
      yI = eI(7639),
      TI = eI(7596),
      HI = eI(7601),
      vI = eI(1336);

    function cI(II) {
      return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function JI(II) {
      const LI = [];
      for (const aI of II.split("\n")) {
        const II = aI.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        II && LI.push({
          indent: II[1].replace(/\t/g, "  ").length,
          marker: II[2],
          content: II[3]
        })
      }
      let eI = "";
      const AI = [],
        XI = "-" !== LI[0].marker ? "ol" : "ul";
      for (const {
          indent: aI,
          content: KI
        }
        of LI) {
        for (; AI.length > 0 && aI < AI[AI.length - 1];) eI += `</${XI}></li>`, AI.pop();
        (0 === AI.length || aI > AI[AI.length - 1]) && (AI.length > 0 && (eI = eI.replace(/<\/li>$/, "")), eI += `<${XI} class="DocsList">`, AI.push(aI)), eI += `<li class="DocsListItem">${KI}</li>`
      }
      for (; AI.length > 0;) eI += `</${XI}>`, AI.pop(), AI.length > 0 && (eI += "</li>");
      return eI
    }
    uI.b.registerLanguage("javascript", TI.c), uI.b.registerLanguage("typescript", HI.d);

    function BI(II, LI) {
      const eI = cI(II).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${LI}" title="${eI}" aria-label="${eI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function hI(II, LI) {
      const eI = [],
        AI = II.toLowerCase(),
        XI = LI.toLowerCase();
      let aI = 0;
      for (; aI < II.length;) {
        const KI = AI.indexOf(XI, aI);
        if (-1 === KI) {
          eI.push(II.slice(aI));
          break
        }
        KI > aI && eI.push(II.slice(aI, KI)), eI.push((0, vI.jsx)("mark", {
          className: "DocsHighlight",
          children: II.slice(KI, KI + LI.length)
        }, KI)), aI = KI + LI.length
      }
      return eI
    }
    var pI = eI(1771),
      zI = eI(1745),
      dI = eI(38957),
      CI = eI(38961);
    const wI = {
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
      mI = (0, AI.memo)((function(II) {
        var LI, eI, KI, TI, HI, mI, UI;
        let {
          popOutDocs: sI,
          hideDocs: WI,
          tutorialEnabled: FI
        } = II;
        const [lI, nI] = (0, AI.useState)(XI.c[0].id), DI = (0, AI.useRef)(null), OI = (0, AI.useRef)(null), [MI, NI] = (0, AI.useState)(""), [ZI, jI] = (0, AI.useState)(0), [QI, iI] = (0, AI.useState)(null), [VI, EI] = (0, AI.useState)(!1), [xI, YI] = (0, AI.useState)(160), rI = (0, AI.useRef)(!1), RI = (0, AI.useRef)(null), qI = (0, dI.o)("docsOverview"), [tI, gI] = (0, AI.useState)(0), PI = Object.values(wI).some((II => (null === II || void 0 === II ? void 0 : II.tabStep) === qI));
        (0, AI.useEffect)((() => {
          PI && MI.length > 0 && (NI(""), gI((II => II + 1)))
        }), [PI, MI]);
        const bI = MI.length > 0,
          kI = (0, AI.useMemo)((() => function(II) {
            if (!II) return [];
            const LI = II.toLowerCase(),
              eI = [];
            for (const AI of XI.c) {
              const II = AI.content.toLowerCase();
              let XI = 0,
                aI = -1,
                KI = 0,
                SI = II.indexOf(LI, KI);
              for (; - 1 !== SI;) - 1 === aI && (aI = SI), XI++, KI = SI + LI.length, SI = II.indexOf(LI, KI);
              if (0 === XI) continue;
              const fI = Math.max(0, aI - 40),
                GI = Math.min(AI.content.length, aI + LI.length + 40),
                uI = (fI > 0 ? "..." : "") + AI.content.slice(fI, GI).replace(/\n/g, " ") + (GI < AI.content.length ? "..." : "");
              eI.push({
                doc: AI,
                matchCount: XI,
                snippet: uI
              })
            }
            return eI.sort(((II, LI) => LI.matchCount - II.matchCount)), eI
          }(MI)), [MI]),
          oI = bI ? null !== (LI = null !== (eI = null === (KI = kI.find((II => II.doc.id === lI))) || void 0 === KI ? void 0 : KI.doc) && void 0 !== eI ? eI : null === (TI = kI[0]) || void 0 === TI ? void 0 : TI.doc) && void 0 !== LI ? LI : null : null !== (HI = XI.c.find((II => II.id === lI))) && void 0 !== HI ? HI : XI.c[0],
          {
            t: IL
          } = (0, GI.C)(),
          LL = IL("codeEditor:copySnippet"),
          eL = (0, AI.useMemo)((() => oI ? function(II, LI, eI, AI) {
            let XI = LI;
            XI = XI.replace(/\r\n/g, "\n");
            const aI = [];
            XI = XI.replace(/```(\w*)\n([\s\S]*?)```/g, ((II, LI, AI) => {
              const XI = aI.length;
              let KI = cI(AI);
              try {
                KI = uI.b.highlight(AI.trimEnd(), {
                  language: LI
                }).value
              } catch (SI) {
                console.warn("Could not highlight documentation code block", SI)
              }
              return aI.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${LI}"><code>${KI}</code></pre>${BI(eI,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${XI}\0`
            })), XI = XI.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((LI, AI, XI) => {
              const KI = aI.length,
                SI = 2 === AI.length ? XI.replace(/^ (.*) $/, "$1") : XI;
              let fI = cI(SI);
              try {
                "apiReference" !== II && "callbacks" !== II || (fI = uI.b.highlight(SI.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (GI) {
                console.warn("Could not highlight documentation snippet", GI)
              }
              return aI.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${fI}</code>${BI(eI,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${KI}\0`
            })), XI = cI(XI), XI = XI.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), XI = XI.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), XI = XI.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), XI = XI.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), XI = XI.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), XI = XI.replace(new RegExp(yI.d.source, "gm"), ((II, LI, eI) => `<img class="DocsImage" src="${eI}" alt="${LI.replace(/"/g,"&quot;")}" loading="lazy">`)), XI = XI.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((II, LI, eI) => eI.startsWith("#") ? `<a class="DocsAnchor" data-id="${eI}">${LI}</a>` : `<a href="${eI}" target="_blank" rel="noopener noreferrer">${LI}</a>`)), XI = XI.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((II, LI, eI, AI) => `<table class="DocsTable"><thead><tr>${LI.split("|").slice(1,-1).map((II=>`<th>${II.trim()}</th>`)).join("")}</tr></thead><tbody>${AI.trim().split("\n").map((II=>`<tr>${II.split("|").slice(1,-1).map((II=>`<td>${II.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), XI = XI.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, JI), XI = XI.replace(/\n{2,}/g, "\n<br/>\n");
            for (let KI = 0; KI < aI.length; KI++) XI = XI.replace(`\0PLACEHOLDER_${KI}\0`, aI[KI]);
            if (AI) {
              const II = cI(AI).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                LI = new RegExp(II, "gi");
              XI = XI.replace(/([^<>]+)(?=<|$)/g, (II => II.replace(LI, (II => `<mark class="DocsHighlight">${II}</mark>`))))
            }
            return XI
          }(oI.id, oI.content, LL, bI ? MI : void 0) : ""), [oI, LL, bI, MI]);
        (0, AI.useEffect)((() => {
          const II = OI.current;
          if (!II) return;
          const LI = II => {
            var LI, eI, AI, XI, aI;
            const KI = null === (LI = (eI = II.target).closest) || void 0 === LI ? void 0 : LI.call(eI, ".DocsCopyButton");
            if (!KI) return;
            II.preventDefault(), II.stopPropagation();
            const SI = null !== (AI = null === (XI = KI.parentElement) || void 0 === XI || null === (aI = XI.querySelector("code")) || void 0 === aI ? void 0 : aI.textContent) && void 0 !== AI ? AI : "";
            navigator.clipboard.writeText(SI.trimEnd()).then((() => {
              KI.classList.add("Copied"), setTimeout((() => {
                KI.classList.remove("Copied")
              }), 1500)
            })).catch((II => {
              console.warn("Could not copy documentation code", II)
            }))
          };
          return II.addEventListener("click", LI, !0), () => {
            II.removeEventListener("click", LI, !0)
          }
        }), []);
        const [AL, XL] = (0, AI.useState)(0);
        (0, AI.useEffect)((() => {
          if (!bI || !OI.current) return void XL(0);
          const II = OI.current.querySelectorAll(".DocsHighlight").length;
          XL(II)
        }), [bI, eL]), (0, AI.useEffect)((() => {
          if (null === QI || !OI.current) return;
          iI(null);
          const II = OI.current.querySelectorAll(".DocsHighlight");
          if (0 === II.length) return;
          const LI = Math.min(QI, II.length - 1);
          jI(LI), II.forEach((II => {
            II.classList.remove("DocsHighlightActive")
          })), II[LI].classList.add("DocsHighlightActive"), II[LI].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [QI, eL]);
        const aL = (0, AI.useCallback)((II => {
            if (!OI.current) return;
            const LI = OI.current.querySelectorAll(".DocsHighlight");
            if (0 === LI.length) return;
            const eI = (ZI + II + LI.length) % LI.length;
            jI(eI), iI(eI)
          }), [ZI]),
          KL = (0, AI.useCallback)((II => {
            var LI;
            const eI = null === (LI = wI[II]) || void 0 === LI ? void 0 : LI.tabStep;
            eI && eI === qI && (0, CI.f)(eI), II !== lI ? (EI(!0), nI(II), jI(0), OI.current && (OI.current.scrollTop = 0), bI && iI(0)) : EI(!VI)
          }), [bI, lI, VI, qI]),
          SL = (0, AI.useCallback)((II => {
            var LI;
            const eI = Array.from((null === (LI = OI.current) || void 0 === LI ? void 0 : LI.querySelectorAll(".DocsH2, .DocsH3")) || []).find((LI => {
              var eI;
              return null === (eI = LI.textContent) || void 0 === eI ? void 0 : eI.includes(II)
            }));
            eI && eI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [OI]),
          fL = (0, AI.useCallback)((II => {
            var LI, eI;
            const AI = null !== (LI = null === (eI = DI.current) || void 0 === eI ? void 0 : eI.clientWidth) && void 0 !== LI ? LI : window.innerWidth,
              XI = Math.max(120, AI - 200);
            return Math.min(Math.max(II, 120), XI)
          }), []),
          GL = (0, AI.useCallback)((() => {
            var II;
            rI.current && (rI.current = !1, null === (II = DI.current) || void 0 === II || II.classList.remove("DocsSidebarResizing"))
          }), []),
          uL = (0, AI.useCallback)((II => {
            var LI;
            II.preventDefault(), rI.current = !0, null === (LI = DI.current) || void 0 === LI || LI.classList.add("DocsSidebarResizing")
          }), []);
        (0, AI.useEffect)((() => {
          const II = DI.current,
            LI = II => {
              if (!rI.current || !DI.current) return;
              const LI = DI.current.getBoundingClientRect().left;
              YI(fL(II.clientX - LI))
            };
          return window.addEventListener("mousemove", LI), window.addEventListener("mouseup", GL), () => {
            window.removeEventListener("mousemove", LI), window.removeEventListener("mouseup", GL), null === II || void 0 === II || II.classList.remove("DocsSidebarResizing")
          }
        }), [fL, GL]);
        const yL = (0, AI.useCallback)((II => {
          if (II) {
            const [LI, eI] = II.slice(1).split("-");
            eI && (RI.current = {
              docId: LI,
              subsection: eI
            }), LI && KL(LI)
          }
        }), [KL]);
        (0, AI.useEffect)((() => {
          const II = RI.current;
          II && lI === II.docId && (setTimeout((() => {
            SL(II.subsection)
          }), 0), RI.current = null)
        })), (0, AI.useEffect)((() => {
          if (!OI.current) return;
          OI.current.querySelectorAll("a.DocsAnchor").forEach((II => {
            II.addEventListener("click", (LI => {
              LI.preventDefault(), yL(II.dataset.id)
            }))
          }))
        }), [lI, yL]);
        const TL = Object.values(wI).find((II => (null === II || void 0 === II ? void 0 : II.pageStep) === qI));
        return (0, vI.jsx)(dI.m, {
          tutorial: "docsOverview",
          step: null !== (mI = null === TL || void 0 === TL ? void 0 : TL.pageStep) && void 0 !== mI ? mI : "docsPanel",
          text: IL(null !== (UI = null === TL || void 0 === TL ? void 0 : TL.pageText) && void 0 !== UI ? UI : "codeEditor:tutorialDocsPanel"),
          enabled: FI,
          placement: "left",
          onPrevious: TL ? void 0 : WI,
          children: (0, vI.jsxs)("div", {
            className: "DocsPanel",
            ref: DI,
            children: [(0, vI.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, vI.jsx)("span", {
                className: "DocsPanelTitle",
                children: IL("general:docs")
              })
            }), (0, vI.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, vI.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: xI,
                  minWidth: xI,
                  maxWidth: xI
                },
                children: [(0, vI.jsx)(aI.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: II => {
                    NI(II), jI(0), iI(0)
                  }
                }, tI), (0, vI.jsx)("div", {
                  className: "DocsNavList",
                  children: bI ? kI.map((II => (0, vI.jsxs)("div", {
                    className: SI()("DocsNavItem", "SearchResult", {
                      Active: II.doc.id === (null === oI || void 0 === oI ? void 0 : oI.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      KL(II.doc.id)
                    },
                    children: [(0, vI.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [II.doc.title, (0, vI.jsx)("span", {
                        className: "SearchResultCount",
                        children: II.matchCount
                      })]
                    }), (0, vI.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: hI(II.snippet, MI)
                    })]
                  }, II.doc.id))) : XI.c.map((II => {
                    const LI = (0, vI.jsxs)("div", {
                        className: SI()("DocsNavItem", {
                          Active: II.id === (null === oI || void 0 === oI ? void 0 : oI.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          KL(II.id)
                        },
                        children: [(0, vI.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: II.title
                        }), II.subsections && II.id === (null === oI || void 0 === oI ? void 0 : oI.id) && VI && (0, vI.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, vI.jsx)(pI.d, {
                            name: "angle-down"
                          })
                        }), II.subsections && (II.id !== (null === oI || void 0 === oI ? void 0 : oI.id) || !VI) && (0, vI.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, vI.jsx)(pI.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      eI = wI[II.id];
                    return (0, vI.jsxs)(AI.Fragment, {
                      children: [eI && (0, vI.jsx)(dI.m, {
                        tutorial: "docsOverview",
                        step: eI.tabStep,
                        text: IL(eI.tabText),
                        enabled: FI,
                        placement: "left",
                        waitForClick: !0,
                        children: LI
                      }), !eI && LI, VI && II.subsections && II.id === (null === oI || void 0 === oI ? void 0 : oI.id) && II.subsections.map((II => (0, vI.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          SL(II)
                        },
                        children: II
                      }, II)))]
                    }, II.id)
                  }))
                }), (0, vI.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, vI.jsx)(zI.c, {
                    tooltipInner: IL("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, vI.jsx)(fI.f, {
                      className: "DocsSidebarButton",
                      onClick: sI,
                      children: IL("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, vI.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: uL
              }), (0, vI.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [bI && AL > 0 && (0, vI.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, vI.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [ZI + 1, " / ", AL]
                  }), (0, vI.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      aL(-1)
                    },
                    children: "\u25b2"
                  }), (0, vI.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      aL(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, vI.jsx)("div", {
                  className: "DocsContent",
                  ref: OI,
                  dangerouslySetInnerHTML: {
                    __html: eL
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
for (const II in modules) Object.freeze(modules[II]);