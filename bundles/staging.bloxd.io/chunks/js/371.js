export const id = 371;
export const ids = [371];
export const modules = {
  55233: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Sm
    });
    var am = Qm(54),
      Xm = Qm(8462),
      Om = Qm(2307),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(1934),
      cm = Qm(5129),
      Km = Qm(1469),
      ym = Qm(8440),
      em = Qm(8487),
      Fm = Qm(8450),
      bm = Qm(8453),
      Vm = Qm(1375);

    function Dm(mm) {
      return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function um(mm) {
      const xm = [];
      for (const Om of mm.split("\n")) {
        const mm = Om.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        mm && xm.push({
          indent: mm[1].replace(/\t/g, "  ").length,
          marker: mm[2],
          content: mm[3]
        })
      }
      let Qm = "";
      const am = [],
        Xm = "-" !== xm[0].marker ? "ol" : "ul";
      for (const {
          indent: Om,
          content: nm
        }
        of xm) {
        for (; am.length > 0 && Om < am[am.length - 1];) Qm += `</${Xm}></li>`, am.pop();
        (0 === am.length || Om > am[am.length - 1]) && (am.length > 0 && (Qm = Qm.replace(/<\/li>$/, "")), Qm += `<${Xm} class="DocsList">`, am.push(Om)), Qm += `<li class="DocsListItem">${nm}</li>`
      }
      for (; am.length > 0;) Qm += `</${Xm}>`, am.pop(), am.length > 0 && (Qm += "</li>");
      return Qm
    }
    ym.d.registerLanguage("javascript", Fm.e), ym.d.registerLanguage("typescript", bm.c);

    function Pm(mm, xm) {
      const Qm = Dm(mm).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${xm}" title="${Qm}" aria-label="${Qm}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function tm(mm, xm) {
      const Qm = [],
        am = mm.toLowerCase(),
        Xm = xm.toLowerCase();
      let Om = 0;
      for (; Om < mm.length;) {
        const nm = am.indexOf(Xm, Om);
        if (-1 === nm) {
          Qm.push(mm.slice(Om));
          break
        }
        nm > Om && Qm.push(mm.slice(Om, nm)), Qm.push((0, Vm.jsx)("mark", {
          className: "DocsHighlight",
          children: mm.slice(nm, nm + xm.length)
        }, nm)), Om = nm + xm.length
      }
      return Qm
    }
    var Jm = Qm(1835),
      Am = Qm(1809),
      Zm = Qm(39508),
      km = Qm(39515);
    const om = {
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
      Sm = (0, am.memo)((function(mm) {
        var xm, Qm, nm, Fm, bm, Sm, Tm;
        let {
          popOutDocs: rm,
          hideDocs: dm,
          tutorialEnabled: sm
        } = mm;
        const [Gm, fm] = (0, am.useState)(Xm.e[0].id), hm = (0, am.useRef)(null), Um = (0, am.useRef)(null), [Nm, wm] = (0, am.useState)(""), [Im, Em] = (0, am.useState)(0), [Bm, pm] = (0, am.useState)(null), [lm, Mm] = (0, am.useState)(!1), [im, Wm] = (0, am.useState)(160), jm = (0, am.useRef)(!1), qm = (0, am.useRef)(null), zm = (0, Zm.m)("docsOverview"), [Lm, Cm] = (0, am.useState)(0), Rm = Object.values(om).some((mm => (null === mm || void 0 === mm ? void 0 : mm.tabStep) === zm));
        (0, am.useEffect)((() => {
          Rm && Nm.length > 0 && (wm(""), Cm((mm => mm + 1)))
        }), [Rm, Nm]);
        const Hm = Nm.length > 0,
          mx = (0, am.useMemo)((() => function(mm) {
            if (!mm) return [];
            const xm = mm.toLowerCase(),
              Qm = [];
            for (const am of Xm.e) {
              const mm = am.content.toLowerCase();
              let Xm = 0,
                Om = -1,
                nm = 0,
                gm = mm.indexOf(xm, nm);
              for (; - 1 !== gm;) - 1 === Om && (Om = gm), Xm++, nm = gm + xm.length, gm = mm.indexOf(xm, nm);
              if (0 === Xm) continue;
              const Ym = Math.max(0, Om - 40),
                cm = Math.min(am.content.length, Om + xm.length + 40),
                Km = (Ym > 0 ? "..." : "") + am.content.slice(Ym, cm).replace(/\n/g, " ") + (cm < am.content.length ? "..." : "");
              Qm.push({
                doc: am,
                matchCount: Xm,
                snippet: Km
              })
            }
            return Qm.sort(((mm, xm) => xm.matchCount - mm.matchCount)), Qm
          }(Nm)), [Nm]),
          xx = Hm ? null !== (xm = null !== (Qm = null === (nm = mx.find((mm => mm.doc.id === Gm))) || void 0 === nm ? void 0 : nm.doc) && void 0 !== Qm ? Qm : null === (Fm = mx[0]) || void 0 === Fm ? void 0 : Fm.doc) && void 0 !== xm ? xm : null : null !== (bm = Xm.e.find((mm => mm.id === Gm))) && void 0 !== bm ? bm : Xm.e[0],
          {
            t: Qx
          } = (0, Km.A)(),
          ax = Qx("codeEditor:copySnippet"),
          Xx = (0, am.useMemo)((() => xx ? function(mm, xm, Qm, am) {
            let Xm = xm;
            Xm = Xm.replace(/\r\n/g, "\n");
            const Om = [];
            Xm = Xm.replace(/```(\w*)\n([\s\S]*?)```/g, ((mm, xm, am) => {
              const Xm = Om.length;
              let nm = Dm(am);
              try {
                nm = ym.d.highlight(am.trimEnd(), {
                  language: xm
                }).value
              } catch (gm) {
                console.warn("Could not highlight documentation code block", gm)
              }
              return Om.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${xm}"><code>${nm}</code></pre>${Pm(Qm,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Xm}\0`
            })), Xm = Xm.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((xm, am, Xm) => {
              const nm = Om.length,
                gm = 2 === am.length ? Xm.replace(/^ (.*) $/, "$1") : Xm;
              let Ym = Dm(gm);
              try {
                "apiReference" !== mm && "callbacks" !== mm || (Ym = ym.d.highlight(gm.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (cm) {
                console.warn("Could not highlight documentation snippet", cm)
              }
              return Om.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Ym}</code>${Pm(Qm,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${nm}\0`
            })), Xm = Dm(Xm), Xm = Xm.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Xm = Xm.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Xm = Xm.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Xm = Xm.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Xm = Xm.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Xm = Xm.replace(new RegExp(em.c.source, "gm"), ((mm, xm, Qm) => `<img class="DocsImage" src="${Qm}" alt="${xm.replace(/"/g,"&quot;")}" loading="lazy">`)), Xm = Xm.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((mm, xm, Qm) => Qm.startsWith("#") ? `<a class="DocsAnchor" data-id="${Qm}">${xm}</a>` : `<a href="${Qm}" target="_blank" rel="noopener noreferrer">${xm}</a>`)), Xm = Xm.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((mm, xm, Qm, am) => `<table class="DocsTable"><thead><tr>${xm.split("|").slice(1,-1).map((mm=>`<th>${mm.trim()}</th>`)).join("")}</tr></thead><tbody>${am.trim().split("\n").map((mm=>`<tr>${mm.split("|").slice(1,-1).map((mm=>`<td>${mm.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Xm = Xm.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, um), Xm = Xm.replace(/\n{2,}/g, "\n<br/>\n");
            for (let nm = 0; nm < Om.length; nm++) Xm = Xm.replace(`\0PLACEHOLDER_${nm}\0`, Om[nm]);
            if (am) {
              const mm = Dm(am).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                xm = new RegExp(mm, "gi");
              Xm = Xm.replace(/([^<>]+)(?=<|$)/g, (mm => mm.replace(xm, (mm => `<mark class="DocsHighlight">${mm}</mark>`))))
            }
            return Xm
          }(xx.id, xx.content, ax, Hm ? Nm : void 0) : ""), [xx, ax, Hm, Nm]);
        (0, am.useEffect)((() => {
          const mm = Um.current;
          if (!mm) return;
          const xm = mm => {
            var xm, Qm, am, Xm, Om;
            const nm = null === (xm = (Qm = mm.target).closest) || void 0 === xm ? void 0 : xm.call(Qm, ".DocsCopyButton");
            if (!nm) return;
            mm.preventDefault(), mm.stopPropagation();
            const gm = null !== (am = null === (Xm = nm.parentElement) || void 0 === Xm || null === (Om = Xm.querySelector("code")) || void 0 === Om ? void 0 : Om.textContent) && void 0 !== am ? am : "";
            (0, cm.i)(gm.trimEnd()).then((() => {
              nm.classList.add("Copied"), setTimeout((() => {
                nm.classList.remove("Copied")
              }), 1500)
            })).catch((mm => {
              console.warn("Could not copy documentation code", mm)
            }))
          };
          return mm.addEventListener("click", xm, !0), () => {
            mm.removeEventListener("click", xm, !0)
          }
        }), []);
        const [Ox, nx] = (0, am.useState)(0);
        (0, am.useEffect)((() => {
          if (!Hm || !Um.current) return void nx(0);
          const mm = Um.current.querySelectorAll(".DocsHighlight").length;
          nx(mm)
        }), [Hm, Xx]), (0, am.useEffect)((() => {
          if (null === Bm || !Um.current) return;
          pm(null);
          const mm = Um.current.querySelectorAll(".DocsHighlight");
          if (0 === mm.length) return;
          const xm = Math.min(Bm, mm.length - 1);
          Em(xm), mm.forEach((mm => {
            mm.classList.remove("DocsHighlightActive")
          })), mm[xm].classList.add("DocsHighlightActive"), mm[xm].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Bm, Xx]);
        const gx = (0, am.useCallback)((mm => {
            if (!Um.current) return;
            const xm = Um.current.querySelectorAll(".DocsHighlight");
            if (0 === xm.length) return;
            const Qm = (Im + mm + xm.length) % xm.length;
            Em(Qm), pm(Qm)
          }), [Im]),
          Yx = (0, am.useCallback)((mm => {
            var xm;
            const Qm = null === (xm = om[mm]) || void 0 === xm ? void 0 : xm.tabStep;
            Qm && Qm === zm && (0, km.f)(Qm), mm !== Gm ? (Mm(!0), fm(mm), Em(0), Um.current && (Um.current.scrollTop = 0), Hm && pm(0)) : Mm(!lm)
          }), [Hm, Gm, lm, zm]),
          vx = (0, am.useCallback)((mm => {
            var xm;
            const Qm = Array.from((null === (xm = Um.current) || void 0 === xm ? void 0 : xm.querySelectorAll(".DocsH2, .DocsH3")) || []).find((xm => {
              var Qm;
              return null === (Qm = xm.textContent) || void 0 === Qm ? void 0 : Qm.includes(mm)
            }));
            Qm && Qm.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Um]),
          cx = (0, am.useCallback)((mm => {
            var xm, Qm;
            const am = null !== (xm = null === (Qm = hm.current) || void 0 === Qm ? void 0 : Qm.clientWidth) && void 0 !== xm ? xm : window.innerWidth,
              Xm = Math.max(120, am - 200);
            return Math.min(Math.max(mm, 120), Xm)
          }), []),
          Kx = (0, am.useCallback)((() => {
            var mm;
            jm.current && (jm.current = !1, null === (mm = hm.current) || void 0 === mm || mm.classList.remove("DocsSidebarResizing"))
          }), []),
          yx = (0, am.useCallback)((mm => {
            var xm;
            mm.preventDefault(), jm.current = !0, null === (xm = hm.current) || void 0 === xm || xm.classList.add("DocsSidebarResizing")
          }), []);
        (0, am.useEffect)((() => {
          const mm = hm.current,
            xm = mm => {
              if (!jm.current || !hm.current) return;
              const xm = hm.current.getBoundingClientRect().left;
              Wm(cx(mm.clientX - xm))
            };
          return window.addEventListener("mousemove", xm), window.addEventListener("mouseup", Kx), () => {
            window.removeEventListener("mousemove", xm), window.removeEventListener("mouseup", Kx), null === mm || void 0 === mm || mm.classList.remove("DocsSidebarResizing")
          }
        }), [cx, Kx]);
        const ex = (0, am.useCallback)((mm => {
          if (mm) {
            const [xm, Qm] = mm.slice(1).split("-");
            Qm && (qm.current = {
              docId: xm,
              subsection: Qm
            }), xm && Yx(xm)
          }
        }), [Yx]);
        (0, am.useEffect)((() => {
          const mm = qm.current;
          mm && Gm === mm.docId && (setTimeout((() => {
            vx(mm.subsection)
          }), 0), qm.current = null)
        })), (0, am.useEffect)((() => {
          if (!Um.current) return;
          Um.current.querySelectorAll("a.DocsAnchor").forEach((mm => {
            mm.addEventListener("click", (xm => {
              xm.preventDefault(), ex(mm.dataset.id)
            }))
          }))
        }), [Gm, ex]);
        const Fx = Object.values(om).find((mm => (null === mm || void 0 === mm ? void 0 : mm.pageStep) === zm));
        return (0, Vm.jsx)(Zm.i, {
          tutorial: "docsOverview",
          step: null !== (Sm = null === Fx || void 0 === Fx ? void 0 : Fx.pageStep) && void 0 !== Sm ? Sm : "docsPanel",
          text: Qx(null !== (Tm = null === Fx || void 0 === Fx ? void 0 : Fx.pageText) && void 0 !== Tm ? Tm : "codeEditor:tutorialDocsPanel"),
          enabled: sm,
          placement: "left",
          onPrevious: Fx ? void 0 : dm,
          children: (0, Vm.jsxs)("div", {
            className: "DocsPanel",
            ref: hm,
            children: [(0, Vm.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Vm.jsx)("span", {
                className: "DocsPanelTitle",
                children: Qx("general:docs")
              })
            }), (0, Vm.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Vm.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: im,
                  minWidth: im,
                  maxWidth: im
                },
                children: [(0, Vm.jsx)(Om.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: mm => {
                    wm(mm), Em(0), pm(0)
                  }
                }, Lm), (0, Vm.jsx)("div", {
                  className: "DocsNavList",
                  children: Hm ? mx.map((mm => (0, Vm.jsxs)("div", {
                    className: gm()("DocsNavItem", "SearchResult", {
                      Active: mm.doc.id === (null === xx || void 0 === xx ? void 0 : xx.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Yx(mm.doc.id)
                    },
                    children: [(0, Vm.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [mm.doc.title, (0, Vm.jsx)("span", {
                        className: "SearchResultCount",
                        children: mm.matchCount
                      })]
                    }), (0, Vm.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: tm(mm.snippet, Nm)
                    })]
                  }, mm.doc.id))) : Xm.e.map((mm => {
                    const xm = (0, Vm.jsxs)("div", {
                        className: gm()("DocsNavItem", {
                          Active: mm.id === (null === xx || void 0 === xx ? void 0 : xx.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Yx(mm.id)
                        },
                        children: [(0, Vm.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: mm.title
                        }), mm.subsections && mm.id === (null === xx || void 0 === xx ? void 0 : xx.id) && lm && (0, Vm.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Vm.jsx)(Jm.d, {
                            name: "angle-down"
                          })
                        }), mm.subsections && (mm.id !== (null === xx || void 0 === xx ? void 0 : xx.id) || !lm) && (0, Vm.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Vm.jsx)(Jm.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Qm = om[mm.id];
                    return (0, Vm.jsxs)(am.Fragment, {
                      children: [Qm && (0, Vm.jsx)(Zm.i, {
                        tutorial: "docsOverview",
                        step: Qm.tabStep,
                        text: Qx(Qm.tabText),
                        enabled: sm,
                        placement: "left",
                        waitForClick: !0,
                        children: xm
                      }), !Qm && xm, lm && mm.subsections && mm.id === (null === xx || void 0 === xx ? void 0 : xx.id) && mm.subsections.map((mm => (0, Vm.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          vx(mm)
                        },
                        children: mm
                      }, mm)))]
                    }, mm.id)
                  }))
                }), (0, Vm.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Vm.jsx)(Am.g, {
                    tooltipInner: Qx("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Vm.jsx)(Ym.f, {
                      className: "DocsSidebarButton",
                      onClick: rm,
                      children: Qx("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Vm.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: yx
              }), (0, Vm.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Hm && Ox > 0 && (0, Vm.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Vm.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Im + 1, " / ", Ox]
                  }), (0, Vm.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      gx(-1)
                    },
                    children: "\u25b2"
                  }), (0, Vm.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      gx(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Vm.jsx)("div", {
                  className: "DocsContent",
                  ref: Um,
                  dangerouslySetInnerHTML: {
                    __html: Xx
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