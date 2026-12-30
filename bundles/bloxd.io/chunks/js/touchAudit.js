export const id = 81;
export const ids = [81];
export const modules = {
  8314: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startTouchAudit: () => qm
    });
    var dm = Um(14),
      xm = Um(1592),
      Am = Um(8319);

    function Dm(mm, Hm) {
      return {
        x: Math.round(.3 * mm),
        y: Math.round(.2 * Hm),
        w: Math.round(.4 * mm),
        h: Math.round(.55 * Hm)
      }
    }

    function Bm(mm, Hm) {
      const Um = Math.max(mm.x - (Hm.x + Hm.w), Hm.x - (mm.x + mm.w), 0),
        dm = Math.max(mm.y - (Hm.y + Hm.h), Hm.y - (mm.y + mm.h), 0);
      return Math.hypot(Um, dm)
    }

    function Pm(mm, Hm) {
      const Um = Math.min(mm.x + mm.w, Hm.x + Hm.w) - Math.max(mm.x, Hm.x),
        dm = Math.min(mm.y + mm.h, Hm.y + Hm.h) - Math.max(mm.y, Hm.y);
      return Um > 0 && dm > 0 ? Um * dm : 0
    }

    function Lm(mm, Hm) {
      let Um = "ok";
      for (const dm of Hm)
        if (dm.id === mm) {
          if ("error" === dm.severity) return "error";
          Um = "warn"
        } return Um
    }
    var Fm = Um(2911);
    const hm = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      bm = ".TouchKeyHit.CanvasZone",
      am = ".JumpKey, .CrouchKey, .TouchActionKey",
      km = "touchAuditLayer",
      Rm = `#${km}, .HudPreviewInGameUi`;

    function lm(mm) {
      var Hm, Um;
      const dm = [...mm.classList].slice(0, 2).map((mm => `.${mm}`)).join(""),
        xm = (null !== (Hm = null !== (Um = mm.getAttribute("aria-label")) && void 0 !== Um ? Um : mm.textContent) && void 0 !== Hm ? Hm : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${mm.tagName.toLowerCase()}${dm}${xm?` "${xm}"`:""}`
    }

    function Im(mm) {
      const Hm = Math.round(mm.left),
        Um = Math.round(mm.top);
      return {
        x: Hm,
        y: Um,
        w: Math.round(mm.right) - Hm,
        h: Math.round(mm.bottom) - Um
      }
    }

    function Nm(mm, Hm, Um) {
      if (!(0, Fm.c)(mm)) return null;
      const dm = mm.getBoundingClientRect(),
        xm = dm.right <= 0 || dm.bottom <= 0 || dm.left >= Hm || dm.top >= Um;
      return dm.width < 1 || dm.height < 1 || xm ? null : function(mm, Hm) {
        const Um = {
          left: Hm.left,
          top: Hm.top,
          right: Hm.right,
          bottom: Hm.bottom
        };
        for (let dm = mm.parentElement; dm && dm !== document.body; dm = dm.parentElement) {
          const mm = getComputedStyle(dm);
          if ("visible" === mm.overflowX && "visible" === mm.overflowY) continue;
          const xm = dm.getBoundingClientRect();
          if ("auto" !== mm.overflowX && "scroll" !== mm.overflowX && "auto" !== mm.overflowY && "scroll" !== mm.overflowY) {
            if (Um.left = Math.max(Um.left, xm.left), Um.top = Math.max(Um.top, xm.top), Um.right = Math.min(Um.right, xm.right), Um.bottom = Math.min(Um.bottom, xm.bottom), Um.right - Um.left < 1 || Um.bottom - Um.top < 1) return null
          } else if (Hm.left < xm.left - 1 || Hm.top < xm.top - 1 || Hm.right > xm.right + 1 || Hm.bottom > xm.bottom + 1) return null
        }
        return Um
      }(mm, dm)
    }

    function sm(mm, Hm, Um) {
      return document.elementFromPoint(Math.min(Hm - 1, Math.max(0, mm.x + mm.w / 2)), Math.min(Um - 1, Math.max(0, mm.y + mm.h / 2)))
    }

    function pm(mm, Hm, Um, dm) {
      for (let xm = mm; xm && !xm.contains(Hm); xm = xm.parentElement) {
        if ("none" === getComputedStyle(xm).pointerEvents) continue;
        const mm = xm.getBoundingClientRect();
        if (mm.width * mm.height > Um * dm * .5) return !0
      }
      return !1
    }

    function Mm(mm) {
      const Hm = document.createRange(),
        Um = [];
      for (const xm of mm.childNodes) {
        var dm;
        if (xm.nodeType === Node.TEXT_NODE && null !== (dm = xm.textContent) && void 0 !== dm && dm.trim()) {
          Hm.selectNodeContents(xm);
          for (const mm of Hm.getClientRects()) mm.width >= 1 && mm.height >= 1 && Um.push(Im(mm))
        }
      }
      return Um
    }
    var Km = Um(2342);
    const Qm = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function qm() {
      const mm = document.createElement("div");
      mm.id = km, mm.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Hm = document.createElement("div"),
        Um = document.createElement("pre");
      Um.id = "touchAuditReport", Um.style.cssText = "position:fixed;left:-10000px;top:0", mm.append(Hm, Um), document.body.append(mm);
      let Fm = "";
      (0, Km.h)("touch", (() => Um.textContent));
      const qm = () => {
        const mm = !(0, xm.A)(),
          km = function(mm) {
            const Hm = window.innerWidth,
              Um = window.innerHeight,
              dm = new Set(document.querySelectorAll(hm)),
              xm = [],
              Am = [];
            for (const hm of document.body.querySelectorAll("*")) {
              if (hm.closest(Rm)) continue;
              if ([...hm.childNodes].some((mm => {
                  var Hm;
                  return mm.nodeType === Node.TEXT_NODE && (null === (Hm = mm.textContent) || void 0 === Hm ? void 0 : Hm.trim())
                })) && !hm.closest("input, textarea, select") && Am.push(hm), hm.matches(bm)) {
                xm.push(hm);
                continue
              }
              const mm = getComputedStyle(hm);
              if ("none" === mm.pointerEvents) continue;
              const Hm = "pointer" === mm.cursor && (null === hm.parentElement || "pointer" !== getComputedStyle(hm.parentElement).cursor);
              (dm.has(hm) || Hm) && xm.push(hm)
            }
            const Dm = [],
              Bm = [],
              Pm = new Map,
              Lm = new Map;
            for (const hm of xm) {
              const dm = Nm(hm, Hm, Um);
              if (!dm) continue;
              const Am = Im(dm),
                Fm = sm(Am, Hm, Um);
              let km = null;
              const Rm = hm.matches(bm) && Fm instanceof HTMLCanvasElement;
              if (Fm && !hm.contains(Fm) && !Rm) {
                const dm = xm.find((mm => mm !== hm && mm.contains(Fm) && !mm.contains(hm)));
                if (mm && !dm || pm(Fm, hm, Hm, Um)) {
                  Bm.push(`${lm(hm)} under ${lm(Fm)}`);
                  continue
                }
                km = lm(null !== dm && void 0 !== dm ? dm : Fm)
              }
              let Mm = Lm.get(hm.parentElement);
              void 0 === Mm && (Mm = Lm.size, Lm.set(hm.parentElement, Mm)), Pm.set(hm, Dm.length), Dm.push({
                id: Dm.length,
                label: lm(hm),
                ...Am,
                frequent: hm.matches(am),
                parent: Mm,
                ancestors: [],
                coveredBy: km
              })
            }
            for (const [hm, bm] of Pm)
              for (let mm = hm.parentElement; mm; mm = mm.parentElement) {
                const Hm = Pm.get(mm);
                void 0 !== Hm && Dm[bm].ancestors.push(Hm)
              }
            const Fm = [];
            for (const hm of Am) {
              if (!Nm(hm, Hm, Um)) continue;
              const mm = Mm(hm);
              if (0 === mm.length) continue;
              const dm = sm(mm[0], Hm, Um);
              if (dm && !hm.contains(dm) && !(dm instanceof HTMLCanvasElement) && pm(dm, hm, Hm, Um)) continue;
              const xm = [];
              for (let Hm = hm; Hm; Hm = Hm.parentElement) {
                const mm = Pm.get(Hm);
                void 0 !== mm && xm.push(mm)
              }
              const Am = "currentCSSZoom" in hm ? hm.currentCSSZoom : 1,
                Dm = Math.round(parseFloat(getComputedStyle(hm).fontSize) * Am * 10) / 10;
              Fm.push({
                label: lm(hm),
                size: Dm,
                lines: mm,
                within: xm
              })
            }
            return {
              vw: Hm,
              vh: Um,
              targets: Dm,
              texts: Fm,
              underOverlay: Bm
            }
          }(mm),
          {
            vw: qm,
            vh: cm,
            targets: Xm
          } = km,
          tm = "inGame" === dm.d.get("gameState") && !mm && qm > cm,
          jm = function(mm, Hm) {
            let {
              vw: Um,
              vh: dm,
              targets: xm,
              texts: Lm
            } = mm;
            const Fm = [],
              hm = (mm, Hm, Um, dm) => {
                Fm.push({
                  rule: mm,
                  severity: Hm,
                  label: Um.label,
                  id: Um.id,
                  detail: dm
                })
              },
              bm = Dm(Um, dm);
            for (const Dm of xm) {
              const mm = Math.min(Dm.w, Dm.h);
              if ((Dm.x < -1 || Dm.y < -1 || Dm.x + Dm.w > Um + 1 || Dm.y + Dm.h > dm + 1) && hm("off-screen", "error", Dm, `${Dm.w}\xd7${Dm.h} at ${Dm.x},${Dm.y} runs off the ${Um}\xd7${dm} screen`), null !== Dm.coveredBy && hm("covered", "error", Dm, `a tap on its centre lands on ${Dm.coveredBy}`), mm < Am.c.minTarget ? hm("too-small", Dm.ancestors.length > 0 ? "warn" : "error", Dm, `${Dm.w}\xd7${Dm.h}, under ${Am.c.minTarget} px`) : Dm.frequent && mm < Am.c.minFrequent && hm("small-frequent", "warn", Dm, `pressed constantly but ${Dm.w}\xd7${Dm.h}, under ${Am.c.minFrequent} px`), Hm && Dm.frequent) {
                const mm = Dm.x + Dm.w / 2,
                  Hm = Dm.y + Dm.h / 2,
                  xm = Math.min(Math.hypot(mm, dm - Hm), Math.hypot(Um - mm, dm - Hm));
                xm > Am.c.reachPx && hm("out-of-reach", "warn", Dm, `centre ${Math.round(xm)} px from the nearer thumb, beyond ${Am.c.reachPx} px`)
              }
              Hm && Pm(Dm, bm) > 0 && hm("in-play-area", "warn", Dm, "in the middle of the screen, where players look and tap to play")
            }
            for (let Dm = 0; Dm < xm.length; Dm++)
              for (let mm = Dm + 1; mm < xm.length; mm++) {
                const Hm = xm[Dm],
                  Um = xm[mm];
                if (Hm.ancestors.includes(Um.id) || Um.ancestors.includes(Hm.id)) continue;
                const dm = Math.round(Bm(Hm, Um)),
                  Lm = Hm.parent === Um.parent && (0 === dm || Hm.w === Um.w && Hm.h === Um.h);
                Pm(Hm, Um) > 1 ? (hm("overlap", "error", Hm, `overlaps ${Um.label}: a tap there is ambiguous`), hm("overlap", "error", Um, `overlaps ${Hm.label}: a tap there is ambiguous`)) : !Lm && dm < Am.c.minGap && (hm("crowded", "warn", Hm, `${dm} px from ${Um.label}, under ${Am.c.minGap} px`), hm("crowded", "warn", Um, `${dm} px from ${Hm.label}, under ${Am.c.minGap} px`))
              }
            for (const Dm of Lm) {
              Dm.size < Am.c.minText && Fm.push({
                rule: "small-text",
                severity: "warn",
                label: Dm.label,
                id: null,
                detail: `${Dm.size} px text, under ${Am.c.minText} px`
              });
              for (const mm of xm) {
                const Hm = Dm.lines.some((Hm => Pm(Hm, mm) > 1));
                !Dm.within.includes(mm.id) && Hm && hm("text-over-target", "warn", mm, `${Dm.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Fm
          }(km, tm);
        let Zm = `<svg width="${qm}" height="${cm}" style="position:absolute;inset:0">`;
        if (tm) {
          for (const Hm of [0, qm]) Zm += `<circle cx="${Hm}" cy="${cm}" r="${Am.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const mm = Dm(qm, cm);
          Zm += `<rect x="${mm.x}" y="${mm.y}" width="${mm.w}" height="${mm.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Hm.innerHTML = `${Zm}</svg>`;
        for (const Um of Xm) {
          const mm = Qm[Lm(Um.id, jm)],
            dm = document.createElement("div");
          dm.style.cssText = `position:absolute;left:${Um.x}px;top:${Um.y}px;width:${Um.w}px;height:${Um.h}px;box-sizing:border-box;border:2px solid ${mm}`;
          const xm = document.createElement("span");
          xm.textContent = `${Um.w}\xd7${Um.h}`, xm.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${mm};color:#000`, dm.append(xm), Hm.append(dm)
        }
        const Cm = jm.filter((mm => "error" === mm.severity)),
          nm = jm.filter((mm => "warn" === mm.severity)),
          om = Xm.map((mm => Math.min(mm.w, mm.h))),
          zm = `touch audit ${qm}\xd7${cm}${tm?", game HUD":""}: ${Xm.length} targets${om.length>0?`, smallest ${Math.min(...om)} px`:""}, ${Cm.length} errors, ${nm.length} warnings`;
        Um.textContent = [zm, ...[...Cm, ...nm].map((mm => `${mm.severity} ${mm.rule}: ${mm.label}: ${mm.detail}`)), ...km.underOverlay.map((mm => `left out: ${mm}`)), "targets:", ...Xm.map((mm => `${mm.label} ${mm.w}\xd7${mm.h} at ${mm.x},${mm.y}${mm.frequent?" (frequent)":""}`))].join("\n"), zm !== Fm && (Fm = zm, (0, Km.j)("touch", zm))
      };
      qm(), setInterval(qm, 2e3)
    }
  },
  8319: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);