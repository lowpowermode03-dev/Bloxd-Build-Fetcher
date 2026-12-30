export const id = 81;
export const ids = [81];
export const modules = {
  8329: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startTouchAudit: () => PD
    });
    var cD = aD(25),
      mD = aD(1645),
      kD = aD(8335);

    function TD(DD, ED) {
      return {
        x: Math.round(.3 * DD),
        y: Math.round(.2 * ED),
        w: Math.round(.4 * DD),
        h: Math.round(.55 * ED)
      }
    }

    function vD(DD, ED) {
      const aD = Math.max(DD.x - (ED.x + ED.w), ED.x - (DD.x + DD.w), 0),
        cD = Math.max(DD.y - (ED.y + ED.h), ED.y - (DD.y + DD.h), 0);
      return Math.hypot(aD, cD)
    }

    function nD(DD, ED) {
      const aD = Math.min(DD.x + DD.w, ED.x + ED.w) - Math.max(DD.x, ED.x),
        cD = Math.min(DD.y + DD.h, ED.y + ED.h) - Math.max(DD.y, ED.y);
      return aD > 0 && cD > 0 ? aD * cD : 0
    }

    function sD(DD, ED) {
      let aD = "ok";
      for (const cD of ED)
        if (cD.id === DD) {
          if ("error" === cD.severity) return "error";
          aD = "warn"
        } return aD
    }
    var ID = aD(2927);
    const uD = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      yD = ".TouchKeyHit.CanvasZone",
      SD = ".JumpKey, .CrouchKey, .TouchActionKey",
      CD = "touchAuditLayer",
      FD = `#${CD}, .HudPreviewInGameUi`;

    function jD(DD) {
      var ED, aD;
      const cD = [...DD.classList].slice(0, 2).map((DD => `.${DD}`)).join(""),
        mD = (null !== (ED = null !== (aD = DD.getAttribute("aria-label")) && void 0 !== aD ? aD : DD.textContent) && void 0 !== ED ? ED : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${DD.tagName.toLowerCase()}${cD}${mD?` "${mD}"`:""}`
    }

    function VD(DD) {
      const ED = Math.round(DD.left),
        aD = Math.round(DD.top);
      return {
        x: ED,
        y: aD,
        w: Math.round(DD.right) - ED,
        h: Math.round(DD.bottom) - aD
      }
    }

    function eD(DD, ED, aD) {
      if (!(0, ID.b)(DD)) return null;
      const cD = DD.getBoundingClientRect(),
        mD = cD.right <= 0 || cD.bottom <= 0 || cD.left >= ED || cD.top >= aD;
      return cD.width < 1 || cD.height < 1 || mD ? null : function(DD, ED) {
        const aD = {
          left: ED.left,
          top: ED.top,
          right: ED.right,
          bottom: ED.bottom
        };
        for (let cD = DD.parentElement; cD && cD !== document.body; cD = cD.parentElement) {
          const DD = getComputedStyle(cD);
          if ("visible" === DD.overflowX && "visible" === DD.overflowY) continue;
          const mD = cD.getBoundingClientRect();
          if ("auto" !== DD.overflowX && "scroll" !== DD.overflowX && "auto" !== DD.overflowY && "scroll" !== DD.overflowY) {
            if (aD.left = Math.max(aD.left, mD.left), aD.top = Math.max(aD.top, mD.top), aD.right = Math.min(aD.right, mD.right), aD.bottom = Math.min(aD.bottom, mD.bottom), aD.right - aD.left < 1 || aD.bottom - aD.top < 1) return null
          } else if (ED.left < mD.left - 1 || ED.top < mD.top - 1 || ED.right > mD.right + 1 || ED.bottom > mD.bottom + 1) return null
        }
        return aD
      }(DD, cD)
    }

    function bD(DD, ED, aD) {
      return document.elementFromPoint(Math.min(ED - 1, Math.max(0, DD.x + DD.w / 2)), Math.min(aD - 1, Math.max(0, DD.y + DD.h / 2)))
    }

    function WD(DD, ED, aD, cD) {
      for (let mD = DD; mD && !mD.contains(ED); mD = mD.parentElement) {
        if ("none" === getComputedStyle(mD).pointerEvents) continue;
        const DD = mD.getBoundingClientRect();
        if (DD.width * DD.height > aD * cD * .5) return !0
      }
      return !1
    }

    function wD(DD) {
      const ED = document.createRange(),
        aD = [];
      for (const mD of DD.childNodes) {
        var cD;
        if (mD.nodeType === Node.TEXT_NODE && null !== (cD = mD.textContent) && void 0 !== cD && cD.trim()) {
          ED.selectNodeContents(mD);
          for (const DD of ED.getClientRects()) DD.width >= 1 && DD.height >= 1 && aD.push(VD(DD))
        }
      }
      return aD
    }
    var MD = aD(2381);
    const AD = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function PD() {
      const DD = document.createElement("div");
      DD.id = CD, DD.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const ED = document.createElement("div"),
        aD = document.createElement("pre");
      aD.id = "touchAuditReport", aD.style.cssText = "position:fixed;left:-10000px;top:0", DD.append(ED, aD), document.body.append(DD);
      let ID = "";
      (0, MD.g)("touch", (() => aD.textContent));
      const PD = () => {
        const DD = !(0, mD.y)(),
          CD = function(DD) {
            const ED = window.innerWidth,
              aD = window.innerHeight,
              cD = new Set(document.querySelectorAll(uD)),
              mD = [],
              kD = [];
            for (const uD of document.body.querySelectorAll("*")) {
              if (uD.closest(FD)) continue;
              if ([...uD.childNodes].some((DD => {
                  var ED;
                  return DD.nodeType === Node.TEXT_NODE && (null === (ED = DD.textContent) || void 0 === ED ? void 0 : ED.trim())
                })) && !uD.closest("input, textarea, select") && kD.push(uD), uD.matches(yD)) {
                mD.push(uD);
                continue
              }
              const DD = getComputedStyle(uD);
              if ("none" === DD.pointerEvents) continue;
              const ED = "pointer" === DD.cursor && (null === uD.parentElement || "pointer" !== getComputedStyle(uD.parentElement).cursor);
              (cD.has(uD) || ED) && mD.push(uD)
            }
            const TD = [],
              vD = [],
              nD = new Map,
              sD = new Map;
            for (const uD of mD) {
              const cD = eD(uD, ED, aD);
              if (!cD) continue;
              const kD = VD(cD),
                ID = bD(kD, ED, aD);
              let CD = null;
              const FD = uD.matches(yD) && ID instanceof HTMLCanvasElement;
              if (ID && !uD.contains(ID) && !FD) {
                const cD = mD.find((DD => DD !== uD && DD.contains(ID) && !DD.contains(uD)));
                if (DD && !cD || WD(ID, uD, ED, aD)) {
                  vD.push(`${jD(uD)} under ${jD(ID)}`);
                  continue
                }
                CD = jD(null !== cD && void 0 !== cD ? cD : ID)
              }
              let wD = sD.get(uD.parentElement);
              void 0 === wD && (wD = sD.size, sD.set(uD.parentElement, wD)), nD.set(uD, TD.length), TD.push({
                id: TD.length,
                label: jD(uD),
                ...kD,
                frequent: uD.matches(SD),
                parent: wD,
                ancestors: [],
                coveredBy: CD
              })
            }
            for (const [uD, yD] of nD)
              for (let DD = uD.parentElement; DD; DD = DD.parentElement) {
                const ED = nD.get(DD);
                void 0 !== ED && TD[yD].ancestors.push(ED)
              }
            const ID = [];
            for (const uD of kD) {
              if (!eD(uD, ED, aD)) continue;
              const DD = wD(uD);
              if (0 === DD.length) continue;
              const cD = bD(DD[0], ED, aD);
              if (cD && !uD.contains(cD) && !(cD instanceof HTMLCanvasElement) && WD(cD, uD, ED, aD)) continue;
              const mD = [];
              for (let ED = uD; ED; ED = ED.parentElement) {
                const DD = nD.get(ED);
                void 0 !== DD && mD.push(DD)
              }
              const kD = "currentCSSZoom" in uD ? uD.currentCSSZoom : 1,
                TD = Math.round(parseFloat(getComputedStyle(uD).fontSize) * kD * 10) / 10;
              ID.push({
                label: jD(uD),
                size: TD,
                lines: DD,
                within: mD
              })
            }
            return {
              vw: ED,
              vh: aD,
              targets: TD,
              texts: ID,
              underOverlay: vD
            }
          }(DD),
          {
            vw: PD,
            vh: ND,
            targets: GD
          } = CD,
          tD = "inGame" === cD.d.get("gameState") && !DD && PD > ND,
          KD = function(DD, ED) {
            let {
              vw: aD,
              vh: cD,
              targets: mD,
              texts: sD
            } = DD;
            const ID = [],
              uD = (DD, ED, aD, cD) => {
                ID.push({
                  rule: DD,
                  severity: ED,
                  label: aD.label,
                  id: aD.id,
                  detail: cD
                })
              },
              yD = TD(aD, cD);
            for (const TD of mD) {
              const DD = Math.min(TD.w, TD.h);
              if ((TD.x < -1 || TD.y < -1 || TD.x + TD.w > aD + 1 || TD.y + TD.h > cD + 1) && uD("off-screen", "error", TD, `${TD.w}\xd7${TD.h} at ${TD.x},${TD.y} runs off the ${aD}\xd7${cD} screen`), null !== TD.coveredBy && uD("covered", "error", TD, `a tap on its centre lands on ${TD.coveredBy}`), DD < kD.c.minTarget ? uD("too-small", TD.ancestors.length > 0 ? "warn" : "error", TD, `${TD.w}\xd7${TD.h}, under ${kD.c.minTarget} px`) : TD.frequent && DD < kD.c.minFrequent && uD("small-frequent", "warn", TD, `pressed constantly but ${TD.w}\xd7${TD.h}, under ${kD.c.minFrequent} px`), ED && TD.frequent) {
                const DD = TD.x + TD.w / 2,
                  ED = TD.y + TD.h / 2,
                  mD = Math.min(Math.hypot(DD, cD - ED), Math.hypot(aD - DD, cD - ED));
                mD > kD.c.reachPx && uD("out-of-reach", "warn", TD, `centre ${Math.round(mD)} px from the nearer thumb, beyond ${kD.c.reachPx} px`)
              }
              ED && nD(TD, yD) > 0 && uD("in-play-area", "warn", TD, "in the middle of the screen, where players look and tap to play")
            }
            for (let TD = 0; TD < mD.length; TD++)
              for (let DD = TD + 1; DD < mD.length; DD++) {
                const ED = mD[TD],
                  aD = mD[DD];
                if (ED.ancestors.includes(aD.id) || aD.ancestors.includes(ED.id)) continue;
                const cD = Math.round(vD(ED, aD)),
                  sD = ED.parent === aD.parent && (0 === cD || ED.w === aD.w && ED.h === aD.h);
                nD(ED, aD) > 1 ? (uD("overlap", "error", ED, `overlaps ${aD.label}: a tap there is ambiguous`), uD("overlap", "error", aD, `overlaps ${ED.label}: a tap there is ambiguous`)) : !sD && cD < kD.c.minGap && (uD("crowded", "warn", ED, `${cD} px from ${aD.label}, under ${kD.c.minGap} px`), uD("crowded", "warn", aD, `${cD} px from ${ED.label}, under ${kD.c.minGap} px`))
              }
            for (const TD of sD) {
              TD.size < kD.c.minText && ID.push({
                rule: "small-text",
                severity: "warn",
                label: TD.label,
                id: null,
                detail: `${TD.size} px text, under ${kD.c.minText} px`
              });
              for (const DD of mD) {
                const ED = TD.lines.some((ED => nD(ED, DD) > 1));
                !TD.within.includes(DD.id) && ED && uD("text-over-target", "warn", DD, `${TD.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return ID
          }(CD, tD);
        let HD = `<svg width="${PD}" height="${ND}" style="position:absolute;inset:0">`;
        if (tD) {
          for (const ED of [0, PD]) HD += `<circle cx="${ED}" cy="${ND}" r="${kD.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const DD = TD(PD, ND);
          HD += `<rect x="${DD.x}" y="${DD.y}" width="${DD.w}" height="${DD.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        ED.innerHTML = `${HD}</svg>`;
        for (const aD of GD) {
          const DD = AD[sD(aD.id, KD)],
            cD = document.createElement("div");
          cD.style.cssText = `position:absolute;left:${aD.x}px;top:${aD.y}px;width:${aD.w}px;height:${aD.h}px;box-sizing:border-box;border:2px solid ${DD}`;
          const mD = document.createElement("span");
          mD.textContent = `${aD.w}\xd7${aD.h}`, mD.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${DD};color:#000`, cD.append(mD), ED.append(cD)
        }
        const QD = KD.filter((DD => "error" === DD.severity)),
          rD = KD.filter((DD => "warn" === DD.severity)),
          qD = GD.map((DD => Math.min(DD.w, DD.h))),
          BD = `touch audit ${PD}\xd7${ND}${tD?", game HUD":""}: ${GD.length} targets${qD.length>0?`, smallest ${Math.min(...qD)} px`:""}, ${QD.length} errors, ${rD.length} warnings`;
        aD.textContent = [BD, ...[...QD, ...rD].map((DD => `${DD.severity} ${DD.rule}: ${DD.label}: ${DD.detail}`)), ...CD.underOverlay.map((DD => `left out: ${DD}`)), "targets:", ...GD.map((DD => `${DD.label} ${DD.w}\xd7${DD.h} at ${DD.x},${DD.y}${DD.frequent?" (frequent)":""}`))].join("\n"), BD !== ID && (ID = BD, (0, MD.k)("touch", BD))
      };
      PD(), setInterval(PD, 2e3)
    }
  },
  8335: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    const cD = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);