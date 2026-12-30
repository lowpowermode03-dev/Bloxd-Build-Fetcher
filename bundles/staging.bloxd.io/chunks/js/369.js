export const id = 369;
export const ids = [369];
export const modules = {
  55526: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => cm
    });
    var dm = Um(50),
      xm = Um(8483),
      Am = Um(2317),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(1946),
      Lm = Um(6100),
      Fm = Um(1471),
      hm = Um(8455),
      bm = Um(8523),
      am = Um(8470),
      km = Um(8474),
      Rm = Um(1361);

    function lm(mm) {
      return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Im(mm) {
      const Hm = [];
      for (const Am of mm.split("\n")) {
        const mm = Am.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        mm && Hm.push({
          indent: mm[1].replace(/\t/g, "  ").length,
          marker: mm[2],
          content: mm[3]
        })
      }
      let Um = "";
      const dm = [],
        xm = "-" !== Hm[0].marker ? "ol" : "ul";
      for (const {
          indent: Am,
          content: Dm
        }
        of Hm) {
        for (; dm.length > 0 && Am < dm[dm.length - 1];) Um += `</${xm}></li>`, dm.pop();
        (0 === dm.length || Am > dm[dm.length - 1]) && (dm.length > 0 && (Um = Um.replace(/<\/li>$/, "")), Um += `<${xm} class="DocsList">`, dm.push(Am)), Um += `<li class="DocsListItem">${Dm}</li>`
      }
      for (; dm.length > 0;) Um += `</${xm}>`, dm.pop(), dm.length > 0 && (Um += "</li>");
      return Um
    }
    hm.e.registerLanguage("javascript", am.b), hm.e.registerLanguage("typescript", km.e);

    function Nm(mm, Hm) {
      const Um = lm(mm).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Hm}" title="${Um}" aria-label="${Um}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function sm(mm, Hm) {
      const Um = [],
        dm = mm.toLowerCase(),
        xm = Hm.toLowerCase();
      let Am = 0;
      for (; Am < mm.length;) {
        const Dm = dm.indexOf(xm, Am);
        if (-1 === Dm) {
          Um.push(mm.slice(Am));
          break
        }
        Dm > Am && Um.push(mm.slice(Am, Dm)), Um.push((0, Rm.jsx)("mark", {
          className: "DocsHighlight",
          children: mm.slice(Dm, Dm + Hm.length)
        }, Dm)), Am = Dm + Hm.length
      }
      return Um
    }
    var pm = Um(1844),
      Mm = Um(1822),
      Km = Um(39798),
      Qm = Um(39801);
    const qm = {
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
      cm = (0, dm.memo)((function(mm) {
        var Hm, Um, Dm, am, km, cm, Xm;
        let {
          popOutDocs: tm,
          hideDocs: jm,
          tutorialEnabled: Zm
        } = mm;
        const [Cm, nm] = (0, dm.useState)(xm.c[0].id), om = (0, dm.useRef)(null), zm = (0, dm.useRef)(null), [Jm, um] = (0, dm.useState)(""), [Tm, em] = (0, dm.useState)(0), [Sm, rm] = (0, dm.useState)(null), [gm, ym] = (0, dm.useState)(!1), [Em, Vm] = (0, dm.useState)(160), Wm = (0, dm.useRef)(!1), Om = (0, dm.useRef)(null), fm = (0, Km.i)("docsOverview"), [Gm, wm] = (0, dm.useState)(0), Ym = Object.values(qm).some((mm => (null === mm || void 0 === mm ? void 0 : mm.tabStep) === fm));
        (0, dm.useEffect)((() => {
          Ym && Jm.length > 0 && (um(""), wm((mm => mm + 1)))
        }), [Ym, Jm]);
        const im = Jm.length > 0,
          mH = (0, dm.useMemo)((() => function(mm) {
            if (!mm) return [];
            const Hm = mm.toLowerCase(),
              Um = [];
            for (const dm of xm.c) {
              const mm = dm.content.toLowerCase();
              let xm = 0,
                Am = -1,
                Dm = 0,
                Bm = mm.indexOf(Hm, Dm);
              for (; - 1 !== Bm;) - 1 === Am && (Am = Bm), xm++, Dm = Bm + Hm.length, Bm = mm.indexOf(Hm, Dm);
              if (0 === xm) continue;
              const Pm = Math.max(0, Am - 40),
                Lm = Math.min(dm.content.length, Am + Hm.length + 40),
                Fm = (Pm > 0 ? "..." : "") + dm.content.slice(Pm, Lm).replace(/\n/g, " ") + (Lm < dm.content.length ? "..." : "");
              Um.push({
                doc: dm,
                matchCount: xm,
                snippet: Fm
              })
            }
            return Um.sort(((mm, Hm) => Hm.matchCount - mm.matchCount)), Um
          }(Jm)), [Jm]),
          HH = im ? null !== (Hm = null !== (Um = null === (Dm = mH.find((mm => mm.doc.id === Cm))) || void 0 === Dm ? void 0 : Dm.doc) && void 0 !== Um ? Um : null === (am = mH[0]) || void 0 === am ? void 0 : am.doc) && void 0 !== Hm ? Hm : null : null !== (km = xm.c.find((mm => mm.id === Cm))) && void 0 !== km ? km : xm.c[0],
          {
            t: UH
          } = (0, Fm.I)(),
          dH = UH("codeEditor:copySnippet"),
          xH = (0, dm.useMemo)((() => HH ? function(mm, Hm, Um, dm) {
            let xm = Hm;
            xm = xm.replace(/\r\n/g, "\n");
            const Am = [];
            xm = xm.replace(/```(\w*)\n([\s\S]*?)```/g, ((mm, Hm, dm) => {
              const xm = Am.length;
              let Dm = lm(dm);
              try {
                Dm = hm.e.highlight(dm.trimEnd(), {
                  language: Hm
                }).value
              } catch (Bm) {
                console.warn("Could not highlight documentation code block", Bm)
              }
              return Am.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Hm}"><code>${Dm}</code></pre>${Nm(Um,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${xm}\0`
            })), xm = xm.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Hm, dm, xm) => {
              const Dm = Am.length,
                Bm = 2 === dm.length ? xm.replace(/^ (.*) $/, "$1") : xm;
              let Pm = lm(Bm);
              try {
                "apiReference" !== mm && "callbacks" !== mm || (Pm = hm.e.highlight(Bm.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Lm) {
                console.warn("Could not highlight documentation snippet", Lm)
              }
              return Am.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Pm}</code>${Nm(Um,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Dm}\0`
            })), xm = lm(xm), xm = xm.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), xm = xm.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), xm = xm.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), xm = xm.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), xm = xm.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), xm = xm.replace(new RegExp(bm.e.source, "gm"), ((mm, Hm, Um) => `<img class="DocsImage" src="${Um}" alt="${Hm.replace(/"/g,"&quot;")}" loading="lazy">`)), xm = xm.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((mm, Hm, Um) => Um.startsWith("#") ? `<a class="DocsAnchor" data-id="${Um}">${Hm}</a>` : `<a href="${Um}" target="_blank" rel="noopener noreferrer">${Hm}</a>`)), xm = xm.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((mm, Hm, Um, dm) => `<table class="DocsTable"><thead><tr>${Hm.split("|").slice(1,-1).map((mm=>`<th>${mm.trim()}</th>`)).join("")}</tr></thead><tbody>${dm.trim().split("\n").map((mm=>`<tr>${mm.split("|").slice(1,-1).map((mm=>`<td>${mm.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), xm = xm.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Im), xm = xm.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Dm = 0; Dm < Am.length; Dm++) xm = xm.replace(`\0PLACEHOLDER_${Dm}\0`, Am[Dm]);
            if (dm) {
              const mm = lm(dm).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Hm = new RegExp(mm, "gi");
              xm = xm.replace(/([^<>]+)(?=<|$)/g, (mm => mm.replace(Hm, (mm => `<mark class="DocsHighlight">${mm}</mark>`))))
            }
            return xm
          }(HH.id, HH.content, dH, im ? Jm : void 0) : ""), [HH, dH, im, Jm]);
        (0, dm.useEffect)((() => {
          const mm = zm.current;
          if (!mm) return;
          const Hm = mm => {
            var Hm, Um, dm, xm, Am;
            const Dm = null === (Hm = (Um = mm.target).closest) || void 0 === Hm ? void 0 : Hm.call(Um, ".DocsCopyButton");
            if (!Dm) return;
            mm.preventDefault(), mm.stopPropagation();
            const Bm = null !== (dm = null === (xm = Dm.parentElement) || void 0 === xm || null === (Am = xm.querySelector("code")) || void 0 === Am ? void 0 : Am.textContent) && void 0 !== dm ? dm : "";
            (0, Lm.g)(Bm.trimEnd()).then((() => {
              Dm.classList.add("Copied"), setTimeout((() => {
                Dm.classList.remove("Copied")
              }), 1500)
            })).catch((mm => {
              console.warn("Could not copy documentation code", mm)
            }))
          };
          return mm.addEventListener("click", Hm, !0), () => {
            mm.removeEventListener("click", Hm, !0)
          }
        }), []);
        const [AH, DH] = (0, dm.useState)(0);
        (0, dm.useEffect)((() => {
          if (!im || !zm.current) return void DH(0);
          const mm = zm.current.querySelectorAll(".DocsHighlight").length;
          DH(mm)
        }), [im, xH]), (0, dm.useEffect)((() => {
          if (null === Sm || !zm.current) return;
          rm(null);
          const mm = zm.current.querySelectorAll(".DocsHighlight");
          if (0 === mm.length) return;
          const Hm = Math.min(Sm, mm.length - 1);
          em(Hm), mm.forEach((mm => {
            mm.classList.remove("DocsHighlightActive")
          })), mm[Hm].classList.add("DocsHighlightActive"), mm[Hm].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Sm, xH]);
        const BH = (0, dm.useCallback)((mm => {
            if (!zm.current) return;
            const Hm = zm.current.querySelectorAll(".DocsHighlight");
            if (0 === Hm.length) return;
            const Um = (Tm + mm + Hm.length) % Hm.length;
            em(Um), rm(Um)
          }), [Tm]),
          PH = (0, dm.useCallback)((mm => {
            var Hm;
            const Um = null === (Hm = qm[mm]) || void 0 === Hm ? void 0 : Hm.tabStep;
            Um && Um === fm && (0, Qm.e)(Um), mm !== Cm ? (ym(!0), nm(mm), em(0), zm.current && (zm.current.scrollTop = 0), im && rm(0)) : ym(!gm)
          }), [im, Cm, gm, fm]),
          LH = (0, dm.useCallback)((mm => {
            var Hm;
            const Um = Array.from((null === (Hm = zm.current) || void 0 === Hm ? void 0 : Hm.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Hm => {
              var Um;
              return null === (Um = Hm.textContent) || void 0 === Um ? void 0 : Um.includes(mm)
            }));
            Um && Um.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [zm]),
          FH = (0, dm.useCallback)((mm => {
            var Hm, Um;
            const dm = null !== (Hm = null === (Um = om.current) || void 0 === Um ? void 0 : Um.clientWidth) && void 0 !== Hm ? Hm : window.innerWidth,
              xm = Math.max(120, dm - 200);
            return Math.min(Math.max(mm, 120), xm)
          }), []),
          hH = (0, dm.useCallback)((() => {
            var mm;
            Wm.current && (Wm.current = !1, null === (mm = om.current) || void 0 === mm || mm.classList.remove("DocsSidebarResizing"))
          }), []),
          bH = (0, dm.useCallback)((mm => {
            var Hm;
            mm.preventDefault(), Wm.current = !0, null === (Hm = om.current) || void 0 === Hm || Hm.classList.add("DocsSidebarResizing")
          }), []);
        (0, dm.useEffect)((() => {
          const mm = om.current,
            Hm = mm => {
              if (!Wm.current || !om.current) return;
              const Hm = om.current.getBoundingClientRect().left;
              Vm(FH(mm.clientX - Hm))
            };
          return window.addEventListener("mousemove", Hm), window.addEventListener("mouseup", hH), () => {
            window.removeEventListener("mousemove", Hm), window.removeEventListener("mouseup", hH), null === mm || void 0 === mm || mm.classList.remove("DocsSidebarResizing")
          }
        }), [FH, hH]);
        const aH = (0, dm.useCallback)((mm => {
          if (mm) {
            const [Hm, Um] = mm.slice(1).split("-");
            Um && (Om.current = {
              docId: Hm,
              subsection: Um
            }), Hm && PH(Hm)
          }
        }), [PH]);
        (0, dm.useEffect)((() => {
          const mm = Om.current;
          mm && Cm === mm.docId && (setTimeout((() => {
            LH(mm.subsection)
          }), 0), Om.current = null)
        })), (0, dm.useEffect)((() => {
          if (!zm.current) return;
          zm.current.querySelectorAll("a.DocsAnchor").forEach((mm => {
            mm.addEventListener("click", (Hm => {
              Hm.preventDefault(), aH(mm.dataset.id)
            }))
          }))
        }), [Cm, aH]);
        const kH = Object.values(qm).find((mm => (null === mm || void 0 === mm ? void 0 : mm.pageStep) === fm));
        return (0, Rm.jsx)(Km.g, {
          tutorial: "docsOverview",
          step: null !== (cm = null === kH || void 0 === kH ? void 0 : kH.pageStep) && void 0 !== cm ? cm : "docsPanel",
          text: UH(null !== (Xm = null === kH || void 0 === kH ? void 0 : kH.pageText) && void 0 !== Xm ? Xm : "codeEditor:tutorialDocsPanel"),
          enabled: Zm,
          placement: "left",
          onPrevious: kH ? void 0 : jm,
          children: (0, Rm.jsxs)("div", {
            className: "DocsPanel",
            ref: om,
            children: [(0, Rm.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Rm.jsx)("span", {
                className: "DocsPanelTitle",
                children: UH("general:docs")
              })
            }), (0, Rm.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Rm.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Em,
                  minWidth: Em,
                  maxWidth: Em
                },
                children: [(0, Rm.jsx)(Am.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: mm => {
                    um(mm), em(0), rm(0)
                  }
                }, Gm), (0, Rm.jsx)("div", {
                  className: "DocsNavList",
                  children: im ? mH.map((mm => (0, Rm.jsxs)("div", {
                    className: Bm()("DocsNavItem", "SearchResult", {
                      Active: mm.doc.id === (null === HH || void 0 === HH ? void 0 : HH.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      PH(mm.doc.id)
                    },
                    children: [(0, Rm.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [mm.doc.title, (0, Rm.jsx)("span", {
                        className: "SearchResultCount",
                        children: mm.matchCount
                      })]
                    }), (0, Rm.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: sm(mm.snippet, Jm)
                    })]
                  }, mm.doc.id))) : xm.c.map((mm => {
                    const Hm = (0, Rm.jsxs)("div", {
                        className: Bm()("DocsNavItem", {
                          Active: mm.id === (null === HH || void 0 === HH ? void 0 : HH.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          PH(mm.id)
                        },
                        children: [(0, Rm.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: mm.title
                        }), mm.subsections && mm.id === (null === HH || void 0 === HH ? void 0 : HH.id) && gm && (0, Rm.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Rm.jsx)(pm.d, {
                            name: "angle-down"
                          })
                        }), mm.subsections && (mm.id !== (null === HH || void 0 === HH ? void 0 : HH.id) || !gm) && (0, Rm.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Rm.jsx)(pm.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Um = qm[mm.id];
                    return (0, Rm.jsxs)(dm.Fragment, {
                      children: [Um && (0, Rm.jsx)(Km.g, {
                        tutorial: "docsOverview",
                        step: Um.tabStep,
                        text: UH(Um.tabText),
                        enabled: Zm,
                        placement: "left",
                        waitForClick: !0,
                        children: Hm
                      }), !Um && Hm, gm && mm.subsections && mm.id === (null === HH || void 0 === HH ? void 0 : HH.id) && mm.subsections.map((mm => (0, Rm.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          LH(mm)
                        },
                        children: mm
                      }, mm)))]
                    }, mm.id)
                  }))
                }), (0, Rm.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Rm.jsx)(Mm.d, {
                    tooltipInner: UH("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Rm.jsx)(Pm.d, {
                      className: "DocsSidebarButton",
                      onClick: tm,
                      children: UH("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Rm.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: bH
              }), (0, Rm.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [im && AH > 0 && (0, Rm.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Rm.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Tm + 1, " / ", AH]
                  }), (0, Rm.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      BH(-1)
                    },
                    children: "\u25b2"
                  }), (0, Rm.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      BH(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Rm.jsx)("div", {
                  className: "DocsContent",
                  ref: zm,
                  dangerouslySetInnerHTML: {
                    __html: xH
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
for (const mm in modules) Object.freeze(modules[mm]);