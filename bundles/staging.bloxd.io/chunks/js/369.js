export const id = 369;
export const ids = [369];
export const modules = {
  55457: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => HK
    });
    var pK = iK(59),
      aK = iK(8570),
      AK = iK(2337),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(1974),
      QK = iK(6135),
      WK = iK(1496),
      UK = iK(8549),
      vK = iK(8605),
      sK = iK(8559),
      jK = iK(8568),
      tK = iK(1368);

    function RK(KK) {
      return KK.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function cK(KK) {
      const wK = [];
      for (const AK of KK.split("\n")) {
        const KK = AK.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        KK && wK.push({
          indent: KK[1].replace(/\t/g, "  ").length,
          marker: KK[2],
          content: KK[3]
        })
      }
      let iK = "";
      const pK = [],
        aK = "-" !== wK[0].marker ? "ol" : "ul";
      for (const {
          indent: AK,
          content: XK
        }
        of wK) {
        for (; pK.length > 0 && AK < pK[pK.length - 1];) iK += `</${aK}></li>`, pK.pop();
        (0 === pK.length || AK > pK[pK.length - 1]) && (pK.length > 0 && (iK = iK.replace(/<\/li>$/, "")), iK += `<${aK} class="DocsList">`, pK.push(AK)), iK += `<li class="DocsListItem">${XK}</li>`
      }
      for (; pK.length > 0;) iK += `</${aK}>`, pK.pop(), pK.length > 0 && (iK += "</li>");
      return iK
    }
    UK.c.registerLanguage("javascript", sK.c), UK.c.registerLanguage("typescript", jK.c);

    function PK(KK, wK) {
      const iK = RK(KK).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${wK}" title="${iK}" aria-label="${iK}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function uK(KK, wK) {
      const iK = [],
        pK = KK.toLowerCase(),
        aK = wK.toLowerCase();
      let AK = 0;
      for (; AK < KK.length;) {
        const XK = pK.indexOf(aK, AK);
        if (-1 === XK) {
          iK.push(KK.slice(AK));
          break
        }
        XK > AK && iK.push(KK.slice(AK, XK)), iK.push((0, tK.jsx)("mark", {
          className: "DocsHighlight",
          children: KK.slice(XK, XK + wK.length)
        }, XK)), AK = XK + wK.length
      }
      return iK
    }
    var YK = iK(1884),
      qK = iK(1862),
      gK = iK(39565),
      IK = iK(39573);
    const LK = {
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
      HK = (0, pK.memo)((function(KK) {
        var wK, iK, XK, sK, jK, HK, hK;
        let {
          popOutDocs: NK,
          hideDocs: bK,
          tutorialEnabled: CK
        } = KK;
        const [DK, JK] = (0, pK.useState)(aK.e[0].id), MK = (0, pK.useRef)(null), OK = (0, pK.useRef)(null), [dK, fK] = (0, pK.useState)(""), [eK, oK] = (0, pK.useState)(0), [FK, ZK] = (0, pK.useState)(null), [xK, yK] = (0, pK.useState)(!1), [zK, SK] = (0, pK.useState)(160), mK = (0, pK.useRef)(!1), TK = (0, pK.useRef)(null), GK = (0, gK.p)("docsOverview"), [EK, kK] = (0, pK.useState)(0), lK = Object.values(LK).some((KK => (null === KK || void 0 === KK ? void 0 : KK.tabStep) === GK));
        (0, pK.useEffect)((() => {
          lK && dK.length > 0 && (fK(""), kK((KK => KK + 1)))
        }), [lK, dK]);
        const nK = dK.length > 0,
          BK = (0, pK.useMemo)((() => function(KK) {
            if (!KK) return [];
            const wK = KK.toLowerCase(),
              iK = [];
            for (const pK of aK.e) {
              const KK = pK.content.toLowerCase();
              let aK = 0,
                AK = -1,
                XK = 0,
                VK = KK.indexOf(wK, XK);
              for (; - 1 !== VK;) - 1 === AK && (AK = VK), aK++, XK = VK + wK.length, VK = KK.indexOf(wK, XK);
              if (0 === aK) continue;
              const rK = Math.max(0, AK - 40),
                QK = Math.min(pK.content.length, AK + wK.length + 40),
                WK = (rK > 0 ? "..." : "") + pK.content.slice(rK, QK).replace(/\n/g, " ") + (QK < pK.content.length ? "..." : "");
              iK.push({
                doc: pK,
                matchCount: aK,
                snippet: WK
              })
            }
            return iK.sort(((KK, wK) => wK.matchCount - KK.matchCount)), iK
          }(dK)), [dK]),
          Kw = nK ? null !== (wK = null !== (iK = null === (XK = BK.find((KK => KK.doc.id === DK))) || void 0 === XK ? void 0 : XK.doc) && void 0 !== iK ? iK : null === (sK = BK[0]) || void 0 === sK ? void 0 : sK.doc) && void 0 !== wK ? wK : null : null !== (jK = aK.e.find((KK => KK.id === DK))) && void 0 !== jK ? jK : aK.e[0],
          {
            t: ww
          } = (0, WK.C)(),
          iw = ww("codeEditor:copySnippet"),
          pw = (0, pK.useMemo)((() => Kw ? function(KK, wK, iK, pK) {
            let aK = wK;
            aK = aK.replace(/\r\n/g, "\n");
            const AK = [];
            aK = aK.replace(/```(\w*)\n([\s\S]*?)```/g, ((KK, wK, pK) => {
              const aK = AK.length;
              let XK = RK(pK);
              try {
                XK = UK.c.highlight(pK.trimEnd(), {
                  language: wK
                }).value
              } catch (VK) {
                console.warn("Could not highlight documentation code block", VK)
              }
              return AK.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${wK}"><code>${XK}</code></pre>${PK(iK,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${aK}\0`
            })), aK = aK.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((wK, pK, aK) => {
              const XK = AK.length,
                VK = 2 === pK.length ? aK.replace(/^ (.*) $/, "$1") : aK;
              let rK = RK(VK);
              try {
                "apiReference" !== KK && "callbacks" !== KK || (rK = UK.c.highlight(VK.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (QK) {
                console.warn("Could not highlight documentation snippet", QK)
              }
              return AK.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${rK}</code>${PK(iK,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${XK}\0`
            })), aK = RK(aK), aK = aK.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), aK = aK.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), aK = aK.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), aK = aK.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), aK = aK.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), aK = aK.replace(new RegExp(vK.b.source, "gm"), ((KK, wK, iK) => `<img class="DocsImage" src="${iK}" alt="${wK.replace(/"/g,"&quot;")}" loading="lazy">`)), aK = aK.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((KK, wK, iK) => iK.startsWith("#") ? `<a class="DocsAnchor" data-id="${iK}">${wK}</a>` : `<a href="${iK}" target="_blank" rel="noopener noreferrer">${wK}</a>`)), aK = aK.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((KK, wK, iK, pK) => `<table class="DocsTable"><thead><tr>${wK.split("|").slice(1,-1).map((KK=>`<th>${KK.trim()}</th>`)).join("")}</tr></thead><tbody>${pK.trim().split("\n").map((KK=>`<tr>${KK.split("|").slice(1,-1).map((KK=>`<td>${KK.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), aK = aK.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, cK), aK = aK.replace(/\n{2,}/g, "\n<br/>\n");
            for (let XK = 0; XK < AK.length; XK++) aK = aK.replace(`\0PLACEHOLDER_${XK}\0`, AK[XK]);
            if (pK) {
              const KK = RK(pK).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                wK = new RegExp(KK, "gi");
              aK = aK.replace(/([^<>]+)(?=<|$)/g, (KK => KK.replace(wK, (KK => `<mark class="DocsHighlight">${KK}</mark>`))))
            }
            return aK
          }(Kw.id, Kw.content, iw, nK ? dK : void 0) : ""), [Kw, iw, nK, dK]);
        (0, pK.useEffect)((() => {
          const KK = OK.current;
          if (!KK) return;
          const wK = KK => {
            var wK, iK, pK, aK, AK;
            const XK = null === (wK = (iK = KK.target).closest) || void 0 === wK ? void 0 : wK.call(iK, ".DocsCopyButton");
            if (!XK) return;
            KK.preventDefault(), KK.stopPropagation();
            const VK = null !== (pK = null === (aK = XK.parentElement) || void 0 === aK || null === (AK = aK.querySelector("code")) || void 0 === AK ? void 0 : AK.textContent) && void 0 !== pK ? pK : "";
            (0, QK.h)(VK.trimEnd()).then((() => {
              XK.classList.add("Copied"), setTimeout((() => {
                XK.classList.remove("Copied")
              }), 1500)
            })).catch((KK => {
              console.warn("Could not copy documentation code", KK)
            }))
          };
          return KK.addEventListener("click", wK, !0), () => {
            KK.removeEventListener("click", wK, !0)
          }
        }), []);
        const [aw, Aw] = (0, pK.useState)(0);
        (0, pK.useEffect)((() => {
          if (!nK || !OK.current) return void Aw(0);
          const KK = OK.current.querySelectorAll(".DocsHighlight").length;
          Aw(KK)
        }), [nK, pw]), (0, pK.useEffect)((() => {
          if (null === FK || !OK.current) return;
          ZK(null);
          const KK = OK.current.querySelectorAll(".DocsHighlight");
          if (0 === KK.length) return;
          const wK = Math.min(FK, KK.length - 1);
          oK(wK), KK.forEach((KK => {
            KK.classList.remove("DocsHighlightActive")
          })), KK[wK].classList.add("DocsHighlightActive"), KK[wK].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [FK, pw]);
        const Xw = (0, pK.useCallback)((KK => {
            if (!OK.current) return;
            const wK = OK.current.querySelectorAll(".DocsHighlight");
            if (0 === wK.length) return;
            const iK = (eK + KK + wK.length) % wK.length;
            oK(iK), ZK(iK)
          }), [eK]),
          Vw = (0, pK.useCallback)((KK => {
            var wK;
            const iK = null === (wK = LK[KK]) || void 0 === wK ? void 0 : wK.tabStep;
            iK && iK === GK && (0, IK.h)(iK), KK !== DK ? (yK(!0), JK(KK), oK(0), OK.current && (OK.current.scrollTop = 0), nK && ZK(0)) : yK(!xK)
          }), [nK, DK, xK, GK]),
          rw = (0, pK.useCallback)((KK => {
            var wK;
            const iK = Array.from((null === (wK = OK.current) || void 0 === wK ? void 0 : wK.querySelectorAll(".DocsH2, .DocsH3")) || []).find((wK => {
              var iK;
              return null === (iK = wK.textContent) || void 0 === iK ? void 0 : iK.includes(KK)
            }));
            iK && iK.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [OK]),
          Qw = (0, pK.useCallback)((KK => {
            var wK, iK;
            const pK = null !== (wK = null === (iK = MK.current) || void 0 === iK ? void 0 : iK.clientWidth) && void 0 !== wK ? wK : window.innerWidth,
              aK = Math.max(120, pK - 200);
            return Math.min(Math.max(KK, 120), aK)
          }), []),
          Ww = (0, pK.useCallback)((() => {
            var KK;
            mK.current && (mK.current = !1, null === (KK = MK.current) || void 0 === KK || KK.classList.remove("DocsSidebarResizing"))
          }), []),
          Uw = (0, pK.useCallback)((KK => {
            var wK;
            KK.preventDefault(), mK.current = !0, null === (wK = MK.current) || void 0 === wK || wK.classList.add("DocsSidebarResizing")
          }), []);
        (0, pK.useEffect)((() => {
          const KK = MK.current,
            wK = KK => {
              if (!mK.current || !MK.current) return;
              const wK = MK.current.getBoundingClientRect().left;
              SK(Qw(KK.clientX - wK))
            };
          return window.addEventListener("mousemove", wK), window.addEventListener("mouseup", Ww), () => {
            window.removeEventListener("mousemove", wK), window.removeEventListener("mouseup", Ww), null === KK || void 0 === KK || KK.classList.remove("DocsSidebarResizing")
          }
        }), [Qw, Ww]);
        const vw = (0, pK.useCallback)((KK => {
          if (KK) {
            const [wK, iK] = KK.slice(1).split("-");
            iK && (TK.current = {
              docId: wK,
              subsection: iK
            }), wK && Vw(wK)
          }
        }), [Vw]);
        (0, pK.useEffect)((() => {
          const KK = TK.current;
          KK && DK === KK.docId && (setTimeout((() => {
            rw(KK.subsection)
          }), 0), TK.current = null)
        })), (0, pK.useEffect)((() => {
          if (!OK.current) return;
          OK.current.querySelectorAll("a.DocsAnchor").forEach((KK => {
            KK.addEventListener("click", (wK => {
              wK.preventDefault(), vw(KK.dataset.id)
            }))
          }))
        }), [DK, vw]);
        const sw = Object.values(LK).find((KK => (null === KK || void 0 === KK ? void 0 : KK.pageStep) === GK));
        return (0, tK.jsx)(gK.l, {
          tutorial: "docsOverview",
          step: null !== (HK = null === sw || void 0 === sw ? void 0 : sw.pageStep) && void 0 !== HK ? HK : "docsPanel",
          text: ww(null !== (hK = null === sw || void 0 === sw ? void 0 : sw.pageText) && void 0 !== hK ? hK : "codeEditor:tutorialDocsPanel"),
          enabled: CK,
          placement: "left",
          onPrevious: sw ? void 0 : bK,
          children: (0, tK.jsxs)("div", {
            className: "DocsPanel",
            ref: MK,
            children: [(0, tK.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, tK.jsx)("span", {
                className: "DocsPanelTitle",
                children: ww("general:docs")
              })
            }), (0, tK.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, tK.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: zK,
                  minWidth: zK,
                  maxWidth: zK
                },
                children: [(0, tK.jsx)(AK.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: KK => {
                    fK(KK), oK(0), ZK(0)
                  }
                }, EK), (0, tK.jsx)("div", {
                  className: "DocsNavList",
                  children: nK ? BK.map((KK => (0, tK.jsxs)("div", {
                    className: VK()("DocsNavItem", "SearchResult", {
                      Active: KK.doc.id === (null === Kw || void 0 === Kw ? void 0 : Kw.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Vw(KK.doc.id)
                    },
                    children: [(0, tK.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [KK.doc.title, (0, tK.jsx)("span", {
                        className: "SearchResultCount",
                        children: KK.matchCount
                      })]
                    }), (0, tK.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: uK(KK.snippet, dK)
                    })]
                  }, KK.doc.id))) : aK.e.map((KK => {
                    const wK = (0, tK.jsxs)("div", {
                        className: VK()("DocsNavItem", {
                          Active: KK.id === (null === Kw || void 0 === Kw ? void 0 : Kw.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Vw(KK.id)
                        },
                        children: [(0, tK.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: KK.title
                        }), KK.subsections && KK.id === (null === Kw || void 0 === Kw ? void 0 : Kw.id) && xK && (0, tK.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, tK.jsx)(YK.b, {
                            name: "angle-down"
                          })
                        }), KK.subsections && (KK.id !== (null === Kw || void 0 === Kw ? void 0 : Kw.id) || !xK) && (0, tK.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, tK.jsx)(YK.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      iK = LK[KK.id];
                    return (0, tK.jsxs)(pK.Fragment, {
                      children: [iK && (0, tK.jsx)(gK.l, {
                        tutorial: "docsOverview",
                        step: iK.tabStep,
                        text: ww(iK.tabText),
                        enabled: CK,
                        placement: "left",
                        waitForClick: !0,
                        children: wK
                      }), !iK && wK, xK && KK.subsections && KK.id === (null === Kw || void 0 === Kw ? void 0 : Kw.id) && KK.subsections.map((KK => (0, tK.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          rw(KK)
                        },
                        children: KK
                      }, KK)))]
                    }, KK.id)
                  }))
                }), (0, tK.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, tK.jsx)(qK.d, {
                    tooltipInner: ww("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, tK.jsx)(rK.f, {
                      className: "DocsSidebarButton",
                      onClick: NK,
                      children: ww("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, tK.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Uw
              }), (0, tK.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [nK && aw > 0 && (0, tK.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, tK.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [eK + 1, " / ", aw]
                  }), (0, tK.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Xw(-1)
                    },
                    children: "\u25b2"
                  }), (0, tK.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Xw(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, tK.jsx)("div", {
                  className: "DocsContent",
                  ref: OK,
                  dangerouslySetInnerHTML: {
                    __html: pw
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
for (const KK in modules) Object.freeze(modules[KK]);