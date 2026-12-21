export const id = 79;
export const ids = [79];
export const modules = {
  7673: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startTouchAudit: () => hE
    });
    var uE = XE(25),
      OE = XE(1649),
      pE = XE(7681);

    function lE(EE, mE) {
      return {
        x: Math.round(.3 * EE),
        y: Math.round(.2 * mE),
        w: Math.round(.4 * EE),
        h: Math.round(.55 * mE)
      }
    }

    function UE(EE, mE) {
      const XE = Math.max(EE.x - (mE.x + mE.w), mE.x - (EE.x + EE.w), 0),
        uE = Math.max(EE.y - (mE.y + mE.h), mE.y - (EE.y + EE.h), 0);
      return Math.hypot(XE, uE)
    }

    function DE(EE, mE) {
      const XE = Math.min(EE.x + EE.w, mE.x + mE.w) - Math.max(EE.x, mE.x),
        uE = Math.min(EE.y + EE.h, mE.y + mE.h) - Math.max(EE.y, mE.y);
      return XE > 0 && uE > 0 ? XE * uE : 0
    }

    function qE(EE, mE) {
      let XE = "ok";
      for (const uE of mE)
        if (uE.id === EE) {
          if ("error" === uE.severity) return "error";
          XE = "warn"
        } return XE
    }
    var CE = XE(2795);
    const IE = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      cE = ".TouchKeyHit.CanvasZone",
      LE = ".JumpKey, .CrouchKey, .TouchActionKey",
      ME = "touchAuditLayer",
      eE = `#${ME}, .HudPreviewInGameUi`;

    function AE(EE) {
      var mE, XE;
      const uE = [...EE.classList].slice(0, 2).map((EE => `.${EE}`)).join(""),
        OE = (null !== (mE = null !== (XE = EE.getAttribute("aria-label")) && void 0 !== XE ? XE : EE.textContent) && void 0 !== mE ? mE : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${EE.tagName.toLowerCase()}${uE}${OE?` "${OE}"`:""}`
    }

    function PE(EE) {
      const mE = Math.round(EE.left),
        XE = Math.round(EE.top);
      return {
        x: mE,
        y: XE,
        w: Math.round(EE.right) - mE,
        h: Math.round(EE.bottom) - XE
      }
    }

    function oE(EE, mE, XE) {
      if (!(0, CE.d)(EE)) return null;
      const uE = EE.getBoundingClientRect(),
        OE = uE.right <= 0 || uE.bottom <= 0 || uE.left >= mE || uE.top >= XE;
      return uE.width < 1 || uE.height < 1 || OE ? null : function(EE, mE) {
        const XE = {
          left: mE.left,
          top: mE.top,
          right: mE.right,
          bottom: mE.bottom
        };
        for (let uE = EE.parentElement; uE && uE !== document.body; uE = uE.parentElement) {
          const EE = getComputedStyle(uE);
          if ("visible" === EE.overflowX && "visible" === EE.overflowY) continue;
          const OE = uE.getBoundingClientRect();
          if ("auto" !== EE.overflowX && "scroll" !== EE.overflowX && "auto" !== EE.overflowY && "scroll" !== EE.overflowY) {
            if (XE.left = Math.max(XE.left, OE.left), XE.top = Math.max(XE.top, OE.top), XE.right = Math.min(XE.right, OE.right), XE.bottom = Math.min(XE.bottom, OE.bottom), XE.right - XE.left < 1 || XE.bottom - XE.top < 1) return null
          } else if (mE.left < OE.left - 1 || mE.top < OE.top - 1 || mE.right > OE.right + 1 || mE.bottom > OE.bottom + 1) return null
        }
        return XE
      }(EE, uE)
    }

    function JE(EE, mE, XE) {
      return document.elementFromPoint(Math.min(mE - 1, Math.max(0, EE.x + EE.w / 2)), Math.min(XE - 1, Math.max(0, EE.y + EE.h / 2)))
    }

    function TE(EE, mE, XE, uE) {
      for (let OE = EE; OE && !OE.contains(mE); OE = OE.parentElement) {
        if ("none" === getComputedStyle(OE).pointerEvents) continue;
        const EE = OE.getBoundingClientRect();
        if (EE.width * EE.height > XE * uE * .5) return !0
      }
      return !1
    }

    function yE(EE) {
      const mE = document.createRange(),
        XE = [];
      for (const OE of EE.childNodes) {
        var uE;
        if (OE.nodeType === Node.TEXT_NODE && null !== (uE = OE.textContent) && void 0 !== uE && uE.trim()) {
          mE.selectNodeContents(OE);
          for (const EE of mE.getClientRects()) EE.width >= 1 && EE.height >= 1 && XE.push(PE(EE))
        }
      }
      return XE
    }
    var bE = XE(1726);
    const HE = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function hE() {
      const EE = document.createElement("div");
      EE.id = ME, EE.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const mE = document.createElement("div"),
        XE = document.createElement("pre");
      XE.id = "touchAuditReport", XE.style.cssText = "position:fixed;left:-10000px;top:0", EE.append(mE, XE), document.body.append(EE);
      let CE = "";
      (0, bE.e)("touch", (() => XE.textContent));
      const hE = () => {
        const EE = !(0, OE.u)(),
          ME = function(EE) {
            const mE = window.innerWidth,
              XE = window.innerHeight,
              uE = new Set(document.querySelectorAll(IE)),
              OE = [],
              pE = [];
            for (const IE of document.body.querySelectorAll("*")) {
              if (IE.closest(eE)) continue;
              if ([...IE.childNodes].some((EE => {
                  var mE;
                  return EE.nodeType === Node.TEXT_NODE && (null === (mE = EE.textContent) || void 0 === mE ? void 0 : mE.trim())
                })) && !IE.closest("input, textarea, select") && pE.push(IE), IE.matches(cE)) {
                OE.push(IE);
                continue
              }
              const EE = getComputedStyle(IE);
              if ("none" === EE.pointerEvents) continue;
              const mE = "pointer" === EE.cursor && (null === IE.parentElement || "pointer" !== getComputedStyle(IE.parentElement).cursor);
              (uE.has(IE) || mE) && OE.push(IE)
            }
            const lE = [],
              UE = [],
              DE = new Map,
              qE = new Map;
            for (const IE of OE) {
              const uE = oE(IE, mE, XE);
              if (!uE) continue;
              const pE = PE(uE),
                CE = JE(pE, mE, XE);
              let ME = null;
              const eE = IE.matches(cE) && CE instanceof HTMLCanvasElement;
              if (CE && !IE.contains(CE) && !eE) {
                const uE = OE.find((EE => EE !== IE && EE.contains(CE) && !EE.contains(IE)));
                if (EE && !uE || TE(CE, IE, mE, XE)) {
                  UE.push(`${AE(IE)} under ${AE(CE)}`);
                  continue
                }
                ME = AE(null !== uE && void 0 !== uE ? uE : CE)
              }
              let yE = qE.get(IE.parentElement);
              void 0 === yE && (yE = qE.size, qE.set(IE.parentElement, yE)), DE.set(IE, lE.length), lE.push({
                id: lE.length,
                label: AE(IE),
                ...pE,
                frequent: IE.matches(LE),
                parent: yE,
                ancestors: [],
                coveredBy: ME
              })
            }
            for (const [IE, cE] of DE)
              for (let EE = IE.parentElement; EE; EE = EE.parentElement) {
                const mE = DE.get(EE);
                void 0 !== mE && lE[cE].ancestors.push(mE)
              }
            const CE = [];
            for (const IE of pE) {
              if (!oE(IE, mE, XE)) continue;
              const EE = yE(IE);
              if (0 === EE.length) continue;
              const uE = JE(EE[0], mE, XE);
              if (uE && !IE.contains(uE) && !(uE instanceof HTMLCanvasElement) && TE(uE, IE, mE, XE)) continue;
              const OE = [];
              for (let mE = IE; mE; mE = mE.parentElement) {
                const EE = DE.get(mE);
                void 0 !== EE && OE.push(EE)
              }
              const pE = "currentCSSZoom" in IE ? IE.currentCSSZoom : 1,
                lE = Math.round(parseFloat(getComputedStyle(IE).fontSize) * pE * 10) / 10;
              CE.push({
                label: AE(IE),
                size: lE,
                lines: EE,
                within: OE
              })
            }
            return {
              vw: mE,
              vh: XE,
              targets: lE,
              texts: CE,
              underOverlay: UE
            }
          }(EE),
          {
            vw: hE,
            vh: jE,
            targets: zE
          } = ME,
          QE = "inGame" === uE.e.get("gameState") && !EE && hE > jE,
          SE = function(EE, mE) {
            let {
              vw: XE,
              vh: uE,
              targets: OE,
              texts: qE
            } = EE;
            const CE = [],
              IE = (EE, mE, XE, uE) => {
                CE.push({
                  rule: EE,
                  severity: mE,
                  label: XE.label,
                  id: XE.id,
                  detail: uE
                })
              },
              cE = lE(XE, uE);
            for (const lE of OE) {
              const EE = Math.min(lE.w, lE.h);
              if ((lE.x < -1 || lE.y < -1 || lE.x + lE.w > XE + 1 || lE.y + lE.h > uE + 1) && IE("off-screen", "error", lE, `${lE.w}\xd7${lE.h} at ${lE.x},${lE.y} runs off the ${XE}\xd7${uE} screen`), null !== lE.coveredBy && IE("covered", "error", lE, `a tap on its centre lands on ${lE.coveredBy}`), EE < pE.d.minTarget ? IE("too-small", lE.ancestors.length > 0 ? "warn" : "error", lE, `${lE.w}\xd7${lE.h}, under ${pE.d.minTarget} px`) : lE.frequent && EE < pE.d.minFrequent && IE("small-frequent", "warn", lE, `pressed constantly but ${lE.w}\xd7${lE.h}, under ${pE.d.minFrequent} px`), mE && lE.frequent) {
                const EE = lE.x + lE.w / 2,
                  mE = lE.y + lE.h / 2,
                  OE = Math.min(Math.hypot(EE, uE - mE), Math.hypot(XE - EE, uE - mE));
                OE > pE.d.reachPx && IE("out-of-reach", "warn", lE, `centre ${Math.round(OE)} px from the nearer thumb, beyond ${pE.d.reachPx} px`)
              }
              mE && DE(lE, cE) > 0 && IE("in-play-area", "warn", lE, "in the middle of the screen, where players look and tap to play")
            }
            for (let lE = 0; lE < OE.length; lE++)
              for (let EE = lE + 1; EE < OE.length; EE++) {
                const mE = OE[lE],
                  XE = OE[EE];
                if (mE.ancestors.includes(XE.id) || XE.ancestors.includes(mE.id)) continue;
                const uE = Math.round(UE(mE, XE)),
                  qE = mE.parent === XE.parent && (0 === uE || mE.w === XE.w && mE.h === XE.h);
                DE(mE, XE) > 1 ? (IE("overlap", "error", mE, `overlaps ${XE.label}: a tap there is ambiguous`), IE("overlap", "error", XE, `overlaps ${mE.label}: a tap there is ambiguous`)) : !qE && uE < pE.d.minGap && (IE("crowded", "warn", mE, `${uE} px from ${XE.label}, under ${pE.d.minGap} px`), IE("crowded", "warn", XE, `${uE} px from ${mE.label}, under ${pE.d.minGap} px`))
              }
            for (const lE of qE) {
              lE.size < pE.d.minText && CE.push({
                rule: "small-text",
                severity: "warn",
                label: lE.label,
                id: null,
                detail: `${lE.size} px text, under ${pE.d.minText} px`
              });
              for (const EE of OE) {
                const mE = lE.lines.some((mE => DE(mE, EE) > 1));
                !lE.within.includes(EE.id) && mE && IE("text-over-target", "warn", EE, `${lE.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return CE
          }(ME, QE);
        let iE = `<svg width="${hE}" height="${jE}" style="position:absolute;inset:0">`;
        if (QE) {
          for (const mE of [0, hE]) iE += `<circle cx="${mE}" cy="${jE}" r="${pE.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const EE = lE(hE, jE);
          iE += `<rect x="${EE.x}" y="${EE.y}" width="${EE.w}" height="${EE.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        mE.innerHTML = `${iE}</svg>`;
        for (const XE of zE) {
          const EE = HE[qE(XE.id, SE)],
            uE = document.createElement("div");
          uE.style.cssText = `position:absolute;left:${XE.x}px;top:${XE.y}px;width:${XE.w}px;height:${XE.h}px;box-sizing:border-box;border:2px solid ${EE}`;
          const OE = document.createElement("span");
          OE.textContent = `${XE.w}\xd7${XE.h}`, OE.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${EE};color:#000`, uE.append(OE), mE.append(uE)
        }
        const sE = SE.filter((EE => "error" === EE.severity)),
          RE = SE.filter((EE => "warn" === EE.severity)),
          BE = zE.map((EE => Math.min(EE.w, EE.h))),
          fE = `touch audit ${hE}\xd7${jE}${QE?", game HUD":""}: ${zE.length} targets${BE.length>0?`, smallest ${Math.min(...BE)} px`:""}, ${sE.length} errors, ${RE.length} warnings`;
        XE.textContent = [fE, ...[...sE, ...RE].map((EE => `${EE.severity} ${EE.rule}: ${EE.label}: ${EE.detail}`)), ...ME.underOverlay.map((EE => `left out: ${EE}`)), "targets:", ...zE.map((EE => `${EE.label} ${EE.w}\xd7${EE.h} at ${EE.x},${EE.y}${EE.frequent?" (frequent)":""}`))].join("\n"), fE !== CE && (CE = fE, (0, bE.f)("touch", fE))
      };
      hE(), setInterval(hE, 2e3)
    }
  },
  7681: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);