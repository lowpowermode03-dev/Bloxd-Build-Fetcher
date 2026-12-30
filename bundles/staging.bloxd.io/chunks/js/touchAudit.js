export const id = 81;
export const ids = [81];
export const modules = {
  8280: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startTouchAudit: () => Ew
    });
    var sw = xw(14),
      Kw = xw(1688),
      ow = xw(8284);

    function vw(ww, dw) {
      return {
        x: Math.round(.3 * ww),
        y: Math.round(.2 * dw),
        w: Math.round(.4 * ww),
        h: Math.round(.55 * dw)
      }
    }

    function Ow(ww, dw) {
      const xw = Math.max(ww.x - (dw.x + dw.w), dw.x - (ww.x + ww.w), 0),
        sw = Math.max(ww.y - (dw.y + dw.h), dw.y - (ww.y + ww.h), 0);
      return Math.hypot(xw, sw)
    }

    function Ww(ww, dw) {
      const xw = Math.min(ww.x + ww.w, dw.x + dw.w) - Math.max(ww.x, dw.x),
        sw = Math.min(ww.y + ww.h, dw.y + dw.h) - Math.max(ww.y, dw.y);
      return xw > 0 && sw > 0 ? xw * sw : 0
    }

    function Sw(ww, dw) {
      let xw = "ok";
      for (const sw of dw)
        if (sw.id === ww) {
          if ("error" === sw.severity) return "error";
          xw = "warn"
        } return xw
    }
    var Cw = xw(3009);
    const Hw = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      bw = ".TouchKeyHit.CanvasZone",
      mw = ".JumpKey, .CrouchKey, .TouchActionKey",
      Dw = "touchAuditLayer",
      Yw = `#${Dw}, .HudPreviewInGameUi`;

    function tw(ww) {
      var dw, xw;
      const sw = [...ww.classList].slice(0, 2).map((ww => `.${ww}`)).join(""),
        Kw = (null !== (dw = null !== (xw = ww.getAttribute("aria-label")) && void 0 !== xw ? xw : ww.textContent) && void 0 !== dw ? dw : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ww.tagName.toLowerCase()}${sw}${Kw?` "${Kw}"`:""}`
    }

    function Mw(ww) {
      const dw = Math.round(ww.left),
        xw = Math.round(ww.top);
      return {
        x: dw,
        y: xw,
        w: Math.round(ww.right) - dw,
        h: Math.round(ww.bottom) - xw
      }
    }

    function nw(ww, dw, xw) {
      if (!(0, Cw.e)(ww)) return null;
      const sw = ww.getBoundingClientRect(),
        Kw = sw.right <= 0 || sw.bottom <= 0 || sw.left >= dw || sw.top >= xw;
      return sw.width < 1 || sw.height < 1 || Kw ? null : function(ww, dw) {
        const xw = {
          left: dw.left,
          top: dw.top,
          right: dw.right,
          bottom: dw.bottom
        };
        for (let sw = ww.parentElement; sw && sw !== document.body; sw = sw.parentElement) {
          const ww = getComputedStyle(sw);
          if ("visible" === ww.overflowX && "visible" === ww.overflowY) continue;
          const Kw = sw.getBoundingClientRect();
          if ("auto" !== ww.overflowX && "scroll" !== ww.overflowX && "auto" !== ww.overflowY && "scroll" !== ww.overflowY) {
            if (xw.left = Math.max(xw.left, Kw.left), xw.top = Math.max(xw.top, Kw.top), xw.right = Math.min(xw.right, Kw.right), xw.bottom = Math.min(xw.bottom, Kw.bottom), xw.right - xw.left < 1 || xw.bottom - xw.top < 1) return null
          } else if (dw.left < Kw.left - 1 || dw.top < Kw.top - 1 || dw.right > Kw.right + 1 || dw.bottom > Kw.bottom + 1) return null
        }
        return xw
      }(ww, sw)
    }

    function Vw(ww, dw, xw) {
      return document.elementFromPoint(Math.min(dw - 1, Math.max(0, ww.x + ww.w / 2)), Math.min(xw - 1, Math.max(0, ww.y + ww.h / 2)))
    }

    function Iw(ww, dw, xw, sw) {
      for (let Kw = ww; Kw && !Kw.contains(dw); Kw = Kw.parentElement) {
        if ("none" === getComputedStyle(Kw).pointerEvents) continue;
        const ww = Kw.getBoundingClientRect();
        if (ww.width * ww.height > xw * sw * .5) return !0
      }
      return !1
    }

    function Nw(ww) {
      const dw = document.createRange(),
        xw = [];
      for (const Kw of ww.childNodes) {
        var sw;
        if (Kw.nodeType === Node.TEXT_NODE && null !== (sw = Kw.textContent) && void 0 !== sw && sw.trim()) {
          dw.selectNodeContents(Kw);
          for (const ww of dw.getClientRects()) ww.width >= 1 && ww.height >= 1 && xw.push(Mw(ww))
        }
      }
      return xw
    }
    var Pw = xw(2482);
    const yw = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Ew() {
      const ww = document.createElement("div");
      ww.id = Dw, ww.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const dw = document.createElement("div"),
        xw = document.createElement("pre");
      xw.id = "touchAuditReport", xw.style.cssText = "position:fixed;left:-10000px;top:0", ww.append(dw, xw), document.body.append(ww);
      let Cw = "";
      (0, Pw.g)("touch", (() => xw.textContent));
      const Ew = () => {
        const ww = !(0, Kw.F)(),
          Dw = function(ww) {
            const dw = window.innerWidth,
              xw = window.innerHeight,
              sw = new Set(document.querySelectorAll(Hw)),
              Kw = [],
              ow = [];
            for (const Hw of document.body.querySelectorAll("*")) {
              if (Hw.closest(Yw)) continue;
              if ([...Hw.childNodes].some((ww => {
                  var dw;
                  return ww.nodeType === Node.TEXT_NODE && (null === (dw = ww.textContent) || void 0 === dw ? void 0 : dw.trim())
                })) && !Hw.closest("input, textarea, select") && ow.push(Hw), Hw.matches(bw)) {
                Kw.push(Hw);
                continue
              }
              const ww = getComputedStyle(Hw);
              if ("none" === ww.pointerEvents) continue;
              const dw = "pointer" === ww.cursor && (null === Hw.parentElement || "pointer" !== getComputedStyle(Hw.parentElement).cursor);
              (sw.has(Hw) || dw) && Kw.push(Hw)
            }
            const vw = [],
              Ow = [],
              Ww = new Map,
              Sw = new Map;
            for (const Hw of Kw) {
              const sw = nw(Hw, dw, xw);
              if (!sw) continue;
              const ow = Mw(sw),
                Cw = Vw(ow, dw, xw);
              let Dw = null;
              const Yw = Hw.matches(bw) && Cw instanceof HTMLCanvasElement;
              if (Cw && !Hw.contains(Cw) && !Yw) {
                const sw = Kw.find((ww => ww !== Hw && ww.contains(Cw) && !ww.contains(Hw)));
                if (ww && !sw || Iw(Cw, Hw, dw, xw)) {
                  Ow.push(`${tw(Hw)} under ${tw(Cw)}`);
                  continue
                }
                Dw = tw(null !== sw && void 0 !== sw ? sw : Cw)
              }
              let Nw = Sw.get(Hw.parentElement);
              void 0 === Nw && (Nw = Sw.size, Sw.set(Hw.parentElement, Nw)), Ww.set(Hw, vw.length), vw.push({
                id: vw.length,
                label: tw(Hw),
                ...ow,
                frequent: Hw.matches(mw),
                parent: Nw,
                ancestors: [],
                coveredBy: Dw
              })
            }
            for (const [Hw, bw] of Ww)
              for (let ww = Hw.parentElement; ww; ww = ww.parentElement) {
                const dw = Ww.get(ww);
                void 0 !== dw && vw[bw].ancestors.push(dw)
              }
            const Cw = [];
            for (const Hw of ow) {
              if (!nw(Hw, dw, xw)) continue;
              const ww = Nw(Hw);
              if (0 === ww.length) continue;
              const sw = Vw(ww[0], dw, xw);
              if (sw && !Hw.contains(sw) && !(sw instanceof HTMLCanvasElement) && Iw(sw, Hw, dw, xw)) continue;
              const Kw = [];
              for (let dw = Hw; dw; dw = dw.parentElement) {
                const ww = Ww.get(dw);
                void 0 !== ww && Kw.push(ww)
              }
              const ow = "currentCSSZoom" in Hw ? Hw.currentCSSZoom : 1,
                vw = Math.round(parseFloat(getComputedStyle(Hw).fontSize) * ow * 10) / 10;
              Cw.push({
                label: tw(Hw),
                size: vw,
                lines: ww,
                within: Kw
              })
            }
            return {
              vw: dw,
              vh: xw,
              targets: vw,
              texts: Cw,
              underOverlay: Ow
            }
          }(ww),
          {
            vw: Ew,
            vh: fw,
            targets: Jw
          } = Dw,
          pw = "inGame" === sw.c.get("gameState") && !ww && Ew > fw,
          Tw = function(ww, dw) {
            let {
              vw: xw,
              vh: sw,
              targets: Kw,
              texts: Sw
            } = ww;
            const Cw = [],
              Hw = (ww, dw, xw, sw) => {
                Cw.push({
                  rule: ww,
                  severity: dw,
                  label: xw.label,
                  id: xw.id,
                  detail: sw
                })
              },
              bw = vw(xw, sw);
            for (const vw of Kw) {
              const ww = Math.min(vw.w, vw.h);
              if ((vw.x < -1 || vw.y < -1 || vw.x + vw.w > xw + 1 || vw.y + vw.h > sw + 1) && Hw("off-screen", "error", vw, `${vw.w}\xd7${vw.h} at ${vw.x},${vw.y} runs off the ${xw}\xd7${sw} screen`), null !== vw.coveredBy && Hw("covered", "error", vw, `a tap on its centre lands on ${vw.coveredBy}`), ww < ow.c.minTarget ? Hw("too-small", vw.ancestors.length > 0 ? "warn" : "error", vw, `${vw.w}\xd7${vw.h}, under ${ow.c.minTarget} px`) : vw.frequent && ww < ow.c.minFrequent && Hw("small-frequent", "warn", vw, `pressed constantly but ${vw.w}\xd7${vw.h}, under ${ow.c.minFrequent} px`), dw && vw.frequent) {
                const ww = vw.x + vw.w / 2,
                  dw = vw.y + vw.h / 2,
                  Kw = Math.min(Math.hypot(ww, sw - dw), Math.hypot(xw - ww, sw - dw));
                Kw > ow.c.reachPx && Hw("out-of-reach", "warn", vw, `centre ${Math.round(Kw)} px from the nearer thumb, beyond ${ow.c.reachPx} px`)
              }
              dw && Ww(vw, bw) > 0 && Hw("in-play-area", "warn", vw, "in the middle of the screen, where players look and tap to play")
            }
            for (let vw = 0; vw < Kw.length; vw++)
              for (let ww = vw + 1; ww < Kw.length; ww++) {
                const dw = Kw[vw],
                  xw = Kw[ww];
                if (dw.ancestors.includes(xw.id) || xw.ancestors.includes(dw.id)) continue;
                const sw = Math.round(Ow(dw, xw)),
                  Sw = dw.parent === xw.parent && (0 === sw || dw.w === xw.w && dw.h === xw.h);
                Ww(dw, xw) > 1 ? (Hw("overlap", "error", dw, `overlaps ${xw.label}: a tap there is ambiguous`), Hw("overlap", "error", xw, `overlaps ${dw.label}: a tap there is ambiguous`)) : !Sw && sw < ow.c.minGap && (Hw("crowded", "warn", dw, `${sw} px from ${xw.label}, under ${ow.c.minGap} px`), Hw("crowded", "warn", xw, `${sw} px from ${dw.label}, under ${ow.c.minGap} px`))
              }
            for (const vw of Sw) {
              vw.size < ow.c.minText && Cw.push({
                rule: "small-text",
                severity: "warn",
                label: vw.label,
                id: null,
                detail: `${vw.size} px text, under ${ow.c.minText} px`
              });
              for (const ww of Kw) {
                const dw = vw.lines.some((dw => Ww(dw, ww) > 1));
                !vw.within.includes(ww.id) && dw && Hw("text-over-target", "warn", ww, `${vw.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Cw
          }(Dw, pw);
        let Uw = `<svg width="${Ew}" height="${fw}" style="position:absolute;inset:0">`;
        if (pw) {
          for (const dw of [0, Ew]) Uw += `<circle cx="${dw}" cy="${fw}" r="${ow.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ww = vw(Ew, fw);
          Uw += `<rect x="${ww.x}" y="${ww.y}" width="${ww.w}" height="${ww.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        dw.innerHTML = `${Uw}</svg>`;
        for (const xw of Jw) {
          const ww = yw[Sw(xw.id, Tw)],
            sw = document.createElement("div");
          sw.style.cssText = `position:absolute;left:${xw.x}px;top:${xw.y}px;width:${xw.w}px;height:${xw.h}px;box-sizing:border-box;border:2px solid ${ww}`;
          const Kw = document.createElement("span");
          Kw.textContent = `${xw.w}\xd7${xw.h}`, Kw.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ww};color:#000`, sw.append(Kw), dw.append(sw)
        }
        const iw = Tw.filter((ww => "error" === ww.severity)),
          aw = Tw.filter((ww => "warn" === ww.severity)),
          Aw = Jw.map((ww => Math.min(ww.w, ww.h))),
          jw = `touch audit ${Ew}\xd7${fw}${pw?", game HUD":""}: ${Jw.length} targets${Aw.length>0?`, smallest ${Math.min(...Aw)} px`:""}, ${iw.length} errors, ${aw.length} warnings`;
        xw.textContent = [jw, ...[...iw, ...aw].map((ww => `${ww.severity} ${ww.rule}: ${ww.label}: ${ww.detail}`)), ...Dw.underOverlay.map((ww => `left out: ${ww}`)), "targets:", ...Jw.map((ww => `${ww.label} ${ww.w}\xd7${ww.h} at ${ww.x},${ww.y}${ww.frequent?" (frequent)":""}`))].join("\n"), jw !== Cw && (Cw = jw, (0, Pw.h)("touch", jw))
      };
      Ew(), setInterval(Ew, 2e3)
    }
  },
  8284: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);