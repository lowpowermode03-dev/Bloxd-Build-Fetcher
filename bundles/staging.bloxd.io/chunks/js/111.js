export const id = 111;
export const ids = [111];
export const modules = {
  8528: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => hU,
      j: () => KU,
      k: () => AU
    });
    var EU = aU(7729),
      cU = aU(8500),
      XU = aU(5271);
    const dU = [{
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
      HU = ".HotBarContainer.Touch .TouchInventoryKeys";

    function sU(UU) {
      return dU.find((pU => UU.matches(pU.key)))
    }

    function hU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = sU(UU)) || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : null
    }

    function DU(UU) {
      var pU;
      const aU = sU(UU),
        EU = null === (pU = UU.parentElement) || void 0 === pU ? void 0 : pU.style;
      return aU && EU ? {
        x: parseFloat(EU.getPropertyValue(aU.x)) || 0,
        y: parseFloat(EU.getPropertyValue(aU.y)) || 0
      } : {
        x: 0,
        y: 0
      }
    }

    function vU(UU) {
      const pU = UU.getBoundingClientRect(),
        aU = DU(UU);
      return {
        left: pU.left - aU.x,
        top: pU.top - aU.y,
        right: pU.right - aU.x,
        bottom: pU.bottom - aU.y,
        width: pU.width,
        height: pU.height,
        move: aU
      }
    }

    function AU(UU, pU) {
      return UU.classList.contains((0, XU.K)(pU))
    }

    function nU(UU, pU) {
      return ["hotbar", "inventory", pU].some((pU => UU.classList.contains((0, XU.K)(pU)) || "" !== UU.style.getPropertyValue((0, XU.T)(pU))))
    }

    function MU(UU) {
      return Math.abs(UU) < 1 ? 0 : Math.round(UU)
    }

    function KU(UU) {
      var pU, aU;
      let XU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bU(UU);
      const sU = UU.querySelector(HU),
        hU = UU.defaultView;
      if (!sU || !hU || null === XU || sU.classList.contains("InventoryOpen") || sU.closest(".TouchInventoryOpen") || sU.querySelector("[data-pressing]")) return;
      const DU = EU.b.heldHudSize(),
        KU = (0, cU.K)(null !== (pU = null === DU || void 0 === DU ? void 0 : DU.width) && void 0 !== pU ? pU : hU.innerWidth, null !== (aU = null === DU || void 0 === DU ? void 0 : DU.height) && void 0 !== aU ? aU : hU.innerHeight, XU),
        VU = dU.map((pU => {
          var aU;
          const EU = sU.querySelector(pU.key),
            cU = EU ? vU(EU) : null;
          return {
            vars: pU,
            was: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.move) && void 0 !== aU ? aU : {
              x: 0,
              y: 0
            },
            box: cU && cU.width > 0 && cU.height > 0 ? cU : null,
            placed: nU(UU.documentElement, pU.id),
            ownMove: AU(UU.documentElement, pU.id)
          }
        })),
        [CU, rU] = VU,
        TU = CU.box && rU.box && !CU.ownMove && !rU.ownMove && (CU.placed || rU.placed) && CU.box.left < rU.box.right && rU.box.left < CU.box.right ? (0, cU.Q)([CU.box, rU.box]) : null;
      for (const {
          vars: EU,
          was: dU,
          box: HU,
          placed: vU
        }
        of VU) {
        let UU = {
          x: 0,
          y: 0
        };
        if (vU && !HU) continue;
        const pU = null !== TU && void 0 !== TU ? TU : vU ? HU : null;
        if (pU) {
          const aU = (0, cU.O)(pU, KU);
          UU = {
            x: MU(aU.x),
            y: MU(aU.y)
          }
        }
        UU.x === dU.x && UU.y === dU.y || (0 === UU.x && 0 === UU.y ? (sU.style.removeProperty(EU.x), sU.style.removeProperty(EU.y), EU.on && sU.style.removeProperty(EU.on)) : (sU.style.setProperty(EU.x, `${UU.x}px`), sU.style.setProperty(EU.y, `${UU.y}px`), EU.on && sU.style.setProperty(EU.on, "1")))
      }
    }
    const VU = new WeakMap;

    function bU(UU) {
      var pU;
      const aU = UU.defaultView;
      if (!aU || !UU.body) return null;
      let EU = VU.get(UU);
      null !== (pU = EU) && void 0 !== pU && pU.isConnected || (EU = UU.createElement("div"), EU.setAttribute("aria-hidden", "true"), EU.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", UU.body.appendChild(EU), VU.set(UU, EU));
      const cU = EU.getBoundingClientRect();
      return cU.width <= 0 || cU.height <= 0 ? null : {
        top: cU.top,
        right: aU.innerWidth - cU.right,
        bottom: aU.innerHeight - cU.bottom,
        left: cU.left
      }
    }
  },
  8526: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => sU,
      D: () => TU,
      H: () => VU,
      L: () => MU,
      N: () => hU,
      Q: () => KU,
      U: () => lU,
      X: () => RU,
      Y: () => DU,
      d: () => cU,
      g: () => XU,
      j: () => bU,
      m: () => HU,
      q: () => dU,
      t: () => fU,
      v: () => vU,
      y: () => qU
    });
    var EU = aU(8509);
    const cU = 6,
      XU = 4,
      dU = ["HudMove-inventory", "HudLocked-inventory"],
      HU = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function sU(UU) {
      return UU.contains("TouchHotbar") && !UU.contains("TouchHotbarKeysAbove") && !dU.some((pU => UU.contains(pU)))
    }

    function hU(UU) {
      let {
        left: pU,
        right: aU,
        height: EU,
        rowTop: dU,
        besideBottom: HU,
        obstacles: sU
      } = UU;
      const hU = sU.filter((UU => UU.left < aU + cU && UU.right > pU - cU));
      let DU = HU;
      for (let cU = 0; cU <= hU.length; cU++) {
        const UU = hU.filter((UU => UU.top < DU + XU && UU.bottom > DU - EU - XU));
        if (0 === UU.length) break;
        DU = Math.min(...UU.map((UU => UU.top))) - XU
      }
      return DU === HU ? null : Math.ceil(dU - DU)
    }

    function DU(UU) {
      let {
        start: pU,
        end: aU,
        width: EU,
        zoneRight: XU
      } = UU;
      const dU = Math.max(0, Math.floor(aU - pU - EU));
      return null === XU ? 0 : Math.min(dU, Math.max(0, Math.ceil(XU + cU - pU)))
    }

    function vU(UU) {
      var pU;
      const aU = UU.querySelector(".JoystickZone"),
        EU = null === aU || void 0 === aU ? void 0 : aU.getBoundingClientRect();
      if (!aU || !EU || 0 === EU.width) return null;
      const cU = null === (pU = aU.parentElement) || void 0 === pU ? void 0 : pU.getBoundingClientRect();
      return cU && cU.width > 0 ? Math.min(EU.right, cU.left + cU.width * AU) : EU.right
    }
    const AU = .35;

    function nU(UU) {
      const pU = [],
        aU = (UU, EU) => {
          const cU = UU.getBoundingClientRect();
          if (cU.width > 0 && cU.height > 0) pU.push(UU);
          else if (EU < 2)
            for (const pU of Array.from(UU.children)) aU(pU, EU + 1)
        };
      for (const EU of UU) aU(EU, 0);
      return pU
    }

    function MU(UU) {
      return Array.from(UU.children).filter((UU => !UU.classList.contains("HotBarRow")))
    }

    function KU(UU, pU, aU, EU) {
      let cU = UU;
      for (let XU = 0; XU < pU.length; XU++) {
        const UU = aU(cU),
          XU = pU.filter((pU => pU.left < UU.right && pU.right > UU.left && pU.top < UU.bottom && pU.bottom > UU.top));
        if (0 === XU.length) break;
        cU = EU(Math.min(...XU.map((UU => UU.top))))
      }
      return cU
    }

    function VU(UU) {
      return nU(MU(UU).flatMap((UU => UU.classList.contains("AuraBarWrapper") ? [] : UU.classList.contains("BottomScreenStatBarList") ? Array.from(UU.children) : [UU]))).filter((UU => !UU.matches(bU)))
    }
    const bU = "[data-over-keys]",
      CU = 8;

    function rU(UU, pU, aU) {
      const EU = (UU.top + UU.bottom) / 2;
      let cU = UU.bottom;
      for (let dU = 0; dU <= pU.length; dU++) {
        const aU = cU - (UU.bottom - UU.top),
          XU = pU.filter((pU => pU.left < UU.right && pU.right > UU.left && pU.top < cU + CU && pU.bottom > aU));
        if (0 === XU.length) break;
        const dU = XU.reduce(((UU, pU) => pU.top < UU.top ? pU : UU));
        if (dU.top < EU && dU.bottom < UU.bottom) return 0;
        cU = dU.top - CU
      }
      const XU = Math.ceil(UU.bottom - cU);
      return UU.top - XU < aU ? 0 : XU
    }

    function TU(UU) {
      const pU = UU.querySelector(".BottomMiddleElements"),
        aU = pU ? Array.from(pU.querySelectorAll(bU)) : [];
      if (0 === aU.length || UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const cU = Array.from(UU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(EU.d).filter((UU => null !== UU));
      for (const EU of aU) {
        const UU = EU.getBoundingClientRect(),
          pU = parseFloat(EU.style.getPropertyValue("--over-keys-lift")) || 0,
          aU = UU.width > 0 ? rU({
            left: UU.left,
            top: UU.top + pU,
            right: UU.right,
            bottom: UU.bottom + pU
          }, cU, 0) : 0;
        aU !== pU && (0 === aU ? EU.style.removeProperty("--over-keys-lift") : EU.style.setProperty("--over-keys-lift", `${aU}px`))
      }
    }

    function fU(UU, pU) {
      var aU;
      const EU = null === (aU = UU.querySelector(":scope > .AuraBarWrapper")) || void 0 === aU ? void 0 : aU.getBoundingClientRect();
      return (EU && EU.height > 0 ? EU.top : pU) - XU
    }
    const WU = ".BottomScreenMessage, [data-passing-over-row]";

    function qU(UU, pU, aU, EU, cU) {
      const XU = UU => UU.map((UU => UU.getBoundingClientRect())),
        dU = hU({
          ...aU,
          obstacles: XU(aU.obstacles.filter((UU => !UU.matches(WU))))
        }),
        HU = pU.ownerDocument.defaultView,
        sU = `${null===HU||void 0===HU?void 0:HU.innerWidth}x${null===HU||void 0===HU?void 0:HU.innerHeight}:${EU}:${Math.round(aU.rowTop)}`,
        DU = UU.get(pU),
        vU = (null === DU || void 0 === DU ? void 0 : DU.at) === sU ? (AU = DU.rise, nU = dU, null === AU ? nU : null === nU ? AU : Math.max(AU, nU)) : dU;
      var AU, nU;
      const MU = hU({
        ...aU,
        besideBottom: null === vU ? aU.besideBottom : aU.rowTop - vU,
        obstacles: XU(aU.obstacles)
      });
      return cU && UU.set(pU, {
        at: sU,
        rise: vU
      }), null !== MU && void 0 !== MU ? MU : vU
    }

    function lU(UU, pU, aU, EU) {
      var cU;
      return (null === pU || void 0 === pU ? void 0 : pU.shift) !== aU.shift && UU.style.setProperty(EU.shift, `${aU.shift}px`), (null === pU || void 0 === pU ? void 0 : pU.rise) !== aU.rise && RU(UU, EU.riseClass, EU.rise, aU.rise), (null !== (cU = null === pU || void 0 === pU ? void 0 : pU.shift) && void 0 !== cU ? cU : 0) !== aU.shift
    }

    function RU(UU, pU, aU, EU) {
      UU.classList.toggle(pU, null !== EU), null === EU ? UU.style.removeProperty(aU) : UU.style.setProperty(aU, `${EU}px`)
    }
  },
  8535: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU
    });
    var EU = aU(8526),
      cU = aU(5271),
      XU = aU(1473),
      dU = aU(8528);
    const HU = new WeakMap,
      sU = new WeakMap,
      hU = new WeakMap,
      DU = 1.9;

    function vU(UU, pU) {
      const aU = UU.getBoundingClientRect();
      if (0 === aU.width) return null;
      const EU = [aU, ...Array.from(UU.children).filter((UU => {
        const aU = (0, dU.h)(UU);
        return null !== aU && !(0, dU.k)(pU, aU)
      })).map((UU => (0, dU.d)(UU))).filter((UU => UU.width > 0))];
      return {
        left: Math.min(...EU.map((UU => UU.left))),
        top: Math.min(...EU.map((UU => UU.top))),
        right: Math.max(...EU.map((UU => UU.right))),
        bottom: Math.max(...EU.map((UU => UU.bottom)))
      }
    }

    function AU(UU) {
      nU(UU) && nU(UU)
    }

    function nU(UU) {
      var pU, aU, AU;
      const nU = UU.documentElement,
        MU = nU.classList;
      if (!MU.contains("TouchHotbar") || !MU.contains("TouchHotbarKeysAbove") || EU.q.some((UU => MU.contains(UU))) || !1 !== (null === (pU = UU.defaultView) || void 0 === pU || null === (aU = pU.matchMedia) || void 0 === aU ? void 0 : aU.call(pU, XU.d).matches)) return !1;
      const KU = UU.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        VU = null === KU || void 0 === KU ? void 0 : KU.closest(".BottomMiddleElements"),
        bU = null === KU || void 0 === KU ? void 0 : KU.parentElement,
        CU = null === bU || void 0 === bU ? void 0 : bU.querySelector(".HotBarGameItemsContainer");
      if (!KU || !VU || !bU || !CU || VU.classList.contains("TouchInventoryOpen") || KU.querySelector("[data-pressing]")) return !1;
      const rU = vU(KU, nU),
        TU = sU.get(VU),
        fU = {
          shift: 0,
          rise: null
        };
      let WU = 0;
      if (rU) {
        var qU;
        const pU = CU.getBoundingClientRect(),
          aU = rU.right - rU.left,
          XU = rU.bottom - rU.top;
        fU.shift = (0, EU.Y)({
          start: pU.left,
          end: pU.right,
          width: aU,
          zoneRight: (0, EU.v)(UU)
        });
        const sU = bU.getBoundingClientRect().top,
          hU = (0, EU.t)(VU, sU),
          vU = (0, EU.H)(VU).filter((UU => !UU.classList.contains("BottomScreenMessage"))),
          AU = pU.left + fU.shift;
        if (fU.rise = (0, EU.y)(HU, VU, {
            left: AU,
            right: AU + aU,
            height: XU,
            rowTop: sU,
            besideBottom: hU,
            obstacles: vU
          }, `${Math.round(pU.left)}+${fU.shift}:${Math.round(aU)}x${Math.round(XU)}`, (null !== (qU = null === TU || void 0 === TU ? void 0 : TU.shift) && void 0 !== qU ? qU : 0) === fU.shift), (0, dU.k)(nU, "shop") || (0, dU.k)(nU, "bag")) {
          const pU = DU * (0, cU._)(UU),
            aU = null !== fU.rise ? sU - fU.rise : sU - EU.g - (KU.classList.contains("NoAuraBar") ? 0 : pU);
          WU = Math.round(sU - EU.g - pU - aU)
        }
      }
      return sU.set(VU, fU), (null !== (AU = hU.get(VU)) && void 0 !== AU ? AU : 0) !== WU && (0 === WU ? VU.style.removeProperty("--touch-keys-above-moved-drop") : VU.style.setProperty("--touch-keys-above-moved-drop", `${WU}px`), hU.set(VU, WU)), (0, EU.U)(VU, TU, fU, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8491: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => xU,
      d: () => FU
    });
    var EU = aU(8500),
      cU = aU(8509),
      XU = aU(1473),
      dU = aU(8526),
      HU = aU(8528);
    const sU = 6;

    function hU(UU, pU) {
      var aU;
      return !(!UU.contains("TouchHotbar") || !UU.contains("TouchHotbarBagOnly")) && (dU.q.some((pU => UU.contains(pU))) || UU.contains("HudMove-shop") && !0 === (null === pU || void 0 === pU || null === (aU = pU.matchMedia) || void 0 === aU ? void 0 : aU.call(pU, XU.d).matches))
    }

    function DU(UU) {
      const pU = UU.querySelector(".BagKey"),
        aU = pU.offsetHeight;
      if (0 === aU) return null;
      const EU = UU.getBoundingClientRect(),
        cU = Math.max(0, pU.getBoundingClientRect().height - aU);
      return {
        right: EU.right,
        bottom: EU.bottom - aU - sU,
        lift: cU
      }
    }
    var vU = aU(8535);
    const AU = 8,
      nU = 10,
      MU = 6.5;

    function KU(UU) {
      let {
        slotsLeft: pU,
        slotsRight: aU,
        slotsTop: EU,
        reach: cU,
        minRoom: XU,
        boxes: dU
      } = UU, HU = aU + AU;
      for (const hU of dU) hU.left < aU && hU.right > pU && hU.top < EU && hU.bottom > EU - cU && (HU = Math.min(HU, hU.left));
      const sU = Math.floor(HU - AU - pU);
      return sU >= XU ? sU : null
    }

    function VU(UU) {
      var pU, aU, EU, XU;
      const HU = UU.querySelector(".BottomMiddleElements"),
        sU = null === HU || void 0 === HU || null === (pU = HU.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === pU ? void 0 : pU.getBoundingClientRect();
      if (!HU || !sU || 0 === sU.width || HU.classList.contains("TouchInventoryOpen")) return;
      const hU = null === (aU = HU.querySelector(":scope > .AuraBarWrapper")) || void 0 === aU ? void 0 : aU.getBoundingClientRect(),
        DU = parseFloat(null !== (EU = null === (XU = UU.defaultView) || void 0 === XU ? void 0 : XU.getComputedStyle(UU.documentElement).fontSize) && void 0 !== EU ? EU : "") || 16,
        vU = [...(0, dU.H)(HU), ...Array.from(HU.querySelectorAll(dU.j)), ...Array.from(HU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((UU => UU.classList.contains("TouchInventoryKey") ? (0, cU.d)(UU) : UU.getBoundingClientRect())).filter((UU => null !== UU && UU.right > UU.left && UU.bottom > UU.top)),
        AU = hU && hU.height > 0 ? null : KU({
          slotsLeft: sU.left,
          slotsRight: sU.right,
          slotsTop: sU.top,
          reach: MU * DU,
          minRoom: nU * DU,
          boxes: vU
        }),
        VU = null === AU ? "" : `${AU}px`;
      HU.style.getPropertyValue("--selected-name-room") !== VU && (0, dU.X)(HU, "NameOverSlots", "--selected-name-room", AU)
    }
    var bU = aU(8540);

    function CU(UU) {
      var pU, aU, EU, cU;
      let XU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU => (0, dU.N)({
        ...UU,
        ...pU
      });
      if (UU.shopMoved) return {
        overSlots: !0,
        shift: (0, dU.Y)({
          start: UU.slotsLeft,
          end: UU.slotsRight,
          width: UU.width,
          zoneRight: UU.zoneRight
        }),
        rise: null
      };
      const HU = null !== (pU = UU.endLift) && void 0 !== pU ? pU : 0,
        sU = Math.min(null !== (aU = UU.roomWidth) && void 0 !== aU ? aU : UU.width, UU.width),
        hU = Math.min(null !== (EU = UU.roomHeight) && void 0 !== EU ? EU : UU.height, UU.height),
        DU = HU > 0 || sU !== UU.width || hU !== UU.height,
        vU = {
          left: UU.endRight - sU,
          right: UU.endRight,
          height: hU,
          besideBottom: UU.endBottom,
          judge: DU
        },
        AU = TU(UU, vU, XU(vU), XU);
      if (!DU) return {
        overSlots: !1,
        shift: 0,
        rise: rU(UU, fU(UU, vU, AU, XU))
      };
      const nU = UU.endBottom - HU,
        MU = null === AU ? nU : Math.min(nU, UU.rowTop - AU),
        KU = {
          left: UU.endRight - UU.width,
          right: UU.endRight,
          height: UU.height,
          besideBottom: MU
        },
        VU = MU === nU ? XU(KU) : null !== (cU = XU(KU)) && void 0 !== cU ? cU : Math.ceil(UU.rowTop - MU);
      return {
        overSlots: !1,
        shift: 0,
        rise: rU(UU, fU(UU, KU, VU, XU))
      }
    }

    function rU(UU, pU) {
      return null === pU ? null : Math.min(pU, Math.max(0, Math.floor(UU.rowTop - UU.height)))
    }

    function TU(UU, pU, aU, EU) {
      const cU = dU.d;
      return WU(UU, pU, aU, EU, UU.touchKeys, cU, (UU => ({
        left: pU.left - cU,
        top: UU - pU.height - cU,
        right: pU.right + cU,
        bottom: UU + cU
      })))
    }

    function fU(UU, pU, aU, EU) {
      var cU;
      const XU = pU.right - Math.max(UU.width, qU);
      return WU(UU, pU, aU, EU, null !== (cU = UU.keyFaces) && void 0 !== cU ? cU : [], dU.g, (aU => ({
        left: XU,
        top: aU - Math.max(UU.height, qU),
        right: pU.right,
        bottom: aU
      })))
    }

    function WU(UU, pU, aU, EU, cU, XU, HU) {
      return (0, dU.Q)(aU, cU, (aU => HU(null === aU ? pU.besideBottom : UU.rowTop - aU)), (aU => {
        var cU;
        const dU = aU - XU;
        return null !== (cU = EU({
          ...pU,
          besideBottom: dU,
          judge: !0
        })) && void 0 !== cU ? cU : Math.ceil(UU.rowTop - dU)
      }))
    }
    const qU = 36,
      lU = new WeakMap,
      RU = new WeakMap;

    function FU(UU) {
      let {
        inGame: pU = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      PU(UU) && PU(UU), (0, vU.b)(UU), (0, bU.o)(UU), pU && (0, HU.j)(UU), (0, dU.D)(UU), VU(UU)
    }

    function PU(UU) {
      var pU, aU;
      const cU = UU.documentElement.classList,
        sU = (0, HU.k)(UU.documentElement, "shop"),
        vU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        AU = null === vU || void 0 === vU ? void 0 : vU.parentElement,
        nU = null === vU || void 0 === vU ? void 0 : vU.closest(".BottomMiddleElements"),
        MU = null === nU || void 0 === nU ? void 0 : nU.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!vU || !AU || !nU || !MU || nU.classList.contains("TouchInventoryOpen")) return !1;
      const KU = lU.get(nU);
      if (hU(cU, UU.defaultView)) return IU(nU, KU, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, dU.B)(cU) || sU && (null === (pU = UU.defaultView) || void 0 === pU || null === (aU = pU.matchMedia) || void 0 === aU || !aU.call(pU, XU.c).matches)) return !1;
      const VU = vU.getBoundingClientRect(),
        bU = DU(AU);
      if (0 === VU.width || null === bU) return !1;
      const rU = MU.getBoundingClientRect(),
        TU = AU.getBoundingClientRect().top,
        fU = (0, dU.H)(nU),
        WU = CU({
          slotsLeft: rU.left,
          slotsRight: rU.right,
          width: VU.width,
          height: VU.height,
          roomWidth: vU.offsetWidth || VU.width,
          roomHeight: vU.offsetHeight || VU.height,
          zoneRight: (0, dU.v)(UU),
          rowTop: TU,
          obstacles: [],
          endRight: bU.right,
          endBottom: bU.bottom,
          endLift: bU.lift,
          touchKeys: (0, EU.w)(UU.querySelectorAll(xU)),
          keyFaces: ZU(UU),
          shopMoved: sU
        }, (UU => {
          var pU, aU;
          return (0, dU.y)(RU, nU, {
            ...UU,
            rowTop: TU,
            obstacles: fU
          }, `end ${Math.round(bU.bottom-UU.besideBottom)}:${Math.round(UU.right-UU.left)}x${Math.round(UU.height)}`, !(null !== (pU = UU.judge) && void 0 !== pU && pU) && !(null !== (aU = null === KU || void 0 === KU ? void 0 : KU.overSlots) && void 0 !== aU && aU))
        }));
      return IU(nU, KU, WU)
    }

    function IU(UU, pU, aU) {
      var EU;
      lU.set(UU, aU), (null === pU || void 0 === pU ? void 0 : pU.overSlots) !== aU.overSlots && UU.classList.toggle("ShopOverSlots", aU.overSlots);
      return (0, dU.U)(UU, pU, aU, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (EU = null === pU || void 0 === pU ? void 0 : pU.overSlots) && void 0 !== EU && EU) !== aU.overSlots
    }

    function ZU(UU) {
      return Array.from(UU.querySelectorAll(xU)).flatMap((UU => {
        const pU = UU.firstElementChild ? (0, cU.c)(UU) : null;
        return pU && pU.right > pU.left && pU.bottom > pU.top ? [pU] : []
      }))
    }
    const xU = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8540: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => fU,
      e: () => WU,
      i: () => CU,
      k: () => rU,
      o: () => lU,
      q: () => qU
    });
    var EU = aU(8500),
      cU = aU(8526),
      XU = aU(8528),
      dU = aU(1473),
      HU = aU(7696),
      sU = aU(8467);
    const hU = 36;

    function DU(UU) {
      let {
        resting: pU,
        shown: aU,
        placed: EU
      } = UU;
      return pU ? aU ? "drawn" : "none" : aU ? EU ? "hold" : "drawn" : "placeholder"
    }

    function vU(UU) {
      return {
        box: UU,
        gap: sU.c.minGap
      }
    }

    function AU(UU, pU, aU, cU, XU) {
      var dU, HU, sU;
      const hU = pU.map((UU => {
          let {
            box: pU,
            gap: aU
          } = UU;
          return (0, EU.B)(pU, aU)
        })),
        DU = pU => ({
          left: UU.left + pU.x,
          top: UU.top + pU.y,
          right: UU.right + pU.x,
          bottom: UU.bottom + pU.y
        }),
        vU = (UU, pU) => !UU.some((UU => (0, EU.m)(DU(pU), UU, 0)));
      if (vU(hU, {
          x: 0,
          y: 0
        })) return {
        x: 0,
        y: 0
      };
      const AU = hU.flatMap((pU => [{
          x: 0,
          y: pU.top - UU.bottom
        }, {
          x: 0,
          y: pU.bottom - UU.top
        }, {
          x: pU.left - UU.right,
          y: 0
        }, {
          x: pU.right - UU.left,
          y: 0
        }])).sort(((UU, pU) => Math.abs(UU.x) + Math.abs(UU.y) - (Math.abs(pU.x) + Math.abs(pU.y)))),
        nU = UU => {
          const pU = DU(UU);
          return pU.left >= aU.left && pU.top >= aU.top && pU.right <= aU.right && pU.bottom <= aU.bottom
        },
        MU = null !== (dU = null !== (HU = null !== (sU = AU.find((UU => vU(hU, UU) && nU(UU) && vU(cU, UU) && vU(XU, UU)))) && void 0 !== sU ? sU : AU.find((UU => vU(hU, UU) && nU(UU) && vU(cU, UU)))) && void 0 !== HU ? HU : AU.find(nU)) && void 0 !== dU ? dU : AU[0];
      return {
        x: Math.round(MU.x),
        y: Math.round(MU.y)
      }
    }

    function nU(UU, pU, aU, XU) {
      if (!pU || !(0, EU.m)(UU, (0, EU.B)(pU, cU.d), 0)) return {
        x: 0,
        y: 0
      };
      const dU = (0, cU.Q)(Math.floor(pU.top - cU.d - UU.bottom), XU, (pU => ({
        left: UU.left,
        top: UU.top + pU,
        right: UU.right,
        bottom: UU.bottom + pU
      })), (pU => Math.floor(pU - cU.d - UU.bottom)));
      return UU.top + dU >= aU.top ? {
        x: 0,
        y: dU
      } : {
        x: 0,
        y: 0
      }
    }
    const MU = new WeakMap,
      KU = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function VU(UU, pU) {
      var aU;
      const EU = `${pU.x},${pU.y}`;
      if ((null !== (aU = MU.get(UU)) && void 0 !== aU ? aU : "0,0") !== EU) {
        MU.set(UU, EU);
        for (const [aU, cU] of [
            [KU[0], 0 === pU.x ? "" : `${pU.x}px`],
            [KU[1], 0 === pU.y ? "" : `${pU.y}px`],
            [KU[2], "0,0" === EU ? "" : "1"]
          ]) "" === cU ? UU.style.removeProperty(aU) : UU.style.setProperty(aU, cU)
      }
    }
    const bU = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      CU = ".LeftCentre",
      rU = `${CU} .CustomIcon`,
      TU = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      fU = ".InGameHeaderAndChat",
      WU = `${fU} > .Chat`;

    function qU(UU) {
      const {
        classList: pU,
        style: aU
      } = UU, EU = pU.contains("Resting") || pU.contains("AutorunHome");
      return [pU.contains("Resting"), EU, aU.display, aU.width, EU ? aU.transform : "" !== aU.transform].join("|")
    }

    function lU(UU) {
      var pU;
      const aU = UU.documentElement.classList,
        HU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        sU = null === HU || void 0 === HU ? void 0 : HU.closest(".BottomMiddleElements"),
        DU = null !== sU && void 0 !== sU ? sU : UU.querySelector(".BottomMiddleElements"),
        MU = UU.defaultView,
        KU = (0, XU.k)(UU.documentElement, "shop"),
        CU = (0, cU.B)(aU) && !KU;
      if (!HU || !sU || !MU || !aU.contains("TouchHotbar") || KU || !CU && (!aU.contains("TouchHotbarKeysAbove") || !0 !== (null === (pU = MU.matchMedia) || void 0 === pU ? void 0 : pU.call(MU, dU.d).matches)) || "hidden" === getComputedStyle(HU).visibility) return void(DU && VU(DU, {
        x: 0,
        y: 0
      }));
      if (HU.closest(".InventoryOpen") || UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const fU = RU(UU, MU);
      if ("hold" === fU) return;
      VU(sU, {
        x: 0,
        y: 0
      });
      const WU = (0, XU.d)(HU);
      if (0 === WU.width) return;
      const qU = {
          left: Math.min(WU.left, WU.right - hU),
          top: Math.min(WU.top, WU.bottom - hU),
          right: WU.right,
          bottom: WU.bottom
        },
        lU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        FU = lU && "hidden" !== getComputedStyle(lU).visibility ? (0, XU.d)(lU) : null,
        PU = FU && FU.width > 0 && FU.height > 0 ? [{
          left: FU.left,
          top: Math.min(FU.top, FU.bottom - hU),
          right: Math.max(FU.right, FU.left + hU),
          bottom: FU.bottom
        }] : [],
        IU = CU ? (0, cU.H)(sU) : [],
        ZU = (0, EU.w)([...UU.querySelectorAll(bU), ...IU]),
        xU = {
          left: 0,
          top: 0,
          right: MU.innerWidth,
          bottom: MU.innerHeight
        };
      if (CU) return void VU(sU, nU(qU, fU, xU, PU.concat(ZU)));
      var zU;
      VU(sU, AU(qU, (fU ? [(zU = fU, {
        box: zU,
        gap: cU.d
      })] : []).concat((0, EU.w)(UU.querySelectorAll(rU)).map(vU)), xU, PU, ZU.concat((0, EU.w)(UU.querySelectorAll(TU)))))
    }

    function RU(UU, pU) {
      const aU = UU.querySelector(".JoystickZone .Joystick"),
        cU = null === aU || void 0 === aU ? void 0 : aU.closest(".JoystickZone");
      if (!aU || !cU) return null;
      const XU = aU.classList.contains("Resting"),
        dU = XU && UU.documentElement.classList.contains(HU.e),
        sU = DU({
          resting: XU || aU.classList.contains("AutorunHome"),
          shown: !dU && "none" !== pU.getComputedStyle(aU).display,
          placed: "" !== aU.style.transform
        });
      if ("hold" === sU || "none" === sU) return "hold" === sU ? "hold" : null;
      const hU = cU.getBoundingClientRect();
      if (0 === hU.width || 0 === hU.height) return null;
      const vU = "drawn" === sU && (XU || aU.classList.contains("AutorunHome")) ? FU(aU, hU) : null;
      if (vU) return vU;
      if ("drawn" === sU) {
        var AU;
        const UU = (null !== (AU = aU.querySelector(".JoystickBase")) && void 0 !== AU ? AU : aU).getBoundingClientRect();
        return UU.width > 0 ? (0, EU.i)(UU) : null
      }
      const nU = parseFloat(aU.style.width);
      if (!(nU > 0)) return null;
      const MU = hU.left + .15 * pU.innerWidth,
        KU = hU.top + .5 * pU.innerHeight;
      return {
        left: MU,
        top: KU,
        right: MU + nU,
        bottom: KU + nU
      }
    }

    function FU(UU, pU) {
      const aU = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(UU.style.transform),
        EU = parseFloat(UU.style.width);
      if (!aU || !(EU > 0)) return null;
      const cU = pU.left + Number(aU[1]),
        XU = pU.top + Number(aU[2]);
      return {
        left: cU,
        top: XU,
        right: cU + EU,
        bottom: XU + EU
      }
    }
  },
  8543: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      e: () => nU,
      g: () => MU,
      h: () => TU
    });
    var EU = aU(76),
      cU = aU(28),
      XU = aU(7729),
      dU = aU(1199),
      HU = aU(1473),
      sU = aU(2010),
      hU = aU(5098),
      DU = aU(5182),
      vU = aU(5271);
    const AU = "--touch-hotbar-ends-spare";

    function nU(UU, pU) {
      return parseFloat(getComputedStyle(UU.documentElement).getPropertyValue(pU))
    }

    function MU(UU) {
      var pU, aU;
      if (nU(UU, AU) >= 0) return "ends";
      const EU = UU.defaultView;
      return (!0 === (null === EU || void 0 === EU || null === (pU = EU.matchMedia) || void 0 === pU ? void 0 : pU.call(EU, HU.c).matches) || !0 === (null === EU || void 0 === EU || null === (aU = EU.matchMedia) || void 0 === aU ? void 0 : aU.call(EU, HU.d).matches)) && !UU.documentElement.classList.contains(vU.j) && nU(UU, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, KU, , VU] = vU.P, bU = new WeakMap;

    function CU() {
      const {
        left: UU,
        right: pU
      } = cU.e.get("notchSize"), {
        style: aU,
        classList: EU
      } = document.documentElement;
      return [...(0, dU.d)(((UU, pU) => [UU, (0, HU.h)(UU, pU), (0, HU.o)(UU, pU)])), cU.e.get("isTouchScreen"), Math.min(UU, pU), Math.max(UU, pU), aU.getPropertyValue("--ui-size"), aU.getPropertyValue(VU), aU.getPropertyValue(KU), EU.contains(vU.j)].join("|")
    }

    function rU(UU) {
      var pU;
      const aU = XU.b.isHeld(),
        EU = (0, DU.q)(),
        cU = null !== (pU = bU.get(EU)) && void 0 !== pU ? pU : new Map,
        dU = CU(),
        HU = cU.get(dU);
      if (void 0 !== HU && ("ends" !== HU.place || HU.join === UU)) return HU.place;
      const sU = MU(document);
      return void 0 !== HU ? (HU.join = UU, aU || "bagOnly" !== sU || (HU.place = sU), HU.place) : (aU || Number.isNaN(nU(document, AU)) || bU.set(EU, cU.set(dU, {
        place: sU,
        join: UU
      })), sU)
    }

    function TU() {
      const UU = (0, dU.m)(((UU, pU) => `${UU}:${(0,HU.h)(UU,pU)?"portrait":"landscape"}`)),
        {
          left: pU,
          right: aU
        } = (0, cU.o)(["notchSize"]).notchSize,
        DU = (0, hU.k)(),
        [AU, nU] = (0, EU.useState)((() => rU(DU))),
        MU = (0, EU.useCallback)((() => {
          XU.b.heldHudSize() || nU(rU(DU))
        }), [DU]);
      return (0, EU.useLayoutEffect)(MU, [MU, UU, pU, aU]), (0, sU.c)(vU.c, MU), (0, EU.useEffect)((() => XU.b.onRelease(MU)), [MU]), AU
    }
  },
  8509: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      d: () => nU,
      f: () => bU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(8500),
      dU = aU(5271),
      HU = aU(8513),
      sU = aU(8516),
      hU = aU(7209),
      DU = aU(4855);

    function vU(UU, pU) {
      const aU = [...pU],
        EU = [],
        cU = [];
      for (const {
          face: HU,
          slot: hU
        }
        of UU) null !== HU && (aU.some((UU => (0, XU.m)(HU, UU, sU.c))) ? cU.push(hU) : (EU.push(hU), aU.push(HU)));
      const dU = [...EU, ...cU];
      return UU.map((UU => {
        let {
          slot: pU,
          face: aU
        } = UU;
        return null === aU ? pU : dU.shift()
      }))
    }

    function AU(UU) {
      const pU = UU.getBoundingClientRect();
      return pU.width > 0 && pU.height > 0 ? (0, XU.i)(pU) : null
    }

    function nU(UU) {
      if (UU.classList.contains("TouchInventoryKey") && UU.classList.contains("Hidden")) return null;
      const pU = UU.ownerDocument.documentElement.classList,
        aU = UU.classList.contains("ShopKey") ? "HudHide-shop" : UU.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== aU && (pU.contains(aU) || pU.contains("HudHide-inventory")) ? null : AU(UU)
    }

    function MU(UU) {
      const pU = AU(UU),
        aU = UU.firstElementChild;
      if (null === pU) return null;
      const {
        x: EU,
        y: cU
      } = (0, XU.e)(pU), dU = aU.offsetWidth / 2, HU = aU.offsetHeight / 2;
      return {
        left: EU - dU,
        top: cU - HU,
        right: EU + dU,
        bottom: cU + HU
      }
    }
    const KU = `.TouchInventoryKey, .TouchSprintKey, ${dU.b}`;

    function VU(UU, pU) {
      const aU = pU.map((pU => {
        const aU = UU.ownerDocument.createElement("div");
        return aU.className = `TouchSlotProbe TouchSlot${pU}`, {
          slot: pU,
          probe: aU
        }
      }));
      UU.append(...aU.map((UU => {
        let {
          probe: pU
        } = UU;
        return pU
      })));
      try {
        const EU = aU.map((UU => {
          let {
            slot: pU,
            probe: aU
          } = UU;
          return {
            slot: pU,
            face: AU(aU)
          }
        }));
        if (EU.every((UU => {
            let {
              face: pU
            } = UU;
            return null === pU
          }))) return null;
        const cU = [...UU.querySelectorAll(":scope > .TouchKeyHit")].filter((UU => UU.classList.contains("BoostKey") || !pU.some((pU => UU.classList.contains(`TouchSlot${pU}`))))).map(MU),
          XU = [...UU.ownerDocument.querySelectorAll(KU)].map(nU);
        return vU(EU, [...cU, ...XU].filter((UU => null !== UU)))
      } finally {
        for (const {
            probe: UU
          }
          of aU) UU.remove()
      }
    }

    function bU(UU, pU) {
      const [aU, XU] = (0, EU.useState)((() => (0, HU.i)(UU)));
      return (0, EU.useLayoutEffect)((() => {
        var aU;
        const EU = pU.current;
        if (!EU) return;
        const sU = (0, HU.i)(UU),
          vU = () => {
            const UU = VU(EU, sU);
            XU((pU => {
              const aU = null !== UU && void 0 !== UU ? UU : pU.length === sU.length ? pU : sU;
              return aU.join() === pU.join() ? pU : aU
            }))
          };
        vU();
        const AU = (0, DU.k)(vU),
          nU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(vU);
        null === nU || void 0 === nU || nU.observe(null !== (aU = EU.closest(".BottomRightElements")) && void 0 !== aU ? aU : EU);
        const MU = [(0, cU.o)(dU.c, vU), (0, cU.o)(hU.d, vU), (0, cU.o)(dU.u, vU)];
        return () => {
          AU(), null === nU || void 0 === nU || nU.disconnect();
          for (const UU of MU) UU()
        }
      }), [UU, pU]), aU.length === (0, HU.i)(UU).length ? aU : (0, HU.i)(UU)
    }
  },
  8500: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => HU,
      D: () => DU,
      G: () => MU,
      K: () => vU,
      O: () => VU,
      Q: () => XU,
      e: () => cU,
      h: () => hU,
      i: () => EU,
      k: () => bU,
      m: () => KU,
      q: () => AU,
      u: () => dU,
      w: () => sU,
      z: () => nU
    });
    const EU = UU => ({
      left: UU.left,
      top: UU.top,
      right: UU.right,
      bottom: UU.bottom
    });

    function cU(UU) {
      return {
        x: (UU.left + UU.right) / 2,
        y: (UU.top + UU.bottom) / 2
      }
    }

    function XU(UU) {
      return 0 === UU.length ? null : UU.reduce(((UU, pU) => ({
        left: Math.min(UU.left, pU.left),
        top: Math.min(UU.top, pU.top),
        right: Math.max(UU.right, pU.right),
        bottom: Math.max(UU.bottom, pU.bottom)
      })))
    }

    function dU(UU, pU) {
      const aU = Math.max(0, (pU - (UU.right - UU.left)) / 2),
        EU = Math.max(0, (pU - (UU.bottom - UU.top)) / 2);
      return {
        left: UU.left - aU,
        top: UU.top - EU,
        right: UU.right + aU,
        bottom: UU.bottom + EU
      }
    }

    function HU(UU, pU) {
      return {
        left: UU.left - pU,
        top: UU.top - pU,
        right: UU.right + pU,
        bottom: UU.bottom + pU
      }
    }

    function sU(UU) {
      return Array.from(UU).flatMap((UU => {
        const pU = UU.getBoundingClientRect();
        return pU.width > 0 && pU.height > 0 ? [EU(pU)] : []
      }))
    }

    function hU(UU, pU) {
      return pU.x >= UU.left && pU.x <= UU.right && pU.y >= UU.top && pU.y <= UU.bottom
    }

    function DU(UU, pU, aU) {
      let EU = null,
        XU = 1 / 0;
      for (const {
          id: cU,
          box: dU
        }
        of pU) {
        const pU = (dU.right - dU.left) * (dU.bottom - dU.top);
        hU(dU, UU) && pU < XU && (XU = pU, EU = cU)
      }
      if (null !== EU) return EU;
      let HU = 1 / 0;
      for (const {
          id: sU,
          box: DU
        }
        of pU) {
        if (!hU(dU(DU, aU), UU)) continue;
        const pU = cU(DU),
          XU = Math.hypot(UU.x - pU.x, UU.y - pU.y);
        XU < HU && (HU = XU, EU = sU)
      }
      return EU
    }

    function vU(UU, pU, aU) {
      return {
        left: aU.left,
        top: aU.top,
        right: UU - aU.right,
        bottom: pU - aU.bottom
      }
    }

    function AU(UU, pU, aU, EU) {
      const cU = (UU, pU, aU) => Math.max(Math.min(pU, 0), Math.min(Math.max(aU, 0), UU));
      return {
        x: cU(pU, EU.left - UU.left, EU.right - UU.right),
        y: cU(aU, EU.top - UU.top, EU.bottom - UU.bottom)
      }
    }

    function nU(UU, pU, aU, EU, cU) {
      const XU = UU.dx * EU + pU,
        dU = UU.dy * cU + aU,
        HU = UU => Math.max(-1, Math.min(1, UU));
      return {
        dx: HU(XU / EU),
        dy: HU(dU / cU)
      }
    }

    function MU(UU, pU, aU, EU) {
      return pU <= 0 || aU <= 0 ? 1 : Math.max(.05, Math.min(1, UU / pU, EU / aU))
    }

    function KU(UU, pU, aU) {
      return Math.min(UU.right, pU.right) - Math.max(UU.left, pU.left) > aU && Math.min(UU.bottom, pU.bottom) - Math.max(UU.top, pU.top) > aU
    }

    function VU(UU, pU) {
      const aU = (UU, pU, aU, EU) => pU - UU > EU - aU ? aU - UU > pU - EU ? EU - pU : aU - UU : UU < aU ? aU - UU : pU > EU ? EU - pU : 0;
      return {
        x: aU(UU.left, UU.right, pU.left, pU.right),
        y: aU(UU.top, UU.bottom, pU.top, pU.bottom)
      }
    }

    function bU(UU, pU, aU) {
      return KU(UU, {
        left: 0,
        top: 0,
        right: pU,
        bottom: aU
      }, 0)
    }
  },
  8518: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      b: () => vU,
      e: () => FU,
      g: () => RU,
      i: () => AU,
      l: () => CU,
      n: () => MU,
      q: () => lU,
      t: () => ZU,
      u: () => IU,
      w: () => nU,
      y: () => bU,
      z: () => VU
    });
    var EU = aU(8500),
      cU = aU(5182);
    const XU = {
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
        ...Object.fromEntries(cU.H.map((UU => [UU, "menu"])))
      },
      dU = {
        ...XU,
        ...Object.fromEntries(cU.W.map((UU => [UU, "menuRow"])))
      },
      HU = ["menuRow", "menuChat", "social"],
      sU = cU.A.filter((UU => !HU.includes(UU))),
      hU = sU.filter((UU => !(0, cU.R)(UU, !0) && "chat" !== UU && "quickChat" !== UU)).flatMap((UU => "menu" === UU ? ["menuRow", ...cU.W] : [UU])),
      DU = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = pU ? dU : XU;
        return (pU ? hU : sU).filter((pU => aU[pU] === UU))
      },
      vU = new Set(DU("cluster")),
      AU = new Set(DU("inventory")),
      nU = UU => "inventory" === UU || AU.has(UU),
      MU = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = (pU ? dU : XU)[UU];
        return void 0 === aU ? [] : [aU, ...MU(aU, pU)]
      },
      KU = function(UU) {
        return [UU, ...MU(UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      VU = (UU, pU, aU) => "bag" === UU && pU ? aU("inventory") ? ["inventory"] : aU("shop") ? [UU, "shop"] : [UU] : [UU],
      bU = (UU, pU, aU, cU) => {
        const XU = UU => {
          const XU = pU[UU],
            {
              x: dU,
              y: HU
            } = XU && cU(UU) ? (0, EU.O)(XU, aU) : {
              x: 0,
              y: 0
            };
          return XU && {
            left: XU.left + dU,
            top: XU.top + HU,
            right: XU.right + dU,
            bottom: XU.bottom + HU
          }
        };
        return UU.flatMap((UU => {
          const dU = pU[UU];
          if ("inventory" !== UU || !dU || dU.right - dU.left <= aU.right - aU.left && dU.bottom - dU.top <= aU.bottom - aU.top) return [UU];
          const [HU, sU] = [XU("shop"), XU("bag")];
          return HU && sU && !(0, EU.m)(HU, sU, 0) ? ["shop", "bag"].filter(cU) : [UU]
        }))
      },
      CU = new Map([
        ["cluster", vU],
        ["inventory", AU]
      ]),
      rU = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: UU,
          label: `hudLayout:${UU}`,
          ...cU.z[UU],
          parent: (pU ? dU : XU)[UU]
        }
      },
      TU = ["cluster"],
      fU = UU => {
        const pU = UU ? dU : XU,
          aU = pU => [pU, ...DU(pU, UU).flatMap(aU)],
          EU = [...TU, ...(UU ? hU : sU).filter((UU => !TU.includes(UU) && !pU[UU]))];
        return EU.flatMap(aU).map((pU => rU(pU, UU)))
      },
      WU = fU(!1),
      qU = fU(!0),
      lU = UU => UU ? qU : WU,
      RU = Object.fromEntries(cU.A.map((UU => [UU, rU(UU)]))),
      FU = "data-hud-el";

    function PU(UU, pU) {
      return "attack" !== UU || pU ? RU[UU].label : "hudLayout:attackContext"
    }

    function IU(UU, pU, aU, EU) {
      const cU = aU(PU(UU, pU)),
        XU = EU[UU];
      return XU ? aU("hudLayout:slotWithKey", {
        slot: cU,
        key: XU
      }) : cU
    }

    function ZU(UU, pU, aU, EU) {
      return UU.map((UU => IU(UU, pU, aU, EU))).join(", ")
    }
  },
  8513: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      e: () => cU,
      g: () => EU,
      i: () => XU,
      k: () => vU,
      m: () => sU,
      q: () => DU,
      t: () => hU,
      v: () => HU
    });
    const EU = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      cU = {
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

    function XU(UU) {
      return UU ? ["X"] : ["P", "X"]
    }
    const dU = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function HU(UU) {
      const pU = UU.querySelector(".InGameUi .TouchComponentsButtons");
      if (!pU) return dU;
      const aU = {},
        cU = {};
      for (const dU of EU) {
        const UU = pU.querySelector(`.TouchSlot${dU} > .TouchKey`);
        if (UU) {
          var XU, HU;
          aU[dU] = UU.cloneNode(!0);
          const pU = (null !== (XU = null === (HU = UU.querySelector(".TouchKeyLabel")) || void 0 === HU ? void 0 : HU.textContent) && void 0 !== XU ? XU : "").split(/\s+/).filter((UU => !/[\d\xd7]/.test(UU))).join(" ");
          pU && (cU[dU] = pU)
        }
      }
      const sU = pU => {
          const aU = UU.querySelector(`.InGameUi ${pU}`);
          return null !== aU && !aU.classList.contains("Hidden")
        },
        hU = [...UU.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((UU => UU.cloneNode(!0)));
      return {
        faces: Object.keys(aU).length > 0 ? aU : null,
        names: cU,
        shop: sU(".TouchInventoryKey.ShopKey"),
        bag: sU(".TouchInventoryKey.BagKey"),
        sprint: sU(".TouchSprintHit"),
        items: hU.length > 0 ? hU : null
      }
    }

    function sU(UU, pU) {
      const {
        faces: aU
      } = UU;
      return null === aU || EU.some((UU => cU[UU] === pU && void 0 !== aU[UU]))
    }

    function hU(UU, pU) {
      const aU = {};
      for (const EU of [...XU(pU), "G"]) {
        const pU = UU.names[EU];
        pU && (aU[cU[EU]] = pU)
      }
      return aU
    }

    function DU(UU, pU) {
      const {
        faces: aU
      } = UU;
      if (null === aU) return [];
      const EU = new Set(Object.keys(aU).map((UU => cU[UU])));
      return XU(pU).filter((UU => !EU.has(cU[UU])))
    }

    function vU(UU, pU) {
      UU.replaceChildren(...[...pU.childNodes].map((UU => UU.cloneNode(!0))))
    }
  },
  8516: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => DU
    });
    var EU = aU(8500),
      cU = aU(8518),
      XU = aU(5182),
      dU = aU(5262);
    const HU = 2,
      sU = new Set(["effects"]),
      hU = (UU, pU, aU, EU) => {
        const HU = (0, cU.n)(pU, EU).includes(UU) ? UU : (0, cU.n)(UU, EU).includes(pU) ? pU : null;
        if (null === HU || "joystick" === HU || "chat" === HU) return !1;
        const sU = HU === UU ? pU : UU;
        if ((0, XU.V)(HU)) return (0, dU.w)(sU, aU.hudElements[sU], EU);
        if ("hotbar" !== HU || !(0, cU.w)(sU)) return !0;
        if ((0, XU.O)(aU.hudElements[sU]) || (0, XU.O)(aU.hudElements.inventory)) return !1;
        return !(aU.hudLocked.includes(sU) || aU.hudLocked.includes("inventory")) || (0, XU.M)(aU.hudElements.hotbar)
      };

    function DU(UU, pU, aU) {
      let dU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const DU = UU => (0, cU.B)(UU, dU).some((UU => (0, XU.v)(aU.hudElements, UU)));
      if (DU(UU) || sU.has(UU)) return [];
      const vU = UU => {
          var pU, EU;
          return "shop" === UU && 1 !== (null !== (pU = null === (EU = aU.hudElements.bag) || void 0 === EU ? void 0 : EU[2]) && void 0 !== pU ? pU : 1) || (0, cU.B)(UU, dU).some((UU => void 0 !== aU.hudElements[UU]))
        },
        AU = cU.l.get(UU),
        nU = pU.filter((pU => {
          let {
            id: aU
          } = pU;
          return AU ? AU.has(aU) && !DU(aU) : aU === UU
        })),
        MU = new Set;
      for (const cU of pU) cU.id === UU || null !== AU && void 0 !== AU && AU.has(cU.id) || MU.has(cU.id) || DU(cU.id) || sU.has(cU.id) || nU.some((UU => {
        let {
          id: pU,
          box: XU
        } = UU;
        return !hU(pU, cU.id, aU, dU) && (vU(pU) || vU(cU.id)) && (0, EU.m)(XU, cU.box, HU)
      })) && MU.add(cU.id);
      return [...MU]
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