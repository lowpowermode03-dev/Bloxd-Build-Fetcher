export const id = 80;
export const ids = [80];
export const modules = {
  7841: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startTouchAudit: () => Ot
    });
    var kt = Bt(13),
      St = Bt(1582),
      Nt = Bt(7846);

    function gt(tt, rt) {
      return {
        x: Math.round(.3 * tt),
        y: Math.round(.2 * rt),
        w: Math.round(.4 * tt),
        h: Math.round(.55 * rt)
      }
    }

    function Lt(tt, rt) {
      const Bt = Math.max(tt.x - (rt.x + rt.w), rt.x - (tt.x + tt.w), 0),
        kt = Math.max(tt.y - (rt.y + rt.h), rt.y - (tt.y + tt.h), 0);
      return Math.hypot(Bt, kt)
    }

    function Yt(tt, rt) {
      const Bt = Math.min(tt.x + tt.w, rt.x + rt.w) - Math.max(tt.x, rt.x),
        kt = Math.min(tt.y + tt.h, rt.y + rt.h) - Math.max(tt.y, rt.y);
      return Bt > 0 && kt > 0 ? Bt * kt : 0
    }

    function Dt(tt, rt) {
      let Bt = "ok";
      for (const kt of rt)
        if (kt.id === tt) {
          if ("error" === kt.severity) return "error";
          Bt = "warn"
        } return Bt
    }
    var dt = Bt(2771);
    const xt = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      nt = ".TouchKeyHit.CanvasZone",
      Ut = ".JumpKey, .CrouchKey, .TouchActionKey",
      Mt = "touchAuditLayer",
      it = `#${Mt}, .HudPreviewInGameUi`;

    function Wt(tt) {
      var rt, Bt;
      const kt = [...tt.classList].slice(0, 2).map((tt => `.${tt}`)).join(""),
        St = (null !== (rt = null !== (Bt = tt.getAttribute("aria-label")) && void 0 !== Bt ? Bt : tt.textContent) && void 0 !== rt ? rt : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${tt.tagName.toLowerCase()}${kt}${St?` "${St}"`:""}`
    }

    function ft(tt) {
      const rt = Math.round(tt.left),
        Bt = Math.round(tt.top);
      return {
        x: rt,
        y: Bt,
        w: Math.round(tt.right) - rt,
        h: Math.round(tt.bottom) - Bt
      }
    }

    function Kt(tt, rt, Bt) {
      if (!(0, dt.e)(tt)) return null;
      const kt = tt.getBoundingClientRect(),
        St = kt.right <= 0 || kt.bottom <= 0 || kt.left >= rt || kt.top >= Bt;
      return kt.width < 1 || kt.height < 1 || St ? null : function(tt, rt) {
        const Bt = {
          left: rt.left,
          top: rt.top,
          right: rt.right,
          bottom: rt.bottom
        };
        for (let kt = tt.parentElement; kt && kt !== document.body; kt = kt.parentElement) {
          const tt = getComputedStyle(kt);
          if ("visible" === tt.overflowX && "visible" === tt.overflowY) continue;
          const St = kt.getBoundingClientRect();
          if ("auto" !== tt.overflowX && "scroll" !== tt.overflowX && "auto" !== tt.overflowY && "scroll" !== tt.overflowY) {
            if (Bt.left = Math.max(Bt.left, St.left), Bt.top = Math.max(Bt.top, St.top), Bt.right = Math.min(Bt.right, St.right), Bt.bottom = Math.min(Bt.bottom, St.bottom), Bt.right - Bt.left < 1 || Bt.bottom - Bt.top < 1) return null
          } else if (rt.left < St.left - 1 || rt.top < St.top - 1 || rt.right > St.right + 1 || rt.bottom > St.bottom + 1) return null
        }
        return Bt
      }(tt, kt)
    }

    function Zt(tt, rt, Bt) {
      return document.elementFromPoint(Math.min(rt - 1, Math.max(0, tt.x + tt.w / 2)), Math.min(Bt - 1, Math.max(0, tt.y + tt.h / 2)))
    }

    function Xt(tt, rt, Bt, kt) {
      for (let St = tt; St && !St.contains(rt); St = St.parentElement) {
        if ("none" === getComputedStyle(St).pointerEvents) continue;
        const tt = St.getBoundingClientRect();
        if (tt.width * tt.height > Bt * kt * .5) return !0
      }
      return !1
    }

    function Qt(tt) {
      const rt = document.createRange(),
        Bt = [];
      for (const St of tt.childNodes) {
        var kt;
        if (St.nodeType === Node.TEXT_NODE && null !== (kt = St.textContent) && void 0 !== kt && kt.trim()) {
          rt.selectNodeContents(St);
          for (const tt of rt.getClientRects()) tt.width >= 1 && tt.height >= 1 && Bt.push(ft(tt))
        }
      }
      return Bt
    }
    var wt = Bt(1652);
    const ht = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Ot() {
      const tt = document.createElement("div");
      tt.id = Mt, tt.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const rt = document.createElement("div"),
        Bt = document.createElement("pre");
      Bt.id = "touchAuditReport", Bt.style.cssText = "position:fixed;left:-10000px;top:0", tt.append(rt, Bt), document.body.append(tt);
      let dt = "";
      (0, wt.i)("touch", (() => Bt.textContent));
      const Ot = () => {
        const tt = !(0, St.D)(),
          Mt = function(tt) {
            const rt = window.innerWidth,
              Bt = window.innerHeight,
              kt = new Set(document.querySelectorAll(xt)),
              St = [],
              Nt = [];
            for (const xt of document.body.querySelectorAll("*")) {
              if (xt.closest(it)) continue;
              if ([...xt.childNodes].some((tt => {
                  var rt;
                  return tt.nodeType === Node.TEXT_NODE && (null === (rt = tt.textContent) || void 0 === rt ? void 0 : rt.trim())
                })) && !xt.closest("input, textarea, select") && Nt.push(xt), xt.matches(nt)) {
                St.push(xt);
                continue
              }
              const tt = getComputedStyle(xt);
              if ("none" === tt.pointerEvents) continue;
              const rt = "pointer" === tt.cursor && (null === xt.parentElement || "pointer" !== getComputedStyle(xt.parentElement).cursor);
              (kt.has(xt) || rt) && St.push(xt)
            }
            const gt = [],
              Lt = [],
              Yt = new Map,
              Dt = new Map;
            for (const xt of St) {
              const kt = Kt(xt, rt, Bt);
              if (!kt) continue;
              const Nt = ft(kt),
                dt = Zt(Nt, rt, Bt);
              let Mt = null;
              const it = xt.matches(nt) && dt instanceof HTMLCanvasElement;
              if (dt && !xt.contains(dt) && !it) {
                const kt = St.find((tt => tt !== xt && tt.contains(dt) && !tt.contains(xt)));
                if (tt && !kt || Xt(dt, xt, rt, Bt)) {
                  Lt.push(`${Wt(xt)} under ${Wt(dt)}`);
                  continue
                }
                Mt = Wt(null !== kt && void 0 !== kt ? kt : dt)
              }
              let Qt = Dt.get(xt.parentElement);
              void 0 === Qt && (Qt = Dt.size, Dt.set(xt.parentElement, Qt)), Yt.set(xt, gt.length), gt.push({
                id: gt.length,
                label: Wt(xt),
                ...Nt,
                frequent: xt.matches(Ut),
                parent: Qt,
                ancestors: [],
                coveredBy: Mt
              })
            }
            for (const [xt, nt] of Yt)
              for (let tt = xt.parentElement; tt; tt = tt.parentElement) {
                const rt = Yt.get(tt);
                void 0 !== rt && gt[nt].ancestors.push(rt)
              }
            const dt = [];
            for (const xt of Nt) {
              if (!Kt(xt, rt, Bt)) continue;
              const tt = Qt(xt);
              if (0 === tt.length) continue;
              const kt = Zt(tt[0], rt, Bt);
              if (kt && !xt.contains(kt) && !(kt instanceof HTMLCanvasElement) && Xt(kt, xt, rt, Bt)) continue;
              const St = [];
              for (let rt = xt; rt; rt = rt.parentElement) {
                const tt = Yt.get(rt);
                void 0 !== tt && St.push(tt)
              }
              const Nt = "currentCSSZoom" in xt ? xt.currentCSSZoom : 1,
                gt = Math.round(parseFloat(getComputedStyle(xt).fontSize) * Nt * 10) / 10;
              dt.push({
                label: Wt(xt),
                size: gt,
                lines: tt,
                within: St
              })
            }
            return {
              vw: rt,
              vh: Bt,
              targets: gt,
              texts: dt,
              underOverlay: Lt
            }
          }(tt),
          {
            vw: Ot,
            vh: jt,
            targets: Pt
          } = Mt,
          ct = "inGame" === kt.e.get("gameState") && !tt && Ot > jt,
          bt = function(tt, rt) {
            let {
              vw: Bt,
              vh: kt,
              targets: St,
              texts: Dt
            } = tt;
            const dt = [],
              xt = (tt, rt, Bt, kt) => {
                dt.push({
                  rule: tt,
                  severity: rt,
                  label: Bt.label,
                  id: Bt.id,
                  detail: kt
                })
              },
              nt = gt(Bt, kt);
            for (const gt of St) {
              const tt = Math.min(gt.w, gt.h);
              if ((gt.x < -1 || gt.y < -1 || gt.x + gt.w > Bt + 1 || gt.y + gt.h > kt + 1) && xt("off-screen", "error", gt, `${gt.w}\xd7${gt.h} at ${gt.x},${gt.y} runs off the ${Bt}\xd7${kt} screen`), null !== gt.coveredBy && xt("covered", "error", gt, `a tap on its centre lands on ${gt.coveredBy}`), tt < Nt.c.minTarget ? xt("too-small", gt.ancestors.length > 0 ? "warn" : "error", gt, `${gt.w}\xd7${gt.h}, under ${Nt.c.minTarget} px`) : gt.frequent && tt < Nt.c.minFrequent && xt("small-frequent", "warn", gt, `pressed constantly but ${gt.w}\xd7${gt.h}, under ${Nt.c.minFrequent} px`), rt && gt.frequent) {
                const tt = gt.x + gt.w / 2,
                  rt = gt.y + gt.h / 2,
                  St = Math.min(Math.hypot(tt, kt - rt), Math.hypot(Bt - tt, kt - rt));
                St > Nt.c.reachPx && xt("out-of-reach", "warn", gt, `centre ${Math.round(St)} px from the nearer thumb, beyond ${Nt.c.reachPx} px`)
              }
              rt && Yt(gt, nt) > 0 && xt("in-play-area", "warn", gt, "in the middle of the screen, where players look and tap to play")
            }
            for (let gt = 0; gt < St.length; gt++)
              for (let tt = gt + 1; tt < St.length; tt++) {
                const rt = St[gt],
                  Bt = St[tt];
                if (rt.ancestors.includes(Bt.id) || Bt.ancestors.includes(rt.id)) continue;
                const kt = Math.round(Lt(rt, Bt)),
                  Dt = rt.parent === Bt.parent && (0 === kt || rt.w === Bt.w && rt.h === Bt.h);
                Yt(rt, Bt) > 1 ? (xt("overlap", "error", rt, `overlaps ${Bt.label}: a tap there is ambiguous`), xt("overlap", "error", Bt, `overlaps ${rt.label}: a tap there is ambiguous`)) : !Dt && kt < Nt.c.minGap && (xt("crowded", "warn", rt, `${kt} px from ${Bt.label}, under ${Nt.c.minGap} px`), xt("crowded", "warn", Bt, `${kt} px from ${rt.label}, under ${Nt.c.minGap} px`))
              }
            for (const gt of Dt) {
              gt.size < Nt.c.minText && dt.push({
                rule: "small-text",
                severity: "warn",
                label: gt.label,
                id: null,
                detail: `${gt.size} px text, under ${Nt.c.minText} px`
              });
              for (const tt of St) {
                const rt = gt.lines.some((rt => Yt(rt, tt) > 1));
                !gt.within.includes(tt.id) && rt && xt("text-over-target", "warn", tt, `${gt.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return dt
          }(Mt, ct);
        let mt = `<svg width="${Ot}" height="${jt}" style="position:absolute;inset:0">`;
        if (ct) {
          for (const rt of [0, Ot]) mt += `<circle cx="${rt}" cy="${jt}" r="${Nt.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const tt = gt(Ot, jt);
          mt += `<rect x="${tt.x}" y="${tt.y}" width="${tt.w}" height="${tt.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        rt.innerHTML = `${mt}</svg>`;
        for (const Bt of Pt) {
          const tt = ht[Dt(Bt.id, bt)],
            kt = document.createElement("div");
          kt.style.cssText = `position:absolute;left:${Bt.x}px;top:${Bt.y}px;width:${Bt.w}px;height:${Bt.h}px;box-sizing:border-box;border:2px solid ${tt}`;
          const St = document.createElement("span");
          St.textContent = `${Bt.w}\xd7${Bt.h}`, St.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${tt};color:#000`, kt.append(St), rt.append(kt)
        }
        const yt = bt.filter((tt => "error" === tt.severity)),
          Ft = bt.filter((tt => "warn" === tt.severity)),
          pt = Pt.map((tt => Math.min(tt.w, tt.h))),
          st = `touch audit ${Ot}\xd7${jt}${ct?", game HUD":""}: ${Pt.length} targets${pt.length>0?`, smallest ${Math.min(...pt)} px`:""}, ${yt.length} errors, ${Ft.length} warnings`;
        Bt.textContent = [st, ...[...yt, ...Ft].map((tt => `${tt.severity} ${tt.rule}: ${tt.label}: ${tt.detail}`)), ...Mt.underOverlay.map((tt => `left out: ${tt}`)), "targets:", ...Pt.map((tt => `${tt.label} ${tt.w}\xd7${tt.h} at ${tt.x},${tt.y}${tt.frequent?" (frequent)":""}`))].join("\n"), st !== dt && (dt = st, (0, wt.l)("touch", st))
      };
      Ot(), setInterval(Ot, 2e3)
    }
  },
  7846: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);