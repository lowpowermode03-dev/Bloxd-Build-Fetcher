export const id = 365;
export const ids = [365];
export const modules = {
  54910: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => qi
    });
    var ei = Ui(80),
      Ri = Ui(8037),
      Wi = Ui(2304),
      mi = Ui(1320),
      li = Ui.n(mi),
      Gi = Ui(1939),
      Ii = Ui(1470),
      vi = Ui(8017),
      Si = Ui(8068),
      Pi = Ui(8029),
      Di = Ui(8034),
      Zi = Ui(1366);

    function Xi(ii) {
      return ii.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Qi(ii) {
      const ui = [];
      for (const Wi of ii.split("\n")) {
        const ii = Wi.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        ii && ui.push({
          indent: ii[1].replace(/\t/g, "  ").length,
          marker: ii[2],
          content: ii[3]
        })
      }
      let Ui = "";
      const ei = [],
        Ri = "-" !== ui[0].marker ? "ol" : "ul";
      for (const {
          indent: Wi,
          content: mi
        }
        of ui) {
        for (; ei.length > 0 && Wi < ei[ei.length - 1];) Ui += `</${Ri}></li>`, ei.pop();
        (0 === ei.length || Wi > ei[ei.length - 1]) && (ei.length > 0 && (Ui = Ui.replace(/<\/li>$/, "")), Ui += `<${Ri} class="DocsList">`, ei.push(Wi)), Ui += `<li class="DocsListItem">${mi}</li>`
      }
      for (; ei.length > 0;) Ui += `</${Ri}>`, ei.pop(), ei.length > 0 && (Ui += "</li>");
      return Ui
    }
    vi.b.registerLanguage("javascript", Pi.e), vi.b.registerLanguage("typescript", Di.c);

    function zi(ii, ui) {
      const Ui = Xi(ii).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${ui}" title="${Ui}" aria-label="${Ui}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Yi(ii, ui) {
      const Ui = [],
        ei = ii.toLowerCase(),
        Ri = ui.toLowerCase();
      let Wi = 0;
      for (; Wi < ii.length;) {
        const mi = ei.indexOf(Ri, Wi);
        if (-1 === mi) {
          Ui.push(ii.slice(Wi));
          break
        }
        mi > Wi && Ui.push(ii.slice(Wi, mi)), Ui.push((0, Zi.jsx)("mark", {
          className: "DocsHighlight",
          children: ii.slice(mi, mi + ui.length)
        }, mi)), Wi = mi + ui.length
      }
      return Ui
    }
    var di = Ui(1845),
      si = Ui(1815),
      Oi = Ui(39059),
      ti = Ui(39066);
    const Ti = {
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
      qi = (0, ei.memo)((function(ii) {
        var ui, Ui, mi, Pi, Di, qi, gi;
        let {
          popOutDocs: ri,
          hideDocs: ki,
          tutorialEnabled: ji
        } = ii;
        const [ni, Vi] = (0, ei.useState)(Ri.d[0].id), Hi = (0, ei.useRef)(null), Ei = (0, ei.useRef)(null), [fi, Ni] = (0, ei.useState)(""), [yi, Ki] = (0, ei.useState)(0), [ci, oi] = (0, ei.useState)(null), [Fi, xi] = (0, ei.useState)(!1), [ai, Ai] = (0, ei.useState)(160), Mi = (0, ei.useRef)(!1), bi = (0, ei.useRef)(null), Ji = (0, Oi.j)("docsOverview"), [wi, Bi] = (0, ei.useState)(0), Li = Object.values(Ti).some((ii => (null === ii || void 0 === ii ? void 0 : ii.tabStep) === Ji));
        (0, ei.useEffect)((() => {
          Li && fi.length > 0 && (Ni(""), Bi((ii => ii + 1)))
        }), [Li, fi]);
        const Ci = fi.length > 0,
          iu = (0, ei.useMemo)((() => function(ii) {
            if (!ii) return [];
            const ui = ii.toLowerCase(),
              Ui = [];
            for (const ei of Ri.d) {
              const ii = ei.content.toLowerCase();
              let Ri = 0,
                Wi = -1,
                mi = 0,
                li = ii.indexOf(ui, mi);
              for (; - 1 !== li;) - 1 === Wi && (Wi = li), Ri++, mi = li + ui.length, li = ii.indexOf(ui, mi);
              if (0 === Ri) continue;
              const Gi = Math.max(0, Wi - 40),
                Ii = Math.min(ei.content.length, Wi + ui.length + 40),
                vi = (Gi > 0 ? "..." : "") + ei.content.slice(Gi, Ii).replace(/\n/g, " ") + (Ii < ei.content.length ? "..." : "");
              Ui.push({
                doc: ei,
                matchCount: Ri,
                snippet: vi
              })
            }
            return Ui.sort(((ii, ui) => ui.matchCount - ii.matchCount)), Ui
          }(fi)), [fi]),
          uu = Ci ? null !== (ui = null !== (Ui = null === (mi = iu.find((ii => ii.doc.id === ni))) || void 0 === mi ? void 0 : mi.doc) && void 0 !== Ui ? Ui : null === (Pi = iu[0]) || void 0 === Pi ? void 0 : Pi.doc) && void 0 !== ui ? ui : null : null !== (Di = Ri.d.find((ii => ii.id === ni))) && void 0 !== Di ? Di : Ri.d[0],
          {
            t: Uu
          } = (0, Ii.H)(),
          eu = Uu("codeEditor:copySnippet"),
          Ru = (0, ei.useMemo)((() => uu ? function(ii, ui, Ui, ei) {
            let Ri = ui;
            Ri = Ri.replace(/\r\n/g, "\n");
            const Wi = [];
            Ri = Ri.replace(/```(\w*)\n([\s\S]*?)```/g, ((ii, ui, ei) => {
              const Ri = Wi.length;
              let mi = Xi(ei);
              try {
                mi = vi.b.highlight(ei.trimEnd(), {
                  language: ui
                }).value
              } catch (li) {
                console.warn("Could not highlight documentation code block", li)
              }
              return Wi.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${ui}"><code>${mi}</code></pre>${zi(Ui,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Ri}\0`
            })), Ri = Ri.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((ui, ei, Ri) => {
              const mi = Wi.length,
                li = 2 === ei.length ? Ri.replace(/^ (.*) $/, "$1") : Ri;
              let Gi = Xi(li);
              try {
                "apiReference" !== ii && "callbacks" !== ii || (Gi = vi.b.highlight(li.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Ii) {
                console.warn("Could not highlight documentation snippet", Ii)
              }
              return Wi.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Gi}</code>${zi(Ui,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${mi}\0`
            })), Ri = Xi(Ri), Ri = Ri.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Ri = Ri.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Ri = Ri.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Ri = Ri.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Ri = Ri.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Ri = Ri.replace(new RegExp(Si.e.source, "gm"), ((ii, ui, Ui) => `<img class="DocsImage" src="${Ui}" alt="${ui.replace(/"/g,"&quot;")}" loading="lazy">`)), Ri = Ri.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ii, ui, Ui) => Ui.startsWith("#") ? `<a class="DocsAnchor" data-id="${Ui}">${ui}</a>` : `<a href="${Ui}" target="_blank" rel="noopener noreferrer">${ui}</a>`)), Ri = Ri.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ii, ui, Ui, ei) => `<table class="DocsTable"><thead><tr>${ui.split("|").slice(1,-1).map((ii=>`<th>${ii.trim()}</th>`)).join("")}</tr></thead><tbody>${ei.trim().split("\n").map((ii=>`<tr>${ii.split("|").slice(1,-1).map((ii=>`<td>${ii.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Ri = Ri.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Qi), Ri = Ri.replace(/\n{2,}/g, "\n<br/>\n");
            for (let mi = 0; mi < Wi.length; mi++) Ri = Ri.replace(`\0PLACEHOLDER_${mi}\0`, Wi[mi]);
            if (ei) {
              const ii = Xi(ei).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                ui = new RegExp(ii, "gi");
              Ri = Ri.replace(/([^<>]+)(?=<|$)/g, (ii => ii.replace(ui, (ii => `<mark class="DocsHighlight">${ii}</mark>`))))
            }
            return Ri
          }(uu.id, uu.content, eu, Ci ? fi : void 0) : ""), [uu, eu, Ci, fi]);
        (0, ei.useEffect)((() => {
          const ii = Ei.current;
          if (!ii) return;
          const ui = ii => {
            var ui, Ui, ei, Ri, Wi;
            const mi = null === (ui = (Ui = ii.target).closest) || void 0 === ui ? void 0 : ui.call(Ui, ".DocsCopyButton");
            if (!mi) return;
            ii.preventDefault(), ii.stopPropagation();
            const li = null !== (ei = null === (Ri = mi.parentElement) || void 0 === Ri || null === (Wi = Ri.querySelector("code")) || void 0 === Wi ? void 0 : Wi.textContent) && void 0 !== ei ? ei : "";
            navigator.clipboard.writeText(li.trimEnd()).then((() => {
              mi.classList.add("Copied"), setTimeout((() => {
                mi.classList.remove("Copied")
              }), 1500)
            })).catch((ii => {
              console.warn("Could not copy documentation code", ii)
            }))
          };
          return ii.addEventListener("click", ui, !0), () => {
            ii.removeEventListener("click", ui, !0)
          }
        }), []);
        const [Wu, mu] = (0, ei.useState)(0);
        (0, ei.useEffect)((() => {
          if (!Ci || !Ei.current) return void mu(0);
          const ii = Ei.current.querySelectorAll(".DocsHighlight").length;
          mu(ii)
        }), [Ci, Ru]), (0, ei.useEffect)((() => {
          if (null === ci || !Ei.current) return;
          oi(null);
          const ii = Ei.current.querySelectorAll(".DocsHighlight");
          if (0 === ii.length) return;
          const ui = Math.min(ci, ii.length - 1);
          Ki(ui), ii.forEach((ii => {
            ii.classList.remove("DocsHighlightActive")
          })), ii[ui].classList.add("DocsHighlightActive"), ii[ui].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [ci, Ru]);
        const lu = (0, ei.useCallback)((ii => {
            if (!Ei.current) return;
            const ui = Ei.current.querySelectorAll(".DocsHighlight");
            if (0 === ui.length) return;
            const Ui = (yi + ii + ui.length) % ui.length;
            Ki(Ui), oi(Ui)
          }), [yi]),
          Gu = (0, ei.useCallback)((ii => {
            var ui;
            const Ui = null === (ui = Ti[ii]) || void 0 === ui ? void 0 : ui.tabStep;
            Ui && Ui === Ji && (0, ti.e)(Ui), ii !== ni ? (xi(!0), Vi(ii), Ki(0), Ei.current && (Ei.current.scrollTop = 0), Ci && oi(0)) : xi(!Fi)
          }), [Ci, ni, Fi, Ji]),
          Iu = (0, ei.useCallback)((ii => {
            var ui;
            const Ui = Array.from((null === (ui = Ei.current) || void 0 === ui ? void 0 : ui.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ui => {
              var Ui;
              return null === (Ui = ui.textContent) || void 0 === Ui ? void 0 : Ui.includes(ii)
            }));
            Ui && Ui.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Ei]),
          vu = (0, ei.useCallback)((ii => {
            var ui, Ui;
            const ei = null !== (ui = null === (Ui = Hi.current) || void 0 === Ui ? void 0 : Ui.clientWidth) && void 0 !== ui ? ui : window.innerWidth,
              Ri = Math.max(120, ei - 200);
            return Math.min(Math.max(ii, 120), Ri)
          }), []),
          Su = (0, ei.useCallback)((() => {
            var ii;
            Mi.current && (Mi.current = !1, null === (ii = Hi.current) || void 0 === ii || ii.classList.remove("DocsSidebarResizing"))
          }), []),
          Pu = (0, ei.useCallback)((ii => {
            var ui;
            ii.preventDefault(), Mi.current = !0, null === (ui = Hi.current) || void 0 === ui || ui.classList.add("DocsSidebarResizing")
          }), []);
        (0, ei.useEffect)((() => {
          const ii = Hi.current,
            ui = ii => {
              if (!Mi.current || !Hi.current) return;
              const ui = Hi.current.getBoundingClientRect().left;
              Ai(vu(ii.clientX - ui))
            };
          return window.addEventListener("mousemove", ui), window.addEventListener("mouseup", Su), () => {
            window.removeEventListener("mousemove", ui), window.removeEventListener("mouseup", Su), null === ii || void 0 === ii || ii.classList.remove("DocsSidebarResizing")
          }
        }), [vu, Su]);
        const Du = (0, ei.useCallback)((ii => {
          if (ii) {
            const [ui, Ui] = ii.slice(1).split("-");
            Ui && (bi.current = {
              docId: ui,
              subsection: Ui
            }), ui && Gu(ui)
          }
        }), [Gu]);
        (0, ei.useEffect)((() => {
          const ii = bi.current;
          ii && ni === ii.docId && (setTimeout((() => {
            Iu(ii.subsection)
          }), 0), bi.current = null)
        })), (0, ei.useEffect)((() => {
          if (!Ei.current) return;
          Ei.current.querySelectorAll("a.DocsAnchor").forEach((ii => {
            ii.addEventListener("click", (ui => {
              ui.preventDefault(), Du(ii.dataset.id)
            }))
          }))
        }), [ni, Du]);
        const Zu = Object.values(Ti).find((ii => (null === ii || void 0 === ii ? void 0 : ii.pageStep) === Ji));
        return (0, Zi.jsx)(Oi.h, {
          tutorial: "docsOverview",
          step: null !== (qi = null === Zu || void 0 === Zu ? void 0 : Zu.pageStep) && void 0 !== qi ? qi : "docsPanel",
          text: Uu(null !== (gi = null === Zu || void 0 === Zu ? void 0 : Zu.pageText) && void 0 !== gi ? gi : "codeEditor:tutorialDocsPanel"),
          enabled: ji,
          placement: "left",
          onPrevious: Zu ? void 0 : ki,
          children: (0, Zi.jsxs)("div", {
            className: "DocsPanel",
            ref: Hi,
            children: [(0, Zi.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Zi.jsx)("span", {
                className: "DocsPanelTitle",
                children: Uu("general:docs")
              })
            }), (0, Zi.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Zi.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: ai,
                  minWidth: ai,
                  maxWidth: ai
                },
                children: [(0, Zi.jsx)(Wi.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ii => {
                    Ni(ii), Ki(0), oi(0)
                  }
                }, wi), (0, Zi.jsx)("div", {
                  className: "DocsNavList",
                  children: Ci ? iu.map((ii => (0, Zi.jsxs)("div", {
                    className: li()("DocsNavItem", "SearchResult", {
                      Active: ii.doc.id === (null === uu || void 0 === uu ? void 0 : uu.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Gu(ii.doc.id)
                    },
                    children: [(0, Zi.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ii.doc.title, (0, Zi.jsx)("span", {
                        className: "SearchResultCount",
                        children: ii.matchCount
                      })]
                    }), (0, Zi.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Yi(ii.snippet, fi)
                    })]
                  }, ii.doc.id))) : Ri.d.map((ii => {
                    const ui = (0, Zi.jsxs)("div", {
                        className: li()("DocsNavItem", {
                          Active: ii.id === (null === uu || void 0 === uu ? void 0 : uu.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Gu(ii.id)
                        },
                        children: [(0, Zi.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ii.title
                        }), ii.subsections && ii.id === (null === uu || void 0 === uu ? void 0 : uu.id) && Fi && (0, Zi.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Zi.jsx)(di.e, {
                            name: "angle-down"
                          })
                        }), ii.subsections && (ii.id !== (null === uu || void 0 === uu ? void 0 : uu.id) || !Fi) && (0, Zi.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Zi.jsx)(di.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Ui = Ti[ii.id];
                    return (0, Zi.jsxs)(ei.Fragment, {
                      children: [Ui && (0, Zi.jsx)(Oi.h, {
                        tutorial: "docsOverview",
                        step: Ui.tabStep,
                        text: Uu(Ui.tabText),
                        enabled: ji,
                        placement: "left",
                        waitForClick: !0,
                        children: ui
                      }), !Ui && ui, Fi && ii.subsections && ii.id === (null === uu || void 0 === uu ? void 0 : uu.id) && ii.subsections.map((ii => (0, Zi.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Iu(ii)
                        },
                        children: ii
                      }, ii)))]
                    }, ii.id)
                  }))
                }), (0, Zi.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Zi.jsx)(si.i, {
                    tooltipInner: Uu("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Zi.jsx)(Gi.e, {
                      className: "DocsSidebarButton",
                      onClick: ri,
                      children: Uu("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Zi.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Pu
              }), (0, Zi.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Ci && Wu > 0 && (0, Zi.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Zi.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [yi + 1, " / ", Wu]
                  }), (0, Zi.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lu(-1)
                    },
                    children: "\u25b2"
                  }), (0, Zi.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lu(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Zi.jsx)("div", {
                  className: "DocsContent",
                  ref: Ei,
                  dangerouslySetInnerHTML: {
                    __html: Ru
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
for (const ii in modules) Object.freeze(modules[ii]);