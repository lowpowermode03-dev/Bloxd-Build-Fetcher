export const id = 81;
export const ids = [81];
export const modules = {
  8488: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startTouchAudit: () => OC
    });
    var IC = zC(29),
      wC = zC(1694),
      cC = zC(8490);

    function gC(CC, FC) {
      return {
        x: Math.round(.3 * CC),
        y: Math.round(.2 * FC),
        w: Math.round(.4 * CC),
        h: Math.round(.55 * FC)
      }
    }

    function yC(CC, FC) {
      const zC = Math.max(CC.x - (FC.x + FC.w), FC.x - (CC.x + CC.w), 0),
        IC = Math.max(CC.y - (FC.y + FC.h), FC.y - (CC.y + CC.h), 0);
      return Math.hypot(zC, IC)
    }

    function kC(CC, FC) {
      const zC = Math.min(CC.x + CC.w, FC.x + FC.w) - Math.max(CC.x, FC.x),
        IC = Math.min(CC.y + CC.h, FC.y + FC.h) - Math.max(CC.y, FC.y);
      return zC > 0 && IC > 0 ? zC * IC : 0
    }

    function GC(CC, FC) {
      let {
        vw: zC,
        vh: IC,
        targets: wC,
        texts: GC
      } = CC;
      const vC = [],
        pC = (CC, FC, zC, IC) => {
          vC.push({
            rule: CC,
            severity: FC,
            label: zC.label,
            id: zC.id,
            detail: IC
          })
        },
        nC = gC(zC, IC);
      for (const gC of wC) {
        const CC = Math.min(gC.w, gC.h);
        if ((gC.x < -1 || gC.y < -1 || gC.x + gC.w > zC + 1 || gC.y + gC.h > IC + 1) && pC("off-screen", "error", gC, `${gC.w}\xd7${gC.h} at ${gC.x},${gC.y} runs off the ${zC}\xd7${IC} screen`), null !== gC.coveredBy && pC("covered", "error", gC, `a tap on its centre lands on ${gC.coveredBy}`), CC < cC.d.minTarget ? pC("too-small", gC.ancestors.length > 0 ? "warn" : "error", gC, `${gC.w}\xd7${gC.h}, under ${cC.d.minTarget} px`) : gC.frequent && CC < cC.d.minFrequent && pC("small-frequent", "warn", gC, `pressed constantly but ${gC.w}\xd7${gC.h}, under ${cC.d.minFrequent} px`), FC && gC.frequent) {
          const CC = gC.x + gC.w / 2,
            FC = gC.y + gC.h / 2,
            wC = Math.min(Math.hypot(CC, IC - FC), Math.hypot(zC - CC, IC - FC));
          wC > cC.d.reachPx && pC("out-of-reach", "warn", gC, `centre ${Math.round(wC)} px from the nearer thumb, beyond ${cC.d.reachPx} px`)
        }
        FC && kC(gC, nC) > 0 && pC("in-play-area", "warn", gC, "in the middle of the screen, where players look and tap to play")
      }
      for (let gC = 0; gC < wC.length; gC++)
        for (let CC = gC + 1; CC < wC.length; CC++) {
          const FC = wC[gC],
            zC = wC[CC];
          if (FC.ancestors.includes(zC.id) || zC.ancestors.includes(FC.id)) continue;
          const IC = Math.round(yC(FC, zC)),
            GC = FC.parent === zC.parent && (0 === IC || FC.w === zC.w && FC.h === zC.h);
          kC(FC, zC) > 1 ? (pC("overlap", "error", FC, `overlaps ${zC.label}: a tap there is ambiguous`), pC("overlap", "error", zC, `overlaps ${FC.label}: a tap there is ambiguous`)) : !GC && IC < cC.d.minGap && (pC("crowded", "warn", FC, `${IC} px from ${zC.label}, under ${cC.d.minGap} px`), pC("crowded", "warn", zC, `${IC} px from ${FC.label}, under ${cC.d.minGap} px`))
        }
      for (const gC of GC) {
        gC.size < cC.d.minText && vC.push({
          rule: "small-text",
          severity: "warn",
          label: gC.label,
          id: null,
          detail: `${gC.size} px text, under ${cC.d.minText} px`
        });
        for (const CC of wC) {
          const FC = gC.lines.some((FC => kC(FC, CC) > 1));
          !gC.within.includes(CC.id) && FC && pC("text-over-target", "warn", CC, `${gC.label} lies over it: a tap there may miss, and the text hides the control`)
        }
      }
      return vC
    }

    function vC(CC, FC) {
      let zC = "ok";
      for (const IC of FC)
        if (IC.id === CC) {
          if ("error" === IC.severity) return "error";
          zC = "warn"
        } return zC
    }
    var pC = zC(2946);
    const nC = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      MC = ".TouchKeyHit.CanvasZone",
      NC = ".JumpKey, .CrouchKey, .TouchActionKey",
      iC = "touchAuditLayer",
      tC = `#${iC}, .HudPreviewInGameUi`;

    function JC(CC) {
      var FC, zC;
      const IC = [...CC.classList].slice(0, 2).map((CC => `.${CC}`)).join(""),
        wC = (null !== (FC = null !== (zC = CC.getAttribute("aria-label")) && void 0 !== zC ? zC : CC.textContent) && void 0 !== FC ? FC : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${CC.tagName.toLowerCase()}${IC}${wC?` "${wC}"`:""}`
    }

    function fC(CC) {
      const FC = Math.round(CC.left),
        zC = Math.round(CC.top);
      return {
        x: FC,
        y: zC,
        w: Math.round(CC.right) - FC,
        h: Math.round(CC.bottom) - zC
      }
    }

    function UC(CC, FC) {
      const zC = {
        left: FC.left,
        top: FC.top,
        right: FC.right,
        bottom: FC.bottom
      };
      for (let IC = CC.parentElement; IC && IC !== document.body; IC = IC.parentElement) {
        const CC = getComputedStyle(IC);
        if ("visible" === CC.overflowX && "visible" === CC.overflowY) continue;
        const wC = IC.getBoundingClientRect();
        if ("auto" !== CC.overflowX && "scroll" !== CC.overflowX && "auto" !== CC.overflowY && "scroll" !== CC.overflowY) {
          if (zC.left = Math.max(zC.left, wC.left), zC.top = Math.max(zC.top, wC.top), zC.right = Math.min(zC.right, wC.right), zC.bottom = Math.min(zC.bottom, wC.bottom), zC.right - zC.left < 1 || zC.bottom - zC.top < 1) return null
        } else if (FC.left < wC.left - 1 || FC.top < wC.top - 1 || FC.right > wC.right + 1 || FC.bottom > wC.bottom + 1) return null
      }
      return zC
    }

    function SC(CC, FC, zC) {
      if (!(0, pC.d)(CC)) return null;
      const IC = CC.getBoundingClientRect(),
        wC = IC.right <= 0 || IC.bottom <= 0 || IC.left >= FC || IC.top >= zC;
      return IC.width < 1 || IC.height < 1 || wC ? null : UC(CC, IC)
    }

    function PC(CC, FC, zC) {
      return document.elementFromPoint(Math.min(FC - 1, Math.max(0, CC.x + CC.w / 2)), Math.min(zC - 1, Math.max(0, CC.y + CC.h / 2)))
    }

    function WC(CC, FC, zC, IC) {
      for (let wC = CC; wC && !wC.contains(FC); wC = wC.parentElement) {
        if ("none" === getComputedStyle(wC).pointerEvents) continue;
        const CC = wC.getBoundingClientRect();
        if (CC.width * CC.height > zC * IC * .5) return !0
      }
      return !1
    }

    function VC(CC) {
      const FC = document.createRange(),
        zC = [];
      for (const wC of CC.childNodes) {
        var IC;
        if (wC.nodeType === Node.TEXT_NODE && null !== (IC = wC.textContent) && void 0 !== IC && IC.trim()) {
          FC.selectNodeContents(wC);
          for (const CC of FC.getClientRects()) CC.width >= 1 && CC.height >= 1 && zC.push(fC(CC))
        }
      }
      return zC
    }

    function aC(CC) {
      const FC = window.innerWidth,
        zC = window.innerHeight,
        IC = new Set(document.querySelectorAll(nC)),
        wC = [],
        cC = [];
      for (const pC of document.body.querySelectorAll("*")) {
        if (pC.closest(tC)) continue;
        if ([...pC.childNodes].some((CC => {
            var FC;
            return CC.nodeType === Node.TEXT_NODE && (null === (FC = CC.textContent) || void 0 === FC ? void 0 : FC.trim())
          })) && !pC.closest("input, textarea, select") && cC.push(pC), pC.matches(MC)) {
          wC.push(pC);
          continue
        }
        const CC = getComputedStyle(pC);
        if ("none" === CC.pointerEvents) continue;
        const FC = "pointer" === CC.cursor && (null === pC.parentElement || "pointer" !== getComputedStyle(pC.parentElement).cursor);
        (IC.has(pC) || FC) && wC.push(pC)
      }
      const gC = [],
        yC = [],
        kC = new Map,
        GC = new Map;
      for (const pC of wC) {
        const IC = SC(pC, FC, zC);
        if (!IC) continue;
        const cC = fC(IC),
          vC = PC(cC, FC, zC);
        let nC = null;
        const iC = pC.matches(MC) && vC instanceof HTMLCanvasElement;
        if (vC && !pC.contains(vC) && !iC) {
          const IC = wC.find((CC => CC !== pC && CC.contains(vC) && !CC.contains(pC)));
          if (CC && !IC || WC(vC, pC, FC, zC)) {
            yC.push(`${JC(pC)} under ${JC(vC)}`);
            continue
          }
          nC = JC(null !== IC && void 0 !== IC ? IC : vC)
        }
        let tC = GC.get(pC.parentElement);
        void 0 === tC && (tC = GC.size, GC.set(pC.parentElement, tC)), kC.set(pC, gC.length), gC.push({
          id: gC.length,
          label: JC(pC),
          ...cC,
          frequent: pC.matches(NC),
          parent: tC,
          ancestors: [],
          coveredBy: nC
        })
      }
      for (const [pC, nC] of kC)
        for (let CC = pC.parentElement; CC; CC = CC.parentElement) {
          const FC = kC.get(CC);
          void 0 !== FC && gC[nC].ancestors.push(FC)
        }
      const vC = [];
      for (const pC of cC) {
        if (!SC(pC, FC, zC)) continue;
        const CC = VC(pC);
        if (0 === CC.length) continue;
        const IC = PC(CC[0], FC, zC);
        if (IC && !pC.contains(IC) && !(IC instanceof HTMLCanvasElement) && WC(IC, pC, FC, zC)) continue;
        const wC = [];
        for (let FC = pC; FC; FC = FC.parentElement) {
          const CC = kC.get(FC);
          void 0 !== CC && wC.push(CC)
        }
        const cC = "currentCSSZoom" in pC ? pC.currentCSSZoom : 1,
          gC = Math.round(parseFloat(getComputedStyle(pC).fontSize) * cC * 10) / 10;
        vC.push({
          label: JC(pC),
          size: gC,
          lines: CC,
          within: wC
        })
      }
      return {
        vw: FC,
        vh: zC,
        targets: gC,
        texts: vC,
        underOverlay: yC
      }
    }
    var HC = zC(2370);
    const RC = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function OC() {
      const CC = document.createElement("div");
      CC.id = iC, CC.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const FC = document.createElement("div"),
        zC = document.createElement("pre");
      zC.id = "touchAuditReport", zC.style.cssText = "position:fixed;left:-10000px;top:0", CC.append(FC, zC), document.body.append(CC);
      let yC = "";
      (0, HC.j)("touch", (() => zC.textContent));
      const kC = () => {
        const CC = !(0, wC.y)(),
          kC = aC(CC),
          {
            vw: pC,
            vh: nC,
            targets: MC
          } = kC,
          NC = "inGame" === IC.b.get("gameState") && !CC && pC > nC,
          iC = GC(kC, NC);
        let tC = `<svg width="${pC}" height="${nC}" style="position:absolute;inset:0">`;
        if (NC) {
          for (const FC of [0, pC]) tC += `<circle cx="${FC}" cy="${nC}" r="${cC.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const CC = gC(pC, nC);
          tC += `<rect x="${CC.x}" y="${CC.y}" width="${CC.w}" height="${CC.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        FC.innerHTML = `${tC}</svg>`;
        for (const zC of MC) {
          const CC = RC[vC(zC.id, iC)],
            IC = document.createElement("div");
          IC.style.cssText = `position:absolute;left:${zC.x}px;top:${zC.y}px;width:${zC.w}px;height:${zC.h}px;box-sizing:border-box;border:2px solid ${CC}`;
          const wC = document.createElement("span");
          wC.textContent = `${zC.w}\xd7${zC.h}`, wC.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${CC};color:#000`, IC.append(wC), FC.append(IC)
        }
        const JC = iC.filter((CC => "error" === CC.severity)),
          fC = iC.filter((CC => "warn" === CC.severity)),
          UC = MC.map((CC => Math.min(CC.w, CC.h))),
          SC = `touch audit ${pC}\xd7${nC}${NC?", game HUD":""}: ${MC.length} targets${UC.length>0?`, smallest ${Math.min(...UC)} px`:""}, ${JC.length} errors, ${fC.length} warnings`;
        zC.textContent = [SC, ...[...JC, ...fC].map((CC => `${CC.severity} ${CC.rule}: ${CC.label}: ${CC.detail}`)), ...kC.underOverlay.map((CC => `left out: ${CC}`)), "targets:", ...MC.map((CC => `${CC.label} ${CC.w}\xd7${CC.h} at ${CC.x},${CC.y}${CC.frequent?" (frequent)":""}`))].join("\n"), SC !== yC && (yC = SC, (0, HC.l)("touch", SC))
      };
      kC(), setInterval(kC, 2e3)
    }
  },
  8490: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);