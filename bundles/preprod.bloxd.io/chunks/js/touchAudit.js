export const id = 81;
export const ids = [81];
export const modules = {
  8462: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startTouchAudit: () => PU
    });
    var EU = aU(28),
      cU = aU(1705),
      XU = aU(8467);

    function dU(UU, pU) {
      return {
        x: Math.round(.3 * UU),
        y: Math.round(.2 * pU),
        w: Math.round(.4 * UU),
        h: Math.round(.55 * pU)
      }
    }

    function HU(UU, pU) {
      const aU = Math.max(UU.x - (pU.x + pU.w), pU.x - (UU.x + UU.w), 0),
        EU = Math.max(UU.y - (pU.y + pU.h), pU.y - (UU.y + UU.h), 0);
      return Math.hypot(aU, EU)
    }

    function sU(UU, pU) {
      const aU = Math.min(UU.x + UU.w, pU.x + pU.w) - Math.max(UU.x, pU.x),
        EU = Math.min(UU.y + UU.h, pU.y + pU.h) - Math.max(UU.y, pU.y);
      return aU > 0 && EU > 0 ? aU * EU : 0
    }

    function hU(UU, pU) {
      let {
        vw: aU,
        vh: EU,
        targets: cU,
        texts: hU
      } = UU;
      const DU = [],
        vU = (UU, pU, aU, EU) => {
          DU.push({
            rule: UU,
            severity: pU,
            label: aU.label,
            id: aU.id,
            detail: EU
          })
        },
        AU = dU(aU, EU);
      for (const dU of cU) {
        const UU = Math.min(dU.w, dU.h);
        if ((dU.x < -1 || dU.y < -1 || dU.x + dU.w > aU + 1 || dU.y + dU.h > EU + 1) && vU("off-screen", "error", dU, `${dU.w}\xd7${dU.h} at ${dU.x},${dU.y} runs off the ${aU}\xd7${EU} screen`), null !== dU.coveredBy && vU("covered", "error", dU, `a tap on its centre lands on ${dU.coveredBy}`), UU < XU.c.minTarget ? vU("too-small", dU.ancestors.length > 0 ? "warn" : "error", dU, `${dU.w}\xd7${dU.h}, under ${XU.c.minTarget} px`) : dU.frequent && UU < XU.c.minFrequent && vU("small-frequent", "warn", dU, `pressed constantly but ${dU.w}\xd7${dU.h}, under ${XU.c.minFrequent} px`), pU && dU.frequent) {
          const UU = dU.x + dU.w / 2,
            pU = dU.y + dU.h / 2,
            cU = Math.min(Math.hypot(UU, EU - pU), Math.hypot(aU - UU, EU - pU));
          cU > XU.c.reachPx && vU("out-of-reach", "warn", dU, `centre ${Math.round(cU)} px from the nearer thumb, beyond ${XU.c.reachPx} px`)
        }
        pU && sU(dU, AU) > 0 && vU("in-play-area", "warn", dU, "in the middle of the screen, where players look and tap to play")
      }
      for (let dU = 0; dU < cU.length; dU++)
        for (let UU = dU + 1; UU < cU.length; UU++) {
          const pU = cU[dU],
            aU = cU[UU];
          if (pU.ancestors.includes(aU.id) || aU.ancestors.includes(pU.id)) continue;
          const EU = Math.round(HU(pU, aU)),
            hU = pU.parent === aU.parent && (0 === EU || pU.w === aU.w && pU.h === aU.h);
          sU(pU, aU) > 1 ? (vU("overlap", "error", pU, `overlaps ${aU.label}: a tap there is ambiguous`), vU("overlap", "error", aU, `overlaps ${pU.label}: a tap there is ambiguous`)) : !hU && EU < XU.c.minGap && (vU("crowded", "warn", pU, `${EU} px from ${aU.label}, under ${XU.c.minGap} px`), vU("crowded", "warn", aU, `${EU} px from ${pU.label}, under ${XU.c.minGap} px`))
        }
      for (const dU of hU) {
        dU.size < XU.c.minText && DU.push({
          rule: "small-text",
          severity: "warn",
          label: dU.label,
          id: null,
          detail: `${dU.size} px text, under ${XU.c.minText} px`
        });
        for (const UU of cU) {
          const pU = dU.lines.some((pU => sU(pU, UU) > 1));
          !dU.within.includes(UU.id) && pU && vU("text-over-target", "warn", UU, `${dU.label} lies over it: a tap there may miss, and the text hides the control`)
        }
      }
      return DU
    }

    function DU(UU, pU) {
      let aU = "ok";
      for (const EU of pU)
        if (EU.id === UU) {
          if ("error" === EU.severity) return "error";
          aU = "warn"
        } return aU
    }
    var vU = aU(2938);
    const AU = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      nU = ".TouchKeyHit.CanvasZone",
      MU = ".JumpKey, .CrouchKey, .TouchActionKey",
      KU = "touchAuditLayer",
      VU = `#${KU}, .HudPreviewInGameUi`;

    function bU(UU) {
      var pU, aU;
      const EU = [...UU.classList].slice(0, 2).map((UU => `.${UU}`)).join(""),
        cU = (null !== (pU = null !== (aU = UU.getAttribute("aria-label")) && void 0 !== aU ? aU : UU.textContent) && void 0 !== pU ? pU : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${UU.tagName.toLowerCase()}${EU}${cU?` "${cU}"`:""}`
    }

    function CU(UU) {
      const pU = Math.round(UU.left),
        aU = Math.round(UU.top);
      return {
        x: pU,
        y: aU,
        w: Math.round(UU.right) - pU,
        h: Math.round(UU.bottom) - aU
      }
    }

    function rU(UU, pU) {
      const aU = {
        left: pU.left,
        top: pU.top,
        right: pU.right,
        bottom: pU.bottom
      };
      for (let EU = UU.parentElement; EU && EU !== document.body; EU = EU.parentElement) {
        const UU = getComputedStyle(EU);
        if ("visible" === UU.overflowX && "visible" === UU.overflowY) continue;
        const cU = EU.getBoundingClientRect();
        if ("auto" !== UU.overflowX && "scroll" !== UU.overflowX && "auto" !== UU.overflowY && "scroll" !== UU.overflowY) {
          if (aU.left = Math.max(aU.left, cU.left), aU.top = Math.max(aU.top, cU.top), aU.right = Math.min(aU.right, cU.right), aU.bottom = Math.min(aU.bottom, cU.bottom), aU.right - aU.left < 1 || aU.bottom - aU.top < 1) return null
        } else if (pU.left < cU.left - 1 || pU.top < cU.top - 1 || pU.right > cU.right + 1 || pU.bottom > cU.bottom + 1) return null
      }
      return aU
    }

    function TU(UU, pU, aU) {
      if (!(0, vU.b)(UU)) return null;
      const EU = UU.getBoundingClientRect(),
        cU = EU.right <= 0 || EU.bottom <= 0 || EU.left >= pU || EU.top >= aU;
      return EU.width < 1 || EU.height < 1 || cU ? null : rU(UU, EU)
    }

    function fU(UU, pU, aU) {
      return document.elementFromPoint(Math.min(pU - 1, Math.max(0, UU.x + UU.w / 2)), Math.min(aU - 1, Math.max(0, UU.y + UU.h / 2)))
    }

    function WU(UU, pU, aU, EU) {
      for (let cU = UU; cU && !cU.contains(pU); cU = cU.parentElement) {
        if ("none" === getComputedStyle(cU).pointerEvents) continue;
        const UU = cU.getBoundingClientRect();
        if (UU.width * UU.height > aU * EU * .5) return !0
      }
      return !1
    }

    function qU(UU) {
      const pU = document.createRange(),
        aU = [];
      for (const cU of UU.childNodes) {
        var EU;
        if (cU.nodeType === Node.TEXT_NODE && null !== (EU = cU.textContent) && void 0 !== EU && EU.trim()) {
          pU.selectNodeContents(cU);
          for (const UU of pU.getClientRects()) UU.width >= 1 && UU.height >= 1 && aU.push(CU(UU))
        }
      }
      return aU
    }

    function lU(UU) {
      const pU = window.innerWidth,
        aU = window.innerHeight,
        EU = new Set(document.querySelectorAll(AU)),
        cU = [],
        XU = [];
      for (const vU of document.body.querySelectorAll("*")) {
        if (vU.closest(VU)) continue;
        if ([...vU.childNodes].some((UU => {
            var pU;
            return UU.nodeType === Node.TEXT_NODE && (null === (pU = UU.textContent) || void 0 === pU ? void 0 : pU.trim())
          })) && !vU.closest("input, textarea, select") && XU.push(vU), vU.matches(nU)) {
          cU.push(vU);
          continue
        }
        const UU = getComputedStyle(vU);
        if ("none" === UU.pointerEvents) continue;
        const pU = "pointer" === UU.cursor && (null === vU.parentElement || "pointer" !== getComputedStyle(vU.parentElement).cursor);
        (EU.has(vU) || pU) && cU.push(vU)
      }
      const dU = [],
        HU = [],
        sU = new Map,
        hU = new Map;
      for (const vU of cU) {
        const EU = TU(vU, pU, aU);
        if (!EU) continue;
        const XU = CU(EU),
          DU = fU(XU, pU, aU);
        let AU = null;
        const KU = vU.matches(nU) && DU instanceof HTMLCanvasElement;
        if (DU && !vU.contains(DU) && !KU) {
          const EU = cU.find((UU => UU !== vU && UU.contains(DU) && !UU.contains(vU)));
          if (UU && !EU || WU(DU, vU, pU, aU)) {
            HU.push(`${bU(vU)} under ${bU(DU)}`);
            continue
          }
          AU = bU(null !== EU && void 0 !== EU ? EU : DU)
        }
        let VU = hU.get(vU.parentElement);
        void 0 === VU && (VU = hU.size, hU.set(vU.parentElement, VU)), sU.set(vU, dU.length), dU.push({
          id: dU.length,
          label: bU(vU),
          ...XU,
          frequent: vU.matches(MU),
          parent: VU,
          ancestors: [],
          coveredBy: AU
        })
      }
      for (const [vU, AU] of sU)
        for (let UU = vU.parentElement; UU; UU = UU.parentElement) {
          const pU = sU.get(UU);
          void 0 !== pU && dU[AU].ancestors.push(pU)
        }
      const DU = [];
      for (const vU of XU) {
        if (!TU(vU, pU, aU)) continue;
        const UU = qU(vU);
        if (0 === UU.length) continue;
        const EU = fU(UU[0], pU, aU);
        if (EU && !vU.contains(EU) && !(EU instanceof HTMLCanvasElement) && WU(EU, vU, pU, aU)) continue;
        const cU = [];
        for (let pU = vU; pU; pU = pU.parentElement) {
          const UU = sU.get(pU);
          void 0 !== UU && cU.push(UU)
        }
        const XU = "currentCSSZoom" in vU ? vU.currentCSSZoom : 1,
          dU = Math.round(parseFloat(getComputedStyle(vU).fontSize) * XU * 10) / 10;
        DU.push({
          label: bU(vU),
          size: dU,
          lines: UU,
          within: cU
        })
      }
      return {
        vw: pU,
        vh: aU,
        targets: dU,
        texts: DU,
        underOverlay: HU
      }
    }
    var RU = aU(2387);
    const FU = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function PU() {
      const UU = document.createElement("div");
      UU.id = KU, UU.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const pU = document.createElement("div"),
        aU = document.createElement("pre");
      aU.id = "touchAuditReport", aU.style.cssText = "position:fixed;left:-10000px;top:0", UU.append(pU, aU), document.body.append(UU);
      let HU = "";
      (0, RU.g)("touch", (() => aU.textContent));
      const sU = () => {
        const UU = !(0, cU.C)(),
          sU = lU(UU),
          {
            vw: vU,
            vh: AU,
            targets: nU
          } = sU,
          MU = "inGame" === EU.e.get("gameState") && !UU && vU > AU,
          KU = hU(sU, MU);
        let VU = `<svg width="${vU}" height="${AU}" style="position:absolute;inset:0">`;
        if (MU) {
          for (const pU of [0, vU]) VU += `<circle cx="${pU}" cy="${AU}" r="${XU.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const UU = dU(vU, AU);
          VU += `<rect x="${UU.x}" y="${UU.y}" width="${UU.w}" height="${UU.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        pU.innerHTML = `${VU}</svg>`;
        for (const aU of nU) {
          const UU = FU[DU(aU.id, KU)],
            EU = document.createElement("div");
          EU.style.cssText = `position:absolute;left:${aU.x}px;top:${aU.y}px;width:${aU.w}px;height:${aU.h}px;box-sizing:border-box;border:2px solid ${UU}`;
          const cU = document.createElement("span");
          cU.textContent = `${aU.w}\xd7${aU.h}`, cU.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${UU};color:#000`, EU.append(cU), pU.append(EU)
        }
        const bU = KU.filter((UU => "error" === UU.severity)),
          CU = KU.filter((UU => "warn" === UU.severity)),
          rU = nU.map((UU => Math.min(UU.w, UU.h))),
          TU = `touch audit ${vU}\xd7${AU}${MU?", game HUD":""}: ${nU.length} targets${rU.length>0?`, smallest ${Math.min(...rU)} px`:""}, ${bU.length} errors, ${CU.length} warnings`;
        aU.textContent = [TU, ...[...bU, ...CU].map((UU => `${UU.severity} ${UU.rule}: ${UU.label}: ${UU.detail}`)), ...sU.underOverlay.map((UU => `left out: ${UU}`)), "targets:", ...nU.map((UU => `${UU.label} ${UU.w}\xd7${UU.h} at ${UU.x},${UU.y}${UU.frequent?" (frequent)":""}`))].join("\n"), TU !== HU && (HU = TU, (0, RU.h)("touch", TU))
      };
      sU(), setInterval(sU, 2e3)
    }
  },
  8467: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);