export const id = 80;
export const ids = [80];
export const modules = {
  8143: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startTouchAudit: () => AZ
    });
    var aZ = QZ(20),
      sZ = QZ(1608),
      GZ = QZ(8147);

    function pZ(ZZ, fZ) {
      return {
        x: Math.round(.3 * ZZ),
        y: Math.round(.2 * fZ),
        w: Math.round(.4 * ZZ),
        h: Math.round(.55 * fZ)
      }
    }

    function yZ(ZZ, fZ) {
      const QZ = Math.max(ZZ.x - (fZ.x + fZ.w), fZ.x - (ZZ.x + ZZ.w), 0),
        aZ = Math.max(ZZ.y - (fZ.y + fZ.h), fZ.y - (ZZ.y + ZZ.h), 0);
      return Math.hypot(QZ, aZ)
    }

    function rZ(ZZ, fZ) {
      const QZ = Math.min(ZZ.x + ZZ.w, fZ.x + fZ.w) - Math.max(ZZ.x, fZ.x),
        aZ = Math.min(ZZ.y + ZZ.h, fZ.y + fZ.h) - Math.max(ZZ.y, fZ.y);
      return QZ > 0 && aZ > 0 ? QZ * aZ : 0
    }

    function NZ(ZZ, fZ) {
      let QZ = "ok";
      for (const aZ of fZ)
        if (aZ.id === ZZ) {
          if ("error" === aZ.severity) return "error";
          QZ = "warn"
        } return QZ
    }
    var gZ = QZ(2828);
    const IZ = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      CZ = ".TouchKeyHit.CanvasZone",
      KZ = ".JumpKey, .CrouchKey, .TouchActionKey",
      vZ = "touchAuditLayer",
      uZ = `#${vZ}, .HudPreviewInGameUi`;

    function qZ(ZZ) {
      var fZ, QZ;
      const aZ = [...ZZ.classList].slice(0, 2).map((ZZ => `.${ZZ}`)).join(""),
        sZ = (null !== (fZ = null !== (QZ = ZZ.getAttribute("aria-label")) && void 0 !== QZ ? QZ : ZZ.textContent) && void 0 !== fZ ? fZ : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ZZ.tagName.toLowerCase()}${aZ}${sZ?` "${sZ}"`:""}`
    }

    function zZ(ZZ) {
      const fZ = Math.round(ZZ.left),
        QZ = Math.round(ZZ.top);
      return {
        x: fZ,
        y: QZ,
        w: Math.round(ZZ.right) - fZ,
        h: Math.round(ZZ.bottom) - QZ
      }
    }

    function hZ(ZZ, fZ, QZ) {
      if (!(0, gZ.c)(ZZ)) return null;
      const aZ = ZZ.getBoundingClientRect(),
        sZ = aZ.right <= 0 || aZ.bottom <= 0 || aZ.left >= fZ || aZ.top >= QZ;
      return aZ.width < 1 || aZ.height < 1 || sZ ? null : function(ZZ, fZ) {
        const QZ = {
          left: fZ.left,
          top: fZ.top,
          right: fZ.right,
          bottom: fZ.bottom
        };
        for (let aZ = ZZ.parentElement; aZ && aZ !== document.body; aZ = aZ.parentElement) {
          const ZZ = getComputedStyle(aZ);
          if ("visible" === ZZ.overflowX && "visible" === ZZ.overflowY) continue;
          const sZ = aZ.getBoundingClientRect();
          if ("auto" !== ZZ.overflowX && "scroll" !== ZZ.overflowX && "auto" !== ZZ.overflowY && "scroll" !== ZZ.overflowY) {
            if (QZ.left = Math.max(QZ.left, sZ.left), QZ.top = Math.max(QZ.top, sZ.top), QZ.right = Math.min(QZ.right, sZ.right), QZ.bottom = Math.min(QZ.bottom, sZ.bottom), QZ.right - QZ.left < 1 || QZ.bottom - QZ.top < 1) return null
          } else if (fZ.left < sZ.left - 1 || fZ.top < sZ.top - 1 || fZ.right > sZ.right + 1 || fZ.bottom > sZ.bottom + 1) return null
        }
        return QZ
      }(ZZ, aZ)
    }

    function oZ(ZZ, fZ, QZ) {
      return document.elementFromPoint(Math.min(fZ - 1, Math.max(0, ZZ.x + ZZ.w / 2)), Math.min(QZ - 1, Math.max(0, ZZ.y + ZZ.h / 2)))
    }

    function nZ(ZZ, fZ, QZ, aZ) {
      for (let sZ = ZZ; sZ && !sZ.contains(fZ); sZ = sZ.parentElement) {
        if ("none" === getComputedStyle(sZ).pointerEvents) continue;
        const ZZ = sZ.getBoundingClientRect();
        if (ZZ.width * ZZ.height > QZ * aZ * .5) return !0
      }
      return !1
    }

    function JZ(ZZ) {
      const fZ = document.createRange(),
        QZ = [];
      for (const sZ of ZZ.childNodes) {
        var aZ;
        if (sZ.nodeType === Node.TEXT_NODE && null !== (aZ = sZ.textContent) && void 0 !== aZ && aZ.trim()) {
          fZ.selectNodeContents(sZ);
          for (const ZZ of fZ.getClientRects()) ZZ.width >= 1 && ZZ.height >= 1 && QZ.push(zZ(ZZ))
        }
      }
      return QZ
    }
    var cZ = QZ(2275);
    const bZ = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function AZ() {
      const ZZ = document.createElement("div");
      ZZ.id = vZ, ZZ.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const fZ = document.createElement("div"),
        QZ = document.createElement("pre");
      QZ.id = "touchAuditReport", QZ.style.cssText = "position:fixed;left:-10000px;top:0", ZZ.append(fZ, QZ), document.body.append(ZZ);
      let gZ = "";
      (0, cZ.g)("touch", (() => QZ.textContent));
      const AZ = () => {
        const ZZ = !(0, sZ.v)(),
          vZ = function(ZZ) {
            const fZ = window.innerWidth,
              QZ = window.innerHeight,
              aZ = new Set(document.querySelectorAll(IZ)),
              sZ = [],
              GZ = [];
            for (const IZ of document.body.querySelectorAll("*")) {
              if (IZ.closest(uZ)) continue;
              if ([...IZ.childNodes].some((ZZ => {
                  var fZ;
                  return ZZ.nodeType === Node.TEXT_NODE && (null === (fZ = ZZ.textContent) || void 0 === fZ ? void 0 : fZ.trim())
                })) && !IZ.closest("input, textarea, select") && GZ.push(IZ), IZ.matches(CZ)) {
                sZ.push(IZ);
                continue
              }
              const ZZ = getComputedStyle(IZ);
              if ("none" === ZZ.pointerEvents) continue;
              const fZ = "pointer" === ZZ.cursor && (null === IZ.parentElement || "pointer" !== getComputedStyle(IZ.parentElement).cursor);
              (aZ.has(IZ) || fZ) && sZ.push(IZ)
            }
            const pZ = [],
              yZ = [],
              rZ = new Map,
              NZ = new Map;
            for (const IZ of sZ) {
              const aZ = hZ(IZ, fZ, QZ);
              if (!aZ) continue;
              const GZ = zZ(aZ),
                gZ = oZ(GZ, fZ, QZ);
              let vZ = null;
              const uZ = IZ.matches(CZ) && gZ instanceof HTMLCanvasElement;
              if (gZ && !IZ.contains(gZ) && !uZ) {
                const aZ = sZ.find((ZZ => ZZ !== IZ && ZZ.contains(gZ) && !ZZ.contains(IZ)));
                if (ZZ && !aZ || nZ(gZ, IZ, fZ, QZ)) {
                  yZ.push(`${qZ(IZ)} under ${qZ(gZ)}`);
                  continue
                }
                vZ = qZ(null !== aZ && void 0 !== aZ ? aZ : gZ)
              }
              let JZ = NZ.get(IZ.parentElement);
              void 0 === JZ && (JZ = NZ.size, NZ.set(IZ.parentElement, JZ)), rZ.set(IZ, pZ.length), pZ.push({
                id: pZ.length,
                label: qZ(IZ),
                ...GZ,
                frequent: IZ.matches(KZ),
                parent: JZ,
                ancestors: [],
                coveredBy: vZ
              })
            }
            for (const [IZ, CZ] of rZ)
              for (let ZZ = IZ.parentElement; ZZ; ZZ = ZZ.parentElement) {
                const fZ = rZ.get(ZZ);
                void 0 !== fZ && pZ[CZ].ancestors.push(fZ)
              }
            const gZ = [];
            for (const IZ of GZ) {
              if (!hZ(IZ, fZ, QZ)) continue;
              const ZZ = JZ(IZ);
              if (0 === ZZ.length) continue;
              const aZ = oZ(ZZ[0], fZ, QZ);
              if (aZ && !IZ.contains(aZ) && !(aZ instanceof HTMLCanvasElement) && nZ(aZ, IZ, fZ, QZ)) continue;
              const sZ = [];
              for (let fZ = IZ; fZ; fZ = fZ.parentElement) {
                const ZZ = rZ.get(fZ);
                void 0 !== ZZ && sZ.push(ZZ)
              }
              const GZ = "currentCSSZoom" in IZ ? IZ.currentCSSZoom : 1,
                pZ = Math.round(parseFloat(getComputedStyle(IZ).fontSize) * GZ * 10) / 10;
              gZ.push({
                label: qZ(IZ),
                size: pZ,
                lines: ZZ,
                within: sZ
              })
            }
            return {
              vw: fZ,
              vh: QZ,
              targets: pZ,
              texts: gZ,
              underOverlay: yZ
            }
          }(ZZ),
          {
            vw: AZ,
            vh: WZ,
            targets: SZ
          } = vZ,
          LZ = "inGame" === aZ.e.get("gameState") && !ZZ && AZ > WZ,
          eZ = function(ZZ, fZ) {
            let {
              vw: QZ,
              vh: aZ,
              targets: sZ,
              texts: NZ
            } = ZZ;
            const gZ = [],
              IZ = (ZZ, fZ, QZ, aZ) => {
                gZ.push({
                  rule: ZZ,
                  severity: fZ,
                  label: QZ.label,
                  id: QZ.id,
                  detail: aZ
                })
              },
              CZ = pZ(QZ, aZ);
            for (const pZ of sZ) {
              const ZZ = Math.min(pZ.w, pZ.h);
              if ((pZ.x < -1 || pZ.y < -1 || pZ.x + pZ.w > QZ + 1 || pZ.y + pZ.h > aZ + 1) && IZ("off-screen", "error", pZ, `${pZ.w}\xd7${pZ.h} at ${pZ.x},${pZ.y} runs off the ${QZ}\xd7${aZ} screen`), null !== pZ.coveredBy && IZ("covered", "error", pZ, `a tap on its centre lands on ${pZ.coveredBy}`), ZZ < GZ.b.minTarget ? IZ("too-small", pZ.ancestors.length > 0 ? "warn" : "error", pZ, `${pZ.w}\xd7${pZ.h}, under ${GZ.b.minTarget} px`) : pZ.frequent && ZZ < GZ.b.minFrequent && IZ("small-frequent", "warn", pZ, `pressed constantly but ${pZ.w}\xd7${pZ.h}, under ${GZ.b.minFrequent} px`), fZ && pZ.frequent) {
                const ZZ = pZ.x + pZ.w / 2,
                  fZ = pZ.y + pZ.h / 2,
                  sZ = Math.min(Math.hypot(ZZ, aZ - fZ), Math.hypot(QZ - ZZ, aZ - fZ));
                sZ > GZ.b.reachPx && IZ("out-of-reach", "warn", pZ, `centre ${Math.round(sZ)} px from the nearer thumb, beyond ${GZ.b.reachPx} px`)
              }
              fZ && rZ(pZ, CZ) > 0 && IZ("in-play-area", "warn", pZ, "in the middle of the screen, where players look and tap to play")
            }
            for (let pZ = 0; pZ < sZ.length; pZ++)
              for (let ZZ = pZ + 1; ZZ < sZ.length; ZZ++) {
                const fZ = sZ[pZ],
                  QZ = sZ[ZZ];
                if (fZ.ancestors.includes(QZ.id) || QZ.ancestors.includes(fZ.id)) continue;
                const aZ = Math.round(yZ(fZ, QZ)),
                  NZ = fZ.parent === QZ.parent && (0 === aZ || fZ.w === QZ.w && fZ.h === QZ.h);
                rZ(fZ, QZ) > 1 ? (IZ("overlap", "error", fZ, `overlaps ${QZ.label}: a tap there is ambiguous`), IZ("overlap", "error", QZ, `overlaps ${fZ.label}: a tap there is ambiguous`)) : !NZ && aZ < GZ.b.minGap && (IZ("crowded", "warn", fZ, `${aZ} px from ${QZ.label}, under ${GZ.b.minGap} px`), IZ("crowded", "warn", QZ, `${aZ} px from ${fZ.label}, under ${GZ.b.minGap} px`))
              }
            for (const pZ of NZ) {
              pZ.size < GZ.b.minText && gZ.push({
                rule: "small-text",
                severity: "warn",
                label: pZ.label,
                id: null,
                detail: `${pZ.size} px text, under ${GZ.b.minText} px`
              });
              for (const ZZ of sZ) {
                const fZ = pZ.lines.some((fZ => rZ(fZ, ZZ) > 1));
                !pZ.within.includes(ZZ.id) && fZ && IZ("text-over-target", "warn", ZZ, `${pZ.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return gZ
          }(vZ, LZ);
        let MZ = `<svg width="${AZ}" height="${WZ}" style="position:absolute;inset:0">`;
        if (LZ) {
          for (const fZ of [0, AZ]) MZ += `<circle cx="${fZ}" cy="${WZ}" r="${GZ.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ZZ = pZ(AZ, WZ);
          MZ += `<rect x="${ZZ.x}" y="${ZZ.y}" width="${ZZ.w}" height="${ZZ.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        fZ.innerHTML = `${MZ}</svg>`;
        for (const QZ of SZ) {
          const ZZ = bZ[NZ(QZ.id, eZ)],
            aZ = document.createElement("div");
          aZ.style.cssText = `position:absolute;left:${QZ.x}px;top:${QZ.y}px;width:${QZ.w}px;height:${QZ.h}px;box-sizing:border-box;border:2px solid ${ZZ}`;
          const sZ = document.createElement("span");
          sZ.textContent = `${QZ.w}\xd7${QZ.h}`, sZ.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ZZ};color:#000`, aZ.append(sZ), fZ.append(aZ)
        }
        const XZ = eZ.filter((ZZ => "error" === ZZ.severity)),
          dZ = eZ.filter((ZZ => "warn" === ZZ.severity)),
          EZ = SZ.map((ZZ => Math.min(ZZ.w, ZZ.h))),
          tZ = `touch audit ${AZ}\xd7${WZ}${LZ?", game HUD":""}: ${SZ.length} targets${EZ.length>0?`, smallest ${Math.min(...EZ)} px`:""}, ${XZ.length} errors, ${dZ.length} warnings`;
        QZ.textContent = [tZ, ...[...XZ, ...dZ].map((ZZ => `${ZZ.severity} ${ZZ.rule}: ${ZZ.label}: ${ZZ.detail}`)), ...vZ.underOverlay.map((ZZ => `left out: ${ZZ}`)), "targets:", ...SZ.map((ZZ => `${ZZ.label} ${ZZ.w}\xd7${ZZ.h} at ${ZZ.x},${ZZ.y}${ZZ.frequent?" (frequent)":""}`))].join("\n"), tZ !== gZ && (gZ = tZ, (0, cZ.i)("touch", tZ))
      };
      AZ(), setInterval(AZ, 2e3)
    }
  },
  8147: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);