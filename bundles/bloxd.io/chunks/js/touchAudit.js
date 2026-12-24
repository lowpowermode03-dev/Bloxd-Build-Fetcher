export const id = 80;
export const ids = [80];
export const modules = {
  7887: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startTouchAudit: () => qi
    });
    var ei = Ui(22),
      Ri = Ui(1598),
      Wi = Ui(7894);

    function mi(ii, ui) {
      return {
        x: Math.round(.3 * ii),
        y: Math.round(.2 * ui),
        w: Math.round(.4 * ii),
        h: Math.round(.55 * ui)
      }
    }

    function li(ii, ui) {
      const Ui = Math.max(ii.x - (ui.x + ui.w), ui.x - (ii.x + ii.w), 0),
        ei = Math.max(ii.y - (ui.y + ui.h), ui.y - (ii.y + ii.h), 0);
      return Math.hypot(Ui, ei)
    }

    function Gi(ii, ui) {
      const Ui = Math.min(ii.x + ii.w, ui.x + ui.w) - Math.max(ii.x, ui.x),
        ei = Math.min(ii.y + ii.h, ui.y + ui.h) - Math.max(ii.y, ui.y);
      return Ui > 0 && ei > 0 ? Ui * ei : 0
    }

    function Ii(ii, ui) {
      let Ui = "ok";
      for (const ei of ui)
        if (ei.id === ii) {
          if ("error" === ei.severity) return "error";
          Ui = "warn"
        } return Ui
    }
    var vi = Ui(2795);
    const Si = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Pi = ".TouchKeyHit.CanvasZone",
      Di = ".JumpKey, .CrouchKey, .TouchActionKey",
      Zi = "touchAuditLayer",
      Xi = `#${Zi}, .HudPreviewInGameUi`;

    function Qi(ii) {
      var ui, Ui;
      const ei = [...ii.classList].slice(0, 2).map((ii => `.${ii}`)).join(""),
        Ri = (null !== (ui = null !== (Ui = ii.getAttribute("aria-label")) && void 0 !== Ui ? Ui : ii.textContent) && void 0 !== ui ? ui : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ii.tagName.toLowerCase()}${ei}${Ri?` "${Ri}"`:""}`
    }

    function zi(ii) {
      const ui = Math.round(ii.left),
        Ui = Math.round(ii.top);
      return {
        x: ui,
        y: Ui,
        w: Math.round(ii.right) - ui,
        h: Math.round(ii.bottom) - Ui
      }
    }

    function Yi(ii, ui, Ui) {
      if (!(0, vi.e)(ii)) return null;
      const ei = ii.getBoundingClientRect(),
        Ri = ei.right <= 0 || ei.bottom <= 0 || ei.left >= ui || ei.top >= Ui;
      return ei.width < 1 || ei.height < 1 || Ri ? null : function(ii, ui) {
        const Ui = {
          left: ui.left,
          top: ui.top,
          right: ui.right,
          bottom: ui.bottom
        };
        for (let ei = ii.parentElement; ei && ei !== document.body; ei = ei.parentElement) {
          const ii = getComputedStyle(ei);
          if ("visible" === ii.overflowX && "visible" === ii.overflowY) continue;
          const Ri = ei.getBoundingClientRect();
          if ("auto" !== ii.overflowX && "scroll" !== ii.overflowX && "auto" !== ii.overflowY && "scroll" !== ii.overflowY) {
            if (Ui.left = Math.max(Ui.left, Ri.left), Ui.top = Math.max(Ui.top, Ri.top), Ui.right = Math.min(Ui.right, Ri.right), Ui.bottom = Math.min(Ui.bottom, Ri.bottom), Ui.right - Ui.left < 1 || Ui.bottom - Ui.top < 1) return null
          } else if (ui.left < Ri.left - 1 || ui.top < Ri.top - 1 || ui.right > Ri.right + 1 || ui.bottom > Ri.bottom + 1) return null
        }
        return Ui
      }(ii, ei)
    }

    function di(ii, ui, Ui) {
      return document.elementFromPoint(Math.min(ui - 1, Math.max(0, ii.x + ii.w / 2)), Math.min(Ui - 1, Math.max(0, ii.y + ii.h / 2)))
    }

    function si(ii, ui, Ui, ei) {
      for (let Ri = ii; Ri && !Ri.contains(ui); Ri = Ri.parentElement) {
        if ("none" === getComputedStyle(Ri).pointerEvents) continue;
        const ii = Ri.getBoundingClientRect();
        if (ii.width * ii.height > Ui * ei * .5) return !0
      }
      return !1
    }

    function Oi(ii) {
      const ui = document.createRange(),
        Ui = [];
      for (const Ri of ii.childNodes) {
        var ei;
        if (Ri.nodeType === Node.TEXT_NODE && null !== (ei = Ri.textContent) && void 0 !== ei && ei.trim()) {
          ui.selectNodeContents(Ri);
          for (const ii of ui.getClientRects()) ii.width >= 1 && ii.height >= 1 && Ui.push(zi(ii))
        }
      }
      return Ui
    }
    var ti = Ui(1653);
    const Ti = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function qi() {
      const ii = document.createElement("div");
      ii.id = Zi, ii.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const ui = document.createElement("div"),
        Ui = document.createElement("pre");
      Ui.id = "touchAuditReport", Ui.style.cssText = "position:fixed;left:-10000px;top:0", ii.append(ui, Ui), document.body.append(ii);
      let vi = "";
      (0, ti.l)("touch", (() => Ui.textContent));
      const qi = () => {
        const ii = !(0, Ri.E)(),
          Zi = function(ii) {
            const ui = window.innerWidth,
              Ui = window.innerHeight,
              ei = new Set(document.querySelectorAll(Si)),
              Ri = [],
              Wi = [];
            for (const Si of document.body.querySelectorAll("*")) {
              if (Si.closest(Xi)) continue;
              if ([...Si.childNodes].some((ii => {
                  var ui;
                  return ii.nodeType === Node.TEXT_NODE && (null === (ui = ii.textContent) || void 0 === ui ? void 0 : ui.trim())
                })) && !Si.closest("input, textarea, select") && Wi.push(Si), Si.matches(Pi)) {
                Ri.push(Si);
                continue
              }
              const ii = getComputedStyle(Si);
              if ("none" === ii.pointerEvents) continue;
              const ui = "pointer" === ii.cursor && (null === Si.parentElement || "pointer" !== getComputedStyle(Si.parentElement).cursor);
              (ei.has(Si) || ui) && Ri.push(Si)
            }
            const mi = [],
              li = [],
              Gi = new Map,
              Ii = new Map;
            for (const Si of Ri) {
              const ei = Yi(Si, ui, Ui);
              if (!ei) continue;
              const Wi = zi(ei),
                vi = di(Wi, ui, Ui);
              let Zi = null;
              const Xi = Si.matches(Pi) && vi instanceof HTMLCanvasElement;
              if (vi && !Si.contains(vi) && !Xi) {
                const ei = Ri.find((ii => ii !== Si && ii.contains(vi) && !ii.contains(Si)));
                if (ii && !ei || si(vi, Si, ui, Ui)) {
                  li.push(`${Qi(Si)} under ${Qi(vi)}`);
                  continue
                }
                Zi = Qi(null !== ei && void 0 !== ei ? ei : vi)
              }
              let Oi = Ii.get(Si.parentElement);
              void 0 === Oi && (Oi = Ii.size, Ii.set(Si.parentElement, Oi)), Gi.set(Si, mi.length), mi.push({
                id: mi.length,
                label: Qi(Si),
                ...Wi,
                frequent: Si.matches(Di),
                parent: Oi,
                ancestors: [],
                coveredBy: Zi
              })
            }
            for (const [Si, Pi] of Gi)
              for (let ii = Si.parentElement; ii; ii = ii.parentElement) {
                const ui = Gi.get(ii);
                void 0 !== ui && mi[Pi].ancestors.push(ui)
              }
            const vi = [];
            for (const Si of Wi) {
              if (!Yi(Si, ui, Ui)) continue;
              const ii = Oi(Si);
              if (0 === ii.length) continue;
              const ei = di(ii[0], ui, Ui);
              if (ei && !Si.contains(ei) && !(ei instanceof HTMLCanvasElement) && si(ei, Si, ui, Ui)) continue;
              const Ri = [];
              for (let ui = Si; ui; ui = ui.parentElement) {
                const ii = Gi.get(ui);
                void 0 !== ii && Ri.push(ii)
              }
              const Wi = "currentCSSZoom" in Si ? Si.currentCSSZoom : 1,
                mi = Math.round(parseFloat(getComputedStyle(Si).fontSize) * Wi * 10) / 10;
              vi.push({
                label: Qi(Si),
                size: mi,
                lines: ii,
                within: Ri
              })
            }
            return {
              vw: ui,
              vh: Ui,
              targets: mi,
              texts: vi,
              underOverlay: li
            }
          }(ii),
          {
            vw: qi,
            vh: gi,
            targets: ri
          } = Zi,
          ki = "inGame" === ei.c.get("gameState") && !ii && qi > gi,
          ji = function(ii, ui) {
            let {
              vw: Ui,
              vh: ei,
              targets: Ri,
              texts: Ii
            } = ii;
            const vi = [],
              Si = (ii, ui, Ui, ei) => {
                vi.push({
                  rule: ii,
                  severity: ui,
                  label: Ui.label,
                  id: Ui.id,
                  detail: ei
                })
              },
              Pi = mi(Ui, ei);
            for (const mi of Ri) {
              const ii = Math.min(mi.w, mi.h);
              if ((mi.x < -1 || mi.y < -1 || mi.x + mi.w > Ui + 1 || mi.y + mi.h > ei + 1) && Si("off-screen", "error", mi, `${mi.w}\xd7${mi.h} at ${mi.x},${mi.y} runs off the ${Ui}\xd7${ei} screen`), null !== mi.coveredBy && Si("covered", "error", mi, `a tap on its centre lands on ${mi.coveredBy}`), ii < Wi.b.minTarget ? Si("too-small", mi.ancestors.length > 0 ? "warn" : "error", mi, `${mi.w}\xd7${mi.h}, under ${Wi.b.minTarget} px`) : mi.frequent && ii < Wi.b.minFrequent && Si("small-frequent", "warn", mi, `pressed constantly but ${mi.w}\xd7${mi.h}, under ${Wi.b.minFrequent} px`), ui && mi.frequent) {
                const ii = mi.x + mi.w / 2,
                  ui = mi.y + mi.h / 2,
                  Ri = Math.min(Math.hypot(ii, ei - ui), Math.hypot(Ui - ii, ei - ui));
                Ri > Wi.b.reachPx && Si("out-of-reach", "warn", mi, `centre ${Math.round(Ri)} px from the nearer thumb, beyond ${Wi.b.reachPx} px`)
              }
              ui && Gi(mi, Pi) > 0 && Si("in-play-area", "warn", mi, "in the middle of the screen, where players look and tap to play")
            }
            for (let mi = 0; mi < Ri.length; mi++)
              for (let ii = mi + 1; ii < Ri.length; ii++) {
                const ui = Ri[mi],
                  Ui = Ri[ii];
                if (ui.ancestors.includes(Ui.id) || Ui.ancestors.includes(ui.id)) continue;
                const ei = Math.round(li(ui, Ui)),
                  Ii = ui.parent === Ui.parent && (0 === ei || ui.w === Ui.w && ui.h === Ui.h);
                Gi(ui, Ui) > 1 ? (Si("overlap", "error", ui, `overlaps ${Ui.label}: a tap there is ambiguous`), Si("overlap", "error", Ui, `overlaps ${ui.label}: a tap there is ambiguous`)) : !Ii && ei < Wi.b.minGap && (Si("crowded", "warn", ui, `${ei} px from ${Ui.label}, under ${Wi.b.minGap} px`), Si("crowded", "warn", Ui, `${ei} px from ${ui.label}, under ${Wi.b.minGap} px`))
              }
            for (const mi of Ii) {
              mi.size < Wi.b.minText && vi.push({
                rule: "small-text",
                severity: "warn",
                label: mi.label,
                id: null,
                detail: `${mi.size} px text, under ${Wi.b.minText} px`
              });
              for (const ii of Ri) {
                const ui = mi.lines.some((ui => Gi(ui, ii) > 1));
                !mi.within.includes(ii.id) && ui && Si("text-over-target", "warn", ii, `${mi.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return vi
          }(Zi, ki);
        let ni = `<svg width="${qi}" height="${gi}" style="position:absolute;inset:0">`;
        if (ki) {
          for (const ui of [0, qi]) ni += `<circle cx="${ui}" cy="${gi}" r="${Wi.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ii = mi(qi, gi);
          ni += `<rect x="${ii.x}" y="${ii.y}" width="${ii.w}" height="${ii.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        ui.innerHTML = `${ni}</svg>`;
        for (const Ui of ri) {
          const ii = Ti[Ii(Ui.id, ji)],
            ei = document.createElement("div");
          ei.style.cssText = `position:absolute;left:${Ui.x}px;top:${Ui.y}px;width:${Ui.w}px;height:${Ui.h}px;box-sizing:border-box;border:2px solid ${ii}`;
          const Ri = document.createElement("span");
          Ri.textContent = `${Ui.w}\xd7${Ui.h}`, Ri.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ii};color:#000`, ei.append(Ri), ui.append(ei)
        }
        const Vi = ji.filter((ii => "error" === ii.severity)),
          Hi = ji.filter((ii => "warn" === ii.severity)),
          Ei = ri.map((ii => Math.min(ii.w, ii.h))),
          fi = `touch audit ${qi}\xd7${gi}${ki?", game HUD":""}: ${ri.length} targets${Ei.length>0?`, smallest ${Math.min(...Ei)} px`:""}, ${Vi.length} errors, ${Hi.length} warnings`;
        Ui.textContent = [fi, ...[...Vi, ...Hi].map((ii => `${ii.severity} ${ii.rule}: ${ii.label}: ${ii.detail}`)), ...Zi.underOverlay.map((ii => `left out: ${ii}`)), "targets:", ...ri.map((ii => `${ii.label} ${ii.w}\xd7${ii.h} at ${ii.x},${ii.y}${ii.frequent?" (frequent)":""}`))].join("\n"), fi !== vi && (vi = fi, (0, ti.m)("touch", fi))
      };
      qi(), setInterval(qi, 2e3)
    }
  },
  7894: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);