export const id = 81;
export const ids = [81];
export const modules = {
  8385: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startTouchAudit: () => LK
    });
    var pK = iK(26),
      aK = iK(1610),
      AK = iK(8389);

    function XK(KK, wK) {
      return {
        x: Math.round(.3 * KK),
        y: Math.round(.2 * wK),
        w: Math.round(.4 * KK),
        h: Math.round(.55 * wK)
      }
    }

    function VK(KK, wK) {
      const iK = Math.max(KK.x - (wK.x + wK.w), wK.x - (KK.x + KK.w), 0),
        pK = Math.max(KK.y - (wK.y + wK.h), wK.y - (KK.y + KK.h), 0);
      return Math.hypot(iK, pK)
    }

    function rK(KK, wK) {
      const iK = Math.min(KK.x + KK.w, wK.x + wK.w) - Math.max(KK.x, wK.x),
        pK = Math.min(KK.y + KK.h, wK.y + wK.h) - Math.max(KK.y, wK.y);
      return iK > 0 && pK > 0 ? iK * pK : 0
    }

    function QK(KK, wK) {
      let iK = "ok";
      for (const pK of wK)
        if (pK.id === KK) {
          if ("error" === pK.severity) return "error";
          iK = "warn"
        } return iK
    }
    var WK = iK(2925);
    const UK = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      vK = ".TouchKeyHit.CanvasZone",
      sK = ".JumpKey, .CrouchKey, .TouchActionKey",
      jK = "touchAuditLayer",
      tK = `#${jK}, .HudPreviewInGameUi`;

    function RK(KK) {
      var wK, iK;
      const pK = [...KK.classList].slice(0, 2).map((KK => `.${KK}`)).join(""),
        aK = (null !== (wK = null !== (iK = KK.getAttribute("aria-label")) && void 0 !== iK ? iK : KK.textContent) && void 0 !== wK ? wK : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${KK.tagName.toLowerCase()}${pK}${aK?` "${aK}"`:""}`
    }

    function cK(KK) {
      const wK = Math.round(KK.left),
        iK = Math.round(KK.top);
      return {
        x: wK,
        y: iK,
        w: Math.round(KK.right) - wK,
        h: Math.round(KK.bottom) - iK
      }
    }

    function PK(KK, wK, iK) {
      if (!(0, WK.d)(KK)) return null;
      const pK = KK.getBoundingClientRect(),
        aK = pK.right <= 0 || pK.bottom <= 0 || pK.left >= wK || pK.top >= iK;
      return pK.width < 1 || pK.height < 1 || aK ? null : function(KK, wK) {
        const iK = {
          left: wK.left,
          top: wK.top,
          right: wK.right,
          bottom: wK.bottom
        };
        for (let pK = KK.parentElement; pK && pK !== document.body; pK = pK.parentElement) {
          const KK = getComputedStyle(pK);
          if ("visible" === KK.overflowX && "visible" === KK.overflowY) continue;
          const aK = pK.getBoundingClientRect();
          if ("auto" !== KK.overflowX && "scroll" !== KK.overflowX && "auto" !== KK.overflowY && "scroll" !== KK.overflowY) {
            if (iK.left = Math.max(iK.left, aK.left), iK.top = Math.max(iK.top, aK.top), iK.right = Math.min(iK.right, aK.right), iK.bottom = Math.min(iK.bottom, aK.bottom), iK.right - iK.left < 1 || iK.bottom - iK.top < 1) return null
          } else if (wK.left < aK.left - 1 || wK.top < aK.top - 1 || wK.right > aK.right + 1 || wK.bottom > aK.bottom + 1) return null
        }
        return iK
      }(KK, pK)
    }

    function uK(KK, wK, iK) {
      return document.elementFromPoint(Math.min(wK - 1, Math.max(0, KK.x + KK.w / 2)), Math.min(iK - 1, Math.max(0, KK.y + KK.h / 2)))
    }

    function YK(KK, wK, iK, pK) {
      for (let aK = KK; aK && !aK.contains(wK); aK = aK.parentElement) {
        if ("none" === getComputedStyle(aK).pointerEvents) continue;
        const KK = aK.getBoundingClientRect();
        if (KK.width * KK.height > iK * pK * .5) return !0
      }
      return !1
    }

    function qK(KK) {
      const wK = document.createRange(),
        iK = [];
      for (const aK of KK.childNodes) {
        var pK;
        if (aK.nodeType === Node.TEXT_NODE && null !== (pK = aK.textContent) && void 0 !== pK && pK.trim()) {
          wK.selectNodeContents(aK);
          for (const KK of wK.getClientRects()) KK.width >= 1 && KK.height >= 1 && iK.push(cK(KK))
        }
      }
      return iK
    }
    var gK = iK(2373);
    const IK = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function LK() {
      const KK = document.createElement("div");
      KK.id = jK, KK.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const wK = document.createElement("div"),
        iK = document.createElement("pre");
      iK.id = "touchAuditReport", iK.style.cssText = "position:fixed;left:-10000px;top:0", KK.append(wK, iK), document.body.append(KK);
      let WK = "";
      (0, gK.h)("touch", (() => iK.textContent));
      const LK = () => {
        const KK = !(0, aK.z)(),
          jK = function(KK) {
            const wK = window.innerWidth,
              iK = window.innerHeight,
              pK = new Set(document.querySelectorAll(UK)),
              aK = [],
              AK = [];
            for (const UK of document.body.querySelectorAll("*")) {
              if (UK.closest(tK)) continue;
              if ([...UK.childNodes].some((KK => {
                  var wK;
                  return KK.nodeType === Node.TEXT_NODE && (null === (wK = KK.textContent) || void 0 === wK ? void 0 : wK.trim())
                })) && !UK.closest("input, textarea, select") && AK.push(UK), UK.matches(vK)) {
                aK.push(UK);
                continue
              }
              const KK = getComputedStyle(UK);
              if ("none" === KK.pointerEvents) continue;
              const wK = "pointer" === KK.cursor && (null === UK.parentElement || "pointer" !== getComputedStyle(UK.parentElement).cursor);
              (pK.has(UK) || wK) && aK.push(UK)
            }
            const XK = [],
              VK = [],
              rK = new Map,
              QK = new Map;
            for (const UK of aK) {
              const pK = PK(UK, wK, iK);
              if (!pK) continue;
              const AK = cK(pK),
                WK = uK(AK, wK, iK);
              let jK = null;
              const tK = UK.matches(vK) && WK instanceof HTMLCanvasElement;
              if (WK && !UK.contains(WK) && !tK) {
                const pK = aK.find((KK => KK !== UK && KK.contains(WK) && !KK.contains(UK)));
                if (KK && !pK || YK(WK, UK, wK, iK)) {
                  VK.push(`${RK(UK)} under ${RK(WK)}`);
                  continue
                }
                jK = RK(null !== pK && void 0 !== pK ? pK : WK)
              }
              let qK = QK.get(UK.parentElement);
              void 0 === qK && (qK = QK.size, QK.set(UK.parentElement, qK)), rK.set(UK, XK.length), XK.push({
                id: XK.length,
                label: RK(UK),
                ...AK,
                frequent: UK.matches(sK),
                parent: qK,
                ancestors: [],
                coveredBy: jK
              })
            }
            for (const [UK, vK] of rK)
              for (let KK = UK.parentElement; KK; KK = KK.parentElement) {
                const wK = rK.get(KK);
                void 0 !== wK && XK[vK].ancestors.push(wK)
              }
            const WK = [];
            for (const UK of AK) {
              if (!PK(UK, wK, iK)) continue;
              const KK = qK(UK);
              if (0 === KK.length) continue;
              const pK = uK(KK[0], wK, iK);
              if (pK && !UK.contains(pK) && !(pK instanceof HTMLCanvasElement) && YK(pK, UK, wK, iK)) continue;
              const aK = [];
              for (let wK = UK; wK; wK = wK.parentElement) {
                const KK = rK.get(wK);
                void 0 !== KK && aK.push(KK)
              }
              const AK = "currentCSSZoom" in UK ? UK.currentCSSZoom : 1,
                XK = Math.round(parseFloat(getComputedStyle(UK).fontSize) * AK * 10) / 10;
              WK.push({
                label: RK(UK),
                size: XK,
                lines: KK,
                within: aK
              })
            }
            return {
              vw: wK,
              vh: iK,
              targets: XK,
              texts: WK,
              underOverlay: VK
            }
          }(KK),
          {
            vw: LK,
            vh: HK,
            targets: hK
          } = jK,
          NK = "inGame" === pK.e.get("gameState") && !KK && LK > HK,
          bK = function(KK, wK) {
            let {
              vw: iK,
              vh: pK,
              targets: aK,
              texts: QK
            } = KK;
            const WK = [],
              UK = (KK, wK, iK, pK) => {
                WK.push({
                  rule: KK,
                  severity: wK,
                  label: iK.label,
                  id: iK.id,
                  detail: pK
                })
              },
              vK = XK(iK, pK);
            for (const XK of aK) {
              const KK = Math.min(XK.w, XK.h);
              if ((XK.x < -1 || XK.y < -1 || XK.x + XK.w > iK + 1 || XK.y + XK.h > pK + 1) && UK("off-screen", "error", XK, `${XK.w}\xd7${XK.h} at ${XK.x},${XK.y} runs off the ${iK}\xd7${pK} screen`), null !== XK.coveredBy && UK("covered", "error", XK, `a tap on its centre lands on ${XK.coveredBy}`), KK < AK.b.minTarget ? UK("too-small", XK.ancestors.length > 0 ? "warn" : "error", XK, `${XK.w}\xd7${XK.h}, under ${AK.b.minTarget} px`) : XK.frequent && KK < AK.b.minFrequent && UK("small-frequent", "warn", XK, `pressed constantly but ${XK.w}\xd7${XK.h}, under ${AK.b.minFrequent} px`), wK && XK.frequent) {
                const KK = XK.x + XK.w / 2,
                  wK = XK.y + XK.h / 2,
                  aK = Math.min(Math.hypot(KK, pK - wK), Math.hypot(iK - KK, pK - wK));
                aK > AK.b.reachPx && UK("out-of-reach", "warn", XK, `centre ${Math.round(aK)} px from the nearer thumb, beyond ${AK.b.reachPx} px`)
              }
              wK && rK(XK, vK) > 0 && UK("in-play-area", "warn", XK, "in the middle of the screen, where players look and tap to play")
            }
            for (let XK = 0; XK < aK.length; XK++)
              for (let KK = XK + 1; KK < aK.length; KK++) {
                const wK = aK[XK],
                  iK = aK[KK];
                if (wK.ancestors.includes(iK.id) || iK.ancestors.includes(wK.id)) continue;
                const pK = Math.round(VK(wK, iK)),
                  QK = wK.parent === iK.parent && (0 === pK || wK.w === iK.w && wK.h === iK.h);
                rK(wK, iK) > 1 ? (UK("overlap", "error", wK, `overlaps ${iK.label}: a tap there is ambiguous`), UK("overlap", "error", iK, `overlaps ${wK.label}: a tap there is ambiguous`)) : !QK && pK < AK.b.minGap && (UK("crowded", "warn", wK, `${pK} px from ${iK.label}, under ${AK.b.minGap} px`), UK("crowded", "warn", iK, `${pK} px from ${wK.label}, under ${AK.b.minGap} px`))
              }
            for (const XK of QK) {
              XK.size < AK.b.minText && WK.push({
                rule: "small-text",
                severity: "warn",
                label: XK.label,
                id: null,
                detail: `${XK.size} px text, under ${AK.b.minText} px`
              });
              for (const KK of aK) {
                const wK = XK.lines.some((wK => rK(wK, KK) > 1));
                !XK.within.includes(KK.id) && wK && UK("text-over-target", "warn", KK, `${XK.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return WK
          }(jK, NK);
        let CK = `<svg width="${LK}" height="${HK}" style="position:absolute;inset:0">`;
        if (NK) {
          for (const wK of [0, LK]) CK += `<circle cx="${wK}" cy="${HK}" r="${AK.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const KK = XK(LK, HK);
          CK += `<rect x="${KK.x}" y="${KK.y}" width="${KK.w}" height="${KK.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        wK.innerHTML = `${CK}</svg>`;
        for (const iK of hK) {
          const KK = IK[QK(iK.id, bK)],
            pK = document.createElement("div");
          pK.style.cssText = `position:absolute;left:${iK.x}px;top:${iK.y}px;width:${iK.w}px;height:${iK.h}px;box-sizing:border-box;border:2px solid ${KK}`;
          const aK = document.createElement("span");
          aK.textContent = `${iK.w}\xd7${iK.h}`, aK.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${KK};color:#000`, pK.append(aK), wK.append(pK)
        }
        const DK = bK.filter((KK => "error" === KK.severity)),
          JK = bK.filter((KK => "warn" === KK.severity)),
          MK = hK.map((KK => Math.min(KK.w, KK.h))),
          OK = `touch audit ${LK}\xd7${HK}${NK?", game HUD":""}: ${hK.length} targets${MK.length>0?`, smallest ${Math.min(...MK)} px`:""}, ${DK.length} errors, ${JK.length} warnings`;
        iK.textContent = [OK, ...[...DK, ...JK].map((KK => `${KK.severity} ${KK.rule}: ${KK.label}: ${KK.detail}`)), ...jK.underOverlay.map((KK => `left out: ${KK}`)), "targets:", ...hK.map((KK => `${KK.label} ${KK.w}\xd7${KK.h} at ${KK.x},${KK.y}${KK.frequent?" (frequent)":""}`))].join("\n"), OK !== WK && (WK = OK, (0, gK.l)("touch", OK))
      };
      LK(), setInterval(LK, 2e3)
    }
  },
  8389: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);