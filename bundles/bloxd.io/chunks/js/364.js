export const id = 364;
export const ids = [364];
export const modules = {
  54764: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => qF
    });
    var EF = yF(70),
      VF = yF(7693),
      UF = yF(2289),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(1936),
      HF = yF(1469),
      NF = yF(7672),
      rF = yF(7717),
      AF = yF(7677),
      CF = yF(7686),
      JF = yF(1343);

    function GF(FF) {
      return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function eF(FF) {
      const LF = [];
      for (const UF of FF.split("\n")) {
        const FF = UF.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        FF && LF.push({
          indent: FF[1].replace(/\t/g, "  ").length,
          marker: FF[2],
          content: FF[3]
        })
      }
      let yF = "";
      const EF = [],
        VF = "-" !== LF[0].marker ? "ol" : "ul";
      for (const {
          indent: UF,
          content: ZF
        }
        of LF) {
        for (; EF.length > 0 && UF < EF[EF.length - 1];) yF += `</${VF}></li>`, EF.pop();
        (0 === EF.length || UF > EF[EF.length - 1]) && (EF.length > 0 && (yF = yF.replace(/<\/li>$/, "")), yF += `<${VF} class="DocsList">`, EF.push(UF)), yF += `<li class="DocsListItem">${ZF}</li>`
      }
      for (; EF.length > 0;) yF += `</${VF}>`, EF.pop(), EF.length > 0 && (yF += "</li>");
      return yF
    }
    NF.b.registerLanguage("javascript", AF.b), NF.b.registerLanguage("typescript", CF.e);

    function bF(FF, LF) {
      const yF = GF(FF).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${LF}" title="${yF}" aria-label="${yF}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function vF(FF, LF) {
      const yF = [],
        EF = FF.toLowerCase(),
        VF = LF.toLowerCase();
      let UF = 0;
      for (; UF < FF.length;) {
        const ZF = EF.indexOf(VF, UF);
        if (-1 === ZF) {
          yF.push(FF.slice(UF));
          break
        }
        ZF > UF && yF.push(FF.slice(UF, ZF)), yF.push((0, JF.jsx)("mark", {
          className: "DocsHighlight",
          children: FF.slice(ZF, ZF + LF.length)
        }, ZF)), UF = ZF + LF.length
      }
      return yF
    }
    var QF = yF(1824),
      MF = yF(1803),
      wF = yF(39043),
      aF = yF(39047);
    const RF = {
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
      qF = (0, EF.memo)((function(FF) {
        var LF, yF, ZF, AF, CF, qF, gF;
        let {
          popOutDocs: fF,
          hideDocs: tF,
          tutorialEnabled: XF
        } = FF;
        const [kF, PF] = (0, EF.useState)(VF.d[0].id), nF = (0, EF.useRef)(null), IF = (0, EF.useRef)(null), [DF, WF] = (0, EF.useState)(""), [KF, cF] = (0, EF.useState)(0), [mF, hF] = (0, EF.useState)(null), [zF, BF] = (0, EF.useState)(!1), [oF, sF] = (0, EF.useState)(160), SF = (0, EF.useRef)(!1), lF = (0, EF.useRef)(null), OF = (0, wF.k)("docsOverview"), [jF, YF] = (0, EF.useState)(0), xF = Object.values(RF).some((FF => (null === FF || void 0 === FF ? void 0 : FF.tabStep) === OF));
        (0, EF.useEffect)((() => {
          xF && DF.length > 0 && (WF(""), YF((FF => FF + 1)))
        }), [xF, DF]);
        const TF = DF.length > 0,
          iF = (0, EF.useMemo)((() => function(FF) {
            if (!FF) return [];
            const LF = FF.toLowerCase(),
              yF = [];
            for (const EF of VF.d) {
              const FF = EF.content.toLowerCase();
              let VF = 0,
                UF = -1,
                ZF = 0,
                pF = FF.indexOf(LF, ZF);
              for (; - 1 !== pF;) - 1 === UF && (UF = pF), VF++, ZF = pF + LF.length, pF = FF.indexOf(LF, ZF);
              if (0 === VF) continue;
              const uF = Math.max(0, UF - 40),
                HF = Math.min(EF.content.length, UF + LF.length + 40),
                NF = (uF > 0 ? "..." : "") + EF.content.slice(uF, HF).replace(/\n/g, " ") + (HF < EF.content.length ? "..." : "");
              yF.push({
                doc: EF,
                matchCount: VF,
                snippet: NF
              })
            }
            return yF.sort(((FF, LF) => LF.matchCount - FF.matchCount)), yF
          }(DF)), [DF]),
          dF = TF ? null !== (LF = null !== (yF = null === (ZF = iF.find((FF => FF.doc.id === kF))) || void 0 === ZF ? void 0 : ZF.doc) && void 0 !== yF ? yF : null === (AF = iF[0]) || void 0 === AF ? void 0 : AF.doc) && void 0 !== LF ? LF : null : null !== (CF = VF.d.find((FF => FF.id === kF))) && void 0 !== CF ? CF : VF.d[0],
          {
            t: FL
          } = (0, HF.H)(),
          LL = FL("codeEditor:copySnippet"),
          yL = (0, EF.useMemo)((() => dF ? function(FF, LF, yF, EF) {
            let VF = LF;
            VF = VF.replace(/\r\n/g, "\n");
            const UF = [];
            VF = VF.replace(/```(\w*)\n([\s\S]*?)```/g, ((FF, LF, EF) => {
              const VF = UF.length;
              let ZF = GF(EF);
              try {
                ZF = NF.b.highlight(EF.trimEnd(), {
                  language: LF
                }).value
              } catch (pF) {
                console.warn("Could not highlight documentation code block", pF)
              }
              return UF.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${LF}"><code>${ZF}</code></pre>${bF(yF,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${VF}\0`
            })), VF = VF.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((LF, EF, VF) => {
              const ZF = UF.length,
                pF = 2 === EF.length ? VF.replace(/^ (.*) $/, "$1") : VF;
              let uF = GF(pF);
              try {
                "apiReference" !== FF && "callbacks" !== FF || (uF = NF.b.highlight(pF.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (HF) {
                console.warn("Could not highlight documentation snippet", HF)
              }
              return UF.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${uF}</code>${bF(yF,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${ZF}\0`
            })), VF = GF(VF), VF = VF.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), VF = VF.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), VF = VF.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), VF = VF.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), VF = VF.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), VF = VF.replace(new RegExp(rF.b.source, "gm"), ((FF, LF, yF) => `<img class="DocsImage" src="${yF}" alt="${LF.replace(/"/g,"&quot;")}" loading="lazy">`)), VF = VF.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((FF, LF, yF) => yF.startsWith("#") ? `<a class="DocsAnchor" data-id="${yF}">${LF}</a>` : `<a href="${yF}" target="_blank" rel="noopener noreferrer">${LF}</a>`)), VF = VF.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((FF, LF, yF, EF) => `<table class="DocsTable"><thead><tr>${LF.split("|").slice(1,-1).map((FF=>`<th>${FF.trim()}</th>`)).join("")}</tr></thead><tbody>${EF.trim().split("\n").map((FF=>`<tr>${FF.split("|").slice(1,-1).map((FF=>`<td>${FF.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), VF = VF.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, eF), VF = VF.replace(/\n{2,}/g, "\n<br/>\n");
            for (let ZF = 0; ZF < UF.length; ZF++) VF = VF.replace(`\0PLACEHOLDER_${ZF}\0`, UF[ZF]);
            if (EF) {
              const FF = GF(EF).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                LF = new RegExp(FF, "gi");
              VF = VF.replace(/([^<>]+)(?=<|$)/g, (FF => FF.replace(LF, (FF => `<mark class="DocsHighlight">${FF}</mark>`))))
            }
            return VF
          }(dF.id, dF.content, LL, TF ? DF : void 0) : ""), [dF, LL, TF, DF]);
        (0, EF.useEffect)((() => {
          const FF = IF.current;
          if (!FF) return;
          const LF = FF => {
            var LF, yF, EF, VF, UF;
            const ZF = null === (LF = (yF = FF.target).closest) || void 0 === LF ? void 0 : LF.call(yF, ".DocsCopyButton");
            if (!ZF) return;
            FF.preventDefault(), FF.stopPropagation();
            const pF = null !== (EF = null === (VF = ZF.parentElement) || void 0 === VF || null === (UF = VF.querySelector("code")) || void 0 === UF ? void 0 : UF.textContent) && void 0 !== EF ? EF : "";
            navigator.clipboard.writeText(pF.trimEnd()).then((() => {
              ZF.classList.add("Copied"), setTimeout((() => {
                ZF.classList.remove("Copied")
              }), 1500)
            })).catch((FF => {
              console.warn("Could not copy documentation code", FF)
            }))
          };
          return FF.addEventListener("click", LF, !0), () => {
            FF.removeEventListener("click", LF, !0)
          }
        }), []);
        const [EL, VL] = (0, EF.useState)(0);
        (0, EF.useEffect)((() => {
          if (!TF || !IF.current) return void VL(0);
          const FF = IF.current.querySelectorAll(".DocsHighlight").length;
          VL(FF)
        }), [TF, yL]), (0, EF.useEffect)((() => {
          if (null === mF || !IF.current) return;
          hF(null);
          const FF = IF.current.querySelectorAll(".DocsHighlight");
          if (0 === FF.length) return;
          const LF = Math.min(mF, FF.length - 1);
          cF(LF), FF.forEach((FF => {
            FF.classList.remove("DocsHighlightActive")
          })), FF[LF].classList.add("DocsHighlightActive"), FF[LF].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [mF, yL]);
        const UL = (0, EF.useCallback)((FF => {
            if (!IF.current) return;
            const LF = IF.current.querySelectorAll(".DocsHighlight");
            if (0 === LF.length) return;
            const yF = (KF + FF + LF.length) % LF.length;
            cF(yF), hF(yF)
          }), [KF]),
          ZL = (0, EF.useCallback)((FF => {
            var LF;
            const yF = null === (LF = RF[FF]) || void 0 === LF ? void 0 : LF.tabStep;
            yF && yF === OF && (0, aF.d)(yF), FF !== kF ? (BF(!0), PF(FF), cF(0), IF.current && (IF.current.scrollTop = 0), TF && hF(0)) : BF(!zF)
          }), [TF, kF, zF, OF]),
          pL = (0, EF.useCallback)((FF => {
            var LF;
            const yF = Array.from((null === (LF = IF.current) || void 0 === LF ? void 0 : LF.querySelectorAll(".DocsH2, .DocsH3")) || []).find((LF => {
              var yF;
              return null === (yF = LF.textContent) || void 0 === yF ? void 0 : yF.includes(FF)
            }));
            yF && yF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [IF]),
          uL = (0, EF.useCallback)((FF => {
            var LF, yF;
            const EF = null !== (LF = null === (yF = nF.current) || void 0 === yF ? void 0 : yF.clientWidth) && void 0 !== LF ? LF : window.innerWidth,
              VF = Math.max(120, EF - 200);
            return Math.min(Math.max(FF, 120), VF)
          }), []),
          HL = (0, EF.useCallback)((() => {
            var FF;
            SF.current && (SF.current = !1, null === (FF = nF.current) || void 0 === FF || FF.classList.remove("DocsSidebarResizing"))
          }), []),
          NL = (0, EF.useCallback)((FF => {
            var LF;
            FF.preventDefault(), SF.current = !0, null === (LF = nF.current) || void 0 === LF || LF.classList.add("DocsSidebarResizing")
          }), []);
        (0, EF.useEffect)((() => {
          const FF = nF.current,
            LF = FF => {
              if (!SF.current || !nF.current) return;
              const LF = nF.current.getBoundingClientRect().left;
              sF(uL(FF.clientX - LF))
            };
          return window.addEventListener("mousemove", LF), window.addEventListener("mouseup", HL), () => {
            window.removeEventListener("mousemove", LF), window.removeEventListener("mouseup", HL), null === FF || void 0 === FF || FF.classList.remove("DocsSidebarResizing")
          }
        }), [uL, HL]);
        const rL = (0, EF.useCallback)((FF => {
          if (FF) {
            const [LF, yF] = FF.slice(1).split("-");
            yF && (lF.current = {
              docId: LF,
              subsection: yF
            }), LF && ZL(LF)
          }
        }), [ZL]);
        (0, EF.useEffect)((() => {
          const FF = lF.current;
          FF && kF === FF.docId && (setTimeout((() => {
            pL(FF.subsection)
          }), 0), lF.current = null)
        })), (0, EF.useEffect)((() => {
          if (!IF.current) return;
          IF.current.querySelectorAll("a.DocsAnchor").forEach((FF => {
            FF.addEventListener("click", (LF => {
              LF.preventDefault(), rL(FF.dataset.id)
            }))
          }))
        }), [kF, rL]);
        const AL = Object.values(RF).find((FF => (null === FF || void 0 === FF ? void 0 : FF.pageStep) === OF));
        return (0, JF.jsx)(wF.i, {
          tutorial: "docsOverview",
          step: null !== (qF = null === AL || void 0 === AL ? void 0 : AL.pageStep) && void 0 !== qF ? qF : "docsPanel",
          text: FL(null !== (gF = null === AL || void 0 === AL ? void 0 : AL.pageText) && void 0 !== gF ? gF : "codeEditor:tutorialDocsPanel"),
          enabled: XF,
          placement: "left",
          onPrevious: AL ? void 0 : tF,
          children: (0, JF.jsxs)("div", {
            className: "DocsPanel",
            ref: nF,
            children: [(0, JF.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, JF.jsx)("span", {
                className: "DocsPanelTitle",
                children: FL("general:docs")
              })
            }), (0, JF.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, JF.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: oF,
                  minWidth: oF,
                  maxWidth: oF
                },
                children: [(0, JF.jsx)(UF.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: FF => {
                    WF(FF), cF(0), hF(0)
                  }
                }, jF), (0, JF.jsx)("div", {
                  className: "DocsNavList",
                  children: TF ? iF.map((FF => (0, JF.jsxs)("div", {
                    className: pF()("DocsNavItem", "SearchResult", {
                      Active: FF.doc.id === (null === dF || void 0 === dF ? void 0 : dF.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      ZL(FF.doc.id)
                    },
                    children: [(0, JF.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [FF.doc.title, (0, JF.jsx)("span", {
                        className: "SearchResultCount",
                        children: FF.matchCount
                      })]
                    }), (0, JF.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: vF(FF.snippet, DF)
                    })]
                  }, FF.doc.id))) : VF.d.map((FF => {
                    const LF = (0, JF.jsxs)("div", {
                        className: pF()("DocsNavItem", {
                          Active: FF.id === (null === dF || void 0 === dF ? void 0 : dF.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          ZL(FF.id)
                        },
                        children: [(0, JF.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: FF.title
                        }), FF.subsections && FF.id === (null === dF || void 0 === dF ? void 0 : dF.id) && zF && (0, JF.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, JF.jsx)(QF.b, {
                            name: "angle-down"
                          })
                        }), FF.subsections && (FF.id !== (null === dF || void 0 === dF ? void 0 : dF.id) || !zF) && (0, JF.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, JF.jsx)(QF.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      yF = RF[FF.id];
                    return (0, JF.jsxs)(EF.Fragment, {
                      children: [yF && (0, JF.jsx)(wF.i, {
                        tutorial: "docsOverview",
                        step: yF.tabStep,
                        text: FL(yF.tabText),
                        enabled: XF,
                        placement: "left",
                        waitForClick: !0,
                        children: LF
                      }), !yF && LF, zF && FF.subsections && FF.id === (null === dF || void 0 === dF ? void 0 : dF.id) && FF.subsections.map((FF => (0, JF.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          pL(FF)
                        },
                        children: FF
                      }, FF)))]
                    }, FF.id)
                  }))
                }), (0, JF.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, JF.jsx)(MF.e, {
                    tooltipInner: FL("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, JF.jsx)(uF.d, {
                      className: "DocsSidebarButton",
                      onClick: fF,
                      children: FL("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, JF.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: NL
              }), (0, JF.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [TF && EL > 0 && (0, JF.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, JF.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [KF + 1, " / ", EL]
                  }), (0, JF.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      UL(-1)
                    },
                    children: "\u25b2"
                  }), (0, JF.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      UL(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, JF.jsx)("div", {
                  className: "DocsContent",
                  ref: IF,
                  dangerouslySetInnerHTML: {
                    __html: yL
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
for (const FF in modules) Object.freeze(modules[FF]);