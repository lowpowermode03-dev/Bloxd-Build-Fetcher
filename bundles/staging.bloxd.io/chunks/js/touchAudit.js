export const id = 79;
export const ids = [79];
export const modules = {
  7519: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startTouchAudit: () => mI
    });
    var AI = eI(26),
      XI = eI(1565),
      aI = eI(7528);

    function KI(II, LI) {
      return {
        x: Math.round(.3 * II),
        y: Math.round(.2 * LI),
        w: Math.round(.4 * II),
        h: Math.round(.55 * LI)
      }
    }

    function SI(II, LI) {
      const eI = Math.max(II.x - (LI.x + LI.w), LI.x - (II.x + II.w), 0),
        AI = Math.max(II.y - (LI.y + LI.h), LI.y - (II.y + II.h), 0);
      return Math.hypot(eI, AI)
    }

    function fI(II, LI) {
      const eI = Math.min(II.x + II.w, LI.x + LI.w) - Math.max(II.x, LI.x),
        AI = Math.min(II.y + II.h, LI.y + LI.h) - Math.max(II.y, LI.y);
      return eI > 0 && AI > 0 ? eI * AI : 0
    }

    function GI(II, LI) {
      let eI = "ok";
      for (const AI of LI)
        if (AI.id === II) {
          if ("error" === AI.severity) return "error";
          eI = "warn"
        } return eI
    }
    var uI = eI(2726);
    const yI = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      TI = ".TouchKeyHit.CanvasZone",
      HI = ".JumpKey, .CrouchKey, .TouchActionKey",
      vI = "touchAuditLayer",
      cI = `#${vI}, .HudPreviewInGameUi`;

    function JI(II) {
      var LI, eI;
      const AI = [...II.classList].slice(0, 2).map((II => `.${II}`)).join(""),
        XI = (null !== (LI = null !== (eI = II.getAttribute("aria-label")) && void 0 !== eI ? eI : II.textContent) && void 0 !== LI ? LI : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${II.tagName.toLowerCase()}${AI}${XI?` "${XI}"`:""}`
    }

    function BI(II) {
      const LI = Math.round(II.left),
        eI = Math.round(II.top);
      return {
        x: LI,
        y: eI,
        w: Math.round(II.right) - LI,
        h: Math.round(II.bottom) - eI
      }
    }

    function hI(II, LI, eI) {
      if (!(0, uI.c)(II)) return null;
      const AI = II.getBoundingClientRect(),
        XI = AI.right <= 0 || AI.bottom <= 0 || AI.left >= LI || AI.top >= eI;
      return AI.width < 1 || AI.height < 1 || XI ? null : function(II, LI) {
        const eI = {
          left: LI.left,
          top: LI.top,
          right: LI.right,
          bottom: LI.bottom
        };
        for (let AI = II.parentElement; AI && AI !== document.body; AI = AI.parentElement) {
          const II = getComputedStyle(AI);
          if ("visible" === II.overflowX && "visible" === II.overflowY) continue;
          const XI = AI.getBoundingClientRect();
          if ("auto" !== II.overflowX && "scroll" !== II.overflowX && "auto" !== II.overflowY && "scroll" !== II.overflowY) {
            if (eI.left = Math.max(eI.left, XI.left), eI.top = Math.max(eI.top, XI.top), eI.right = Math.min(eI.right, XI.right), eI.bottom = Math.min(eI.bottom, XI.bottom), eI.right - eI.left < 1 || eI.bottom - eI.top < 1) return null
          } else if (LI.left < XI.left - 1 || LI.top < XI.top - 1 || LI.right > XI.right + 1 || LI.bottom > XI.bottom + 1) return null
        }
        return eI
      }(II, AI)
    }

    function pI(II, LI, eI) {
      return document.elementFromPoint(Math.min(LI - 1, Math.max(0, II.x + II.w / 2)), Math.min(eI - 1, Math.max(0, II.y + II.h / 2)))
    }

    function zI(II, LI, eI, AI) {
      for (let XI = II; XI && !XI.contains(LI); XI = XI.parentElement) {
        if ("none" === getComputedStyle(XI).pointerEvents) continue;
        const II = XI.getBoundingClientRect();
        if (II.width * II.height > eI * AI * .5) return !0
      }
      return !1
    }

    function dI(II) {
      const LI = document.createRange(),
        eI = [];
      for (const XI of II.childNodes) {
        var AI;
        if (XI.nodeType === Node.TEXT_NODE && null !== (AI = XI.textContent) && void 0 !== AI && AI.trim()) {
          LI.selectNodeContents(XI);
          for (const II of LI.getClientRects()) II.width >= 1 && II.height >= 1 && eI.push(BI(II))
        }
      }
      return eI
    }
    var CI = eI(1615);
    const wI = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function mI() {
      const II = document.createElement("div");
      II.id = vI, II.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const LI = document.createElement("div"),
        eI = document.createElement("pre");
      eI.id = "touchAuditReport", eI.style.cssText = "position:fixed;left:-10000px;top:0", II.append(LI, eI), document.body.append(II);
      let uI = "";
      (0, CI.j)("touch", (() => eI.textContent));
      const mI = () => {
        const II = !(0, XI.A)(),
          vI = function(II) {
            const LI = window.innerWidth,
              eI = window.innerHeight,
              AI = new Set(document.querySelectorAll(yI)),
              XI = [],
              aI = [];
            for (const yI of document.body.querySelectorAll("*")) {
              if (yI.closest(cI)) continue;
              if ([...yI.childNodes].some((II => {
                  var LI;
                  return II.nodeType === Node.TEXT_NODE && (null === (LI = II.textContent) || void 0 === LI ? void 0 : LI.trim())
                })) && !yI.closest("input, textarea, select") && aI.push(yI), yI.matches(TI)) {
                XI.push(yI);
                continue
              }
              const II = getComputedStyle(yI);
              if ("none" === II.pointerEvents) continue;
              const LI = "pointer" === II.cursor && (null === yI.parentElement || "pointer" !== getComputedStyle(yI.parentElement).cursor);
              (AI.has(yI) || LI) && XI.push(yI)
            }
            const KI = [],
              SI = [],
              fI = new Map,
              GI = new Map;
            for (const yI of XI) {
              const AI = hI(yI, LI, eI);
              if (!AI) continue;
              const aI = BI(AI),
                uI = pI(aI, LI, eI);
              let vI = null;
              const cI = yI.matches(TI) && uI instanceof HTMLCanvasElement;
              if (uI && !yI.contains(uI) && !cI) {
                const AI = XI.find((II => II !== yI && II.contains(uI) && !II.contains(yI)));
                if (II && !AI || zI(uI, yI, LI, eI)) {
                  SI.push(`${JI(yI)} under ${JI(uI)}`);
                  continue
                }
                vI = JI(null !== AI && void 0 !== AI ? AI : uI)
              }
              let dI = GI.get(yI.parentElement);
              void 0 === dI && (dI = GI.size, GI.set(yI.parentElement, dI)), fI.set(yI, KI.length), KI.push({
                id: KI.length,
                label: JI(yI),
                ...aI,
                frequent: yI.matches(HI),
                parent: dI,
                ancestors: [],
                coveredBy: vI
              })
            }
            for (const [yI, TI] of fI)
              for (let II = yI.parentElement; II; II = II.parentElement) {
                const LI = fI.get(II);
                void 0 !== LI && KI[TI].ancestors.push(LI)
              }
            const uI = [];
            for (const yI of aI) {
              if (!hI(yI, LI, eI)) continue;
              const II = dI(yI);
              if (0 === II.length) continue;
              const AI = pI(II[0], LI, eI);
              if (AI && !yI.contains(AI) && !(AI instanceof HTMLCanvasElement) && zI(AI, yI, LI, eI)) continue;
              const XI = [];
              for (let LI = yI; LI; LI = LI.parentElement) {
                const II = fI.get(LI);
                void 0 !== II && XI.push(II)
              }
              const aI = "currentCSSZoom" in yI ? yI.currentCSSZoom : 1,
                KI = Math.round(parseFloat(getComputedStyle(yI).fontSize) * aI * 10) / 10;
              uI.push({
                label: JI(yI),
                size: KI,
                lines: II,
                within: XI
              })
            }
            return {
              vw: LI,
              vh: eI,
              targets: KI,
              texts: uI,
              underOverlay: SI
            }
          }(II),
          {
            vw: mI,
            vh: UI,
            targets: sI
          } = vI,
          WI = "inGame" === AI.e.get("gameState") && !II && mI > UI,
          FI = function(II, LI) {
            let {
              vw: eI,
              vh: AI,
              targets: XI,
              texts: GI
            } = II;
            const uI = [],
              yI = (II, LI, eI, AI) => {
                uI.push({
                  rule: II,
                  severity: LI,
                  label: eI.label,
                  id: eI.id,
                  detail: AI
                })
              },
              TI = KI(eI, AI);
            for (const KI of XI) {
              const II = Math.min(KI.w, KI.h);
              if ((KI.x < -1 || KI.y < -1 || KI.x + KI.w > eI + 1 || KI.y + KI.h > AI + 1) && yI("off-screen", "error", KI, `${KI.w}\xd7${KI.h} at ${KI.x},${KI.y} runs off the ${eI}\xd7${AI} screen`), null !== KI.coveredBy && yI("covered", "error", KI, `a tap on its centre lands on ${KI.coveredBy}`), II < aI.b.minTarget ? yI("too-small", KI.ancestors.length > 0 ? "warn" : "error", KI, `${KI.w}\xd7${KI.h}, under ${aI.b.minTarget} px`) : KI.frequent && II < aI.b.minFrequent && yI("small-frequent", "warn", KI, `pressed constantly but ${KI.w}\xd7${KI.h}, under ${aI.b.minFrequent} px`), LI && KI.frequent) {
                const II = KI.x + KI.w / 2,
                  LI = KI.y + KI.h / 2,
                  XI = Math.min(Math.hypot(II, AI - LI), Math.hypot(eI - II, AI - LI));
                XI > aI.b.reachPx && yI("out-of-reach", "warn", KI, `centre ${Math.round(XI)} px from the nearer thumb, beyond ${aI.b.reachPx} px`)
              }
              LI && fI(KI, TI) > 0 && yI("in-play-area", "warn", KI, "in the middle of the screen, where players look and tap to play")
            }
            for (let KI = 0; KI < XI.length; KI++)
              for (let II = KI + 1; II < XI.length; II++) {
                const LI = XI[KI],
                  eI = XI[II];
                if (LI.ancestors.includes(eI.id) || eI.ancestors.includes(LI.id)) continue;
                const AI = Math.round(SI(LI, eI)),
                  GI = LI.parent === eI.parent && (0 === AI || LI.w === eI.w && LI.h === eI.h);
                fI(LI, eI) > 1 ? (yI("overlap", "error", LI, `overlaps ${eI.label}: a tap there is ambiguous`), yI("overlap", "error", eI, `overlaps ${LI.label}: a tap there is ambiguous`)) : !GI && AI < aI.b.minGap && (yI("crowded", "warn", LI, `${AI} px from ${eI.label}, under ${aI.b.minGap} px`), yI("crowded", "warn", eI, `${AI} px from ${LI.label}, under ${aI.b.minGap} px`))
              }
            for (const KI of GI) {
              KI.size < aI.b.minText && uI.push({
                rule: "small-text",
                severity: "warn",
                label: KI.label,
                id: null,
                detail: `${KI.size} px text, under ${aI.b.minText} px`
              });
              for (const II of XI) {
                const LI = KI.lines.some((LI => fI(LI, II) > 1));
                !KI.within.includes(II.id) && LI && yI("text-over-target", "warn", II, `${KI.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return uI
          }(vI, WI);
        let lI = `<svg width="${mI}" height="${UI}" style="position:absolute;inset:0">`;
        if (WI) {
          for (const LI of [0, mI]) lI += `<circle cx="${LI}" cy="${UI}" r="${aI.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const II = KI(mI, UI);
          lI += `<rect x="${II.x}" y="${II.y}" width="${II.w}" height="${II.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        LI.innerHTML = `${lI}</svg>`;
        for (const eI of sI) {
          const II = wI[GI(eI.id, FI)],
            AI = document.createElement("div");
          AI.style.cssText = `position:absolute;left:${eI.x}px;top:${eI.y}px;width:${eI.w}px;height:${eI.h}px;box-sizing:border-box;border:2px solid ${II}`;
          const XI = document.createElement("span");
          XI.textContent = `${eI.w}\xd7${eI.h}`, XI.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${II};color:#000`, AI.append(XI), LI.append(AI)
        }
        const nI = FI.filter((II => "error" === II.severity)),
          DI = FI.filter((II => "warn" === II.severity)),
          OI = sI.map((II => Math.min(II.w, II.h))),
          MI = `touch audit ${mI}\xd7${UI}${WI?", game HUD":""}: ${sI.length} targets${OI.length>0?`, smallest ${Math.min(...OI)} px`:""}, ${nI.length} errors, ${DI.length} warnings`;
        eI.textContent = [MI, ...[...nI, ...DI].map((II => `${II.severity} ${II.rule}: ${II.label}: ${II.detail}`)), ...vI.underOverlay.map((II => `left out: ${II}`)), "targets:", ...sI.map((II => `${II.label} ${II.w}\xd7${II.h} at ${II.x},${II.y}${II.frequent?" (frequent)":""}`))].join("\n"), MI !== uI && (uI = MI, (0, CI.l)("touch", MI))
      };
      mI(), setInterval(mI, 2e3)
    }
  },
  7528: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);