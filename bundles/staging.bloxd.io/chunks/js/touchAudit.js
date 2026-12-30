export const id = 81;
export const ids = [81];
export const modules = {
  8306: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startTouchAudit: () => om
    });
    var am = Qm(16),
      Xm = Qm(1582),
      Om = Qm(8308);

    function nm(mm, xm) {
      return {
        x: Math.round(.3 * mm),
        y: Math.round(.2 * xm),
        w: Math.round(.4 * mm),
        h: Math.round(.55 * xm)
      }
    }

    function gm(mm, xm) {
      const Qm = Math.max(mm.x - (xm.x + xm.w), xm.x - (mm.x + mm.w), 0),
        am = Math.max(mm.y - (xm.y + xm.h), xm.y - (mm.y + mm.h), 0);
      return Math.hypot(Qm, am)
    }

    function Ym(mm, xm) {
      const Qm = Math.min(mm.x + mm.w, xm.x + xm.w) - Math.max(mm.x, xm.x),
        am = Math.min(mm.y + mm.h, xm.y + xm.h) - Math.max(mm.y, xm.y);
      return Qm > 0 && am > 0 ? Qm * am : 0
    }

    function cm(mm, xm) {
      let Qm = "ok";
      for (const am of xm)
        if (am.id === mm) {
          if ("error" === am.severity) return "error";
          Qm = "warn"
        } return Qm
    }
    var Km = Qm(2884);
    const ym = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      em = ".TouchKeyHit.CanvasZone",
      Fm = ".JumpKey, .CrouchKey, .TouchActionKey",
      bm = "touchAuditLayer",
      Vm = `#${bm}, .HudPreviewInGameUi`;

    function Dm(mm) {
      var xm, Qm;
      const am = [...mm.classList].slice(0, 2).map((mm => `.${mm}`)).join(""),
        Xm = (null !== (xm = null !== (Qm = mm.getAttribute("aria-label")) && void 0 !== Qm ? Qm : mm.textContent) && void 0 !== xm ? xm : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${mm.tagName.toLowerCase()}${am}${Xm?` "${Xm}"`:""}`
    }

    function um(mm) {
      const xm = Math.round(mm.left),
        Qm = Math.round(mm.top);
      return {
        x: xm,
        y: Qm,
        w: Math.round(mm.right) - xm,
        h: Math.round(mm.bottom) - Qm
      }
    }

    function Pm(mm, xm, Qm) {
      if (!(0, Km.d)(mm)) return null;
      const am = mm.getBoundingClientRect(),
        Xm = am.right <= 0 || am.bottom <= 0 || am.left >= xm || am.top >= Qm;
      return am.width < 1 || am.height < 1 || Xm ? null : function(mm, xm) {
        const Qm = {
          left: xm.left,
          top: xm.top,
          right: xm.right,
          bottom: xm.bottom
        };
        for (let am = mm.parentElement; am && am !== document.body; am = am.parentElement) {
          const mm = getComputedStyle(am);
          if ("visible" === mm.overflowX && "visible" === mm.overflowY) continue;
          const Xm = am.getBoundingClientRect();
          if ("auto" !== mm.overflowX && "scroll" !== mm.overflowX && "auto" !== mm.overflowY && "scroll" !== mm.overflowY) {
            if (Qm.left = Math.max(Qm.left, Xm.left), Qm.top = Math.max(Qm.top, Xm.top), Qm.right = Math.min(Qm.right, Xm.right), Qm.bottom = Math.min(Qm.bottom, Xm.bottom), Qm.right - Qm.left < 1 || Qm.bottom - Qm.top < 1) return null
          } else if (xm.left < Xm.left - 1 || xm.top < Xm.top - 1 || xm.right > Xm.right + 1 || xm.bottom > Xm.bottom + 1) return null
        }
        return Qm
      }(mm, am)
    }

    function tm(mm, xm, Qm) {
      return document.elementFromPoint(Math.min(xm - 1, Math.max(0, mm.x + mm.w / 2)), Math.min(Qm - 1, Math.max(0, mm.y + mm.h / 2)))
    }

    function Jm(mm, xm, Qm, am) {
      for (let Xm = mm; Xm && !Xm.contains(xm); Xm = Xm.parentElement) {
        if ("none" === getComputedStyle(Xm).pointerEvents) continue;
        const mm = Xm.getBoundingClientRect();
        if (mm.width * mm.height > Qm * am * .5) return !0
      }
      return !1
    }

    function Am(mm) {
      const xm = document.createRange(),
        Qm = [];
      for (const Xm of mm.childNodes) {
        var am;
        if (Xm.nodeType === Node.TEXT_NODE && null !== (am = Xm.textContent) && void 0 !== am && am.trim()) {
          xm.selectNodeContents(Xm);
          for (const mm of xm.getClientRects()) mm.width >= 1 && mm.height >= 1 && Qm.push(um(mm))
        }
      }
      return Qm
    }
    var Zm = Qm(2338);
    const km = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function om() {
      const mm = document.createElement("div");
      mm.id = bm, mm.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const xm = document.createElement("div"),
        Qm = document.createElement("pre");
      Qm.id = "touchAuditReport", Qm.style.cssText = "position:fixed;left:-10000px;top:0", mm.append(xm, Qm), document.body.append(mm);
      let Km = "";
      (0, Zm.h)("touch", (() => Qm.textContent));
      const om = () => {
        const mm = !(0, Xm.H)(),
          bm = function(mm) {
            const xm = window.innerWidth,
              Qm = window.innerHeight,
              am = new Set(document.querySelectorAll(ym)),
              Xm = [],
              Om = [];
            for (const ym of document.body.querySelectorAll("*")) {
              if (ym.closest(Vm)) continue;
              if ([...ym.childNodes].some((mm => {
                  var xm;
                  return mm.nodeType === Node.TEXT_NODE && (null === (xm = mm.textContent) || void 0 === xm ? void 0 : xm.trim())
                })) && !ym.closest("input, textarea, select") && Om.push(ym), ym.matches(em)) {
                Xm.push(ym);
                continue
              }
              const mm = getComputedStyle(ym);
              if ("none" === mm.pointerEvents) continue;
              const xm = "pointer" === mm.cursor && (null === ym.parentElement || "pointer" !== getComputedStyle(ym.parentElement).cursor);
              (am.has(ym) || xm) && Xm.push(ym)
            }
            const nm = [],
              gm = [],
              Ym = new Map,
              cm = new Map;
            for (const ym of Xm) {
              const am = Pm(ym, xm, Qm);
              if (!am) continue;
              const Om = um(am),
                Km = tm(Om, xm, Qm);
              let bm = null;
              const Vm = ym.matches(em) && Km instanceof HTMLCanvasElement;
              if (Km && !ym.contains(Km) && !Vm) {
                const am = Xm.find((mm => mm !== ym && mm.contains(Km) && !mm.contains(ym)));
                if (mm && !am || Jm(Km, ym, xm, Qm)) {
                  gm.push(`${Dm(ym)} under ${Dm(Km)}`);
                  continue
                }
                bm = Dm(null !== am && void 0 !== am ? am : Km)
              }
              let Am = cm.get(ym.parentElement);
              void 0 === Am && (Am = cm.size, cm.set(ym.parentElement, Am)), Ym.set(ym, nm.length), nm.push({
                id: nm.length,
                label: Dm(ym),
                ...Om,
                frequent: ym.matches(Fm),
                parent: Am,
                ancestors: [],
                coveredBy: bm
              })
            }
            for (const [ym, em] of Ym)
              for (let mm = ym.parentElement; mm; mm = mm.parentElement) {
                const xm = Ym.get(mm);
                void 0 !== xm && nm[em].ancestors.push(xm)
              }
            const Km = [];
            for (const ym of Om) {
              if (!Pm(ym, xm, Qm)) continue;
              const mm = Am(ym);
              if (0 === mm.length) continue;
              const am = tm(mm[0], xm, Qm);
              if (am && !ym.contains(am) && !(am instanceof HTMLCanvasElement) && Jm(am, ym, xm, Qm)) continue;
              const Xm = [];
              for (let xm = ym; xm; xm = xm.parentElement) {
                const mm = Ym.get(xm);
                void 0 !== mm && Xm.push(mm)
              }
              const Om = "currentCSSZoom" in ym ? ym.currentCSSZoom : 1,
                nm = Math.round(parseFloat(getComputedStyle(ym).fontSize) * Om * 10) / 10;
              Km.push({
                label: Dm(ym),
                size: nm,
                lines: mm,
                within: Xm
              })
            }
            return {
              vw: xm,
              vh: Qm,
              targets: nm,
              texts: Km,
              underOverlay: gm
            }
          }(mm),
          {
            vw: om,
            vh: Sm,
            targets: Tm
          } = bm,
          rm = "inGame" === am.e.get("gameState") && !mm && om > Sm,
          dm = function(mm, xm) {
            let {
              vw: Qm,
              vh: am,
              targets: Xm,
              texts: cm
            } = mm;
            const Km = [],
              ym = (mm, xm, Qm, am) => {
                Km.push({
                  rule: mm,
                  severity: xm,
                  label: Qm.label,
                  id: Qm.id,
                  detail: am
                })
              },
              em = nm(Qm, am);
            for (const nm of Xm) {
              const mm = Math.min(nm.w, nm.h);
              if ((nm.x < -1 || nm.y < -1 || nm.x + nm.w > Qm + 1 || nm.y + nm.h > am + 1) && ym("off-screen", "error", nm, `${nm.w}\xd7${nm.h} at ${nm.x},${nm.y} runs off the ${Qm}\xd7${am} screen`), null !== nm.coveredBy && ym("covered", "error", nm, `a tap on its centre lands on ${nm.coveredBy}`), mm < Om.b.minTarget ? ym("too-small", nm.ancestors.length > 0 ? "warn" : "error", nm, `${nm.w}\xd7${nm.h}, under ${Om.b.minTarget} px`) : nm.frequent && mm < Om.b.minFrequent && ym("small-frequent", "warn", nm, `pressed constantly but ${nm.w}\xd7${nm.h}, under ${Om.b.minFrequent} px`), xm && nm.frequent) {
                const mm = nm.x + nm.w / 2,
                  xm = nm.y + nm.h / 2,
                  Xm = Math.min(Math.hypot(mm, am - xm), Math.hypot(Qm - mm, am - xm));
                Xm > Om.b.reachPx && ym("out-of-reach", "warn", nm, `centre ${Math.round(Xm)} px from the nearer thumb, beyond ${Om.b.reachPx} px`)
              }
              xm && Ym(nm, em) > 0 && ym("in-play-area", "warn", nm, "in the middle of the screen, where players look and tap to play")
            }
            for (let nm = 0; nm < Xm.length; nm++)
              for (let mm = nm + 1; mm < Xm.length; mm++) {
                const xm = Xm[nm],
                  Qm = Xm[mm];
                if (xm.ancestors.includes(Qm.id) || Qm.ancestors.includes(xm.id)) continue;
                const am = Math.round(gm(xm, Qm)),
                  cm = xm.parent === Qm.parent && (0 === am || xm.w === Qm.w && xm.h === Qm.h);
                Ym(xm, Qm) > 1 ? (ym("overlap", "error", xm, `overlaps ${Qm.label}: a tap there is ambiguous`), ym("overlap", "error", Qm, `overlaps ${xm.label}: a tap there is ambiguous`)) : !cm && am < Om.b.minGap && (ym("crowded", "warn", xm, `${am} px from ${Qm.label}, under ${Om.b.minGap} px`), ym("crowded", "warn", Qm, `${am} px from ${xm.label}, under ${Om.b.minGap} px`))
              }
            for (const nm of cm) {
              nm.size < Om.b.minText && Km.push({
                rule: "small-text",
                severity: "warn",
                label: nm.label,
                id: null,
                detail: `${nm.size} px text, under ${Om.b.minText} px`
              });
              for (const mm of Xm) {
                const xm = nm.lines.some((xm => Ym(xm, mm) > 1));
                !nm.within.includes(mm.id) && xm && ym("text-over-target", "warn", mm, `${nm.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Km
          }(bm, rm);
        let sm = `<svg width="${om}" height="${Sm}" style="position:absolute;inset:0">`;
        if (rm) {
          for (const xm of [0, om]) sm += `<circle cx="${xm}" cy="${Sm}" r="${Om.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const mm = nm(om, Sm);
          sm += `<rect x="${mm.x}" y="${mm.y}" width="${mm.w}" height="${mm.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        xm.innerHTML = `${sm}</svg>`;
        for (const Qm of Tm) {
          const mm = km[cm(Qm.id, dm)],
            am = document.createElement("div");
          am.style.cssText = `position:absolute;left:${Qm.x}px;top:${Qm.y}px;width:${Qm.w}px;height:${Qm.h}px;box-sizing:border-box;border:2px solid ${mm}`;
          const Xm = document.createElement("span");
          Xm.textContent = `${Qm.w}\xd7${Qm.h}`, Xm.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${mm};color:#000`, am.append(Xm), xm.append(am)
        }
        const Gm = dm.filter((mm => "error" === mm.severity)),
          fm = dm.filter((mm => "warn" === mm.severity)),
          hm = Tm.map((mm => Math.min(mm.w, mm.h))),
          Um = `touch audit ${om}\xd7${Sm}${rm?", game HUD":""}: ${Tm.length} targets${hm.length>0?`, smallest ${Math.min(...hm)} px`:""}, ${Gm.length} errors, ${fm.length} warnings`;
        Qm.textContent = [Um, ...[...Gm, ...fm].map((mm => `${mm.severity} ${mm.rule}: ${mm.label}: ${mm.detail}`)), ...bm.underOverlay.map((mm => `left out: ${mm}`)), "targets:", ...Tm.map((mm => `${mm.label} ${mm.w}\xd7${mm.h} at ${mm.x},${mm.y}${mm.frequent?" (frequent)":""}`))].join("\n"), Um !== Km && (Km = Um, (0, Zm.j)("touch", Um))
      };
      om(), setInterval(om, 2e3)
    }
  },
  8308: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = {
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