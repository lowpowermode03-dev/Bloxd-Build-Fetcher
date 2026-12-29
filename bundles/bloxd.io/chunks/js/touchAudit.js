export const id = 81;
export const ids = [81];
export const modules = {
  8157: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startTouchAudit: () => Yh
    });
    var xh = Bh(19),
      Vh = Bh(1578),
      kh = Bh(8162);

    function Oh(hh, bh) {
      return {
        x: Math.round(.3 * hh),
        y: Math.round(.2 * bh),
        w: Math.round(.4 * hh),
        h: Math.round(.55 * bh)
      }
    }

    function vh(hh, bh) {
      const Bh = Math.max(hh.x - (bh.x + bh.w), bh.x - (hh.x + hh.w), 0),
        xh = Math.max(hh.y - (bh.y + bh.h), bh.y - (hh.y + hh.h), 0);
      return Math.hypot(Bh, xh)
    }

    function Zh(hh, bh) {
      const Bh = Math.min(hh.x + hh.w, bh.x + bh.w) - Math.max(hh.x, bh.x),
        xh = Math.min(hh.y + hh.h, bh.y + bh.h) - Math.max(hh.y, bh.y);
      return Bh > 0 && xh > 0 ? Bh * xh : 0
    }

    function Rh(hh, bh) {
      let Bh = "ok";
      for (const xh of bh)
        if (xh.id === hh) {
          if ("error" === xh.severity) return "error";
          Bh = "warn"
        } return Bh
    }
    var nh = Bh(2811);
    const oh = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Wh = ".TouchKeyHit.CanvasZone",
      Th = ".JumpKey, .CrouchKey, .TouchActionKey",
      Hh = "touchAuditLayer",
      th = `#${Hh}, .HudPreviewInGameUi`;

    function fh(hh) {
      var bh, Bh;
      const xh = [...hh.classList].slice(0, 2).map((hh => `.${hh}`)).join(""),
        Vh = (null !== (bh = null !== (Bh = hh.getAttribute("aria-label")) && void 0 !== Bh ? Bh : hh.textContent) && void 0 !== bh ? bh : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${hh.tagName.toLowerCase()}${xh}${Vh?` "${Vh}"`:""}`
    }

    function Xh(hh) {
      const bh = Math.round(hh.left),
        Bh = Math.round(hh.top);
      return {
        x: bh,
        y: Bh,
        w: Math.round(hh.right) - bh,
        h: Math.round(hh.bottom) - Bh
      }
    }

    function Kh(hh, bh, Bh) {
      if (!(0, nh.c)(hh)) return null;
      const xh = hh.getBoundingClientRect(),
        Vh = xh.right <= 0 || xh.bottom <= 0 || xh.left >= bh || xh.top >= Bh;
      return xh.width < 1 || xh.height < 1 || Vh ? null : function(hh, bh) {
        const Bh = {
          left: bh.left,
          top: bh.top,
          right: bh.right,
          bottom: bh.bottom
        };
        for (let xh = hh.parentElement; xh && xh !== document.body; xh = xh.parentElement) {
          const hh = getComputedStyle(xh);
          if ("visible" === hh.overflowX && "visible" === hh.overflowY) continue;
          const Vh = xh.getBoundingClientRect();
          if ("auto" !== hh.overflowX && "scroll" !== hh.overflowX && "auto" !== hh.overflowY && "scroll" !== hh.overflowY) {
            if (Bh.left = Math.max(Bh.left, Vh.left), Bh.top = Math.max(Bh.top, Vh.top), Bh.right = Math.min(Bh.right, Vh.right), Bh.bottom = Math.min(Bh.bottom, Vh.bottom), Bh.right - Bh.left < 1 || Bh.bottom - Bh.top < 1) return null
          } else if (bh.left < Vh.left - 1 || bh.top < Vh.top - 1 || bh.right > Vh.right + 1 || bh.bottom > Vh.bottom + 1) return null
        }
        return Bh
      }(hh, xh)
    }

    function mh(hh, bh, Bh) {
      return document.elementFromPoint(Math.min(bh - 1, Math.max(0, hh.x + hh.w / 2)), Math.min(Bh - 1, Math.max(0, hh.y + hh.h / 2)))
    }

    function wh(hh, bh, Bh, xh) {
      for (let Vh = hh; Vh && !Vh.contains(bh); Vh = Vh.parentElement) {
        if ("none" === getComputedStyle(Vh).pointerEvents) continue;
        const hh = Vh.getBoundingClientRect();
        if (hh.width * hh.height > Bh * xh * .5) return !0
      }
      return !1
    }

    function lh(hh) {
      const bh = document.createRange(),
        Bh = [];
      for (const Vh of hh.childNodes) {
        var xh;
        if (Vh.nodeType === Node.TEXT_NODE && null !== (xh = Vh.textContent) && void 0 !== xh && xh.trim()) {
          bh.selectNodeContents(Vh);
          for (const hh of bh.getClientRects()) hh.width >= 1 && hh.height >= 1 && Bh.push(Xh(hh))
        }
      }
      return Bh
    }
    var Ch = Bh(2275);
    const ih = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Yh() {
      const hh = document.createElement("div");
      hh.id = Hh, hh.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const bh = document.createElement("div"),
        Bh = document.createElement("pre");
      Bh.id = "touchAuditReport", Bh.style.cssText = "position:fixed;left:-10000px;top:0", hh.append(bh, Bh), document.body.append(hh);
      let nh = "";
      (0, Ch.f)("touch", (() => Bh.textContent));
      const Yh = () => {
        const hh = !(0, Vh.E)(),
          Hh = function(hh) {
            const bh = window.innerWidth,
              Bh = window.innerHeight,
              xh = new Set(document.querySelectorAll(oh)),
              Vh = [],
              kh = [];
            for (const oh of document.body.querySelectorAll("*")) {
              if (oh.closest(th)) continue;
              if ([...oh.childNodes].some((hh => {
                  var bh;
                  return hh.nodeType === Node.TEXT_NODE && (null === (bh = hh.textContent) || void 0 === bh ? void 0 : bh.trim())
                })) && !oh.closest("input, textarea, select") && kh.push(oh), oh.matches(Wh)) {
                Vh.push(oh);
                continue
              }
              const hh = getComputedStyle(oh);
              if ("none" === hh.pointerEvents) continue;
              const bh = "pointer" === hh.cursor && (null === oh.parentElement || "pointer" !== getComputedStyle(oh.parentElement).cursor);
              (xh.has(oh) || bh) && Vh.push(oh)
            }
            const Oh = [],
              vh = [],
              Zh = new Map,
              Rh = new Map;
            for (const oh of Vh) {
              const xh = Kh(oh, bh, Bh);
              if (!xh) continue;
              const kh = Xh(xh),
                nh = mh(kh, bh, Bh);
              let Hh = null;
              const th = oh.matches(Wh) && nh instanceof HTMLCanvasElement;
              if (nh && !oh.contains(nh) && !th) {
                const xh = Vh.find((hh => hh !== oh && hh.contains(nh) && !hh.contains(oh)));
                if (hh && !xh || wh(nh, oh, bh, Bh)) {
                  vh.push(`${fh(oh)} under ${fh(nh)}`);
                  continue
                }
                Hh = fh(null !== xh && void 0 !== xh ? xh : nh)
              }
              let lh = Rh.get(oh.parentElement);
              void 0 === lh && (lh = Rh.size, Rh.set(oh.parentElement, lh)), Zh.set(oh, Oh.length), Oh.push({
                id: Oh.length,
                label: fh(oh),
                ...kh,
                frequent: oh.matches(Th),
                parent: lh,
                ancestors: [],
                coveredBy: Hh
              })
            }
            for (const [oh, Wh] of Zh)
              for (let hh = oh.parentElement; hh; hh = hh.parentElement) {
                const bh = Zh.get(hh);
                void 0 !== bh && Oh[Wh].ancestors.push(bh)
              }
            const nh = [];
            for (const oh of kh) {
              if (!Kh(oh, bh, Bh)) continue;
              const hh = lh(oh);
              if (0 === hh.length) continue;
              const xh = mh(hh[0], bh, Bh);
              if (xh && !oh.contains(xh) && !(xh instanceof HTMLCanvasElement) && wh(xh, oh, bh, Bh)) continue;
              const Vh = [];
              for (let bh = oh; bh; bh = bh.parentElement) {
                const hh = Zh.get(bh);
                void 0 !== hh && Vh.push(hh)
              }
              const kh = "currentCSSZoom" in oh ? oh.currentCSSZoom : 1,
                Oh = Math.round(parseFloat(getComputedStyle(oh).fontSize) * kh * 10) / 10;
              nh.push({
                label: fh(oh),
                size: Oh,
                lines: hh,
                within: Vh
              })
            }
            return {
              vw: bh,
              vh: Bh,
              targets: Oh,
              texts: nh,
              underOverlay: vh
            }
          }(hh),
          {
            vw: Yh,
            vh: Qh,
            targets: Lh
          } = Hh,
          ph = "inGame" === xh.d.get("gameState") && !hh && Yh > Qh,
          dh = function(hh, bh) {
            let {
              vw: Bh,
              vh: xh,
              targets: Vh,
              texts: Rh
            } = hh;
            const nh = [],
              oh = (hh, bh, Bh, xh) => {
                nh.push({
                  rule: hh,
                  severity: bh,
                  label: Bh.label,
                  id: Bh.id,
                  detail: xh
                })
              },
              Wh = Oh(Bh, xh);
            for (const Oh of Vh) {
              const hh = Math.min(Oh.w, Oh.h);
              if ((Oh.x < -1 || Oh.y < -1 || Oh.x + Oh.w > Bh + 1 || Oh.y + Oh.h > xh + 1) && oh("off-screen", "error", Oh, `${Oh.w}\xd7${Oh.h} at ${Oh.x},${Oh.y} runs off the ${Bh}\xd7${xh} screen`), null !== Oh.coveredBy && oh("covered", "error", Oh, `a tap on its centre lands on ${Oh.coveredBy}`), hh < kh.d.minTarget ? oh("too-small", Oh.ancestors.length > 0 ? "warn" : "error", Oh, `${Oh.w}\xd7${Oh.h}, under ${kh.d.minTarget} px`) : Oh.frequent && hh < kh.d.minFrequent && oh("small-frequent", "warn", Oh, `pressed constantly but ${Oh.w}\xd7${Oh.h}, under ${kh.d.minFrequent} px`), bh && Oh.frequent) {
                const hh = Oh.x + Oh.w / 2,
                  bh = Oh.y + Oh.h / 2,
                  Vh = Math.min(Math.hypot(hh, xh - bh), Math.hypot(Bh - hh, xh - bh));
                Vh > kh.d.reachPx && oh("out-of-reach", "warn", Oh, `centre ${Math.round(Vh)} px from the nearer thumb, beyond ${kh.d.reachPx} px`)
              }
              bh && Zh(Oh, Wh) > 0 && oh("in-play-area", "warn", Oh, "in the middle of the screen, where players look and tap to play")
            }
            for (let Oh = 0; Oh < Vh.length; Oh++)
              for (let hh = Oh + 1; hh < Vh.length; hh++) {
                const bh = Vh[Oh],
                  Bh = Vh[hh];
                if (bh.ancestors.includes(Bh.id) || Bh.ancestors.includes(bh.id)) continue;
                const xh = Math.round(vh(bh, Bh)),
                  Rh = bh.parent === Bh.parent && (0 === xh || bh.w === Bh.w && bh.h === Bh.h);
                Zh(bh, Bh) > 1 ? (oh("overlap", "error", bh, `overlaps ${Bh.label}: a tap there is ambiguous`), oh("overlap", "error", Bh, `overlaps ${bh.label}: a tap there is ambiguous`)) : !Rh && xh < kh.d.minGap && (oh("crowded", "warn", bh, `${xh} px from ${Bh.label}, under ${kh.d.minGap} px`), oh("crowded", "warn", Bh, `${xh} px from ${bh.label}, under ${kh.d.minGap} px`))
              }
            for (const Oh of Rh) {
              Oh.size < kh.d.minText && nh.push({
                rule: "small-text",
                severity: "warn",
                label: Oh.label,
                id: null,
                detail: `${Oh.size} px text, under ${kh.d.minText} px`
              });
              for (const hh of Vh) {
                const bh = Oh.lines.some((bh => Zh(bh, hh) > 1));
                !Oh.within.includes(hh.id) && bh && oh("text-over-target", "warn", hh, `${Oh.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return nh
          }(Hh, ph);
        let Ih = `<svg width="${Yh}" height="${Qh}" style="position:absolute;inset:0">`;
        if (ph) {
          for (const bh of [0, Yh]) Ih += `<circle cx="${bh}" cy="${Qh}" r="${kh.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const hh = Oh(Yh, Qh);
          Ih += `<rect x="${hh.x}" y="${hh.y}" width="${hh.w}" height="${hh.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        bh.innerHTML = `${Ih}</svg>`;
        for (const Bh of Lh) {
          const hh = ih[Rh(Bh.id, dh)],
            xh = document.createElement("div");
          xh.style.cssText = `position:absolute;left:${Bh.x}px;top:${Bh.y}px;width:${Bh.w}px;height:${Bh.h}px;box-sizing:border-box;border:2px solid ${hh}`;
          const Vh = document.createElement("span");
          Vh.textContent = `${Bh.w}\xd7${Bh.h}`, Vh.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${hh};color:#000`, xh.append(Vh), bh.append(xh)
        }
        const Jh = dh.filter((hh => "error" === hh.severity)),
          Sh = dh.filter((hh => "warn" === hh.severity)),
          ah = Lh.map((hh => Math.min(hh.w, hh.h))),
          Nh = `touch audit ${Yh}\xd7${Qh}${ph?", game HUD":""}: ${Lh.length} targets${ah.length>0?`, smallest ${Math.min(...ah)} px`:""}, ${Jh.length} errors, ${Sh.length} warnings`;
        Bh.textContent = [Nh, ...[...Jh, ...Sh].map((hh => `${hh.severity} ${hh.rule}: ${hh.label}: ${hh.detail}`)), ...Hh.underOverlay.map((hh => `left out: ${hh}`)), "targets:", ...Lh.map((hh => `${hh.label} ${hh.w}\xd7${hh.h} at ${hh.x},${hh.y}${hh.frequent?" (frequent)":""}`))].join("\n"), Nh !== nh && (nh = Nh, (0, Ch.h)("touch", Nh))
      };
      Yh(), setInterval(Yh, 2e3)
    }
  },
  8162: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh
    });
    const xh = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);