export const id = 107;
export const ids = [107];
export const modules = {
  13087: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      g: () => IV,
      j: () => jV,
      l: () => XV
    });
    var kV = FV(6933),
      iV = FV(13043),
      lV = FV(4455);
    const fV = [{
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
      KV = ".HotBarContainer.Touch .TouchInventoryKeys";

    function yV(VV) {
      return fV.find((GV => VV.matches(GV.key)))
    }

    function IV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = yV(VV)) || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : null
    }

    function dV(VV) {
      const GV = VV.getBoundingClientRect(),
        FV = function(VV) {
          var GV;
          const FV = yV(VV),
            kV = null === (GV = VV.parentElement) || void 0 === GV ? void 0 : GV.style;
          return FV && kV ? {
            x: parseFloat(kV.getPropertyValue(FV.x)) || 0,
            y: parseFloat(kV.getPropertyValue(FV.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(VV);
      return {
        left: GV.left - FV.x,
        top: GV.top - FV.y,
        right: GV.right - FV.x,
        bottom: GV.bottom - FV.y,
        width: GV.width,
        height: GV.height,
        move: FV
      }
    }

    function XV(VV, GV) {
      return VV.classList.contains((0, lV.L)(GV))
    }

    function MV(VV, GV) {
      return ["hotbar", "inventory", GV].some((GV => VV.classList.contains((0, lV.L)(GV)) || "" !== VV.style.getPropertyValue((0, lV.O)(GV))))
    }

    function LV(VV) {
      return Math.abs(VV) < 1 ? 0 : Math.round(VV)
    }

    function jV(VV) {
      var GV, FV;
      let lV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(VV) {
        var GV;
        const FV = VV.defaultView;
        if (!FV || !VV.body) return null;
        let kV = RV.get(VV);
        null !== (GV = kV) && void 0 !== GV && GV.isConnected || (kV = VV.createElement("div"), kV.setAttribute("aria-hidden", "true"), kV.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", VV.body.appendChild(kV), RV.set(VV, kV));
        const iV = kV.getBoundingClientRect();
        if (iV.width <= 0 || iV.height <= 0) return null;
        return {
          top: iV.top,
          right: FV.innerWidth - iV.right,
          bottom: FV.innerHeight - iV.bottom,
          left: iV.left
        }
      }(VV);
      const yV = VV.querySelector(KV),
        IV = VV.defaultView;
      if (!yV || !IV || null === lV || yV.classList.contains("InventoryOpen") || yV.closest(".TouchInventoryOpen") || yV.querySelector("[data-pressing]")) return;
      const jV = kV.b.heldHudSize(),
        eV = (0, iV.J)(null !== (GV = null === jV || void 0 === jV ? void 0 : jV.width) && void 0 !== GV ? GV : IV.innerWidth, null !== (FV = null === jV || void 0 === jV ? void 0 : jV.height) && void 0 !== FV ? FV : IV.innerHeight, lV),
        gV = fV.map((GV => {
          var FV;
          const kV = yV.querySelector(GV.key),
            iV = kV ? dV(kV) : null;
          return {
            vars: GV,
            was: null !== (FV = null === iV || void 0 === iV ? void 0 : iV.move) && void 0 !== FV ? FV : {
              x: 0,
              y: 0
            },
            box: iV && iV.width > 0 && iV.height > 0 ? iV : null,
            placed: MV(VV.documentElement, GV.id),
            ownMove: XV(VV.documentElement, GV.id)
          }
        })),
        [YV, wV] = gV,
        oV = YV.box && wV.box && !YV.ownMove && !wV.ownMove && (YV.placed || wV.placed) && YV.box.left < wV.box.right && wV.box.left < YV.box.right ? (0, iV.N)([YV.box, wV.box]) : null;
      for (const {
          vars: kV,
          was: fV,
          box: KV,
          placed: dV
        }
        of gV) {
        let VV = {
          x: 0,
          y: 0
        };
        if (dV && !KV) continue;
        const GV = null !== oV && void 0 !== oV ? oV : dV ? KV : null;
        if (GV) {
          const FV = (0, iV.L)(GV, eV);
          VV = {
            x: LV(FV.x),
            y: LV(FV.y)
          }
        }
        VV.x === fV.x && VV.y === fV.y || (0 === VV.x && 0 === VV.y ? (yV.style.removeProperty(kV.x), yV.style.removeProperty(kV.y), kV.on && yV.style.removeProperty(kV.on)) : (yV.style.setProperty(kV.x, `${VV.x}px`), yV.style.setProperty(kV.y, `${VV.y}px`), kV.on && yV.style.setProperty(kV.on, "1")))
      }
    }
    const RV = new WeakMap
  },
  13071: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => IV,
      G: () => jV,
      H: () => qV,
      I: () => AV,
      L: () => dV,
      b: () => iV,
      d: () => lV,
      f: () => eV,
      h: () => KV,
      l: () => fV,
      n: () => oV,
      p: () => XV,
      q: () => tV,
      t: () => yV,
      u: () => wV,
      v: () => RV,
      z: () => LV
    });
    var kV = FV(13078);
    const iV = 6,
      lV = 4,
      fV = ["HudMove-inventory", "HudLocked-inventory"],
      KV = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function yV(VV) {
      return VV.contains("TouchHotbar") && !VV.contains("TouchHotbarKeysAbove") && !fV.some((GV => VV.contains(GV)))
    }

    function IV(VV) {
      let {
        left: GV,
        right: FV,
        height: kV,
        rowTop: fV,
        besideBottom: KV,
        obstacles: yV
      } = VV;
      const IV = yV.filter((VV => VV.left < FV + iV && VV.right > GV - iV));
      let dV = KV;
      for (let iV = 0; iV <= IV.length; iV++) {
        const VV = IV.filter((VV => VV.top < dV + lV && VV.bottom > dV - kV - lV));
        if (0 === VV.length) break;
        dV = Math.min(...VV.map((VV => VV.top))) - lV
      }
      return dV === KV ? null : Math.ceil(fV - dV)
    }

    function dV(VV) {
      let {
        start: GV,
        end: FV,
        width: kV,
        zoneRight: lV
      } = VV;
      const fV = Math.max(0, Math.floor(FV - GV - kV));
      return null === lV ? 0 : Math.min(fV, Math.max(0, Math.ceil(lV + iV - GV)))
    }

    function XV(VV) {
      var GV;
      const FV = VV.querySelector(".JoystickZone"),
        kV = null === FV || void 0 === FV ? void 0 : FV.getBoundingClientRect();
      if (!FV || !kV || 0 === kV.width) return null;
      const iV = null === (GV = FV.parentElement) || void 0 === GV ? void 0 : GV.getBoundingClientRect();
      return iV && iV.width > 0 ? Math.min(kV.right, iV.left + iV.width * MV) : kV.right
    }
    const MV = .35;

    function LV(VV) {
      return Array.from(VV.children).filter((VV => !VV.classList.contains("HotBarRow")))
    }

    function jV(VV, GV, FV, kV) {
      let iV = VV;
      for (let lV = 0; lV < GV.length; lV++) {
        const VV = FV(iV),
          lV = GV.filter((GV => GV.left < VV.right && GV.right > VV.left && GV.top < VV.bottom && GV.bottom > VV.top));
        if (0 === lV.length) break;
        iV = kV(Math.min(...lV.map((VV => VV.top))))
      }
      return iV
    }

    function RV(VV) {
      return function(VV) {
        const GV = [],
          FV = (VV, kV) => {
            const iV = VV.getBoundingClientRect();
            if (iV.width > 0 && iV.height > 0) GV.push(VV);
            else if (kV < 2)
              for (const GV of Array.from(VV.children)) FV(GV, kV + 1)
          };
        for (const kV of VV) FV(kV, 0);
        return GV
      }(LV(VV).flatMap((VV => VV.classList.contains("AuraBarWrapper") ? [] : VV.classList.contains("BottomScreenStatBarList") ? Array.from(VV.children) : [VV]))).filter((VV => !VV.matches(eV)))
    }
    const eV = "[data-over-keys]",
      gV = 8;

    function YV(VV, GV, FV) {
      const kV = (VV.top + VV.bottom) / 2;
      let iV = VV.bottom;
      for (let fV = 0; fV <= GV.length; fV++) {
        const FV = iV - (VV.bottom - VV.top),
          lV = GV.filter((GV => GV.left < VV.right && GV.right > VV.left && GV.top < iV + gV && GV.bottom > FV));
        if (0 === lV.length) break;
        const fV = lV.reduce(((VV, GV) => GV.top < VV.top ? GV : VV));
        if (fV.top < kV && fV.bottom < VV.bottom) return 0;
        iV = fV.top - gV
      }
      const lV = Math.ceil(VV.bottom - iV);
      return VV.top - lV < FV ? 0 : lV
    }

    function wV(VV) {
      const GV = VV.querySelector(".BottomMiddleElements"),
        FV = GV ? Array.from(GV.querySelectorAll(eV)) : [];
      if (0 === FV.length || VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const iV = Array.from(VV.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(kV.f).filter((VV => null !== VV));
      for (const kV of FV) {
        const VV = kV.getBoundingClientRect(),
          GV = parseFloat(kV.style.getPropertyValue("--over-keys-lift")) || 0,
          FV = VV.width > 0 ? YV({
            left: VV.left,
            top: VV.top + GV,
            right: VV.right,
            bottom: VV.bottom + GV
          }, iV, 0) : 0;
        FV !== GV && (0 === FV ? kV.style.removeProperty("--over-keys-lift") : kV.style.setProperty("--over-keys-lift", `${FV}px`))
      }
    }

    function oV(VV, GV) {
      var FV;
      const kV = null === (FV = VV.querySelector(":scope > .AuraBarWrapper")) || void 0 === FV ? void 0 : FV.getBoundingClientRect();
      return (kV && kV.height > 0 ? kV.top : GV) - lV
    }
    const OV = ".BottomScreenMessage, [data-passing-over-row]";

    function tV(VV, GV, FV, kV, iV) {
      const lV = VV => VV.map((VV => VV.getBoundingClientRect())),
        fV = IV({
          ...FV,
          obstacles: lV(FV.obstacles.filter((VV => !VV.matches(OV))))
        }),
        KV = GV.ownerDocument.defaultView,
        yV = `${null===KV||void 0===KV?void 0:KV.innerWidth}x${null===KV||void 0===KV?void 0:KV.innerHeight}:${kV}:${Math.round(FV.rowTop)}`,
        dV = VV.get(GV),
        XV = (null === dV || void 0 === dV ? void 0 : dV.at) === yV ? (MV = dV.rise, LV = fV, null === MV ? LV : null === LV ? MV : Math.max(MV, LV)) : fV;
      var MV, LV;
      const jV = IV({
        ...FV,
        besideBottom: null === XV ? FV.besideBottom : FV.rowTop - XV,
        obstacles: lV(FV.obstacles)
      });
      return iV && VV.set(GV, {
        at: yV,
        rise: XV
      }), null !== jV && void 0 !== jV ? jV : XV
    }

    function qV(VV, GV, FV, kV) {
      var iV;
      return (null === GV || void 0 === GV ? void 0 : GV.shift) !== FV.shift && VV.style.setProperty(kV.shift, `${FV.shift}px`), (null === GV || void 0 === GV ? void 0 : GV.rise) !== FV.rise && AV(VV, kV.riseClass, kV.rise, FV.rise), (null !== (iV = null === GV || void 0 === GV ? void 0 : GV.shift) && void 0 !== iV ? iV : 0) !== FV.shift
    }

    function AV(VV, GV, FV, kV) {
      VV.classList.toggle(GV, null !== kV), null === kV ? VV.style.removeProperty(FV) : VV.style.setProperty(FV, `${kV}px`)
    }
  },
  13062: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV
    });
    var kV = FV(13071),
      iV = FV(4455),
      lV = FV(1463),
      fV = FV(13087);
    const KV = new WeakMap,
      yV = new WeakMap,
      IV = new WeakMap,
      dV = 1.9;

    function XV(VV) {
      MV(VV) && MV(VV)
    }

    function MV(VV) {
      var GV, FV, XV;
      const MV = VV.documentElement,
        LV = MV.classList;
      if (!LV.contains("TouchHotbar") || !LV.contains("TouchHotbarKeysAbove") || kV.l.some((VV => LV.contains(VV))) || !1 !== (null === (GV = VV.defaultView) || void 0 === GV || null === (FV = GV.matchMedia) || void 0 === FV ? void 0 : FV.call(GV, lV.g).matches)) return !1;
      const jV = VV.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        RV = null === jV || void 0 === jV ? void 0 : jV.closest(".BottomMiddleElements"),
        eV = null === jV || void 0 === jV ? void 0 : jV.parentElement,
        gV = null === eV || void 0 === eV ? void 0 : eV.querySelector(".HotBarGameItemsContainer");
      if (!jV || !RV || !eV || !gV || RV.classList.contains("TouchInventoryOpen") || jV.querySelector("[data-pressing]")) return !1;
      const YV = function(VV, GV) {
          const FV = VV.getBoundingClientRect();
          if (0 === FV.width) return null;
          const kV = [FV, ...Array.from(VV.children).filter((VV => {
            const FV = (0, fV.g)(VV);
            return null !== FV && !(0, fV.l)(GV, FV)
          })).map((VV => (0, fV.c)(VV))).filter((VV => VV.width > 0))];
          return {
            left: Math.min(...kV.map((VV => VV.left))),
            top: Math.min(...kV.map((VV => VV.top))),
            right: Math.max(...kV.map((VV => VV.right))),
            bottom: Math.max(...kV.map((VV => VV.bottom)))
          }
        }(jV, MV),
        wV = yV.get(RV),
        oV = {
          shift: 0,
          rise: null
        };
      let OV = 0;
      if (YV) {
        var tV;
        const GV = gV.getBoundingClientRect(),
          FV = YV.right - YV.left,
          lV = YV.bottom - YV.top;
        oV.shift = (0, kV.L)({
          start: GV.left,
          end: GV.right,
          width: FV,
          zoneRight: (0, kV.p)(VV)
        });
        const yV = eV.getBoundingClientRect().top,
          IV = (0, kV.n)(RV, yV),
          XV = (0, kV.v)(RV).filter((VV => !VV.classList.contains("BottomScreenMessage"))),
          LV = GV.left + oV.shift;
        if (oV.rise = (0, kV.q)(KV, RV, {
            left: LV,
            right: LV + FV,
            height: lV,
            rowTop: yV,
            besideBottom: IV,
            obstacles: XV
          }, `${Math.round(GV.left)}+${oV.shift}:${Math.round(FV)}x${Math.round(lV)}`, (null !== (tV = null === wV || void 0 === wV ? void 0 : wV.shift) && void 0 !== tV ? tV : 0) === oV.shift), (0, fV.l)(MV, "shop") || (0, fV.l)(MV, "bag")) {
          const GV = dV * (0, iV.R)(VV),
            FV = null !== oV.rise ? yV - oV.rise : yV - kV.d - (jV.classList.contains("NoAuraBar") ? 0 : GV);
          OV = Math.round(yV - kV.d - GV - FV)
        }
      }
      return yV.set(RV, oV), (null !== (XV = IV.get(RV)) && void 0 !== XV ? XV : 0) !== OV && (0 === OV ? RV.style.removeProperty("--touch-keys-above-moved-drop") : RV.style.setProperty("--touch-keys-above-moved-drop", `${OV}px`), IV.set(RV, OV)), (0, kV.H)(RV, wV, oV, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  13092: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => tV
    });
    var kV = FV(13043),
      iV = FV(13078),
      lV = FV(1463),
      fV = FV(13071),
      KV = FV(13087);
    const yV = 6;
    var IV = FV(13062);
    const dV = 8,
      XV = 10,
      MV = 6.5;

    function LV(VV) {
      var GV, FV, kV, lV;
      const KV = VV.querySelector(".BottomMiddleElements"),
        yV = null === KV || void 0 === KV || null === (GV = KV.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === GV ? void 0 : GV.getBoundingClientRect();
      if (!KV || !yV || 0 === yV.width || KV.classList.contains("TouchInventoryOpen")) return;
      const IV = null === (FV = KV.querySelector(":scope > .AuraBarWrapper")) || void 0 === FV ? void 0 : FV.getBoundingClientRect(),
        LV = parseFloat(null !== (kV = null === (lV = VV.defaultView) || void 0 === lV ? void 0 : lV.getComputedStyle(VV.documentElement).fontSize) && void 0 !== kV ? kV : "") || 16,
        jV = [...(0, fV.v)(KV), ...Array.from(KV.querySelectorAll(fV.f)), ...Array.from(KV.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((VV => VV.classList.contains("TouchInventoryKey") ? (0, iV.f)(VV) : VV.getBoundingClientRect())).filter((VV => null !== VV && VV.right > VV.left && VV.bottom > VV.top)),
        RV = IV && IV.height > 0 ? null : function(VV) {
          let {
            slotsLeft: GV,
            slotsRight: FV,
            slotsTop: kV,
            reach: iV,
            minRoom: lV,
            boxes: fV
          } = VV, KV = FV + dV;
          for (const IV of fV) IV.left < FV && IV.right > GV && IV.top < kV && IV.bottom > kV - iV && (KV = Math.min(KV, IV.left));
          const yV = Math.floor(KV - dV - GV);
          return yV >= lV ? yV : null
        }({
          slotsLeft: yV.left,
          slotsRight: yV.right,
          slotsTop: yV.top,
          reach: MV * LV,
          minRoom: XV * LV,
          boxes: jV
        }),
        eV = null === RV ? "" : `${RV}px`;
      KV.style.getPropertyValue("--selected-name-room") !== eV && (0, fV.I)(KV, "NameOverSlots", "--selected-name-room", RV)
    }
    var jV = FV(13094);

    function RV(VV) {
      var GV, FV, kV, iV;
      let lV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GV => (0, fV.D)({
        ...VV,
        ...GV
      });
      if (VV.shopMoved) return {
        overSlots: !0,
        shift: (0, fV.L)({
          start: VV.slotsLeft,
          end: VV.slotsRight,
          width: VV.width,
          zoneRight: VV.zoneRight
        }),
        rise: null
      };
      const KV = null !== (GV = VV.endLift) && void 0 !== GV ? GV : 0,
        yV = Math.min(null !== (FV = VV.roomWidth) && void 0 !== FV ? FV : VV.width, VV.width),
        IV = Math.min(null !== (kV = VV.roomHeight) && void 0 !== kV ? kV : VV.height, VV.height),
        dV = KV > 0 || yV !== VV.width || IV !== VV.height,
        XV = {
          left: VV.endRight - yV,
          right: VV.endRight,
          height: IV,
          besideBottom: VV.endBottom,
          judge: dV
        },
        MV = function(VV, GV, FV, kV) {
          const iV = fV.b;
          return YV(VV, GV, FV, kV, VV.touchKeys, iV, (VV => ({
            left: GV.left - iV,
            top: VV - GV.height - iV,
            right: GV.right + iV,
            bottom: VV + iV
          })))
        }(VV, XV, lV(XV), lV);
      if (!dV) return {
        overSlots: !1,
        shift: 0,
        rise: eV(VV, gV(VV, XV, MV, lV))
      };
      const LV = VV.endBottom - KV,
        jV = null === MV ? LV : Math.min(LV, VV.rowTop - MV),
        RV = {
          left: VV.endRight - VV.width,
          right: VV.endRight,
          height: VV.height,
          besideBottom: jV
        },
        wV = jV === LV ? lV(RV) : null !== (iV = lV(RV)) && void 0 !== iV ? iV : Math.ceil(VV.rowTop - jV);
      return {
        overSlots: !1,
        shift: 0,
        rise: eV(VV, gV(VV, RV, wV, lV))
      }
    }

    function eV(VV, GV) {
      return null === GV ? null : Math.min(GV, Math.max(0, Math.floor(VV.rowTop - VV.height)))
    }

    function gV(VV, GV, FV, kV) {
      var iV;
      const lV = GV.right - Math.max(VV.width, wV);
      return YV(VV, GV, FV, kV, null !== (iV = VV.keyFaces) && void 0 !== iV ? iV : [], fV.d, (FV => ({
        left: lV,
        top: FV - Math.max(VV.height, wV),
        right: GV.right,
        bottom: FV
      })))
    }

    function YV(VV, GV, FV, kV, iV, lV, KV) {
      return (0, fV.G)(FV, iV, (FV => KV(null === FV ? GV.besideBottom : VV.rowTop - FV)), (FV => {
        var iV;
        const fV = FV - lV;
        return null !== (iV = kV({
          ...GV,
          besideBottom: fV,
          judge: !0
        })) && void 0 !== iV ? iV : Math.ceil(VV.rowTop - fV)
      }))
    }
    const wV = 36,
      oV = new WeakMap,
      OV = new WeakMap;

    function tV(VV) {
      let {
        inGame: GV = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      qV(VV) && qV(VV), (0, IV.c)(VV), (0, jV.j)(VV), GV && (0, KV.j)(VV), (0, fV.u)(VV), LV(VV)
    }

    function qV(VV) {
      var GV, FV;
      const iV = VV.documentElement.classList,
        IV = (0, KV.l)(VV.documentElement, "shop"),
        dV = VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        XV = null === dV || void 0 === dV ? void 0 : dV.parentElement,
        MV = null === dV || void 0 === dV ? void 0 : dV.closest(".BottomMiddleElements"),
        LV = null === MV || void 0 === MV ? void 0 : MV.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!dV || !XV || !MV || !LV || MV.classList.contains("TouchInventoryOpen")) return !1;
      const jV = oV.get(MV);
      if (function(VV, GV) {
          var FV;
          return !(!VV.contains("TouchHotbar") || !VV.contains("TouchHotbarBagOnly")) && (fV.l.some((GV => VV.contains(GV))) || VV.contains("HudMove-shop") && !0 === (null === GV || void 0 === GV || null === (FV = GV.matchMedia) || void 0 === FV ? void 0 : FV.call(GV, lV.g).matches))
        }(iV, VV.defaultView)) return AV(MV, jV, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, fV.t)(iV) || IV && (null === (GV = VV.defaultView) || void 0 === GV || null === (FV = GV.matchMedia) || void 0 === FV || !FV.call(GV, lV.e).matches)) return !1;
      const eV = dV.getBoundingClientRect(),
        gV = function(VV) {
          const GV = VV.querySelector(".BagKey"),
            FV = GV.offsetHeight;
          if (0 === FV) return null;
          const kV = VV.getBoundingClientRect(),
            iV = Math.max(0, GV.getBoundingClientRect().height - FV);
          return {
            right: kV.right,
            bottom: kV.bottom - FV - yV,
            lift: iV
          }
        }(XV);
      if (0 === eV.width || null === gV) return !1;
      const YV = LV.getBoundingClientRect(),
        wV = XV.getBoundingClientRect().top,
        tV = (0, fV.v)(MV),
        qV = RV({
          slotsLeft: YV.left,
          slotsRight: YV.right,
          width: eV.width,
          height: eV.height,
          roomWidth: dV.offsetWidth || eV.width,
          roomHeight: dV.offsetHeight || eV.height,
          zoneRight: (0, fV.p)(VV),
          rowTop: wV,
          obstacles: [],
          endRight: gV.right,
          endBottom: gV.bottom,
          endLift: gV.lift,
          touchKeys: (0, kV.u)(VV.querySelectorAll(cV)),
          keyFaces: TV(VV),
          shopMoved: IV
        }, (VV => {
          var GV, FV;
          return (0, fV.q)(OV, MV, {
            ...VV,
            rowTop: wV,
            obstacles: tV
          }, `end ${Math.round(gV.bottom-VV.besideBottom)}:${Math.round(VV.right-VV.left)}x${Math.round(VV.height)}`, !(null !== (GV = VV.judge) && void 0 !== GV && GV) && !(null !== (FV = null === jV || void 0 === jV ? void 0 : jV.overSlots) && void 0 !== FV && FV))
        }));
      return AV(MV, jV, qV)
    }

    function AV(VV, GV, FV) {
      var kV;
      oV.set(VV, FV), (null === GV || void 0 === GV ? void 0 : GV.overSlots) !== FV.overSlots && VV.classList.toggle("ShopOverSlots", FV.overSlots);
      return (0, fV.H)(VV, GV, FV, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (kV = null === GV || void 0 === GV ? void 0 : GV.overSlots) && void 0 !== kV && kV) !== FV.overSlots
    }

    function TV(VV) {
      return Array.from(VV.querySelectorAll(cV)).flatMap((VV => {
        const GV = VV.firstElementChild ? (0, iV.c)(VV) : null;
        return GV && GV.right > GV.left && GV.bottom > GV.top ? [GV] : []
      }))
    }
    const cV = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  13094: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => YV,
      f: () => wV,
      h: () => RV,
      i: () => eV,
      j: () => OV,
      n: () => oV
    });
    var kV = FV(13043),
      iV = FV(13071),
      lV = FV(13087),
      fV = FV(1463),
      KV = FV(6912),
      yV = FV(7711);
    const IV = 36;

    function dV(VV) {
      return {
        box: VV,
        gap: yV.e.minGap
      }
    }
    const XV = new WeakMap,
      MV = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function LV(VV, GV) {
      var FV;
      const kV = `${GV.x},${GV.y}`;
      if ((null !== (FV = XV.get(VV)) && void 0 !== FV ? FV : "0,0") !== kV) {
        XV.set(VV, kV);
        for (const [FV, iV] of [
            [MV[0], 0 === GV.x ? "" : `${GV.x}px`],
            [MV[1], 0 === GV.y ? "" : `${GV.y}px`],
            [MV[2], "0,0" === kV ? "" : "1"]
          ]) "" === iV ? VV.style.removeProperty(FV) : VV.style.setProperty(FV, iV)
      }
    }
    const jV = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      RV = ".LeftCentre",
      eV = `${RV} .CustomIcon`,
      gV = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      YV = ".InGameHeaderAndChat",
      wV = `${YV} > .Chat`;

    function oV(VV) {
      const {
        classList: GV,
        style: FV
      } = VV, kV = GV.contains("Resting") || GV.contains("AutorunHome");
      return [GV.contains("Resting"), kV, FV.display, FV.width, kV ? FV.transform : "" !== FV.transform].join("|")
    }

    function OV(VV) {
      var GV;
      const FV = VV.documentElement.classList,
        yV = VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        XV = null === yV || void 0 === yV ? void 0 : yV.closest(".BottomMiddleElements"),
        MV = null !== XV && void 0 !== XV ? XV : VV.querySelector(".BottomMiddleElements"),
        RV = VV.defaultView,
        YV = (0, lV.l)(VV.documentElement, "shop"),
        wV = (0, iV.t)(FV) && !YV;
      if (!yV || !XV || !RV || !FV.contains("TouchHotbar") || YV || !wV && (!FV.contains("TouchHotbarKeysAbove") || !0 !== (null === (GV = RV.matchMedia) || void 0 === GV ? void 0 : GV.call(RV, fV.g).matches)) || "hidden" === getComputedStyle(yV).visibility) return void(MV && LV(MV, {
        x: 0,
        y: 0
      }));
      if (yV.closest(".InventoryOpen") || VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const oV = function(VV, GV) {
        const FV = VV.querySelector(".JoystickZone .Joystick"),
          iV = null === FV || void 0 === FV ? void 0 : FV.closest(".JoystickZone");
        if (!FV || !iV) return null;
        const lV = FV.classList.contains("Resting"),
          fV = lV && VV.documentElement.classList.contains(KV.c),
          yV = function(VV) {
            let {
              resting: GV,
              shown: FV,
              placed: kV
            } = VV;
            return GV ? FV ? "drawn" : "none" : FV ? kV ? "hold" : "drawn" : "placeholder"
          }({
            resting: lV || FV.classList.contains("AutorunHome"),
            shown: !fV && "none" !== GV.getComputedStyle(FV).display,
            placed: "" !== FV.style.transform
          });
        if ("hold" === yV || "none" === yV) return "hold" === yV ? "hold" : null;
        const IV = iV.getBoundingClientRect();
        if (0 === IV.width || 0 === IV.height) return null;
        const dV = "drawn" === yV && (lV || FV.classList.contains("AutorunHome")) ? function(VV, GV) {
          const FV = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(VV.style.transform),
            kV = parseFloat(VV.style.width);
          if (!FV || !(kV > 0)) return null;
          const iV = GV.left + Number(FV[1]),
            lV = GV.top + Number(FV[2]);
          return {
            left: iV,
            top: lV,
            right: iV + kV,
            bottom: lV + kV
          }
        }(FV, IV) : null;
        if (dV) return dV;
        if ("drawn" === yV) {
          var XV;
          const VV = (null !== (XV = FV.querySelector(".JoystickBase")) && void 0 !== XV ? XV : FV).getBoundingClientRect();
          return VV.width > 0 ? (0, kV.d)(VV) : null
        }
        const MV = parseFloat(FV.style.width);
        if (!(MV > 0)) return null;
        const LV = IV.left + .15 * GV.innerWidth,
          jV = IV.top + .5 * GV.innerHeight;
        return {
          left: LV,
          top: jV,
          right: LV + MV,
          bottom: jV + MV
        }
      }(VV, RV);
      if ("hold" === oV) return;
      LV(XV, {
        x: 0,
        y: 0
      });
      const OV = (0, lV.c)(yV);
      if (0 === OV.width) return;
      const tV = {
          left: Math.min(OV.left, OV.right - IV),
          top: Math.min(OV.top, OV.bottom - IV),
          right: OV.right,
          bottom: OV.bottom
        },
        qV = VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        AV = qV && "hidden" !== getComputedStyle(qV).visibility ? (0, lV.c)(qV) : null,
        TV = AV && AV.width > 0 && AV.height > 0 ? [{
          left: AV.left,
          top: Math.min(AV.top, AV.bottom - IV),
          right: Math.max(AV.right, AV.left + IV),
          bottom: AV.bottom
        }] : [],
        cV = wV ? (0, iV.v)(XV) : [],
        pV = (0, kV.u)([...VV.querySelectorAll(jV), ...cV]),
        aV = {
          left: 0,
          top: 0,
          right: RV.innerWidth,
          bottom: RV.innerHeight
        };
      if (wV) return void LV(XV, function(VV, GV, FV, lV) {
        if (!GV || !(0, kV.j)(VV, (0, kV.B)(GV, iV.b), 0)) return {
          x: 0,
          y: 0
        };
        const fV = (0, iV.G)(Math.floor(GV.top - iV.b - VV.bottom), lV, (GV => ({
          left: VV.left,
          top: VV.top + GV,
          right: VV.right,
          bottom: VV.bottom + GV
        })), (GV => Math.floor(GV - iV.b - VV.bottom)));
        return VV.top + fV >= FV.top ? {
          x: 0,
          y: fV
        } : {
          x: 0,
          y: 0
        }
      }(tV, oV, aV, TV.concat(pV)));
      var BV;
      LV(XV, function(VV, GV, FV, iV, lV) {
        var fV, KV, yV;
        const IV = GV.map((VV => {
            let {
              box: GV,
              gap: FV
            } = VV;
            return (0, kV.B)(GV, FV)
          })),
          dV = GV => ({
            left: VV.left + GV.x,
            top: VV.top + GV.y,
            right: VV.right + GV.x,
            bottom: VV.bottom + GV.y
          }),
          XV = (VV, GV) => !VV.some((VV => (0, kV.j)(dV(GV), VV, 0)));
        if (XV(IV, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const MV = IV.flatMap((GV => [{
            x: 0,
            y: GV.top - VV.bottom
          }, {
            x: 0,
            y: GV.bottom - VV.top
          }, {
            x: GV.left - VV.right,
            y: 0
          }, {
            x: GV.right - VV.left,
            y: 0
          }])).sort(((VV, GV) => Math.abs(VV.x) + Math.abs(VV.y) - (Math.abs(GV.x) + Math.abs(GV.y)))),
          LV = VV => {
            const GV = dV(VV);
            return GV.left >= FV.left && GV.top >= FV.top && GV.right <= FV.right && GV.bottom <= FV.bottom
          },
          jV = null !== (fV = null !== (KV = null !== (yV = MV.find((VV => XV(IV, VV) && LV(VV) && XV(iV, VV) && XV(lV, VV)))) && void 0 !== yV ? yV : MV.find((VV => XV(IV, VV) && LV(VV) && XV(iV, VV)))) && void 0 !== KV ? KV : MV.find(LV)) && void 0 !== fV ? fV : MV[0];
        return {
          x: Math.round(jV.x),
          y: Math.round(jV.y)
        }
      }(tV, (oV ? [(BV = oV, {
        box: BV,
        gap: iV.b
      })] : []).concat((0, kV.u)(VV.querySelectorAll(eV)).map(dV)), aV, TV, pV.concat((0, kV.u)(VV.querySelectorAll(gV)))))
    }
  },
  13100: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      f: () => XV
    });
    var kV = FV(76),
      iV = FV(6933),
      lV = FV(1186),
      fV = FV(1463),
      KV = FV(1966),
      yV = FV(4455);

    function IV(VV, GV) {
      return parseFloat(getComputedStyle(VV.documentElement).getPropertyValue(GV))
    }

    function dV(VV) {
      var GV, FV;
      if (IV(VV, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const kV = VV.defaultView;
      return (!0 === (null === kV || void 0 === kV || null === (GV = kV.matchMedia) || void 0 === GV ? void 0 : GV.call(kV, fV.e).matches) || !0 === (null === kV || void 0 === kV || null === (FV = kV.matchMedia) || void 0 === FV ? void 0 : FV.call(kV, fV.g).matches)) && !VV.documentElement.classList.contains(yV.m) && IV(VV, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function XV() {
      const VV = (0, lV.g)(((VV, GV) => `${VV}:${(0,fV.j)(VV,GV)?"portrait":"landscape"}`)),
        [GV, FV] = (0, kV.useState)((() => dV(document)));
      return (0, kV.useLayoutEffect)((() => {
        iV.b.heldHudSize() || FV(dV(document))
      }), [VV]), (0, KV.d)(yV.i, (() => {
        FV(dV(document))
      })), GV
    }
  },
  13078: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => MV,
      f: () => XV,
      j: () => RV
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(13043),
      fV = FV(4455),
      KV = FV(13056),
      yV = FV(13052),
      IV = FV(6425);

    function dV(VV) {
      const GV = VV.getBoundingClientRect();
      return GV.width > 0 && GV.height > 0 ? (0, lV.d)(GV) : null
    }

    function XV(VV) {
      if (VV.classList.contains("TouchInventoryKey") && VV.classList.contains("Hidden")) return null;
      const GV = VV.ownerDocument.documentElement.classList,
        FV = VV.classList.contains("ShopKey") ? "HudHide-shop" : VV.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== FV && (GV.contains(FV) || GV.contains("HudHide-inventory")) ? null : dV(VV)
    }

    function MV(VV) {
      const GV = dV(VV),
        FV = VV.firstElementChild;
      if (null === GV) return null;
      const {
        x: kV,
        y: iV
      } = (0, lV.b)(GV), fV = FV.offsetWidth / 2, KV = FV.offsetHeight / 2;
      return {
        left: kV - fV,
        top: iV - KV,
        right: kV + fV,
        bottom: iV + KV
      }
    }
    const LV = `.TouchInventoryKey, .TouchSprintKey, ${fV.e}`;

    function jV(VV, GV) {
      const FV = GV.map((GV => {
        const FV = VV.ownerDocument.createElement("div");
        return FV.className = `TouchSlotProbe TouchSlot${GV}`, {
          slot: GV,
          probe: FV
        }
      }));
      VV.append(...FV.map((VV => {
        let {
          probe: GV
        } = VV;
        return GV
      })));
      try {
        const kV = FV.map((VV => {
          let {
            slot: GV,
            probe: FV
          } = VV;
          return {
            slot: GV,
            face: dV(FV)
          }
        }));
        if (kV.every((VV => {
            let {
              face: GV
            } = VV;
            return null === GV
          }))) return null;
        const iV = [...VV.querySelectorAll(":scope > .TouchKeyHit")].filter((VV => VV.classList.contains("BoostKey") || !GV.some((GV => VV.classList.contains(`TouchSlot${GV}`))))).map(MV),
          fV = [...VV.ownerDocument.querySelectorAll(LV)].map(XV);
        return function(VV, GV) {
          const FV = [...GV],
            kV = [],
            iV = [];
          for (const {
              face: KV,
              slot: IV
            }
            of VV) null !== KV && (FV.some((VV => (0, lV.j)(KV, VV, yV.c))) ? iV.push(IV) : (kV.push(IV), FV.push(KV)));
          const fV = [...kV, ...iV];
          return VV.map((VV => {
            let {
              slot: GV,
              face: FV
            } = VV;
            return null === FV ? GV : fV.shift()
          }))
        }(kV, [...iV, ...fV].filter((VV => null !== VV)))
      } finally {
        for (const {
            probe: VV
          }
          of FV) VV.remove()
      }
    }

    function RV(VV, GV) {
      const [FV, lV] = (0, kV.useState)((() => (0, KV.q)(VV)));
      return (0, kV.useLayoutEffect)((() => {
        var FV;
        const kV = GV.current;
        if (!kV) return;
        const yV = (0, KV.q)(VV),
          dV = () => {
            const VV = jV(kV, yV);
            lV((GV => {
              const FV = null !== VV && void 0 !== VV ? VV : GV.length === yV.length ? GV : yV;
              return FV.join() === GV.join() ? GV : FV
            }))
          };
        dV(), window.addEventListener("resize", dV);
        const XV = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(dV);
        null === XV || void 0 === XV || XV.observe(null !== (FV = kV.closest(".BottomRightElements")) && void 0 !== FV ? FV : kV);
        const MV = [(0, iV.m)(fV.i, dV), (0, iV.m)(IV.c, dV), (0, iV.m)(fV.w, dV)];
        return () => {
          window.removeEventListener("resize", dV), null === XV || void 0 === XV || XV.disconnect();
          for (const VV of MV) VV()
        }
      }), [VV, GV]), FV.length === (0, KV.q)(VV).length ? FV : (0, KV.q)(VV)
    }
  },
  13043: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => KV,
      C: () => dV,
      G: () => jV,
      J: () => XV,
      L: () => eV,
      N: () => lV,
      b: () => iV,
      c: () => IV,
      d: () => kV,
      f: () => gV,
      j: () => RV,
      n: () => MV,
      q: () => fV,
      u: () => yV,
      y: () => LV
    });
    const kV = VV => ({
      left: VV.left,
      top: VV.top,
      right: VV.right,
      bottom: VV.bottom
    });

    function iV(VV) {
      return {
        x: (VV.left + VV.right) / 2,
        y: (VV.top + VV.bottom) / 2
      }
    }

    function lV(VV) {
      return 0 === VV.length ? null : VV.reduce(((VV, GV) => ({
        left: Math.min(VV.left, GV.left),
        top: Math.min(VV.top, GV.top),
        right: Math.max(VV.right, GV.right),
        bottom: Math.max(VV.bottom, GV.bottom)
      })))
    }

    function fV(VV, GV) {
      const FV = Math.max(0, (GV - (VV.right - VV.left)) / 2),
        kV = Math.max(0, (GV - (VV.bottom - VV.top)) / 2);
      return {
        left: VV.left - FV,
        top: VV.top - kV,
        right: VV.right + FV,
        bottom: VV.bottom + kV
      }
    }

    function KV(VV, GV) {
      return {
        left: VV.left - GV,
        top: VV.top - GV,
        right: VV.right + GV,
        bottom: VV.bottom + GV
      }
    }

    function yV(VV) {
      return Array.from(VV).flatMap((VV => {
        const GV = VV.getBoundingClientRect();
        return GV.width > 0 && GV.height > 0 ? [kV(GV)] : []
      }))
    }

    function IV(VV, GV) {
      return GV.x >= VV.left && GV.x <= VV.right && GV.y >= VV.top && GV.y <= VV.bottom
    }

    function dV(VV, GV, FV) {
      let kV = null,
        lV = 1 / 0;
      for (const {
          id: iV,
          box: fV
        }
        of GV) {
        const GV = (fV.right - fV.left) * (fV.bottom - fV.top);
        IV(fV, VV) && GV < lV && (lV = GV, kV = iV)
      }
      if (null !== kV) return kV;
      let KV = 1 / 0;
      for (const {
          id: yV,
          box: dV
        }
        of GV) {
        if (!IV(fV(dV, FV), VV)) continue;
        const GV = iV(dV),
          lV = Math.hypot(VV.x - GV.x, VV.y - GV.y);
        lV < KV && (KV = lV, kV = yV)
      }
      return kV
    }

    function XV(VV, GV, FV) {
      return {
        left: FV.left,
        top: FV.top,
        right: VV - FV.right,
        bottom: GV - FV.bottom
      }
    }

    function MV(VV, GV, FV, kV) {
      const iV = (VV, GV, FV) => Math.max(Math.min(GV, 0), Math.min(Math.max(FV, 0), VV));
      return {
        x: iV(GV, kV.left - VV.left, kV.right - VV.right),
        y: iV(FV, kV.top - VV.top, kV.bottom - VV.bottom)
      }
    }

    function LV(VV, GV, FV, kV, iV) {
      const lV = VV.dx * kV + GV,
        fV = VV.dy * iV + FV,
        KV = VV => Math.max(-1, Math.min(1, VV));
      return {
        dx: KV(lV / kV),
        dy: KV(fV / iV)
      }
    }

    function jV(VV, GV, FV, kV) {
      return GV <= 0 || FV <= 0 ? 1 : Math.max(.05, Math.min(1, VV / GV, kV / FV))
    }

    function RV(VV, GV, FV) {
      return Math.min(VV.right, GV.right) - Math.max(VV.left, GV.left) > FV && Math.min(VV.bottom, GV.bottom) - Math.max(VV.top, GV.top) > FV
    }

    function eV(VV, GV) {
      const FV = (VV, GV, FV, kV) => GV - VV > kV - FV ? FV - VV > GV - kV ? kV - GV : FV - VV : VV < FV ? FV - VV : GV > kV ? kV - GV : 0;
      return {
        x: FV(VV.left, VV.right, GV.left, GV.right),
        y: FV(VV.top, VV.bottom, GV.top, GV.bottom)
      }
    }

    function gV(VV, GV, FV) {
      return RV(VV, {
        left: 0,
        top: 0,
        right: GV,
        bottom: FV
      }, 0)
    }
  },
  13040: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => gV,
      G: () => eV,
      K: () => RV,
      e: () => XV,
      f: () => cV,
      h: () => TV,
      l: () => MV,
      m: () => YV,
      p: () => jV,
      s: () => AV,
      u: () => aV,
      v: () => pV,
      z: () => LV
    });
    var kV = FV(13043),
      iV = FV(4365);
    const lV = {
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
        ...Object.fromEntries(iV.B.map((VV => [VV, "menu"])))
      },
      fV = {
        ...lV,
        ...Object.fromEntries(iV.R.map((VV => [VV, "menuRow"])))
      },
      KV = ["menuRow", "menuChat", "social"],
      yV = iV.x.filter((VV => !KV.includes(VV))),
      IV = yV.filter((VV => !(0, iV.M)(VV, !0) && "chat" !== VV && "quickChat" !== VV)).flatMap((VV => "menu" === VV ? ["menuRow", ...iV.R] : [VV])),
      dV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = GV ? fV : lV;
        return (GV ? IV : yV).filter((GV => FV[GV] === VV))
      },
      XV = new Set(dV("cluster")),
      MV = new Set(dV("inventory")),
      LV = VV => "inventory" === VV || MV.has(VV),
      jV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = (GV ? fV : lV)[VV];
        return void 0 === FV ? [] : [FV, ...jV(FV, GV)]
      },
      RV = function(VV) {
        return [VV, ...jV(VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      eV = (VV, GV, FV) => "bag" === VV && GV ? FV("inventory") ? ["inventory"] : FV("shop") ? [VV, "shop"] : [VV] : [VV],
      gV = (VV, GV, FV, iV) => {
        const lV = VV => {
          const lV = GV[VV],
            {
              x: fV,
              y: KV
            } = lV && iV(VV) ? (0, kV.L)(lV, FV) : {
              x: 0,
              y: 0
            };
          return lV && {
            left: lV.left + fV,
            top: lV.top + KV,
            right: lV.right + fV,
            bottom: lV.bottom + KV
          }
        };
        return VV.flatMap((VV => {
          const fV = GV[VV];
          if ("inventory" !== VV || !fV || fV.right - fV.left <= FV.right - FV.left && fV.bottom - fV.top <= FV.bottom - FV.top) return [VV];
          const [KV, yV] = [lV("shop"), lV("bag")];
          return KV && yV && !(0, kV.j)(KV, yV, 0) ? ["shop", "bag"].filter(iV) : [VV]
        }))
      },
      YV = new Map([
        ["cluster", XV],
        ["inventory", MV]
      ]),
      wV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: VV,
          label: `hudLayout:${VV}`,
          ...iV.v[VV],
          parent: (GV ? fV : lV)[VV]
        }
      },
      oV = ["cluster"],
      OV = VV => {
        const GV = VV ? fV : lV,
          FV = GV => [GV, ...dV(GV, VV).flatMap(FV)],
          kV = [...oV, ...(VV ? IV : yV).filter((VV => !oV.includes(VV) && !GV[VV]))];
        return kV.flatMap(FV).map((GV => wV(GV, VV)))
      },
      tV = OV(!1),
      qV = OV(!0),
      AV = VV => VV ? qV : tV,
      TV = Object.fromEntries(iV.x.map((VV => [VV, wV(VV)]))),
      cV = "data-hud-el";

    function pV(VV, GV, FV, kV) {
      const iV = FV(function(VV, GV) {
          return "attack" !== VV || GV ? TV[VV].label : "hudLayout:attackContext"
        }(VV, GV)),
        lV = kV[VV];
      return lV ? FV("hudLayout:slotWithKey", {
        slot: iV,
        key: lV
      }) : iV
    }

    function aV(VV, GV, FV, kV) {
      return VV.map((VV => pV(VV, GV, FV, kV))).join(", ")
    }
  },
  13056: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => KV,
      e: () => fV,
      i: () => iV,
      m: () => kV,
      q: () => lV,
      r: () => XV,
      t: () => yV,
      x: () => dV,
      z: () => IV
    });
    const kV = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      iV = {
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

    function lV(VV) {
      return VV ? ["X"] : ["P", "X"]
    }
    const fV = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function KV(VV) {
      const GV = VV.querySelector(".InGameUi .TouchComponentsButtons");
      if (!GV) return fV;
      const FV = {},
        iV = {};
      for (const fV of kV) {
        const VV = GV.querySelector(`.TouchSlot${fV} > .TouchKey`);
        if (VV) {
          var lV, KV;
          FV[fV] = VV.cloneNode(!0);
          const GV = (null !== (lV = null === (KV = VV.querySelector(".TouchKeyLabel")) || void 0 === KV ? void 0 : KV.textContent) && void 0 !== lV ? lV : "").split(/\s+/).filter((VV => !/[\d\xd7]/.test(VV))).join(" ");
          GV && (iV[fV] = GV)
        }
      }
      const yV = GV => {
          const FV = VV.querySelector(`.InGameUi ${GV}`);
          return null !== FV && !FV.classList.contains("Hidden")
        },
        IV = [...VV.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((VV => VV.cloneNode(!0)));
      return {
        faces: Object.keys(FV).length > 0 ? FV : null,
        names: iV,
        shop: yV(".TouchInventoryKey.ShopKey"),
        bag: yV(".TouchInventoryKey.BagKey"),
        sprint: yV(".TouchSprintHit"),
        items: IV.length > 0 ? IV : null
      }
    }

    function yV(VV, GV) {
      const {
        faces: FV
      } = VV;
      return null === FV || kV.some((VV => iV[VV] === GV && void 0 !== FV[VV]))
    }

    function IV(VV, GV) {
      const FV = {};
      for (const kV of [...lV(GV), "G"]) {
        const GV = VV.names[kV];
        GV && (FV[iV[kV]] = GV)
      }
      return FV
    }

    function dV(VV, GV) {
      const {
        faces: FV
      } = VV;
      if (null === FV) return [];
      const kV = new Set(Object.keys(FV).map((VV => iV[VV])));
      return lV(GV).filter((VV => !kV.has(iV[VV])))
    }

    function XV(VV, GV) {
      VV.replaceChildren(...[...GV.childNodes].map((VV => VV.cloneNode(!0))))
    }
  },
  13052: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => dV
    });
    var kV = FV(13043),
      iV = FV(13040),
      lV = FV(4365),
      fV = FV(4448);
    const KV = 2,
      yV = new Set(["effects"]),
      IV = (VV, GV, FV, kV) => {
        const KV = (0, iV.p)(GV, kV).includes(VV) ? VV : (0, iV.p)(VV, kV).includes(GV) ? GV : null;
        if (null === KV || "joystick" === KV || "chat" === KV) return !1;
        const yV = KV === VV ? GV : VV;
        if ((0, lV.N)(KV)) return (0, fV.t)(yV, FV.hudElements[yV], kV);
        if ("hotbar" !== KV || !(0, iV.z)(yV)) return !0;
        if ((0, lV.I)(FV.hudElements[yV]) || (0, lV.I)(FV.hudElements.inventory)) return !1;
        return !(FV.hudLocked.includes(yV) || FV.hudLocked.includes("inventory")) || (0, lV.H)(FV.hudElements.hotbar)
      };

    function dV(VV, GV, FV) {
      let fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const dV = VV => (0, iV.K)(VV, fV).some((VV => (0, lV.r)(FV.hudElements, VV)));
      if (dV(VV) || yV.has(VV)) return [];
      const XV = VV => {
          var GV, kV;
          return "shop" === VV && 1 !== (null !== (GV = null === (kV = FV.hudElements.bag) || void 0 === kV ? void 0 : kV[2]) && void 0 !== GV ? GV : 1) || (0, iV.K)(VV, fV).some((VV => void 0 !== FV.hudElements[VV]))
        },
        MV = iV.m.get(VV),
        LV = GV.filter((GV => {
          let {
            id: FV
          } = GV;
          return MV ? MV.has(FV) && !dV(FV) : FV === VV
        })),
        jV = new Set;
      for (const iV of GV) iV.id === VV || null !== MV && void 0 !== MV && MV.has(iV.id) || jV.has(iV.id) || dV(iV.id) || yV.has(iV.id) || LV.some((VV => {
        let {
          id: GV,
          box: lV
        } = VV;
        return !IV(GV, iV.id, FV, fV) && (XV(GV) || XV(iV.id)) && (0, kV.j)(lV, iV.box, KV)
      })) && jV.add(iV.id);
      return [...jV]
    }
  },
  10465: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      e: () => XV
    });
    var kV = FV(76);
    const iV = "data-tab-swipe-ignore",
      lV = {
        [iV]: ""
      },
      fV = 60,
      KV = 2.5,
      yV = 700,
      IV = 24,
      dV = `input, textarea, select, [contenteditable], [${iV}]`;

    function XV(VV, GV, FV) {
      const iV = (0, kV.useRef)(FV);
      iV.current = FV, (0, kV.useEffect)((() => {
        const FV = VV.current;
        if (!GV || null === FV) return;
        let kV = null;
        const lV = VV => {
            kV = null;
            const GV = VV.touches[0];
            1 !== VV.touches.length || !(VV.target instanceof Element) || GV.clientX < IV || GV.clientX > window.innerWidth - IV || null !== VV.target.closest(dV) || (kV = {
              x: GV.clientX,
              y: GV.clientY,
              time: VV.timeStamp,
              target: VV.target
            })
          },
          XV = VV => {
            const GV = kV;
            if (kV = null, null === GV || VV.touches.length > 0 || VV.timeStamp - GV.time > yV) return;
            const lV = VV.changedTouches[0],
              IV = lV.clientX - GV.x,
              dV = lV.clientY - GV.y;
            Math.abs(IV) >= fV && Math.abs(IV) >= KV * Math.abs(dV) && ! function(VV, GV) {
              for (let FV = VV; null !== FV && FV !== GV; FV = FV.parentElement)
                if (FV.scrollWidth > FV.clientWidth + 1) {
                  const VV = getComputedStyle(FV).overflowX;
                  if ("auto" === VV || "scroll" === VV) return !0
                } return !1
            }(GV.target, FV) && iV.current(IV < 0 ? 1 : -1)
          },
          MV = () => {
            kV = null
          };
        return FV.addEventListener("touchstart", lV, {
          passive: !0
        }), FV.addEventListener("touchend", XV, {
          passive: !0
        }), FV.addEventListener("touchcancel", MV, {
          passive: !0
        }), () => {
          FV.removeEventListener("touchstart", lV), FV.removeEventListener("touchend", XV), FV.removeEventListener("touchcancel", MV)
        }
      }), [VV, GV])
    }
  },
  12771: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      e: () => kV
    });
    const kV = "controllerOpenKeyboard",
      iV = "controllerKeyboardVisible"
  },
  12890: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => gV,
      f: () => OV,
      j: () => oV,
      l: () => wV,
      o: () => tV,
      r: () => qV
    });
    var kV = FV(169),
      iV = FV(76),
      lV = FV(1966),
      fV = FV(1565),
      KV = FV(27),
      yV = FV(36),
      IV = FV(12884);
    const dV = "quickChatPhrases",
      XV = "quickChatCustomPhrasesChanged",
      MV = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      LV = VV => {
        if ("string" !== typeof VV) return null;
        const GV = VV.trim().slice(0, kV.yc).trim();
        return "" === GV || GV.startsWith("/") ? null : GV
      },
      jV = VV => {
        const GV = {};
        if (!Array.isArray(VV)) return GV;
        for (const FV of VV) {
          if (!Array.isArray(FV)) continue;
          const VV = IV.f.find((VV => MV[VV] === FV[0])),
            kV = LV(FV[1]);
          void 0 !== VV && null !== kV && (GV[VV] = kV)
        }
        return GV
      };
    let RV = jV(yV.j.getItem(dV));
    const eV = () => {
      RV = jV(yV.j.getItem(dV))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (VV => {
      VV.key !== yV.j.userKeyToStorageKey(dV) && null !== VV.key || (eV(), KV.i.wX(XV, RV))
    }));
    const gV = () => RV,
      YV = VV => {
        RV = VV;
        const GV = (VV => IV.f.flatMap((GV => {
          const FV = VV[GV];
          return void 0 === FV ? [] : [
            [MV[GV], FV]
          ]
        })))(VV);
        0 === GV.length ? yV.j.removeItem(dV) : yV.j.setItem(dV, GV), KV.i.wX(XV, VV)
      },
      wV = (VV, GV, FV) => {
        const kV = LV(GV),
          iV = {
            ...RV
          };
        null === kV || kV === FV ? delete iV[VV] : iV[VV] = kV, iV[VV] !== RV[VV] && YV(iV)
      },
      oV = VV => {
        if (void 0 !== RV[VV]) {
          const GV = {
            ...RV
          };
          delete GV[VV], YV(GV)
        }
      },
      OV = () => {
        Object.keys(RV).length > 0 && YV({})
      },
      tV = () => (0, lV.f)(XV, RV),
      qV = () => {
        const {
          t: VV
        } = (0, fV.D)(), GV = tV();
        return (0, iV.useMemo)((() => IV.f.map((FV => {
          var kV;
          return null !== (kV = GV[FV]) && void 0 !== kV ? kV : VV(FV)
        }))), [VV, GV])
      }
  },
  12884: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      f: () => kV,
      j: () => iV
    });
    const kV = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const iV = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(VV) {
          return !(VV - this.lastSendMs < 2e3) && (this.lastSendMs = VV, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      lV = (VV, GV, FV) => {
        if (!VV.startsWith("/")) return [];
        const kV = [];
        for (let iV = GV.length - 1; iV >= 0 && kV.length < FV; iV--) {
          const FV = GV[iV].trim();
          FV.startsWith(VV) && FV !== VV && !kV.includes(FV) && kV.push(FV)
        }
        return kV
      }
  },
  12985: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(21),
      iV = FV(3032),
      lV = FV(1863),
      fV = FV(1909),
      KV = FV(6696);
    const yV = async () => {
      if ((0, fV.k)()) {
        if (!0 !== await lV.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== kV.e.get("gameState")) return
      }
      const VV = await (0, KV.d)();
      "stay" !== VV && "inGame" === kV.e.get("gameState") && ("save" === VV && (0, KV.j)(), (0, iV.d)())
    }
  },
  13027: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      d: () => yV
    });
    var kV = FV(21),
      iV = FV(1837),
      lV = FV(116);
    const fV = {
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

    function KV() {
      return (0, lV.isMobile)() && "function" === typeof navigator.vibrate
    }
    const yV = new class {
      constructor(VV) {
        this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(VV, GV) {
        var FV;
        if (!this.deps.enabled()) return;
        const kV = fV[VV],
          iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
        if (null === iV) return void console.warn("No vibration pattern for", VV);
        const lV = this.deps.now();
        lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this.playingUntil = lV + iV.reduce(((VV, GV) => VV + GV), 0), this.playingPriority = kV.priority, this.deps.vibrate(iV))
      }
    }({
      vibrate: VV => {
        navigator.vibrate([...VV])
      },
      now: () => performance.now(),
      enabled: () => KV() && kV.e.get("isTouchScreen") && kV.e.get("clientEscMenuOptions").vibration && !(0, iV.d)()
    })
  },
  12947: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      e: () => iV
    });
    let kV = null;

    function iV() {
      kV = performance.now()
    }

    function lV() {
      return kV
    }
  },
  13022: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      g: () => fV,
      j: () => KV,
      n: () => yV
    });
    var kV = FV(27);
    const iV = "touchSprintChanged";
    let lV = !0;

    function fV() {
      return lV
    }

    function KV(VV) {
      VV !== lV && (lV = VV, kV.i.wX(iV, VV))
    }

    function yV(VV, GV) {
      return null !== VV && null !== GV && VV > GV
    }
  },
  7711: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12876: (VV, GV, FV) => {
    function kV(VV, GV) {
      return !VV.hidden && (GV || !VV.isRewardedAd)
    }

    function iV(VV) {
      return "object" === typeof VV ? VV.option : VV
    }

    function lV(VV, GV) {
      var FV;
      if ("dropdown" === (null === (FV = VV.userInput) || void 0 === FV ? void 0 : FV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
        for (const FV of VV.userInput.dropdownOptions)
          if (iV(FV) === GV) return "object" === typeof FV ? FV.cost : VV.cost;
        console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", GV)
      }
      return VV.cost
    }

    function fV(VV, GV, FV) {
      var kV;
      const iV = null !== (kV = FV.excludedPlayers) && void 0 !== kV ? kV : [GV];
      return VV.filter((VV => !iV.includes(VV)))
    }
    FV.d(GV, {
      e: () => lV,
      i: () => iV,
      j: () => fV,
      n: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);