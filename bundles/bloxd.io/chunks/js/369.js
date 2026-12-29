export const id = 369;
export const ids = [369];
export const modules = {
  55393: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Qh
    });
    var xh = Bh(52),
      Vh = Bh(8318),
      kh = Bh(2240),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(1924),
      Rh = Bh(5993),
      nh = Bh(1467),
      oh = Bh(8299),
      Wh = Bh(8343),
      Th = Bh(8310),
      Hh = Bh(8314),
      th = Bh(1364);

    function fh(hh) {
      return hh.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Xh(hh) {
      const bh = [];
      for (const kh of hh.split("\n")) {
        const hh = kh.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        hh && bh.push({
          indent: hh[1].replace(/\t/g, "  ").length,
          marker: hh[2],
          content: hh[3]
        })
      }
      let Bh = "";
      const xh = [],
        Vh = "-" !== bh[0].marker ? "ol" : "ul";
      for (const {
          indent: kh,
          content: Oh
        }
        of bh) {
        for (; xh.length > 0 && kh < xh[xh.length - 1];) Bh += `</${Vh}></li>`, xh.pop();
        (0 === xh.length || kh > xh[xh.length - 1]) && (xh.length > 0 && (Bh = Bh.replace(/<\/li>$/, "")), Bh += `<${Vh} class="DocsList">`, xh.push(kh)), Bh += `<li class="DocsListItem">${Oh}</li>`
      }
      for (; xh.length > 0;) Bh += `</${Vh}>`, xh.pop(), xh.length > 0 && (Bh += "</li>");
      return Bh
    }
    oh.b.registerLanguage("javascript", Th.d), oh.b.registerLanguage("typescript", Hh.b);

    function Kh(hh, bh) {
      const Bh = fh(hh).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${bh}" title="${Bh}" aria-label="${Bh}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function mh(hh, bh) {
      const Bh = [],
        xh = hh.toLowerCase(),
        Vh = bh.toLowerCase();
      let kh = 0;
      for (; kh < hh.length;) {
        const Oh = xh.indexOf(Vh, kh);
        if (-1 === Oh) {
          Bh.push(hh.slice(kh));
          break
        }
        Oh > kh && Bh.push(hh.slice(kh, Oh)), Bh.push((0, th.jsx)("mark", {
          className: "DocsHighlight",
          children: hh.slice(Oh, Oh + bh.length)
        }, Oh)), kh = Oh + bh.length
      }
      return Bh
    }
    var wh = Bh(1835),
      lh = Bh(1815),
      Ch = Bh(39538),
      ih = Bh(39541);
    const Yh = {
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
      Qh = (0, xh.memo)((function(hh) {
        var bh, Bh, Oh, Th, Hh, Qh, Lh;
        let {
          popOutDocs: ph,
          hideDocs: dh,
          tutorialEnabled: Ih
        } = hh;
        const [Jh, Sh] = (0, xh.useState)(Vh.b[0].id), ah = (0, xh.useRef)(null), Nh = (0, xh.useRef)(null), [gh, Fh] = (0, xh.useState)(""), [sh, qh] = (0, xh.useState)(0), [zh, ch] = (0, xh.useState)(null), [Dh, jh] = (0, xh.useState)(!1), [eh, Gh] = (0, xh.useState)(160), yh = (0, xh.useRef)(!1), Ph = (0, xh.useRef)(null), rh = (0, Ch.k)("docsOverview"), [Uh, Ah] = (0, xh.useState)(0), Mh = Object.values(Yh).some((hh => (null === hh || void 0 === hh ? void 0 : hh.tabStep) === rh));
        (0, xh.useEffect)((() => {
          Mh && gh.length > 0 && (Fh(""), Ah((hh => hh + 1)))
        }), [Mh, gh]);
        const Eh = gh.length > 0,
          uh = (0, xh.useMemo)((() => function(hh) {
            if (!hh) return [];
            const bh = hh.toLowerCase(),
              Bh = [];
            for (const xh of Vh.b) {
              const hh = xh.content.toLowerCase();
              let Vh = 0,
                kh = -1,
                Oh = 0,
                vh = hh.indexOf(bh, Oh);
              for (; - 1 !== vh;) - 1 === kh && (kh = vh), Vh++, Oh = vh + bh.length, vh = hh.indexOf(bh, Oh);
              if (0 === Vh) continue;
              const Zh = Math.max(0, kh - 40),
                Rh = Math.min(xh.content.length, kh + bh.length + 40),
                nh = (Zh > 0 ? "..." : "") + xh.content.slice(Zh, Rh).replace(/\n/g, " ") + (Rh < xh.content.length ? "..." : "");
              Bh.push({
                doc: xh,
                matchCount: Vh,
                snippet: nh
              })
            }
            return Bh.sort(((hh, bh) => bh.matchCount - hh.matchCount)), Bh
          }(gh)), [gh]),
          hb = Eh ? null !== (bh = null !== (Bh = null === (Oh = uh.find((hh => hh.doc.id === Jh))) || void 0 === Oh ? void 0 : Oh.doc) && void 0 !== Bh ? Bh : null === (Th = uh[0]) || void 0 === Th ? void 0 : Th.doc) && void 0 !== bh ? bh : null : null !== (Hh = Vh.b.find((hh => hh.id === Jh))) && void 0 !== Hh ? Hh : Vh.b[0],
          {
            t: bb
          } = (0, nh.D)(),
          Bb = bb("codeEditor:copySnippet"),
          xb = (0, xh.useMemo)((() => hb ? function(hh, bh, Bh, xh) {
            let Vh = bh;
            Vh = Vh.replace(/\r\n/g, "\n");
            const kh = [];
            Vh = Vh.replace(/```(\w*)\n([\s\S]*?)```/g, ((hh, bh, xh) => {
              const Vh = kh.length;
              let Oh = fh(xh);
              try {
                Oh = oh.b.highlight(xh.trimEnd(), {
                  language: bh
                }).value
              } catch (vh) {
                console.warn("Could not highlight documentation code block", vh)
              }
              return kh.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${bh}"><code>${Oh}</code></pre>${Kh(Bh,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Vh}\0`
            })), Vh = Vh.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((bh, xh, Vh) => {
              const Oh = kh.length,
                vh = 2 === xh.length ? Vh.replace(/^ (.*) $/, "$1") : Vh;
              let Zh = fh(vh);
              try {
                "apiReference" !== hh && "callbacks" !== hh || (Zh = oh.b.highlight(vh.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Rh) {
                console.warn("Could not highlight documentation snippet", Rh)
              }
              return kh.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Zh}</code>${Kh(Bh,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Oh}\0`
            })), Vh = fh(Vh), Vh = Vh.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Vh = Vh.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Vh = Vh.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Vh = Vh.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Vh = Vh.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Vh = Vh.replace(new RegExp(Wh.e.source, "gm"), ((hh, bh, Bh) => `<img class="DocsImage" src="${Bh}" alt="${bh.replace(/"/g,"&quot;")}" loading="lazy">`)), Vh = Vh.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((hh, bh, Bh) => Bh.startsWith("#") ? `<a class="DocsAnchor" data-id="${Bh}">${bh}</a>` : `<a href="${Bh}" target="_blank" rel="noopener noreferrer">${bh}</a>`)), Vh = Vh.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((hh, bh, Bh, xh) => `<table class="DocsTable"><thead><tr>${bh.split("|").slice(1,-1).map((hh=>`<th>${hh.trim()}</th>`)).join("")}</tr></thead><tbody>${xh.trim().split("\n").map((hh=>`<tr>${hh.split("|").slice(1,-1).map((hh=>`<td>${hh.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Vh = Vh.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Xh), Vh = Vh.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Oh = 0; Oh < kh.length; Oh++) Vh = Vh.replace(`\0PLACEHOLDER_${Oh}\0`, kh[Oh]);
            if (xh) {
              const hh = fh(xh).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                bh = new RegExp(hh, "gi");
              Vh = Vh.replace(/([^<>]+)(?=<|$)/g, (hh => hh.replace(bh, (hh => `<mark class="DocsHighlight">${hh}</mark>`))))
            }
            return Vh
          }(hb.id, hb.content, Bb, Eh ? gh : void 0) : ""), [hb, Bb, Eh, gh]);
        (0, xh.useEffect)((() => {
          const hh = Nh.current;
          if (!hh) return;
          const bh = hh => {
            var bh, Bh, xh, Vh, kh;
            const Oh = null === (bh = (Bh = hh.target).closest) || void 0 === bh ? void 0 : bh.call(Bh, ".DocsCopyButton");
            if (!Oh) return;
            hh.preventDefault(), hh.stopPropagation();
            const vh = null !== (xh = null === (Vh = Oh.parentElement) || void 0 === Vh || null === (kh = Vh.querySelector("code")) || void 0 === kh ? void 0 : kh.textContent) && void 0 !== xh ? xh : "";
            (0, Rh.j)(vh.trimEnd()).then((() => {
              Oh.classList.add("Copied"), setTimeout((() => {
                Oh.classList.remove("Copied")
              }), 1500)
            })).catch((hh => {
              console.warn("Could not copy documentation code", hh)
            }))
          };
          return hh.addEventListener("click", bh, !0), () => {
            hh.removeEventListener("click", bh, !0)
          }
        }), []);
        const [Vb, kb] = (0, xh.useState)(0);
        (0, xh.useEffect)((() => {
          if (!Eh || !Nh.current) return void kb(0);
          const hh = Nh.current.querySelectorAll(".DocsHighlight").length;
          kb(hh)
        }), [Eh, xb]), (0, xh.useEffect)((() => {
          if (null === zh || !Nh.current) return;
          ch(null);
          const hh = Nh.current.querySelectorAll(".DocsHighlight");
          if (0 === hh.length) return;
          const bh = Math.min(zh, hh.length - 1);
          qh(bh), hh.forEach((hh => {
            hh.classList.remove("DocsHighlightActive")
          })), hh[bh].classList.add("DocsHighlightActive"), hh[bh].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [zh, xb]);
        const Ob = (0, xh.useCallback)((hh => {
            if (!Nh.current) return;
            const bh = Nh.current.querySelectorAll(".DocsHighlight");
            if (0 === bh.length) return;
            const Bh = (sh + hh + bh.length) % bh.length;
            qh(Bh), ch(Bh)
          }), [sh]),
          vb = (0, xh.useCallback)((hh => {
            var bh;
            const Bh = null === (bh = Yh[hh]) || void 0 === bh ? void 0 : bh.tabStep;
            Bh && Bh === rh && (0, ih.h)(Bh), hh !== Jh ? (jh(!0), Sh(hh), qh(0), Nh.current && (Nh.current.scrollTop = 0), Eh && ch(0)) : jh(!Dh)
          }), [Eh, Jh, Dh, rh]),
          Zb = (0, xh.useCallback)((hh => {
            var bh;
            const Bh = Array.from((null === (bh = Nh.current) || void 0 === bh ? void 0 : bh.querySelectorAll(".DocsH2, .DocsH3")) || []).find((bh => {
              var Bh;
              return null === (Bh = bh.textContent) || void 0 === Bh ? void 0 : Bh.includes(hh)
            }));
            Bh && Bh.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Nh]),
          Rb = (0, xh.useCallback)((hh => {
            var bh, Bh;
            const xh = null !== (bh = null === (Bh = ah.current) || void 0 === Bh ? void 0 : Bh.clientWidth) && void 0 !== bh ? bh : window.innerWidth,
              Vh = Math.max(120, xh - 200);
            return Math.min(Math.max(hh, 120), Vh)
          }), []),
          nb = (0, xh.useCallback)((() => {
            var hh;
            yh.current && (yh.current = !1, null === (hh = ah.current) || void 0 === hh || hh.classList.remove("DocsSidebarResizing"))
          }), []),
          ob = (0, xh.useCallback)((hh => {
            var bh;
            hh.preventDefault(), yh.current = !0, null === (bh = ah.current) || void 0 === bh || bh.classList.add("DocsSidebarResizing")
          }), []);
        (0, xh.useEffect)((() => {
          const hh = ah.current,
            bh = hh => {
              if (!yh.current || !ah.current) return;
              const bh = ah.current.getBoundingClientRect().left;
              Gh(Rb(hh.clientX - bh))
            };
          return window.addEventListener("mousemove", bh), window.addEventListener("mouseup", nb), () => {
            window.removeEventListener("mousemove", bh), window.removeEventListener("mouseup", nb), null === hh || void 0 === hh || hh.classList.remove("DocsSidebarResizing")
          }
        }), [Rb, nb]);
        const Wb = (0, xh.useCallback)((hh => {
          if (hh) {
            const [bh, Bh] = hh.slice(1).split("-");
            Bh && (Ph.current = {
              docId: bh,
              subsection: Bh
            }), bh && vb(bh)
          }
        }), [vb]);
        (0, xh.useEffect)((() => {
          const hh = Ph.current;
          hh && Jh === hh.docId && (setTimeout((() => {
            Zb(hh.subsection)
          }), 0), Ph.current = null)
        })), (0, xh.useEffect)((() => {
          if (!Nh.current) return;
          Nh.current.querySelectorAll("a.DocsAnchor").forEach((hh => {
            hh.addEventListener("click", (bh => {
              bh.preventDefault(), Wb(hh.dataset.id)
            }))
          }))
        }), [Jh, Wb]);
        const Tb = Object.values(Yh).find((hh => (null === hh || void 0 === hh ? void 0 : hh.pageStep) === rh));
        return (0, th.jsx)(Ch.h, {
          tutorial: "docsOverview",
          step: null !== (Qh = null === Tb || void 0 === Tb ? void 0 : Tb.pageStep) && void 0 !== Qh ? Qh : "docsPanel",
          text: bb(null !== (Lh = null === Tb || void 0 === Tb ? void 0 : Tb.pageText) && void 0 !== Lh ? Lh : "codeEditor:tutorialDocsPanel"),
          enabled: Ih,
          placement: "left",
          onPrevious: Tb ? void 0 : dh,
          children: (0, th.jsxs)("div", {
            className: "DocsPanel",
            ref: ah,
            children: [(0, th.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, th.jsx)("span", {
                className: "DocsPanelTitle",
                children: bb("general:docs")
              })
            }), (0, th.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, th.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: eh,
                  minWidth: eh,
                  maxWidth: eh
                },
                children: [(0, th.jsx)(kh.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: hh => {
                    Fh(hh), qh(0), ch(0)
                  }
                }, Uh), (0, th.jsx)("div", {
                  className: "DocsNavList",
                  children: Eh ? uh.map((hh => (0, th.jsxs)("div", {
                    className: vh()("DocsNavItem", "SearchResult", {
                      Active: hh.doc.id === (null === hb || void 0 === hb ? void 0 : hb.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      vb(hh.doc.id)
                    },
                    children: [(0, th.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [hh.doc.title, (0, th.jsx)("span", {
                        className: "SearchResultCount",
                        children: hh.matchCount
                      })]
                    }), (0, th.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: mh(hh.snippet, gh)
                    })]
                  }, hh.doc.id))) : Vh.b.map((hh => {
                    const bh = (0, th.jsxs)("div", {
                        className: vh()("DocsNavItem", {
                          Active: hh.id === (null === hb || void 0 === hb ? void 0 : hb.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          vb(hh.id)
                        },
                        children: [(0, th.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: hh.title
                        }), hh.subsections && hh.id === (null === hb || void 0 === hb ? void 0 : hb.id) && Dh && (0, th.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, th.jsx)(wh.b, {
                            name: "angle-down"
                          })
                        }), hh.subsections && (hh.id !== (null === hb || void 0 === hb ? void 0 : hb.id) || !Dh) && (0, th.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, th.jsx)(wh.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Bh = Yh[hh.id];
                    return (0, th.jsxs)(xh.Fragment, {
                      children: [Bh && (0, th.jsx)(Ch.h, {
                        tutorial: "docsOverview",
                        step: Bh.tabStep,
                        text: bb(Bh.tabText),
                        enabled: Ih,
                        placement: "left",
                        waitForClick: !0,
                        children: bh
                      }), !Bh && bh, Dh && hh.subsections && hh.id === (null === hb || void 0 === hb ? void 0 : hb.id) && hh.subsections.map((hh => (0, th.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Zb(hh)
                        },
                        children: hh
                      }, hh)))]
                    }, hh.id)
                  }))
                }), (0, th.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, th.jsx)(lh.f, {
                    tooltipInner: bb("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, th.jsx)(Zh.c, {
                      className: "DocsSidebarButton",
                      onClick: ph,
                      children: bb("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, th.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: ob
              }), (0, th.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Eh && Vb > 0 && (0, th.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, th.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [sh + 1, " / ", Vb]
                  }), (0, th.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Ob(-1)
                    },
                    children: "\u25b2"
                  }), (0, th.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Ob(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, th.jsx)("div", {
                  className: "DocsContent",
                  ref: Nh,
                  dangerouslySetInnerHTML: {
                    __html: xb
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
for (const hh in modules) Object.freeze(modules[hh]);