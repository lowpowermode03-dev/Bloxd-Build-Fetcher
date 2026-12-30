export const id = 369;
export const ids = [369];
export const modules = {
  55300: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => fw
    });
    var sw = xw(66),
      Kw = xw(8441),
      ow = xw(2456),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(2053),
      Sw = xw(6096),
      Cw = xw(1567),
      Hw = xw(8413),
      bw = xw(8478),
      mw = xw(8427),
      Dw = xw(8433),
      Yw = xw(1446);

    function tw(ww) {
      return ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Mw(ww) {
      const dw = [];
      for (const ow of ww.split("\n")) {
        const ww = ow.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        ww && dw.push({
          indent: ww[1].replace(/\t/g, "  ").length,
          marker: ww[2],
          content: ww[3]
        })
      }
      let xw = "";
      const sw = [],
        Kw = "-" !== dw[0].marker ? "ol" : "ul";
      for (const {
          indent: ow,
          content: vw
        }
        of dw) {
        for (; sw.length > 0 && ow < sw[sw.length - 1];) xw += `</${Kw}></li>`, sw.pop();
        (0 === sw.length || ow > sw[sw.length - 1]) && (sw.length > 0 && (xw = xw.replace(/<\/li>$/, "")), xw += `<${Kw} class="DocsList">`, sw.push(ow)), xw += `<li class="DocsListItem">${vw}</li>`
      }
      for (; sw.length > 0;) xw += `</${Kw}>`, sw.pop(), sw.length > 0 && (xw += "</li>");
      return xw
    }
    Hw.b.registerLanguage("javascript", mw.e), Hw.b.registerLanguage("typescript", Dw.d);

    function nw(ww, dw) {
      const xw = tw(ww).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${dw}" title="${xw}" aria-label="${xw}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Vw(ww, dw) {
      const xw = [],
        sw = ww.toLowerCase(),
        Kw = dw.toLowerCase();
      let ow = 0;
      for (; ow < ww.length;) {
        const vw = sw.indexOf(Kw, ow);
        if (-1 === vw) {
          xw.push(ww.slice(ow));
          break
        }
        vw > ow && xw.push(ww.slice(ow, vw)), xw.push((0, Yw.jsx)("mark", {
          className: "DocsHighlight",
          children: ww.slice(vw, vw + dw.length)
        }, vw)), ow = vw + dw.length
      }
      return xw
    }
    var Iw = xw(1943),
      Nw = xw(1912),
      Pw = xw(39637),
      yw = xw(39644);
    const Ew = {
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
      fw = (0, sw.memo)((function(ww) {
        var dw, xw, vw, mw, Dw, fw, Jw;
        let {
          popOutDocs: pw,
          hideDocs: Tw,
          tutorialEnabled: Uw
        } = ww;
        const [iw, aw] = (0, sw.useState)(Kw.c[0].id), Aw = (0, sw.useRef)(null), jw = (0, sw.useRef)(null), [hw, qw] = (0, sw.useState)(""), [uw, rw] = (0, sw.useState)(0), [lw, kw] = (0, sw.useState)(null), [Qw, Rw] = (0, sw.useState)(!1), [zw, ew] = (0, sw.useState)(160), Gw = (0, sw.useRef)(!1), Fw = (0, sw.useRef)(null), Zw = (0, Pw.o)("docsOverview"), [Xw, Bw] = (0, sw.useState)(0), Lw = Object.values(Ew).some((ww => (null === ww || void 0 === ww ? void 0 : ww.tabStep) === Zw));
        (0, sw.useEffect)((() => {
          Lw && hw.length > 0 && (qw(""), Bw((ww => ww + 1)))
        }), [Lw, hw]);
        const gw = hw.length > 0,
          wd = (0, sw.useMemo)((() => function(ww) {
            if (!ww) return [];
            const dw = ww.toLowerCase(),
              xw = [];
            for (const sw of Kw.c) {
              const ww = sw.content.toLowerCase();
              let Kw = 0,
                ow = -1,
                vw = 0,
                Ow = ww.indexOf(dw, vw);
              for (; - 1 !== Ow;) - 1 === ow && (ow = Ow), Kw++, vw = Ow + dw.length, Ow = ww.indexOf(dw, vw);
              if (0 === Kw) continue;
              const Ww = Math.max(0, ow - 40),
                Sw = Math.min(sw.content.length, ow + dw.length + 40),
                Cw = (Ww > 0 ? "..." : "") + sw.content.slice(Ww, Sw).replace(/\n/g, " ") + (Sw < sw.content.length ? "..." : "");
              xw.push({
                doc: sw,
                matchCount: Kw,
                snippet: Cw
              })
            }
            return xw.sort(((ww, dw) => dw.matchCount - ww.matchCount)), xw
          }(hw)), [hw]),
          dd = gw ? null !== (dw = null !== (xw = null === (vw = wd.find((ww => ww.doc.id === iw))) || void 0 === vw ? void 0 : vw.doc) && void 0 !== xw ? xw : null === (mw = wd[0]) || void 0 === mw ? void 0 : mw.doc) && void 0 !== dw ? dw : null : null !== (Dw = Kw.c.find((ww => ww.id === iw))) && void 0 !== Dw ? Dw : Kw.c[0],
          {
            t: xd
          } = (0, Cw.I)(),
          sd = xd("codeEditor:copySnippet"),
          Kd = (0, sw.useMemo)((() => dd ? function(ww, dw, xw, sw) {
            let Kw = dw;
            Kw = Kw.replace(/\r\n/g, "\n");
            const ow = [];
            Kw = Kw.replace(/```(\w*)\n([\s\S]*?)```/g, ((ww, dw, sw) => {
              const Kw = ow.length;
              let vw = tw(sw);
              try {
                vw = Hw.b.highlight(sw.trimEnd(), {
                  language: dw
                }).value
              } catch (Ow) {
                console.warn("Could not highlight documentation code block", Ow)
              }
              return ow.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${dw}"><code>${vw}</code></pre>${nw(xw,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Kw}\0`
            })), Kw = Kw.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((dw, sw, Kw) => {
              const vw = ow.length,
                Ow = 2 === sw.length ? Kw.replace(/^ (.*) $/, "$1") : Kw;
              let Ww = tw(Ow);
              try {
                "apiReference" !== ww && "callbacks" !== ww || (Ww = Hw.b.highlight(Ow.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Sw) {
                console.warn("Could not highlight documentation snippet", Sw)
              }
              return ow.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Ww}</code>${nw(xw,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${vw}\0`
            })), Kw = tw(Kw), Kw = Kw.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Kw = Kw.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Kw = Kw.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Kw = Kw.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Kw = Kw.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Kw = Kw.replace(new RegExp(bw.d.source, "gm"), ((ww, dw, xw) => `<img class="DocsImage" src="${xw}" alt="${dw.replace(/"/g,"&quot;")}" loading="lazy">`)), Kw = Kw.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ww, dw, xw) => xw.startsWith("#") ? `<a class="DocsAnchor" data-id="${xw}">${dw}</a>` : `<a href="${xw}" target="_blank" rel="noopener noreferrer">${dw}</a>`)), Kw = Kw.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ww, dw, xw, sw) => `<table class="DocsTable"><thead><tr>${dw.split("|").slice(1,-1).map((ww=>`<th>${ww.trim()}</th>`)).join("")}</tr></thead><tbody>${sw.trim().split("\n").map((ww=>`<tr>${ww.split("|").slice(1,-1).map((ww=>`<td>${ww.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Kw = Kw.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Mw), Kw = Kw.replace(/\n{2,}/g, "\n<br/>\n");
            for (let vw = 0; vw < ow.length; vw++) Kw = Kw.replace(`\0PLACEHOLDER_${vw}\0`, ow[vw]);
            if (sw) {
              const ww = tw(sw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                dw = new RegExp(ww, "gi");
              Kw = Kw.replace(/([^<>]+)(?=<|$)/g, (ww => ww.replace(dw, (ww => `<mark class="DocsHighlight">${ww}</mark>`))))
            }
            return Kw
          }(dd.id, dd.content, sd, gw ? hw : void 0) : ""), [dd, sd, gw, hw]);
        (0, sw.useEffect)((() => {
          const ww = jw.current;
          if (!ww) return;
          const dw = ww => {
            var dw, xw, sw, Kw, ow;
            const vw = null === (dw = (xw = ww.target).closest) || void 0 === dw ? void 0 : dw.call(xw, ".DocsCopyButton");
            if (!vw) return;
            ww.preventDefault(), ww.stopPropagation();
            const Ow = null !== (sw = null === (Kw = vw.parentElement) || void 0 === Kw || null === (ow = Kw.querySelector("code")) || void 0 === ow ? void 0 : ow.textContent) && void 0 !== sw ? sw : "";
            (0, Sw.g)(Ow.trimEnd()).then((() => {
              vw.classList.add("Copied"), setTimeout((() => {
                vw.classList.remove("Copied")
              }), 1500)
            })).catch((ww => {
              console.warn("Could not copy documentation code", ww)
            }))
          };
          return ww.addEventListener("click", dw, !0), () => {
            ww.removeEventListener("click", dw, !0)
          }
        }), []);
        const [od, vd] = (0, sw.useState)(0);
        (0, sw.useEffect)((() => {
          if (!gw || !jw.current) return void vd(0);
          const ww = jw.current.querySelectorAll(".DocsHighlight").length;
          vd(ww)
        }), [gw, Kd]), (0, sw.useEffect)((() => {
          if (null === lw || !jw.current) return;
          kw(null);
          const ww = jw.current.querySelectorAll(".DocsHighlight");
          if (0 === ww.length) return;
          const dw = Math.min(lw, ww.length - 1);
          rw(dw), ww.forEach((ww => {
            ww.classList.remove("DocsHighlightActive")
          })), ww[dw].classList.add("DocsHighlightActive"), ww[dw].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [lw, Kd]);
        const Od = (0, sw.useCallback)((ww => {
            if (!jw.current) return;
            const dw = jw.current.querySelectorAll(".DocsHighlight");
            if (0 === dw.length) return;
            const xw = (uw + ww + dw.length) % dw.length;
            rw(xw), kw(xw)
          }), [uw]),
          Wd = (0, sw.useCallback)((ww => {
            var dw;
            const xw = null === (dw = Ew[ww]) || void 0 === dw ? void 0 : dw.tabStep;
            xw && xw === Zw && (0, yw.g)(xw), ww !== iw ? (Rw(!0), aw(ww), rw(0), jw.current && (jw.current.scrollTop = 0), gw && kw(0)) : Rw(!Qw)
          }), [gw, iw, Qw, Zw]),
          Sd = (0, sw.useCallback)((ww => {
            var dw;
            const xw = Array.from((null === (dw = jw.current) || void 0 === dw ? void 0 : dw.querySelectorAll(".DocsH2, .DocsH3")) || []).find((dw => {
              var xw;
              return null === (xw = dw.textContent) || void 0 === xw ? void 0 : xw.includes(ww)
            }));
            xw && xw.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [jw]),
          Cd = (0, sw.useCallback)((ww => {
            var dw, xw;
            const sw = null !== (dw = null === (xw = Aw.current) || void 0 === xw ? void 0 : xw.clientWidth) && void 0 !== dw ? dw : window.innerWidth,
              Kw = Math.max(120, sw - 200);
            return Math.min(Math.max(ww, 120), Kw)
          }), []),
          Hd = (0, sw.useCallback)((() => {
            var ww;
            Gw.current && (Gw.current = !1, null === (ww = Aw.current) || void 0 === ww || ww.classList.remove("DocsSidebarResizing"))
          }), []),
          bd = (0, sw.useCallback)((ww => {
            var dw;
            ww.preventDefault(), Gw.current = !0, null === (dw = Aw.current) || void 0 === dw || dw.classList.add("DocsSidebarResizing")
          }), []);
        (0, sw.useEffect)((() => {
          const ww = Aw.current,
            dw = ww => {
              if (!Gw.current || !Aw.current) return;
              const dw = Aw.current.getBoundingClientRect().left;
              ew(Cd(ww.clientX - dw))
            };
          return window.addEventListener("mousemove", dw), window.addEventListener("mouseup", Hd), () => {
            window.removeEventListener("mousemove", dw), window.removeEventListener("mouseup", Hd), null === ww || void 0 === ww || ww.classList.remove("DocsSidebarResizing")
          }
        }), [Cd, Hd]);
        const md = (0, sw.useCallback)((ww => {
          if (ww) {
            const [dw, xw] = ww.slice(1).split("-");
            xw && (Fw.current = {
              docId: dw,
              subsection: xw
            }), dw && Wd(dw)
          }
        }), [Wd]);
        (0, sw.useEffect)((() => {
          const ww = Fw.current;
          ww && iw === ww.docId && (setTimeout((() => {
            Sd(ww.subsection)
          }), 0), Fw.current = null)
        })), (0, sw.useEffect)((() => {
          if (!jw.current) return;
          jw.current.querySelectorAll("a.DocsAnchor").forEach((ww => {
            ww.addEventListener("click", (dw => {
              dw.preventDefault(), md(ww.dataset.id)
            }))
          }))
        }), [iw, md]);
        const Dd = Object.values(Ew).find((ww => (null === ww || void 0 === ww ? void 0 : ww.pageStep) === Zw));
        return (0, Yw.jsx)(Pw.k, {
          tutorial: "docsOverview",
          step: null !== (fw = null === Dd || void 0 === Dd ? void 0 : Dd.pageStep) && void 0 !== fw ? fw : "docsPanel",
          text: xd(null !== (Jw = null === Dd || void 0 === Dd ? void 0 : Dd.pageText) && void 0 !== Jw ? Jw : "codeEditor:tutorialDocsPanel"),
          enabled: Uw,
          placement: "left",
          onPrevious: Dd ? void 0 : Tw,
          children: (0, Yw.jsxs)("div", {
            className: "DocsPanel",
            ref: Aw,
            children: [(0, Yw.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Yw.jsx)("span", {
                className: "DocsPanelTitle",
                children: xd("general:docs")
              })
            }), (0, Yw.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Yw.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: zw,
                  minWidth: zw,
                  maxWidth: zw
                },
                children: [(0, Yw.jsx)(ow.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ww => {
                    qw(ww), rw(0), kw(0)
                  }
                }, Xw), (0, Yw.jsx)("div", {
                  className: "DocsNavList",
                  children: gw ? wd.map((ww => (0, Yw.jsxs)("div", {
                    className: Ow()("DocsNavItem", "SearchResult", {
                      Active: ww.doc.id === (null === dd || void 0 === dd ? void 0 : dd.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Wd(ww.doc.id)
                    },
                    children: [(0, Yw.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ww.doc.title, (0, Yw.jsx)("span", {
                        className: "SearchResultCount",
                        children: ww.matchCount
                      })]
                    }), (0, Yw.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Vw(ww.snippet, hw)
                    })]
                  }, ww.doc.id))) : Kw.c.map((ww => {
                    const dw = (0, Yw.jsxs)("div", {
                        className: Ow()("DocsNavItem", {
                          Active: ww.id === (null === dd || void 0 === dd ? void 0 : dd.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Wd(ww.id)
                        },
                        children: [(0, Yw.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ww.title
                        }), ww.subsections && ww.id === (null === dd || void 0 === dd ? void 0 : dd.id) && Qw && (0, Yw.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Yw.jsx)(Iw.b, {
                            name: "angle-down"
                          })
                        }), ww.subsections && (ww.id !== (null === dd || void 0 === dd ? void 0 : dd.id) || !Qw) && (0, Yw.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Yw.jsx)(Iw.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      xw = Ew[ww.id];
                    return (0, Yw.jsxs)(sw.Fragment, {
                      children: [xw && (0, Yw.jsx)(Pw.k, {
                        tutorial: "docsOverview",
                        step: xw.tabStep,
                        text: xd(xw.tabText),
                        enabled: Uw,
                        placement: "left",
                        waitForClick: !0,
                        children: dw
                      }), !xw && dw, Qw && ww.subsections && ww.id === (null === dd || void 0 === dd ? void 0 : dd.id) && ww.subsections.map((ww => (0, Yw.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Sd(ww)
                        },
                        children: ww
                      }, ww)))]
                    }, ww.id)
                  }))
                }), (0, Yw.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Yw.jsx)(Nw.g, {
                    tooltipInner: xd("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Yw.jsx)(Ww.f, {
                      className: "DocsSidebarButton",
                      onClick: pw,
                      children: xd("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Yw.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: bd
              }), (0, Yw.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [gw && od > 0 && (0, Yw.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Yw.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [uw + 1, " / ", od]
                  }), (0, Yw.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Od(-1)
                    },
                    children: "\u25b2"
                  }), (0, Yw.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Od(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Yw.jsx)("div", {
                  className: "DocsContent",
                  ref: jw,
                  dangerouslySetInnerHTML: {
                    __html: Kd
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
for (const ww in modules) Object.freeze(modules[ww]);