export const id = 371;
export const ids = [371];
export const modules = {
  55662: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => ND
    });
    var cD = aD(70),
      mD = aD(8492),
      kD = aD(2361),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(2012),
      sD = aD(5024),
      ID = aD(1522),
      uD = aD(8471),
      yD = aD(8530),
      SD = aD(8478),
      CD = aD(8487),
      FD = aD(1435);

    function jD(DD) {
      return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function VD(DD) {
      const ED = [];
      for (const kD of DD.split("\n")) {
        const DD = kD.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        DD && ED.push({
          indent: DD[1].replace(/\t/g, "  ").length,
          marker: DD[2],
          content: DD[3]
        })
      }
      let aD = "";
      const cD = [],
        mD = "-" !== ED[0].marker ? "ol" : "ul";
      for (const {
          indent: kD,
          content: TD
        }
        of ED) {
        for (; cD.length > 0 && kD < cD[cD.length - 1];) aD += `</${mD}></li>`, cD.pop();
        (0 === cD.length || kD > cD[cD.length - 1]) && (cD.length > 0 && (aD = aD.replace(/<\/li>$/, "")), aD += `<${mD} class="DocsList">`, cD.push(kD)), aD += `<li class="DocsListItem">${TD}</li>`
      }
      for (; cD.length > 0;) aD += `</${mD}>`, cD.pop(), cD.length > 0 && (aD += "</li>");
      return aD
    }
    uD.e.registerLanguage("javascript", SD.d), uD.e.registerLanguage("typescript", CD.b);

    function eD(DD, ED) {
      const aD = jD(DD).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${ED}" title="${aD}" aria-label="${aD}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function bD(DD, ED) {
      const aD = [],
        cD = DD.toLowerCase(),
        mD = ED.toLowerCase();
      let kD = 0;
      for (; kD < DD.length;) {
        const TD = cD.indexOf(mD, kD);
        if (-1 === TD) {
          aD.push(DD.slice(kD));
          break
        }
        TD > kD && aD.push(DD.slice(kD, TD)), aD.push((0, FD.jsx)("mark", {
          className: "DocsHighlight",
          children: DD.slice(TD, TD + ED.length)
        }, TD)), kD = TD + ED.length
      }
      return aD
    }
    var WD = aD(1911),
      wD = aD(1883),
      MD = aD(39822),
      AD = aD(39829);
    const PD = {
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
      ND = (0, cD.memo)((function(DD) {
        var ED, aD, TD, SD, CD, ND, GD;
        let {
          popOutDocs: tD,
          hideDocs: KD,
          tutorialEnabled: HD
        } = DD;
        const [QD, rD] = (0, cD.useState)(mD.c[0].id), qD = (0, cD.useRef)(null), BD = (0, cD.useRef)(null), [JD, RD] = (0, cD.useState)(""), [XD, oD] = (0, cD.useState)(0), [LD, xD] = (0, cD.useState)(null), [iD, zD] = (0, cD.useState)(!1), [fD, lD] = (0, cD.useState)(160), hD = (0, cD.useRef)(!1), YD = (0, cD.useRef)(null), UD = (0, MD.m)("docsOverview"), [pD, gD] = (0, cD.useState)(0), ZD = Object.values(PD).some((DD => (null === DD || void 0 === DD ? void 0 : DD.tabStep) === UD));
        (0, cD.useEffect)((() => {
          ZD && JD.length > 0 && (RD(""), gD((DD => DD + 1)))
        }), [ZD, JD]);
        const OD = JD.length > 0,
          dD = (0, cD.useMemo)((() => function(DD) {
            if (!DD) return [];
            const ED = DD.toLowerCase(),
              aD = [];
            for (const cD of mD.c) {
              const DD = cD.content.toLowerCase();
              let mD = 0,
                kD = -1,
                TD = 0,
                vD = DD.indexOf(ED, TD);
              for (; - 1 !== vD;) - 1 === kD && (kD = vD), mD++, TD = vD + ED.length, vD = DD.indexOf(ED, TD);
              if (0 === mD) continue;
              const nD = Math.max(0, kD - 40),
                sD = Math.min(cD.content.length, kD + ED.length + 40),
                ID = (nD > 0 ? "..." : "") + cD.content.slice(nD, sD).replace(/\n/g, " ") + (sD < cD.content.length ? "..." : "");
              aD.push({
                doc: cD,
                matchCount: mD,
                snippet: ID
              })
            }
            return aD.sort(((DD, ED) => ED.matchCount - DD.matchCount)), aD
          }(JD)), [JD]),
          DE = OD ? null !== (ED = null !== (aD = null === (TD = dD.find((DD => DD.doc.id === QD))) || void 0 === TD ? void 0 : TD.doc) && void 0 !== aD ? aD : null === (SD = dD[0]) || void 0 === SD ? void 0 : SD.doc) && void 0 !== ED ? ED : null : null !== (CD = mD.c.find((DD => DD.id === QD))) && void 0 !== CD ? CD : mD.c[0],
          {
            t: EE
          } = (0, ID.H)(),
          aE = EE("codeEditor:copySnippet"),
          cE = (0, cD.useMemo)((() => DE ? function(DD, ED, aD, cD) {
            let mD = ED;
            mD = mD.replace(/\r\n/g, "\n");
            const kD = [];
            mD = mD.replace(/```(\w*)\n([\s\S]*?)```/g, ((DD, ED, cD) => {
              const mD = kD.length;
              let TD = jD(cD);
              try {
                TD = uD.e.highlight(cD.trimEnd(), {
                  language: ED
                }).value
              } catch (vD) {
                console.warn("Could not highlight documentation code block", vD)
              }
              return kD.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${ED}"><code>${TD}</code></pre>${eD(aD,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${mD}\0`
            })), mD = mD.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((ED, cD, mD) => {
              const TD = kD.length,
                vD = 2 === cD.length ? mD.replace(/^ (.*) $/, "$1") : mD;
              let nD = jD(vD);
              try {
                "apiReference" !== DD && "callbacks" !== DD || (nD = uD.e.highlight(vD.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (sD) {
                console.warn("Could not highlight documentation snippet", sD)
              }
              return kD.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${nD}</code>${eD(aD,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${TD}\0`
            })), mD = jD(mD), mD = mD.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), mD = mD.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), mD = mD.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), mD = mD.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), mD = mD.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), mD = mD.replace(new RegExp(yD.c.source, "gm"), ((DD, ED, aD) => `<img class="DocsImage" src="${aD}" alt="${ED.replace(/"/g,"&quot;")}" loading="lazy">`)), mD = mD.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((DD, ED, aD) => aD.startsWith("#") ? `<a class="DocsAnchor" data-id="${aD}">${ED}</a>` : `<a href="${aD}" target="_blank" rel="noopener noreferrer">${ED}</a>`)), mD = mD.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((DD, ED, aD, cD) => `<table class="DocsTable"><thead><tr>${ED.split("|").slice(1,-1).map((DD=>`<th>${DD.trim()}</th>`)).join("")}</tr></thead><tbody>${cD.trim().split("\n").map((DD=>`<tr>${DD.split("|").slice(1,-1).map((DD=>`<td>${DD.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), mD = mD.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, VD), mD = mD.replace(/\n{2,}/g, "\n<br/>\n");
            for (let TD = 0; TD < kD.length; TD++) mD = mD.replace(`\0PLACEHOLDER_${TD}\0`, kD[TD]);
            if (cD) {
              const DD = jD(cD).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                ED = new RegExp(DD, "gi");
              mD = mD.replace(/([^<>]+)(?=<|$)/g, (DD => DD.replace(ED, (DD => `<mark class="DocsHighlight">${DD}</mark>`))))
            }
            return mD
          }(DE.id, DE.content, aE, OD ? JD : void 0) : ""), [DE, aE, OD, JD]);
        (0, cD.useEffect)((() => {
          const DD = BD.current;
          if (!DD) return;
          const ED = DD => {
            var ED, aD, cD, mD, kD;
            const TD = null === (ED = (aD = DD.target).closest) || void 0 === ED ? void 0 : ED.call(aD, ".DocsCopyButton");
            if (!TD) return;
            DD.preventDefault(), DD.stopPropagation();
            const vD = null !== (cD = null === (mD = TD.parentElement) || void 0 === mD || null === (kD = mD.querySelector("code")) || void 0 === kD ? void 0 : kD.textContent) && void 0 !== cD ? cD : "";
            (0, sD.j)(vD.trimEnd()).then((() => {
              TD.classList.add("Copied"), setTimeout((() => {
                TD.classList.remove("Copied")
              }), 1500)
            })).catch((DD => {
              console.warn("Could not copy documentation code", DD)
            }))
          };
          return DD.addEventListener("click", ED, !0), () => {
            DD.removeEventListener("click", ED, !0)
          }
        }), []);
        const [mE, kE] = (0, cD.useState)(0);
        (0, cD.useEffect)((() => {
          if (!OD || !BD.current) return void kE(0);
          const DD = BD.current.querySelectorAll(".DocsHighlight").length;
          kE(DD)
        }), [OD, cE]), (0, cD.useEffect)((() => {
          if (null === LD || !BD.current) return;
          xD(null);
          const DD = BD.current.querySelectorAll(".DocsHighlight");
          if (0 === DD.length) return;
          const ED = Math.min(LD, DD.length - 1);
          oD(ED), DD.forEach((DD => {
            DD.classList.remove("DocsHighlightActive")
          })), DD[ED].classList.add("DocsHighlightActive"), DD[ED].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [LD, cE]);
        const TE = (0, cD.useCallback)((DD => {
            if (!BD.current) return;
            const ED = BD.current.querySelectorAll(".DocsHighlight");
            if (0 === ED.length) return;
            const aD = (XD + DD + ED.length) % ED.length;
            oD(aD), xD(aD)
          }), [XD]),
          vE = (0, cD.useCallback)((DD => {
            var ED;
            const aD = null === (ED = PD[DD]) || void 0 === ED ? void 0 : ED.tabStep;
            aD && aD === UD && (0, AD.f)(aD), DD !== QD ? (zD(!0), rD(DD), oD(0), BD.current && (BD.current.scrollTop = 0), OD && xD(0)) : zD(!iD)
          }), [OD, QD, iD, UD]),
          nE = (0, cD.useCallback)((DD => {
            var ED;
            const aD = Array.from((null === (ED = BD.current) || void 0 === ED ? void 0 : ED.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ED => {
              var aD;
              return null === (aD = ED.textContent) || void 0 === aD ? void 0 : aD.includes(DD)
            }));
            aD && aD.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [BD]),
          sE = (0, cD.useCallback)((DD => {
            var ED, aD;
            const cD = null !== (ED = null === (aD = qD.current) || void 0 === aD ? void 0 : aD.clientWidth) && void 0 !== ED ? ED : window.innerWidth,
              mD = Math.max(120, cD - 200);
            return Math.min(Math.max(DD, 120), mD)
          }), []),
          IE = (0, cD.useCallback)((() => {
            var DD;
            hD.current && (hD.current = !1, null === (DD = qD.current) || void 0 === DD || DD.classList.remove("DocsSidebarResizing"))
          }), []),
          uE = (0, cD.useCallback)((DD => {
            var ED;
            DD.preventDefault(), hD.current = !0, null === (ED = qD.current) || void 0 === ED || ED.classList.add("DocsSidebarResizing")
          }), []);
        (0, cD.useEffect)((() => {
          const DD = qD.current,
            ED = DD => {
              if (!hD.current || !qD.current) return;
              const ED = qD.current.getBoundingClientRect().left;
              lD(sE(DD.clientX - ED))
            };
          return window.addEventListener("mousemove", ED), window.addEventListener("mouseup", IE), () => {
            window.removeEventListener("mousemove", ED), window.removeEventListener("mouseup", IE), null === DD || void 0 === DD || DD.classList.remove("DocsSidebarResizing")
          }
        }), [sE, IE]);
        const yE = (0, cD.useCallback)((DD => {
          if (DD) {
            const [ED, aD] = DD.slice(1).split("-");
            aD && (YD.current = {
              docId: ED,
              subsection: aD
            }), ED && vE(ED)
          }
        }), [vE]);
        (0, cD.useEffect)((() => {
          const DD = YD.current;
          DD && QD === DD.docId && (setTimeout((() => {
            nE(DD.subsection)
          }), 0), YD.current = null)
        })), (0, cD.useEffect)((() => {
          if (!BD.current) return;
          BD.current.querySelectorAll("a.DocsAnchor").forEach((DD => {
            DD.addEventListener("click", (ED => {
              ED.preventDefault(), yE(DD.dataset.id)
            }))
          }))
        }), [QD, yE]);
        const SE = Object.values(PD).find((DD => (null === DD || void 0 === DD ? void 0 : DD.pageStep) === UD));
        return (0, FD.jsx)(MD.k, {
          tutorial: "docsOverview",
          step: null !== (ND = null === SE || void 0 === SE ? void 0 : SE.pageStep) && void 0 !== ND ? ND : "docsPanel",
          text: EE(null !== (GD = null === SE || void 0 === SE ? void 0 : SE.pageText) && void 0 !== GD ? GD : "codeEditor:tutorialDocsPanel"),
          enabled: HD,
          placement: "left",
          onPrevious: SE ? void 0 : KD,
          children: (0, FD.jsxs)("div", {
            className: "DocsPanel",
            ref: qD,
            children: [(0, FD.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, FD.jsx)("span", {
                className: "DocsPanelTitle",
                children: EE("general:docs")
              })
            }), (0, FD.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, FD.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: fD,
                  minWidth: fD,
                  maxWidth: fD
                },
                children: [(0, FD.jsx)(kD.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: DD => {
                    RD(DD), oD(0), xD(0)
                  }
                }, pD), (0, FD.jsx)("div", {
                  className: "DocsNavList",
                  children: OD ? dD.map((DD => (0, FD.jsxs)("div", {
                    className: vD()("DocsNavItem", "SearchResult", {
                      Active: DD.doc.id === (null === DE || void 0 === DE ? void 0 : DE.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      vE(DD.doc.id)
                    },
                    children: [(0, FD.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [DD.doc.title, (0, FD.jsx)("span", {
                        className: "SearchResultCount",
                        children: DD.matchCount
                      })]
                    }), (0, FD.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: bD(DD.snippet, JD)
                    })]
                  }, DD.doc.id))) : mD.c.map((DD => {
                    const ED = (0, FD.jsxs)("div", {
                        className: vD()("DocsNavItem", {
                          Active: DD.id === (null === DE || void 0 === DE ? void 0 : DE.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          vE(DD.id)
                        },
                        children: [(0, FD.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: DD.title
                        }), DD.subsections && DD.id === (null === DE || void 0 === DE ? void 0 : DE.id) && iD && (0, FD.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, FD.jsx)(WD.e, {
                            name: "angle-down"
                          })
                        }), DD.subsections && (DD.id !== (null === DE || void 0 === DE ? void 0 : DE.id) || !iD) && (0, FD.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, FD.jsx)(WD.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      aD = PD[DD.id];
                    return (0, FD.jsxs)(cD.Fragment, {
                      children: [aD && (0, FD.jsx)(MD.k, {
                        tutorial: "docsOverview",
                        step: aD.tabStep,
                        text: EE(aD.tabText),
                        enabled: HD,
                        placement: "left",
                        waitForClick: !0,
                        children: ED
                      }), !aD && ED, iD && DD.subsections && DD.id === (null === DE || void 0 === DE ? void 0 : DE.id) && DD.subsections.map((DD => (0, FD.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          nE(DD)
                        },
                        children: DD
                      }, DD)))]
                    }, DD.id)
                  }))
                }), (0, FD.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, FD.jsx)(wD.d, {
                    tooltipInner: EE("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, FD.jsx)(nD.h, {
                      className: "DocsSidebarButton",
                      onClick: tD,
                      children: EE("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, FD.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: uE
              }), (0, FD.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [OD && mE > 0 && (0, FD.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, FD.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [XD + 1, " / ", mE]
                  }), (0, FD.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      TE(-1)
                    },
                    children: "\u25b2"
                  }), (0, FD.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      TE(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, FD.jsx)("div", {
                  className: "DocsContent",
                  ref: BD,
                  dangerouslySetInnerHTML: {
                    __html: cE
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
for (const DD in modules) Object.freeze(modules[DD]);