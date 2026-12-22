export const id = 364;
export const ids = [364];
export const modules = {
  54727: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Lk
    });
    var Qk = Gk(68),
      hk = Gk(7710),
      ck = Gk(2214),
      xk = Gk(1291),
      Hk = Gk.n(xk),
      Jk = Gk(1913),
      dk = Gk(1424),
      Zk = Gk(7690),
      jk = Gk(7747),
      Mk = Gk(7702),
      nk = Gk(7708),
      ek = Gk(1322);

    function Xk(kk) {
      return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Uk(kk) {
      const mk = [];
      for (const ck of kk.split("\n")) {
        const kk = ck.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        kk && mk.push({
          indent: kk[1].replace(/\t/g, "  ").length,
          marker: kk[2],
          content: kk[3]
        })
      }
      let Gk = "";
      const Qk = [],
        hk = "-" !== mk[0].marker ? "ol" : "ul";
      for (const {
          indent: ck,
          content: xk
        }
        of mk) {
        for (; Qk.length > 0 && ck < Qk[Qk.length - 1];) Gk += `</${hk}></li>`, Qk.pop();
        (0 === Qk.length || ck > Qk[Qk.length - 1]) && (Qk.length > 0 && (Gk = Gk.replace(/<\/li>$/, "")), Gk += `<${hk} class="DocsList">`, Qk.push(ck)), Gk += `<li class="DocsListItem">${xk}</li>`
      }
      for (; Qk.length > 0;) Gk += `</${hk}>`, Qk.pop(), Qk.length > 0 && (Gk += "</li>");
      return Gk
    }
    Zk.b.registerLanguage("javascript", Mk.d), Zk.b.registerLanguage("typescript", nk.b);

    function gk(kk, mk) {
      const Gk = Xk(kk).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${mk}" title="${Gk}" aria-label="${Gk}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function lk(kk, mk) {
      const Gk = [],
        Qk = kk.toLowerCase(),
        hk = mk.toLowerCase();
      let ck = 0;
      for (; ck < kk.length;) {
        const xk = Qk.indexOf(hk, ck);
        if (-1 === xk) {
          Gk.push(kk.slice(ck));
          break
        }
        xk > ck && Gk.push(kk.slice(ck, xk)), Gk.push((0, ek.jsx)("mark", {
          className: "DocsHighlight",
          children: kk.slice(xk, xk + mk.length)
        }, xk)), ck = xk + mk.length
      }
      return Gk
    }
    var pk = Gk(1807),
      qk = Gk(1770),
      Ck = Gk(38892),
      Rk = Gk(38899);
    const Pk = {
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
      Lk = (0, Qk.memo)((function(kk) {
        var mk, Gk, xk, Mk, nk, Lk, ik;
        let {
          popOutDocs: Ik,
          hideDocs: Tk,
          tutorialEnabled: vk
        } = kk;
        const [Sk, uk] = (0, Qk.useState)(hk.c[0].id), Dk = (0, Qk.useRef)(null), ak = (0, Qk.useRef)(null), [wk, Ek] = (0, Qk.useState)(""), [Yk, Ok] = (0, Qk.useState)(0), [Kk, bk] = (0, Qk.useState)(null), [tk, Bk] = (0, Qk.useState)(!1), [Nk, Wk] = (0, Qk.useState)(160), Vk = (0, Qk.useRef)(!1), zk = (0, Qk.useRef)(null), Ak = (0, Ck.i)("docsOverview"), [yk, Fk] = (0, Qk.useState)(0), fk = Object.values(Pk).some((kk => (null === kk || void 0 === kk ? void 0 : kk.tabStep) === Ak));
        (0, Qk.useEffect)((() => {
          fk && wk.length > 0 && (Ek(""), Fk((kk => kk + 1)))
        }), [fk, wk]);
        const rk = wk.length > 0,
          sk = (0, Qk.useMemo)((() => function(kk) {
            if (!kk) return [];
            const mk = kk.toLowerCase(),
              Gk = [];
            for (const Qk of hk.c) {
              const kk = Qk.content.toLowerCase();
              let hk = 0,
                ck = -1,
                xk = 0,
                Hk = kk.indexOf(mk, xk);
              for (; - 1 !== Hk;) - 1 === ck && (ck = Hk), hk++, xk = Hk + mk.length, Hk = kk.indexOf(mk, xk);
              if (0 === hk) continue;
              const Jk = Math.max(0, ck - 40),
                dk = Math.min(Qk.content.length, ck + mk.length + 40),
                Zk = (Jk > 0 ? "..." : "") + Qk.content.slice(Jk, dk).replace(/\n/g, " ") + (dk < Qk.content.length ? "..." : "");
              Gk.push({
                doc: Qk,
                matchCount: hk,
                snippet: Zk
              })
            }
            return Gk.sort(((kk, mk) => mk.matchCount - kk.matchCount)), Gk
          }(wk)), [wk]),
          km = rk ? null !== (mk = null !== (Gk = null === (xk = sk.find((kk => kk.doc.id === Sk))) || void 0 === xk ? void 0 : xk.doc) && void 0 !== Gk ? Gk : null === (Mk = sk[0]) || void 0 === Mk ? void 0 : Mk.doc) && void 0 !== mk ? mk : null : null !== (nk = hk.c.find((kk => kk.id === Sk))) && void 0 !== nk ? nk : hk.c[0],
          {
            t: mm
          } = (0, dk.F)(),
          Gm = mm("codeEditor:copySnippet"),
          Qm = (0, Qk.useMemo)((() => km ? function(kk, mk, Gk, Qk) {
            let hk = mk;
            hk = hk.replace(/\r\n/g, "\n");
            const ck = [];
            hk = hk.replace(/```(\w*)\n([\s\S]*?)```/g, ((kk, mk, Qk) => {
              const hk = ck.length;
              let xk = Xk(Qk);
              try {
                xk = Zk.b.highlight(Qk.trimEnd(), {
                  language: mk
                }).value
              } catch (Hk) {
                console.warn("Could not highlight documentation code block", Hk)
              }
              return ck.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${mk}"><code>${xk}</code></pre>${gk(Gk,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${hk}\0`
            })), hk = hk.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((mk, Qk, hk) => {
              const xk = ck.length,
                Hk = 2 === Qk.length ? hk.replace(/^ (.*) $/, "$1") : hk;
              let Jk = Xk(Hk);
              try {
                "apiReference" !== kk && "callbacks" !== kk || (Jk = Zk.b.highlight(Hk.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (dk) {
                console.warn("Could not highlight documentation snippet", dk)
              }
              return ck.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Jk}</code>${gk(Gk,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${xk}\0`
            })), hk = Xk(hk), hk = hk.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), hk = hk.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), hk = hk.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), hk = hk.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), hk = hk.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), hk = hk.replace(new RegExp(jk.e.source, "gm"), ((kk, mk, Gk) => `<img class="DocsImage" src="${Gk}" alt="${mk.replace(/"/g,"&quot;")}" loading="lazy">`)), hk = hk.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((kk, mk, Gk) => Gk.startsWith("#") ? `<a class="DocsAnchor" data-id="${Gk}">${mk}</a>` : `<a href="${Gk}" target="_blank" rel="noopener noreferrer">${mk}</a>`)), hk = hk.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((kk, mk, Gk, Qk) => `<table class="DocsTable"><thead><tr>${mk.split("|").slice(1,-1).map((kk=>`<th>${kk.trim()}</th>`)).join("")}</tr></thead><tbody>${Qk.trim().split("\n").map((kk=>`<tr>${kk.split("|").slice(1,-1).map((kk=>`<td>${kk.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), hk = hk.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Uk), hk = hk.replace(/\n{2,}/g, "\n<br/>\n");
            for (let xk = 0; xk < ck.length; xk++) hk = hk.replace(`\0PLACEHOLDER_${xk}\0`, ck[xk]);
            if (Qk) {
              const kk = Xk(Qk).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                mk = new RegExp(kk, "gi");
              hk = hk.replace(/([^<>]+)(?=<|$)/g, (kk => kk.replace(mk, (kk => `<mark class="DocsHighlight">${kk}</mark>`))))
            }
            return hk
          }(km.id, km.content, Gm, rk ? wk : void 0) : ""), [km, Gm, rk, wk]);
        (0, Qk.useEffect)((() => {
          const kk = ak.current;
          if (!kk) return;
          const mk = kk => {
            var mk, Gk, Qk, hk, ck;
            const xk = null === (mk = (Gk = kk.target).closest) || void 0 === mk ? void 0 : mk.call(Gk, ".DocsCopyButton");
            if (!xk) return;
            kk.preventDefault(), kk.stopPropagation();
            const Hk = null !== (Qk = null === (hk = xk.parentElement) || void 0 === hk || null === (ck = hk.querySelector("code")) || void 0 === ck ? void 0 : ck.textContent) && void 0 !== Qk ? Qk : "";
            navigator.clipboard.writeText(Hk.trimEnd()).then((() => {
              xk.classList.add("Copied"), setTimeout((() => {
                xk.classList.remove("Copied")
              }), 1500)
            })).catch((kk => {
              console.warn("Could not copy documentation code", kk)
            }))
          };
          return kk.addEventListener("click", mk, !0), () => {
            kk.removeEventListener("click", mk, !0)
          }
        }), []);
        const [hm, cm] = (0, Qk.useState)(0);
        (0, Qk.useEffect)((() => {
          if (!rk || !ak.current) return void cm(0);
          const kk = ak.current.querySelectorAll(".DocsHighlight").length;
          cm(kk)
        }), [rk, Qm]), (0, Qk.useEffect)((() => {
          if (null === Kk || !ak.current) return;
          bk(null);
          const kk = ak.current.querySelectorAll(".DocsHighlight");
          if (0 === kk.length) return;
          const mk = Math.min(Kk, kk.length - 1);
          Ok(mk), kk.forEach((kk => {
            kk.classList.remove("DocsHighlightActive")
          })), kk[mk].classList.add("DocsHighlightActive"), kk[mk].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Kk, Qm]);
        const xm = (0, Qk.useCallback)((kk => {
            if (!ak.current) return;
            const mk = ak.current.querySelectorAll(".DocsHighlight");
            if (0 === mk.length) return;
            const Gk = (Yk + kk + mk.length) % mk.length;
            Ok(Gk), bk(Gk)
          }), [Yk]),
          Hm = (0, Qk.useCallback)((kk => {
            var mk;
            const Gk = null === (mk = Pk[kk]) || void 0 === mk ? void 0 : mk.tabStep;
            Gk && Gk === Ak && (0, Rk.e)(Gk), kk !== Sk ? (Bk(!0), uk(kk), Ok(0), ak.current && (ak.current.scrollTop = 0), rk && bk(0)) : Bk(!tk)
          }), [rk, Sk, tk, Ak]),
          Jm = (0, Qk.useCallback)((kk => {
            var mk;
            const Gk = Array.from((null === (mk = ak.current) || void 0 === mk ? void 0 : mk.querySelectorAll(".DocsH2, .DocsH3")) || []).find((mk => {
              var Gk;
              return null === (Gk = mk.textContent) || void 0 === Gk ? void 0 : Gk.includes(kk)
            }));
            Gk && Gk.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [ak]),
          dm = (0, Qk.useCallback)((kk => {
            var mk, Gk;
            const Qk = null !== (mk = null === (Gk = Dk.current) || void 0 === Gk ? void 0 : Gk.clientWidth) && void 0 !== mk ? mk : window.innerWidth,
              hk = Math.max(120, Qk - 200);
            return Math.min(Math.max(kk, 120), hk)
          }), []),
          Zm = (0, Qk.useCallback)((() => {
            var kk;
            Vk.current && (Vk.current = !1, null === (kk = Dk.current) || void 0 === kk || kk.classList.remove("DocsSidebarResizing"))
          }), []),
          jm = (0, Qk.useCallback)((kk => {
            var mk;
            kk.preventDefault(), Vk.current = !0, null === (mk = Dk.current) || void 0 === mk || mk.classList.add("DocsSidebarResizing")
          }), []);
        (0, Qk.useEffect)((() => {
          const kk = Dk.current,
            mk = kk => {
              if (!Vk.current || !Dk.current) return;
              const mk = Dk.current.getBoundingClientRect().left;
              Wk(dm(kk.clientX - mk))
            };
          return window.addEventListener("mousemove", mk), window.addEventListener("mouseup", Zm), () => {
            window.removeEventListener("mousemove", mk), window.removeEventListener("mouseup", Zm), null === kk || void 0 === kk || kk.classList.remove("DocsSidebarResizing")
          }
        }), [dm, Zm]);
        const Mm = (0, Qk.useCallback)((kk => {
          if (kk) {
            const [mk, Gk] = kk.slice(1).split("-");
            Gk && (zk.current = {
              docId: mk,
              subsection: Gk
            }), mk && Hm(mk)
          }
        }), [Hm]);
        (0, Qk.useEffect)((() => {
          const kk = zk.current;
          kk && Sk === kk.docId && (setTimeout((() => {
            Jm(kk.subsection)
          }), 0), zk.current = null)
        })), (0, Qk.useEffect)((() => {
          if (!ak.current) return;
          ak.current.querySelectorAll("a.DocsAnchor").forEach((kk => {
            kk.addEventListener("click", (mk => {
              mk.preventDefault(), Mm(kk.dataset.id)
            }))
          }))
        }), [Sk, Mm]);
        const nm = Object.values(Pk).find((kk => (null === kk || void 0 === kk ? void 0 : kk.pageStep) === Ak));
        return (0, ek.jsx)(Ck.e, {
          tutorial: "docsOverview",
          step: null !== (Lk = null === nm || void 0 === nm ? void 0 : nm.pageStep) && void 0 !== Lk ? Lk : "docsPanel",
          text: mm(null !== (ik = null === nm || void 0 === nm ? void 0 : nm.pageText) && void 0 !== ik ? ik : "codeEditor:tutorialDocsPanel"),
          enabled: vk,
          placement: "left",
          onPrevious: nm ? void 0 : Tk,
          children: (0, ek.jsxs)("div", {
            className: "DocsPanel",
            ref: Dk,
            children: [(0, ek.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, ek.jsx)("span", {
                className: "DocsPanelTitle",
                children: mm("general:docs")
              })
            }), (0, ek.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, ek.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Nk,
                  minWidth: Nk,
                  maxWidth: Nk
                },
                children: [(0, ek.jsx)(ck.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: kk => {
                    Ek(kk), Ok(0), bk(0)
                  }
                }, yk), (0, ek.jsx)("div", {
                  className: "DocsNavList",
                  children: rk ? sk.map((kk => (0, ek.jsxs)("div", {
                    className: Hk()("DocsNavItem", "SearchResult", {
                      Active: kk.doc.id === (null === km || void 0 === km ? void 0 : km.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Hm(kk.doc.id)
                    },
                    children: [(0, ek.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [kk.doc.title, (0, ek.jsx)("span", {
                        className: "SearchResultCount",
                        children: kk.matchCount
                      })]
                    }), (0, ek.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: lk(kk.snippet, wk)
                    })]
                  }, kk.doc.id))) : hk.c.map((kk => {
                    const mk = (0, ek.jsxs)("div", {
                        className: Hk()("DocsNavItem", {
                          Active: kk.id === (null === km || void 0 === km ? void 0 : km.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Hm(kk.id)
                        },
                        children: [(0, ek.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: kk.title
                        }), kk.subsections && kk.id === (null === km || void 0 === km ? void 0 : km.id) && tk && (0, ek.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ek.jsx)(pk.c, {
                            name: "angle-down"
                          })
                        }), kk.subsections && (kk.id !== (null === km || void 0 === km ? void 0 : km.id) || !tk) && (0, ek.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ek.jsx)(pk.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Gk = Pk[kk.id];
                    return (0, ek.jsxs)(Qk.Fragment, {
                      children: [Gk && (0, ek.jsx)(Ck.e, {
                        tutorial: "docsOverview",
                        step: Gk.tabStep,
                        text: mm(Gk.tabText),
                        enabled: vk,
                        placement: "left",
                        waitForClick: !0,
                        children: mk
                      }), !Gk && mk, tk && kk.subsections && kk.id === (null === km || void 0 === km ? void 0 : km.id) && kk.subsections.map((kk => (0, ek.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Jm(kk)
                        },
                        children: kk
                      }, kk)))]
                    }, kk.id)
                  }))
                }), (0, ek.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, ek.jsx)(qk.h, {
                    tooltipInner: mm("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, ek.jsx)(Jk.d, {
                      className: "DocsSidebarButton",
                      onClick: Ik,
                      children: mm("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, ek.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: jm
              }), (0, ek.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [rk && hm > 0 && (0, ek.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, ek.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Yk + 1, " / ", hm]
                  }), (0, ek.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      xm(-1)
                    },
                    children: "\u25b2"
                  }), (0, ek.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      xm(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, ek.jsx)("div", {
                  className: "DocsContent",
                  ref: ak,
                  dangerouslySetInnerHTML: {
                    __html: Qm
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
for (const kk in modules) Object.freeze(modules[kk]);