export const id = 79;
export const ids = [79];
export const modules = {
  7608: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startTouchAudit: () => Lk
    });
    var Qk = Gk(19),
      hk = Gk(1542),
      ck = Gk(7614);

    function xk(kk, mk) {
      return {
        x: Math.round(.3 * kk),
        y: Math.round(.2 * mk),
        w: Math.round(.4 * kk),
        h: Math.round(.55 * mk)
      }
    }

    function Hk(kk, mk) {
      const Gk = Math.max(kk.x - (mk.x + mk.w), mk.x - (kk.x + kk.w), 0),
        Qk = Math.max(kk.y - (mk.y + mk.h), mk.y - (kk.y + kk.h), 0);
      return Math.hypot(Gk, Qk)
    }

    function Jk(kk, mk) {
      const Gk = Math.min(kk.x + kk.w, mk.x + mk.w) - Math.max(kk.x, mk.x),
        Qk = Math.min(kk.y + kk.h, mk.y + mk.h) - Math.max(kk.y, mk.y);
      return Gk > 0 && Qk > 0 ? Gk * Qk : 0
    }

    function dk(kk, mk) {
      let Gk = "ok";
      for (const Qk of mk)
        if (Qk.id === kk) {
          if ("error" === Qk.severity) return "error";
          Gk = "warn"
        } return Gk
    }
    var Zk = Gk(2770);
    const jk = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Mk = ".TouchKeyHit.CanvasZone",
      nk = ".JumpKey, .CrouchKey, .TouchActionKey",
      ek = "touchAuditLayer",
      Xk = `#${ek}, .HudPreviewInGameUi`;

    function Uk(kk) {
      var mk, Gk;
      const Qk = [...kk.classList].slice(0, 2).map((kk => `.${kk}`)).join(""),
        hk = (null !== (mk = null !== (Gk = kk.getAttribute("aria-label")) && void 0 !== Gk ? Gk : kk.textContent) && void 0 !== mk ? mk : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${kk.tagName.toLowerCase()}${Qk}${hk?` "${hk}"`:""}`
    }

    function gk(kk) {
      const mk = Math.round(kk.left),
        Gk = Math.round(kk.top);
      return {
        x: mk,
        y: Gk,
        w: Math.round(kk.right) - mk,
        h: Math.round(kk.bottom) - Gk
      }
    }

    function lk(kk, mk, Gk) {
      if (!(0, Zk.c)(kk)) return null;
      const Qk = kk.getBoundingClientRect(),
        hk = Qk.right <= 0 || Qk.bottom <= 0 || Qk.left >= mk || Qk.top >= Gk;
      return Qk.width < 1 || Qk.height < 1 || hk ? null : function(kk, mk) {
        const Gk = {
          left: mk.left,
          top: mk.top,
          right: mk.right,
          bottom: mk.bottom
        };
        for (let Qk = kk.parentElement; Qk && Qk !== document.body; Qk = Qk.parentElement) {
          const kk = getComputedStyle(Qk);
          if ("visible" === kk.overflowX && "visible" === kk.overflowY) continue;
          const hk = Qk.getBoundingClientRect();
          if ("auto" !== kk.overflowX && "scroll" !== kk.overflowX && "auto" !== kk.overflowY && "scroll" !== kk.overflowY) {
            if (Gk.left = Math.max(Gk.left, hk.left), Gk.top = Math.max(Gk.top, hk.top), Gk.right = Math.min(Gk.right, hk.right), Gk.bottom = Math.min(Gk.bottom, hk.bottom), Gk.right - Gk.left < 1 || Gk.bottom - Gk.top < 1) return null
          } else if (mk.left < hk.left - 1 || mk.top < hk.top - 1 || mk.right > hk.right + 1 || mk.bottom > hk.bottom + 1) return null
        }
        return Gk
      }(kk, Qk)
    }

    function pk(kk, mk, Gk) {
      return document.elementFromPoint(Math.min(mk - 1, Math.max(0, kk.x + kk.w / 2)), Math.min(Gk - 1, Math.max(0, kk.y + kk.h / 2)))
    }

    function qk(kk, mk, Gk, Qk) {
      for (let hk = kk; hk && !hk.contains(mk); hk = hk.parentElement) {
        if ("none" === getComputedStyle(hk).pointerEvents) continue;
        const kk = hk.getBoundingClientRect();
        if (kk.width * kk.height > Gk * Qk * .5) return !0
      }
      return !1
    }

    function Ck(kk) {
      const mk = document.createRange(),
        Gk = [];
      for (const hk of kk.childNodes) {
        var Qk;
        if (hk.nodeType === Node.TEXT_NODE && null !== (Qk = hk.textContent) && void 0 !== Qk && Qk.trim()) {
          mk.selectNodeContents(hk);
          for (const kk of mk.getClientRects()) kk.width >= 1 && kk.height >= 1 && Gk.push(gk(kk))
        }
      }
      return Gk
    }
    var Rk = Gk(1612);
    const Pk = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Lk() {
      const kk = document.createElement("div");
      kk.id = ek, kk.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const mk = document.createElement("div"),
        Gk = document.createElement("pre");
      Gk.id = "touchAuditReport", Gk.style.cssText = "position:fixed;left:-10000px;top:0", kk.append(mk, Gk), document.body.append(kk);
      let Zk = "";
      (0, Rk.j)("touch", (() => Gk.textContent));
      const Lk = () => {
        const kk = !(0, hk.F)(),
          ek = function(kk) {
            const mk = window.innerWidth,
              Gk = window.innerHeight,
              Qk = new Set(document.querySelectorAll(jk)),
              hk = [],
              ck = [];
            for (const jk of document.body.querySelectorAll("*")) {
              if (jk.closest(Xk)) continue;
              if ([...jk.childNodes].some((kk => {
                  var mk;
                  return kk.nodeType === Node.TEXT_NODE && (null === (mk = kk.textContent) || void 0 === mk ? void 0 : mk.trim())
                })) && !jk.closest("input, textarea, select") && ck.push(jk), jk.matches(Mk)) {
                hk.push(jk);
                continue
              }
              const kk = getComputedStyle(jk);
              if ("none" === kk.pointerEvents) continue;
              const mk = "pointer" === kk.cursor && (null === jk.parentElement || "pointer" !== getComputedStyle(jk.parentElement).cursor);
              (Qk.has(jk) || mk) && hk.push(jk)
            }
            const xk = [],
              Hk = [],
              Jk = new Map,
              dk = new Map;
            for (const jk of hk) {
              const Qk = lk(jk, mk, Gk);
              if (!Qk) continue;
              const ck = gk(Qk),
                Zk = pk(ck, mk, Gk);
              let ek = null;
              const Xk = jk.matches(Mk) && Zk instanceof HTMLCanvasElement;
              if (Zk && !jk.contains(Zk) && !Xk) {
                const Qk = hk.find((kk => kk !== jk && kk.contains(Zk) && !kk.contains(jk)));
                if (kk && !Qk || qk(Zk, jk, mk, Gk)) {
                  Hk.push(`${Uk(jk)} under ${Uk(Zk)}`);
                  continue
                }
                ek = Uk(null !== Qk && void 0 !== Qk ? Qk : Zk)
              }
              let Ck = dk.get(jk.parentElement);
              void 0 === Ck && (Ck = dk.size, dk.set(jk.parentElement, Ck)), Jk.set(jk, xk.length), xk.push({
                id: xk.length,
                label: Uk(jk),
                ...ck,
                frequent: jk.matches(nk),
                parent: Ck,
                ancestors: [],
                coveredBy: ek
              })
            }
            for (const [jk, Mk] of Jk)
              for (let kk = jk.parentElement; kk; kk = kk.parentElement) {
                const mk = Jk.get(kk);
                void 0 !== mk && xk[Mk].ancestors.push(mk)
              }
            const Zk = [];
            for (const jk of ck) {
              if (!lk(jk, mk, Gk)) continue;
              const kk = Ck(jk);
              if (0 === kk.length) continue;
              const Qk = pk(kk[0], mk, Gk);
              if (Qk && !jk.contains(Qk) && !(Qk instanceof HTMLCanvasElement) && qk(Qk, jk, mk, Gk)) continue;
              const hk = [];
              for (let mk = jk; mk; mk = mk.parentElement) {
                const kk = Jk.get(mk);
                void 0 !== kk && hk.push(kk)
              }
              const ck = "currentCSSZoom" in jk ? jk.currentCSSZoom : 1,
                xk = Math.round(parseFloat(getComputedStyle(jk).fontSize) * ck * 10) / 10;
              Zk.push({
                label: Uk(jk),
                size: xk,
                lines: kk,
                within: hk
              })
            }
            return {
              vw: mk,
              vh: Gk,
              targets: xk,
              texts: Zk,
              underOverlay: Hk
            }
          }(kk),
          {
            vw: Lk,
            vh: ik,
            targets: Ik
          } = ek,
          Tk = "inGame" === Qk.b.get("gameState") && !kk && Lk > ik,
          vk = function(kk, mk) {
            let {
              vw: Gk,
              vh: Qk,
              targets: hk,
              texts: dk
            } = kk;
            const Zk = [],
              jk = (kk, mk, Gk, Qk) => {
                Zk.push({
                  rule: kk,
                  severity: mk,
                  label: Gk.label,
                  id: Gk.id,
                  detail: Qk
                })
              },
              Mk = xk(Gk, Qk);
            for (const xk of hk) {
              const kk = Math.min(xk.w, xk.h);
              if ((xk.x < -1 || xk.y < -1 || xk.x + xk.w > Gk + 1 || xk.y + xk.h > Qk + 1) && jk("off-screen", "error", xk, `${xk.w}\xd7${xk.h} at ${xk.x},${xk.y} runs off the ${Gk}\xd7${Qk} screen`), null !== xk.coveredBy && jk("covered", "error", xk, `a tap on its centre lands on ${xk.coveredBy}`), kk < ck.c.minTarget ? jk("too-small", xk.ancestors.length > 0 ? "warn" : "error", xk, `${xk.w}\xd7${xk.h}, under ${ck.c.minTarget} px`) : xk.frequent && kk < ck.c.minFrequent && jk("small-frequent", "warn", xk, `pressed constantly but ${xk.w}\xd7${xk.h}, under ${ck.c.minFrequent} px`), mk && xk.frequent) {
                const kk = xk.x + xk.w / 2,
                  mk = xk.y + xk.h / 2,
                  hk = Math.min(Math.hypot(kk, Qk - mk), Math.hypot(Gk - kk, Qk - mk));
                hk > ck.c.reachPx && jk("out-of-reach", "warn", xk, `centre ${Math.round(hk)} px from the nearer thumb, beyond ${ck.c.reachPx} px`)
              }
              mk && Jk(xk, Mk) > 0 && jk("in-play-area", "warn", xk, "in the middle of the screen, where players look and tap to play")
            }
            for (let xk = 0; xk < hk.length; xk++)
              for (let kk = xk + 1; kk < hk.length; kk++) {
                const mk = hk[xk],
                  Gk = hk[kk];
                if (mk.ancestors.includes(Gk.id) || Gk.ancestors.includes(mk.id)) continue;
                const Qk = Math.round(Hk(mk, Gk)),
                  dk = mk.parent === Gk.parent && (0 === Qk || mk.w === Gk.w && mk.h === Gk.h);
                Jk(mk, Gk) > 1 ? (jk("overlap", "error", mk, `overlaps ${Gk.label}: a tap there is ambiguous`), jk("overlap", "error", Gk, `overlaps ${mk.label}: a tap there is ambiguous`)) : !dk && Qk < ck.c.minGap && (jk("crowded", "warn", mk, `${Qk} px from ${Gk.label}, under ${ck.c.minGap} px`), jk("crowded", "warn", Gk, `${Qk} px from ${mk.label}, under ${ck.c.minGap} px`))
              }
            for (const xk of dk) {
              xk.size < ck.c.minText && Zk.push({
                rule: "small-text",
                severity: "warn",
                label: xk.label,
                id: null,
                detail: `${xk.size} px text, under ${ck.c.minText} px`
              });
              for (const kk of hk) {
                const mk = xk.lines.some((mk => Jk(mk, kk) > 1));
                !xk.within.includes(kk.id) && mk && jk("text-over-target", "warn", kk, `${xk.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Zk
          }(ek, Tk);
        let Sk = `<svg width="${Lk}" height="${ik}" style="position:absolute;inset:0">`;
        if (Tk) {
          for (const mk of [0, Lk]) Sk += `<circle cx="${mk}" cy="${ik}" r="${ck.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const kk = xk(Lk, ik);
          Sk += `<rect x="${kk.x}" y="${kk.y}" width="${kk.w}" height="${kk.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        mk.innerHTML = `${Sk}</svg>`;
        for (const Gk of Ik) {
          const kk = Pk[dk(Gk.id, vk)],
            Qk = document.createElement("div");
          Qk.style.cssText = `position:absolute;left:${Gk.x}px;top:${Gk.y}px;width:${Gk.w}px;height:${Gk.h}px;box-sizing:border-box;border:2px solid ${kk}`;
          const hk = document.createElement("span");
          hk.textContent = `${Gk.w}\xd7${Gk.h}`, hk.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${kk};color:#000`, Qk.append(hk), mk.append(Qk)
        }
        const uk = vk.filter((kk => "error" === kk.severity)),
          Dk = vk.filter((kk => "warn" === kk.severity)),
          ak = Ik.map((kk => Math.min(kk.w, kk.h))),
          wk = `touch audit ${Lk}\xd7${ik}${Tk?", game HUD":""}: ${Ik.length} targets${ak.length>0?`, smallest ${Math.min(...ak)} px`:""}, ${uk.length} errors, ${Dk.length} warnings`;
        Gk.textContent = [wk, ...[...uk, ...Dk].map((kk => `${kk.severity} ${kk.rule}: ${kk.label}: ${kk.detail}`)), ...ek.underOverlay.map((kk => `left out: ${kk}`)), "targets:", ...Ik.map((kk => `${kk.label} ${kk.w}\xd7${kk.h} at ${kk.x},${kk.y}${kk.frequent?" (frequent)":""}`))].join("\n"), wk !== Zk && (Zk = wk, (0, Rk.m)("touch", wk))
      };
      Lk(), setInterval(Lk, 2e3)
    }
  },
  7614: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk
    });
    const Qk = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);