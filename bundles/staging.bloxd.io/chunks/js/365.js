export const id = 365;
export const ids = [365];
export const modules = {
  54753: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Ot
    });
    var kt = Bt(69),
      St = Bt(8016),
      Nt = Bt(2241),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(1902),
      Dt = Bt(1452),
      dt = Bt(7990),
      xt = Bt(8045),
      nt = Bt(8004),
      Ut = Bt(8010),
      Mt = Bt(1338);

    function it(tt) {
      return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Wt(tt) {
      const rt = [];
      for (const Nt of tt.split("\n")) {
        const tt = Nt.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        tt && rt.push({
          indent: tt[1].replace(/\t/g, "  ").length,
          marker: tt[2],
          content: tt[3]
        })
      }
      let Bt = "";
      const kt = [],
        St = "-" !== rt[0].marker ? "ol" : "ul";
      for (const {
          indent: Nt,
          content: gt
        }
        of rt) {
        for (; kt.length > 0 && Nt < kt[kt.length - 1];) Bt += `</${St}></li>`, kt.pop();
        (0 === kt.length || Nt > kt[kt.length - 1]) && (kt.length > 0 && (Bt = Bt.replace(/<\/li>$/, "")), Bt += `<${St} class="DocsList">`, kt.push(Nt)), Bt += `<li class="DocsListItem">${gt}</li>`
      }
      for (; kt.length > 0;) Bt += `</${St}>`, kt.pop(), kt.length > 0 && (Bt += "</li>");
      return Bt
    }
    dt.d.registerLanguage("javascript", nt.e), dt.d.registerLanguage("typescript", Ut.b);

    function ft(tt, rt) {
      const Bt = it(tt).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${rt}" title="${Bt}" aria-label="${Bt}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Kt(tt, rt) {
      const Bt = [],
        kt = tt.toLowerCase(),
        St = rt.toLowerCase();
      let Nt = 0;
      for (; Nt < tt.length;) {
        const gt = kt.indexOf(St, Nt);
        if (-1 === gt) {
          Bt.push(tt.slice(Nt));
          break
        }
        gt > Nt && Bt.push(tt.slice(Nt, gt)), Bt.push((0, Mt.jsx)("mark", {
          className: "DocsHighlight",
          children: tt.slice(gt, gt + rt.length)
        }, gt)), Nt = gt + rt.length
      }
      return Bt
    }
    var Zt = Bt(1815),
      Xt = Bt(1787),
      Qt = Bt(39121),
      wt = Bt(39123);
    const ht = {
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
      Ot = (0, kt.memo)((function(tt) {
        var rt, Bt, gt, nt, Ut, Ot, jt;
        let {
          popOutDocs: Pt,
          hideDocs: ct,
          tutorialEnabled: bt
        } = tt;
        const [mt, yt] = (0, kt.useState)(St.c[0].id), Ft = (0, kt.useRef)(null), pt = (0, kt.useRef)(null), [st, Ct] = (0, kt.useState)(""), [Vt, Tt] = (0, kt.useState)(0), [ut, Jt] = (0, kt.useState)(null), [At, qt] = (0, kt.useState)(!1), [zt, lt] = (0, kt.useState)(160), ot = (0, kt.useRef)(!1), et = (0, kt.useRef)(null), Ht = (0, Qt.m)("docsOverview"), [vt, It] = (0, kt.useState)(0), Gt = Object.values(ht).some((tt => (null === tt || void 0 === tt ? void 0 : tt.tabStep) === Ht));
        (0, kt.useEffect)((() => {
          Gt && st.length > 0 && (Ct(""), It((tt => tt + 1)))
        }), [Gt, st]);
        const Rt = st.length > 0,
          Et = (0, kt.useMemo)((() => function(tt) {
            if (!tt) return [];
            const rt = tt.toLowerCase(),
              Bt = [];
            for (const kt of St.c) {
              const tt = kt.content.toLowerCase();
              let St = 0,
                Nt = -1,
                gt = 0,
                Lt = tt.indexOf(rt, gt);
              for (; - 1 !== Lt;) - 1 === Nt && (Nt = Lt), St++, gt = Lt + rt.length, Lt = tt.indexOf(rt, gt);
              if (0 === St) continue;
              const Yt = Math.max(0, Nt - 40),
                Dt = Math.min(kt.content.length, Nt + rt.length + 40),
                dt = (Yt > 0 ? "..." : "") + kt.content.slice(Yt, Dt).replace(/\n/g, " ") + (Dt < kt.content.length ? "..." : "");
              Bt.push({
                doc: kt,
                matchCount: St,
                snippet: dt
              })
            }
            return Bt.sort(((tt, rt) => rt.matchCount - tt.matchCount)), Bt
          }(st)), [st]),
          tr = Rt ? null !== (rt = null !== (Bt = null === (gt = Et.find((tt => tt.doc.id === mt))) || void 0 === gt ? void 0 : gt.doc) && void 0 !== Bt ? Bt : null === (nt = Et[0]) || void 0 === nt ? void 0 : nt.doc) && void 0 !== rt ? rt : null : null !== (Ut = St.c.find((tt => tt.id === mt))) && void 0 !== Ut ? Ut : St.c[0],
          {
            t: rr
          } = (0, Dt.B)(),
          Br = rr("codeEditor:copySnippet"),
          kr = (0, kt.useMemo)((() => tr ? function(tt, rt, Bt, kt) {
            let St = rt;
            St = St.replace(/\r\n/g, "\n");
            const Nt = [];
            St = St.replace(/```(\w*)\n([\s\S]*?)```/g, ((tt, rt, kt) => {
              const St = Nt.length;
              let gt = it(kt);
              try {
                gt = dt.d.highlight(kt.trimEnd(), {
                  language: rt
                }).value
              } catch (Lt) {
                console.warn("Could not highlight documentation code block", Lt)
              }
              return Nt.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${rt}"><code>${gt}</code></pre>${ft(Bt,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${St}\0`
            })), St = St.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((rt, kt, St) => {
              const gt = Nt.length,
                Lt = 2 === kt.length ? St.replace(/^ (.*) $/, "$1") : St;
              let Yt = it(Lt);
              try {
                "apiReference" !== tt && "callbacks" !== tt || (Yt = dt.d.highlight(Lt.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Dt) {
                console.warn("Could not highlight documentation snippet", Dt)
              }
              return Nt.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Yt}</code>${ft(Bt,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${gt}\0`
            })), St = it(St), St = St.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), St = St.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), St = St.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), St = St.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), St = St.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), St = St.replace(new RegExp(xt.d.source, "gm"), ((tt, rt, Bt) => `<img class="DocsImage" src="${Bt}" alt="${rt.replace(/"/g,"&quot;")}" loading="lazy">`)), St = St.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((tt, rt, Bt) => Bt.startsWith("#") ? `<a class="DocsAnchor" data-id="${Bt}">${rt}</a>` : `<a href="${Bt}" target="_blank" rel="noopener noreferrer">${rt}</a>`)), St = St.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((tt, rt, Bt, kt) => `<table class="DocsTable"><thead><tr>${rt.split("|").slice(1,-1).map((tt=>`<th>${tt.trim()}</th>`)).join("")}</tr></thead><tbody>${kt.trim().split("\n").map((tt=>`<tr>${tt.split("|").slice(1,-1).map((tt=>`<td>${tt.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), St = St.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Wt), St = St.replace(/\n{2,}/g, "\n<br/>\n");
            for (let gt = 0; gt < Nt.length; gt++) St = St.replace(`\0PLACEHOLDER_${gt}\0`, Nt[gt]);
            if (kt) {
              const tt = it(kt).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                rt = new RegExp(tt, "gi");
              St = St.replace(/([^<>]+)(?=<|$)/g, (tt => tt.replace(rt, (tt => `<mark class="DocsHighlight">${tt}</mark>`))))
            }
            return St
          }(tr.id, tr.content, Br, Rt ? st : void 0) : ""), [tr, Br, Rt, st]);
        (0, kt.useEffect)((() => {
          const tt = pt.current;
          if (!tt) return;
          const rt = tt => {
            var rt, Bt, kt, St, Nt;
            const gt = null === (rt = (Bt = tt.target).closest) || void 0 === rt ? void 0 : rt.call(Bt, ".DocsCopyButton");
            if (!gt) return;
            tt.preventDefault(), tt.stopPropagation();
            const Lt = null !== (kt = null === (St = gt.parentElement) || void 0 === St || null === (Nt = St.querySelector("code")) || void 0 === Nt ? void 0 : Nt.textContent) && void 0 !== kt ? kt : "";
            navigator.clipboard.writeText(Lt.trimEnd()).then((() => {
              gt.classList.add("Copied"), setTimeout((() => {
                gt.classList.remove("Copied")
              }), 1500)
            })).catch((tt => {
              console.warn("Could not copy documentation code", tt)
            }))
          };
          return tt.addEventListener("click", rt, !0), () => {
            tt.removeEventListener("click", rt, !0)
          }
        }), []);
        const [Sr, Nr] = (0, kt.useState)(0);
        (0, kt.useEffect)((() => {
          if (!Rt || !pt.current) return void Nr(0);
          const tt = pt.current.querySelectorAll(".DocsHighlight").length;
          Nr(tt)
        }), [Rt, kr]), (0, kt.useEffect)((() => {
          if (null === ut || !pt.current) return;
          Jt(null);
          const tt = pt.current.querySelectorAll(".DocsHighlight");
          if (0 === tt.length) return;
          const rt = Math.min(ut, tt.length - 1);
          Tt(rt), tt.forEach((tt => {
            tt.classList.remove("DocsHighlightActive")
          })), tt[rt].classList.add("DocsHighlightActive"), tt[rt].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [ut, kr]);
        const gr = (0, kt.useCallback)((tt => {
            if (!pt.current) return;
            const rt = pt.current.querySelectorAll(".DocsHighlight");
            if (0 === rt.length) return;
            const Bt = (Vt + tt + rt.length) % rt.length;
            Tt(Bt), Jt(Bt)
          }), [Vt]),
          Lr = (0, kt.useCallback)((tt => {
            var rt;
            const Bt = null === (rt = ht[tt]) || void 0 === rt ? void 0 : rt.tabStep;
            Bt && Bt === Ht && (0, wt.e)(Bt), tt !== mt ? (qt(!0), yt(tt), Tt(0), pt.current && (pt.current.scrollTop = 0), Rt && Jt(0)) : qt(!At)
          }), [Rt, mt, At, Ht]),
          Yr = (0, kt.useCallback)((tt => {
            var rt;
            const Bt = Array.from((null === (rt = pt.current) || void 0 === rt ? void 0 : rt.querySelectorAll(".DocsH2, .DocsH3")) || []).find((rt => {
              var Bt;
              return null === (Bt = rt.textContent) || void 0 === Bt ? void 0 : Bt.includes(tt)
            }));
            Bt && Bt.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [pt]),
          Dr = (0, kt.useCallback)((tt => {
            var rt, Bt;
            const kt = null !== (rt = null === (Bt = Ft.current) || void 0 === Bt ? void 0 : Bt.clientWidth) && void 0 !== rt ? rt : window.innerWidth,
              St = Math.max(120, kt - 200);
            return Math.min(Math.max(tt, 120), St)
          }), []),
          dr = (0, kt.useCallback)((() => {
            var tt;
            ot.current && (ot.current = !1, null === (tt = Ft.current) || void 0 === tt || tt.classList.remove("DocsSidebarResizing"))
          }), []),
          xr = (0, kt.useCallback)((tt => {
            var rt;
            tt.preventDefault(), ot.current = !0, null === (rt = Ft.current) || void 0 === rt || rt.classList.add("DocsSidebarResizing")
          }), []);
        (0, kt.useEffect)((() => {
          const tt = Ft.current,
            rt = tt => {
              if (!ot.current || !Ft.current) return;
              const rt = Ft.current.getBoundingClientRect().left;
              lt(Dr(tt.clientX - rt))
            };
          return window.addEventListener("mousemove", rt), window.addEventListener("mouseup", dr), () => {
            window.removeEventListener("mousemove", rt), window.removeEventListener("mouseup", dr), null === tt || void 0 === tt || tt.classList.remove("DocsSidebarResizing")
          }
        }), [Dr, dr]);
        const nr = (0, kt.useCallback)((tt => {
          if (tt) {
            const [rt, Bt] = tt.slice(1).split("-");
            Bt && (et.current = {
              docId: rt,
              subsection: Bt
            }), rt && Lr(rt)
          }
        }), [Lr]);
        (0, kt.useEffect)((() => {
          const tt = et.current;
          tt && mt === tt.docId && (setTimeout((() => {
            Yr(tt.subsection)
          }), 0), et.current = null)
        })), (0, kt.useEffect)((() => {
          if (!pt.current) return;
          pt.current.querySelectorAll("a.DocsAnchor").forEach((tt => {
            tt.addEventListener("click", (rt => {
              rt.preventDefault(), nr(tt.dataset.id)
            }))
          }))
        }), [mt, nr]);
        const Ur = Object.values(ht).find((tt => (null === tt || void 0 === tt ? void 0 : tt.pageStep) === Ht));
        return (0, Mt.jsx)(Qt.i, {
          tutorial: "docsOverview",
          step: null !== (Ot = null === Ur || void 0 === Ur ? void 0 : Ur.pageStep) && void 0 !== Ot ? Ot : "docsPanel",
          text: rr(null !== (jt = null === Ur || void 0 === Ur ? void 0 : Ur.pageText) && void 0 !== jt ? jt : "codeEditor:tutorialDocsPanel"),
          enabled: bt,
          placement: "left",
          onPrevious: Ur ? void 0 : ct,
          children: (0, Mt.jsxs)("div", {
            className: "DocsPanel",
            ref: Ft,
            children: [(0, Mt.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Mt.jsx)("span", {
                className: "DocsPanelTitle",
                children: rr("general:docs")
              })
            }), (0, Mt.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Mt.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: zt,
                  minWidth: zt,
                  maxWidth: zt
                },
                children: [(0, Mt.jsx)(Nt.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: tt => {
                    Ct(tt), Tt(0), Jt(0)
                  }
                }, vt), (0, Mt.jsx)("div", {
                  className: "DocsNavList",
                  children: Rt ? Et.map((tt => (0, Mt.jsxs)("div", {
                    className: Lt()("DocsNavItem", "SearchResult", {
                      Active: tt.doc.id === (null === tr || void 0 === tr ? void 0 : tr.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Lr(tt.doc.id)
                    },
                    children: [(0, Mt.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [tt.doc.title, (0, Mt.jsx)("span", {
                        className: "SearchResultCount",
                        children: tt.matchCount
                      })]
                    }), (0, Mt.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Kt(tt.snippet, st)
                    })]
                  }, tt.doc.id))) : St.c.map((tt => {
                    const rt = (0, Mt.jsxs)("div", {
                        className: Lt()("DocsNavItem", {
                          Active: tt.id === (null === tr || void 0 === tr ? void 0 : tr.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Lr(tt.id)
                        },
                        children: [(0, Mt.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: tt.title
                        }), tt.subsections && tt.id === (null === tr || void 0 === tr ? void 0 : tr.id) && At && (0, Mt.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Mt.jsx)(Zt.b, {
                            name: "angle-down"
                          })
                        }), tt.subsections && (tt.id !== (null === tr || void 0 === tr ? void 0 : tr.id) || !At) && (0, Mt.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Mt.jsx)(Zt.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Bt = ht[tt.id];
                    return (0, Mt.jsxs)(kt.Fragment, {
                      children: [Bt && (0, Mt.jsx)(Qt.i, {
                        tutorial: "docsOverview",
                        step: Bt.tabStep,
                        text: rr(Bt.tabText),
                        enabled: bt,
                        placement: "left",
                        waitForClick: !0,
                        children: rt
                      }), !Bt && rt, At && tt.subsections && tt.id === (null === tr || void 0 === tr ? void 0 : tr.id) && tt.subsections.map((tt => (0, Mt.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Yr(tt)
                        },
                        children: tt
                      }, tt)))]
                    }, tt.id)
                  }))
                }), (0, Mt.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Mt.jsx)(Xt.h, {
                    tooltipInner: rr("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Mt.jsx)(Yt.g, {
                      className: "DocsSidebarButton",
                      onClick: Pt,
                      children: rr("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Mt.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: xr
              }), (0, Mt.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Rt && Sr > 0 && (0, Mt.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Mt.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Vt + 1, " / ", Sr]
                  }), (0, Mt.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      gr(-1)
                    },
                    children: "\u25b2"
                  }), (0, Mt.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      gr(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Mt.jsx)("div", {
                  className: "DocsContent",
                  ref: pt,
                  dangerouslySetInnerHTML: {
                    __html: kr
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
for (const tt in modules) Object.freeze(modules[tt]);