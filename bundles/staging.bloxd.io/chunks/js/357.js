export const id = 357;
export const ids = [357];
export const modules = {
  54160: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => hE
    });
    var uE = XE(86),
      OE = XE(7771),
      pE = XE(2306),
      lE = XE(1392),
      UE = XE.n(lE),
      DE = XE(1991),
      qE = XE(1530),
      CE = XE(7741),
      IE = XE(7804),
      cE = XE(7755),
      LE = XE(7763),
      ME = XE(1412);

    function eE(EE) {
      return EE.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function AE(EE) {
      const mE = [];
      for (const pE of EE.split("\n")) {
        const EE = pE.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        EE && mE.push({
          indent: EE[1].replace(/\t/g, "  ").length,
          marker: EE[2],
          content: EE[3]
        })
      }
      let XE = "";
      const uE = [],
        OE = "-" !== mE[0].marker ? "ol" : "ul";
      for (const {
          indent: pE,
          content: lE
        }
        of mE) {
        for (; uE.length > 0 && pE < uE[uE.length - 1];) XE += `</${OE}></li>`, uE.pop();
        (0 === uE.length || pE > uE[uE.length - 1]) && (uE.length > 0 && (XE = XE.replace(/<\/li>$/, "")), XE += `<${OE} class="DocsList">`, uE.push(pE)), XE += `<li class="DocsListItem">${lE}</li>`
      }
      for (; uE.length > 0;) XE += `</${OE}>`, uE.pop(), uE.length > 0 && (XE += "</li>");
      return XE
    }
    CE.d.registerLanguage("javascript", cE.c), CE.d.registerLanguage("typescript", LE.b);

    function PE(EE, mE) {
      const XE = eE(EE).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${mE}" title="${XE}" aria-label="${XE}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function oE(EE, mE) {
      const XE = [],
        uE = EE.toLowerCase(),
        OE = mE.toLowerCase();
      let pE = 0;
      for (; pE < EE.length;) {
        const lE = uE.indexOf(OE, pE);
        if (-1 === lE) {
          XE.push(EE.slice(pE));
          break
        }
        lE > pE && XE.push(EE.slice(pE, lE)), XE.push((0, ME.jsx)("mark", {
          className: "DocsHighlight",
          children: EE.slice(lE, lE + mE.length)
        }, lE)), pE = lE + mE.length
      }
      return XE
    }
    var JE = XE(1897),
      TE = XE(1865),
      yE = XE(38560),
      bE = XE(38564);
    const HE = {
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
      hE = (0, uE.memo)((function(EE) {
        var mE, XE, lE, cE, LE, hE, jE;
        let {
          popOutDocs: zE,
          hideDocs: QE,
          tutorialEnabled: SE
        } = EE;
        const [iE, sE] = (0, uE.useState)(OE.b[0].id), RE = (0, uE.useRef)(null), BE = (0, uE.useRef)(null), [fE, KE] = (0, uE.useState)(""), [gE, WE] = (0, uE.useState)(0), [xE, NE] = (0, uE.useState)(null), [FE, wE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(160), nE = (0, uE.useRef)(!1), VE = (0, uE.useRef)(null), YE = (0, yE.j)("docsOverview"), [kE, rE] = (0, uE.useState)(0), ZE = Object.values(HE).some((EE => (null === EE || void 0 === EE ? void 0 : EE.tabStep) === YE));
        (0, uE.useEffect)((() => {
          ZE && fE.length > 0 && (KE(""), rE((EE => EE + 1)))
        }), [ZE, fE]);
        const dE = fE.length > 0,
          aE = (0, uE.useMemo)((() => function(EE) {
            if (!EE) return [];
            const mE = EE.toLowerCase(),
              XE = [];
            for (const uE of OE.b) {
              const EE = uE.content.toLowerCase();
              let OE = 0,
                pE = -1,
                lE = 0,
                UE = EE.indexOf(mE, lE);
              for (; - 1 !== UE;) - 1 === pE && (pE = UE), OE++, lE = UE + mE.length, UE = EE.indexOf(mE, lE);
              if (0 === OE) continue;
              const DE = Math.max(0, pE - 40),
                qE = Math.min(uE.content.length, pE + mE.length + 40),
                CE = (DE > 0 ? "..." : "") + uE.content.slice(DE, qE).replace(/\n/g, " ") + (qE < uE.content.length ? "..." : "");
              XE.push({
                doc: uE,
                matchCount: OE,
                snippet: CE
              })
            }
            return XE.sort(((EE, mE) => mE.matchCount - EE.matchCount)), XE
          }(fE)), [fE]),
          tE = dE ? null !== (mE = null !== (XE = null === (lE = aE.find((EE => EE.doc.id === iE))) || void 0 === lE ? void 0 : lE.doc) && void 0 !== XE ? XE : null === (cE = aE[0]) || void 0 === cE ? void 0 : cE.doc) && void 0 !== mE ? mE : null : null !== (LE = OE.b.find((EE => EE.id === iE))) && void 0 !== LE ? LE : OE.b[0],
          {
            t: Em
          } = (0, qE.F)(),
          mm = Em("codeEditor:copySnippet"),
          Xm = (0, uE.useMemo)((() => tE ? function(EE, mE, XE, uE) {
            let OE = mE;
            OE = OE.replace(/\r\n/g, "\n");
            const pE = [];
            OE = OE.replace(/```(\w*)\n([\s\S]*?)```/g, ((EE, mE, uE) => {
              const OE = pE.length;
              let lE = eE(uE);
              try {
                lE = CE.d.highlight(uE.trimEnd(), {
                  language: mE
                }).value
              } catch (UE) {
                console.warn("Could not highlight documentation code block", UE)
              }
              return pE.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${mE}"><code>${lE}</code></pre>${PE(XE,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${OE}\0`
            })), OE = OE.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((mE, uE, OE) => {
              const lE = pE.length,
                UE = 2 === uE.length ? OE.replace(/^ (.*) $/, "$1") : OE;
              let DE = eE(UE);
              try {
                "apiReference" !== EE && "callbacks" !== EE || (DE = CE.d.highlight(UE.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (qE) {
                console.warn("Could not highlight documentation snippet", qE)
              }
              return pE.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${DE}</code>${PE(XE,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${lE}\0`
            })), OE = eE(OE), OE = OE.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), OE = OE.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), OE = OE.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), OE = OE.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), OE = OE.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), OE = OE.replace(new RegExp(IE.c.source, "gm"), ((EE, mE, XE) => `<img class="DocsImage" src="${XE}" alt="${mE.replace(/"/g,"&quot;")}" loading="lazy">`)), OE = OE.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((EE, mE, XE) => XE.startsWith("#") ? `<a class="DocsAnchor" data-id="${XE}">${mE}</a>` : `<a href="${XE}" target="_blank" rel="noopener noreferrer">${mE}</a>`)), OE = OE.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((EE, mE, XE, uE) => `<table class="DocsTable"><thead><tr>${mE.split("|").slice(1,-1).map((EE=>`<th>${EE.trim()}</th>`)).join("")}</tr></thead><tbody>${uE.trim().split("\n").map((EE=>`<tr>${EE.split("|").slice(1,-1).map((EE=>`<td>${EE.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), OE = OE.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, AE), OE = OE.replace(/\n{2,}/g, "\n<br/>\n");
            for (let lE = 0; lE < pE.length; lE++) OE = OE.replace(`\0PLACEHOLDER_${lE}\0`, pE[lE]);
            if (uE) {
              const EE = eE(uE).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                mE = new RegExp(EE, "gi");
              OE = OE.replace(/([^<>]+)(?=<|$)/g, (EE => EE.replace(mE, (EE => `<mark class="DocsHighlight">${EE}</mark>`))))
            }
            return OE
          }(tE.id, tE.content, mm, dE ? fE : void 0) : ""), [tE, mm, dE, fE]);
        (0, uE.useEffect)((() => {
          const EE = BE.current;
          if (!EE) return;
          const mE = EE => {
            var mE, XE, uE, OE, pE;
            const lE = null === (mE = (XE = EE.target).closest) || void 0 === mE ? void 0 : mE.call(XE, ".DocsCopyButton");
            if (!lE) return;
            EE.preventDefault(), EE.stopPropagation();
            const UE = null !== (uE = null === (OE = lE.parentElement) || void 0 === OE || null === (pE = OE.querySelector("code")) || void 0 === pE ? void 0 : pE.textContent) && void 0 !== uE ? uE : "";
            navigator.clipboard.writeText(UE.trimEnd()).then((() => {
              lE.classList.add("Copied"), setTimeout((() => {
                lE.classList.remove("Copied")
              }), 1500)
            })).catch((EE => {
              console.warn("Could not copy documentation code", EE)
            }))
          };
          return EE.addEventListener("click", mE, !0), () => {
            EE.removeEventListener("click", mE, !0)
          }
        }), []);
        const [um, Om] = (0, uE.useState)(0);
        (0, uE.useEffect)((() => {
          if (!dE || !BE.current) return void Om(0);
          const EE = BE.current.querySelectorAll(".DocsHighlight").length;
          Om(EE)
        }), [dE, Xm]), (0, uE.useEffect)((() => {
          if (null === xE || !BE.current) return;
          NE(null);
          const EE = BE.current.querySelectorAll(".DocsHighlight");
          if (0 === EE.length) return;
          const mE = Math.min(xE, EE.length - 1);
          WE(mE), EE.forEach((EE => {
            EE.classList.remove("DocsHighlightActive")
          })), EE[mE].classList.add("DocsHighlightActive"), EE[mE].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [xE, Xm]);
        const pm = (0, uE.useCallback)((EE => {
            if (!BE.current) return;
            const mE = BE.current.querySelectorAll(".DocsHighlight");
            if (0 === mE.length) return;
            const XE = (gE + EE + mE.length) % mE.length;
            WE(XE), NE(XE)
          }), [gE]),
          lm = (0, uE.useCallback)((EE => {
            var mE;
            const XE = null === (mE = HE[EE]) || void 0 === mE ? void 0 : mE.tabStep;
            XE && XE === YE && (0, bE.f)(XE), EE !== iE ? (wE(!0), sE(EE), WE(0), BE.current && (BE.current.scrollTop = 0), dE && NE(0)) : wE(!FE)
          }), [dE, iE, FE, YE]),
          Um = (0, uE.useCallback)((EE => {
            var mE;
            const XE = Array.from((null === (mE = BE.current) || void 0 === mE ? void 0 : mE.querySelectorAll(".DocsH2, .DocsH3")) || []).find((mE => {
              var XE;
              return null === (XE = mE.textContent) || void 0 === XE ? void 0 : XE.includes(EE)
            }));
            XE && XE.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [BE]),
          Dm = (0, uE.useCallback)((EE => {
            var mE, XE;
            const uE = null !== (mE = null === (XE = RE.current) || void 0 === XE ? void 0 : XE.clientWidth) && void 0 !== mE ? mE : window.innerWidth,
              OE = Math.max(120, uE - 200);
            return Math.min(Math.max(EE, 120), OE)
          }), []),
          qm = (0, uE.useCallback)((() => {
            var EE;
            nE.current && (nE.current = !1, null === (EE = RE.current) || void 0 === EE || EE.classList.remove("DocsSidebarResizing"))
          }), []),
          Cm = (0, uE.useCallback)((EE => {
            var mE;
            EE.preventDefault(), nE.current = !0, null === (mE = RE.current) || void 0 === mE || mE.classList.add("DocsSidebarResizing")
          }), []);
        (0, uE.useEffect)((() => {
          const EE = RE.current,
            mE = EE => {
              if (!nE.current || !RE.current) return;
              const mE = RE.current.getBoundingClientRect().left;
              vE(Dm(EE.clientX - mE))
            };
          return window.addEventListener("mousemove", mE), window.addEventListener("mouseup", qm), () => {
            window.removeEventListener("mousemove", mE), window.removeEventListener("mouseup", qm), null === EE || void 0 === EE || EE.classList.remove("DocsSidebarResizing")
          }
        }), [Dm, qm]);
        const Im = (0, uE.useCallback)((EE => {
          if (EE) {
            const [mE, XE] = EE.slice(1).split("-");
            XE && (VE.current = {
              docId: mE,
              subsection: XE
            }), mE && lm(mE)
          }
        }), [lm]);
        (0, uE.useEffect)((() => {
          const EE = VE.current;
          EE && iE === EE.docId && (setTimeout((() => {
            Um(EE.subsection)
          }), 0), VE.current = null)
        })), (0, uE.useEffect)((() => {
          if (!BE.current) return;
          BE.current.querySelectorAll("a.DocsAnchor").forEach((EE => {
            EE.addEventListener("click", (mE => {
              mE.preventDefault(), Im(EE.dataset.id)
            }))
          }))
        }), [iE, Im]);
        const cm = Object.values(HE).find((EE => (null === EE || void 0 === EE ? void 0 : EE.pageStep) === YE));
        return (0, ME.jsx)(yE.f, {
          tutorial: "docsOverview",
          step: null !== (hE = null === cm || void 0 === cm ? void 0 : cm.pageStep) && void 0 !== hE ? hE : "docsPanel",
          text: Em(null !== (jE = null === cm || void 0 === cm ? void 0 : cm.pageText) && void 0 !== jE ? jE : "codeEditor:tutorialDocsPanel"),
          enabled: SE,
          placement: "left",
          onPrevious: cm ? void 0 : QE,
          children: (0, ME.jsxs)("div", {
            className: "DocsPanel",
            ref: RE,
            children: [(0, ME.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, ME.jsx)("span", {
                className: "DocsPanelTitle",
                children: Em("general:docs")
              })
            }), (0, ME.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, ME.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: GE,
                  minWidth: GE,
                  maxWidth: GE
                },
                children: [(0, ME.jsx)(pE.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: EE => {
                    KE(EE), WE(0), NE(0)
                  }
                }, kE), (0, ME.jsx)("div", {
                  className: "DocsNavList",
                  children: dE ? aE.map((EE => (0, ME.jsxs)("div", {
                    className: UE()("DocsNavItem", "SearchResult", {
                      Active: EE.doc.id === (null === tE || void 0 === tE ? void 0 : tE.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      lm(EE.doc.id)
                    },
                    children: [(0, ME.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [EE.doc.title, (0, ME.jsx)("span", {
                        className: "SearchResultCount",
                        children: EE.matchCount
                      })]
                    }), (0, ME.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: oE(EE.snippet, fE)
                    })]
                  }, EE.doc.id))) : OE.b.map((EE => {
                    const mE = (0, ME.jsxs)("div", {
                        className: UE()("DocsNavItem", {
                          Active: EE.id === (null === tE || void 0 === tE ? void 0 : tE.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          lm(EE.id)
                        },
                        children: [(0, ME.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: EE.title
                        }), EE.subsections && EE.id === (null === tE || void 0 === tE ? void 0 : tE.id) && FE && (0, ME.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ME.jsx)(JE.d, {
                            name: "angle-down"
                          })
                        }), EE.subsections && (EE.id !== (null === tE || void 0 === tE ? void 0 : tE.id) || !FE) && (0, ME.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ME.jsx)(JE.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      XE = HE[EE.id];
                    return (0, ME.jsxs)(uE.Fragment, {
                      children: [XE && (0, ME.jsx)(yE.f, {
                        tutorial: "docsOverview",
                        step: XE.tabStep,
                        text: Em(XE.tabText),
                        enabled: SE,
                        placement: "left",
                        waitForClick: !0,
                        children: mE
                      }), !XE && mE, FE && EE.subsections && EE.id === (null === tE || void 0 === tE ? void 0 : tE.id) && EE.subsections.map((EE => (0, ME.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Um(EE)
                        },
                        children: EE
                      }, EE)))]
                    }, EE.id)
                  }))
                }), (0, ME.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, ME.jsx)(TE.g, {
                    tooltipInner: Em("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, ME.jsx)(DE.f, {
                      className: "DocsSidebarButton",
                      onClick: zE,
                      children: Em("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, ME.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Cm
              }), (0, ME.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [dE && um > 0 && (0, ME.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, ME.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [gE + 1, " / ", um]
                  }), (0, ME.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pm(-1)
                    },
                    children: "\u25b2"
                  }), (0, ME.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pm(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, ME.jsx)("div", {
                  className: "DocsContent",
                  ref: BE,
                  dangerouslySetInnerHTML: {
                    __html: Xm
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
for (const EE in modules) Object.freeze(modules[EE]);