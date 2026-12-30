export const id = 110;
export const ids = [110];
export const modules = {
  8409: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      c: () => sD,
      e: () => CD,
      i: () => uD
    });
    var cD = aD(7633),
      mD = aD(8373),
      kD = aD(5132);
    const TD = [{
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
      vD = ".HotBarContainer.Touch .TouchInventoryKeys";

    function nD(DD) {
      return TD.find((ED => DD.matches(ED.key)))
    }

    function sD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = nD(DD)) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : null
    }

    function ID(DD) {
      const ED = DD.getBoundingClientRect(),
        aD = function(DD) {
          var ED;
          const aD = nD(DD),
            cD = null === (ED = DD.parentElement) || void 0 === ED ? void 0 : ED.style;
          return aD && cD ? {
            x: parseFloat(cD.getPropertyValue(aD.x)) || 0,
            y: parseFloat(cD.getPropertyValue(aD.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(DD);
      return {
        left: ED.left - aD.x,
        top: ED.top - aD.y,
        right: ED.right - aD.x,
        bottom: ED.bottom - aD.y,
        width: ED.width,
        height: ED.height,
        move: aD
      }
    }

    function uD(DD, ED) {
      return DD.classList.contains((0, kD.D)(ED))
    }

    function yD(DD, ED) {
      return ["hotbar", "inventory", ED].some((ED => DD.classList.contains((0, kD.D)(ED)) || "" !== DD.style.getPropertyValue((0, kD.K)(ED))))
    }

    function SD(DD) {
      return Math.abs(DD) < 1 ? 0 : Math.round(DD)
    }

    function CD(DD) {
      var ED, aD;
      let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(DD) {
        var ED;
        const aD = DD.defaultView;
        if (!aD || !DD.body) return null;
        let cD = FD.get(DD);
        null !== (ED = cD) && void 0 !== ED && ED.isConnected || (cD = DD.createElement("div"), cD.setAttribute("aria-hidden", "true"), cD.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", DD.body.appendChild(cD), FD.set(DD, cD));
        const mD = cD.getBoundingClientRect();
        if (mD.width <= 0 || mD.height <= 0) return null;
        return {
          top: mD.top,
          right: aD.innerWidth - mD.right,
          bottom: aD.innerHeight - mD.bottom,
          left: mD.left
        }
      }(DD);
      const nD = DD.querySelector(vD),
        sD = DD.defaultView;
      if (!nD || !sD || null === kD || nD.classList.contains("InventoryOpen") || nD.closest(".TouchInventoryOpen") || nD.querySelector("[data-pressing]")) return;
      const CD = cD.c.heldHudSize(),
        jD = (0, mD.P)(null !== (ED = null === CD || void 0 === CD ? void 0 : CD.width) && void 0 !== ED ? ED : sD.innerWidth, null !== (aD = null === CD || void 0 === CD ? void 0 : CD.height) && void 0 !== aD ? aD : sD.innerHeight, kD),
        VD = TD.map((ED => {
          var aD;
          const cD = nD.querySelector(ED.key),
            mD = cD ? ID(cD) : null;
          return {
            vars: ED,
            was: null !== (aD = null === mD || void 0 === mD ? void 0 : mD.move) && void 0 !== aD ? aD : {
              x: 0,
              y: 0
            },
            box: mD && mD.width > 0 && mD.height > 0 ? mD : null,
            placed: yD(DD.documentElement, ED.id),
            ownMove: uD(DD.documentElement, ED.id)
          }
        })),
        [eD, bD] = VD,
        WD = eD.box && bD.box && !eD.ownMove && !bD.ownMove && (eD.placed || bD.placed) && eD.box.left < bD.box.right && bD.box.left < eD.box.right ? (0, mD.T)([eD.box, bD.box]) : null;
      for (const {
          vars: cD,
          was: TD,
          box: vD,
          placed: ID
        }
        of VD) {
        let DD = {
          x: 0,
          y: 0
        };
        if (ID && !vD) continue;
        const ED = null !== WD && void 0 !== WD ? WD : ID ? vD : null;
        if (ED) {
          const aD = (0, mD.S)(ED, jD);
          DD = {
            x: SD(aD.x),
            y: SD(aD.y)
          }
        }
        DD.x === TD.x && DD.y === TD.y || (0 === DD.x && 0 === DD.y ? (nD.style.removeProperty(cD.x), nD.style.removeProperty(cD.y), cD.on && nD.style.removeProperty(cD.on)) : (nD.style.setProperty(cD.x, `${DD.x}px`), nD.style.setProperty(cD.y, `${DD.y}px`), cD.on && nD.style.setProperty(cD.on, "1")))
      }
    }
    const FD = new WeakMap
  },
  8402: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => FD,
      F: () => SD,
      I: () => sD,
      M: () => CD,
      O: () => AD,
      S: () => PD,
      W: () => ID,
      c: () => mD,
      f: () => kD,
      h: () => jD,
      j: () => vD,
      n: () => TD,
      q: () => WD,
      r: () => uD,
      t: () => MD,
      w: () => nD,
      y: () => bD
    });
    var cD = aD(8377);
    const mD = 6,
      kD = 4,
      TD = ["HudMove-inventory", "HudLocked-inventory"],
      vD = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function nD(DD) {
      return DD.contains("TouchHotbar") && !DD.contains("TouchHotbarKeysAbove") && !TD.some((ED => DD.contains(ED)))
    }

    function sD(DD) {
      let {
        left: ED,
        right: aD,
        height: cD,
        rowTop: TD,
        besideBottom: vD,
        obstacles: nD
      } = DD;
      const sD = nD.filter((DD => DD.left < aD + mD && DD.right > ED - mD));
      let ID = vD;
      for (let mD = 0; mD <= sD.length; mD++) {
        const DD = sD.filter((DD => DD.top < ID + kD && DD.bottom > ID - cD - kD));
        if (0 === DD.length) break;
        ID = Math.min(...DD.map((DD => DD.top))) - kD
      }
      return ID === vD ? null : Math.ceil(TD - ID)
    }

    function ID(DD) {
      let {
        start: ED,
        end: aD,
        width: cD,
        zoneRight: kD
      } = DD;
      const TD = Math.max(0, Math.floor(aD - ED - cD));
      return null === kD ? 0 : Math.min(TD, Math.max(0, Math.ceil(kD + mD - ED)))
    }

    function uD(DD) {
      var ED;
      const aD = DD.querySelector(".JoystickZone"),
        cD = null === aD || void 0 === aD ? void 0 : aD.getBoundingClientRect();
      if (!aD || !cD || 0 === cD.width) return null;
      const mD = null === (ED = aD.parentElement) || void 0 === ED ? void 0 : ED.getBoundingClientRect();
      return mD && mD.width > 0 ? Math.min(cD.right, mD.left + mD.width * yD) : cD.right
    }
    const yD = .35;

    function SD(DD) {
      return Array.from(DD.children).filter((DD => !DD.classList.contains("HotBarRow")))
    }

    function CD(DD, ED, aD, cD) {
      let mD = DD;
      for (let kD = 0; kD < ED.length; kD++) {
        const DD = aD(mD),
          kD = ED.filter((ED => ED.left < DD.right && ED.right > DD.left && ED.top < DD.bottom && ED.bottom > DD.top));
        if (0 === kD.length) break;
        mD = cD(Math.min(...kD.map((DD => DD.top))))
      }
      return mD
    }

    function FD(DD) {
      return function(DD) {
        const ED = [],
          aD = (DD, cD) => {
            const mD = DD.getBoundingClientRect();
            if (mD.width > 0 && mD.height > 0) ED.push(DD);
            else if (cD < 2)
              for (const ED of Array.from(DD.children)) aD(ED, cD + 1)
          };
        for (const cD of DD) aD(cD, 0);
        return ED
      }(SD(DD).flatMap((DD => DD.classList.contains("AuraBarWrapper") ? [] : DD.classList.contains("BottomScreenStatBarList") ? Array.from(DD.children) : [DD]))).filter((DD => !DD.matches(jD)))
    }
    const jD = "[data-over-keys]",
      VD = 8;

    function eD(DD, ED, aD) {
      const cD = (DD.top + DD.bottom) / 2;
      let mD = DD.bottom;
      for (let TD = 0; TD <= ED.length; TD++) {
        const aD = mD - (DD.bottom - DD.top),
          kD = ED.filter((ED => ED.left < DD.right && ED.right > DD.left && ED.top < mD + VD && ED.bottom > aD));
        if (0 === kD.length) break;
        const TD = kD.reduce(((DD, ED) => ED.top < DD.top ? ED : DD));
        if (TD.top < cD && TD.bottom < DD.bottom) return 0;
        mD = TD.top - VD
      }
      const kD = Math.ceil(DD.bottom - mD);
      return DD.top - kD < aD ? 0 : kD
    }

    function bD(DD) {
      const ED = DD.querySelector(".BottomMiddleElements"),
        aD = ED ? Array.from(ED.querySelectorAll(jD)) : [];
      if (0 === aD.length || DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const mD = Array.from(DD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(cD.e).filter((DD => null !== DD));
      for (const cD of aD) {
        const DD = cD.getBoundingClientRect(),
          ED = parseFloat(cD.style.getPropertyValue("--over-keys-lift")) || 0,
          aD = DD.width > 0 ? eD({
            left: DD.left,
            top: DD.top + ED,
            right: DD.right,
            bottom: DD.bottom + ED
          }, mD, 0) : 0;
        aD !== ED && (0 === aD ? cD.style.removeProperty("--over-keys-lift") : cD.style.setProperty("--over-keys-lift", `${aD}px`))
      }
    }

    function WD(DD, ED) {
      var aD;
      const cD = null === (aD = DD.querySelector(":scope > .AuraBarWrapper")) || void 0 === aD ? void 0 : aD.getBoundingClientRect();
      return (cD && cD.height > 0 ? cD.top : ED) - kD
    }
    const wD = ".BottomScreenMessage, [data-passing-over-row]";

    function MD(DD, ED, aD, cD, mD) {
      const kD = DD => DD.map((DD => DD.getBoundingClientRect())),
        TD = sD({
          ...aD,
          obstacles: kD(aD.obstacles.filter((DD => !DD.matches(wD))))
        }),
        vD = ED.ownerDocument.defaultView,
        nD = `${null===vD||void 0===vD?void 0:vD.innerWidth}x${null===vD||void 0===vD?void 0:vD.innerHeight}:${cD}:${Math.round(aD.rowTop)}`,
        ID = DD.get(ED),
        uD = (null === ID || void 0 === ID ? void 0 : ID.at) === nD ? (yD = ID.rise, SD = TD, null === yD ? SD : null === SD ? yD : Math.max(yD, SD)) : TD;
      var yD, SD;
      const CD = sD({
        ...aD,
        besideBottom: null === uD ? aD.besideBottom : aD.rowTop - uD,
        obstacles: kD(aD.obstacles)
      });
      return mD && DD.set(ED, {
        at: nD,
        rise: uD
      }), null !== CD && void 0 !== CD ? CD : uD
    }

    function AD(DD, ED, aD, cD) {
      var mD;
      return (null === ED || void 0 === ED ? void 0 : ED.shift) !== aD.shift && DD.style.setProperty(cD.shift, `${aD.shift}px`), (null === ED || void 0 === ED ? void 0 : ED.rise) !== aD.rise && PD(DD, cD.riseClass, cD.rise, aD.rise), (null !== (mD = null === ED || void 0 === ED ? void 0 : ED.shift) && void 0 !== mD ? mD : 0) !== aD.shift
    }

    function PD(DD, ED, aD, cD) {
      DD.classList.toggle(ED, null !== cD), null === cD ? DD.style.removeProperty(aD) : DD.style.setProperty(aD, `${cD}px`)
    }
  },
  8414: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD
    });
    var cD = aD(8402),
      mD = aD(5132),
      kD = aD(1450),
      TD = aD(8409);
    const vD = new WeakMap,
      nD = new WeakMap,
      sD = new WeakMap,
      ID = 1.9;

    function uD(DD) {
      yD(DD) && yD(DD)
    }

    function yD(DD) {
      var ED, aD, uD;
      const yD = DD.documentElement,
        SD = yD.classList;
      if (!SD.contains("TouchHotbar") || !SD.contains("TouchHotbarKeysAbove") || cD.n.some((DD => SD.contains(DD))) || !1 !== (null === (ED = DD.defaultView) || void 0 === ED || null === (aD = ED.matchMedia) || void 0 === aD ? void 0 : aD.call(ED, kD.e).matches)) return !1;
      const CD = DD.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        FD = null === CD || void 0 === CD ? void 0 : CD.closest(".BottomMiddleElements"),
        jD = null === CD || void 0 === CD ? void 0 : CD.parentElement,
        VD = null === jD || void 0 === jD ? void 0 : jD.querySelector(".HotBarGameItemsContainer");
      if (!CD || !FD || !jD || !VD || FD.classList.contains("TouchInventoryOpen") || CD.querySelector("[data-pressing]")) return !1;
      const eD = function(DD, ED) {
          const aD = DD.getBoundingClientRect();
          if (0 === aD.width) return null;
          const cD = [aD, ...Array.from(DD.children).filter((DD => {
            const aD = (0, TD.c)(DD);
            return null !== aD && !(0, TD.i)(ED, aD)
          })).map((DD => (0, TD.b)(DD))).filter((DD => DD.width > 0))];
          return {
            left: Math.min(...cD.map((DD => DD.left))),
            top: Math.min(...cD.map((DD => DD.top))),
            right: Math.max(...cD.map((DD => DD.right))),
            bottom: Math.max(...cD.map((DD => DD.bottom)))
          }
        }(CD, yD),
        bD = nD.get(FD),
        WD = {
          shift: 0,
          rise: null
        };
      let wD = 0;
      if (eD) {
        var MD;
        const ED = VD.getBoundingClientRect(),
          aD = eD.right - eD.left,
          kD = eD.bottom - eD.top;
        WD.shift = (0, cD.W)({
          start: ED.left,
          end: ED.right,
          width: aD,
          zoneRight: (0, cD.r)(DD)
        });
        const nD = jD.getBoundingClientRect().top,
          sD = (0, cD.q)(FD, nD),
          uD = (0, cD.C)(FD).filter((DD => !DD.classList.contains("BottomScreenMessage"))),
          SD = ED.left + WD.shift;
        if (WD.rise = (0, cD.t)(vD, FD, {
            left: SD,
            right: SD + aD,
            height: kD,
            rowTop: nD,
            besideBottom: sD,
            obstacles: uD
          }, `${Math.round(ED.left)}+${WD.shift}:${Math.round(aD)}x${Math.round(kD)}`, (null !== (MD = null === bD || void 0 === bD ? void 0 : bD.shift) && void 0 !== MD ? MD : 0) === WD.shift), (0, TD.i)(yD, "shop") || (0, TD.i)(yD, "bag")) {
          const ED = ID * (0, mD.V)(DD),
            aD = null !== WD.rise ? nD - WD.rise : nD - cD.f - (CD.classList.contains("NoAuraBar") ? 0 : ED);
          wD = Math.round(nD - cD.f - ED - aD)
        }
      }
      return nD.set(FD, WD), (null !== (uD = sD.get(FD)) && void 0 !== uD ? uD : 0) !== wD && (0 === wD ? FD.style.removeProperty("--touch-keys-above-moved-drop") : FD.style.setProperty("--touch-keys-above-moved-drop", `${wD}px`), sD.set(FD, wD)), (0, cD.O)(FD, bD, WD, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8366: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => GD,
      c: () => MD
    });
    var cD = aD(8373),
      mD = aD(8377),
      kD = aD(1450),
      TD = aD(8402),
      vD = aD(8409);
    const nD = 6;
    var sD = aD(8414);
    const ID = 8,
      uD = 10,
      yD = 6.5;

    function SD(DD) {
      var ED, aD, cD, kD;
      const vD = DD.querySelector(".BottomMiddleElements"),
        nD = null === vD || void 0 === vD || null === (ED = vD.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === ED ? void 0 : ED.getBoundingClientRect();
      if (!vD || !nD || 0 === nD.width || vD.classList.contains("TouchInventoryOpen")) return;
      const sD = null === (aD = vD.querySelector(":scope > .AuraBarWrapper")) || void 0 === aD ? void 0 : aD.getBoundingClientRect(),
        SD = parseFloat(null !== (cD = null === (kD = DD.defaultView) || void 0 === kD ? void 0 : kD.getComputedStyle(DD.documentElement).fontSize) && void 0 !== cD ? cD : "") || 16,
        CD = [...(0, TD.C)(vD), ...Array.from(vD.querySelectorAll(TD.h)), ...Array.from(vD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((DD => DD.classList.contains("TouchInventoryKey") ? (0, mD.e)(DD) : DD.getBoundingClientRect())).filter((DD => null !== DD && DD.right > DD.left && DD.bottom > DD.top)),
        FD = sD && sD.height > 0 ? null : function(DD) {
          let {
            slotsLeft: ED,
            slotsRight: aD,
            slotsTop: cD,
            reach: mD,
            minRoom: kD,
            boxes: TD
          } = DD, vD = aD + ID;
          for (const sD of TD) sD.left < aD && sD.right > ED && sD.top < cD && sD.bottom > cD - mD && (vD = Math.min(vD, sD.left));
          const nD = Math.floor(vD - ID - ED);
          return nD >= kD ? nD : null
        }({
          slotsLeft: nD.left,
          slotsRight: nD.right,
          slotsTop: nD.top,
          reach: yD * SD,
          minRoom: uD * SD,
          boxes: CD
        }),
        jD = null === FD ? "" : `${FD}px`;
      vD.style.getPropertyValue("--selected-name-room") !== jD && (0, TD.S)(vD, "NameOverSlots", "--selected-name-room", FD)
    }
    var CD = aD(8419);

    function FD(DD) {
      var ED, aD, cD, mD;
      let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ED => (0, TD.I)({
        ...DD,
        ...ED
      });
      if (DD.shopMoved) return {
        overSlots: !0,
        shift: (0, TD.W)({
          start: DD.slotsLeft,
          end: DD.slotsRight,
          width: DD.width,
          zoneRight: DD.zoneRight
        }),
        rise: null
      };
      const vD = null !== (ED = DD.endLift) && void 0 !== ED ? ED : 0,
        nD = Math.min(null !== (aD = DD.roomWidth) && void 0 !== aD ? aD : DD.width, DD.width),
        sD = Math.min(null !== (cD = DD.roomHeight) && void 0 !== cD ? cD : DD.height, DD.height),
        ID = vD > 0 || nD !== DD.width || sD !== DD.height,
        uD = {
          left: DD.endRight - nD,
          right: DD.endRight,
          height: sD,
          besideBottom: DD.endBottom,
          judge: ID
        },
        yD = function(DD, ED, aD, cD) {
          const mD = TD.c;
          return eD(DD, ED, aD, cD, DD.touchKeys, mD, (DD => ({
            left: ED.left - mD,
            top: DD - ED.height - mD,
            right: ED.right + mD,
            bottom: DD + mD
          })))
        }(DD, uD, kD(uD), kD);
      if (!ID) return {
        overSlots: !1,
        shift: 0,
        rise: jD(DD, VD(DD, uD, yD, kD))
      };
      const SD = DD.endBottom - vD,
        CD = null === yD ? SD : Math.min(SD, DD.rowTop - yD),
        FD = {
          left: DD.endRight - DD.width,
          right: DD.endRight,
          height: DD.height,
          besideBottom: CD
        },
        bD = CD === SD ? kD(FD) : null !== (mD = kD(FD)) && void 0 !== mD ? mD : Math.ceil(DD.rowTop - CD);
      return {
        overSlots: !1,
        shift: 0,
        rise: jD(DD, VD(DD, FD, bD, kD))
      }
    }

    function jD(DD, ED) {
      return null === ED ? null : Math.min(ED, Math.max(0, Math.floor(DD.rowTop - DD.height)))
    }

    function VD(DD, ED, aD, cD) {
      var mD;
      const kD = ED.right - Math.max(DD.width, bD);
      return eD(DD, ED, aD, cD, null !== (mD = DD.keyFaces) && void 0 !== mD ? mD : [], TD.f, (aD => ({
        left: kD,
        top: aD - Math.max(DD.height, bD),
        right: ED.right,
        bottom: aD
      })))
    }

    function eD(DD, ED, aD, cD, mD, kD, vD) {
      return (0, TD.M)(aD, mD, (aD => vD(null === aD ? ED.besideBottom : DD.rowTop - aD)), (aD => {
        var mD;
        const TD = aD - kD;
        return null !== (mD = cD({
          ...ED,
          besideBottom: TD,
          judge: !0
        })) && void 0 !== mD ? mD : Math.ceil(DD.rowTop - TD)
      }))
    }
    const bD = 36,
      WD = new WeakMap,
      wD = new WeakMap;

    function MD(DD) {
      let {
        inGame: ED = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      AD(DD) && AD(DD), (0, sD.c)(DD), (0, CD.m)(DD), ED && (0, vD.e)(DD), (0, TD.y)(DD), SD(DD)
    }

    function AD(DD) {
      var ED, aD;
      const mD = DD.documentElement.classList,
        sD = (0, vD.i)(DD.documentElement, "shop"),
        ID = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        uD = null === ID || void 0 === ID ? void 0 : ID.parentElement,
        yD = null === ID || void 0 === ID ? void 0 : ID.closest(".BottomMiddleElements"),
        SD = null === yD || void 0 === yD ? void 0 : yD.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!ID || !uD || !yD || !SD || yD.classList.contains("TouchInventoryOpen")) return !1;
      const CD = WD.get(yD);
      if (function(DD, ED) {
          var aD;
          return !(!DD.contains("TouchHotbar") || !DD.contains("TouchHotbarBagOnly")) && (TD.n.some((ED => DD.contains(ED))) || DD.contains("HudMove-shop") && !0 === (null === ED || void 0 === ED || null === (aD = ED.matchMedia) || void 0 === aD ? void 0 : aD.call(ED, kD.e).matches))
        }(mD, DD.defaultView)) return PD(yD, CD, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, TD.w)(mD) || sD && (null === (ED = DD.defaultView) || void 0 === ED || null === (aD = ED.matchMedia) || void 0 === aD || !aD.call(ED, kD.c).matches)) return !1;
      const jD = ID.getBoundingClientRect(),
        VD = function(DD) {
          const ED = DD.querySelector(".BagKey"),
            aD = ED.offsetHeight;
          if (0 === aD) return null;
          const cD = DD.getBoundingClientRect(),
            mD = Math.max(0, ED.getBoundingClientRect().height - aD);
          return {
            right: cD.right,
            bottom: cD.bottom - aD - nD,
            lift: mD
          }
        }(uD);
      if (0 === jD.width || null === VD) return !1;
      const eD = SD.getBoundingClientRect(),
        bD = uD.getBoundingClientRect().top,
        MD = (0, TD.C)(yD),
        AD = FD({
          slotsLeft: eD.left,
          slotsRight: eD.right,
          width: jD.width,
          height: jD.height,
          roomWidth: ID.offsetWidth || jD.width,
          roomHeight: ID.offsetHeight || jD.height,
          zoneRight: (0, TD.r)(DD),
          rowTop: bD,
          obstacles: [],
          endRight: VD.right,
          endBottom: VD.bottom,
          endLift: VD.lift,
          touchKeys: (0, cD.A)(DD.querySelectorAll(GD)),
          keyFaces: ND(DD),
          shopMoved: sD
        }, (DD => {
          var ED, aD;
          return (0, TD.t)(wD, yD, {
            ...DD,
            rowTop: bD,
            obstacles: MD
          }, `end ${Math.round(VD.bottom-DD.besideBottom)}:${Math.round(DD.right-DD.left)}x${Math.round(DD.height)}`, !(null !== (ED = DD.judge) && void 0 !== ED && ED) && !(null !== (aD = null === CD || void 0 === CD ? void 0 : CD.overSlots) && void 0 !== aD && aD))
        }));
      return PD(yD, CD, AD)
    }

    function PD(DD, ED, aD) {
      var cD;
      WD.set(DD, aD), (null === ED || void 0 === ED ? void 0 : ED.overSlots) !== aD.overSlots && DD.classList.toggle("ShopOverSlots", aD.overSlots);
      return (0, TD.O)(DD, ED, aD, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (cD = null === ED || void 0 === ED ? void 0 : ED.overSlots) && void 0 !== cD && cD) !== aD.overSlots
    }

    function ND(DD) {
      return Array.from(DD.querySelectorAll(GD)).flatMap((DD => {
        const ED = DD.firstElementChild ? (0, mD.c)(DD) : null;
        return ED && ED.right > ED.left && ED.bottom > ED.top ? [ED] : []
      }))
    }
    const GD = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8419: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD,
      g: () => bD,
      h: () => FD,
      k: () => jD,
      m: () => wD,
      p: () => WD
    });
    var cD = aD(8373),
      mD = aD(8402),
      kD = aD(8409),
      TD = aD(1450),
      vD = aD(7620),
      nD = aD(8335);
    const sD = 36;

    function ID(DD) {
      return {
        box: DD,
        gap: nD.c.minGap
      }
    }
    const uD = new WeakMap,
      yD = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function SD(DD, ED) {
      var aD;
      const cD = `${ED.x},${ED.y}`;
      if ((null !== (aD = uD.get(DD)) && void 0 !== aD ? aD : "0,0") !== cD) {
        uD.set(DD, cD);
        for (const [aD, mD] of [
            [yD[0], 0 === ED.x ? "" : `${ED.x}px`],
            [yD[1], 0 === ED.y ? "" : `${ED.y}px`],
            [yD[2], "0,0" === cD ? "" : "1"]
          ]) "" === mD ? DD.style.removeProperty(aD) : DD.style.setProperty(aD, mD)
      }
    }
    const CD = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      FD = ".LeftCentre",
      jD = `${FD} .CustomIcon`,
      VD = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      eD = ".InGameHeaderAndChat",
      bD = `${eD} > .Chat`;

    function WD(DD) {
      const {
        classList: ED,
        style: aD
      } = DD, cD = ED.contains("Resting") || ED.contains("AutorunHome");
      return [ED.contains("Resting"), cD, aD.display, aD.width, cD ? aD.transform : "" !== aD.transform].join("|")
    }

    function wD(DD) {
      var ED;
      const aD = DD.documentElement.classList,
        nD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        uD = null === nD || void 0 === nD ? void 0 : nD.closest(".BottomMiddleElements"),
        yD = null !== uD && void 0 !== uD ? uD : DD.querySelector(".BottomMiddleElements"),
        FD = DD.defaultView,
        eD = (0, kD.i)(DD.documentElement, "shop"),
        bD = (0, mD.w)(aD) && !eD;
      if (!nD || !uD || !FD || !aD.contains("TouchHotbar") || eD || !bD && (!aD.contains("TouchHotbarKeysAbove") || !0 !== (null === (ED = FD.matchMedia) || void 0 === ED ? void 0 : ED.call(FD, TD.e).matches)) || "hidden" === getComputedStyle(nD).visibility) return void(yD && SD(yD, {
        x: 0,
        y: 0
      }));
      if (nD.closest(".InventoryOpen") || DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const WD = function(DD, ED) {
        const aD = DD.querySelector(".JoystickZone .Joystick"),
          mD = null === aD || void 0 === aD ? void 0 : aD.closest(".JoystickZone");
        if (!aD || !mD) return null;
        const kD = aD.classList.contains("Resting"),
          TD = kD && DD.documentElement.classList.contains(vD.c),
          nD = function(DD) {
            let {
              resting: ED,
              shown: aD,
              placed: cD
            } = DD;
            return ED ? aD ? "drawn" : "none" : aD ? cD ? "hold" : "drawn" : "placeholder"
          }({
            resting: kD || aD.classList.contains("AutorunHome"),
            shown: !TD && "none" !== ED.getComputedStyle(aD).display,
            placed: "" !== aD.style.transform
          });
        if ("hold" === nD || "none" === nD) return "hold" === nD ? "hold" : null;
        const sD = mD.getBoundingClientRect();
        if (0 === sD.width || 0 === sD.height) return null;
        const ID = "drawn" === nD && (kD || aD.classList.contains("AutorunHome")) ? function(DD, ED) {
          const aD = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(DD.style.transform),
            cD = parseFloat(DD.style.width);
          if (!aD || !(cD > 0)) return null;
          const mD = ED.left + Number(aD[1]),
            kD = ED.top + Number(aD[2]);
          return {
            left: mD,
            top: kD,
            right: mD + cD,
            bottom: kD + cD
          }
        }(aD, sD) : null;
        if (ID) return ID;
        if ("drawn" === nD) {
          var uD;
          const DD = (null !== (uD = aD.querySelector(".JoystickBase")) && void 0 !== uD ? uD : aD).getBoundingClientRect();
          return DD.width > 0 ? (0, cD.j)(DD) : null
        }
        const yD = parseFloat(aD.style.width);
        if (!(yD > 0)) return null;
        const SD = sD.left + .15 * ED.innerWidth,
          CD = sD.top + .5 * ED.innerHeight;
        return {
          left: SD,
          top: CD,
          right: SD + yD,
          bottom: CD + yD
        }
      }(DD, FD);
      if ("hold" === WD) return;
      SD(uD, {
        x: 0,
        y: 0
      });
      const wD = (0, kD.b)(nD);
      if (0 === wD.width) return;
      const MD = {
          left: Math.min(wD.left, wD.right - sD),
          top: Math.min(wD.top, wD.bottom - sD),
          right: wD.right,
          bottom: wD.bottom
        },
        AD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        PD = AD && "hidden" !== getComputedStyle(AD).visibility ? (0, kD.b)(AD) : null,
        ND = PD && PD.width > 0 && PD.height > 0 ? [{
          left: PD.left,
          top: Math.min(PD.top, PD.bottom - sD),
          right: Math.max(PD.right, PD.left + sD),
          bottom: PD.bottom
        }] : [],
        GD = bD ? (0, mD.C)(uD) : [],
        tD = (0, cD.A)([...DD.querySelectorAll(CD), ...GD]),
        KD = {
          left: 0,
          top: 0,
          right: FD.innerWidth,
          bottom: FD.innerHeight
        };
      if (bD) return void SD(uD, function(DD, ED, aD, kD) {
        if (!ED || !(0, cD.p)(DD, (0, cD.G)(ED, mD.c), 0)) return {
          x: 0,
          y: 0
        };
        const TD = (0, mD.M)(Math.floor(ED.top - mD.c - DD.bottom), kD, (ED => ({
          left: DD.left,
          top: DD.top + ED,
          right: DD.right,
          bottom: DD.bottom + ED
        })), (ED => Math.floor(ED - mD.c - DD.bottom)));
        return DD.top + TD >= aD.top ? {
          x: 0,
          y: TD
        } : {
          x: 0,
          y: 0
        }
      }(MD, WD, KD, ND.concat(tD)));
      var HD;
      SD(uD, function(DD, ED, aD, mD, kD) {
        var TD, vD, nD;
        const sD = ED.map((DD => {
            let {
              box: ED,
              gap: aD
            } = DD;
            return (0, cD.G)(ED, aD)
          })),
          ID = ED => ({
            left: DD.left + ED.x,
            top: DD.top + ED.y,
            right: DD.right + ED.x,
            bottom: DD.bottom + ED.y
          }),
          uD = (DD, ED) => !DD.some((DD => (0, cD.p)(ID(ED), DD, 0)));
        if (uD(sD, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const yD = sD.flatMap((ED => [{
            x: 0,
            y: ED.top - DD.bottom
          }, {
            x: 0,
            y: ED.bottom - DD.top
          }, {
            x: ED.left - DD.right,
            y: 0
          }, {
            x: ED.right - DD.left,
            y: 0
          }])).sort(((DD, ED) => Math.abs(DD.x) + Math.abs(DD.y) - (Math.abs(ED.x) + Math.abs(ED.y)))),
          SD = DD => {
            const ED = ID(DD);
            return ED.left >= aD.left && ED.top >= aD.top && ED.right <= aD.right && ED.bottom <= aD.bottom
          },
          CD = null !== (TD = null !== (vD = null !== (nD = yD.find((DD => uD(sD, DD) && SD(DD) && uD(mD, DD) && uD(kD, DD)))) && void 0 !== nD ? nD : yD.find((DD => uD(sD, DD) && SD(DD) && uD(mD, DD)))) && void 0 !== vD ? vD : yD.find(SD)) && void 0 !== TD ? TD : yD[0];
        return {
          x: Math.round(CD.x),
          y: Math.round(CD.y)
        }
      }(MD, (WD ? [(HD = WD, {
        box: HD,
        gap: mD.c
      })] : []).concat((0, cD.A)(DD.querySelectorAll(jD)).map(ID)), KD, ND, tD.concat((0, cD.A)(DD.querySelectorAll(VD)))))
    }
  },
  8422: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD,
      e: () => SD,
      g: () => CD,
      h: () => bD
    });
    var cD = aD(70),
      mD = aD(25),
      kD = aD(7633),
      TD = aD(1170),
      vD = aD(1450),
      nD = aD(2e3),
      sD = aD(4969),
      ID = aD(5044),
      uD = aD(5132);
    const yD = "--touch-hotbar-ends-spare";

    function SD(DD, ED) {
      return parseFloat(getComputedStyle(DD.documentElement).getPropertyValue(ED))
    }

    function CD(DD) {
      var ED, aD;
      if (SD(DD, yD) >= 0) return "ends";
      const cD = DD.defaultView;
      return (!0 === (null === cD || void 0 === cD || null === (ED = cD.matchMedia) || void 0 === ED ? void 0 : ED.call(cD, vD.c).matches) || !0 === (null === cD || void 0 === cD || null === (aD = cD.matchMedia) || void 0 === aD ? void 0 : aD.call(cD, vD.e).matches)) && !DD.documentElement.classList.contains(uD.n) && SD(DD, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, FD, , jD] = uD.H, VD = new WeakMap;

    function eD(DD) {
      var ED;
      const aD = kD.c.isHeld(),
        cD = (0, ID.w)(),
        nD = null !== (ED = VD.get(cD)) && void 0 !== ED ? ED : new Map,
        sD = function() {
          const {
            left: DD,
            right: ED
          } = mD.d.get("notchSize"), {
            style: aD,
            classList: cD
          } = document.documentElement;
          return [...(0, TD.h)(((DD, ED) => [DD, (0, vD.f)(DD, ED), (0, vD.k)(DD, ED)])), mD.d.get("isTouchScreen"), Math.min(DD, ED), Math.max(DD, ED), aD.getPropertyValue("--ui-size"), aD.getPropertyValue(jD), aD.getPropertyValue(FD), cD.contains(uD.n)].join("|")
        }(),
        eD = nD.get(sD);
      if (void 0 !== eD && ("ends" !== eD.place || eD.join === DD)) return eD.place;
      const bD = CD(document);
      return void 0 !== eD ? (eD.join = DD, aD || "bagOnly" !== bD || (eD.place = bD), eD.place) : (aD || Number.isNaN(SD(document, yD)) || VD.set(cD, nD.set(sD, {
        place: bD,
        join: DD
      })), bD)
    }

    function bD() {
      const DD = (0, TD.k)(((DD, ED) => `${DD}:${(0,vD.f)(DD,ED)?"portrait":"landscape"}`)),
        {
          left: ED,
          right: aD
        } = (0, mD.n)(["notchSize"]).notchSize,
        ID = (0, sD.l)(),
        [yD, SD] = (0, cD.useState)((() => eD(ID))),
        CD = (0, cD.useCallback)((() => {
          kD.c.heldHudSize() || SD(eD(ID))
        }), [ID]);
      return (0, cD.useLayoutEffect)(CD, [CD, DD, ED, aD]), (0, nD.e)(uD.f, CD), (0, cD.useEffect)((() => kD.c.onRelease(CD)), [CD]), yD
    }
  },
  8377: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      e: () => uD,
      h: () => FD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(8373),
      TD = aD(5132),
      vD = aD(8386),
      nD = aD(8390),
      sD = aD(7116);

    function ID(DD) {
      const ED = DD.getBoundingClientRect();
      return ED.width > 0 && ED.height > 0 ? (0, kD.j)(ED) : null
    }

    function uD(DD) {
      if (DD.classList.contains("TouchInventoryKey") && DD.classList.contains("Hidden")) return null;
      const ED = DD.ownerDocument.documentElement.classList,
        aD = DD.classList.contains("ShopKey") ? "HudHide-shop" : DD.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== aD && (ED.contains(aD) || ED.contains("HudHide-inventory")) ? null : ID(DD)
    }

    function yD(DD) {
      const ED = ID(DD),
        aD = DD.firstElementChild;
      if (null === ED) return null;
      const {
        x: cD,
        y: mD
      } = (0, kD.d)(ED), TD = aD.offsetWidth / 2, vD = aD.offsetHeight / 2;
      return {
        left: cD - TD,
        top: mD - vD,
        right: cD + TD,
        bottom: mD + vD
      }
    }
    const SD = `.TouchInventoryKey, .TouchSprintKey, ${TD.b}`;

    function CD(DD, ED) {
      const aD = ED.map((ED => {
        const aD = DD.ownerDocument.createElement("div");
        return aD.className = `TouchSlotProbe TouchSlot${ED}`, {
          slot: ED,
          probe: aD
        }
      }));
      DD.append(...aD.map((DD => {
        let {
          probe: ED
        } = DD;
        return ED
      })));
      try {
        const cD = aD.map((DD => {
          let {
            slot: ED,
            probe: aD
          } = DD;
          return {
            slot: ED,
            face: ID(aD)
          }
        }));
        if (cD.every((DD => {
            let {
              face: ED
            } = DD;
            return null === ED
          }))) return null;
        const mD = [...DD.querySelectorAll(":scope > .TouchKeyHit")].filter((DD => DD.classList.contains("BoostKey") || !ED.some((ED => DD.classList.contains(`TouchSlot${ED}`))))).map(yD),
          TD = [...DD.ownerDocument.querySelectorAll(SD)].map(uD);
        return function(DD, ED) {
          const aD = [...ED],
            cD = [],
            mD = [];
          for (const {
              face: vD,
              slot: sD
            }
            of DD) null !== vD && (aD.some((DD => (0, kD.p)(vD, DD, nD.e))) ? mD.push(sD) : (cD.push(sD), aD.push(vD)));
          const TD = [...cD, ...mD];
          return DD.map((DD => {
            let {
              slot: ED,
              face: aD
            } = DD;
            return null === aD ? ED : TD.shift()
          }))
        }(cD, [...mD, ...TD].filter((DD => null !== DD)))
      } finally {
        for (const {
            probe: DD
          }
          of aD) DD.remove()
      }
    }

    function FD(DD, ED) {
      const [aD, kD] = (0, cD.useState)((() => (0, vD.j)(DD)));
      return (0, cD.useLayoutEffect)((() => {
        var aD;
        const cD = ED.current;
        if (!cD) return;
        const nD = (0, vD.j)(DD),
          ID = () => {
            const DD = CD(cD, nD);
            kD((ED => {
              const aD = null !== DD && void 0 !== DD ? DD : ED.length === nD.length ? ED : nD;
              return aD.join() === ED.join() ? ED : aD
            }))
          };
        ID(), window.addEventListener("resize", ID);
        const uD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(ID);
        null === uD || void 0 === uD || uD.observe(null !== (aD = cD.closest(".BottomRightElements")) && void 0 !== aD ? aD : cD);
        const yD = [(0, mD.m)(TD.f, ID), (0, mD.m)(sD.c, ID), (0, mD.m)(TD.s, ID)];
        return () => {
          window.removeEventListener("resize", ID), null === uD || void 0 === uD || uD.disconnect();
          for (const DD of yD) DD()
        }
      }), [DD, ED]), aD.length === (0, vD.j)(DD).length ? aD : (0, vD.j)(DD)
    }
  },
  8373: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => nD,
      E: () => SD,
      G: () => vD,
      J: () => ID,
      N: () => CD,
      P: () => uD,
      S: () => jD,
      T: () => kD,
      d: () => mD,
      f: () => sD,
      j: () => cD,
      m: () => VD,
      p: () => FD,
      t: () => yD,
      x: () => TD
    });
    const cD = DD => ({
      left: DD.left,
      top: DD.top,
      right: DD.right,
      bottom: DD.bottom
    });

    function mD(DD) {
      return {
        x: (DD.left + DD.right) / 2,
        y: (DD.top + DD.bottom) / 2
      }
    }

    function kD(DD) {
      return 0 === DD.length ? null : DD.reduce(((DD, ED) => ({
        left: Math.min(DD.left, ED.left),
        top: Math.min(DD.top, ED.top),
        right: Math.max(DD.right, ED.right),
        bottom: Math.max(DD.bottom, ED.bottom)
      })))
    }

    function TD(DD, ED) {
      const aD = Math.max(0, (ED - (DD.right - DD.left)) / 2),
        cD = Math.max(0, (ED - (DD.bottom - DD.top)) / 2);
      return {
        left: DD.left - aD,
        top: DD.top - cD,
        right: DD.right + aD,
        bottom: DD.bottom + cD
      }
    }

    function vD(DD, ED) {
      return {
        left: DD.left - ED,
        top: DD.top - ED,
        right: DD.right + ED,
        bottom: DD.bottom + ED
      }
    }

    function nD(DD) {
      return Array.from(DD).flatMap((DD => {
        const ED = DD.getBoundingClientRect();
        return ED.width > 0 && ED.height > 0 ? [cD(ED)] : []
      }))
    }

    function sD(DD, ED) {
      return ED.x >= DD.left && ED.x <= DD.right && ED.y >= DD.top && ED.y <= DD.bottom
    }

    function ID(DD, ED, aD) {
      let cD = null,
        kD = 1 / 0;
      for (const {
          id: mD,
          box: TD
        }
        of ED) {
        const ED = (TD.right - TD.left) * (TD.bottom - TD.top);
        sD(TD, DD) && ED < kD && (kD = ED, cD = mD)
      }
      if (null !== cD) return cD;
      let vD = 1 / 0;
      for (const {
          id: nD,
          box: ID
        }
        of ED) {
        if (!sD(TD(ID, aD), DD)) continue;
        const ED = mD(ID),
          kD = Math.hypot(DD.x - ED.x, DD.y - ED.y);
        kD < vD && (vD = kD, cD = nD)
      }
      return cD
    }

    function uD(DD, ED, aD) {
      return {
        left: aD.left,
        top: aD.top,
        right: DD - aD.right,
        bottom: ED - aD.bottom
      }
    }

    function yD(DD, ED, aD, cD) {
      const mD = (DD, ED, aD) => Math.max(Math.min(ED, 0), Math.min(Math.max(aD, 0), DD));
      return {
        x: mD(ED, cD.left - DD.left, cD.right - DD.right),
        y: mD(aD, cD.top - DD.top, cD.bottom - DD.bottom)
      }
    }

    function SD(DD, ED, aD, cD, mD) {
      const kD = DD.dx * cD + ED,
        TD = DD.dy * mD + aD,
        vD = DD => Math.max(-1, Math.min(1, DD));
      return {
        dx: vD(kD / cD),
        dy: vD(TD / mD)
      }
    }

    function CD(DD, ED, aD, cD) {
      return ED <= 0 || aD <= 0 ? 1 : Math.max(.05, Math.min(1, DD / ED, cD / aD))
    }

    function FD(DD, ED, aD) {
      return Math.min(DD.right, ED.right) - Math.max(DD.left, ED.left) > aD && Math.min(DD.bottom, ED.bottom) - Math.max(DD.top, ED.top) > aD
    }

    function jD(DD, ED) {
      const aD = (DD, ED, aD, cD) => ED - DD > cD - aD ? aD - DD > ED - cD ? cD - ED : aD - DD : DD < aD ? aD - DD : ED > cD ? cD - ED : 0;
      return {
        x: aD(DD.left, DD.right, ED.left, ED.right),
        y: aD(DD.top, DD.bottom, ED.top, ED.bottom)
      }
    }

    function VD(DD, ED, aD) {
      return FD(DD, {
        left: 0,
        top: 0,
        right: ED,
        bottom: aD
      }, 0)
    }
  },
  8398: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => VD,
      E: () => jD,
      H: () => FD,
      d: () => uD,
      f: () => GD,
      i: () => ND,
      j: () => yD,
      m: () => eD,
      p: () => CD,
      q: () => PD,
      u: () => KD,
      v: () => tD,
      x: () => SD
    });
    var cD = aD(8373),
      mD = aD(5044);
    const kD = {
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
        ...Object.fromEntries(mD.R.map((DD => [DD, "menu"])))
      },
      TD = {
        ...kD,
        ...Object.fromEntries(mD.gb.map((DD => [DD, "menuRow"])))
      },
      vD = ["menuRow", "menuChat", "social"],
      nD = mD.I.filter((DD => !vD.includes(DD))),
      sD = nD.filter((DD => !(0, mD.bb)(DD, !0) && "chat" !== DD && "quickChat" !== DD)).flatMap((DD => "menu" === DD ? ["menuRow", ...mD.gb] : [DD])),
      ID = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = ED ? TD : kD;
        return (ED ? sD : nD).filter((ED => aD[ED] === DD))
      },
      uD = new Set(ID("cluster")),
      yD = new Set(ID("inventory")),
      SD = DD => "inventory" === DD || yD.has(DD),
      CD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = (ED ? TD : kD)[DD];
        return void 0 === aD ? [] : [aD, ...CD(aD, ED)]
      },
      FD = function(DD) {
        return [DD, ...CD(DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      jD = (DD, ED, aD) => "bag" === DD && ED ? aD("inventory") ? ["inventory"] : aD("shop") ? [DD, "shop"] : [DD] : [DD],
      VD = (DD, ED, aD, mD) => {
        const kD = DD => {
          const kD = ED[DD],
            {
              x: TD,
              y: vD
            } = kD && mD(DD) ? (0, cD.S)(kD, aD) : {
              x: 0,
              y: 0
            };
          return kD && {
            left: kD.left + TD,
            top: kD.top + vD,
            right: kD.right + TD,
            bottom: kD.bottom + vD
          }
        };
        return DD.flatMap((DD => {
          const TD = ED[DD];
          if ("inventory" !== DD || !TD || TD.right - TD.left <= aD.right - aD.left && TD.bottom - TD.top <= aD.bottom - aD.top) return [DD];
          const [vD, nD] = [kD("shop"), kD("bag")];
          return vD && nD && !(0, cD.p)(vD, nD, 0) ? ["shop", "bag"].filter(mD) : [DD]
        }))
      },
      eD = new Map([
        ["cluster", uD],
        ["inventory", yD]
      ]),
      bD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: DD,
          label: `hudLayout:${DD}`,
          ...mD.E[DD],
          parent: (ED ? TD : kD)[DD]
        }
      },
      WD = ["cluster"],
      wD = DD => {
        const ED = DD ? TD : kD,
          aD = ED => [ED, ...ID(ED, DD).flatMap(aD)],
          cD = [...WD, ...(DD ? sD : nD).filter((DD => !WD.includes(DD) && !ED[DD]))];
        return cD.flatMap(aD).map((ED => bD(ED, DD)))
      },
      MD = wD(!1),
      AD = wD(!0),
      PD = DD => DD ? AD : MD,
      ND = Object.fromEntries(mD.I.map((DD => [DD, bD(DD)]))),
      GD = "data-hud-el";

    function tD(DD, ED, aD, cD) {
      const mD = aD(function(DD, ED) {
          return "attack" !== DD || ED ? ND[DD].label : "hudLayout:attackContext"
        }(DD, ED)),
        kD = cD[DD];
      return kD ? aD("hudLayout:slotWithKey", {
        slot: mD,
        key: kD
      }) : mD
    }

    function KD(DD, ED, aD, cD) {
      return DD.map((DD => tD(DD, ED, aD, cD))).join(", ")
    }
  },
  8386: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => mD,
      g: () => cD,
      j: () => kD,
      l: () => uD,
      m: () => nD,
      n: () => ID,
      p: () => sD,
      t: () => vD
    });
    const cD = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      mD = {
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

    function kD(DD) {
      return DD ? ["X"] : ["P", "X"]
    }
    const TD = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function vD(DD) {
      const ED = DD.querySelector(".InGameUi .TouchComponentsButtons");
      if (!ED) return TD;
      const aD = {},
        mD = {};
      for (const TD of cD) {
        const DD = ED.querySelector(`.TouchSlot${TD} > .TouchKey`);
        if (DD) {
          var kD, vD;
          aD[TD] = DD.cloneNode(!0);
          const ED = (null !== (kD = null === (vD = DD.querySelector(".TouchKeyLabel")) || void 0 === vD ? void 0 : vD.textContent) && void 0 !== kD ? kD : "").split(/\s+/).filter((DD => !/[\d\xd7]/.test(DD))).join(" ");
          ED && (mD[TD] = ED)
        }
      }
      const nD = ED => {
          const aD = DD.querySelector(`.InGameUi ${ED}`);
          return null !== aD && !aD.classList.contains("Hidden")
        },
        sD = [...DD.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((DD => DD.cloneNode(!0)));
      return {
        faces: Object.keys(aD).length > 0 ? aD : null,
        names: mD,
        shop: nD(".TouchInventoryKey.ShopKey"),
        bag: nD(".TouchInventoryKey.BagKey"),
        sprint: nD(".TouchSprintHit"),
        items: sD.length > 0 ? sD : null
      }
    }

    function nD(DD, ED) {
      const {
        faces: aD
      } = DD;
      return null === aD || cD.some((DD => mD[DD] === ED && void 0 !== aD[DD]))
    }

    function sD(DD, ED) {
      const aD = {};
      for (const cD of [...kD(ED), "G"]) {
        const ED = DD.names[cD];
        ED && (aD[mD[cD]] = ED)
      }
      return aD
    }

    function ID(DD, ED) {
      const {
        faces: aD
      } = DD;
      if (null === aD) return [];
      const cD = new Set(Object.keys(aD).map((DD => mD[DD])));
      return kD(ED).filter((DD => !cD.has(mD[DD])))
    }

    function uD(DD, ED) {
      DD.replaceChildren(...[...ED.childNodes].map((DD => DD.cloneNode(!0))))
    }
  },
  8390: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => ID
    });
    var cD = aD(8373),
      mD = aD(8398),
      kD = aD(5044),
      TD = aD(5120);
    const vD = 2,
      nD = new Set(["effects"]),
      sD = (DD, ED, aD, cD) => {
        const vD = (0, mD.p)(ED, cD).includes(DD) ? DD : (0, mD.p)(DD, cD).includes(ED) ? ED : null;
        if (null === vD || "joystick" === vD || "chat" === vD) return !1;
        const nD = vD === DD ? ED : DD;
        if ((0, kD.cb)(vD)) return (0, TD.v)(nD, aD.hudElements[nD], cD);
        if ("hotbar" !== vD || !(0, mD.x)(nD)) return !0;
        if ((0, kD.$)(aD.hudElements[nD]) || (0, kD.$)(aD.hudElements.inventory)) return !1;
        return !(aD.hudLocked.includes(nD) || aD.hudLocked.includes("inventory")) || (0, kD.X)(aD.hudElements.hotbar)
      };

    function ID(DD, ED, aD) {
      let TD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ID = DD => (0, mD.H)(DD, TD).some((DD => (0, kD.D)(aD.hudElements, DD)));
      if (ID(DD) || nD.has(DD)) return [];
      const uD = DD => {
          var ED, cD;
          return "shop" === DD && 1 !== (null !== (ED = null === (cD = aD.hudElements.bag) || void 0 === cD ? void 0 : cD[2]) && void 0 !== ED ? ED : 1) || (0, mD.H)(DD, TD).some((DD => void 0 !== aD.hudElements[DD]))
        },
        yD = mD.m.get(DD),
        SD = ED.filter((ED => {
          let {
            id: aD
          } = ED;
          return yD ? yD.has(aD) && !ID(aD) : aD === DD
        })),
        CD = new Set;
      for (const mD of ED) mD.id === DD || null !== yD && void 0 !== yD && yD.has(mD.id) || CD.has(mD.id) || ID(mD.id) || nD.has(mD.id) || SD.some((DD => {
        let {
          id: ED,
          box: kD
        } = DD;
        return !sD(ED, mD.id, aD, TD) && (uD(ED) || uD(mD.id)) && (0, cD.p)(kD, mD.box, vD)
      })) && CD.add(mD.id);
      return [...CD]
    }
  },
  8335: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    const cD = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);