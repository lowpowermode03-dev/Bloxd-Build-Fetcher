export const id = 79;
export const ids = [79];
export const modules = {
  7705: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startTouchAudit: () => AV
    });
    var kV = FV(21),
      iV = FV(1690),
      lV = FV(7711);

    function fV(VV, GV) {
      return {
        x: Math.round(.3 * VV),
        y: Math.round(.2 * GV),
        w: Math.round(.4 * VV),
        h: Math.round(.55 * GV)
      }
    }

    function KV(VV, GV) {
      const FV = Math.max(VV.x - (GV.x + GV.w), GV.x - (VV.x + VV.w), 0),
        kV = Math.max(VV.y - (GV.y + GV.h), GV.y - (VV.y + VV.h), 0);
      return Math.hypot(FV, kV)
    }

    function yV(VV, GV) {
      const FV = Math.min(VV.x + VV.w, GV.x + GV.w) - Math.max(VV.x, GV.x),
        kV = Math.min(VV.y + VV.h, GV.y + GV.h) - Math.max(VV.y, GV.y);
      return FV > 0 && kV > 0 ? FV * kV : 0
    }

    function IV(VV, GV) {
      let FV = "ok";
      for (const kV of GV)
        if (kV.id === VV) {
          if ("error" === kV.severity) return "error";
          FV = "warn"
        } return FV
    }
    var dV = FV(2830);
    const XV = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      MV = ".TouchKeyHit.CanvasZone",
      LV = ".JumpKey, .CrouchKey, .TouchActionKey",
      jV = "touchAuditLayer",
      RV = `#${jV}, .HudPreviewInGameUi`;

    function eV(VV) {
      var GV, FV;
      const kV = [...VV.classList].slice(0, 2).map((VV => `.${VV}`)).join(""),
        iV = (null !== (GV = null !== (FV = VV.getAttribute("aria-label")) && void 0 !== FV ? FV : VV.textContent) && void 0 !== GV ? GV : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${VV.tagName.toLowerCase()}${kV}${iV?` "${iV}"`:""}`
    }

    function gV(VV) {
      const GV = Math.round(VV.left),
        FV = Math.round(VV.top);
      return {
        x: GV,
        y: FV,
        w: Math.round(VV.right) - GV,
        h: Math.round(VV.bottom) - FV
      }
    }

    function YV(VV, GV, FV) {
      if (!(0, dV.e)(VV)) return null;
      const kV = VV.getBoundingClientRect(),
        iV = kV.right <= 0 || kV.bottom <= 0 || kV.left >= GV || kV.top >= FV;
      return kV.width < 1 || kV.height < 1 || iV ? null : function(VV, GV) {
        const FV = {
          left: GV.left,
          top: GV.top,
          right: GV.right,
          bottom: GV.bottom
        };
        for (let kV = VV.parentElement; kV && kV !== document.body; kV = kV.parentElement) {
          const VV = getComputedStyle(kV);
          if ("visible" === VV.overflowX && "visible" === VV.overflowY) continue;
          const iV = kV.getBoundingClientRect();
          if ("auto" !== VV.overflowX && "scroll" !== VV.overflowX && "auto" !== VV.overflowY && "scroll" !== VV.overflowY) {
            if (FV.left = Math.max(FV.left, iV.left), FV.top = Math.max(FV.top, iV.top), FV.right = Math.min(FV.right, iV.right), FV.bottom = Math.min(FV.bottom, iV.bottom), FV.right - FV.left < 1 || FV.bottom - FV.top < 1) return null
          } else if (GV.left < iV.left - 1 || GV.top < iV.top - 1 || GV.right > iV.right + 1 || GV.bottom > iV.bottom + 1) return null
        }
        return FV
      }(VV, kV)
    }

    function wV(VV, GV, FV) {
      return document.elementFromPoint(Math.min(GV - 1, Math.max(0, VV.x + VV.w / 2)), Math.min(FV - 1, Math.max(0, VV.y + VV.h / 2)))
    }

    function oV(VV, GV, FV, kV) {
      for (let iV = VV; iV && !iV.contains(GV); iV = iV.parentElement) {
        if ("none" === getComputedStyle(iV).pointerEvents) continue;
        const VV = iV.getBoundingClientRect();
        if (VV.width * VV.height > FV * kV * .5) return !0
      }
      return !1
    }

    function OV(VV) {
      const GV = document.createRange(),
        FV = [];
      for (const iV of VV.childNodes) {
        var kV;
        if (iV.nodeType === Node.TEXT_NODE && null !== (kV = iV.textContent) && void 0 !== kV && kV.trim()) {
          GV.selectNodeContents(iV);
          for (const VV of GV.getClientRects()) VV.width >= 1 && VV.height >= 1 && FV.push(gV(VV))
        }
      }
      return FV
    }
    var tV = FV(1754);
    const qV = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function AV() {
      const VV = document.createElement("div");
      VV.id = jV, VV.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const GV = document.createElement("div"),
        FV = document.createElement("pre");
      FV.id = "touchAuditReport", FV.style.cssText = "position:fixed;left:-10000px;top:0", VV.append(GV, FV), document.body.append(VV);
      let dV = "";
      (0, tV.h)("touch", (() => FV.textContent));
      const AV = () => {
        const VV = !(0, iV.z)(),
          jV = function(VV) {
            const GV = window.innerWidth,
              FV = window.innerHeight,
              kV = new Set(document.querySelectorAll(XV)),
              iV = [],
              lV = [];
            for (const XV of document.body.querySelectorAll("*")) {
              if (XV.closest(RV)) continue;
              if ([...XV.childNodes].some((VV => {
                  var GV;
                  return VV.nodeType === Node.TEXT_NODE && (null === (GV = VV.textContent) || void 0 === GV ? void 0 : GV.trim())
                })) && !XV.closest("input, textarea, select") && lV.push(XV), XV.matches(MV)) {
                iV.push(XV);
                continue
              }
              const VV = getComputedStyle(XV);
              if ("none" === VV.pointerEvents) continue;
              const GV = "pointer" === VV.cursor && (null === XV.parentElement || "pointer" !== getComputedStyle(XV.parentElement).cursor);
              (kV.has(XV) || GV) && iV.push(XV)
            }
            const fV = [],
              KV = [],
              yV = new Map,
              IV = new Map;
            for (const XV of iV) {
              const kV = YV(XV, GV, FV);
              if (!kV) continue;
              const lV = gV(kV),
                dV = wV(lV, GV, FV);
              let jV = null;
              const RV = XV.matches(MV) && dV instanceof HTMLCanvasElement;
              if (dV && !XV.contains(dV) && !RV) {
                const kV = iV.find((VV => VV !== XV && VV.contains(dV) && !VV.contains(XV)));
                if (VV && !kV || oV(dV, XV, GV, FV)) {
                  KV.push(`${eV(XV)} under ${eV(dV)}`);
                  continue
                }
                jV = eV(null !== kV && void 0 !== kV ? kV : dV)
              }
              let OV = IV.get(XV.parentElement);
              void 0 === OV && (OV = IV.size, IV.set(XV.parentElement, OV)), yV.set(XV, fV.length), fV.push({
                id: fV.length,
                label: eV(XV),
                ...lV,
                frequent: XV.matches(LV),
                parent: OV,
                ancestors: [],
                coveredBy: jV
              })
            }
            for (const [XV, MV] of yV)
              for (let VV = XV.parentElement; VV; VV = VV.parentElement) {
                const GV = yV.get(VV);
                void 0 !== GV && fV[MV].ancestors.push(GV)
              }
            const dV = [];
            for (const XV of lV) {
              if (!YV(XV, GV, FV)) continue;
              const VV = OV(XV);
              if (0 === VV.length) continue;
              const kV = wV(VV[0], GV, FV);
              if (kV && !XV.contains(kV) && !(kV instanceof HTMLCanvasElement) && oV(kV, XV, GV, FV)) continue;
              const iV = [];
              for (let GV = XV; GV; GV = GV.parentElement) {
                const VV = yV.get(GV);
                void 0 !== VV && iV.push(VV)
              }
              const lV = "currentCSSZoom" in XV ? XV.currentCSSZoom : 1,
                fV = Math.round(parseFloat(getComputedStyle(XV).fontSize) * lV * 10) / 10;
              dV.push({
                label: eV(XV),
                size: fV,
                lines: VV,
                within: iV
              })
            }
            return {
              vw: GV,
              vh: FV,
              targets: fV,
              texts: dV,
              underOverlay: KV
            }
          }(VV),
          {
            vw: AV,
            vh: TV,
            targets: cV
          } = jV,
          pV = "inGame" === kV.e.get("gameState") && !VV && AV > TV,
          aV = function(VV, GV) {
            let {
              vw: FV,
              vh: kV,
              targets: iV,
              texts: IV
            } = VV;
            const dV = [],
              XV = (VV, GV, FV, kV) => {
                dV.push({
                  rule: VV,
                  severity: GV,
                  label: FV.label,
                  id: FV.id,
                  detail: kV
                })
              },
              MV = fV(FV, kV);
            for (const fV of iV) {
              const VV = Math.min(fV.w, fV.h);
              if ((fV.x < -1 || fV.y < -1 || fV.x + fV.w > FV + 1 || fV.y + fV.h > kV + 1) && XV("off-screen", "error", fV, `${fV.w}\xd7${fV.h} at ${fV.x},${fV.y} runs off the ${FV}\xd7${kV} screen`), null !== fV.coveredBy && XV("covered", "error", fV, `a tap on its centre lands on ${fV.coveredBy}`), VV < lV.e.minTarget ? XV("too-small", fV.ancestors.length > 0 ? "warn" : "error", fV, `${fV.w}\xd7${fV.h}, under ${lV.e.minTarget} px`) : fV.frequent && VV < lV.e.minFrequent && XV("small-frequent", "warn", fV, `pressed constantly but ${fV.w}\xd7${fV.h}, under ${lV.e.minFrequent} px`), GV && fV.frequent) {
                const VV = fV.x + fV.w / 2,
                  GV = fV.y + fV.h / 2,
                  iV = Math.min(Math.hypot(VV, kV - GV), Math.hypot(FV - VV, kV - GV));
                iV > lV.e.reachPx && XV("out-of-reach", "warn", fV, `centre ${Math.round(iV)} px from the nearer thumb, beyond ${lV.e.reachPx} px`)
              }
              GV && yV(fV, MV) > 0 && XV("in-play-area", "warn", fV, "in the middle of the screen, where players look and tap to play")
            }
            for (let fV = 0; fV < iV.length; fV++)
              for (let VV = fV + 1; VV < iV.length; VV++) {
                const GV = iV[fV],
                  FV = iV[VV];
                if (GV.ancestors.includes(FV.id) || FV.ancestors.includes(GV.id)) continue;
                const kV = Math.round(KV(GV, FV)),
                  IV = GV.parent === FV.parent && (0 === kV || GV.w === FV.w && GV.h === FV.h);
                yV(GV, FV) > 1 ? (XV("overlap", "error", GV, `overlaps ${FV.label}: a tap there is ambiguous`), XV("overlap", "error", FV, `overlaps ${GV.label}: a tap there is ambiguous`)) : !IV && kV < lV.e.minGap && (XV("crowded", "warn", GV, `${kV} px from ${FV.label}, under ${lV.e.minGap} px`), XV("crowded", "warn", FV, `${kV} px from ${GV.label}, under ${lV.e.minGap} px`))
              }
            for (const fV of IV) {
              fV.size < lV.e.minText && dV.push({
                rule: "small-text",
                severity: "warn",
                label: fV.label,
                id: null,
                detail: `${fV.size} px text, under ${lV.e.minText} px`
              });
              for (const VV of iV) {
                const GV = fV.lines.some((GV => yV(GV, VV) > 1));
                !fV.within.includes(VV.id) && GV && XV("text-over-target", "warn", VV, `${fV.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return dV
          }(jV, pV);
        let BV = `<svg width="${AV}" height="${TV}" style="position:absolute;inset:0">`;
        if (pV) {
          for (const GV of [0, AV]) BV += `<circle cx="${GV}" cy="${TV}" r="${lV.e.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const VV = fV(AV, TV);
          BV += `<rect x="${VV.x}" y="${VV.y}" width="${VV.w}" height="${VV.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        GV.innerHTML = `${BV}</svg>`;
        for (const FV of cV) {
          const VV = qV[IV(FV.id, aV)],
            kV = document.createElement("div");
          kV.style.cssText = `position:absolute;left:${FV.x}px;top:${FV.y}px;width:${FV.w}px;height:${FV.h}px;box-sizing:border-box;border:2px solid ${VV}`;
          const iV = document.createElement("span");
          iV.textContent = `${FV.w}\xd7${FV.h}`, iV.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${VV};color:#000`, kV.append(iV), GV.append(kV)
        }
        const mV = aV.filter((VV => "error" === VV.severity)),
          DV = aV.filter((VV => "warn" === VV.severity)),
          CV = cV.map((VV => Math.min(VV.w, VV.h))),
          UV = `touch audit ${AV}\xd7${TV}${pV?", game HUD":""}: ${cV.length} targets${CV.length>0?`, smallest ${Math.min(...CV)} px`:""}, ${mV.length} errors, ${DV.length} warnings`;
        FV.textContent = [UV, ...[...mV, ...DV].map((VV => `${VV.severity} ${VV.rule}: ${VV.label}: ${VV.detail}`)), ...jV.underOverlay.map((VV => `left out: ${VV}`)), "targets:", ...cV.map((VV => `${VV.label} ${VV.w}\xd7${VV.h} at ${VV.x},${VV.y}${VV.frequent?" (frequent)":""}`))].join("\n"), UV !== dV && (dV = UV, (0, tV.l)("touch", UV))
      };
      AV(), setInterval(AV, 2e3)
    }
  },
  7711: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);