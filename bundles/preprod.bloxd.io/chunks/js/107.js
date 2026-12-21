export const id = 107;
export const ids = [107];
export const modules = {
  12831: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      f: () => qE,
      g: () => ME,
      k: () => IE
    });
    var uE = XE(6932),
      OE = XE(12787),
      pE = XE(4396);
    const lE = [{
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
      UE = ".HotBarContainer.Touch .TouchInventoryKeys";

    function DE(EE) {
      return lE.find((mE => EE.matches(mE.key)))
    }

    function qE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = DE(EE)) || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : null
    }

    function CE(EE) {
      const mE = EE.getBoundingClientRect(),
        XE = function(EE) {
          var mE;
          const XE = DE(EE),
            uE = null === (mE = EE.parentElement) || void 0 === mE ? void 0 : mE.style;
          return XE && uE ? {
            x: parseFloat(uE.getPropertyValue(XE.x)) || 0,
            y: parseFloat(uE.getPropertyValue(XE.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(EE);
      return {
        left: mE.left - XE.x,
        top: mE.top - XE.y,
        right: mE.right - XE.x,
        bottom: mE.bottom - XE.y,
        width: mE.width,
        height: mE.height,
        move: XE
      }
    }

    function IE(EE, mE) {
      return EE.classList.contains((0, pE.I)(mE))
    }

    function cE(EE, mE) {
      return ["hotbar", "inventory", mE].some((mE => EE.classList.contains((0, pE.I)(mE)) || "" !== EE.style.getPropertyValue((0, pE.O)(mE))))
    }

    function LE(EE) {
      return Math.abs(EE) < 1 ? 0 : Math.round(EE)
    }

    function ME(EE) {
      var mE, XE;
      let pE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(EE) {
        var mE;
        const XE = EE.defaultView;
        if (!XE || !EE.body) return null;
        let uE = eE.get(EE);
        null !== (mE = uE) && void 0 !== mE && mE.isConnected || (uE = EE.createElement("div"), uE.setAttribute("aria-hidden", "true"), uE.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", EE.body.appendChild(uE), eE.set(EE, uE));
        const OE = uE.getBoundingClientRect();
        if (OE.width <= 0 || OE.height <= 0) return null;
        return {
          top: OE.top,
          right: XE.innerWidth - OE.right,
          bottom: XE.innerHeight - OE.bottom,
          left: OE.left
        }
      }(EE);
      const DE = EE.querySelector(UE),
        qE = EE.defaultView;
      if (!DE || !qE || null === pE || DE.classList.contains("InventoryOpen") || DE.closest(".TouchInventoryOpen") || DE.querySelector("[data-pressing]")) return;
      const ME = uE.c.heldHudSize(),
        AE = (0, OE.D)(null !== (mE = null === ME || void 0 === ME ? void 0 : ME.width) && void 0 !== mE ? mE : qE.innerWidth, null !== (XE = null === ME || void 0 === ME ? void 0 : ME.height) && void 0 !== XE ? XE : qE.innerHeight, pE),
        PE = lE.map((mE => {
          var XE;
          const uE = DE.querySelector(mE.key),
            OE = uE ? CE(uE) : null;
          return {
            vars: mE,
            was: null !== (XE = null === OE || void 0 === OE ? void 0 : OE.move) && void 0 !== XE ? XE : {
              x: 0,
              y: 0
            },
            box: OE && OE.width > 0 && OE.height > 0 ? OE : null,
            placed: cE(EE.documentElement, mE.id),
            ownMove: IE(EE.documentElement, mE.id)
          }
        })),
        [oE, JE] = PE,
        TE = oE.box && JE.box && !oE.ownMove && !JE.ownMove && (oE.placed || JE.placed) && oE.box.left < JE.box.right && JE.box.left < oE.box.right ? (0, OE.H)([oE.box, JE.box]) : null;
      for (const {
          vars: uE,
          was: lE,
          box: UE,
          placed: CE
        }
        of PE) {
        let EE = {
          x: 0,
          y: 0
        };
        if (CE && !UE) continue;
        const mE = null !== TE && void 0 !== TE ? TE : CE ? UE : null;
        if (mE) {
          const XE = (0, OE.E)(mE, AE);
          EE = {
            x: LE(XE.x),
            y: LE(XE.y)
          }
        }
        EE.x === lE.x && EE.y === lE.y || (0 === EE.x && 0 === EE.y ? (DE.style.removeProperty(uE.x), DE.style.removeProperty(uE.y), uE.on && DE.style.removeProperty(uE.on)) : (DE.style.setProperty(uE.x, `${EE.x}px`), DE.style.setProperty(uE.y, `${EE.y}px`), uE.on && DE.style.setProperty(uE.on, "1")))
      }
    }
    const eE = new WeakMap
  },
  12816: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => eE,
      F: () => LE,
      J: () => qE,
      L: () => ME,
      M: () => HE,
      Q: () => hE,
      T: () => CE,
      d: () => OE,
      h: () => pE,
      k: () => AE,
      n: () => UE,
      o: () => lE,
      p: () => TE,
      r: () => IE,
      u: () => bE,
      y: () => DE,
      z: () => JE
    });
    var uE = XE(12824);
    const OE = 6,
      pE = 4,
      lE = ["HudMove-inventory", "HudLocked-inventory"],
      UE = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function DE(EE) {
      return EE.contains("TouchHotbar") && !EE.contains("TouchHotbarKeysAbove") && !lE.some((mE => EE.contains(mE)))
    }

    function qE(EE) {
      let {
        left: mE,
        right: XE,
        height: uE,
        rowTop: lE,
        besideBottom: UE,
        obstacles: DE
      } = EE;
      const qE = DE.filter((EE => EE.left < XE + OE && EE.right > mE - OE));
      let CE = UE;
      for (let OE = 0; OE <= qE.length; OE++) {
        const EE = qE.filter((EE => EE.top < CE + pE && EE.bottom > CE - uE - pE));
        if (0 === EE.length) break;
        CE = Math.min(...EE.map((EE => EE.top))) - pE
      }
      return CE === UE ? null : Math.ceil(lE - CE)
    }

    function CE(EE) {
      let {
        start: mE,
        end: XE,
        width: uE,
        zoneRight: pE
      } = EE;
      const lE = Math.max(0, Math.floor(XE - mE - uE));
      return null === pE ? 0 : Math.min(lE, Math.max(0, Math.ceil(pE + OE - mE)))
    }

    function IE(EE) {
      var mE;
      const XE = EE.querySelector(".JoystickZone"),
        uE = null === XE || void 0 === XE ? void 0 : XE.getBoundingClientRect();
      if (!XE || !uE || 0 === uE.width) return null;
      const OE = null === (mE = XE.parentElement) || void 0 === mE ? void 0 : mE.getBoundingClientRect();
      return OE && OE.width > 0 ? Math.min(uE.right, OE.left + OE.width * cE) : uE.right
    }
    const cE = .35;

    function LE(EE) {
      return Array.from(EE.children).filter((EE => !EE.classList.contains("HotBarRow")))
    }

    function ME(EE, mE, XE, uE) {
      let OE = EE;
      for (let pE = 0; pE < mE.length; pE++) {
        const EE = XE(OE),
          pE = mE.filter((mE => mE.left < EE.right && mE.right > EE.left && mE.top < EE.bottom && mE.bottom > EE.top));
        if (0 === pE.length) break;
        OE = uE(Math.min(...pE.map((EE => EE.top))))
      }
      return OE
    }

    function eE(EE) {
      return function(EE) {
        const mE = [],
          XE = (EE, uE) => {
            const OE = EE.getBoundingClientRect();
            if (OE.width > 0 && OE.height > 0) mE.push(EE);
            else if (uE < 2)
              for (const mE of Array.from(EE.children)) XE(mE, uE + 1)
          };
        for (const uE of EE) XE(uE, 0);
        return mE
      }(LE(EE).flatMap((EE => EE.classList.contains("AuraBarWrapper") ? [] : EE.classList.contains("BottomScreenStatBarList") ? Array.from(EE.children) : [EE]))).filter((EE => !EE.matches(AE)))
    }
    const AE = "[data-over-keys]",
      PE = 8;

    function oE(EE, mE, XE) {
      const uE = (EE.top + EE.bottom) / 2;
      let OE = EE.bottom;
      for (let lE = 0; lE <= mE.length; lE++) {
        const XE = OE - (EE.bottom - EE.top),
          pE = mE.filter((mE => mE.left < EE.right && mE.right > EE.left && mE.top < OE + PE && mE.bottom > XE));
        if (0 === pE.length) break;
        const lE = pE.reduce(((EE, mE) => mE.top < EE.top ? mE : EE));
        if (lE.top < uE && lE.bottom < EE.bottom) return 0;
        OE = lE.top - PE
      }
      const pE = Math.ceil(EE.bottom - OE);
      return EE.top - pE < XE ? 0 : pE
    }

    function JE(EE) {
      const mE = EE.querySelector(".BottomMiddleElements"),
        XE = mE ? Array.from(mE.querySelectorAll(AE)) : [];
      if (0 === XE.length || EE.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const OE = Array.from(EE.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(uE.f).filter((EE => null !== EE));
      for (const uE of XE) {
        const EE = uE.getBoundingClientRect(),
          mE = parseFloat(uE.style.getPropertyValue("--over-keys-lift")) || 0,
          XE = EE.width > 0 ? oE({
            left: EE.left,
            top: EE.top + mE,
            right: EE.right,
            bottom: EE.bottom + mE
          }, OE, 0) : 0;
        XE !== mE && (0 === XE ? uE.style.removeProperty("--over-keys-lift") : uE.style.setProperty("--over-keys-lift", `${XE}px`))
      }
    }

    function TE(EE, mE) {
      var XE;
      const uE = null === (XE = EE.querySelector(":scope > .AuraBarWrapper")) || void 0 === XE ? void 0 : XE.getBoundingClientRect();
      return (uE && uE.height > 0 ? uE.top : mE) - pE
    }
    const yE = ".BottomScreenMessage, [data-passing-over-row]";

    function bE(EE, mE, XE, uE, OE) {
      const pE = EE => EE.map((EE => EE.getBoundingClientRect())),
        lE = qE({
          ...XE,
          obstacles: pE(XE.obstacles.filter((EE => !EE.matches(yE))))
        }),
        UE = mE.ownerDocument.defaultView,
        DE = `${null===UE||void 0===UE?void 0:UE.innerWidth}x${null===UE||void 0===UE?void 0:UE.innerHeight}:${uE}:${Math.round(XE.rowTop)}`,
        CE = EE.get(mE),
        IE = (null === CE || void 0 === CE ? void 0 : CE.at) === DE ? (cE = CE.rise, LE = lE, null === cE ? LE : null === LE ? cE : Math.max(cE, LE)) : lE;
      var cE, LE;
      const ME = qE({
        ...XE,
        besideBottom: null === IE ? XE.besideBottom : XE.rowTop - IE,
        obstacles: pE(XE.obstacles)
      });
      return OE && EE.set(mE, {
        at: DE,
        rise: IE
      }), null !== ME && void 0 !== ME ? ME : IE
    }

    function HE(EE, mE, XE, uE) {
      var OE;
      return (null === mE || void 0 === mE ? void 0 : mE.shift) !== XE.shift && EE.style.setProperty(uE.shift, `${XE.shift}px`), (null === mE || void 0 === mE ? void 0 : mE.rise) !== XE.rise && hE(EE, uE.riseClass, uE.rise, XE.rise), (null !== (OE = null === mE || void 0 === mE ? void 0 : mE.shift) && void 0 !== OE ? OE : 0) !== XE.shift
    }

    function hE(EE, mE, XE, uE) {
      EE.classList.toggle(mE, null !== uE), null === uE ? EE.style.removeProperty(XE) : EE.style.setProperty(XE, `${uE}px`)
    }
  },
  12814: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE
    });
    var uE = XE(12816),
      OE = XE(4396),
      pE = XE(1433),
      lE = XE(12831);
    const UE = new WeakMap,
      DE = new WeakMap,
      qE = new WeakMap,
      CE = 1.9;

    function IE(EE) {
      cE(EE) && cE(EE)
    }

    function cE(EE) {
      var mE, XE, IE;
      const cE = EE.documentElement,
        LE = cE.classList;
      if (!LE.contains("TouchHotbar") || !LE.contains("TouchHotbarKeysAbove") || uE.o.some((EE => LE.contains(EE))) || !1 !== (null === (mE = EE.defaultView) || void 0 === mE || null === (XE = mE.matchMedia) || void 0 === XE ? void 0 : XE.call(mE, pE.e).matches)) return !1;
      const ME = EE.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        eE = null === ME || void 0 === ME ? void 0 : ME.closest(".BottomMiddleElements"),
        AE = null === ME || void 0 === ME ? void 0 : ME.parentElement,
        PE = null === AE || void 0 === AE ? void 0 : AE.querySelector(".HotBarGameItemsContainer");
      if (!ME || !eE || !AE || !PE || eE.classList.contains("TouchInventoryOpen") || ME.querySelector("[data-pressing]")) return !1;
      const oE = function(EE, mE) {
          const XE = EE.getBoundingClientRect();
          if (0 === XE.width) return null;
          const uE = [XE, ...Array.from(EE.children).filter((EE => {
            const XE = (0, lE.f)(EE);
            return null !== XE && !(0, lE.k)(mE, XE)
          })).map((EE => (0, lE.e)(EE))).filter((EE => EE.width > 0))];
          return {
            left: Math.min(...uE.map((EE => EE.left))),
            top: Math.min(...uE.map((EE => EE.top))),
            right: Math.max(...uE.map((EE => EE.right))),
            bottom: Math.max(...uE.map((EE => EE.bottom)))
          }
        }(ME, cE),
        JE = DE.get(eE),
        TE = {
          shift: 0,
          rise: null
        };
      let yE = 0;
      if (oE) {
        var bE;
        const mE = PE.getBoundingClientRect(),
          XE = oE.right - oE.left,
          pE = oE.bottom - oE.top;
        TE.shift = (0, uE.T)({
          start: mE.left,
          end: mE.right,
          width: XE,
          zoneRight: (0, uE.r)(EE)
        });
        const DE = AE.getBoundingClientRect().top,
          qE = (0, uE.p)(eE, DE),
          IE = (0, uE.D)(eE).filter((EE => !EE.classList.contains("BottomScreenMessage"))),
          LE = mE.left + TE.shift;
        if (TE.rise = (0, uE.u)(UE, eE, {
            left: LE,
            right: LE + XE,
            height: pE,
            rowTop: DE,
            besideBottom: qE,
            obstacles: IE
          }, `${Math.round(mE.left)}+${TE.shift}:${Math.round(XE)}x${Math.round(pE)}`, (null !== (bE = null === JE || void 0 === JE ? void 0 : JE.shift) && void 0 !== bE ? bE : 0) === TE.shift), (0, lE.k)(cE, "shop") || (0, lE.k)(cE, "bag")) {
          const mE = CE * (0, OE.U)(EE),
            XE = null !== TE.rise ? DE - TE.rise : DE - uE.h - (ME.classList.contains("NoAuraBar") ? 0 : mE);
          yE = Math.round(DE - uE.h - mE - XE)
        }
      }
      return DE.set(eE, TE), (null !== (IE = qE.get(eE)) && void 0 !== IE ? IE : 0) !== yE && (0 === yE ? eE.style.removeProperty("--touch-keys-above-moved-drop") : eE.style.setProperty("--touch-keys-above-moved-drop", `${yE}px`), qE.set(eE, yE)), (0, uE.M)(eE, JE, TE, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12833: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => bE
    });
    var uE = XE(12787),
      OE = XE(12824),
      pE = XE(1433),
      lE = XE(12816),
      UE = XE(12831);
    const DE = 6;
    var qE = XE(12814);
    const CE = 8,
      IE = 10,
      cE = 6.5;

    function LE(EE) {
      var mE, XE, uE, pE;
      const UE = EE.querySelector(".BottomMiddleElements"),
        DE = null === UE || void 0 === UE || null === (mE = UE.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === mE ? void 0 : mE.getBoundingClientRect();
      if (!UE || !DE || 0 === DE.width || UE.classList.contains("TouchInventoryOpen")) return;
      const qE = null === (XE = UE.querySelector(":scope > .AuraBarWrapper")) || void 0 === XE ? void 0 : XE.getBoundingClientRect(),
        LE = parseFloat(null !== (uE = null === (pE = EE.defaultView) || void 0 === pE ? void 0 : pE.getComputedStyle(EE.documentElement).fontSize) && void 0 !== uE ? uE : "") || 16,
        ME = [...(0, lE.D)(UE), ...Array.from(UE.querySelectorAll(lE.k)), ...Array.from(UE.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((EE => EE.classList.contains("TouchInventoryKey") ? (0, OE.f)(EE) : EE.getBoundingClientRect())).filter((EE => null !== EE && EE.right > EE.left && EE.bottom > EE.top)),
        eE = qE && qE.height > 0 ? null : function(EE) {
          let {
            slotsLeft: mE,
            slotsRight: XE,
            slotsTop: uE,
            reach: OE,
            minRoom: pE,
            boxes: lE
          } = EE, UE = XE + CE;
          for (const qE of lE) qE.left < XE && qE.right > mE && qE.top < uE && qE.bottom > uE - OE && (UE = Math.min(UE, qE.left));
          const DE = Math.floor(UE - CE - mE);
          return DE >= pE ? DE : null
        }({
          slotsLeft: DE.left,
          slotsRight: DE.right,
          slotsTop: DE.top,
          reach: cE * LE,
          minRoom: IE * LE,
          boxes: ME
        }),
        AE = null === eE ? "" : `${eE}px`;
      UE.style.getPropertyValue("--selected-name-room") !== AE && (0, lE.Q)(UE, "NameOverSlots", "--selected-name-room", eE)
    }
    var ME = XE(12839);

    function eE(EE) {
      var mE, XE, uE, OE;
      let pE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mE => (0, lE.J)({
        ...EE,
        ...mE
      });
      if (EE.shopMoved) return {
        overSlots: !0,
        shift: (0, lE.T)({
          start: EE.slotsLeft,
          end: EE.slotsRight,
          width: EE.width,
          zoneRight: EE.zoneRight
        }),
        rise: null
      };
      const UE = null !== (mE = EE.endLift) && void 0 !== mE ? mE : 0,
        DE = Math.min(null !== (XE = EE.roomWidth) && void 0 !== XE ? XE : EE.width, EE.width),
        qE = Math.min(null !== (uE = EE.roomHeight) && void 0 !== uE ? uE : EE.height, EE.height),
        CE = UE > 0 || DE !== EE.width || qE !== EE.height,
        IE = {
          left: EE.endRight - DE,
          right: EE.endRight,
          height: qE,
          besideBottom: EE.endBottom,
          judge: CE
        },
        cE = function(EE, mE, XE, uE) {
          const OE = lE.d;
          return oE(EE, mE, XE, uE, EE.touchKeys, OE, (EE => ({
            left: mE.left - OE,
            top: EE - mE.height - OE,
            right: mE.right + OE,
            bottom: EE + OE
          })))
        }(EE, IE, pE(IE), pE);
      if (!CE) return {
        overSlots: !1,
        shift: 0,
        rise: AE(EE, PE(EE, IE, cE, pE))
      };
      const LE = EE.endBottom - UE,
        ME = null === cE ? LE : Math.min(LE, EE.rowTop - cE),
        eE = {
          left: EE.endRight - EE.width,
          right: EE.endRight,
          height: EE.height,
          besideBottom: ME
        },
        JE = ME === LE ? pE(eE) : null !== (OE = pE(eE)) && void 0 !== OE ? OE : Math.ceil(EE.rowTop - ME);
      return {
        overSlots: !1,
        shift: 0,
        rise: AE(EE, PE(EE, eE, JE, pE))
      }
    }

    function AE(EE, mE) {
      return null === mE ? null : Math.min(mE, Math.max(0, Math.floor(EE.rowTop - EE.height)))
    }

    function PE(EE, mE, XE, uE) {
      var OE;
      const pE = mE.right - Math.max(EE.width, JE);
      return oE(EE, mE, XE, uE, null !== (OE = EE.keyFaces) && void 0 !== OE ? OE : [], lE.h, (XE => ({
        left: pE,
        top: XE - Math.max(EE.height, JE),
        right: mE.right,
        bottom: XE
      })))
    }

    function oE(EE, mE, XE, uE, OE, pE, UE) {
      return (0, lE.L)(XE, OE, (XE => UE(null === XE ? mE.besideBottom : EE.rowTop - XE)), (XE => {
        var OE;
        const lE = XE - pE;
        return null !== (OE = uE({
          ...mE,
          besideBottom: lE,
          judge: !0
        })) && void 0 !== OE ? OE : Math.ceil(EE.rowTop - lE)
      }))
    }
    const JE = 36,
      TE = new WeakMap,
      yE = new WeakMap;

    function bE(EE) {
      let {
        inGame: mE = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      HE(EE) && HE(EE), (0, qE.d)(EE), (0, ME.q)(EE), mE && (0, UE.g)(EE), (0, lE.z)(EE), LE(EE)
    }

    function HE(EE) {
      var mE, XE;
      const OE = EE.documentElement.classList,
        qE = (0, UE.k)(EE.documentElement, "shop"),
        CE = EE.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        IE = null === CE || void 0 === CE ? void 0 : CE.parentElement,
        cE = null === CE || void 0 === CE ? void 0 : CE.closest(".BottomMiddleElements"),
        LE = null === cE || void 0 === cE ? void 0 : cE.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!CE || !IE || !cE || !LE || cE.classList.contains("TouchInventoryOpen")) return !1;
      const ME = TE.get(cE);
      if (function(EE, mE) {
          var XE;
          return !(!EE.contains("TouchHotbar") || !EE.contains("TouchHotbarBagOnly")) && (lE.o.some((mE => EE.contains(mE))) || EE.contains("HudMove-shop") && !0 === (null === mE || void 0 === mE || null === (XE = mE.matchMedia) || void 0 === XE ? void 0 : XE.call(mE, pE.e).matches))
        }(OE, EE.defaultView)) return hE(cE, ME, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, lE.y)(OE) || qE && (null === (mE = EE.defaultView) || void 0 === mE || null === (XE = mE.matchMedia) || void 0 === XE || !XE.call(mE, pE.c).matches)) return !1;
      const AE = CE.getBoundingClientRect(),
        PE = function(EE) {
          const mE = EE.querySelector(".BagKey"),
            XE = mE.offsetHeight;
          if (0 === XE) return null;
          const uE = EE.getBoundingClientRect(),
            OE = Math.max(0, mE.getBoundingClientRect().height - XE);
          return {
            right: uE.right,
            bottom: uE.bottom - XE - DE,
            lift: OE
          }
        }(IE);
      if (0 === AE.width || null === PE) return !1;
      const oE = LE.getBoundingClientRect(),
        JE = IE.getBoundingClientRect().top,
        bE = (0, lE.D)(cE),
        HE = eE({
          slotsLeft: oE.left,
          slotsRight: oE.right,
          width: AE.width,
          height: AE.height,
          roomWidth: CE.offsetWidth || AE.width,
          roomHeight: CE.offsetHeight || AE.height,
          zoneRight: (0, lE.r)(EE),
          rowTop: JE,
          obstacles: [],
          endRight: PE.right,
          endBottom: PE.bottom,
          endLift: PE.lift,
          touchKeys: (0, uE.u)(EE.querySelectorAll(zE)),
          keyFaces: jE(EE),
          shopMoved: qE
        }, (EE => {
          var mE, XE;
          return (0, lE.u)(yE, cE, {
            ...EE,
            rowTop: JE,
            obstacles: bE
          }, `end ${Math.round(PE.bottom-EE.besideBottom)}:${Math.round(EE.right-EE.left)}x${Math.round(EE.height)}`, !(null !== (mE = EE.judge) && void 0 !== mE && mE) && !(null !== (XE = null === ME || void 0 === ME ? void 0 : ME.overSlots) && void 0 !== XE && XE))
        }));
      return hE(cE, ME, HE)
    }

    function hE(EE, mE, XE) {
      var uE;
      TE.set(EE, XE), (null === mE || void 0 === mE ? void 0 : mE.overSlots) !== XE.overSlots && EE.classList.toggle("ShopOverSlots", XE.overSlots);
      return (0, lE.M)(EE, mE, XE, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (uE = null === mE || void 0 === mE ? void 0 : mE.overSlots) && void 0 !== uE && uE) !== XE.overSlots
    }

    function jE(EE) {
      return Array.from(EE.querySelectorAll(zE)).flatMap((EE => {
        const mE = EE.firstElementChild ? (0, OE.e)(EE) : null;
        return mE && mE.right > mE.left && mE.bottom > mE.top ? [mE] : []
      }))
    }
    const zE = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  12839: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => oE,
      i: () => JE,
      m: () => eE,
      n: () => AE,
      q: () => yE,
      r: () => TE
    });
    var uE = XE(12787),
      OE = XE(12816),
      pE = XE(12831),
      lE = XE(1433),
      UE = XE(6910),
      DE = XE(7681);
    const qE = 36;

    function CE(EE) {
      return {
        box: EE,
        gap: DE.d.minGap
      }
    }
    const IE = new WeakMap,
      cE = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function LE(EE, mE) {
      var XE;
      const uE = `${mE.x},${mE.y}`;
      if ((null !== (XE = IE.get(EE)) && void 0 !== XE ? XE : "0,0") !== uE) {
        IE.set(EE, uE);
        for (const [XE, OE] of [
            [cE[0], 0 === mE.x ? "" : `${mE.x}px`],
            [cE[1], 0 === mE.y ? "" : `${mE.y}px`],
            [cE[2], "0,0" === uE ? "" : "1"]
          ]) "" === OE ? EE.style.removeProperty(XE) : EE.style.setProperty(XE, OE)
      }
    }
    const ME = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      eE = ".LeftCentre",
      AE = `${eE} .CustomIcon`,
      PE = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      oE = ".InGameHeaderAndChat",
      JE = `${oE} > .Chat`;

    function TE(EE) {
      const {
        classList: mE,
        style: XE
      } = EE, uE = mE.contains("Resting") || mE.contains("AutorunHome");
      return [mE.contains("Resting"), uE, XE.display, XE.width, uE ? XE.transform : "" !== XE.transform].join("|")
    }

    function yE(EE) {
      var mE;
      const XE = EE.documentElement.classList,
        DE = EE.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        IE = null === DE || void 0 === DE ? void 0 : DE.closest(".BottomMiddleElements"),
        cE = null !== IE && void 0 !== IE ? IE : EE.querySelector(".BottomMiddleElements"),
        eE = EE.defaultView,
        oE = (0, pE.k)(EE.documentElement, "shop"),
        JE = (0, OE.y)(XE) && !oE;
      if (!DE || !IE || !eE || !XE.contains("TouchHotbar") || oE || !JE && (!XE.contains("TouchHotbarKeysAbove") || !0 !== (null === (mE = eE.matchMedia) || void 0 === mE ? void 0 : mE.call(eE, lE.e).matches)) || "hidden" === getComputedStyle(DE).visibility) return void(cE && LE(cE, {
        x: 0,
        y: 0
      }));
      if (DE.closest(".InventoryOpen") || EE.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const TE = function(EE, mE) {
        const XE = EE.querySelector(".JoystickZone .Joystick"),
          OE = null === XE || void 0 === XE ? void 0 : XE.closest(".JoystickZone");
        if (!XE || !OE) return null;
        const pE = XE.classList.contains("Resting"),
          lE = pE && EE.documentElement.classList.contains(UE.e),
          DE = function(EE) {
            let {
              resting: mE,
              shown: XE,
              placed: uE
            } = EE;
            return mE ? XE ? "drawn" : "none" : XE ? uE ? "hold" : "drawn" : "placeholder"
          }({
            resting: pE || XE.classList.contains("AutorunHome"),
            shown: !lE && "none" !== mE.getComputedStyle(XE).display,
            placed: "" !== XE.style.transform
          });
        if ("hold" === DE || "none" === DE) return "hold" === DE ? "hold" : null;
        const qE = OE.getBoundingClientRect();
        if (0 === qE.width || 0 === qE.height) return null;
        const CE = "drawn" === DE && (pE || XE.classList.contains("AutorunHome")) ? function(EE, mE) {
          const XE = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(EE.style.transform),
            uE = parseFloat(EE.style.width);
          if (!XE || !(uE > 0)) return null;
          const OE = mE.left + Number(XE[1]),
            pE = mE.top + Number(XE[2]);
          return {
            left: OE,
            top: pE,
            right: OE + uE,
            bottom: pE + uE
          }
        }(XE, qE) : null;
        if (CE) return CE;
        if ("drawn" === DE) {
          var IE;
          const EE = (null !== (IE = XE.querySelector(".JoystickBase")) && void 0 !== IE ? IE : XE).getBoundingClientRect();
          return EE.width > 0 ? (0, uE.j)(EE) : null
        }
        const cE = parseFloat(XE.style.width);
        if (!(cE > 0)) return null;
        const LE = qE.left + .15 * mE.innerWidth,
          ME = qE.top + .5 * mE.innerHeight;
        return {
          left: LE,
          top: ME,
          right: LE + cE,
          bottom: ME + cE
        }
      }(EE, eE);
      if ("hold" === TE) return;
      LE(IE, {
        x: 0,
        y: 0
      });
      const yE = (0, pE.e)(DE);
      if (0 === yE.width) return;
      const bE = {
          left: Math.min(yE.left, yE.right - qE),
          top: Math.min(yE.top, yE.bottom - qE),
          right: yE.right,
          bottom: yE.bottom
        },
        HE = EE.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        hE = HE && "hidden" !== getComputedStyle(HE).visibility ? (0, pE.e)(HE) : null,
        jE = hE && hE.width > 0 && hE.height > 0 ? [{
          left: hE.left,
          top: Math.min(hE.top, hE.bottom - qE),
          right: Math.max(hE.right, hE.left + qE),
          bottom: hE.bottom
        }] : [],
        zE = JE ? (0, OE.D)(IE) : [],
        QE = (0, uE.u)([...EE.querySelectorAll(ME), ...zE]),
        SE = {
          left: 0,
          top: 0,
          right: eE.innerWidth,
          bottom: eE.innerHeight
        };
      if (JE) return void LE(IE, function(EE, mE, XE, pE) {
        if (!mE || !(0, uE.n)(EE, (0, uE.w)(mE, OE.d), 0)) return {
          x: 0,
          y: 0
        };
        const lE = (0, OE.L)(Math.floor(mE.top - OE.d - EE.bottom), pE, (mE => ({
          left: EE.left,
          top: EE.top + mE,
          right: EE.right,
          bottom: EE.bottom + mE
        })), (mE => Math.floor(mE - OE.d - EE.bottom)));
        return EE.top + lE >= XE.top ? {
          x: 0,
          y: lE
        } : {
          x: 0,
          y: 0
        }
      }(bE, TE, SE, jE.concat(QE)));
      var iE;
      LE(IE, function(EE, mE, XE, OE, pE) {
        var lE, UE, DE;
        const qE = mE.map((EE => {
            let {
              box: mE,
              gap: XE
            } = EE;
            return (0, uE.w)(mE, XE)
          })),
          CE = mE => ({
            left: EE.left + mE.x,
            top: EE.top + mE.y,
            right: EE.right + mE.x,
            bottom: EE.bottom + mE.y
          }),
          IE = (EE, mE) => !EE.some((EE => (0, uE.n)(CE(mE), EE, 0)));
        if (IE(qE, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const cE = qE.flatMap((mE => [{
            x: 0,
            y: mE.top - EE.bottom
          }, {
            x: 0,
            y: mE.bottom - EE.top
          }, {
            x: mE.left - EE.right,
            y: 0
          }, {
            x: mE.right - EE.left,
            y: 0
          }])).sort(((EE, mE) => Math.abs(EE.x) + Math.abs(EE.y) - (Math.abs(mE.x) + Math.abs(mE.y)))),
          LE = EE => {
            const mE = CE(EE);
            return mE.left >= XE.left && mE.top >= XE.top && mE.right <= XE.right && mE.bottom <= XE.bottom
          },
          ME = null !== (lE = null !== (UE = null !== (DE = cE.find((EE => IE(qE, EE) && LE(EE) && IE(OE, EE) && IE(pE, EE)))) && void 0 !== DE ? DE : cE.find((EE => IE(qE, EE) && LE(EE) && IE(OE, EE)))) && void 0 !== UE ? UE : cE.find(LE)) && void 0 !== lE ? lE : cE[0];
        return {
          x: Math.round(ME.x),
          y: Math.round(ME.y)
        }
      }(bE, (TE ? [(iE = TE, {
        box: iE,
        gap: OE.d
      })] : []).concat((0, uE.u)(EE.querySelectorAll(AE)).map(CE)), SE, jE, QE.concat((0, uE.u)(EE.querySelectorAll(PE)))))
    }
  },
  12841: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      e: () => IE
    });
    var uE = XE(86),
      OE = XE(6932),
      pE = XE(1184),
      lE = XE(1433),
      UE = XE(1979),
      DE = XE(4396);

    function qE(EE, mE) {
      return parseFloat(getComputedStyle(EE.documentElement).getPropertyValue(mE))
    }

    function CE(EE) {
      var mE, XE;
      if (qE(EE, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const uE = EE.defaultView;
      return (!0 === (null === uE || void 0 === uE || null === (mE = uE.matchMedia) || void 0 === mE ? void 0 : mE.call(uE, lE.c).matches) || !0 === (null === uE || void 0 === uE || null === (XE = uE.matchMedia) || void 0 === XE ? void 0 : XE.call(uE, lE.e).matches)) && !EE.documentElement.classList.contains(DE.i) && qE(EE, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function IE() {
      const EE = (0, pE.q)(((EE, mE) => `${EE}:${(0,lE.f)(EE,mE)?"portrait":"landscape"}`)),
        [mE, XE] = (0, uE.useState)((() => CE(document)));
      return (0, uE.useLayoutEffect)((() => {
        OE.c.heldHudSize() || XE(CE(document))
      }), [EE]), (0, UE.c)(DE.d, (() => {
        XE(CE(document))
      })), mE
    }
  },
  12824: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      f: () => IE,
      g: () => eE
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(12787),
      lE = XE(4396),
      UE = XE(12797),
      DE = XE(12789),
      qE = XE(6448);

    function CE(EE) {
      const mE = EE.getBoundingClientRect();
      return mE.width > 0 && mE.height > 0 ? (0, pE.j)(mE) : null
    }

    function IE(EE) {
      if (EE.classList.contains("TouchInventoryKey") && EE.classList.contains("Hidden")) return null;
      const mE = EE.ownerDocument.documentElement.classList,
        XE = EE.classList.contains("ShopKey") ? "HudHide-shop" : EE.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== XE && (mE.contains(XE) || mE.contains("HudHide-inventory")) ? null : CE(EE)
    }

    function cE(EE) {
      const mE = CE(EE),
        XE = EE.firstElementChild;
      if (null === mE) return null;
      const {
        x: uE,
        y: OE
      } = (0, pE.e)(mE), lE = XE.offsetWidth / 2, UE = XE.offsetHeight / 2;
      return {
        left: uE - lE,
        top: OE - UE,
        right: uE + lE,
        bottom: OE + UE
      }
    }
    const LE = `.TouchInventoryKey, .TouchSprintKey, ${lE.b}`;

    function ME(EE, mE) {
      const XE = mE.map((mE => {
        const XE = EE.ownerDocument.createElement("div");
        return XE.className = `TouchSlotProbe TouchSlot${mE}`, {
          slot: mE,
          probe: XE
        }
      }));
      EE.append(...XE.map((EE => {
        let {
          probe: mE
        } = EE;
        return mE
      })));
      try {
        const uE = XE.map((EE => {
          let {
            slot: mE,
            probe: XE
          } = EE;
          return {
            slot: mE,
            face: CE(XE)
          }
        }));
        if (uE.every((EE => {
            let {
              face: mE
            } = EE;
            return null === mE
          }))) return null;
        const OE = [...EE.querySelectorAll(":scope > .TouchKeyHit")].filter((EE => EE.classList.contains("BoostKey") || !mE.some((mE => EE.classList.contains(`TouchSlot${mE}`))))).map(cE),
          lE = [...EE.ownerDocument.querySelectorAll(LE)].map(IE);
        return function(EE, mE) {
          const XE = [...mE],
            uE = [],
            OE = [];
          for (const {
              face: UE,
              slot: qE
            }
            of EE) null !== UE && (XE.some((EE => (0, pE.n)(UE, EE, DE.e))) ? OE.push(qE) : (uE.push(qE), XE.push(UE)));
          const lE = [...uE, ...OE];
          return EE.map((EE => {
            let {
              slot: mE,
              face: XE
            } = EE;
            return null === XE ? mE : lE.shift()
          }))
        }(uE, [...OE, ...lE].filter((EE => null !== EE)))
      } finally {
        for (const {
            probe: EE
          }
          of XE) EE.remove()
      }
    }

    function eE(EE, mE) {
      const [XE, pE] = (0, uE.useState)((() => (0, UE.k)(EE)));
      return (0, uE.useLayoutEffect)((() => {
        var XE;
        const uE = mE.current;
        if (!uE) return;
        const DE = (0, UE.k)(EE),
          CE = () => {
            const EE = ME(uE, DE);
            pE((mE => {
              const XE = null !== EE && void 0 !== EE ? EE : mE.length === DE.length ? mE : DE;
              return XE.join() === mE.join() ? mE : XE
            }))
          };
        CE(), window.addEventListener("resize", CE);
        const IE = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(CE);
        null === IE || void 0 === IE || IE.observe(null !== (XE = uE.closest(".BottomRightElements")) && void 0 !== XE ? XE : uE);
        const cE = [(0, OE.q)(lE.d, CE), (0, OE.q)(qE.e, CE), (0, OE.q)(lE.v, CE)];
        return () => {
          window.removeEventListener("resize", CE), null === IE || void 0 === IE || IE.disconnect();
          for (const EE of cE) EE()
        }
      }), [EE, mE]), XE.length === (0, UE.k)(EE).length ? XE : (0, UE.k)(EE)
    }
  },
  12787: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => ME,
      D: () => IE,
      E: () => AE,
      H: () => pE,
      e: () => OE,
      g: () => qE,
      j: () => uE,
      l: () => PE,
      n: () => eE,
      o: () => cE,
      s: () => lE,
      u: () => DE,
      v: () => LE,
      w: () => UE,
      y: () => CE
    });
    const uE = EE => ({
      left: EE.left,
      top: EE.top,
      right: EE.right,
      bottom: EE.bottom
    });

    function OE(EE) {
      return {
        x: (EE.left + EE.right) / 2,
        y: (EE.top + EE.bottom) / 2
      }
    }

    function pE(EE) {
      return 0 === EE.length ? null : EE.reduce(((EE, mE) => ({
        left: Math.min(EE.left, mE.left),
        top: Math.min(EE.top, mE.top),
        right: Math.max(EE.right, mE.right),
        bottom: Math.max(EE.bottom, mE.bottom)
      })))
    }

    function lE(EE, mE) {
      const XE = Math.max(0, (mE - (EE.right - EE.left)) / 2),
        uE = Math.max(0, (mE - (EE.bottom - EE.top)) / 2);
      return {
        left: EE.left - XE,
        top: EE.top - uE,
        right: EE.right + XE,
        bottom: EE.bottom + uE
      }
    }

    function UE(EE, mE) {
      return {
        left: EE.left - mE,
        top: EE.top - mE,
        right: EE.right + mE,
        bottom: EE.bottom + mE
      }
    }

    function DE(EE) {
      return Array.from(EE).flatMap((EE => {
        const mE = EE.getBoundingClientRect();
        return mE.width > 0 && mE.height > 0 ? [uE(mE)] : []
      }))
    }

    function qE(EE, mE) {
      return mE.x >= EE.left && mE.x <= EE.right && mE.y >= EE.top && mE.y <= EE.bottom
    }

    function CE(EE, mE, XE) {
      let uE = null,
        pE = 1 / 0;
      for (const {
          id: OE,
          box: lE
        }
        of mE) {
        const mE = (lE.right - lE.left) * (lE.bottom - lE.top);
        qE(lE, EE) && mE < pE && (pE = mE, uE = OE)
      }
      if (null !== uE) return uE;
      let UE = 1 / 0;
      for (const {
          id: DE,
          box: CE
        }
        of mE) {
        if (!qE(lE(CE, XE), EE)) continue;
        const mE = OE(CE),
          pE = Math.hypot(EE.x - mE.x, EE.y - mE.y);
        pE < UE && (UE = pE, uE = DE)
      }
      return uE
    }

    function IE(EE, mE, XE) {
      return {
        left: XE.left,
        top: XE.top,
        right: EE - XE.right,
        bottom: mE - XE.bottom
      }
    }

    function cE(EE, mE, XE, uE) {
      const OE = (EE, mE, XE) => Math.max(Math.min(mE, 0), Math.min(Math.max(XE, 0), EE));
      return {
        x: OE(mE, uE.left - EE.left, uE.right - EE.right),
        y: OE(XE, uE.top - EE.top, uE.bottom - EE.bottom)
      }
    }

    function LE(EE, mE, XE, uE, OE) {
      const pE = EE.dx * uE + mE,
        lE = EE.dy * OE + XE,
        UE = EE => Math.max(-1, Math.min(1, EE));
      return {
        dx: UE(pE / uE),
        dy: UE(lE / OE)
      }
    }

    function ME(EE, mE, XE, uE) {
      return mE <= 0 || XE <= 0 ? 1 : Math.max(.05, Math.min(1, EE / mE, uE / XE))
    }

    function eE(EE, mE, XE) {
      return Math.min(EE.right, mE.right) - Math.max(EE.left, mE.left) > XE && Math.min(EE.bottom, mE.bottom) - Math.max(EE.top, mE.top) > XE
    }

    function AE(EE, mE) {
      const XE = (EE, mE, XE, uE) => mE - EE > uE - XE ? XE - EE > mE - uE ? uE - mE : XE - EE : EE < XE ? XE - EE : mE > uE ? uE - mE : 0;
      return {
        x: XE(EE.left, EE.right, mE.left, mE.right),
        y: XE(EE.top, EE.bottom, mE.top, mE.bottom)
      }
    }

    function PE(EE, mE, XE) {
      return eE(EE, {
        left: 0,
        top: 0,
        right: mE,
        bottom: XE
      }, 0)
    }
  },
  12781: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => QE,
      D: () => LE,
      H: () => PE,
      L: () => AE,
      O: () => eE,
      e: () => IE,
      g: () => zE,
      k: () => jE,
      o: () => cE,
      s: () => oE,
      t: () => ME,
      x: () => hE,
      z: () => SE
    });
    var uE = XE(12787),
      OE = XE(4307);
    const pE = {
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
        ...Object.fromEntries(OE.M.map((EE => [EE, "menu"])))
      },
      lE = {
        ...pE,
        ...Object.fromEntries(OE.ab.map((EE => [EE, "menuRow"])))
      },
      UE = ["menuRow", "menuChat", "social"],
      DE = OE.B.filter((EE => !UE.includes(EE))),
      qE = DE.filter((EE => !(0, OE.Z)(EE, !0) && "chat" !== EE && "quickChat" !== EE)).flatMap((EE => "menu" === EE ? ["menuRow", ...OE.ab] : [EE])),
      CE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = mE ? lE : pE;
        return (mE ? qE : DE).filter((mE => XE[mE] === EE))
      },
      IE = new Set(CE("cluster")),
      cE = new Set(CE("inventory")),
      LE = EE => "inventory" === EE || cE.has(EE),
      ME = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = (mE ? lE : pE)[EE];
        return void 0 === XE ? [] : [XE, ...ME(XE, mE)]
      },
      eE = function(EE) {
        return [EE, ...ME(EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      AE = (EE, mE, XE) => "bag" === EE && mE ? XE("inventory") ? ["inventory"] : XE("shop") ? [EE, "shop"] : [EE] : [EE],
      PE = (EE, mE, XE, OE) => {
        const pE = EE => {
          const pE = mE[EE],
            {
              x: lE,
              y: UE
            } = pE && OE(EE) ? (0, uE.E)(pE, XE) : {
              x: 0,
              y: 0
            };
          return pE && {
            left: pE.left + lE,
            top: pE.top + UE,
            right: pE.right + lE,
            bottom: pE.bottom + UE
          }
        };
        return EE.flatMap((EE => {
          const lE = mE[EE];
          if ("inventory" !== EE || !lE || lE.right - lE.left <= XE.right - XE.left && lE.bottom - lE.top <= XE.bottom - XE.top) return [EE];
          const [UE, DE] = [pE("shop"), pE("bag")];
          return UE && DE && !(0, uE.n)(UE, DE, 0) ? ["shop", "bag"].filter(OE) : [EE]
        }))
      },
      oE = new Map([
        ["cluster", IE],
        ["inventory", cE]
      ]),
      JE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: EE,
          label: `hudLayout:${EE}`,
          ...OE.x[EE],
          parent: (mE ? lE : pE)[EE]
        }
      },
      TE = ["cluster"],
      yE = EE => {
        const mE = EE ? lE : pE,
          XE = mE => [mE, ...CE(mE, EE).flatMap(XE)],
          uE = [...TE, ...(EE ? qE : DE).filter((EE => !TE.includes(EE) && !mE[EE]))];
        return uE.flatMap(XE).map((mE => JE(mE, EE)))
      },
      bE = yE(!1),
      HE = yE(!0),
      hE = EE => EE ? HE : bE,
      jE = Object.fromEntries(OE.B.map((EE => [EE, JE(EE)]))),
      zE = "data-hud-el";

    function QE(EE, mE, XE, uE) {
      const OE = XE(function(EE, mE) {
          return "attack" !== EE || mE ? jE[EE].label : "hudLayout:attackContext"
        }(EE, mE)),
        pE = uE[EE];
      return pE ? XE("hudLayout:slotWithKey", {
        slot: OE,
        key: pE
      }) : OE
    }

    function SE(EE, mE, XE, uE) {
      return EE.map((EE => QE(EE, mE, XE, uE))).join(", ")
    }
  },
  12797: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      f: () => OE,
      h: () => uE,
      k: () => pE,
      n: () => IE,
      q: () => DE,
      r: () => CE,
      s: () => qE,
      w: () => UE
    });
    const uE = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      OE = {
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

    function pE(EE) {
      return EE ? ["X"] : ["P", "X"]
    }
    const lE = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function UE(EE) {
      const mE = EE.querySelector(".InGameUi .TouchComponentsButtons");
      if (!mE) return lE;
      const XE = {},
        OE = {};
      for (const lE of uE) {
        const EE = mE.querySelector(`.TouchSlot${lE} > .TouchKey`);
        if (EE) {
          var pE, UE;
          XE[lE] = EE.cloneNode(!0);
          const mE = (null !== (pE = null === (UE = EE.querySelector(".TouchKeyLabel")) || void 0 === UE ? void 0 : UE.textContent) && void 0 !== pE ? pE : "").split(/\s+/).filter((EE => !/[\d\xd7]/.test(EE))).join(" ");
          mE && (OE[lE] = mE)
        }
      }
      const DE = mE => {
          const XE = EE.querySelector(`.InGameUi ${mE}`);
          return null !== XE && !XE.classList.contains("Hidden")
        },
        qE = [...EE.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((EE => EE.cloneNode(!0)));
      return {
        faces: Object.keys(XE).length > 0 ? XE : null,
        names: OE,
        shop: DE(".TouchInventoryKey.ShopKey"),
        bag: DE(".TouchInventoryKey.BagKey"),
        sprint: DE(".TouchSprintHit"),
        items: qE.length > 0 ? qE : null
      }
    }

    function DE(EE, mE) {
      const {
        faces: XE
      } = EE;
      return null === XE || uE.some((EE => OE[EE] === mE && void 0 !== XE[EE]))
    }

    function qE(EE, mE) {
      const XE = {};
      for (const uE of [...pE(mE), "G"]) {
        const mE = EE.names[uE];
        mE && (XE[OE[uE]] = mE)
      }
      return XE
    }

    function CE(EE, mE) {
      const {
        faces: XE
      } = EE;
      if (null === XE) return [];
      const uE = new Set(Object.keys(XE).map((EE => OE[EE])));
      return pE(mE).filter((EE => !uE.has(OE[EE])))
    }

    function IE(EE, mE) {
      EE.replaceChildren(...[...mE.childNodes].map((EE => EE.cloneNode(!0))))
    }
  },
  12789: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      i: () => CE
    });
    var uE = XE(12787),
      OE = XE(12781),
      pE = XE(4307),
      lE = XE(4384);
    const UE = 2,
      DE = new Set(["effects"]),
      qE = (EE, mE, XE, uE) => {
        const UE = (0, OE.t)(mE, uE).includes(EE) ? EE : (0, OE.t)(EE, uE).includes(mE) ? mE : null;
        if (null === UE || "joystick" === UE || "chat" === UE) return !1;
        const DE = UE === EE ? mE : EE;
        if ((0, pE.$)(UE)) return (0, lE.v)(DE, XE.hudElements[DE], uE);
        if ("hotbar" !== UE || !(0, OE.D)(DE)) return !0;
        if ((0, pE.V)(XE.hudElements[DE]) || (0, pE.V)(XE.hudElements.inventory)) return !1;
        return !(XE.hudLocked.includes(DE) || XE.hudLocked.includes("inventory")) || (0, pE.T)(XE.hudElements.hotbar)
      };

    function CE(EE, mE, XE) {
      let lE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const CE = EE => (0, OE.O)(EE, lE).some((EE => (0, pE.v)(XE.hudElements, EE)));
      if (CE(EE) || DE.has(EE)) return [];
      const IE = EE => {
          var mE, uE;
          return "shop" === EE && 1 !== (null !== (mE = null === (uE = XE.hudElements.bag) || void 0 === uE ? void 0 : uE[2]) && void 0 !== mE ? mE : 1) || (0, OE.O)(EE, lE).some((EE => void 0 !== XE.hudElements[EE]))
        },
        cE = OE.s.get(EE),
        LE = mE.filter((mE => {
          let {
            id: XE
          } = mE;
          return cE ? cE.has(XE) && !CE(XE) : XE === EE
        })),
        ME = new Set;
      for (const OE of mE) OE.id === EE || null !== cE && void 0 !== cE && cE.has(OE.id) || ME.has(OE.id) || CE(OE.id) || DE.has(OE.id) || LE.some((EE => {
        let {
          id: mE,
          box: pE
        } = EE;
        return !qE(mE, OE.id, XE, lE) && (IE(mE) || IE(OE.id)) && (0, uE.n)(pE, OE.box, UE)
      })) && ME.add(OE.id);
      return [...ME]
    }
  },
  10185: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      f: () => IE
    });
    var uE = XE(86);
    const OE = "data-tab-swipe-ignore",
      pE = {
        [OE]: ""
      },
      lE = 60,
      UE = 2.5,
      DE = 700,
      qE = 24,
      CE = `input, textarea, select, [contenteditable], [${OE}]`;

    function IE(EE, mE, XE) {
      const OE = (0, uE.useRef)(XE);
      OE.current = XE, (0, uE.useEffect)((() => {
        const XE = EE.current;
        if (!mE || null === XE) return;
        let uE = null;
        const pE = EE => {
            uE = null;
            const mE = EE.touches[0];
            1 !== EE.touches.length || !(EE.target instanceof Element) || mE.clientX < qE || mE.clientX > window.innerWidth - qE || null !== EE.target.closest(CE) || (uE = {
              x: mE.clientX,
              y: mE.clientY,
              time: EE.timeStamp,
              target: EE.target
            })
          },
          IE = EE => {
            const mE = uE;
            if (uE = null, null === mE || EE.touches.length > 0 || EE.timeStamp - mE.time > DE) return;
            const pE = EE.changedTouches[0],
              qE = pE.clientX - mE.x,
              CE = pE.clientY - mE.y;
            Math.abs(qE) >= lE && Math.abs(qE) >= UE * Math.abs(CE) && ! function(EE, mE) {
              for (let XE = EE; null !== XE && XE !== mE; XE = XE.parentElement)
                if (XE.scrollWidth > XE.clientWidth + 1) {
                  const EE = getComputedStyle(XE).overflowX;
                  if ("auto" === EE || "scroll" === EE) return !0
                } return !1
            }(mE.target, XE) && OE.current(qE < 0 ? 1 : -1)
          },
          cE = () => {
            uE = null
          };
        return XE.addEventListener("touchstart", pE, {
          passive: !0
        }), XE.addEventListener("touchend", IE, {
          passive: !0
        }), XE.addEventListener("touchcancel", cE, {
          passive: !0
        }), () => {
          XE.removeEventListener("touchstart", pE), XE.removeEventListener("touchend", IE), XE.removeEventListener("touchcancel", cE)
        }
      }), [EE, mE])
    }
  },
  12491: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      h: () => uE
    });
    const uE = "controllerOpenKeyboard",
      OE = "controllerKeyboardVisible"
  },
  12630: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => PE,
      d: () => yE,
      e: () => TE,
      i: () => JE,
      m: () => bE,
      q: () => HE
    });
    var uE = XE(460),
      OE = XE(86),
      pE = XE(1979),
      lE = XE(1530),
      UE = XE(33),
      DE = XE(51),
      qE = XE(12621);
    const CE = "quickChatPhrases",
      IE = "quickChatCustomPhrasesChanged",
      cE = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      LE = EE => {
        if ("string" !== typeof EE) return null;
        const mE = EE.trim().slice(0, uE.Dc).trim();
        return "" === mE || mE.startsWith("/") ? null : mE
      },
      ME = EE => {
        const mE = {};
        if (!Array.isArray(EE)) return mE;
        for (const XE of EE) {
          if (!Array.isArray(XE)) continue;
          const EE = qE.g.find((EE => cE[EE] === XE[0])),
            uE = LE(XE[1]);
          void 0 !== EE && null !== uE && (mE[EE] = uE)
        }
        return mE
      };
    let eE = ME(DE.f.getItem(CE));
    const AE = () => {
      eE = ME(DE.f.getItem(CE))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (EE => {
      EE.key !== DE.f.userKeyToStorageKey(CE) && null !== EE.key || (AE(), UE.n.DI(IE, eE))
    }));
    const PE = () => eE,
      oE = EE => {
        eE = EE;
        const mE = (EE => qE.g.flatMap((mE => {
          const XE = EE[mE];
          return void 0 === XE ? [] : [
            [cE[mE], XE]
          ]
        })))(EE);
        0 === mE.length ? DE.f.removeItem(CE) : DE.f.setItem(CE, mE), UE.n.DI(IE, EE)
      },
      JE = (EE, mE, XE) => {
        const uE = LE(mE),
          OE = {
            ...eE
          };
        null === uE || uE === XE ? delete OE[EE] : OE[EE] = uE, OE[EE] !== eE[EE] && oE(OE)
      },
      TE = EE => {
        if (void 0 !== eE[EE]) {
          const mE = {
            ...eE
          };
          delete mE[EE], oE(mE)
        }
      },
      yE = () => {
        Object.keys(eE).length > 0 && oE({})
      },
      bE = () => (0, pE.f)(IE, eE),
      HE = () => {
        const {
          t: EE
        } = (0, lE.F)(), mE = bE();
        return (0, OE.useMemo)((() => qE.g.map((XE => {
          var uE;
          return null !== (uE = mE[XE]) && void 0 !== uE ? uE : EE(XE)
        }))), [EE, mE])
      }
  },
  12621: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => uE,
      j: () => OE
    });
    const uE = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const OE = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(EE) {
          return !(EE - this.lastSendMs < 2e3) && (this.lastSendMs = EE, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      pE = (EE, mE, XE) => {
        if (!EE.startsWith("/")) return [];
        const uE = [];
        for (let OE = mE.length - 1; OE >= 0 && uE.length < XE; OE--) {
          const XE = mE[OE].trim();
          XE.startsWith(EE) && XE !== EE && !uE.includes(XE) && uE.push(XE)
        }
        return uE
      }
  },
  12769: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      i: () => DE
    });
    var uE = XE(25),
      OE = XE(1817),
      pE = XE(129);
    const lE = {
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

    function UE() {
      return (0, pE.isMobile)() && "function" === typeof navigator.vibrate
    }
    const DE = new class {
      constructor(EE) {
        this.deps = EE, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(EE, mE) {
        var XE;
        if (!this.deps.enabled()) return;
        const uE = lE[EE],
          OE = null !== mE && void 0 !== mE ? mE : uE.pattern;
        if (null === OE) return void console.warn("No vibration pattern for", EE);
        const pE = this.deps.now();
        pE - this.lastAnyAt < 40 && uE.priority < this.playingPriority || pE - (null !== (XE = this.lastAt.get(EE)) && void 0 !== XE ? XE : -1 / 0) < uE.minGapMs || pE < this.playingUntil && uE.priority < this.playingPriority || (this.lastAt.set(EE, pE), this.lastAnyAt = pE, this.playingUntil = pE + OE.reduce(((EE, mE) => EE + mE), 0), this.playingPriority = uE.priority, this.deps.vibrate(OE))
      }
    }({
      vibrate: EE => {
        navigator.vibrate([...EE])
      },
      now: () => performance.now(),
      enabled: () => UE() && uE.e.get("isTouchScreen") && uE.e.get("clientEscMenuOptions").vibration && !(0, OE.e)()
    })
  },
  12698: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => OE
    });
    let uE = null;

    function OE() {
      uE = performance.now()
    }

    function pE() {
      return uE
    }
  },
  12766: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      f: () => lE,
      i: () => UE,
      l: () => DE
    });
    var uE = XE(33);
    const OE = "touchSprintChanged";
    let pE = !0;

    function lE() {
      return pE
    }

    function UE(EE) {
      EE !== pE && (pE = EE, uE.n.DI(OE, EE))
    }

    function DE(EE, mE) {
      return null !== EE && null !== mE && EE > mE
    }
  },
  7681: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12613: (EE, mE, XE) => {
    function uE(EE, mE) {
      return !EE.hidden && (mE || !EE.isRewardedAd)
    }

    function OE(EE) {
      return "object" === typeof EE ? EE.option : EE
    }

    function pE(EE, mE) {
      var XE;
      if ("dropdown" === (null === (XE = EE.userInput) || void 0 === XE ? void 0 : XE.type) && "object" === typeof EE.userInput.dropdownOptions[0]) {
        for (const XE of EE.userInput.dropdownOptions)
          if (OE(XE) === mE) return "object" === typeof XE ? XE.cost : EE.cost;
        console.error("Didn't find matching option for dropdown item. Item:", EE, "input:", mE)
      }
      return EE.cost
    }

    function lE(EE, mE, XE) {
      var uE;
      const OE = null !== (uE = XE.excludedPlayers) && void 0 !== uE ? uE : [mE];
      return EE.filter((EE => !OE.includes(EE)))
    }
    XE.d(mE, {
      d: () => pE,
      g: () => OE,
      j: () => lE,
      m: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);