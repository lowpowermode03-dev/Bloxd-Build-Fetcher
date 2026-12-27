export const id = 365;
export const ids = [365];
export const modules = {
  55267: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => WZ
    });
    var aZ = QZ(74),
      sZ = QZ(8316),
      GZ = QZ(2253),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(1909),
      NZ = QZ(5822),
      gZ = QZ(1509),
      IZ = QZ(8299),
      CZ = QZ(8338),
      KZ = QZ(8308),
      vZ = QZ(8310),
      uZ = QZ(1395);

    function qZ(ZZ) {
      return ZZ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function zZ(ZZ) {
      const fZ = [];
      for (const GZ of ZZ.split("\n")) {
        const ZZ = GZ.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        ZZ && fZ.push({
          indent: ZZ[1].replace(/\t/g, "  ").length,
          marker: ZZ[2],
          content: ZZ[3]
        })
      }
      let QZ = "";
      const aZ = [],
        sZ = "-" !== fZ[0].marker ? "ol" : "ul";
      for (const {
          indent: GZ,
          content: pZ
        }
        of fZ) {
        for (; aZ.length > 0 && GZ < aZ[aZ.length - 1];) QZ += `</${sZ}></li>`, aZ.pop();
        (0 === aZ.length || GZ > aZ[aZ.length - 1]) && (aZ.length > 0 && (QZ = QZ.replace(/<\/li>$/, "")), QZ += `<${sZ} class="DocsList">`, aZ.push(GZ)), QZ += `<li class="DocsListItem">${pZ}</li>`
      }
      for (; aZ.length > 0;) QZ += `</${sZ}>`, aZ.pop(), aZ.length > 0 && (QZ += "</li>");
      return QZ
    }
    IZ.d.registerLanguage("javascript", KZ.b), IZ.d.registerLanguage("typescript", vZ.e);

    function hZ(ZZ, fZ) {
      const QZ = qZ(ZZ).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${fZ}" title="${QZ}" aria-label="${QZ}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function oZ(ZZ, fZ) {
      const QZ = [],
        aZ = ZZ.toLowerCase(),
        sZ = fZ.toLowerCase();
      let GZ = 0;
      for (; GZ < ZZ.length;) {
        const pZ = aZ.indexOf(sZ, GZ);
        if (-1 === pZ) {
          QZ.push(ZZ.slice(GZ));
          break
        }
        pZ > GZ && QZ.push(ZZ.slice(GZ, pZ)), QZ.push((0, uZ.jsx)("mark", {
          className: "DocsHighlight",
          children: ZZ.slice(pZ, pZ + fZ.length)
        }, pZ)), GZ = pZ + fZ.length
      }
      return QZ
    }
    var nZ = QZ(1829),
      JZ = QZ(1794),
      cZ = QZ(39594),
      bZ = QZ(39598);
    const AZ = {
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
      WZ = (0, aZ.memo)((function(ZZ) {
        var fZ, QZ, pZ, KZ, vZ, WZ, SZ;
        let {
          popOutDocs: LZ,
          hideDocs: eZ,
          tutorialEnabled: MZ
        } = ZZ;
        const [XZ, dZ] = (0, aZ.useState)(sZ.e[0].id), EZ = (0, aZ.useRef)(null), tZ = (0, aZ.useRef)(null), [iZ, HZ] = (0, aZ.useState)(""), [PZ, UZ] = (0, aZ.useState)(0), [kZ, VZ] = (0, aZ.useState)(null), [DZ, YZ] = (0, aZ.useState)(!1), [OZ, FZ] = (0, aZ.useState)(160), TZ = (0, aZ.useRef)(!1), RZ = (0, aZ.useRef)(null), mZ = (0, cZ.g)("docsOverview"), [lZ, xZ] = (0, aZ.useState)(0), wZ = Object.values(AZ).some((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.tabStep) === mZ));
        (0, aZ.useEffect)((() => {
          wZ && iZ.length > 0 && (HZ(""), xZ((ZZ => ZZ + 1)))
        }), [wZ, iZ]);
        const jZ = iZ.length > 0,
          BZ = (0, aZ.useMemo)((() => function(ZZ) {
            if (!ZZ) return [];
            const fZ = ZZ.toLowerCase(),
              QZ = [];
            for (const aZ of sZ.e) {
              const ZZ = aZ.content.toLowerCase();
              let sZ = 0,
                GZ = -1,
                pZ = 0,
                yZ = ZZ.indexOf(fZ, pZ);
              for (; - 1 !== yZ;) - 1 === GZ && (GZ = yZ), sZ++, pZ = yZ + fZ.length, yZ = ZZ.indexOf(fZ, pZ);
              if (0 === sZ) continue;
              const rZ = Math.max(0, GZ - 40),
                NZ = Math.min(aZ.content.length, GZ + fZ.length + 40),
                gZ = (rZ > 0 ? "..." : "") + aZ.content.slice(rZ, NZ).replace(/\n/g, " ") + (NZ < aZ.content.length ? "..." : "");
              QZ.push({
                doc: aZ,
                matchCount: sZ,
                snippet: gZ
              })
            }
            return QZ.sort(((ZZ, fZ) => fZ.matchCount - ZZ.matchCount)), QZ
          }(iZ)), [iZ]),
          Zf = jZ ? null !== (fZ = null !== (QZ = null === (pZ = BZ.find((ZZ => ZZ.doc.id === XZ))) || void 0 === pZ ? void 0 : pZ.doc) && void 0 !== QZ ? QZ : null === (KZ = BZ[0]) || void 0 === KZ ? void 0 : KZ.doc) && void 0 !== fZ ? fZ : null : null !== (vZ = sZ.e.find((ZZ => ZZ.id === XZ))) && void 0 !== vZ ? vZ : sZ.e[0],
          {
            t: ff
          } = (0, gZ.J)(),
          Qf = ff("codeEditor:copySnippet"),
          af = (0, aZ.useMemo)((() => Zf ? function(ZZ, fZ, QZ, aZ) {
            let sZ = fZ;
            sZ = sZ.replace(/\r\n/g, "\n");
            const GZ = [];
            sZ = sZ.replace(/```(\w*)\n([\s\S]*?)```/g, ((ZZ, fZ, aZ) => {
              const sZ = GZ.length;
              let pZ = qZ(aZ);
              try {
                pZ = IZ.d.highlight(aZ.trimEnd(), {
                  language: fZ
                }).value
              } catch (yZ) {
                console.warn("Could not highlight documentation code block", yZ)
              }
              return GZ.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${fZ}"><code>${pZ}</code></pre>${hZ(QZ,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${sZ}\0`
            })), sZ = sZ.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((fZ, aZ, sZ) => {
              const pZ = GZ.length,
                yZ = 2 === aZ.length ? sZ.replace(/^ (.*) $/, "$1") : sZ;
              let rZ = qZ(yZ);
              try {
                "apiReference" !== ZZ && "callbacks" !== ZZ || (rZ = IZ.d.highlight(yZ.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (NZ) {
                console.warn("Could not highlight documentation snippet", NZ)
              }
              return GZ.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${rZ}</code>${hZ(QZ,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${pZ}\0`
            })), sZ = qZ(sZ), sZ = sZ.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), sZ = sZ.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), sZ = sZ.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), sZ = sZ.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), sZ = sZ.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), sZ = sZ.replace(new RegExp(CZ.c.source, "gm"), ((ZZ, fZ, QZ) => `<img class="DocsImage" src="${QZ}" alt="${fZ.replace(/"/g,"&quot;")}" loading="lazy">`)), sZ = sZ.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ZZ, fZ, QZ) => QZ.startsWith("#") ? `<a class="DocsAnchor" data-id="${QZ}">${fZ}</a>` : `<a href="${QZ}" target="_blank" rel="noopener noreferrer">${fZ}</a>`)), sZ = sZ.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ZZ, fZ, QZ, aZ) => `<table class="DocsTable"><thead><tr>${fZ.split("|").slice(1,-1).map((ZZ=>`<th>${ZZ.trim()}</th>`)).join("")}</tr></thead><tbody>${aZ.trim().split("\n").map((ZZ=>`<tr>${ZZ.split("|").slice(1,-1).map((ZZ=>`<td>${ZZ.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), sZ = sZ.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, zZ), sZ = sZ.replace(/\n{2,}/g, "\n<br/>\n");
            for (let pZ = 0; pZ < GZ.length; pZ++) sZ = sZ.replace(`\0PLACEHOLDER_${pZ}\0`, GZ[pZ]);
            if (aZ) {
              const ZZ = qZ(aZ).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                fZ = new RegExp(ZZ, "gi");
              sZ = sZ.replace(/([^<>]+)(?=<|$)/g, (ZZ => ZZ.replace(fZ, (ZZ => `<mark class="DocsHighlight">${ZZ}</mark>`))))
            }
            return sZ
          }(Zf.id, Zf.content, Qf, jZ ? iZ : void 0) : ""), [Zf, Qf, jZ, iZ]);
        (0, aZ.useEffect)((() => {
          const ZZ = tZ.current;
          if (!ZZ) return;
          const fZ = ZZ => {
            var fZ, QZ, aZ, sZ, GZ;
            const pZ = null === (fZ = (QZ = ZZ.target).closest) || void 0 === fZ ? void 0 : fZ.call(QZ, ".DocsCopyButton");
            if (!pZ) return;
            ZZ.preventDefault(), ZZ.stopPropagation();
            const yZ = null !== (aZ = null === (sZ = pZ.parentElement) || void 0 === sZ || null === (GZ = sZ.querySelector("code")) || void 0 === GZ ? void 0 : GZ.textContent) && void 0 !== aZ ? aZ : "";
            (0, NZ.h)(yZ.trimEnd()).then((() => {
              pZ.classList.add("Copied"), setTimeout((() => {
                pZ.classList.remove("Copied")
              }), 1500)
            })).catch((ZZ => {
              console.warn("Could not copy documentation code", ZZ)
            }))
          };
          return ZZ.addEventListener("click", fZ, !0), () => {
            ZZ.removeEventListener("click", fZ, !0)
          }
        }), []);
        const [sf, Gf] = (0, aZ.useState)(0);
        (0, aZ.useEffect)((() => {
          if (!jZ || !tZ.current) return void Gf(0);
          const ZZ = tZ.current.querySelectorAll(".DocsHighlight").length;
          Gf(ZZ)
        }), [jZ, af]), (0, aZ.useEffect)((() => {
          if (null === kZ || !tZ.current) return;
          VZ(null);
          const ZZ = tZ.current.querySelectorAll(".DocsHighlight");
          if (0 === ZZ.length) return;
          const fZ = Math.min(kZ, ZZ.length - 1);
          UZ(fZ), ZZ.forEach((ZZ => {
            ZZ.classList.remove("DocsHighlightActive")
          })), ZZ[fZ].classList.add("DocsHighlightActive"), ZZ[fZ].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [kZ, af]);
        const pf = (0, aZ.useCallback)((ZZ => {
            if (!tZ.current) return;
            const fZ = tZ.current.querySelectorAll(".DocsHighlight");
            if (0 === fZ.length) return;
            const QZ = (PZ + ZZ + fZ.length) % fZ.length;
            UZ(QZ), VZ(QZ)
          }), [PZ]),
          yf = (0, aZ.useCallback)((ZZ => {
            var fZ;
            const QZ = null === (fZ = AZ[ZZ]) || void 0 === fZ ? void 0 : fZ.tabStep;
            QZ && QZ === mZ && (0, bZ.g)(QZ), ZZ !== XZ ? (YZ(!0), dZ(ZZ), UZ(0), tZ.current && (tZ.current.scrollTop = 0), jZ && VZ(0)) : YZ(!DZ)
          }), [jZ, XZ, DZ, mZ]),
          rf = (0, aZ.useCallback)((ZZ => {
            var fZ;
            const QZ = Array.from((null === (fZ = tZ.current) || void 0 === fZ ? void 0 : fZ.querySelectorAll(".DocsH2, .DocsH3")) || []).find((fZ => {
              var QZ;
              return null === (QZ = fZ.textContent) || void 0 === QZ ? void 0 : QZ.includes(ZZ)
            }));
            QZ && QZ.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [tZ]),
          Nf = (0, aZ.useCallback)((ZZ => {
            var fZ, QZ;
            const aZ = null !== (fZ = null === (QZ = EZ.current) || void 0 === QZ ? void 0 : QZ.clientWidth) && void 0 !== fZ ? fZ : window.innerWidth,
              sZ = Math.max(120, aZ - 200);
            return Math.min(Math.max(ZZ, 120), sZ)
          }), []),
          gf = (0, aZ.useCallback)((() => {
            var ZZ;
            TZ.current && (TZ.current = !1, null === (ZZ = EZ.current) || void 0 === ZZ || ZZ.classList.remove("DocsSidebarResizing"))
          }), []),
          If = (0, aZ.useCallback)((ZZ => {
            var fZ;
            ZZ.preventDefault(), TZ.current = !0, null === (fZ = EZ.current) || void 0 === fZ || fZ.classList.add("DocsSidebarResizing")
          }), []);
        (0, aZ.useEffect)((() => {
          const ZZ = EZ.current,
            fZ = ZZ => {
              if (!TZ.current || !EZ.current) return;
              const fZ = EZ.current.getBoundingClientRect().left;
              FZ(Nf(ZZ.clientX - fZ))
            };
          return window.addEventListener("mousemove", fZ), window.addEventListener("mouseup", gf), () => {
            window.removeEventListener("mousemove", fZ), window.removeEventListener("mouseup", gf), null === ZZ || void 0 === ZZ || ZZ.classList.remove("DocsSidebarResizing")
          }
        }), [Nf, gf]);
        const Cf = (0, aZ.useCallback)((ZZ => {
          if (ZZ) {
            const [fZ, QZ] = ZZ.slice(1).split("-");
            QZ && (RZ.current = {
              docId: fZ,
              subsection: QZ
            }), fZ && yf(fZ)
          }
        }), [yf]);
        (0, aZ.useEffect)((() => {
          const ZZ = RZ.current;
          ZZ && XZ === ZZ.docId && (setTimeout((() => {
            rf(ZZ.subsection)
          }), 0), RZ.current = null)
        })), (0, aZ.useEffect)((() => {
          if (!tZ.current) return;
          tZ.current.querySelectorAll("a.DocsAnchor").forEach((ZZ => {
            ZZ.addEventListener("click", (fZ => {
              fZ.preventDefault(), Cf(ZZ.dataset.id)
            }))
          }))
        }), [XZ, Cf]);
        const Kf = Object.values(AZ).find((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.pageStep) === mZ));
        return (0, uZ.jsx)(cZ.f, {
          tutorial: "docsOverview",
          step: null !== (WZ = null === Kf || void 0 === Kf ? void 0 : Kf.pageStep) && void 0 !== WZ ? WZ : "docsPanel",
          text: ff(null !== (SZ = null === Kf || void 0 === Kf ? void 0 : Kf.pageText) && void 0 !== SZ ? SZ : "codeEditor:tutorialDocsPanel"),
          enabled: MZ,
          placement: "left",
          onPrevious: Kf ? void 0 : eZ,
          children: (0, uZ.jsxs)("div", {
            className: "DocsPanel",
            ref: EZ,
            children: [(0, uZ.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, uZ.jsx)("span", {
                className: "DocsPanelTitle",
                children: ff("general:docs")
              })
            }), (0, uZ.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, uZ.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: OZ,
                  minWidth: OZ,
                  maxWidth: OZ
                },
                children: [(0, uZ.jsx)(GZ.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ZZ => {
                    HZ(ZZ), UZ(0), VZ(0)
                  }
                }, lZ), (0, uZ.jsx)("div", {
                  className: "DocsNavList",
                  children: jZ ? BZ.map((ZZ => (0, uZ.jsxs)("div", {
                    className: yZ()("DocsNavItem", "SearchResult", {
                      Active: ZZ.doc.id === (null === Zf || void 0 === Zf ? void 0 : Zf.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      yf(ZZ.doc.id)
                    },
                    children: [(0, uZ.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ZZ.doc.title, (0, uZ.jsx)("span", {
                        className: "SearchResultCount",
                        children: ZZ.matchCount
                      })]
                    }), (0, uZ.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: oZ(ZZ.snippet, iZ)
                    })]
                  }, ZZ.doc.id))) : sZ.e.map((ZZ => {
                    const fZ = (0, uZ.jsxs)("div", {
                        className: yZ()("DocsNavItem", {
                          Active: ZZ.id === (null === Zf || void 0 === Zf ? void 0 : Zf.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          yf(ZZ.id)
                        },
                        children: [(0, uZ.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ZZ.title
                        }), ZZ.subsections && ZZ.id === (null === Zf || void 0 === Zf ? void 0 : Zf.id) && DZ && (0, uZ.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, uZ.jsx)(nZ.d, {
                            name: "angle-down"
                          })
                        }), ZZ.subsections && (ZZ.id !== (null === Zf || void 0 === Zf ? void 0 : Zf.id) || !DZ) && (0, uZ.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, uZ.jsx)(nZ.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      QZ = AZ[ZZ.id];
                    return (0, uZ.jsxs)(aZ.Fragment, {
                      children: [QZ && (0, uZ.jsx)(cZ.f, {
                        tutorial: "docsOverview",
                        step: QZ.tabStep,
                        text: ff(QZ.tabText),
                        enabled: MZ,
                        placement: "left",
                        waitForClick: !0,
                        children: fZ
                      }), !QZ && fZ, DZ && ZZ.subsections && ZZ.id === (null === Zf || void 0 === Zf ? void 0 : Zf.id) && ZZ.subsections.map((ZZ => (0, uZ.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          rf(ZZ)
                        },
                        children: ZZ
                      }, ZZ)))]
                    }, ZZ.id)
                  }))
                }), (0, uZ.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, uZ.jsx)(JZ.h, {
                    tooltipInner: ff("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, uZ.jsx)(rZ.d, {
                      className: "DocsSidebarButton",
                      onClick: LZ,
                      children: ff("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, uZ.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: If
              }), (0, uZ.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [jZ && sf > 0 && (0, uZ.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, uZ.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [PZ + 1, " / ", sf]
                  }), (0, uZ.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pf(-1)
                    },
                    children: "\u25b2"
                  }), (0, uZ.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pf(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, uZ.jsx)("div", {
                  className: "DocsContent",
                  ref: tZ,
                  dangerouslySetInnerHTML: {
                    __html: af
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
for (const ZZ in modules) Object.freeze(modules[ZZ]);