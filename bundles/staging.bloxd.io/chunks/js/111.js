export const id = 111;
export const ids = [111];
export const modules = {
  8552: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      f: () => GC,
      h: () => iC,
      k: () => nC
    });
    var IC = zC(7758),
      wC = zC(8522),
      cC = zC(5257);
    const gC = [{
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
      yC = ".HotBarContainer.Touch .TouchInventoryKeys";

    function kC(CC) {
      return gC.find((FC => CC.matches(FC.key)))
    }

    function GC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = kC(CC)) || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : null
    }

    function vC(CC) {
      var FC;
      const zC = kC(CC),
        IC = null === (FC = CC.parentElement) || void 0 === FC ? void 0 : FC.style;
      return zC && IC ? {
        x: parseFloat(IC.getPropertyValue(zC.x)) || 0,
        y: parseFloat(IC.getPropertyValue(zC.y)) || 0
      } : {
        x: 0,
        y: 0
      }
    }

    function pC(CC) {
      const FC = CC.getBoundingClientRect(),
        zC = vC(CC);
      return {
        left: FC.left - zC.x,
        top: FC.top - zC.y,
        right: FC.right - zC.x,
        bottom: FC.bottom - zC.y,
        width: FC.width,
        height: FC.height,
        move: zC
      }
    }

    function nC(CC, FC) {
      return CC.classList.contains((0, cC.E)(FC))
    }

    function MC(CC, FC) {
      return ["hotbar", "inventory", FC].some((FC => CC.classList.contains((0, cC.E)(FC)) || "" !== CC.style.getPropertyValue((0, cC.M)(FC))))
    }

    function NC(CC) {
      return Math.abs(CC) < 1 ? 0 : Math.round(CC)
    }

    function iC(CC) {
      var FC, zC;
      let cC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC(CC);
      const kC = CC.querySelector(yC),
        GC = CC.defaultView;
      if (!kC || !GC || null === cC || kC.classList.contains("InventoryOpen") || kC.closest(".TouchInventoryOpen") || kC.querySelector("[data-pressing]")) return;
      const vC = IC.d.heldHudSize(),
        iC = (0, wC.D)(null !== (FC = null === vC || void 0 === vC ? void 0 : vC.width) && void 0 !== FC ? FC : GC.innerWidth, null !== (zC = null === vC || void 0 === vC ? void 0 : vC.height) && void 0 !== zC ? zC : GC.innerHeight, cC),
        tC = gC.map((FC => {
          var zC;
          const IC = kC.querySelector(FC.key),
            wC = IC ? pC(IC) : null;
          return {
            vars: FC,
            was: null !== (zC = null === wC || void 0 === wC ? void 0 : wC.move) && void 0 !== zC ? zC : {
              x: 0,
              y: 0
            },
            box: wC && wC.width > 0 && wC.height > 0 ? wC : null,
            placed: MC(CC.documentElement, FC.id),
            ownMove: nC(CC.documentElement, FC.id)
          }
        })),
        [fC, UC] = tC,
        SC = fC.box && UC.box && !fC.ownMove && !UC.ownMove && (fC.placed || UC.placed) && fC.box.left < UC.box.right && UC.box.left < fC.box.right ? (0, wC.I)([fC.box, UC.box]) : null;
      for (const {
          vars: IC,
          was: gC,
          box: yC,
          placed: pC
        }
        of tC) {
        let CC = {
          x: 0,
          y: 0
        };
        if (pC && !yC) continue;
        const FC = null !== SC && void 0 !== SC ? SC : pC ? yC : null;
        if (FC) {
          const zC = (0, wC.H)(FC, iC);
          CC = {
            x: NC(zC.x),
            y: NC(zC.y)
          }
        }
        CC.x === gC.x && CC.y === gC.y || (0 === CC.x && 0 === CC.y ? (kC.style.removeProperty(IC.x), kC.style.removeProperty(IC.y), IC.on && kC.style.removeProperty(IC.on)) : (kC.style.setProperty(IC.x, `${CC.x}px`), kC.style.setProperty(IC.y, `${CC.y}px`), IC.on && kC.style.setProperty(IC.on, "1")))
      }
    }
    const tC = new WeakMap;

    function JC(CC) {
      var FC;
      const zC = CC.defaultView;
      if (!zC || !CC.body) return null;
      let IC = tC.get(CC);
      null !== (FC = IC) && void 0 !== FC && FC.isConnected || (IC = CC.createElement("div"), IC.setAttribute("aria-hidden", "true"), IC.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", CC.body.appendChild(IC), tC.set(CC, IC));
      const wC = IC.getBoundingClientRect();
      return wC.width <= 0 || wC.height <= 0 ? null : {
        top: wC.top,
        right: zC.innerWidth - wC.right,
        bottom: zC.innerHeight - wC.bottom,
        left: wC.left
      }
    }
  },
  8549: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => kC,
      C: () => SC,
      F: () => tC,
      H: () => NC,
      K: () => GC,
      O: () => iC,
      P: () => aC,
      S: () => HC,
      W: () => vC,
      d: () => wC,
      h: () => cC,
      j: () => JC,
      l: () => yC,
      p: () => gC,
      t: () => PC,
      v: () => pC,
      z: () => VC
    });
    var IC = zC(8529);
    const wC = 6,
      cC = 4,
      gC = ["HudMove-inventory", "HudLocked-inventory"],
      yC = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function kC(CC) {
      return CC.contains("TouchHotbar") && !CC.contains("TouchHotbarKeysAbove") && !gC.some((FC => CC.contains(FC)))
    }

    function GC(CC) {
      let {
        left: FC,
        right: zC,
        height: IC,
        rowTop: gC,
        besideBottom: yC,
        obstacles: kC
      } = CC;
      const GC = kC.filter((CC => CC.left < zC + wC && CC.right > FC - wC));
      let vC = yC;
      for (let wC = 0; wC <= GC.length; wC++) {
        const CC = GC.filter((CC => CC.top < vC + cC && CC.bottom > vC - IC - cC));
        if (0 === CC.length) break;
        vC = Math.min(...CC.map((CC => CC.top))) - cC
      }
      return vC === yC ? null : Math.ceil(gC - vC)
    }

    function vC(CC) {
      let {
        start: FC,
        end: zC,
        width: IC,
        zoneRight: cC
      } = CC;
      const gC = Math.max(0, Math.floor(zC - FC - IC));
      return null === cC ? 0 : Math.min(gC, Math.max(0, Math.ceil(cC + wC - FC)))
    }

    function pC(CC) {
      var FC;
      const zC = CC.querySelector(".JoystickZone"),
        IC = null === zC || void 0 === zC ? void 0 : zC.getBoundingClientRect();
      if (!zC || !IC || 0 === IC.width) return null;
      const wC = null === (FC = zC.parentElement) || void 0 === FC ? void 0 : FC.getBoundingClientRect();
      return wC && wC.width > 0 ? Math.min(IC.right, wC.left + wC.width * nC) : IC.right
    }
    const nC = .35;

    function MC(CC) {
      const FC = [],
        zC = (CC, IC) => {
          const wC = CC.getBoundingClientRect();
          if (wC.width > 0 && wC.height > 0) FC.push(CC);
          else if (IC < 2)
            for (const FC of Array.from(CC.children)) zC(FC, IC + 1)
        };
      for (const IC of CC) zC(IC, 0);
      return FC
    }

    function NC(CC) {
      return Array.from(CC.children).filter((CC => !CC.classList.contains("HotBarRow")))
    }

    function iC(CC, FC, zC, IC) {
      let wC = CC;
      for (let cC = 0; cC < FC.length; cC++) {
        const CC = zC(wC),
          cC = FC.filter((FC => FC.left < CC.right && FC.right > CC.left && FC.top < CC.bottom && FC.bottom > CC.top));
        if (0 === cC.length) break;
        wC = IC(Math.min(...cC.map((CC => CC.top))))
      }
      return wC
    }

    function tC(CC) {
      return MC(NC(CC).flatMap((CC => CC.classList.contains("AuraBarWrapper") ? [] : CC.classList.contains("BottomScreenStatBarList") ? Array.from(CC.children) : [CC]))).filter((CC => !CC.matches(JC)))
    }
    const JC = "[data-over-keys]",
      fC = 8;

    function UC(CC, FC, zC) {
      const IC = (CC.top + CC.bottom) / 2;
      let wC = CC.bottom;
      for (let gC = 0; gC <= FC.length; gC++) {
        const zC = wC - (CC.bottom - CC.top),
          cC = FC.filter((FC => FC.left < CC.right && FC.right > CC.left && FC.top < wC + fC && FC.bottom > zC));
        if (0 === cC.length) break;
        const gC = cC.reduce(((CC, FC) => FC.top < CC.top ? FC : CC));
        if (gC.top < IC && gC.bottom < CC.bottom) return 0;
        wC = gC.top - fC
      }
      const cC = Math.ceil(CC.bottom - wC);
      return CC.top - cC < zC ? 0 : cC
    }

    function SC(CC) {
      const FC = CC.querySelector(".BottomMiddleElements"),
        zC = FC ? Array.from(FC.querySelectorAll(JC)) : [];
      if (0 === zC.length || CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const wC = Array.from(CC.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(IC.e).filter((CC => null !== CC));
      for (const IC of zC) {
        const CC = IC.getBoundingClientRect(),
          FC = parseFloat(IC.style.getPropertyValue("--over-keys-lift")) || 0,
          zC = CC.width > 0 ? UC({
            left: CC.left,
            top: CC.top + FC,
            right: CC.right,
            bottom: CC.bottom + FC
          }, wC, 0) : 0;
        zC !== FC && (0 === zC ? IC.style.removeProperty("--over-keys-lift") : IC.style.setProperty("--over-keys-lift", `${zC}px`))
      }
    }

    function PC(CC, FC) {
      var zC;
      const IC = null === (zC = CC.querySelector(":scope > .AuraBarWrapper")) || void 0 === zC ? void 0 : zC.getBoundingClientRect();
      return (IC && IC.height > 0 ? IC.top : FC) - cC
    }
    const WC = ".BottomScreenMessage, [data-passing-over-row]";

    function VC(CC, FC, zC, IC, wC) {
      const cC = CC => CC.map((CC => CC.getBoundingClientRect())),
        gC = GC({
          ...zC,
          obstacles: cC(zC.obstacles.filter((CC => !CC.matches(WC))))
        }),
        yC = FC.ownerDocument.defaultView,
        kC = `${null===yC||void 0===yC?void 0:yC.innerWidth}x${null===yC||void 0===yC?void 0:yC.innerHeight}:${IC}:${Math.round(zC.rowTop)}`,
        vC = CC.get(FC),
        pC = (null === vC || void 0 === vC ? void 0 : vC.at) === kC ? (nC = vC.rise, MC = gC, null === nC ? MC : null === MC ? nC : Math.max(nC, MC)) : gC;
      var nC, MC;
      const NC = GC({
        ...zC,
        besideBottom: null === pC ? zC.besideBottom : zC.rowTop - pC,
        obstacles: cC(zC.obstacles)
      });
      return wC && CC.set(FC, {
        at: kC,
        rise: pC
      }), null !== NC && void 0 !== NC ? NC : pC
    }

    function aC(CC, FC, zC, IC) {
      var wC;
      return (null === FC || void 0 === FC ? void 0 : FC.shift) !== zC.shift && CC.style.setProperty(IC.shift, `${zC.shift}px`), (null === FC || void 0 === FC ? void 0 : FC.rise) !== zC.rise && HC(CC, IC.riseClass, IC.rise, zC.rise), (null !== (wC = null === FC || void 0 === FC ? void 0 : FC.shift) && void 0 !== wC ? wC : 0) !== zC.shift
    }

    function HC(CC, FC, zC, IC) {
      CC.classList.toggle(FC, null !== IC), null === IC ? CC.style.removeProperty(zC) : CC.style.setProperty(zC, `${IC}px`)
    }
  },
  8560: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(8549),
      wC = zC(5257),
      cC = zC(1470),
      gC = zC(8552);
    const yC = new WeakMap,
      kC = new WeakMap,
      GC = new WeakMap,
      vC = 1.9;

    function pC(CC, FC) {
      const zC = CC.getBoundingClientRect();
      if (0 === zC.width) return null;
      const IC = [zC, ...Array.from(CC.children).filter((CC => {
        const zC = (0, gC.f)(CC);
        return null !== zC && !(0, gC.k)(FC, zC)
      })).map((CC => (0, gC.e)(CC))).filter((CC => CC.width > 0))];
      return {
        left: Math.min(...IC.map((CC => CC.left))),
        top: Math.min(...IC.map((CC => CC.top))),
        right: Math.max(...IC.map((CC => CC.right))),
        bottom: Math.max(...IC.map((CC => CC.bottom)))
      }
    }

    function nC(CC) {
      MC(CC) && MC(CC)
    }

    function MC(CC) {
      var FC, zC, nC;
      const MC = CC.documentElement,
        NC = MC.classList;
      if (!NC.contains("TouchHotbar") || !NC.contains("TouchHotbarKeysAbove") || IC.p.some((CC => NC.contains(CC))) || !1 !== (null === (FC = CC.defaultView) || void 0 === FC || null === (zC = FC.matchMedia) || void 0 === zC ? void 0 : zC.call(FC, cC.f).matches)) return !1;
      const iC = CC.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        tC = null === iC || void 0 === iC ? void 0 : iC.closest(".BottomMiddleElements"),
        JC = null === iC || void 0 === iC ? void 0 : iC.parentElement,
        fC = null === JC || void 0 === JC ? void 0 : JC.querySelector(".HotBarGameItemsContainer");
      if (!iC || !tC || !JC || !fC || tC.classList.contains("TouchInventoryOpen") || iC.querySelector("[data-pressing]")) return !1;
      const UC = pC(iC, MC),
        SC = kC.get(tC),
        PC = {
          shift: 0,
          rise: null
        };
      let WC = 0;
      if (UC) {
        var VC;
        const FC = fC.getBoundingClientRect(),
          zC = UC.right - UC.left,
          cC = UC.bottom - UC.top;
        PC.shift = (0, IC.W)({
          start: FC.left,
          end: FC.right,
          width: zC,
          zoneRight: (0, IC.v)(CC)
        });
        const kC = JC.getBoundingClientRect().top,
          GC = (0, IC.t)(tC, kC),
          pC = (0, IC.F)(tC).filter((CC => !CC.classList.contains("BottomScreenMessage"))),
          nC = FC.left + PC.shift;
        if (PC.rise = (0, IC.z)(yC, tC, {
            left: nC,
            right: nC + zC,
            height: cC,
            rowTop: kC,
            besideBottom: GC,
            obstacles: pC
          }, `${Math.round(FC.left)}+${PC.shift}:${Math.round(zC)}x${Math.round(cC)}`, (null !== (VC = null === SC || void 0 === SC ? void 0 : SC.shift) && void 0 !== VC ? VC : 0) === PC.shift), (0, gC.k)(MC, "shop") || (0, gC.k)(MC, "bag")) {
          const FC = vC * (0, wC.V)(CC),
            zC = null !== PC.rise ? kC - PC.rise : kC - IC.h - (iC.classList.contains("NoAuraBar") ? 0 : FC);
          WC = Math.round(kC - IC.h - FC - zC)
        }
      }
      return kC.set(tC, PC), (null !== (nC = GC.get(tC)) && void 0 !== nC ? nC : 0) !== WC && (0 === WC ? tC.style.removeProperty("--touch-keys-above-moved-drop") : tC.style.setProperty("--touch-keys-above-moved-drop", `${WC}px`), GC.set(tC, WC)), (0, IC.P)(tC, SC, PC, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8516: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => ZC,
      c: () => RC
    });
    var IC = zC(8522),
      wC = zC(8529),
      cC = zC(1470),
      gC = zC(8549),
      yC = zC(8552);
    const kC = 6;

    function GC(CC, FC) {
      var zC;
      return !(!CC.contains("TouchHotbar") || !CC.contains("TouchHotbarBagOnly")) && (gC.p.some((FC => CC.contains(FC))) || CC.contains("HudMove-shop") && !0 === (null === FC || void 0 === FC || null === (zC = FC.matchMedia) || void 0 === zC ? void 0 : zC.call(FC, cC.f).matches))
    }

    function vC(CC) {
      const FC = CC.querySelector(".BagKey"),
        zC = FC.offsetHeight;
      if (0 === zC) return null;
      const IC = CC.getBoundingClientRect(),
        wC = Math.max(0, FC.getBoundingClientRect().height - zC);
      return {
        right: IC.right,
        bottom: IC.bottom - zC - kC,
        lift: wC
      }
    }
    var pC = zC(8560);
    const nC = 8,
      MC = 10,
      NC = 6.5;

    function iC(CC) {
      let {
        slotsLeft: FC,
        slotsRight: zC,
        slotsTop: IC,
        reach: wC,
        minRoom: cC,
        boxes: gC
      } = CC, yC = zC + nC;
      for (const GC of gC) GC.left < zC && GC.right > FC && GC.top < IC && GC.bottom > IC - wC && (yC = Math.min(yC, GC.left));
      const kC = Math.floor(yC - nC - FC);
      return kC >= cC ? kC : null
    }

    function tC(CC) {
      var FC, zC, IC, cC;
      const yC = CC.querySelector(".BottomMiddleElements"),
        kC = null === yC || void 0 === yC || null === (FC = yC.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === FC ? void 0 : FC.getBoundingClientRect();
      if (!yC || !kC || 0 === kC.width || yC.classList.contains("TouchInventoryOpen")) return;
      const GC = null === (zC = yC.querySelector(":scope > .AuraBarWrapper")) || void 0 === zC ? void 0 : zC.getBoundingClientRect(),
        vC = parseFloat(null !== (IC = null === (cC = CC.defaultView) || void 0 === cC ? void 0 : cC.getComputedStyle(CC.documentElement).fontSize) && void 0 !== IC ? IC : "") || 16,
        pC = [...(0, gC.F)(yC), ...Array.from(yC.querySelectorAll(gC.j)), ...Array.from(yC.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((CC => CC.classList.contains("TouchInventoryKey") ? (0, wC.e)(CC) : CC.getBoundingClientRect())).filter((CC => null !== CC && CC.right > CC.left && CC.bottom > CC.top)),
        nC = GC && GC.height > 0 ? null : iC({
          slotsLeft: kC.left,
          slotsRight: kC.right,
          slotsTop: kC.top,
          reach: NC * vC,
          minRoom: MC * vC,
          boxes: pC
        }),
        tC = null === nC ? "" : `${nC}px`;
      yC.style.getPropertyValue("--selected-name-room") !== tC && (0, gC.S)(yC, "NameOverSlots", "--selected-name-room", nC)
    }
    var JC = zC(8564);

    function fC(CC) {
      var FC, zC, IC, wC;
      let cC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FC => (0, gC.K)({
        ...CC,
        ...FC
      });
      if (CC.shopMoved) return {
        overSlots: !0,
        shift: (0, gC.W)({
          start: CC.slotsLeft,
          end: CC.slotsRight,
          width: CC.width,
          zoneRight: CC.zoneRight
        }),
        rise: null
      };
      const yC = null !== (FC = CC.endLift) && void 0 !== FC ? FC : 0,
        kC = Math.min(null !== (zC = CC.roomWidth) && void 0 !== zC ? zC : CC.width, CC.width),
        GC = Math.min(null !== (IC = CC.roomHeight) && void 0 !== IC ? IC : CC.height, CC.height),
        vC = yC > 0 || kC !== CC.width || GC !== CC.height,
        pC = {
          left: CC.endRight - kC,
          right: CC.endRight,
          height: GC,
          besideBottom: CC.endBottom,
          judge: vC
        },
        nC = SC(CC, pC, cC(pC), cC);
      if (!vC) return {
        overSlots: !1,
        shift: 0,
        rise: UC(CC, PC(CC, pC, nC, cC))
      };
      const MC = CC.endBottom - yC,
        NC = null === nC ? MC : Math.min(MC, CC.rowTop - nC),
        iC = {
          left: CC.endRight - CC.width,
          right: CC.endRight,
          height: CC.height,
          besideBottom: NC
        },
        tC = NC === MC ? cC(iC) : null !== (wC = cC(iC)) && void 0 !== wC ? wC : Math.ceil(CC.rowTop - NC);
      return {
        overSlots: !1,
        shift: 0,
        rise: UC(CC, PC(CC, iC, tC, cC))
      }
    }

    function UC(CC, FC) {
      return null === FC ? null : Math.min(FC, Math.max(0, Math.floor(CC.rowTop - CC.height)))
    }

    function SC(CC, FC, zC, IC) {
      const wC = gC.d;
      return WC(CC, FC, zC, IC, CC.touchKeys, wC, (CC => ({
        left: FC.left - wC,
        top: CC - FC.height - wC,
        right: FC.right + wC,
        bottom: CC + wC
      })))
    }

    function PC(CC, FC, zC, IC) {
      var wC;
      const cC = FC.right - Math.max(CC.width, VC);
      return WC(CC, FC, zC, IC, null !== (wC = CC.keyFaces) && void 0 !== wC ? wC : [], gC.h, (zC => ({
        left: cC,
        top: zC - Math.max(CC.height, VC),
        right: FC.right,
        bottom: zC
      })))
    }

    function WC(CC, FC, zC, IC, wC, cC, yC) {
      return (0, gC.O)(zC, wC, (zC => yC(null === zC ? FC.besideBottom : CC.rowTop - zC)), (zC => {
        var wC;
        const gC = zC - cC;
        return null !== (wC = IC({
          ...FC,
          besideBottom: gC,
          judge: !0
        })) && void 0 !== wC ? wC : Math.ceil(CC.rowTop - gC)
      }))
    }
    const VC = 36,
      aC = new WeakMap,
      HC = new WeakMap;

    function RC(CC) {
      let {
        inGame: FC = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      OC(CC) && OC(CC), (0, pC.c)(CC), (0, JC.n)(CC), FC && (0, yC.h)(CC), (0, gC.C)(CC), tC(CC)
    }

    function OC(CC) {
      var FC, zC;
      const wC = CC.documentElement.classList,
        kC = (0, yC.k)(CC.documentElement, "shop"),
        pC = CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        nC = null === pC || void 0 === pC ? void 0 : pC.parentElement,
        MC = null === pC || void 0 === pC ? void 0 : pC.closest(".BottomMiddleElements"),
        NC = null === MC || void 0 === MC ? void 0 : MC.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!pC || !nC || !MC || !NC || MC.classList.contains("TouchInventoryOpen")) return !1;
      const iC = aC.get(MC);
      if (GC(wC, CC.defaultView)) return bC(MC, iC, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, gC.A)(wC) || kC && (null === (FC = CC.defaultView) || void 0 === FC || null === (zC = FC.matchMedia) || void 0 === zC || !zC.call(FC, cC.c).matches)) return !1;
      const tC = pC.getBoundingClientRect(),
        JC = vC(nC);
      if (0 === tC.width || null === JC) return !1;
      const UC = NC.getBoundingClientRect(),
        SC = nC.getBoundingClientRect().top,
        PC = (0, gC.F)(MC),
        WC = fC({
          slotsLeft: UC.left,
          slotsRight: UC.right,
          width: tC.width,
          height: tC.height,
          roomWidth: pC.offsetWidth || tC.width,
          roomHeight: pC.offsetHeight || tC.height,
          zoneRight: (0, gC.v)(CC),
          rowTop: SC,
          obstacles: [],
          endRight: JC.right,
          endBottom: JC.bottom,
          endLift: JC.lift,
          touchKeys: (0, IC.r)(CC.querySelectorAll(ZC)),
          keyFaces: xC(CC),
          shopMoved: kC
        }, (CC => {
          var FC, zC;
          return (0, gC.z)(HC, MC, {
            ...CC,
            rowTop: SC,
            obstacles: PC
          }, `end ${Math.round(JC.bottom-CC.besideBottom)}:${Math.round(CC.right-CC.left)}x${Math.round(CC.height)}`, !(null !== (FC = CC.judge) && void 0 !== FC && FC) && !(null !== (zC = null === iC || void 0 === iC ? void 0 : iC.overSlots) && void 0 !== zC && zC))
        }));
      return bC(MC, iC, WC)
    }

    function bC(CC, FC, zC) {
      var IC;
      aC.set(CC, zC), (null === FC || void 0 === FC ? void 0 : FC.overSlots) !== zC.overSlots && CC.classList.toggle("ShopOverSlots", zC.overSlots);
      return (0, gC.P)(CC, FC, zC, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (IC = null === FC || void 0 === FC ? void 0 : FC.overSlots) && void 0 !== IC && IC) !== zC.overSlots
    }

    function xC(CC) {
      return Array.from(CC.querySelectorAll(ZC)).flatMap((CC => {
        const FC = CC.firstElementChild ? (0, wC.c)(CC) : null;
        return FC && FC.right > FC.left && FC.bottom > FC.top ? [FC] : []
      }))
    }
    const ZC = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8564: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => PC,
      g: () => WC,
      i: () => fC,
      m: () => UC,
      n: () => aC,
      p: () => VC
    });
    var IC = zC(8522),
      wC = zC(8549),
      cC = zC(8552),
      gC = zC(1470),
      yC = zC(7742),
      kC = zC(8490);
    const GC = 36;

    function vC(CC) {
      let {
        resting: FC,
        shown: zC,
        placed: IC
      } = CC;
      return FC ? zC ? "drawn" : "none" : zC ? IC ? "hold" : "drawn" : "placeholder"
    }

    function pC(CC) {
      return {
        box: CC,
        gap: kC.d.minGap
      }
    }

    function nC(CC, FC, zC, wC, cC) {
      var gC, yC, kC;
      const GC = FC.map((CC => {
          let {
            box: FC,
            gap: zC
          } = CC;
          return (0, IC.z)(FC, zC)
        })),
        vC = FC => ({
          left: CC.left + FC.x,
          top: CC.top + FC.y,
          right: CC.right + FC.x,
          bottom: CC.bottom + FC.y
        }),
        pC = (CC, FC) => !CC.some((CC => (0, IC.j)(vC(FC), CC, 0)));
      if (pC(GC, {
          x: 0,
          y: 0
        })) return {
        x: 0,
        y: 0
      };
      const nC = GC.flatMap((FC => [{
          x: 0,
          y: FC.top - CC.bottom
        }, {
          x: 0,
          y: FC.bottom - CC.top
        }, {
          x: FC.left - CC.right,
          y: 0
        }, {
          x: FC.right - CC.left,
          y: 0
        }])).sort(((CC, FC) => Math.abs(CC.x) + Math.abs(CC.y) - (Math.abs(FC.x) + Math.abs(FC.y)))),
        MC = CC => {
          const FC = vC(CC);
          return FC.left >= zC.left && FC.top >= zC.top && FC.right <= zC.right && FC.bottom <= zC.bottom
        },
        NC = null !== (gC = null !== (yC = null !== (kC = nC.find((CC => pC(GC, CC) && MC(CC) && pC(wC, CC) && pC(cC, CC)))) && void 0 !== kC ? kC : nC.find((CC => pC(GC, CC) && MC(CC) && pC(wC, CC)))) && void 0 !== yC ? yC : nC.find(MC)) && void 0 !== gC ? gC : nC[0];
      return {
        x: Math.round(NC.x),
        y: Math.round(NC.y)
      }
    }

    function MC(CC, FC, zC, cC) {
      if (!FC || !(0, IC.j)(CC, (0, IC.z)(FC, wC.d), 0)) return {
        x: 0,
        y: 0
      };
      const gC = (0, wC.O)(Math.floor(FC.top - wC.d - CC.bottom), cC, (FC => ({
        left: CC.left,
        top: CC.top + FC,
        right: CC.right,
        bottom: CC.bottom + FC
      })), (FC => Math.floor(FC - wC.d - CC.bottom)));
      return CC.top + gC >= zC.top ? {
        x: 0,
        y: gC
      } : {
        x: 0,
        y: 0
      }
    }
    const NC = new WeakMap,
      iC = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function tC(CC, FC) {
      var zC;
      const IC = `${FC.x},${FC.y}`;
      if ((null !== (zC = NC.get(CC)) && void 0 !== zC ? zC : "0,0") !== IC) {
        NC.set(CC, IC);
        for (const [zC, wC] of [
            [iC[0], 0 === FC.x ? "" : `${FC.x}px`],
            [iC[1], 0 === FC.y ? "" : `${FC.y}px`],
            [iC[2], "0,0" === IC ? "" : "1"]
          ]) "" === wC ? CC.style.removeProperty(zC) : CC.style.setProperty(zC, wC)
      }
    }
    const JC = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      fC = ".LeftCentre",
      UC = `${fC} .CustomIcon`,
      SC = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      PC = ".InGameHeaderAndChat",
      WC = `${PC} > .Chat`;

    function VC(CC) {
      const {
        classList: FC,
        style: zC
      } = CC, IC = FC.contains("Resting") || FC.contains("AutorunHome");
      return [FC.contains("Resting"), IC, zC.display, zC.width, IC ? zC.transform : "" !== zC.transform].join("|")
    }

    function aC(CC) {
      var FC;
      const zC = CC.documentElement.classList,
        yC = CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        kC = null === yC || void 0 === yC ? void 0 : yC.closest(".BottomMiddleElements"),
        vC = null !== kC && void 0 !== kC ? kC : CC.querySelector(".BottomMiddleElements"),
        NC = CC.defaultView,
        iC = (0, cC.k)(CC.documentElement, "shop"),
        fC = (0, wC.A)(zC) && !iC;
      if (!yC || !kC || !NC || !zC.contains("TouchHotbar") || iC || !fC && (!zC.contains("TouchHotbarKeysAbove") || !0 !== (null === (FC = NC.matchMedia) || void 0 === FC ? void 0 : FC.call(NC, gC.f).matches)) || "hidden" === getComputedStyle(yC).visibility) return void(vC && tC(vC, {
        x: 0,
        y: 0
      }));
      if (yC.closest(".InventoryOpen") || CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const PC = HC(CC, NC);
      if ("hold" === PC) return;
      tC(kC, {
        x: 0,
        y: 0
      });
      const WC = (0, cC.e)(yC);
      if (0 === WC.width) return;
      const VC = {
          left: Math.min(WC.left, WC.right - GC),
          top: Math.min(WC.top, WC.bottom - GC),
          right: WC.right,
          bottom: WC.bottom
        },
        aC = CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        RC = aC && "hidden" !== getComputedStyle(aC).visibility ? (0, cC.e)(aC) : null,
        OC = RC && RC.width > 0 && RC.height > 0 ? [{
          left: RC.left,
          top: Math.min(RC.top, RC.bottom - GC),
          right: Math.max(RC.right, RC.left + GC),
          bottom: RC.bottom
        }] : [],
        bC = fC ? (0, wC.F)(kC) : [],
        xC = (0, IC.r)([...CC.querySelectorAll(JC), ...bC]),
        ZC = {
          left: 0,
          top: 0,
          right: NC.innerWidth,
          bottom: NC.innerHeight
        };
      if (fC) return void tC(kC, MC(VC, PC, ZC, OC.concat(xC)));
      var EC;
      tC(kC, nC(VC, (PC ? [(EC = PC, {
        box: EC,
        gap: wC.d
      })] : []).concat((0, IC.r)(CC.querySelectorAll(UC)).map(pC)), ZC, OC, xC.concat((0, IC.r)(CC.querySelectorAll(SC)))))
    }

    function HC(CC, FC) {
      const zC = CC.querySelector(".JoystickZone .Joystick"),
        wC = null === zC || void 0 === zC ? void 0 : zC.closest(".JoystickZone");
      if (!zC || !wC) return null;
      const cC = zC.classList.contains("Resting"),
        gC = cC && CC.documentElement.classList.contains(yC.d),
        kC = vC({
          resting: cC || zC.classList.contains("AutorunHome"),
          shown: !gC && "none" !== FC.getComputedStyle(zC).display,
          placed: "" !== zC.style.transform
        });
      if ("hold" === kC || "none" === kC) return "hold" === kC ? "hold" : null;
      const GC = wC.getBoundingClientRect();
      if (0 === GC.width || 0 === GC.height) return null;
      const pC = "drawn" === kC && (cC || zC.classList.contains("AutorunHome")) ? RC(zC, GC) : null;
      if (pC) return pC;
      if ("drawn" === kC) {
        var nC;
        const CC = (null !== (nC = zC.querySelector(".JoystickBase")) && void 0 !== nC ? nC : zC).getBoundingClientRect();
        return CC.width > 0 ? (0, IC.h)(CC) : null
      }
      const MC = parseFloat(zC.style.width);
      if (!(MC > 0)) return null;
      const NC = GC.left + .15 * FC.innerWidth,
        iC = GC.top + .5 * FC.innerHeight;
      return {
        left: NC,
        top: iC,
        right: NC + MC,
        bottom: iC + MC
      }
    }

    function RC(CC, FC) {
      const zC = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(CC.style.transform),
        IC = parseFloat(CC.style.width);
      if (!zC || !(IC > 0)) return null;
      const wC = FC.left + Number(zC[1]),
        cC = FC.top + Number(zC[2]);
      return {
        left: wC,
        top: cC,
        right: wC + IC,
        bottom: cC + IC
      }
    }
  },
  8568: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      h: () => MC,
      j: () => NC,
      n: () => SC
    });
    var IC = zC(81),
      wC = zC(29),
      cC = zC(7758),
      gC = zC(1245),
      yC = zC(1470),
      kC = zC(1981),
      GC = zC(5099),
      vC = zC(5176),
      pC = zC(5257);
    const nC = "--touch-hotbar-ends-spare";

    function MC(CC, FC) {
      return parseFloat(getComputedStyle(CC.documentElement).getPropertyValue(FC))
    }

    function NC(CC) {
      var FC, zC;
      if (MC(CC, nC) >= 0) return "ends";
      const IC = CC.defaultView;
      return (!0 === (null === IC || void 0 === IC || null === (FC = IC.matchMedia) || void 0 === FC ? void 0 : FC.call(IC, yC.c).matches) || !0 === (null === IC || void 0 === IC || null === (zC = IC.matchMedia) || void 0 === zC ? void 0 : zC.call(IC, yC.f).matches)) && !CC.documentElement.classList.contains(pC.n) && MC(CC, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, iC, , tC] = pC.J, JC = new WeakMap;

    function fC() {
      const {
        left: CC,
        right: FC
      } = wC.b.get("notchSize"), {
        style: zC,
        classList: IC
      } = document.documentElement;
      return [...(0, gC.g)(((CC, FC) => [CC, (0, yC.i)(CC, FC), (0, yC.r)(CC, FC)])), wC.b.get("isTouchScreen"), Math.min(CC, FC), Math.max(CC, FC), zC.getPropertyValue("--ui-size"), zC.getPropertyValue(tC), zC.getPropertyValue(iC), IC.contains(pC.n)].join("|")
    }

    function UC(CC) {
      var FC;
      const zC = cC.d.isHeld(),
        IC = (0, vC.p)(),
        wC = null !== (FC = JC.get(IC)) && void 0 !== FC ? FC : new Map,
        gC = fC(),
        yC = wC.get(gC);
      if (void 0 !== yC && ("ends" !== yC.place || yC.join === CC)) return yC.place;
      const kC = NC(document);
      return void 0 !== yC ? (yC.join = CC, zC || "bagOnly" !== kC || (yC.place = kC), yC.place) : (zC || Number.isNaN(MC(document, nC)) || JC.set(IC, wC.set(gC, {
        place: kC,
        join: CC
      })), kC)
    }

    function SC() {
      const CC = (0, gC.q)(((CC, FC) => `${CC}:${(0,yC.i)(CC,FC)?"portrait":"landscape"}`)),
        {
          left: FC,
          right: zC
        } = (0, wC.q)(["notchSize"]).notchSize,
        vC = (0, GC.k)(),
        [nC, MC] = (0, IC.useState)((() => UC(vC))),
        NC = (0, IC.useCallback)((() => {
          cC.d.heldHudSize() || MC(UC(vC))
        }), [vC]);
      return (0, IC.useLayoutEffect)(NC, [NC, CC, FC, zC]), (0, kC.d)(pC.i, NC), (0, IC.useEffect)((() => cC.d.onRelease(NC)), [NC]), nC
    }
  },
  8529: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => NC,
      e: () => MC,
      i: () => JC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(8522),
      gC = zC(5257),
      yC = zC(8533),
      kC = zC(8539),
      GC = zC(7226),
      vC = zC(4870);

    function pC(CC, FC) {
      const zC = [...FC],
        IC = [],
        wC = [];
      for (const {
          face: yC,
          slot: GC
        }
        of CC) null !== yC && (zC.some((CC => (0, cC.j)(yC, CC, kC.e))) ? wC.push(GC) : (IC.push(GC), zC.push(yC)));
      const gC = [...IC, ...wC];
      return CC.map((CC => {
        let {
          slot: FC,
          face: zC
        } = CC;
        return null === zC ? FC : gC.shift()
      }))
    }

    function nC(CC) {
      const FC = CC.getBoundingClientRect();
      return FC.width > 0 && FC.height > 0 ? (0, cC.h)(FC) : null
    }

    function MC(CC) {
      if (CC.classList.contains("TouchInventoryKey") && CC.classList.contains("Hidden")) return null;
      const FC = CC.ownerDocument.documentElement.classList,
        zC = CC.classList.contains("ShopKey") ? "HudHide-shop" : CC.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== zC && (FC.contains(zC) || FC.contains("HudHide-inventory")) ? null : nC(CC)
    }

    function NC(CC) {
      const FC = nC(CC),
        zC = CC.firstElementChild;
      if (null === FC) return null;
      const {
        x: IC,
        y: wC
      } = (0, cC.e)(FC), gC = zC.offsetWidth / 2, yC = zC.offsetHeight / 2;
      return {
        left: IC - gC,
        top: wC - yC,
        right: IC + gC,
        bottom: wC + yC
      }
    }
    const iC = `.TouchInventoryKey, .TouchSprintKey, ${gC.e}`;

    function tC(CC, FC) {
      const zC = FC.map((FC => {
        const zC = CC.ownerDocument.createElement("div");
        return zC.className = `TouchSlotProbe TouchSlot${FC}`, {
          slot: FC,
          probe: zC
        }
      }));
      CC.append(...zC.map((CC => {
        let {
          probe: FC
        } = CC;
        return FC
      })));
      try {
        const IC = zC.map((CC => {
          let {
            slot: FC,
            probe: zC
          } = CC;
          return {
            slot: FC,
            face: nC(zC)
          }
        }));
        if (IC.every((CC => {
            let {
              face: FC
            } = CC;
            return null === FC
          }))) return null;
        const wC = [...CC.querySelectorAll(":scope > .TouchKeyHit")].filter((CC => CC.classList.contains("BoostKey") || !FC.some((FC => CC.classList.contains(`TouchSlot${FC}`))))).map(NC),
          cC = [...CC.ownerDocument.querySelectorAll(iC)].map(MC);
        return pC(IC, [...wC, ...cC].filter((CC => null !== CC)))
      } finally {
        for (const {
            probe: CC
          }
          of zC) CC.remove()
      }
    }

    function JC(CC, FC) {
      const [zC, cC] = (0, IC.useState)((() => (0, yC.j)(CC)));
      return (0, IC.useLayoutEffect)((() => {
        var zC;
        const IC = FC.current;
        if (!IC) return;
        const kC = (0, yC.j)(CC),
          pC = () => {
            const CC = tC(IC, kC);
            cC((FC => {
              const zC = null !== CC && void 0 !== CC ? CC : FC.length === kC.length ? FC : kC;
              return zC.join() === FC.join() ? FC : zC
            }))
          };
        pC();
        const nC = (0, vC.n)(pC),
          MC = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(pC);
        null === MC || void 0 === MC || MC.observe(null !== (zC = IC.closest(".BottomRightElements")) && void 0 !== zC ? zC : IC);
        const NC = [(0, wC.o)(gC.i, pC), (0, wC.o)(GC.c, pC), (0, wC.o)(gC.t, pC)];
        return () => {
          nC(), null === MC || void 0 === MC || MC.disconnect();
          for (const CC of NC) CC()
        }
      }), [CC, FC]), zC.length === (0, yC.j)(CC).length ? zC : (0, yC.j)(CC)
    }
  },
  8522: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => vC,
      C: () => NC,
      D: () => pC,
      H: () => tC,
      I: () => cC,
      e: () => wC,
      g: () => GC,
      h: () => IC,
      i: () => JC,
      j: () => iC,
      k: () => nC,
      n: () => gC,
      r: () => kC,
      v: () => MC,
      z: () => yC
    });
    const IC = CC => ({
      left: CC.left,
      top: CC.top,
      right: CC.right,
      bottom: CC.bottom
    });

    function wC(CC) {
      return {
        x: (CC.left + CC.right) / 2,
        y: (CC.top + CC.bottom) / 2
      }
    }

    function cC(CC) {
      return 0 === CC.length ? null : CC.reduce(((CC, FC) => ({
        left: Math.min(CC.left, FC.left),
        top: Math.min(CC.top, FC.top),
        right: Math.max(CC.right, FC.right),
        bottom: Math.max(CC.bottom, FC.bottom)
      })))
    }

    function gC(CC, FC) {
      const zC = Math.max(0, (FC - (CC.right - CC.left)) / 2),
        IC = Math.max(0, (FC - (CC.bottom - CC.top)) / 2);
      return {
        left: CC.left - zC,
        top: CC.top - IC,
        right: CC.right + zC,
        bottom: CC.bottom + IC
      }
    }

    function yC(CC, FC) {
      return {
        left: CC.left - FC,
        top: CC.top - FC,
        right: CC.right + FC,
        bottom: CC.bottom + FC
      }
    }

    function kC(CC) {
      return Array.from(CC).flatMap((CC => {
        const FC = CC.getBoundingClientRect();
        return FC.width > 0 && FC.height > 0 ? [IC(FC)] : []
      }))
    }

    function GC(CC, FC) {
      return FC.x >= CC.left && FC.x <= CC.right && FC.y >= CC.top && FC.y <= CC.bottom
    }

    function vC(CC, FC, zC) {
      let IC = null,
        cC = 1 / 0;
      for (const {
          id: wC,
          box: gC
        }
        of FC) {
        const FC = (gC.right - gC.left) * (gC.bottom - gC.top);
        GC(gC, CC) && FC < cC && (cC = FC, IC = wC)
      }
      if (null !== IC) return IC;
      let yC = 1 / 0;
      for (const {
          id: kC,
          box: vC
        }
        of FC) {
        if (!GC(gC(vC, zC), CC)) continue;
        const FC = wC(vC),
          cC = Math.hypot(CC.x - FC.x, CC.y - FC.y);
        cC < yC && (yC = cC, IC = kC)
      }
      return IC
    }

    function pC(CC, FC, zC) {
      return {
        left: zC.left,
        top: zC.top,
        right: CC - zC.right,
        bottom: FC - zC.bottom
      }
    }

    function nC(CC, FC, zC, IC) {
      const wC = (CC, FC, zC) => Math.max(Math.min(FC, 0), Math.min(Math.max(zC, 0), CC));
      return {
        x: wC(FC, IC.left - CC.left, IC.right - CC.right),
        y: wC(zC, IC.top - CC.top, IC.bottom - CC.bottom)
      }
    }

    function MC(CC, FC, zC, IC, wC) {
      const cC = CC.dx * IC + FC,
        gC = CC.dy * wC + zC,
        yC = CC => Math.max(-1, Math.min(1, CC));
      return {
        dx: yC(cC / IC),
        dy: yC(gC / wC)
      }
    }

    function NC(CC, FC, zC, IC) {
      return FC <= 0 || zC <= 0 ? 1 : Math.max(.05, Math.min(1, CC / FC, IC / zC))
    }

    function iC(CC, FC, zC) {
      return Math.min(CC.right, FC.right) - Math.max(CC.left, FC.left) > zC && Math.min(CC.bottom, FC.bottom) - Math.max(CC.top, FC.top) > zC
    }

    function tC(CC, FC) {
      const zC = (CC, FC, zC, IC) => FC - CC > IC - zC ? zC - CC > FC - IC ? IC - FC : zC - CC : CC < zC ? zC - CC : FC > IC ? IC - FC : 0;
      return {
        x: zC(CC.left, CC.right, FC.left, FC.right),
        y: zC(CC.top, CC.bottom, FC.top, FC.bottom)
      }
    }

    function JC(CC, FC, zC) {
      return iC(CC, {
        left: 0,
        top: 0,
        right: FC,
        bottom: zC
      }, 0)
    }
  },
  8541: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => MC,
      C: () => JC,
      F: () => tC,
      H: () => iC,
      e: () => pC,
      h: () => RC,
      l: () => HC,
      m: () => nC,
      q: () => fC,
      r: () => NC,
      s: () => aC,
      v: () => xC,
      w: () => bC
    });
    var IC = zC(8522),
      wC = zC(5176);
    const cC = {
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
        ...Object.fromEntries(wC.M.map((CC => [CC, "menu"])))
      },
      gC = {
        ...cC,
        ...Object.fromEntries(wC.bb.map((CC => [CC, "menuRow"])))
      },
      yC = ["menuRow", "menuChat", "social"],
      kC = wC.E.filter((CC => !yC.includes(CC))),
      GC = kC.filter((CC => !(0, wC.X)(CC, !0) && "chat" !== CC && "quickChat" !== CC)).flatMap((CC => "menu" === CC ? ["menuRow", ...wC.bb] : [CC])),
      vC = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = FC ? gC : cC;
        return (FC ? GC : kC).filter((FC => zC[FC] === CC))
      },
      pC = new Set(vC("cluster")),
      nC = new Set(vC("inventory")),
      MC = CC => "inventory" === CC || nC.has(CC),
      NC = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = (FC ? gC : cC)[CC];
        return void 0 === zC ? [] : [zC, ...NC(zC, FC)]
      },
      iC = function(CC) {
        return [CC, ...NC(CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      tC = (CC, FC, zC) => "bag" === CC && FC ? zC("inventory") ? ["inventory"] : zC("shop") ? [CC, "shop"] : [CC] : [CC],
      JC = (CC, FC, zC, wC) => {
        const cC = CC => {
          const cC = FC[CC],
            {
              x: gC,
              y: yC
            } = cC && wC(CC) ? (0, IC.H)(cC, zC) : {
              x: 0,
              y: 0
            };
          return cC && {
            left: cC.left + gC,
            top: cC.top + yC,
            right: cC.right + gC,
            bottom: cC.bottom + yC
          }
        };
        return CC.flatMap((CC => {
          const gC = FC[CC];
          if ("inventory" !== CC || !gC || gC.right - gC.left <= zC.right - zC.left && gC.bottom - gC.top <= zC.bottom - zC.top) return [CC];
          const [yC, kC] = [cC("shop"), cC("bag")];
          return yC && kC && !(0, IC.j)(yC, kC, 0) ? ["shop", "bag"].filter(wC) : [CC]
        }))
      },
      fC = new Map([
        ["cluster", pC],
        ["inventory", nC]
      ]),
      UC = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: CC,
          label: `hudLayout:${CC}`,
          ...wC.A[CC],
          parent: (FC ? gC : cC)[CC]
        }
      },
      SC = ["cluster"],
      PC = CC => {
        const FC = CC ? gC : cC,
          zC = FC => [FC, ...vC(FC, CC).flatMap(zC)],
          IC = [...SC, ...(CC ? GC : kC).filter((CC => !SC.includes(CC) && !FC[CC]))];
        return IC.flatMap(zC).map((FC => UC(FC, CC)))
      },
      WC = PC(!1),
      VC = PC(!0),
      aC = CC => CC ? VC : WC,
      HC = Object.fromEntries(wC.E.map((CC => [CC, UC(CC)]))),
      RC = "data-hud-el";

    function OC(CC, FC) {
      return "attack" !== CC || FC ? HC[CC].label : "hudLayout:attackContext"
    }

    function bC(CC, FC, zC, IC) {
      const wC = zC(OC(CC, FC)),
        cC = IC[CC];
      return cC ? zC("hudLayout:slotWithKey", {
        slot: wC,
        key: cC
      }) : wC
    }

    function xC(CC, FC, zC, IC) {
      return CC.map((CC => bC(CC, FC, zC, IC))).join(", ")
    }
  },
  8533: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => wC,
      g: () => IC,
      j: () => cC,
      m: () => pC,
      o: () => kC,
      r: () => vC,
      t: () => GC,
      x: () => yC
    });
    const IC = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      wC = {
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

    function cC(CC) {
      return CC ? ["X"] : ["P", "X"]
    }
    const gC = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function yC(CC) {
      const FC = CC.querySelector(".InGameUi .TouchComponentsButtons");
      if (!FC) return gC;
      const zC = {},
        wC = {};
      for (const gC of IC) {
        const CC = FC.querySelector(`.TouchSlot${gC} > .TouchKey`);
        if (CC) {
          var cC, yC;
          zC[gC] = CC.cloneNode(!0);
          const FC = (null !== (cC = null === (yC = CC.querySelector(".TouchKeyLabel")) || void 0 === yC ? void 0 : yC.textContent) && void 0 !== cC ? cC : "").split(/\s+/).filter((CC => !/[\d\xd7]/.test(CC))).join(" ");
          FC && (wC[gC] = FC)
        }
      }
      const kC = FC => {
          const zC = CC.querySelector(`.InGameUi ${FC}`);
          return null !== zC && !zC.classList.contains("Hidden")
        },
        GC = [...CC.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((CC => CC.cloneNode(!0)));
      return {
        faces: Object.keys(zC).length > 0 ? zC : null,
        names: wC,
        shop: kC(".TouchInventoryKey.ShopKey"),
        bag: kC(".TouchInventoryKey.BagKey"),
        sprint: kC(".TouchSprintHit"),
        items: GC.length > 0 ? GC : null
      }
    }

    function kC(CC, FC) {
      const {
        faces: zC
      } = CC;
      return null === zC || IC.some((CC => wC[CC] === FC && void 0 !== zC[CC]))
    }

    function GC(CC, FC) {
      const zC = {};
      for (const IC of [...cC(FC), "G"]) {
        const FC = CC.names[IC];
        FC && (zC[wC[IC]] = FC)
      }
      return zC
    }

    function vC(CC, FC) {
      const {
        faces: zC
      } = CC;
      if (null === zC) return [];
      const IC = new Set(Object.keys(zC).map((CC => wC[CC])));
      return cC(FC).filter((CC => !IC.has(wC[CC])))
    }

    function pC(CC, FC) {
      CC.replaceChildren(...[...FC.childNodes].map((CC => CC.cloneNode(!0))))
    }
  },
  8539: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      f: () => vC
    });
    var IC = zC(8522),
      wC = zC(8541),
      cC = zC(5176),
      gC = zC(5248);
    const yC = 2,
      kC = new Set(["effects"]),
      GC = (CC, FC, zC, IC) => {
        const yC = (0, wC.r)(FC, IC).includes(CC) ? CC : (0, wC.r)(CC, IC).includes(FC) ? FC : null;
        if (null === yC || "joystick" === yC || "chat" === yC) return !1;
        const kC = yC === CC ? FC : CC;
        if ((0, cC._)(yC)) return (0, gC.x)(kC, zC.hudElements[kC], IC);
        if ("hotbar" !== yC || !(0, wC.A)(kC)) return !0;
        if ((0, cC.T)(zC.hudElements[kC]) || (0, cC.T)(zC.hudElements.inventory)) return !1;
        return !(zC.hudLocked.includes(kC) || zC.hudLocked.includes("inventory")) || (0, cC.R)(zC.hudElements.hotbar)
      };

    function vC(CC, FC, zC) {
      let gC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const vC = CC => (0, wC.H)(CC, gC).some((CC => (0, cC.w)(zC.hudElements, CC)));
      if (vC(CC) || kC.has(CC)) return [];
      const pC = CC => {
          var FC, IC;
          return "shop" === CC && 1 !== (null !== (FC = null === (IC = zC.hudElements.bag) || void 0 === IC ? void 0 : IC[2]) && void 0 !== FC ? FC : 1) || (0, wC.H)(CC, gC).some((CC => void 0 !== zC.hudElements[CC]))
        },
        nC = wC.q.get(CC),
        MC = FC.filter((FC => {
          let {
            id: zC
          } = FC;
          return nC ? nC.has(zC) && !vC(zC) : zC === CC
        })),
        NC = new Set;
      for (const wC of FC) wC.id === CC || null !== nC && void 0 !== nC && nC.has(wC.id) || NC.has(wC.id) || vC(wC.id) || kC.has(wC.id) || MC.some((CC => {
        let {
          id: FC,
          box: cC
        } = CC;
        return !GC(FC, wC.id, zC, gC) && (pC(FC) || pC(wC.id)) && (0, IC.j)(cC, wC.box, yC)
      })) && NC.add(wC.id);
      return [...NC]
    }
  },
  8490: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);