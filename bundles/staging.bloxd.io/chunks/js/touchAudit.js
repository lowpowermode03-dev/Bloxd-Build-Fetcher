export const id = 79;
export const ids = [79];
export const modules = {
  7616: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startTouchAudit: () => qF
    });
    var EF = yF(15),
      VF = yF(1591),
      UF = yF(7620);

    function ZF(FF, LF) {
      return {
        x: Math.round(.3 * FF),
        y: Math.round(.2 * LF),
        w: Math.round(.4 * FF),
        h: Math.round(.55 * LF)
      }
    }

    function pF(FF, LF) {
      const yF = Math.max(FF.x - (LF.x + LF.w), LF.x - (FF.x + FF.w), 0),
        EF = Math.max(FF.y - (LF.y + LF.h), LF.y - (FF.y + FF.h), 0);
      return Math.hypot(yF, EF)
    }

    function uF(FF, LF) {
      const yF = Math.min(FF.x + FF.w, LF.x + LF.w) - Math.max(FF.x, LF.x),
        EF = Math.min(FF.y + FF.h, LF.y + LF.h) - Math.max(FF.y, LF.y);
      return yF > 0 && EF > 0 ? yF * EF : 0
    }

    function HF(FF, LF) {
      let yF = "ok";
      for (const EF of LF)
        if (EF.id === FF) {
          if ("error" === EF.severity) return "error";
          yF = "warn"
        } return yF
    }
    var NF = yF(2801);
    const rF = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      AF = ".TouchKeyHit.CanvasZone",
      CF = ".JumpKey, .CrouchKey, .TouchActionKey",
      JF = "touchAuditLayer",
      GF = `#${JF}, .HudPreviewInGameUi`;

    function eF(FF) {
      var LF, yF;
      const EF = [...FF.classList].slice(0, 2).map((FF => `.${FF}`)).join(""),
        VF = (null !== (LF = null !== (yF = FF.getAttribute("aria-label")) && void 0 !== yF ? yF : FF.textContent) && void 0 !== LF ? LF : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${FF.tagName.toLowerCase()}${EF}${VF?` "${VF}"`:""}`
    }

    function bF(FF) {
      const LF = Math.round(FF.left),
        yF = Math.round(FF.top);
      return {
        x: LF,
        y: yF,
        w: Math.round(FF.right) - LF,
        h: Math.round(FF.bottom) - yF
      }
    }

    function vF(FF, LF, yF) {
      if (!(0, NF.d)(FF)) return null;
      const EF = FF.getBoundingClientRect(),
        VF = EF.right <= 0 || EF.bottom <= 0 || EF.left >= LF || EF.top >= yF;
      return EF.width < 1 || EF.height < 1 || VF ? null : function(FF, LF) {
        const yF = {
          left: LF.left,
          top: LF.top,
          right: LF.right,
          bottom: LF.bottom
        };
        for (let EF = FF.parentElement; EF && EF !== document.body; EF = EF.parentElement) {
          const FF = getComputedStyle(EF);
          if ("visible" === FF.overflowX && "visible" === FF.overflowY) continue;
          const VF = EF.getBoundingClientRect();
          if ("auto" !== FF.overflowX && "scroll" !== FF.overflowX && "auto" !== FF.overflowY && "scroll" !== FF.overflowY) {
            if (yF.left = Math.max(yF.left, VF.left), yF.top = Math.max(yF.top, VF.top), yF.right = Math.min(yF.right, VF.right), yF.bottom = Math.min(yF.bottom, VF.bottom), yF.right - yF.left < 1 || yF.bottom - yF.top < 1) return null
          } else if (LF.left < VF.left - 1 || LF.top < VF.top - 1 || LF.right > VF.right + 1 || LF.bottom > VF.bottom + 1) return null
        }
        return yF
      }(FF, EF)
    }

    function QF(FF, LF, yF) {
      return document.elementFromPoint(Math.min(LF - 1, Math.max(0, FF.x + FF.w / 2)), Math.min(yF - 1, Math.max(0, FF.y + FF.h / 2)))
    }

    function MF(FF, LF, yF, EF) {
      for (let VF = FF; VF && !VF.contains(LF); VF = VF.parentElement) {
        if ("none" === getComputedStyle(VF).pointerEvents) continue;
        const FF = VF.getBoundingClientRect();
        if (FF.width * FF.height > yF * EF * .5) return !0
      }
      return !1
    }

    function wF(FF) {
      const LF = document.createRange(),
        yF = [];
      for (const VF of FF.childNodes) {
        var EF;
        if (VF.nodeType === Node.TEXT_NODE && null !== (EF = VF.textContent) && void 0 !== EF && EF.trim()) {
          LF.selectNodeContents(VF);
          for (const FF of LF.getClientRects()) FF.width >= 1 && FF.height >= 1 && yF.push(bF(FF))
        }
      }
      return yF
    }
    var aF = yF(1669);
    const RF = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function qF() {
      const FF = document.createElement("div");
      FF.id = JF, FF.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const LF = document.createElement("div"),
        yF = document.createElement("pre");
      yF.id = "touchAuditReport", yF.style.cssText = "position:fixed;left:-10000px;top:0", FF.append(LF, yF), document.body.append(FF);
      let NF = "";
      (0, aF.g)("touch", (() => yF.textContent));
      const qF = () => {
        const FF = !(0, VF.B)(),
          JF = function(FF) {
            const LF = window.innerWidth,
              yF = window.innerHeight,
              EF = new Set(document.querySelectorAll(rF)),
              VF = [],
              UF = [];
            for (const rF of document.body.querySelectorAll("*")) {
              if (rF.closest(GF)) continue;
              if ([...rF.childNodes].some((FF => {
                  var LF;
                  return FF.nodeType === Node.TEXT_NODE && (null === (LF = FF.textContent) || void 0 === LF ? void 0 : LF.trim())
                })) && !rF.closest("input, textarea, select") && UF.push(rF), rF.matches(AF)) {
                VF.push(rF);
                continue
              }
              const FF = getComputedStyle(rF);
              if ("none" === FF.pointerEvents) continue;
              const LF = "pointer" === FF.cursor && (null === rF.parentElement || "pointer" !== getComputedStyle(rF.parentElement).cursor);
              (EF.has(rF) || LF) && VF.push(rF)
            }
            const ZF = [],
              pF = [],
              uF = new Map,
              HF = new Map;
            for (const rF of VF) {
              const EF = vF(rF, LF, yF);
              if (!EF) continue;
              const UF = bF(EF),
                NF = QF(UF, LF, yF);
              let JF = null;
              const GF = rF.matches(AF) && NF instanceof HTMLCanvasElement;
              if (NF && !rF.contains(NF) && !GF) {
                const EF = VF.find((FF => FF !== rF && FF.contains(NF) && !FF.contains(rF)));
                if (FF && !EF || MF(NF, rF, LF, yF)) {
                  pF.push(`${eF(rF)} under ${eF(NF)}`);
                  continue
                }
                JF = eF(null !== EF && void 0 !== EF ? EF : NF)
              }
              let wF = HF.get(rF.parentElement);
              void 0 === wF && (wF = HF.size, HF.set(rF.parentElement, wF)), uF.set(rF, ZF.length), ZF.push({
                id: ZF.length,
                label: eF(rF),
                ...UF,
                frequent: rF.matches(CF),
                parent: wF,
                ancestors: [],
                coveredBy: JF
              })
            }
            for (const [rF, AF] of uF)
              for (let FF = rF.parentElement; FF; FF = FF.parentElement) {
                const LF = uF.get(FF);
                void 0 !== LF && ZF[AF].ancestors.push(LF)
              }
            const NF = [];
            for (const rF of UF) {
              if (!vF(rF, LF, yF)) continue;
              const FF = wF(rF);
              if (0 === FF.length) continue;
              const EF = QF(FF[0], LF, yF);
              if (EF && !rF.contains(EF) && !(EF instanceof HTMLCanvasElement) && MF(EF, rF, LF, yF)) continue;
              const VF = [];
              for (let LF = rF; LF; LF = LF.parentElement) {
                const FF = uF.get(LF);
                void 0 !== FF && VF.push(FF)
              }
              const UF = "currentCSSZoom" in rF ? rF.currentCSSZoom : 1,
                ZF = Math.round(parseFloat(getComputedStyle(rF).fontSize) * UF * 10) / 10;
              NF.push({
                label: eF(rF),
                size: ZF,
                lines: FF,
                within: VF
              })
            }
            return {
              vw: LF,
              vh: yF,
              targets: ZF,
              texts: NF,
              underOverlay: pF
            }
          }(FF),
          {
            vw: qF,
            vh: gF,
            targets: fF
          } = JF,
          tF = "inGame" === EF.b.get("gameState") && !FF && qF > gF,
          XF = function(FF, LF) {
            let {
              vw: yF,
              vh: EF,
              targets: VF,
              texts: HF
            } = FF;
            const NF = [],
              rF = (FF, LF, yF, EF) => {
                NF.push({
                  rule: FF,
                  severity: LF,
                  label: yF.label,
                  id: yF.id,
                  detail: EF
                })
              },
              AF = ZF(yF, EF);
            for (const ZF of VF) {
              const FF = Math.min(ZF.w, ZF.h);
              if ((ZF.x < -1 || ZF.y < -1 || ZF.x + ZF.w > yF + 1 || ZF.y + ZF.h > EF + 1) && rF("off-screen", "error", ZF, `${ZF.w}\xd7${ZF.h} at ${ZF.x},${ZF.y} runs off the ${yF}\xd7${EF} screen`), null !== ZF.coveredBy && rF("covered", "error", ZF, `a tap on its centre lands on ${ZF.coveredBy}`), FF < UF.c.minTarget ? rF("too-small", ZF.ancestors.length > 0 ? "warn" : "error", ZF, `${ZF.w}\xd7${ZF.h}, under ${UF.c.minTarget} px`) : ZF.frequent && FF < UF.c.minFrequent && rF("small-frequent", "warn", ZF, `pressed constantly but ${ZF.w}\xd7${ZF.h}, under ${UF.c.minFrequent} px`), LF && ZF.frequent) {
                const FF = ZF.x + ZF.w / 2,
                  LF = ZF.y + ZF.h / 2,
                  VF = Math.min(Math.hypot(FF, EF - LF), Math.hypot(yF - FF, EF - LF));
                VF > UF.c.reachPx && rF("out-of-reach", "warn", ZF, `centre ${Math.round(VF)} px from the nearer thumb, beyond ${UF.c.reachPx} px`)
              }
              LF && uF(ZF, AF) > 0 && rF("in-play-area", "warn", ZF, "in the middle of the screen, where players look and tap to play")
            }
            for (let ZF = 0; ZF < VF.length; ZF++)
              for (let FF = ZF + 1; FF < VF.length; FF++) {
                const LF = VF[ZF],
                  yF = VF[FF];
                if (LF.ancestors.includes(yF.id) || yF.ancestors.includes(LF.id)) continue;
                const EF = Math.round(pF(LF, yF)),
                  HF = LF.parent === yF.parent && (0 === EF || LF.w === yF.w && LF.h === yF.h);
                uF(LF, yF) > 1 ? (rF("overlap", "error", LF, `overlaps ${yF.label}: a tap there is ambiguous`), rF("overlap", "error", yF, `overlaps ${LF.label}: a tap there is ambiguous`)) : !HF && EF < UF.c.minGap && (rF("crowded", "warn", LF, `${EF} px from ${yF.label}, under ${UF.c.minGap} px`), rF("crowded", "warn", yF, `${EF} px from ${LF.label}, under ${UF.c.minGap} px`))
              }
            for (const ZF of HF) {
              ZF.size < UF.c.minText && NF.push({
                rule: "small-text",
                severity: "warn",
                label: ZF.label,
                id: null,
                detail: `${ZF.size} px text, under ${UF.c.minText} px`
              });
              for (const FF of VF) {
                const LF = ZF.lines.some((LF => uF(LF, FF) > 1));
                !ZF.within.includes(FF.id) && LF && rF("text-over-target", "warn", FF, `${ZF.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return NF
          }(JF, tF);
        let kF = `<svg width="${qF}" height="${gF}" style="position:absolute;inset:0">`;
        if (tF) {
          for (const LF of [0, qF]) kF += `<circle cx="${LF}" cy="${gF}" r="${UF.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const FF = ZF(qF, gF);
          kF += `<rect x="${FF.x}" y="${FF.y}" width="${FF.w}" height="${FF.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        LF.innerHTML = `${kF}</svg>`;
        for (const yF of fF) {
          const FF = RF[HF(yF.id, XF)],
            EF = document.createElement("div");
          EF.style.cssText = `position:absolute;left:${yF.x}px;top:${yF.y}px;width:${yF.w}px;height:${yF.h}px;box-sizing:border-box;border:2px solid ${FF}`;
          const VF = document.createElement("span");
          VF.textContent = `${yF.w}\xd7${yF.h}`, VF.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${FF};color:#000`, EF.append(VF), LF.append(EF)
        }
        const PF = XF.filter((FF => "error" === FF.severity)),
          nF = XF.filter((FF => "warn" === FF.severity)),
          IF = fF.map((FF => Math.min(FF.w, FF.h))),
          DF = `touch audit ${qF}\xd7${gF}${tF?", game HUD":""}: ${fF.length} targets${IF.length>0?`, smallest ${Math.min(...IF)} px`:""}, ${PF.length} errors, ${nF.length} warnings`;
        yF.textContent = [DF, ...[...PF, ...nF].map((FF => `${FF.severity} ${FF.rule}: ${FF.label}: ${FF.detail}`)), ...JF.underOverlay.map((FF => `left out: ${FF}`)), "targets:", ...fF.map((FF => `${FF.label} ${FF.w}\xd7${FF.h} at ${FF.x},${FF.y}${FF.frequent?" (frequent)":""}`))].join("\n"), DF !== NF && (NF = DF, (0, aF.i)("touch", DF))
      };
      qF(), setInterval(qF, 2e3)
    }
  },
  7620: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);