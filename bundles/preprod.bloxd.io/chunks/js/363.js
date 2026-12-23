export const id = 363;
export const ids = [363];
export const modules = {
  54603: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => AV
    });
    var kV = FV(76),
      iV = FV(7779),
      lV = FV(2351),
      fV = FV(1414),
      KV = FV.n(fV),
      yV = FV(1979),
      IV = FV(1565),
      dV = FV(7763),
      XV = FV(7809),
      MV = FV(7769),
      LV = FV(7775),
      jV = FV(1444);

    function RV(VV) {
      return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function eV(VV) {
      const GV = [];
      for (const lV of VV.split("\n")) {
        const VV = lV.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        VV && GV.push({
          indent: VV[1].replace(/\t/g, "  ").length,
          marker: VV[2],
          content: VV[3]
        })
      }
      let FV = "";
      const kV = [],
        iV = "-" !== GV[0].marker ? "ol" : "ul";
      for (const {
          indent: lV,
          content: fV
        }
        of GV) {
        for (; kV.length > 0 && lV < kV[kV.length - 1];) FV += `</${iV}></li>`, kV.pop();
        (0 === kV.length || lV > kV[kV.length - 1]) && (kV.length > 0 && (FV = FV.replace(/<\/li>$/, "")), FV += `<${iV} class="DocsList">`, kV.push(lV)), FV += `<li class="DocsListItem">${fV}</li>`
      }
      for (; kV.length > 0;) FV += `</${iV}>`, kV.pop(), kV.length > 0 && (FV += "</li>");
      return FV
    }
    dV.c.registerLanguage("javascript", MV.d), dV.c.registerLanguage("typescript", LV.c);

    function gV(VV, GV) {
      const FV = RV(VV).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${GV}" title="${FV}" aria-label="${FV}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function YV(VV, GV) {
      const FV = [],
        kV = VV.toLowerCase(),
        iV = GV.toLowerCase();
      let lV = 0;
      for (; lV < VV.length;) {
        const fV = kV.indexOf(iV, lV);
        if (-1 === fV) {
          FV.push(VV.slice(lV));
          break
        }
        fV > lV && FV.push(VV.slice(lV, fV)), FV.push((0, jV.jsx)("mark", {
          className: "DocsHighlight",
          children: VV.slice(fV, fV + GV.length)
        }, fV)), lV = fV + GV.length
      }
      return FV
    }
    var wV = FV(1897),
      oV = FV(1878),
      OV = FV(39026),
      tV = FV(39031);
    const qV = {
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
      AV = (0, kV.memo)((function(VV) {
        var GV, FV, fV, MV, LV, AV, TV;
        let {
          popOutDocs: cV,
          hideDocs: pV,
          tutorialEnabled: aV
        } = VV;
        const [BV, mV] = (0, kV.useState)(iV.b[0].id), DV = (0, kV.useRef)(null), CV = (0, kV.useRef)(null), [UV, JV] = (0, kV.useState)(""), [EV, uV] = (0, kV.useState)(0), [rV, ZV] = (0, kV.useState)(null), [WV, vV] = (0, kV.useState)(!1), [SV, PV] = (0, kV.useState)(160), HV = (0, kV.useRef)(!1), nV = (0, kV.useRef)(null), xV = (0, OV.k)("docsOverview"), [sV, NV] = (0, kV.useState)(0), zV = Object.values(qV).some((VV => (null === VV || void 0 === VV ? void 0 : VV.tabStep) === xV));
        (0, kV.useEffect)((() => {
          zV && UV.length > 0 && (JV(""), NV((VV => VV + 1)))
        }), [zV, UV]);
        const bV = UV.length > 0,
          hV = (0, kV.useMemo)((() => function(VV) {
            if (!VV) return [];
            const GV = VV.toLowerCase(),
              FV = [];
            for (const kV of iV.b) {
              const VV = kV.content.toLowerCase();
              let iV = 0,
                lV = -1,
                fV = 0,
                KV = VV.indexOf(GV, fV);
              for (; - 1 !== KV;) - 1 === lV && (lV = KV), iV++, fV = KV + GV.length, KV = VV.indexOf(GV, fV);
              if (0 === iV) continue;
              const yV = Math.max(0, lV - 40),
                IV = Math.min(kV.content.length, lV + GV.length + 40),
                dV = (yV > 0 ? "..." : "") + kV.content.slice(yV, IV).replace(/\n/g, " ") + (IV < kV.content.length ? "..." : "");
              FV.push({
                doc: kV,
                matchCount: iV,
                snippet: dV
              })
            }
            return FV.sort(((VV, GV) => GV.matchCount - VV.matchCount)), FV
          }(UV)), [UV]),
          QV = bV ? null !== (GV = null !== (FV = null === (fV = hV.find((VV => VV.doc.id === BV))) || void 0 === fV ? void 0 : fV.doc) && void 0 !== FV ? FV : null === (MV = hV[0]) || void 0 === MV ? void 0 : MV.doc) && void 0 !== GV ? GV : null : null !== (LV = iV.b.find((VV => VV.id === BV))) && void 0 !== LV ? LV : iV.b[0],
          {
            t: VG
          } = (0, IV.D)(),
          GG = VG("codeEditor:copySnippet"),
          FG = (0, kV.useMemo)((() => QV ? function(VV, GV, FV, kV) {
            let iV = GV;
            iV = iV.replace(/\r\n/g, "\n");
            const lV = [];
            iV = iV.replace(/```(\w*)\n([\s\S]*?)```/g, ((VV, GV, kV) => {
              const iV = lV.length;
              let fV = RV(kV);
              try {
                fV = dV.c.highlight(kV.trimEnd(), {
                  language: GV
                }).value
              } catch (KV) {
                console.warn("Could not highlight documentation code block", KV)
              }
              return lV.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${GV}"><code>${fV}</code></pre>${gV(FV,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${iV}\0`
            })), iV = iV.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((GV, kV, iV) => {
              const fV = lV.length,
                KV = 2 === kV.length ? iV.replace(/^ (.*) $/, "$1") : iV;
              let yV = RV(KV);
              try {
                "apiReference" !== VV && "callbacks" !== VV || (yV = dV.c.highlight(KV.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (IV) {
                console.warn("Could not highlight documentation snippet", IV)
              }
              return lV.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${yV}</code>${gV(FV,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${fV}\0`
            })), iV = RV(iV), iV = iV.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), iV = iV.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), iV = iV.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), iV = iV.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), iV = iV.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), iV = iV.replace(new RegExp(XV.b.source, "gm"), ((VV, GV, FV) => `<img class="DocsImage" src="${FV}" alt="${GV.replace(/"/g,"&quot;")}" loading="lazy">`)), iV = iV.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((VV, GV, FV) => FV.startsWith("#") ? `<a class="DocsAnchor" data-id="${FV}">${GV}</a>` : `<a href="${FV}" target="_blank" rel="noopener noreferrer">${GV}</a>`)), iV = iV.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((VV, GV, FV, kV) => `<table class="DocsTable"><thead><tr>${GV.split("|").slice(1,-1).map((VV=>`<th>${VV.trim()}</th>`)).join("")}</tr></thead><tbody>${kV.trim().split("\n").map((VV=>`<tr>${VV.split("|").slice(1,-1).map((VV=>`<td>${VV.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), iV = iV.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, eV), iV = iV.replace(/\n{2,}/g, "\n<br/>\n");
            for (let fV = 0; fV < lV.length; fV++) iV = iV.replace(`\0PLACEHOLDER_${fV}\0`, lV[fV]);
            if (kV) {
              const VV = RV(kV).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                GV = new RegExp(VV, "gi");
              iV = iV.replace(/([^<>]+)(?=<|$)/g, (VV => VV.replace(GV, (VV => `<mark class="DocsHighlight">${VV}</mark>`))))
            }
            return iV
          }(QV.id, QV.content, GG, bV ? UV : void 0) : ""), [QV, GG, bV, UV]);
        (0, kV.useEffect)((() => {
          const VV = CV.current;
          if (!VV) return;
          const GV = VV => {
            var GV, FV, kV, iV, lV;
            const fV = null === (GV = (FV = VV.target).closest) || void 0 === GV ? void 0 : GV.call(FV, ".DocsCopyButton");
            if (!fV) return;
            VV.preventDefault(), VV.stopPropagation();
            const KV = null !== (kV = null === (iV = fV.parentElement) || void 0 === iV || null === (lV = iV.querySelector("code")) || void 0 === lV ? void 0 : lV.textContent) && void 0 !== kV ? kV : "";
            navigator.clipboard.writeText(KV.trimEnd()).then((() => {
              fV.classList.add("Copied"), setTimeout((() => {
                fV.classList.remove("Copied")
              }), 1500)
            })).catch((VV => {
              console.warn("Could not copy documentation code", VV)
            }))
          };
          return VV.addEventListener("click", GV, !0), () => {
            VV.removeEventListener("click", GV, !0)
          }
        }), []);
        const [kG, iG] = (0, kV.useState)(0);
        (0, kV.useEffect)((() => {
          if (!bV || !CV.current) return void iG(0);
          const VV = CV.current.querySelectorAll(".DocsHighlight").length;
          iG(VV)
        }), [bV, FG]), (0, kV.useEffect)((() => {
          if (null === rV || !CV.current) return;
          ZV(null);
          const VV = CV.current.querySelectorAll(".DocsHighlight");
          if (0 === VV.length) return;
          const GV = Math.min(rV, VV.length - 1);
          uV(GV), VV.forEach((VV => {
            VV.classList.remove("DocsHighlightActive")
          })), VV[GV].classList.add("DocsHighlightActive"), VV[GV].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [rV, FG]);
        const lG = (0, kV.useCallback)((VV => {
            if (!CV.current) return;
            const GV = CV.current.querySelectorAll(".DocsHighlight");
            if (0 === GV.length) return;
            const FV = (EV + VV + GV.length) % GV.length;
            uV(FV), ZV(FV)
          }), [EV]),
          fG = (0, kV.useCallback)((VV => {
            var GV;
            const FV = null === (GV = qV[VV]) || void 0 === GV ? void 0 : GV.tabStep;
            FV && FV === xV && (0, tV.i)(FV), VV !== BV ? (vV(!0), mV(VV), uV(0), CV.current && (CV.current.scrollTop = 0), bV && ZV(0)) : vV(!WV)
          }), [bV, BV, WV, xV]),
          KG = (0, kV.useCallback)((VV => {
            var GV;
            const FV = Array.from((null === (GV = CV.current) || void 0 === GV ? void 0 : GV.querySelectorAll(".DocsH2, .DocsH3")) || []).find((GV => {
              var FV;
              return null === (FV = GV.textContent) || void 0 === FV ? void 0 : FV.includes(VV)
            }));
            FV && FV.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [CV]),
          yG = (0, kV.useCallback)((VV => {
            var GV, FV;
            const kV = null !== (GV = null === (FV = DV.current) || void 0 === FV ? void 0 : FV.clientWidth) && void 0 !== GV ? GV : window.innerWidth,
              iV = Math.max(120, kV - 200);
            return Math.min(Math.max(VV, 120), iV)
          }), []),
          IG = (0, kV.useCallback)((() => {
            var VV;
            HV.current && (HV.current = !1, null === (VV = DV.current) || void 0 === VV || VV.classList.remove("DocsSidebarResizing"))
          }), []),
          dG = (0, kV.useCallback)((VV => {
            var GV;
            VV.preventDefault(), HV.current = !0, null === (GV = DV.current) || void 0 === GV || GV.classList.add("DocsSidebarResizing")
          }), []);
        (0, kV.useEffect)((() => {
          const VV = DV.current,
            GV = VV => {
              if (!HV.current || !DV.current) return;
              const GV = DV.current.getBoundingClientRect().left;
              PV(yG(VV.clientX - GV))
            };
          return window.addEventListener("mousemove", GV), window.addEventListener("mouseup", IG), () => {
            window.removeEventListener("mousemove", GV), window.removeEventListener("mouseup", IG), null === VV || void 0 === VV || VV.classList.remove("DocsSidebarResizing")
          }
        }), [yG, IG]);
        const XG = (0, kV.useCallback)((VV => {
          if (VV) {
            const [GV, FV] = VV.slice(1).split("-");
            FV && (nV.current = {
              docId: GV,
              subsection: FV
            }), GV && fG(GV)
          }
        }), [fG]);
        (0, kV.useEffect)((() => {
          const VV = nV.current;
          VV && BV === VV.docId && (setTimeout((() => {
            KG(VV.subsection)
          }), 0), nV.current = null)
        })), (0, kV.useEffect)((() => {
          if (!CV.current) return;
          CV.current.querySelectorAll("a.DocsAnchor").forEach((VV => {
            VV.addEventListener("click", (GV => {
              GV.preventDefault(), XG(VV.dataset.id)
            }))
          }))
        }), [BV, XG]);
        const MG = Object.values(qV).find((VV => (null === VV || void 0 === VV ? void 0 : VV.pageStep) === xV));
        return (0, jV.jsx)(OV.i, {
          tutorial: "docsOverview",
          step: null !== (AV = null === MG || void 0 === MG ? void 0 : MG.pageStep) && void 0 !== AV ? AV : "docsPanel",
          text: VG(null !== (TV = null === MG || void 0 === MG ? void 0 : MG.pageText) && void 0 !== TV ? TV : "codeEditor:tutorialDocsPanel"),
          enabled: aV,
          placement: "left",
          onPrevious: MG ? void 0 : pV,
          children: (0, jV.jsxs)("div", {
            className: "DocsPanel",
            ref: DV,
            children: [(0, jV.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, jV.jsx)("span", {
                className: "DocsPanelTitle",
                children: VG("general:docs")
              })
            }), (0, jV.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, jV.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: SV,
                  minWidth: SV,
                  maxWidth: SV
                },
                children: [(0, jV.jsx)(lV.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: VV => {
                    JV(VV), uV(0), ZV(0)
                  }
                }, sV), (0, jV.jsx)("div", {
                  className: "DocsNavList",
                  children: bV ? hV.map((VV => (0, jV.jsxs)("div", {
                    className: KV()("DocsNavItem", "SearchResult", {
                      Active: VV.doc.id === (null === QV || void 0 === QV ? void 0 : QV.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      fG(VV.doc.id)
                    },
                    children: [(0, jV.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [VV.doc.title, (0, jV.jsx)("span", {
                        className: "SearchResultCount",
                        children: VV.matchCount
                      })]
                    }), (0, jV.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: YV(VV.snippet, UV)
                    })]
                  }, VV.doc.id))) : iV.b.map((VV => {
                    const GV = (0, jV.jsxs)("div", {
                        className: KV()("DocsNavItem", {
                          Active: VV.id === (null === QV || void 0 === QV ? void 0 : QV.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          fG(VV.id)
                        },
                        children: [(0, jV.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: VV.title
                        }), VV.subsections && VV.id === (null === QV || void 0 === QV ? void 0 : QV.id) && WV && (0, jV.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, jV.jsx)(wV.e, {
                            name: "angle-down"
                          })
                        }), VV.subsections && (VV.id !== (null === QV || void 0 === QV ? void 0 : QV.id) || !WV) && (0, jV.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, jV.jsx)(wV.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      FV = qV[VV.id];
                    return (0, jV.jsxs)(kV.Fragment, {
                      children: [FV && (0, jV.jsx)(OV.i, {
                        tutorial: "docsOverview",
                        step: FV.tabStep,
                        text: VG(FV.tabText),
                        enabled: aV,
                        placement: "left",
                        waitForClick: !0,
                        children: GV
                      }), !FV && GV, WV && VV.subsections && VV.id === (null === QV || void 0 === QV ? void 0 : QV.id) && VV.subsections.map((VV => (0, jV.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          KG(VV)
                        },
                        children: VV
                      }, VV)))]
                    }, VV.id)
                  }))
                }), (0, jV.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, jV.jsx)(oV.i, {
                    tooltipInner: VG("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, jV.jsx)(yV.d, {
                      className: "DocsSidebarButton",
                      onClick: cV,
                      children: VG("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, jV.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: dG
              }), (0, jV.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [bV && kG > 0 && (0, jV.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, jV.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [EV + 1, " / ", kG]
                  }), (0, jV.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lG(-1)
                    },
                    children: "\u25b2"
                  }), (0, jV.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lG(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, jV.jsx)("div", {
                  className: "DocsContent",
                  ref: CV,
                  dangerouslySetInnerHTML: {
                    __html: FG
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
for (const VV in modules) Object.freeze(modules[VV]);