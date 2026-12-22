export const id = 107;
export const ids = [107];
export const modules = {
  12877: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => GI,
      i: () => vI,
      j: () => yI
    });
    var AI = eI(6751),
      XI = eI(12844),
      aI = eI(4284);
    const KI = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      SI = ".HotBarContainer.Touch .TouchInventoryKeys";

    function fI(II) {
      return KI.find((LI => II.matches(LI.key)))
    }

    function GI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = fI(II)) || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : null
    }

    function uI(II) {
      const LI = II.getBoundingClientRect(),
        eI = function(II) {
          var LI;
          const eI = fI(II),
            AI = null === (LI = II.parentElement) || void 0 === LI ? void 0 : LI.style;
          return eI && AI ? {
            x: parseFloat(AI.getPropertyValue(eI.x)) || 0,
            y: parseFloat(AI.getPropertyValue(eI.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(II);
      return {
        left: LI.left - eI.x,
        top: LI.top - eI.y,
        right: LI.right - eI.x,
        bottom: LI.bottom - eI.y,
        width: LI.width,
        height: LI.height,
        move: eI
      }
    }

    function yI(II, LI) {
      return II.classList.contains((0, aI.K)(LI))
    }

    function TI(II, LI) {
      return ["hotbar", "inventory", LI].some((LI => II.classList.contains((0, aI.K)(LI)) || "" !== II.style.getPropertyValue((0, aI.O)(LI))))
    }

    function HI(II) {
      return Math.abs(II) < 1 ? 0 : Math.round(II)
    }

    function vI(II) {
      var LI, eI;
      let aI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
        var LI;
        const eI = II.defaultView;
        if (!eI || !II.body) return null;
        let AI = cI.get(II);
        null !== (LI = AI) && void 0 !== LI && LI.isConnected || (AI = II.createElement("div"), AI.setAttribute("aria-hidden", "true"), AI.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", II.body.appendChild(AI), cI.set(II, AI));
        const XI = AI.getBoundingClientRect();
        if (XI.width <= 0 || XI.height <= 0) return null;
        return {
          top: XI.top,
          right: eI.innerWidth - XI.right,
          bottom: eI.innerHeight - XI.bottom,
          left: XI.left
        }
      }(II);
      const fI = II.querySelector(SI),
        GI = II.defaultView;
      if (!fI || !GI || null === aI || fI.classList.contains("InventoryOpen") || fI.closest(".TouchInventoryOpen") || fI.querySelector("[data-pressing]")) return;
      const vI = AI.e.heldHudSize(),
        JI = (0, XI.L)(null !== (LI = null === vI || void 0 === vI ? void 0 : vI.width) && void 0 !== LI ? LI : GI.innerWidth, null !== (eI = null === vI || void 0 === vI ? void 0 : vI.height) && void 0 !== eI ? eI : GI.innerHeight, aI),
        BI = KI.map((LI => {
          var eI;
          const AI = fI.querySelector(LI.key),
            XI = AI ? uI(AI) : null;
          return {
            vars: LI,
            was: null !== (eI = null === XI || void 0 === XI ? void 0 : XI.move) && void 0 !== eI ? eI : {
              x: 0,
              y: 0
            },
            box: XI && XI.width > 0 && XI.height > 0 ? XI : null,
            placed: TI(II.documentElement, LI.id),
            ownMove: yI(II.documentElement, LI.id)
          }
        })),
        [hI, pI] = BI,
        zI = hI.box && pI.box && !hI.ownMove && !pI.ownMove && (hI.placed || pI.placed) && hI.box.left < pI.box.right && pI.box.left < hI.box.right ? (0, XI.R)([hI.box, pI.box]) : null;
      for (const {
          vars: AI,
          was: KI,
          box: SI,
          placed: uI
        }
        of BI) {
        let II = {
          x: 0,
          y: 0
        };
        if (uI && !SI) continue;
        const LI = null !== zI && void 0 !== zI ? zI : uI ? SI : null;
        if (LI) {
          const eI = (0, XI.P)(LI, JI);
          II = {
            x: HI(eI.x),
            y: HI(eI.y)
          }
        }
        II.x === KI.x && II.y === KI.y || (0 === II.x && 0 === II.y ? (fI.style.removeProperty(AI.x), fI.style.removeProperty(AI.y), AI.on && fI.style.removeProperty(AI.on)) : (fI.style.setProperty(AI.x, `${II.x}px`), fI.style.setProperty(AI.y, `${II.y}px`), AI.on && fI.style.setProperty(AI.on, "1")))
      }
    }
    const cI = new WeakMap
  },
  12867: (II, LI, eI) => {
    eI.d(LI, {
      A: () => cI,
      C: () => HI,
      D: () => GI,
      G: () => vI,
      K: () => wI,
      M: () => mI,
      N: () => uI,
      b: () => XI,
      e: () => aI,
      f: () => JI,
      i: () => SI,
      j: () => KI,
      k: () => zI,
      n: () => yI,
      r: () => CI,
      u: () => fI,
      w: () => pI
    });
    var AI = eI(12873);
    const XI = 6,
      aI = 4,
      KI = ["HudMove-inventory", "HudLocked-inventory"],
      SI = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function fI(II) {
      return II.contains("TouchHotbar") && !II.contains("TouchHotbarKeysAbove") && !KI.some((LI => II.contains(LI)))
    }

    function GI(II) {
      let {
        left: LI,
        right: eI,
        height: AI,
        rowTop: KI,
        besideBottom: SI,
        obstacles: fI
      } = II;
      const GI = fI.filter((II => II.left < eI + XI && II.right > LI - XI));
      let uI = SI;
      for (let XI = 0; XI <= GI.length; XI++) {
        const II = GI.filter((II => II.top < uI + aI && II.bottom > uI - AI - aI));
        if (0 === II.length) break;
        uI = Math.min(...II.map((II => II.top))) - aI
      }
      return uI === SI ? null : Math.ceil(KI - uI)
    }

    function uI(II) {
      let {
        start: LI,
        end: eI,
        width: AI,
        zoneRight: aI
      } = II;
      const KI = Math.max(0, Math.floor(eI - LI - AI));
      return null === aI ? 0 : Math.min(KI, Math.max(0, Math.ceil(aI + XI - LI)))
    }

    function yI(II) {
      var LI;
      const eI = II.querySelector(".JoystickZone"),
        AI = null === eI || void 0 === eI ? void 0 : eI.getBoundingClientRect();
      if (!eI || !AI || 0 === AI.width) return null;
      const XI = null === (LI = eI.parentElement) || void 0 === LI ? void 0 : LI.getBoundingClientRect();
      return XI && XI.width > 0 ? Math.min(AI.right, XI.left + XI.width * TI) : AI.right
    }
    const TI = .35;

    function HI(II) {
      return Array.from(II.children).filter((II => !II.classList.contains("HotBarRow")))
    }

    function vI(II, LI, eI, AI) {
      let XI = II;
      for (let aI = 0; aI < LI.length; aI++) {
        const II = eI(XI),
          aI = LI.filter((LI => LI.left < II.right && LI.right > II.left && LI.top < II.bottom && LI.bottom > II.top));
        if (0 === aI.length) break;
        XI = AI(Math.min(...aI.map((II => II.top))))
      }
      return XI
    }

    function cI(II) {
      return function(II) {
        const LI = [],
          eI = (II, AI) => {
            const XI = II.getBoundingClientRect();
            if (XI.width > 0 && XI.height > 0) LI.push(II);
            else if (AI < 2)
              for (const LI of Array.from(II.children)) eI(LI, AI + 1)
          };
        for (const AI of II) eI(AI, 0);
        return LI
      }(HI(II).flatMap((II => II.classList.contains("AuraBarWrapper") ? [] : II.classList.contains("BottomScreenStatBarList") ? Array.from(II.children) : [II]))).filter((II => !II.matches(JI)))
    }
    const JI = "[data-over-keys]",
      BI = 8;

    function hI(II, LI, eI) {
      const AI = (II.top + II.bottom) / 2;
      let XI = II.bottom;
      for (let KI = 0; KI <= LI.length; KI++) {
        const eI = XI - (II.bottom - II.top),
          aI = LI.filter((LI => LI.left < II.right && LI.right > II.left && LI.top < XI + BI && LI.bottom > eI));
        if (0 === aI.length) break;
        const KI = aI.reduce(((II, LI) => LI.top < II.top ? LI : II));
        if (KI.top < AI && KI.bottom < II.bottom) return 0;
        XI = KI.top - BI
      }
      const aI = Math.ceil(II.bottom - XI);
      return II.top - aI < eI ? 0 : aI
    }

    function pI(II) {
      const LI = II.querySelector(".BottomMiddleElements"),
        eI = LI ? Array.from(LI.querySelectorAll(JI)) : [];
      if (0 === eI.length || II.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const XI = Array.from(II.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(AI.f).filter((II => null !== II));
      for (const AI of eI) {
        const II = AI.getBoundingClientRect(),
          LI = parseFloat(AI.style.getPropertyValue("--over-keys-lift")) || 0,
          eI = II.width > 0 ? hI({
            left: II.left,
            top: II.top + LI,
            right: II.right,
            bottom: II.bottom + LI
          }, XI, 0) : 0;
        eI !== LI && (0 === eI ? AI.style.removeProperty("--over-keys-lift") : AI.style.setProperty("--over-keys-lift", `${eI}px`))
      }
    }

    function zI(II, LI) {
      var eI;
      const AI = null === (eI = II.querySelector(":scope > .AuraBarWrapper")) || void 0 === eI ? void 0 : eI.getBoundingClientRect();
      return (AI && AI.height > 0 ? AI.top : LI) - aI
    }
    const dI = ".BottomScreenMessage, [data-passing-over-row]";

    function CI(II, LI, eI, AI, XI) {
      const aI = II => II.map((II => II.getBoundingClientRect())),
        KI = GI({
          ...eI,
          obstacles: aI(eI.obstacles.filter((II => !II.matches(dI))))
        }),
        SI = LI.ownerDocument.defaultView,
        fI = `${null===SI||void 0===SI?void 0:SI.innerWidth}x${null===SI||void 0===SI?void 0:SI.innerHeight}:${AI}:${Math.round(eI.rowTop)}`,
        uI = II.get(LI),
        yI = (null === uI || void 0 === uI ? void 0 : uI.at) === fI ? (TI = uI.rise, HI = KI, null === TI ? HI : null === HI ? TI : Math.max(TI, HI)) : KI;
      var TI, HI;
      const vI = GI({
        ...eI,
        besideBottom: null === yI ? eI.besideBottom : eI.rowTop - yI,
        obstacles: aI(eI.obstacles)
      });
      return XI && II.set(LI, {
        at: fI,
        rise: yI
      }), null !== vI && void 0 !== vI ? vI : yI
    }

    function wI(II, LI, eI, AI) {
      var XI;
      return (null === LI || void 0 === LI ? void 0 : LI.shift) !== eI.shift && II.style.setProperty(AI.shift, `${eI.shift}px`), (null === LI || void 0 === LI ? void 0 : LI.rise) !== eI.rise && mI(II, AI.riseClass, AI.rise, eI.rise), (null !== (XI = null === LI || void 0 === LI ? void 0 : LI.shift) && void 0 !== XI ? XI : 0) !== eI.shift
    }

    function mI(II, LI, eI, AI) {
      II.classList.toggle(LI, null !== AI), null === AI ? II.style.removeProperty(eI) : II.style.setProperty(eI, `${AI}px`)
    }
  },
  12863: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI
    });
    var AI = eI(12867),
      XI = eI(4284),
      aI = eI(1360),
      KI = eI(12877);
    const SI = new WeakMap,
      fI = new WeakMap,
      GI = new WeakMap,
      uI = 1.9;

    function yI(II) {
      TI(II) && TI(II)
    }

    function TI(II) {
      var LI, eI, yI;
      const TI = II.documentElement,
        HI = TI.classList;
      if (!HI.contains("TouchHotbar") || !HI.contains("TouchHotbarKeysAbove") || AI.j.some((II => HI.contains(II))) || !1 !== (null === (LI = II.defaultView) || void 0 === LI || null === (eI = LI.matchMedia) || void 0 === eI ? void 0 : eI.call(LI, aI.f).matches)) return !1;
      const vI = II.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        cI = null === vI || void 0 === vI ? void 0 : vI.closest(".BottomMiddleElements"),
        JI = null === vI || void 0 === vI ? void 0 : vI.parentElement,
        BI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".HotBarGameItemsContainer");
      if (!vI || !cI || !JI || !BI || cI.classList.contains("TouchInventoryOpen") || vI.querySelector("[data-pressing]")) return !1;
      const hI = function(II, LI) {
          const eI = II.getBoundingClientRect();
          if (0 === eI.width) return null;
          const AI = [eI, ...Array.from(II.children).filter((II => {
            const eI = (0, KI.h)(II);
            return null !== eI && !(0, KI.j)(LI, eI)
          })).map((II => (0, KI.e)(II))).filter((II => II.width > 0))];
          return {
            left: Math.min(...AI.map((II => II.left))),
            top: Math.min(...AI.map((II => II.top))),
            right: Math.max(...AI.map((II => II.right))),
            bottom: Math.max(...AI.map((II => II.bottom)))
          }
        }(vI, TI),
        pI = fI.get(cI),
        zI = {
          shift: 0,
          rise: null
        };
      let dI = 0;
      if (hI) {
        var CI;
        const LI = BI.getBoundingClientRect(),
          eI = hI.right - hI.left,
          aI = hI.bottom - hI.top;
        zI.shift = (0, AI.N)({
          start: LI.left,
          end: LI.right,
          width: eI,
          zoneRight: (0, AI.n)(II)
        });
        const fI = JI.getBoundingClientRect().top,
          GI = (0, AI.k)(cI, fI),
          yI = (0, AI.A)(cI).filter((II => !II.classList.contains("BottomScreenMessage"))),
          HI = LI.left + zI.shift;
        if (zI.rise = (0, AI.r)(SI, cI, {
            left: HI,
            right: HI + eI,
            height: aI,
            rowTop: fI,
            besideBottom: GI,
            obstacles: yI
          }, `${Math.round(LI.left)}+${zI.shift}:${Math.round(eI)}x${Math.round(aI)}`, (null !== (CI = null === pI || void 0 === pI ? void 0 : pI.shift) && void 0 !== CI ? CI : 0) === zI.shift), (0, KI.j)(TI, "shop") || (0, KI.j)(TI, "bag")) {
          const LI = uI * (0, XI.Z)(II),
            eI = null !== zI.rise ? fI - zI.rise : fI - AI.e - (vI.classList.contains("NoAuraBar") ? 0 : LI);
          dI = Math.round(fI - AI.e - LI - eI)
        }
      }
      return fI.set(cI, zI), (null !== (yI = GI.get(cI)) && void 0 !== yI ? yI : 0) !== dI && (0 === dI ? cI.style.removeProperty("--touch-keys-above-moved-drop") : cI.style.setProperty("--touch-keys-above-moved-drop", `${dI}px`), GI.set(cI, dI)), (0, AI.K)(cI, pI, zI, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12883: (II, LI, eI) => {
    eI.d(LI, {
      b: () => CI
    });
    var AI = eI(12844),
      XI = eI(12873),
      aI = eI(1360),
      KI = eI(12867),
      SI = eI(12877);
    const fI = 6;
    var GI = eI(12863);
    const uI = 8,
      yI = 10,
      TI = 6.5;

    function HI(II) {
      var LI, eI, AI, aI;
      const SI = II.querySelector(".BottomMiddleElements"),
        fI = null === SI || void 0 === SI || null === (LI = SI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === LI ? void 0 : LI.getBoundingClientRect();
      if (!SI || !fI || 0 === fI.width || SI.classList.contains("TouchInventoryOpen")) return;
      const GI = null === (eI = SI.querySelector(":scope > .AuraBarWrapper")) || void 0 === eI ? void 0 : eI.getBoundingClientRect(),
        HI = parseFloat(null !== (AI = null === (aI = II.defaultView) || void 0 === aI ? void 0 : aI.getComputedStyle(II.documentElement).fontSize) && void 0 !== AI ? AI : "") || 16,
        vI = [...(0, KI.A)(SI), ...Array.from(SI.querySelectorAll(KI.f)), ...Array.from(SI.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((II => II.classList.contains("TouchInventoryKey") ? (0, XI.f)(II) : II.getBoundingClientRect())).filter((II => null !== II && II.right > II.left && II.bottom > II.top)),
        cI = GI && GI.height > 0 ? null : function(II) {
          let {
            slotsLeft: LI,
            slotsRight: eI,
            slotsTop: AI,
            reach: XI,
            minRoom: aI,
            boxes: KI
          } = II, SI = eI + uI;
          for (const GI of KI) GI.left < eI && GI.right > LI && GI.top < AI && GI.bottom > AI - XI && (SI = Math.min(SI, GI.left));
          const fI = Math.floor(SI - uI - LI);
          return fI >= aI ? fI : null
        }({
          slotsLeft: fI.left,
          slotsRight: fI.right,
          slotsTop: fI.top,
          reach: TI * HI,
          minRoom: yI * HI,
          boxes: vI
        }),
        JI = null === cI ? "" : `${cI}px`;
      SI.style.getPropertyValue("--selected-name-room") !== JI && (0, KI.M)(SI, "NameOverSlots", "--selected-name-room", cI)
    }
    var vI = eI(12890);

    function cI(II) {
      var LI, eI, AI, XI;
      let aI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LI => (0, KI.D)({
        ...II,
        ...LI
      });
      if (II.shopMoved) return {
        overSlots: !0,
        shift: (0, KI.N)({
          start: II.slotsLeft,
          end: II.slotsRight,
          width: II.width,
          zoneRight: II.zoneRight
        }),
        rise: null
      };
      const SI = null !== (LI = II.endLift) && void 0 !== LI ? LI : 0,
        fI = Math.min(null !== (eI = II.roomWidth) && void 0 !== eI ? eI : II.width, II.width),
        GI = Math.min(null !== (AI = II.roomHeight) && void 0 !== AI ? AI : II.height, II.height),
        uI = SI > 0 || fI !== II.width || GI !== II.height,
        yI = {
          left: II.endRight - fI,
          right: II.endRight,
          height: GI,
          besideBottom: II.endBottom,
          judge: uI
        },
        TI = function(II, LI, eI, AI) {
          const XI = KI.b;
          return hI(II, LI, eI, AI, II.touchKeys, XI, (II => ({
            left: LI.left - XI,
            top: II - LI.height - XI,
            right: LI.right + XI,
            bottom: II + XI
          })))
        }(II, yI, aI(yI), aI);
      if (!uI) return {
        overSlots: !1,
        shift: 0,
        rise: JI(II, BI(II, yI, TI, aI))
      };
      const HI = II.endBottom - SI,
        vI = null === TI ? HI : Math.min(HI, II.rowTop - TI),
        cI = {
          left: II.endRight - II.width,
          right: II.endRight,
          height: II.height,
          besideBottom: vI
        },
        pI = vI === HI ? aI(cI) : null !== (XI = aI(cI)) && void 0 !== XI ? XI : Math.ceil(II.rowTop - vI);
      return {
        overSlots: !1,
        shift: 0,
        rise: JI(II, BI(II, cI, pI, aI))
      }
    }

    function JI(II, LI) {
      return null === LI ? null : Math.min(LI, Math.max(0, Math.floor(II.rowTop - II.height)))
    }

    function BI(II, LI, eI, AI) {
      var XI;
      const aI = LI.right - Math.max(II.width, pI);
      return hI(II, LI, eI, AI, null !== (XI = II.keyFaces) && void 0 !== XI ? XI : [], KI.e, (eI => ({
        left: aI,
        top: eI - Math.max(II.height, pI),
        right: LI.right,
        bottom: eI
      })))
    }

    function hI(II, LI, eI, AI, XI, aI, SI) {
      return (0, KI.G)(eI, XI, (eI => SI(null === eI ? LI.besideBottom : II.rowTop - eI)), (eI => {
        var XI;
        const KI = eI - aI;
        return null !== (XI = AI({
          ...LI,
          besideBottom: KI,
          judge: !0
        })) && void 0 !== XI ? XI : Math.ceil(II.rowTop - KI)
      }))
    }
    const pI = 36,
      zI = new WeakMap,
      dI = new WeakMap;

    function CI(II) {
      let {
        inGame: LI = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      wI(II) && wI(II), (0, GI.b)(II), (0, vI.o)(II), LI && (0, SI.i)(II), (0, KI.w)(II), HI(II)
    }

    function wI(II) {
      var LI, eI;
      const XI = II.documentElement.classList,
        GI = (0, SI.j)(II.documentElement, "shop"),
        uI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        yI = null === uI || void 0 === uI ? void 0 : uI.parentElement,
        TI = null === uI || void 0 === uI ? void 0 : uI.closest(".BottomMiddleElements"),
        HI = null === TI || void 0 === TI ? void 0 : TI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!uI || !yI || !TI || !HI || TI.classList.contains("TouchInventoryOpen")) return !1;
      const vI = zI.get(TI);
      if (function(II, LI) {
          var eI;
          return !(!II.contains("TouchHotbar") || !II.contains("TouchHotbarBagOnly")) && (KI.j.some((LI => II.contains(LI))) || II.contains("HudMove-shop") && !0 === (null === LI || void 0 === LI || null === (eI = LI.matchMedia) || void 0 === eI ? void 0 : eI.call(LI, aI.f).matches))
        }(XI, II.defaultView)) return mI(TI, vI, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, KI.u)(XI) || GI && (null === (LI = II.defaultView) || void 0 === LI || null === (eI = LI.matchMedia) || void 0 === eI || !eI.call(LI, aI.d).matches)) return !1;
      const JI = uI.getBoundingClientRect(),
        BI = function(II) {
          const LI = II.querySelector(".BagKey"),
            eI = LI.offsetHeight;
          if (0 === eI) return null;
          const AI = II.getBoundingClientRect(),
            XI = Math.max(0, LI.getBoundingClientRect().height - eI);
          return {
            right: AI.right,
            bottom: AI.bottom - eI - fI,
            lift: XI
          }
        }(yI);
      if (0 === JI.width || null === BI) return !1;
      const hI = HI.getBoundingClientRect(),
        pI = yI.getBoundingClientRect().top,
        CI = (0, KI.A)(TI),
        wI = cI({
          slotsLeft: hI.left,
          slotsRight: hI.right,
          width: JI.width,
          height: JI.height,
          roomWidth: uI.offsetWidth || JI.width,
          roomHeight: uI.offsetHeight || JI.height,
          zoneRight: (0, KI.n)(II),
          rowTop: pI,
          obstacles: [],
          endRight: BI.right,
          endBottom: BI.bottom,
          endLift: BI.lift,
          touchKeys: (0, AI.w)(II.querySelectorAll(sI)),
          keyFaces: UI(II),
          shopMoved: GI
        }, (II => {
          var LI, eI;
          return (0, KI.r)(dI, TI, {
            ...II,
            rowTop: pI,
            obstacles: CI
          }, `end ${Math.round(BI.bottom-II.besideBottom)}:${Math.round(II.right-II.left)}x${Math.round(II.height)}`, !(null !== (LI = II.judge) && void 0 !== LI && LI) && !(null !== (eI = null === vI || void 0 === vI ? void 0 : vI.overSlots) && void 0 !== eI && eI))
        }));
      return mI(TI, vI, wI)
    }

    function mI(II, LI, eI) {
      var AI;
      zI.set(II, eI), (null === LI || void 0 === LI ? void 0 : LI.overSlots) !== eI.overSlots && II.classList.toggle("ShopOverSlots", eI.overSlots);
      return (0, KI.K)(II, LI, eI, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (AI = null === LI || void 0 === LI ? void 0 : LI.overSlots) && void 0 !== AI && AI) !== eI.overSlots
    }

    function UI(II) {
      return Array.from(II.querySelectorAll(sI)).flatMap((II => {
        const LI = II.firstElementChild ? (0, XI.e)(II) : null;
        return LI && LI.right > LI.left && LI.bottom > LI.top ? [LI] : []
      }))
    }
    const sI = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  12890: (II, LI, eI) => {
    eI.d(LI, {
      e: () => hI,
      f: () => pI,
      h: () => cI,
      k: () => JI,
      o: () => dI,
      p: () => zI
    });
    var AI = eI(12844),
      XI = eI(12867),
      aI = eI(12877),
      KI = eI(1360),
      SI = eI(6727),
      fI = eI(7528);
    const GI = 36;

    function uI(II) {
      return {
        box: II,
        gap: fI.b.minGap
      }
    }
    const yI = new WeakMap,
      TI = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function HI(II, LI) {
      var eI;
      const AI = `${LI.x},${LI.y}`;
      if ((null !== (eI = yI.get(II)) && void 0 !== eI ? eI : "0,0") !== AI) {
        yI.set(II, AI);
        for (const [eI, XI] of [
            [TI[0], 0 === LI.x ? "" : `${LI.x}px`],
            [TI[1], 0 === LI.y ? "" : `${LI.y}px`],
            [TI[2], "0,0" === AI ? "" : "1"]
          ]) "" === XI ? II.style.removeProperty(eI) : II.style.setProperty(eI, XI)
      }
    }
    const vI = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      cI = ".LeftCentre",
      JI = `${cI} .CustomIcon`,
      BI = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      hI = ".InGameHeaderAndChat",
      pI = `${hI} > .Chat`;

    function zI(II) {
      const {
        classList: LI,
        style: eI
      } = II, AI = LI.contains("Resting") || LI.contains("AutorunHome");
      return [LI.contains("Resting"), AI, eI.display, eI.width, AI ? eI.transform : "" !== eI.transform].join("|")
    }

    function dI(II) {
      var LI;
      const eI = II.documentElement.classList,
        fI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        yI = null === fI || void 0 === fI ? void 0 : fI.closest(".BottomMiddleElements"),
        TI = null !== yI && void 0 !== yI ? yI : II.querySelector(".BottomMiddleElements"),
        cI = II.defaultView,
        hI = (0, aI.j)(II.documentElement, "shop"),
        pI = (0, XI.u)(eI) && !hI;
      if (!fI || !yI || !cI || !eI.contains("TouchHotbar") || hI || !pI && (!eI.contains("TouchHotbarKeysAbove") || !0 !== (null === (LI = cI.matchMedia) || void 0 === LI ? void 0 : LI.call(cI, KI.f).matches)) || "hidden" === getComputedStyle(fI).visibility) return void(TI && HI(TI, {
        x: 0,
        y: 0
      }));
      if (fI.closest(".InventoryOpen") || II.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const zI = function(II, LI) {
        const eI = II.querySelector(".JoystickZone .Joystick"),
          XI = null === eI || void 0 === eI ? void 0 : eI.closest(".JoystickZone");
        if (!eI || !XI) return null;
        const aI = eI.classList.contains("Resting"),
          KI = aI && II.documentElement.classList.contains(SI.b),
          fI = function(II) {
            let {
              resting: LI,
              shown: eI,
              placed: AI
            } = II;
            return LI ? eI ? "drawn" : "none" : eI ? AI ? "hold" : "drawn" : "placeholder"
          }({
            resting: aI || eI.classList.contains("AutorunHome"),
            shown: !KI && "none" !== LI.getComputedStyle(eI).display,
            placed: "" !== eI.style.transform
          });
        if ("hold" === fI || "none" === fI) return "hold" === fI ? "hold" : null;
        const GI = XI.getBoundingClientRect();
        if (0 === GI.width || 0 === GI.height) return null;
        const uI = "drawn" === fI && (aI || eI.classList.contains("AutorunHome")) ? function(II, LI) {
          const eI = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(II.style.transform),
            AI = parseFloat(II.style.width);
          if (!eI || !(AI > 0)) return null;
          const XI = LI.left + Number(eI[1]),
            aI = LI.top + Number(eI[2]);
          return {
            left: XI,
            top: aI,
            right: XI + AI,
            bottom: aI + AI
          }
        }(eI, GI) : null;
        if (uI) return uI;
        if ("drawn" === fI) {
          var yI;
          const II = (null !== (yI = eI.querySelector(".JoystickBase")) && void 0 !== yI ? yI : eI).getBoundingClientRect();
          return II.width > 0 ? (0, AI.h)(II) : null
        }
        const TI = parseFloat(eI.style.width);
        if (!(TI > 0)) return null;
        const HI = GI.left + .15 * LI.innerWidth,
          vI = GI.top + .5 * LI.innerHeight;
        return {
          left: HI,
          top: vI,
          right: HI + TI,
          bottom: vI + TI
        }
      }(II, cI);
      if ("hold" === zI) return;
      HI(yI, {
        x: 0,
        y: 0
      });
      const dI = (0, aI.e)(fI);
      if (0 === dI.width) return;
      const CI = {
          left: Math.min(dI.left, dI.right - GI),
          top: Math.min(dI.top, dI.bottom - GI),
          right: dI.right,
          bottom: dI.bottom
        },
        wI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        mI = wI && "hidden" !== getComputedStyle(wI).visibility ? (0, aI.e)(wI) : null,
        UI = mI && mI.width > 0 && mI.height > 0 ? [{
          left: mI.left,
          top: Math.min(mI.top, mI.bottom - GI),
          right: Math.max(mI.right, mI.left + GI),
          bottom: mI.bottom
        }] : [],
        sI = pI ? (0, XI.A)(yI) : [],
        WI = (0, AI.w)([...II.querySelectorAll(vI), ...sI]),
        FI = {
          left: 0,
          top: 0,
          right: cI.innerWidth,
          bottom: cI.innerHeight
        };
      if (pI) return void HI(yI, function(II, LI, eI, aI) {
        if (!LI || !(0, AI.o)(II, (0, AI.E)(LI, XI.b), 0)) return {
          x: 0,
          y: 0
        };
        const KI = (0, XI.G)(Math.floor(LI.top - XI.b - II.bottom), aI, (LI => ({
          left: II.left,
          top: II.top + LI,
          right: II.right,
          bottom: II.bottom + LI
        })), (LI => Math.floor(LI - XI.b - II.bottom)));
        return II.top + KI >= eI.top ? {
          x: 0,
          y: KI
        } : {
          x: 0,
          y: 0
        }
      }(CI, zI, FI, UI.concat(WI)));
      var lI;
      HI(yI, function(II, LI, eI, XI, aI) {
        var KI, SI, fI;
        const GI = LI.map((II => {
            let {
              box: LI,
              gap: eI
            } = II;
            return (0, AI.E)(LI, eI)
          })),
          uI = LI => ({
            left: II.left + LI.x,
            top: II.top + LI.y,
            right: II.right + LI.x,
            bottom: II.bottom + LI.y
          }),
          yI = (II, LI) => !II.some((II => (0, AI.o)(uI(LI), II, 0)));
        if (yI(GI, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const TI = GI.flatMap((LI => [{
            x: 0,
            y: LI.top - II.bottom
          }, {
            x: 0,
            y: LI.bottom - II.top
          }, {
            x: LI.left - II.right,
            y: 0
          }, {
            x: LI.right - II.left,
            y: 0
          }])).sort(((II, LI) => Math.abs(II.x) + Math.abs(II.y) - (Math.abs(LI.x) + Math.abs(LI.y)))),
          HI = II => {
            const LI = uI(II);
            return LI.left >= eI.left && LI.top >= eI.top && LI.right <= eI.right && LI.bottom <= eI.bottom
          },
          vI = null !== (KI = null !== (SI = null !== (fI = TI.find((II => yI(GI, II) && HI(II) && yI(XI, II) && yI(aI, II)))) && void 0 !== fI ? fI : TI.find((II => yI(GI, II) && HI(II) && yI(XI, II)))) && void 0 !== SI ? SI : TI.find(HI)) && void 0 !== KI ? KI : TI[0];
        return {
          x: Math.round(vI.x),
          y: Math.round(vI.y)
        }
      }(CI, (zI ? [(lI = zI, {
        box: lI,
        gap: XI.b
      })] : []).concat((0, AI.w)(II.querySelectorAll(JI)).map(uI)), FI, UI, WI.concat((0, AI.w)(II.querySelectorAll(BI)))))
    }
  },
  12897: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      c: () => yI
    });
    var AI = eI(73),
      XI = eI(6751),
      aI = eI(1114),
      KI = eI(1360),
      SI = eI(1840),
      fI = eI(4284);

    function GI(II, LI) {
      return parseFloat(getComputedStyle(II.documentElement).getPropertyValue(LI))
    }

    function uI(II) {
      var LI, eI;
      if (GI(II, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const AI = II.defaultView;
      return (!0 === (null === AI || void 0 === AI || null === (LI = AI.matchMedia) || void 0 === LI ? void 0 : LI.call(AI, KI.d).matches) || !0 === (null === AI || void 0 === AI || null === (eI = AI.matchMedia) || void 0 === eI ? void 0 : eI.call(AI, KI.f).matches)) && !II.documentElement.classList.contains(fI.n) && GI(II, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function yI() {
      const II = (0, aI.m)(((II, LI) => `${II}:${(0,KI.g)(II,LI)?"portrait":"landscape"}`)),
        [LI, eI] = (0, AI.useState)((() => uI(document)));
      return (0, AI.useLayoutEffect)((() => {
        XI.e.heldHudSize() || eI(uI(document))
      }), [II]), (0, SI.i)(fI.i, (() => {
        eI(uI(document))
      })), LI
    }
  },
  12873: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      f: () => yI,
      g: () => cI
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(12844),
      KI = eI(4284),
      SI = eI(12850),
      fI = eI(12846),
      GI = eI(6254);

    function uI(II) {
      const LI = II.getBoundingClientRect();
      return LI.width > 0 && LI.height > 0 ? (0, aI.h)(LI) : null
    }

    function yI(II) {
      if (II.classList.contains("TouchInventoryKey") && II.classList.contains("Hidden")) return null;
      const LI = II.ownerDocument.documentElement.classList,
        eI = II.classList.contains("ShopKey") ? "HudHide-shop" : II.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== eI && (LI.contains(eI) || LI.contains("HudHide-inventory")) ? null : uI(II)
    }

    function TI(II) {
      const LI = uI(II),
        eI = II.firstElementChild;
      if (null === LI) return null;
      const {
        x: AI,
        y: XI
      } = (0, aI.c)(LI), KI = eI.offsetWidth / 2, SI = eI.offsetHeight / 2;
      return {
        left: AI - KI,
        top: XI - SI,
        right: AI + KI,
        bottom: XI + SI
      }
    }
    const HI = `.TouchInventoryKey, .TouchSprintKey, ${KI.e}`;

    function vI(II, LI) {
      const eI = LI.map((LI => {
        const eI = II.ownerDocument.createElement("div");
        return eI.className = `TouchSlotProbe TouchSlot${LI}`, {
          slot: LI,
          probe: eI
        }
      }));
      II.append(...eI.map((II => {
        let {
          probe: LI
        } = II;
        return LI
      })));
      try {
        const AI = eI.map((II => {
          let {
            slot: LI,
            probe: eI
          } = II;
          return {
            slot: LI,
            face: uI(eI)
          }
        }));
        if (AI.every((II => {
            let {
              face: LI
            } = II;
            return null === LI
          }))) return null;
        const XI = [...II.querySelectorAll(":scope > .TouchKeyHit")].filter((II => II.classList.contains("BoostKey") || !LI.some((LI => II.classList.contains(`TouchSlot${LI}`))))).map(TI),
          KI = [...II.ownerDocument.querySelectorAll(HI)].map(yI);
        return function(II, LI) {
          const eI = [...LI],
            AI = [],
            XI = [];
          for (const {
              face: SI,
              slot: GI
            }
            of II) null !== SI && (eI.some((II => (0, aI.o)(SI, II, fI.b))) ? XI.push(GI) : (AI.push(GI), eI.push(SI)));
          const KI = [...AI, ...XI];
          return II.map((II => {
            let {
              slot: LI,
              face: eI
            } = II;
            return null === eI ? LI : KI.shift()
          }))
        }(AI, [...XI, ...KI].filter((II => null !== II)))
      } finally {
        for (const {
            probe: II
          }
          of eI) II.remove()
      }
    }

    function cI(II, LI) {
      const [eI, aI] = (0, AI.useState)((() => (0, SI.h)(II)));
      return (0, AI.useLayoutEffect)((() => {
        var eI;
        const AI = LI.current;
        if (!AI) return;
        const fI = (0, SI.h)(II),
          uI = () => {
            const II = vI(AI, fI);
            aI((LI => {
              const eI = null !== II && void 0 !== II ? II : LI.length === fI.length ? LI : fI;
              return eI.join() === LI.join() ? LI : eI
            }))
          };
        uI(), window.addEventListener("resize", uI);
        const yI = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(uI);
        null === yI || void 0 === yI || yI.observe(null !== (eI = AI.closest(".BottomRightElements")) && void 0 !== eI ? eI : AI);
        const TI = [(0, XI.j)(KI.i, uI), (0, XI.j)(GI.b, uI), (0, XI.j)(KI.y, uI)];
        return () => {
          window.removeEventListener("resize", uI), null === yI || void 0 === yI || yI.disconnect();
          for (const II of TI) II()
        }
      }), [II, LI]), eI.length === (0, SI.h)(II).length ? eI : (0, SI.h)(II)
    }
  },
  12844: (II, LI, eI) => {
    eI.d(LI, {
      A: () => HI,
      E: () => SI,
      H: () => uI,
      J: () => vI,
      L: () => yI,
      P: () => JI,
      R: () => aI,
      c: () => XI,
      g: () => GI,
      h: () => AI,
      k: () => BI,
      o: () => cI,
      r: () => TI,
      s: () => KI,
      w: () => fI
    });
    const AI = II => ({
      left: II.left,
      top: II.top,
      right: II.right,
      bottom: II.bottom
    });

    function XI(II) {
      return {
        x: (II.left + II.right) / 2,
        y: (II.top + II.bottom) / 2
      }
    }

    function aI(II) {
      return 0 === II.length ? null : II.reduce(((II, LI) => ({
        left: Math.min(II.left, LI.left),
        top: Math.min(II.top, LI.top),
        right: Math.max(II.right, LI.right),
        bottom: Math.max(II.bottom, LI.bottom)
      })))
    }

    function KI(II, LI) {
      const eI = Math.max(0, (LI - (II.right - II.left)) / 2),
        AI = Math.max(0, (LI - (II.bottom - II.top)) / 2);
      return {
        left: II.left - eI,
        top: II.top - AI,
        right: II.right + eI,
        bottom: II.bottom + AI
      }
    }

    function SI(II, LI) {
      return {
        left: II.left - LI,
        top: II.top - LI,
        right: II.right + LI,
        bottom: II.bottom + LI
      }
    }

    function fI(II) {
      return Array.from(II).flatMap((II => {
        const LI = II.getBoundingClientRect();
        return LI.width > 0 && LI.height > 0 ? [AI(LI)] : []
      }))
    }

    function GI(II, LI) {
      return LI.x >= II.left && LI.x <= II.right && LI.y >= II.top && LI.y <= II.bottom
    }

    function uI(II, LI, eI) {
      let AI = null,
        aI = 1 / 0;
      for (const {
          id: XI,
          box: KI
        }
        of LI) {
        const LI = (KI.right - KI.left) * (KI.bottom - KI.top);
        GI(KI, II) && LI < aI && (aI = LI, AI = XI)
      }
      if (null !== AI) return AI;
      let SI = 1 / 0;
      for (const {
          id: fI,
          box: uI
        }
        of LI) {
        if (!GI(KI(uI, eI), II)) continue;
        const LI = XI(uI),
          aI = Math.hypot(II.x - LI.x, II.y - LI.y);
        aI < SI && (SI = aI, AI = fI)
      }
      return AI
    }

    function yI(II, LI, eI) {
      return {
        left: eI.left,
        top: eI.top,
        right: II - eI.right,
        bottom: LI - eI.bottom
      }
    }

    function TI(II, LI, eI, AI) {
      const XI = (II, LI, eI) => Math.max(Math.min(LI, 0), Math.min(Math.max(eI, 0), II));
      return {
        x: XI(LI, AI.left - II.left, AI.right - II.right),
        y: XI(eI, AI.top - II.top, AI.bottom - II.bottom)
      }
    }

    function HI(II, LI, eI, AI, XI) {
      const aI = II.dx * AI + LI,
        KI = II.dy * XI + eI,
        SI = II => Math.max(-1, Math.min(1, II));
      return {
        dx: SI(aI / AI),
        dy: SI(KI / XI)
      }
    }

    function vI(II, LI, eI, AI) {
      return LI <= 0 || eI <= 0 ? 1 : Math.max(.05, Math.min(1, II / LI, AI / eI))
    }

    function cI(II, LI, eI) {
      return Math.min(II.right, LI.right) - Math.max(II.left, LI.left) > eI && Math.min(II.bottom, LI.bottom) - Math.max(II.top, LI.top) > eI
    }

    function JI(II, LI) {
      const eI = (II, LI, eI, AI) => LI - II > AI - eI ? eI - II > LI - AI ? AI - LI : eI - II : II < eI ? eI - II : LI > AI ? AI - LI : 0;
      return {
        x: eI(II.left, II.right, LI.left, LI.right),
        y: eI(II.top, II.bottom, LI.top, LI.bottom)
      }
    }

    function BI(II, LI, eI) {
      return cI(II, {
        left: 0,
        top: 0,
        right: LI,
        bottom: eI
      }, 0)
    }
  },
  12837: (II, LI, eI) => {
    eI.d(LI, {
      C: () => JI,
      D: () => cI,
      c: () => yI,
      g: () => sI,
      k: () => UI,
      m: () => TI,
      o: () => hI,
      p: () => vI,
      q: () => mI,
      r: () => FI,
      t: () => WI,
      x: () => HI,
      y: () => BI
    });
    var AI = eI(12844),
      XI = eI(4191);
    const aI = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(XI.H.map((II => [II, "menu"])))
      },
      KI = {
        ...aI,
        ...Object.fromEntries(XI.Y.map((II => [II, "menuRow"])))
      },
      SI = ["menuRow", "menuChat", "social"],
      fI = XI.z.filter((II => !SI.includes(II))),
      GI = fI.filter((II => !(0, XI.S)(II, !0) && "chat" !== II && "quickChat" !== II)).flatMap((II => "menu" === II ? ["menuRow", ...XI.Y] : [II])),
      uI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = LI ? KI : aI;
        return (LI ? GI : fI).filter((LI => eI[LI] === II))
      },
      yI = new Set(uI("cluster")),
      TI = new Set(uI("inventory")),
      HI = II => "inventory" === II || TI.has(II),
      vI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = (LI ? KI : aI)[II];
        return void 0 === eI ? [] : [eI, ...vI(eI, LI)]
      },
      cI = function(II) {
        return [II, ...vI(II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      JI = (II, LI, eI) => "bag" === II && LI ? eI("inventory") ? ["inventory"] : eI("shop") ? [II, "shop"] : [II] : [II],
      BI = (II, LI, eI, XI) => {
        const aI = II => {
          const aI = LI[II],
            {
              x: KI,
              y: SI
            } = aI && XI(II) ? (0, AI.P)(aI, eI) : {
              x: 0,
              y: 0
            };
          return aI && {
            left: aI.left + KI,
            top: aI.top + SI,
            right: aI.right + KI,
            bottom: aI.bottom + SI
          }
        };
        return II.flatMap((II => {
          const KI = LI[II];
          if ("inventory" !== II || !KI || KI.right - KI.left <= eI.right - eI.left && KI.bottom - KI.top <= eI.bottom - eI.top) return [II];
          const [SI, fI] = [aI("shop"), aI("bag")];
          return SI && fI && !(0, AI.o)(SI, fI, 0) ? ["shop", "bag"].filter(XI) : [II]
        }))
      },
      hI = new Map([
        ["cluster", yI],
        ["inventory", TI]
      ]),
      pI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: II,
          label: `hudLayout:${II}`,
          ...XI.x[II],
          parent: (LI ? KI : aI)[II]
        }
      },
      zI = ["cluster"],
      dI = II => {
        const LI = II ? KI : aI,
          eI = LI => [LI, ...uI(LI, II).flatMap(eI)],
          AI = [...zI, ...(II ? GI : fI).filter((II => !zI.includes(II) && !LI[II]))];
        return AI.flatMap(eI).map((LI => pI(LI, II)))
      },
      CI = dI(!1),
      wI = dI(!0),
      mI = II => II ? wI : CI,
      UI = Object.fromEntries(XI.z.map((II => [II, pI(II)]))),
      sI = "data-hud-el";

    function WI(II, LI, eI, AI) {
      const XI = eI(function(II, LI) {
          return "attack" !== II || LI ? UI[II].label : "hudLayout:attackContext"
        }(II, LI)),
        aI = AI[II];
      return aI ? eI("hudLayout:slotWithKey", {
        slot: XI,
        key: aI
      }) : XI
    }

    function FI(II, LI, eI, AI) {
      return II.map((II => WI(II, LI, eI, AI))).join(", ")
    }
  },
  12850: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      e: () => XI,
      g: () => AI,
      h: () => aI,
      i: () => yI,
      l: () => fI,
      p: () => uI,
      q: () => GI,
      u: () => SI
    });
    const AI = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      XI = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function aI(II) {
      return II ? ["X"] : ["P", "X"]
    }
    const KI = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function SI(II) {
      const LI = II.querySelector(".InGameUi .TouchComponentsButtons");
      if (!LI) return KI;
      const eI = {},
        XI = {};
      for (const KI of AI) {
        const II = LI.querySelector(`.TouchSlot${KI} > .TouchKey`);
        if (II) {
          var aI, SI;
          eI[KI] = II.cloneNode(!0);
          const LI = (null !== (aI = null === (SI = II.querySelector(".TouchKeyLabel")) || void 0 === SI ? void 0 : SI.textContent) && void 0 !== aI ? aI : "").split(/\s+/).filter((II => !/[\d\xd7]/.test(II))).join(" ");
          LI && (XI[KI] = LI)
        }
      }
      const fI = LI => {
          const eI = II.querySelector(`.InGameUi ${LI}`);
          return null !== eI && !eI.classList.contains("Hidden")
        },
        GI = [...II.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((II => II.cloneNode(!0)));
      return {
        faces: Object.keys(eI).length > 0 ? eI : null,
        names: XI,
        shop: fI(".TouchInventoryKey.ShopKey"),
        bag: fI(".TouchInventoryKey.BagKey"),
        sprint: fI(".TouchSprintHit"),
        items: GI.length > 0 ? GI : null
      }
    }

    function fI(II, LI) {
      const {
        faces: eI
      } = II;
      return null === eI || AI.some((II => XI[II] === LI && void 0 !== eI[II]))
    }

    function GI(II, LI) {
      const eI = {};
      for (const AI of [...aI(LI), "G"]) {
        const LI = II.names[AI];
        LI && (eI[XI[AI]] = LI)
      }
      return eI
    }

    function uI(II, LI) {
      const {
        faces: eI
      } = II;
      if (null === eI) return [];
      const AI = new Set(Object.keys(eI).map((II => XI[II])));
      return aI(LI).filter((II => !AI.has(XI[II])))
    }

    function yI(II, LI) {
      II.replaceChildren(...[...LI.childNodes].map((II => II.cloneNode(!0))))
    }
  },
  12846: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => uI
    });
    var AI = eI(12844),
      XI = eI(12837),
      aI = eI(4191),
      KI = eI(4269);
    const SI = 2,
      fI = new Set(["effects"]),
      GI = (II, LI, eI, AI) => {
        const SI = (0, XI.p)(LI, AI).includes(II) ? II : (0, XI.p)(II, AI).includes(LI) ? LI : null;
        if (null === SI || "joystick" === SI || "chat" === SI) return !1;
        const fI = SI === II ? LI : II;
        if ((0, aI.W)(SI)) return (0, KI.u)(fI, eI.hudElements[fI], AI);
        if ("hotbar" !== SI || !(0, XI.x)(fI)) return !0;
        if ((0, aI.O)(eI.hudElements[fI]) || (0, aI.O)(eI.hudElements.inventory)) return !1;
        return !(eI.hudLocked.includes(fI) || eI.hudLocked.includes("inventory")) || (0, aI.M)(eI.hudElements.hotbar)
      };

    function uI(II, LI, eI) {
      let KI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const uI = II => (0, XI.D)(II, KI).some((II => (0, aI.w)(eI.hudElements, II)));
      if (uI(II) || fI.has(II)) return [];
      const yI = II => {
          var LI, AI;
          return "shop" === II && 1 !== (null !== (LI = null === (AI = eI.hudElements.bag) || void 0 === AI ? void 0 : AI[2]) && void 0 !== LI ? LI : 1) || (0, XI.D)(II, KI).some((II => void 0 !== eI.hudElements[II]))
        },
        TI = XI.o.get(II),
        HI = LI.filter((LI => {
          let {
            id: eI
          } = LI;
          return TI ? TI.has(eI) && !uI(eI) : eI === II
        })),
        vI = new Set;
      for (const XI of LI) XI.id === II || null !== TI && void 0 !== TI && TI.has(XI.id) || vI.has(XI.id) || uI(XI.id) || fI.has(XI.id) || HI.some((II => {
        let {
          id: LI,
          box: aI
        } = II;
        return !GI(LI, XI.id, eI, KI) && (yI(LI) || yI(XI.id)) && (0, AI.o)(aI, XI.box, SI)
      })) && vI.add(XI.id);
      return [...vI]
    }
  },
  10203: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => yI
    });
    var AI = eI(73);
    const XI = "data-tab-swipe-ignore",
      aI = {
        [XI]: ""
      },
      KI = 60,
      SI = 2.5,
      fI = 700,
      GI = 24,
      uI = `input, textarea, select, [contenteditable], [${XI}]`;

    function yI(II, LI, eI) {
      const XI = (0, AI.useRef)(eI);
      XI.current = eI, (0, AI.useEffect)((() => {
        const eI = II.current;
        if (!LI || null === eI) return;
        let AI = null;
        const aI = II => {
            AI = null;
            const LI = II.touches[0];
            1 !== II.touches.length || !(II.target instanceof Element) || LI.clientX < GI || LI.clientX > window.innerWidth - GI || null !== II.target.closest(uI) || (AI = {
              x: LI.clientX,
              y: LI.clientY,
              time: II.timeStamp,
              target: II.target
            })
          },
          yI = II => {
            const LI = AI;
            if (AI = null, null === LI || II.touches.length > 0 || II.timeStamp - LI.time > fI) return;
            const aI = II.changedTouches[0],
              GI = aI.clientX - LI.x,
              uI = aI.clientY - LI.y;
            Math.abs(GI) >= KI && Math.abs(GI) >= SI * Math.abs(uI) && ! function(II, LI) {
              for (let eI = II; null !== eI && eI !== LI; eI = eI.parentElement)
                if (eI.scrollWidth > eI.clientWidth + 1) {
                  const II = getComputedStyle(eI).overflowX;
                  if ("auto" === II || "scroll" === II) return !0
                } return !1
            }(LI.target, eI) && XI.current(GI < 0 ? 1 : -1)
          },
          TI = () => {
            AI = null
          };
        return eI.addEventListener("touchstart", aI, {
          passive: !0
        }), eI.addEventListener("touchend", yI, {
          passive: !0
        }), eI.addEventListener("touchcancel", TI, {
          passive: !0
        }), () => {
          eI.removeEventListener("touchstart", aI), eI.removeEventListener("touchend", yI), eI.removeEventListener("touchcancel", TI)
        }
      }), [II, LI])
    }
  },
  12532: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      e: () => AI
    });
    const AI = "controllerOpenKeyboard",
      XI = "controllerKeyboardVisible"
  },
  12672: (II, LI, eI) => {
    eI.d(LI, {
      d: () => BI,
      h: () => dI,
      i: () => zI,
      l: () => pI,
      n: () => CI,
      o: () => wI
    });
    var AI = eI(441),
      XI = eI(73),
      aI = eI(1840),
      KI = eI(1438),
      SI = eI(29),
      fI = eI(42),
      GI = eI(12669);
    const uI = "quickChatPhrases",
      yI = "quickChatCustomPhrasesChanged",
      TI = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      HI = II => {
        if ("string" !== typeof II) return null;
        const LI = II.trim().slice(0, AI.Gc).trim();
        return "" === LI || LI.startsWith("/") ? null : LI
      },
      vI = II => {
        const LI = {};
        if (!Array.isArray(II)) return LI;
        for (const eI of II) {
          if (!Array.isArray(eI)) continue;
          const II = GI.g.find((II => TI[II] === eI[0])),
            AI = HI(eI[1]);
          void 0 !== II && null !== AI && (LI[II] = AI)
        }
        return LI
      };
    let cI = vI(fI.g.getItem(uI));
    const JI = () => {
      cI = vI(fI.g.getItem(uI))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (II => {
      II.key !== fI.g.userKeyToStorageKey(uI) && null !== II.key || (JI(), SI.i.zy(yI, cI))
    }));
    const BI = () => cI,
      hI = II => {
        cI = II;
        const LI = (II => GI.g.flatMap((LI => {
          const eI = II[LI];
          return void 0 === eI ? [] : [
            [TI[LI], eI]
          ]
        })))(II);
        0 === LI.length ? fI.g.removeItem(uI) : fI.g.setItem(uI, LI), SI.i.zy(yI, II)
      },
      pI = (II, LI, eI) => {
        const AI = HI(LI),
          XI = {
            ...cI
          };
        null === AI || AI === eI ? delete XI[II] : XI[II] = AI, XI[II] !== cI[II] && hI(XI)
      },
      zI = II => {
        if (void 0 !== cI[II]) {
          const LI = {
            ...cI
          };
          delete LI[II], hI(LI)
        }
      },
      dI = () => {
        Object.keys(cI).length > 0 && hI({})
      },
      CI = () => (0, aI.m)(yI, cI),
      wI = () => {
        const {
          t: II
        } = (0, KI.C)(), LI = CI();
        return (0, XI.useMemo)((() => GI.g.map((eI => {
          var AI;
          return null !== (AI = LI[eI]) && void 0 !== AI ? AI : II(eI)
        }))), [II, LI])
      }
  },
  12669: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => AI,
      h: () => XI
    });
    const AI = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const XI = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(II) {
          return !(II - this.lastSendMs < 2e3) && (this.lastSendMs = II, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      aI = (II, LI, eI) => {
        if (!II.startsWith("/")) return [];
        const AI = [];
        for (let XI = LI.length - 1; XI >= 0 && AI.length < eI; XI--) {
          const eI = LI[XI].trim();
          eI.startsWith(II) && eI !== II && !AI.includes(eI) && AI.push(eI)
        }
        return AI
      }
  },
  12776: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(26),
      XI = eI(2951),
      aI = eI(1736),
      KI = eI(1784),
      SI = eI(6509);
    const fI = async () => {
      if ((0, KI.j)()) {
        if (!0 !== await aI.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== AI.e.get("gameState")) return
      }
      const II = await (0, SI.b)();
      "stay" !== II && "inGame" === AI.e.get("gameState") && ("save" === II && (0, SI.f)(), (0, XI.f)())
    }
  },
  12827: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      h: () => fI
    });
    var AI = eI(26),
      XI = eI(1713),
      aI = eI(121);
    const KI = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function SI() {
      return (0, aI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, LI) {
        var eI;
        if (!this.deps.enabled()) return;
        const AI = KI[II],
          XI = null !== LI && void 0 !== LI ? LI : AI.pattern;
        if (null === XI) return void console.warn("No vibration pattern for", II);
        const aI = this.deps.now();
        aI - this.lastAnyAt < 40 && AI.priority < this.playingPriority || aI - (null !== (eI = this.lastAt.get(II)) && void 0 !== eI ? eI : -1 / 0) < AI.minGapMs || aI < this.playingUntil && AI.priority < this.playingPriority || (this.lastAt.set(II, aI), this.lastAnyAt = aI, this.playingUntil = aI + XI.reduce(((II, LI) => II + LI), 0), this.playingPriority = AI.priority, this.deps.vibrate(XI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => SI() && AI.e.get("isTouchScreen") && AI.e.get("clientEscMenuOptions").vibration && !(0, XI.g)()
    })
  },
  12736: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => XI
    });
    let AI = null;

    function XI() {
      AI = performance.now()
    }

    function aI() {
      return AI
    }
  },
  12825: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => KI,
      h: () => SI,
      i: () => fI
    });
    var AI = eI(29);
    const XI = "touchSprintChanged";
    let aI = !0;

    function KI() {
      return aI
    }

    function SI(II) {
      II !== aI && (aI = II, AI.i.zy(XI, II))
    }

    function fI(II, LI) {
      return null !== II && null !== LI && II > LI
    }
  },
  7528: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12660: (II, LI, eI) => {
    function AI(II, LI) {
      return !II.hidden && (LI || !II.isRewardedAd)
    }

    function XI(II) {
      return "object" === typeof II ? II.option : II
    }

    function aI(II, LI) {
      var eI;
      if ("dropdown" === (null === (eI = II.userInput) || void 0 === eI ? void 0 : eI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
        for (const eI of II.userInput.dropdownOptions)
          if (XI(eI) === LI) return "object" === typeof eI ? eI.cost : II.cost;
        console.error("Didn't find matching option for dropdown item. Item:", II, "input:", LI)
      }
      return II.cost
    }

    function KI(II, LI, eI) {
      var AI;
      const XI = null !== (AI = eI.excludedPlayers) && void 0 !== AI ? AI : [LI];
      return II.filter((II => !XI.includes(II)))
    }
    eI.d(LI, {
      d: () => aI,
      e: () => XI,
      h: () => KI,
      j: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);