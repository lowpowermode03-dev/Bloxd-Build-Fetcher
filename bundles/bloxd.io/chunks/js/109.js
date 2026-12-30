export const id = 109;
export const ids = [109];
export const modules = {
  8470: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      g: () => QK,
      i: () => jK,
      k: () => UK
    });
    var pK = iK(7617),
      aK = iK(8429),
      AK = iK(5157);
    const XK = [{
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
      VK = ".HotBarContainer.Touch .TouchInventoryKeys";

    function rK(KK) {
      return XK.find((wK => KK.matches(wK.key)))
    }

    function QK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = rK(KK)) || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : null
    }

    function WK(KK) {
      const wK = KK.getBoundingClientRect(),
        iK = function(KK) {
          var wK;
          const iK = rK(KK),
            pK = null === (wK = KK.parentElement) || void 0 === wK ? void 0 : wK.style;
          return iK && pK ? {
            x: parseFloat(pK.getPropertyValue(iK.x)) || 0,
            y: parseFloat(pK.getPropertyValue(iK.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(KK);
      return {
        left: wK.left - iK.x,
        top: wK.top - iK.y,
        right: wK.right - iK.x,
        bottom: wK.bottom - iK.y,
        width: wK.width,
        height: wK.height,
        move: iK
      }
    }

    function UK(KK, wK) {
      return KK.classList.contains((0, AK.K)(wK))
    }

    function vK(KK, wK) {
      return ["hotbar", "inventory", wK].some((wK => KK.classList.contains((0, AK.K)(wK)) || "" !== KK.style.getPropertyValue((0, AK.Q)(wK))))
    }

    function sK(KK) {
      return Math.abs(KK) < 1 ? 0 : Math.round(KK)
    }

    function jK(KK) {
      var wK, iK;
      let AK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(KK) {
        var wK;
        const iK = KK.defaultView;
        if (!iK || !KK.body) return null;
        let pK = tK.get(KK);
        null !== (wK = pK) && void 0 !== wK && wK.isConnected || (pK = KK.createElement("div"), pK.setAttribute("aria-hidden", "true"), pK.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", KK.body.appendChild(pK), tK.set(KK, pK));
        const aK = pK.getBoundingClientRect();
        if (aK.width <= 0 || aK.height <= 0) return null;
        return {
          top: aK.top,
          right: iK.innerWidth - aK.right,
          bottom: iK.innerHeight - aK.bottom,
          left: aK.left
        }
      }(KK);
      const rK = KK.querySelector(VK),
        QK = KK.defaultView;
      if (!rK || !QK || null === AK || rK.classList.contains("InventoryOpen") || rK.closest(".TouchInventoryOpen") || rK.querySelector("[data-pressing]")) return;
      const jK = pK.c.heldHudSize(),
        RK = (0, aK.E)(null !== (wK = null === jK || void 0 === jK ? void 0 : jK.width) && void 0 !== wK ? wK : QK.innerWidth, null !== (iK = null === jK || void 0 === jK ? void 0 : jK.height) && void 0 !== iK ? iK : QK.innerHeight, AK),
        cK = XK.map((wK => {
          var iK;
          const pK = rK.querySelector(wK.key),
            aK = pK ? WK(pK) : null;
          return {
            vars: wK,
            was: null !== (iK = null === aK || void 0 === aK ? void 0 : aK.move) && void 0 !== iK ? iK : {
              x: 0,
              y: 0
            },
            box: aK && aK.width > 0 && aK.height > 0 ? aK : null,
            placed: vK(KK.documentElement, wK.id),
            ownMove: UK(KK.documentElement, wK.id)
          }
        })),
        [PK, uK] = cK,
        YK = PK.box && uK.box && !PK.ownMove && !uK.ownMove && (PK.placed || uK.placed) && PK.box.left < uK.box.right && uK.box.left < PK.box.right ? (0, aK.I)([PK.box, uK.box]) : null;
      for (const {
          vars: pK,
          was: XK,
          box: VK,
          placed: WK
        }
        of cK) {
        let KK = {
          x: 0,
          y: 0
        };
        if (WK && !VK) continue;
        const wK = null !== YK && void 0 !== YK ? YK : WK ? VK : null;
        if (wK) {
          const iK = (0, aK.H)(wK, RK);
          KK = {
            x: sK(iK.x),
            y: sK(iK.y)
          }
        }
        KK.x === XK.x && KK.y === XK.y || (0 === KK.x && 0 === KK.y ? (rK.style.removeProperty(pK.x), rK.style.removeProperty(pK.y), pK.on && rK.style.removeProperty(pK.on)) : (rK.style.setProperty(pK.x, `${KK.x}px`), rK.style.setProperty(pK.y, `${KK.y}px`), pK.on && rK.style.setProperty(pK.on, "1")))
      }
    }
    const tK = new WeakMap
  },
  8465: (KK, wK, iK) => {
    iK.d(wK, {
      $: () => WK,
      A: () => gK,
      D: () => rK,
      E: () => uK,
      I: () => tK,
      L: () => sK,
      P: () => QK,
      Q: () => jK,
      U: () => IK,
      X: () => LK,
      e: () => aK,
      i: () => AK,
      l: () => RK,
      n: () => VK,
      q: () => XK,
      s: () => YK,
      w: () => UK
    });
    var pK = iK(8438);
    const aK = 6,
      AK = 4,
      XK = ["HudMove-inventory", "HudLocked-inventory"],
      VK = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function rK(KK) {
      return KK.contains("TouchHotbar") && !KK.contains("TouchHotbarKeysAbove") && !XK.some((wK => KK.contains(wK)))
    }

    function QK(KK) {
      let {
        left: wK,
        right: iK,
        height: pK,
        rowTop: XK,
        besideBottom: VK,
        obstacles: rK
      } = KK;
      const QK = rK.filter((KK => KK.left < iK + aK && KK.right > wK - aK));
      let WK = VK;
      for (let aK = 0; aK <= QK.length; aK++) {
        const KK = QK.filter((KK => KK.top < WK + AK && KK.bottom > WK - pK - AK));
        if (0 === KK.length) break;
        WK = Math.min(...KK.map((KK => KK.top))) - AK
      }
      return WK === VK ? null : Math.ceil(XK - WK)
    }

    function WK(KK) {
      let {
        start: wK,
        end: iK,
        width: pK,
        zoneRight: AK
      } = KK;
      const XK = Math.max(0, Math.floor(iK - wK - pK));
      return null === AK ? 0 : Math.min(XK, Math.max(0, Math.ceil(AK + aK - wK)))
    }

    function UK(KK) {
      var wK;
      const iK = KK.querySelector(".JoystickZone"),
        pK = null === iK || void 0 === iK ? void 0 : iK.getBoundingClientRect();
      if (!iK || !pK || 0 === pK.width) return null;
      const aK = null === (wK = iK.parentElement) || void 0 === wK ? void 0 : wK.getBoundingClientRect();
      return aK && aK.width > 0 ? Math.min(pK.right, aK.left + aK.width * vK) : pK.right
    }
    const vK = .35;

    function sK(KK) {
      return Array.from(KK.children).filter((KK => !KK.classList.contains("HotBarRow")))
    }

    function jK(KK, wK, iK, pK) {
      let aK = KK;
      for (let AK = 0; AK < wK.length; AK++) {
        const KK = iK(aK),
          AK = wK.filter((wK => wK.left < KK.right && wK.right > KK.left && wK.top < KK.bottom && wK.bottom > KK.top));
        if (0 === AK.length) break;
        aK = pK(Math.min(...AK.map((KK => KK.top))))
      }
      return aK
    }

    function tK(KK) {
      return function(KK) {
        const wK = [],
          iK = (KK, pK) => {
            const aK = KK.getBoundingClientRect();
            if (aK.width > 0 && aK.height > 0) wK.push(KK);
            else if (pK < 2)
              for (const wK of Array.from(KK.children)) iK(wK, pK + 1)
          };
        for (const pK of KK) iK(pK, 0);
        return wK
      }(sK(KK).flatMap((KK => KK.classList.contains("AuraBarWrapper") ? [] : KK.classList.contains("BottomScreenStatBarList") ? Array.from(KK.children) : [KK]))).filter((KK => !KK.matches(RK)))
    }
    const RK = "[data-over-keys]",
      cK = 8;

    function PK(KK, wK, iK) {
      const pK = (KK.top + KK.bottom) / 2;
      let aK = KK.bottom;
      for (let XK = 0; XK <= wK.length; XK++) {
        const iK = aK - (KK.bottom - KK.top),
          AK = wK.filter((wK => wK.left < KK.right && wK.right > KK.left && wK.top < aK + cK && wK.bottom > iK));
        if (0 === AK.length) break;
        const XK = AK.reduce(((KK, wK) => wK.top < KK.top ? wK : KK));
        if (XK.top < pK && XK.bottom < KK.bottom) return 0;
        aK = XK.top - cK
      }
      const AK = Math.ceil(KK.bottom - aK);
      return KK.top - AK < iK ? 0 : AK
    }

    function uK(KK) {
      const wK = KK.querySelector(".BottomMiddleElements"),
        iK = wK ? Array.from(wK.querySelectorAll(RK)) : [];
      if (0 === iK.length || KK.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const aK = Array.from(KK.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(pK.d).filter((KK => null !== KK));
      for (const pK of iK) {
        const KK = pK.getBoundingClientRect(),
          wK = parseFloat(pK.style.getPropertyValue("--over-keys-lift")) || 0,
          iK = KK.width > 0 ? PK({
            left: KK.left,
            top: KK.top + wK,
            right: KK.right,
            bottom: KK.bottom + wK
          }, aK, 0) : 0;
        iK !== wK && (0 === iK ? pK.style.removeProperty("--over-keys-lift") : pK.style.setProperty("--over-keys-lift", `${iK}px`))
      }
    }

    function YK(KK, wK) {
      var iK;
      const pK = null === (iK = KK.querySelector(":scope > .AuraBarWrapper")) || void 0 === iK ? void 0 : iK.getBoundingClientRect();
      return (pK && pK.height > 0 ? pK.top : wK) - AK
    }
    const qK = ".BottomScreenMessage, [data-passing-over-row]";

    function gK(KK, wK, iK, pK, aK) {
      const AK = KK => KK.map((KK => KK.getBoundingClientRect())),
        XK = QK({
          ...iK,
          obstacles: AK(iK.obstacles.filter((KK => !KK.matches(qK))))
        }),
        VK = wK.ownerDocument.defaultView,
        rK = `${null===VK||void 0===VK?void 0:VK.innerWidth}x${null===VK||void 0===VK?void 0:VK.innerHeight}:${pK}:${Math.round(iK.rowTop)}`,
        WK = KK.get(wK),
        UK = (null === WK || void 0 === WK ? void 0 : WK.at) === rK ? (vK = WK.rise, sK = XK, null === vK ? sK : null === sK ? vK : Math.max(vK, sK)) : XK;
      var vK, sK;
      const jK = QK({
        ...iK,
        besideBottom: null === UK ? iK.besideBottom : iK.rowTop - UK,
        obstacles: AK(iK.obstacles)
      });
      return aK && KK.set(wK, {
        at: rK,
        rise: UK
      }), null !== jK && void 0 !== jK ? jK : UK
    }

    function IK(KK, wK, iK, pK) {
      var aK;
      return (null === wK || void 0 === wK ? void 0 : wK.shift) !== iK.shift && KK.style.setProperty(pK.shift, `${iK.shift}px`), (null === wK || void 0 === wK ? void 0 : wK.rise) !== iK.rise && LK(KK, pK.riseClass, pK.rise, iK.rise), (null !== (aK = null === wK || void 0 === wK ? void 0 : wK.shift) && void 0 !== aK ? aK : 0) !== iK.shift
    }

    function LK(KK, wK, iK, pK) {
      KK.classList.toggle(wK, null !== pK), null === pK ? KK.style.removeProperty(iK) : KK.style.setProperty(iK, `${pK}px`)
    }
  },
  8474: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK
    });
    var pK = iK(8465),
      aK = iK(5157),
      AK = iK(1388),
      XK = iK(8470);
    const VK = new WeakMap,
      rK = new WeakMap,
      QK = new WeakMap,
      WK = 1.9;

    function UK(KK) {
      vK(KK) && vK(KK)
    }

    function vK(KK) {
      var wK, iK, UK;
      const vK = KK.documentElement,
        sK = vK.classList;
      if (!sK.contains("TouchHotbar") || !sK.contains("TouchHotbarKeysAbove") || pK.q.some((KK => sK.contains(KK))) || !1 !== (null === (wK = KK.defaultView) || void 0 === wK || null === (iK = wK.matchMedia) || void 0 === iK ? void 0 : iK.call(wK, AK.f).matches)) return !1;
      const jK = KK.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        tK = null === jK || void 0 === jK ? void 0 : jK.closest(".BottomMiddleElements"),
        RK = null === jK || void 0 === jK ? void 0 : jK.parentElement,
        cK = null === RK || void 0 === RK ? void 0 : RK.querySelector(".HotBarGameItemsContainer");
      if (!jK || !tK || !RK || !cK || tK.classList.contains("TouchInventoryOpen") || jK.querySelector("[data-pressing]")) return !1;
      const PK = function(KK, wK) {
          const iK = KK.getBoundingClientRect();
          if (0 === iK.width) return null;
          const pK = [iK, ...Array.from(KK.children).filter((KK => {
            const iK = (0, XK.g)(KK);
            return null !== iK && !(0, XK.k)(wK, iK)
          })).map((KK => (0, XK.c)(KK))).filter((KK => KK.width > 0))];
          return {
            left: Math.min(...pK.map((KK => KK.left))),
            top: Math.min(...pK.map((KK => KK.top))),
            right: Math.max(...pK.map((KK => KK.right))),
            bottom: Math.max(...pK.map((KK => KK.bottom)))
          }
        }(jK, vK),
        uK = rK.get(tK),
        YK = {
          shift: 0,
          rise: null
        };
      let qK = 0;
      if (PK) {
        var gK;
        const wK = cK.getBoundingClientRect(),
          iK = PK.right - PK.left,
          AK = PK.bottom - PK.top;
        YK.shift = (0, pK.$)({
          start: wK.left,
          end: wK.right,
          width: iK,
          zoneRight: (0, pK.w)(KK)
        });
        const rK = RK.getBoundingClientRect().top,
          QK = (0, pK.s)(tK, rK),
          UK = (0, pK.I)(tK).filter((KK => !KK.classList.contains("BottomScreenMessage"))),
          sK = wK.left + YK.shift;
        if (YK.rise = (0, pK.A)(VK, tK, {
            left: sK,
            right: sK + iK,
            height: AK,
            rowTop: rK,
            besideBottom: QK,
            obstacles: UK
          }, `${Math.round(wK.left)}+${YK.shift}:${Math.round(iK)}x${Math.round(AK)}`, (null !== (gK = null === uK || void 0 === uK ? void 0 : uK.shift) && void 0 !== gK ? gK : 0) === YK.shift), (0, XK.k)(vK, "shop") || (0, XK.k)(vK, "bag")) {
          const wK = WK * (0, aK._)(KK),
            iK = null !== YK.rise ? rK - YK.rise : rK - pK.i - (jK.classList.contains("NoAuraBar") ? 0 : wK);
          qK = Math.round(rK - pK.i - wK - iK)
        }
      }
      return rK.set(tK, YK), (null !== (UK = QK.get(tK)) && void 0 !== UK ? UK : 0) !== qK && (0 === qK ? tK.style.removeProperty("--touch-keys-above-moved-drop") : tK.style.setProperty("--touch-keys-above-moved-drop", `${qK}px`), QK.set(tK, qK)), (0, pK.U)(tK, uK, YK, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8427: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => hK,
      i: () => gK
    });
    var pK = iK(8429),
      aK = iK(8438),
      AK = iK(1388),
      XK = iK(8465),
      VK = iK(8470);
    const rK = 6;
    var QK = iK(8474);
    const WK = 8,
      UK = 10,
      vK = 6.5;

    function sK(KK) {
      var wK, iK, pK, AK;
      const VK = KK.querySelector(".BottomMiddleElements"),
        rK = null === VK || void 0 === VK || null === (wK = VK.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === wK ? void 0 : wK.getBoundingClientRect();
      if (!VK || !rK || 0 === rK.width || VK.classList.contains("TouchInventoryOpen")) return;
      const QK = null === (iK = VK.querySelector(":scope > .AuraBarWrapper")) || void 0 === iK ? void 0 : iK.getBoundingClientRect(),
        sK = parseFloat(null !== (pK = null === (AK = KK.defaultView) || void 0 === AK ? void 0 : AK.getComputedStyle(KK.documentElement).fontSize) && void 0 !== pK ? pK : "") || 16,
        jK = [...(0, XK.I)(VK), ...Array.from(VK.querySelectorAll(XK.l)), ...Array.from(VK.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((KK => KK.classList.contains("TouchInventoryKey") ? (0, aK.d)(KK) : KK.getBoundingClientRect())).filter((KK => null !== KK && KK.right > KK.left && KK.bottom > KK.top)),
        tK = QK && QK.height > 0 ? null : function(KK) {
          let {
            slotsLeft: wK,
            slotsRight: iK,
            slotsTop: pK,
            reach: aK,
            minRoom: AK,
            boxes: XK
          } = KK, VK = iK + WK;
          for (const QK of XK) QK.left < iK && QK.right > wK && QK.top < pK && QK.bottom > pK - aK && (VK = Math.min(VK, QK.left));
          const rK = Math.floor(VK - WK - wK);
          return rK >= AK ? rK : null
        }({
          slotsLeft: rK.left,
          slotsRight: rK.right,
          slotsTop: rK.top,
          reach: vK * sK,
          minRoom: UK * sK,
          boxes: jK
        }),
        RK = null === tK ? "" : `${tK}px`;
      VK.style.getPropertyValue("--selected-name-room") !== RK && (0, XK.X)(VK, "NameOverSlots", "--selected-name-room", tK)
    }
    var jK = iK(8476);

    function tK(KK) {
      var wK, iK, pK, aK;
      let AK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wK => (0, XK.P)({
        ...KK,
        ...wK
      });
      if (KK.shopMoved) return {
        overSlots: !0,
        shift: (0, XK.$)({
          start: KK.slotsLeft,
          end: KK.slotsRight,
          width: KK.width,
          zoneRight: KK.zoneRight
        }),
        rise: null
      };
      const VK = null !== (wK = KK.endLift) && void 0 !== wK ? wK : 0,
        rK = Math.min(null !== (iK = KK.roomWidth) && void 0 !== iK ? iK : KK.width, KK.width),
        QK = Math.min(null !== (pK = KK.roomHeight) && void 0 !== pK ? pK : KK.height, KK.height),
        WK = VK > 0 || rK !== KK.width || QK !== KK.height,
        UK = {
          left: KK.endRight - rK,
          right: KK.endRight,
          height: QK,
          besideBottom: KK.endBottom,
          judge: WK
        },
        vK = function(KK, wK, iK, pK) {
          const aK = XK.e;
          return PK(KK, wK, iK, pK, KK.touchKeys, aK, (KK => ({
            left: wK.left - aK,
            top: KK - wK.height - aK,
            right: wK.right + aK,
            bottom: KK + aK
          })))
        }(KK, UK, AK(UK), AK);
      if (!WK) return {
        overSlots: !1,
        shift: 0,
        rise: RK(KK, cK(KK, UK, vK, AK))
      };
      const sK = KK.endBottom - VK,
        jK = null === vK ? sK : Math.min(sK, KK.rowTop - vK),
        tK = {
          left: KK.endRight - KK.width,
          right: KK.endRight,
          height: KK.height,
          besideBottom: jK
        },
        uK = jK === sK ? AK(tK) : null !== (aK = AK(tK)) && void 0 !== aK ? aK : Math.ceil(KK.rowTop - jK);
      return {
        overSlots: !1,
        shift: 0,
        rise: RK(KK, cK(KK, tK, uK, AK))
      }
    }

    function RK(KK, wK) {
      return null === wK ? null : Math.min(wK, Math.max(0, Math.floor(KK.rowTop - KK.height)))
    }

    function cK(KK, wK, iK, pK) {
      var aK;
      const AK = wK.right - Math.max(KK.width, uK);
      return PK(KK, wK, iK, pK, null !== (aK = KK.keyFaces) && void 0 !== aK ? aK : [], XK.i, (iK => ({
        left: AK,
        top: iK - Math.max(KK.height, uK),
        right: wK.right,
        bottom: iK
      })))
    }

    function PK(KK, wK, iK, pK, aK, AK, VK) {
      return (0, XK.Q)(iK, aK, (iK => VK(null === iK ? wK.besideBottom : KK.rowTop - iK)), (iK => {
        var aK;
        const XK = iK - AK;
        return null !== (aK = pK({
          ...wK,
          besideBottom: XK,
          judge: !0
        })) && void 0 !== aK ? aK : Math.ceil(KK.rowTop - XK)
      }))
    }
    const uK = 36,
      YK = new WeakMap,
      qK = new WeakMap;

    function gK(KK) {
      let {
        inGame: wK = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      IK(KK) && IK(KK), (0, QK.c)(KK), (0, jK.k)(KK), wK && (0, VK.i)(KK), (0, XK.E)(KK), sK(KK)
    }

    function IK(KK) {
      var wK, iK;
      const aK = KK.documentElement.classList,
        QK = (0, VK.k)(KK.documentElement, "shop"),
        WK = KK.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        UK = null === WK || void 0 === WK ? void 0 : WK.parentElement,
        vK = null === WK || void 0 === WK ? void 0 : WK.closest(".BottomMiddleElements"),
        sK = null === vK || void 0 === vK ? void 0 : vK.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!WK || !UK || !vK || !sK || vK.classList.contains("TouchInventoryOpen")) return !1;
      const jK = YK.get(vK);
      if (function(KK, wK) {
          var iK;
          return !(!KK.contains("TouchHotbar") || !KK.contains("TouchHotbarBagOnly")) && (XK.q.some((wK => KK.contains(wK))) || KK.contains("HudMove-shop") && !0 === (null === wK || void 0 === wK || null === (iK = wK.matchMedia) || void 0 === iK ? void 0 : iK.call(wK, AK.f).matches))
        }(aK, KK.defaultView)) return LK(vK, jK, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, XK.D)(aK) || QK && (null === (wK = KK.defaultView) || void 0 === wK || null === (iK = wK.matchMedia) || void 0 === iK || !iK.call(wK, AK.e).matches)) return !1;
      const RK = WK.getBoundingClientRect(),
        cK = function(KK) {
          const wK = KK.querySelector(".BagKey"),
            iK = wK.offsetHeight;
          if (0 === iK) return null;
          const pK = KK.getBoundingClientRect(),
            aK = Math.max(0, wK.getBoundingClientRect().height - iK);
          return {
            right: pK.right,
            bottom: pK.bottom - iK - rK,
            lift: aK
          }
        }(UK);
      if (0 === RK.width || null === cK) return !1;
      const PK = sK.getBoundingClientRect(),
        uK = UK.getBoundingClientRect().top,
        gK = (0, XK.I)(vK),
        IK = tK({
          slotsLeft: PK.left,
          slotsRight: PK.right,
          width: RK.width,
          height: RK.height,
          roomWidth: WK.offsetWidth || RK.width,
          roomHeight: WK.offsetHeight || RK.height,
          zoneRight: (0, XK.w)(KK),
          rowTop: uK,
          obstacles: [],
          endRight: cK.right,
          endBottom: cK.bottom,
          endLift: cK.lift,
          touchKeys: (0, pK.v)(KK.querySelectorAll(hK)),
          keyFaces: HK(KK),
          shopMoved: QK
        }, (KK => {
          var wK, iK;
          return (0, XK.A)(qK, vK, {
            ...KK,
            rowTop: uK,
            obstacles: gK
          }, `end ${Math.round(cK.bottom-KK.besideBottom)}:${Math.round(KK.right-KK.left)}x${Math.round(KK.height)}`, !(null !== (wK = KK.judge) && void 0 !== wK && wK) && !(null !== (iK = null === jK || void 0 === jK ? void 0 : jK.overSlots) && void 0 !== iK && iK))
        }));
      return LK(vK, jK, IK)
    }

    function LK(KK, wK, iK) {
      var pK;
      YK.set(KK, iK), (null === wK || void 0 === wK ? void 0 : wK.overSlots) !== iK.overSlots && KK.classList.toggle("ShopOverSlots", iK.overSlots);
      return (0, XK.U)(KK, wK, iK, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (pK = null === wK || void 0 === wK ? void 0 : wK.overSlots) && void 0 !== pK && pK) !== iK.overSlots
    }

    function HK(KK) {
      return Array.from(KK.querySelectorAll(hK)).flatMap((KK => {
        const wK = KK.firstElementChild ? (0, aK.b)(KK) : null;
        return wK && wK.right > wK.left && wK.bottom > wK.top ? [wK] : []
      }))
    }
    const hK = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8476: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => PK,
      f: () => uK,
      h: () => tK,
      j: () => RK,
      k: () => qK,
      o: () => YK
    });
    var pK = iK(8429),
      aK = iK(8465),
      AK = iK(8470),
      XK = iK(1388),
      VK = iK(7581),
      rK = iK(8389);
    const QK = 36;

    function WK(KK) {
      return {
        box: KK,
        gap: rK.b.minGap
      }
    }
    const UK = new WeakMap,
      vK = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function sK(KK, wK) {
      var iK;
      const pK = `${wK.x},${wK.y}`;
      if ((null !== (iK = UK.get(KK)) && void 0 !== iK ? iK : "0,0") !== pK) {
        UK.set(KK, pK);
        for (const [iK, aK] of [
            [vK[0], 0 === wK.x ? "" : `${wK.x}px`],
            [vK[1], 0 === wK.y ? "" : `${wK.y}px`],
            [vK[2], "0,0" === pK ? "" : "1"]
          ]) "" === aK ? KK.style.removeProperty(iK) : KK.style.setProperty(iK, aK)
      }
    }
    const jK = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      tK = ".LeftCentre",
      RK = `${tK} .CustomIcon`,
      cK = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      PK = ".InGameHeaderAndChat",
      uK = `${PK} > .Chat`;

    function YK(KK) {
      const {
        classList: wK,
        style: iK
      } = KK, pK = wK.contains("Resting") || wK.contains("AutorunHome");
      return [wK.contains("Resting"), pK, iK.display, iK.width, pK ? iK.transform : "" !== iK.transform].join("|")
    }

    function qK(KK) {
      var wK;
      const iK = KK.documentElement.classList,
        rK = KK.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        UK = null === rK || void 0 === rK ? void 0 : rK.closest(".BottomMiddleElements"),
        vK = null !== UK && void 0 !== UK ? UK : KK.querySelector(".BottomMiddleElements"),
        tK = KK.defaultView,
        PK = (0, AK.k)(KK.documentElement, "shop"),
        uK = (0, aK.D)(iK) && !PK;
      if (!rK || !UK || !tK || !iK.contains("TouchHotbar") || PK || !uK && (!iK.contains("TouchHotbarKeysAbove") || !0 !== (null === (wK = tK.matchMedia) || void 0 === wK ? void 0 : wK.call(tK, XK.f).matches)) || "hidden" === getComputedStyle(rK).visibility) return void(vK && sK(vK, {
        x: 0,
        y: 0
      }));
      if (rK.closest(".InventoryOpen") || KK.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const YK = function(KK, wK) {
        const iK = KK.querySelector(".JoystickZone .Joystick"),
          aK = null === iK || void 0 === iK ? void 0 : iK.closest(".JoystickZone");
        if (!iK || !aK) return null;
        const AK = iK.classList.contains("Resting"),
          XK = AK && KK.documentElement.classList.contains(VK.d),
          rK = function(KK) {
            let {
              resting: wK,
              shown: iK,
              placed: pK
            } = KK;
            return wK ? iK ? "drawn" : "none" : iK ? pK ? "hold" : "drawn" : "placeholder"
          }({
            resting: AK || iK.classList.contains("AutorunHome"),
            shown: !XK && "none" !== wK.getComputedStyle(iK).display,
            placed: "" !== iK.style.transform
          });
        if ("hold" === rK || "none" === rK) return "hold" === rK ? "hold" : null;
        const QK = aK.getBoundingClientRect();
        if (0 === QK.width || 0 === QK.height) return null;
        const WK = "drawn" === rK && (AK || iK.classList.contains("AutorunHome")) ? function(KK, wK) {
          const iK = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(KK.style.transform),
            pK = parseFloat(KK.style.width);
          if (!iK || !(pK > 0)) return null;
          const aK = wK.left + Number(iK[1]),
            AK = wK.top + Number(iK[2]);
          return {
            left: aK,
            top: AK,
            right: aK + pK,
            bottom: AK + pK
          }
        }(iK, QK) : null;
        if (WK) return WK;
        if ("drawn" === rK) {
          var UK;
          const KK = (null !== (UK = iK.querySelector(".JoystickBase")) && void 0 !== UK ? UK : iK).getBoundingClientRect();
          return KK.width > 0 ? (0, pK.i)(KK) : null
        }
        const vK = parseFloat(iK.style.width);
        if (!(vK > 0)) return null;
        const sK = QK.left + .15 * wK.innerWidth,
          jK = QK.top + .5 * wK.innerHeight;
        return {
          left: sK,
          top: jK,
          right: sK + vK,
          bottom: jK + vK
        }
      }(KK, tK);
      if ("hold" === YK) return;
      sK(UK, {
        x: 0,
        y: 0
      });
      const qK = (0, AK.c)(rK);
      if (0 === qK.width) return;
      const gK = {
          left: Math.min(qK.left, qK.right - QK),
          top: Math.min(qK.top, qK.bottom - QK),
          right: qK.right,
          bottom: qK.bottom
        },
        IK = KK.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        LK = IK && "hidden" !== getComputedStyle(IK).visibility ? (0, AK.c)(IK) : null,
        HK = LK && LK.width > 0 && LK.height > 0 ? [{
          left: LK.left,
          top: Math.min(LK.top, LK.bottom - QK),
          right: Math.max(LK.right, LK.left + QK),
          bottom: LK.bottom
        }] : [],
        hK = uK ? (0, aK.I)(UK) : [],
        NK = (0, pK.v)([...KK.querySelectorAll(jK), ...hK]),
        bK = {
          left: 0,
          top: 0,
          right: tK.innerWidth,
          bottom: tK.innerHeight
        };
      if (uK) return void sK(UK, function(KK, wK, iK, AK) {
        if (!wK || !(0, pK.l)(KK, (0, pK.A)(wK, aK.e), 0)) return {
          x: 0,
          y: 0
        };
        const XK = (0, aK.Q)(Math.floor(wK.top - aK.e - KK.bottom), AK, (wK => ({
          left: KK.left,
          top: KK.top + wK,
          right: KK.right,
          bottom: KK.bottom + wK
        })), (wK => Math.floor(wK - aK.e - KK.bottom)));
        return KK.top + XK >= iK.top ? {
          x: 0,
          y: XK
        } : {
          x: 0,
          y: 0
        }
      }(gK, YK, bK, HK.concat(NK)));
      var CK;
      sK(UK, function(KK, wK, iK, aK, AK) {
        var XK, VK, rK;
        const QK = wK.map((KK => {
            let {
              box: wK,
              gap: iK
            } = KK;
            return (0, pK.A)(wK, iK)
          })),
          WK = wK => ({
            left: KK.left + wK.x,
            top: KK.top + wK.y,
            right: KK.right + wK.x,
            bottom: KK.bottom + wK.y
          }),
          UK = (KK, wK) => !KK.some((KK => (0, pK.l)(WK(wK), KK, 0)));
        if (UK(QK, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const vK = QK.flatMap((wK => [{
            x: 0,
            y: wK.top - KK.bottom
          }, {
            x: 0,
            y: wK.bottom - KK.top
          }, {
            x: wK.left - KK.right,
            y: 0
          }, {
            x: wK.right - KK.left,
            y: 0
          }])).sort(((KK, wK) => Math.abs(KK.x) + Math.abs(KK.y) - (Math.abs(wK.x) + Math.abs(wK.y)))),
          sK = KK => {
            const wK = WK(KK);
            return wK.left >= iK.left && wK.top >= iK.top && wK.right <= iK.right && wK.bottom <= iK.bottom
          },
          jK = null !== (XK = null !== (VK = null !== (rK = vK.find((KK => UK(QK, KK) && sK(KK) && UK(aK, KK) && UK(AK, KK)))) && void 0 !== rK ? rK : vK.find((KK => UK(QK, KK) && sK(KK) && UK(aK, KK)))) && void 0 !== VK ? VK : vK.find(sK)) && void 0 !== XK ? XK : vK[0];
        return {
          x: Math.round(jK.x),
          y: Math.round(jK.y)
        }
      }(gK, (YK ? [(CK = YK, {
        box: CK,
        gap: aK.e
      })] : []).concat((0, pK.v)(KK.querySelectorAll(RK)).map(WK)), bK, HK, NK.concat((0, pK.v)(KK.querySelectorAll(cK)))))
    }
  },
  8478: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      g: () => sK,
      j: () => jK,
      n: () => uK
    });
    var pK = iK(59),
      aK = iK(26),
      AK = iK(7617),
      XK = iK(1135),
      VK = iK(1388),
      rK = iK(1966),
      QK = iK(5003),
      WK = iK(5068),
      UK = iK(5157);
    const vK = "--touch-hotbar-ends-spare";

    function sK(KK, wK) {
      return parseFloat(getComputedStyle(KK.documentElement).getPropertyValue(wK))
    }

    function jK(KK) {
      var wK, iK;
      if (sK(KK, vK) >= 0) return "ends";
      const pK = KK.defaultView;
      return (!0 === (null === pK || void 0 === pK || null === (wK = pK.matchMedia) || void 0 === wK ? void 0 : wK.call(pK, VK.e).matches) || !0 === (null === pK || void 0 === pK || null === (iK = pK.matchMedia) || void 0 === iK ? void 0 : iK.call(pK, VK.f).matches)) && !KK.documentElement.classList.contains(UK.o) && sK(KK, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, tK, , RK] = UK.P, cK = new WeakMap;

    function PK(KK) {
      var wK;
      const iK = AK.c.isHeld(),
        pK = (0, WK.t)(),
        rK = null !== (wK = cK.get(pK)) && void 0 !== wK ? wK : new Map,
        QK = function() {
          const {
            left: KK,
            right: wK
          } = aK.e.get("notchSize"), {
            style: iK,
            classList: pK
          } = document.documentElement;
          return [...(0, XK.d)(((KK, wK) => [KK, (0, VK.h)(KK, wK), (0, VK.q)(KK, wK)])), aK.e.get("isTouchScreen"), Math.min(KK, wK), Math.max(KK, wK), iK.getPropertyValue("--ui-size"), iK.getPropertyValue(RK), iK.getPropertyValue(tK), pK.contains(UK.o)].join("|")
        }(),
        PK = rK.get(QK);
      if (void 0 !== PK && ("ends" !== PK.place || PK.join === KK)) return PK.place;
      const uK = jK(document);
      return void 0 !== PK ? (PK.join = KK, iK || "bagOnly" !== uK || (PK.place = uK), PK.place) : (iK || Number.isNaN(sK(document, vK)) || cK.set(pK, rK.set(QK, {
        place: uK,
        join: KK
      })), uK)
    }

    function uK() {
      const KK = (0, XK.l)(((KK, wK) => `${KK}:${(0,VK.h)(KK,wK)?"portrait":"landscape"}`)),
        {
          left: wK,
          right: iK
        } = (0, aK.t)(["notchSize"]).notchSize,
        WK = (0, QK.p)(),
        [vK, sK] = (0, pK.useState)((() => PK(WK))),
        jK = (0, pK.useCallback)((() => {
          AK.c.heldHudSize() || sK(PK(WK))
        }), [WK]);
      return (0, pK.useLayoutEffect)(jK, [jK, KK, wK, iK]), (0, rK.f)(UK.g, jK), (0, pK.useEffect)((() => AK.c.onRelease(jK)), [jK]), vK
    }
  },
  8438: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      d: () => UK,
      e: () => tK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(8429),
      XK = iK(5157),
      VK = iK(8444),
      rK = iK(8453),
      QK = iK(7061);

    function WK(KK) {
      const wK = KK.getBoundingClientRect();
      return wK.width > 0 && wK.height > 0 ? (0, AK.i)(wK) : null
    }

    function UK(KK) {
      if (KK.classList.contains("TouchInventoryKey") && KK.classList.contains("Hidden")) return null;
      const wK = KK.ownerDocument.documentElement.classList,
        iK = KK.classList.contains("ShopKey") ? "HudHide-shop" : KK.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== iK && (wK.contains(iK) || wK.contains("HudHide-inventory")) ? null : WK(KK)
    }

    function vK(KK) {
      const wK = WK(KK),
        iK = KK.firstElementChild;
      if (null === wK) return null;
      const {
        x: pK,
        y: aK
      } = (0, AK.b)(wK), XK = iK.offsetWidth / 2, VK = iK.offsetHeight / 2;
      return {
        left: pK - XK,
        top: aK - VK,
        right: pK + XK,
        bottom: aK + VK
      }
    }
    const sK = `.TouchInventoryKey, .TouchSprintKey, ${XK.c}`;

    function jK(KK, wK) {
      const iK = wK.map((wK => {
        const iK = KK.ownerDocument.createElement("div");
        return iK.className = `TouchSlotProbe TouchSlot${wK}`, {
          slot: wK,
          probe: iK
        }
      }));
      KK.append(...iK.map((KK => {
        let {
          probe: wK
        } = KK;
        return wK
      })));
      try {
        const pK = iK.map((KK => {
          let {
            slot: wK,
            probe: iK
          } = KK;
          return {
            slot: wK,
            face: WK(iK)
          }
        }));
        if (pK.every((KK => {
            let {
              face: wK
            } = KK;
            return null === wK
          }))) return null;
        const aK = [...KK.querySelectorAll(":scope > .TouchKeyHit")].filter((KK => KK.classList.contains("BoostKey") || !wK.some((wK => KK.classList.contains(`TouchSlot${wK}`))))).map(vK),
          XK = [...KK.ownerDocument.querySelectorAll(sK)].map(UK);
        return function(KK, wK) {
          const iK = [...wK],
            pK = [],
            aK = [];
          for (const {
              face: VK,
              slot: QK
            }
            of KK) null !== VK && (iK.some((KK => (0, AK.l)(VK, KK, rK.b))) ? aK.push(QK) : (pK.push(QK), iK.push(VK)));
          const XK = [...pK, ...aK];
          return KK.map((KK => {
            let {
              slot: wK,
              face: iK
            } = KK;
            return null === iK ? wK : XK.shift()
          }))
        }(pK, [...aK, ...XK].filter((KK => null !== KK)))
      } finally {
        for (const {
            probe: KK
          }
          of iK) KK.remove()
      }
    }

    function tK(KK, wK) {
      const [iK, AK] = (0, pK.useState)((() => (0, VK.j)(KK)));
      return (0, pK.useLayoutEffect)((() => {
        var iK;
        const pK = wK.current;
        if (!pK) return;
        const rK = (0, VK.j)(KK),
          WK = () => {
            const KK = jK(pK, rK);
            AK((wK => {
              const iK = null !== KK && void 0 !== KK ? KK : wK.length === rK.length ? wK : rK;
              return iK.join() === wK.join() ? wK : iK
            }))
          };
        WK(), window.addEventListener("resize", WK);
        const UK = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(WK);
        null === UK || void 0 === UK || UK.observe(null !== (iK = pK.closest(".BottomRightElements")) && void 0 !== iK ? iK : pK);
        const vK = [(0, aK.o)(XK.g, WK), (0, aK.o)(QK.d, WK), (0, aK.o)(XK.z, WK)];
        return () => {
          window.removeEventListener("resize", WK), null === UK || void 0 === UK || UK.disconnect();
          for (const KK of vK) KK()
        }
      }), [KK, wK]), iK.length === (0, VK.j)(KK).length ? iK : (0, VK.j)(KK)
    }
  },
  8429: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => VK,
      B: () => WK,
      C: () => jK,
      E: () => UK,
      H: () => RK,
      I: () => AK,
      b: () => aK,
      f: () => QK,
      i: () => pK,
      j: () => cK,
      l: () => tK,
      p: () => vK,
      s: () => XK,
      v: () => rK,
      w: () => sK
    });
    const pK = KK => ({
      left: KK.left,
      top: KK.top,
      right: KK.right,
      bottom: KK.bottom
    });

    function aK(KK) {
      return {
        x: (KK.left + KK.right) / 2,
        y: (KK.top + KK.bottom) / 2
      }
    }

    function AK(KK) {
      return 0 === KK.length ? null : KK.reduce(((KK, wK) => ({
        left: Math.min(KK.left, wK.left),
        top: Math.min(KK.top, wK.top),
        right: Math.max(KK.right, wK.right),
        bottom: Math.max(KK.bottom, wK.bottom)
      })))
    }

    function XK(KK, wK) {
      const iK = Math.max(0, (wK - (KK.right - KK.left)) / 2),
        pK = Math.max(0, (wK - (KK.bottom - KK.top)) / 2);
      return {
        left: KK.left - iK,
        top: KK.top - pK,
        right: KK.right + iK,
        bottom: KK.bottom + pK
      }
    }

    function VK(KK, wK) {
      return {
        left: KK.left - wK,
        top: KK.top - wK,
        right: KK.right + wK,
        bottom: KK.bottom + wK
      }
    }

    function rK(KK) {
      return Array.from(KK).flatMap((KK => {
        const wK = KK.getBoundingClientRect();
        return wK.width > 0 && wK.height > 0 ? [pK(wK)] : []
      }))
    }

    function QK(KK, wK) {
      return wK.x >= KK.left && wK.x <= KK.right && wK.y >= KK.top && wK.y <= KK.bottom
    }

    function WK(KK, wK, iK) {
      let pK = null,
        AK = 1 / 0;
      for (const {
          id: aK,
          box: XK
        }
        of wK) {
        const wK = (XK.right - XK.left) * (XK.bottom - XK.top);
        QK(XK, KK) && wK < AK && (AK = wK, pK = aK)
      }
      if (null !== pK) return pK;
      let VK = 1 / 0;
      for (const {
          id: rK,
          box: WK
        }
        of wK) {
        if (!QK(XK(WK, iK), KK)) continue;
        const wK = aK(WK),
          AK = Math.hypot(KK.x - wK.x, KK.y - wK.y);
        AK < VK && (VK = AK, pK = rK)
      }
      return pK
    }

    function UK(KK, wK, iK) {
      return {
        left: iK.left,
        top: iK.top,
        right: KK - iK.right,
        bottom: wK - iK.bottom
      }
    }

    function vK(KK, wK, iK, pK) {
      const aK = (KK, wK, iK) => Math.max(Math.min(wK, 0), Math.min(Math.max(iK, 0), KK));
      return {
        x: aK(wK, pK.left - KK.left, pK.right - KK.right),
        y: aK(iK, pK.top - KK.top, pK.bottom - KK.bottom)
      }
    }

    function sK(KK, wK, iK, pK, aK) {
      const AK = KK.dx * pK + wK,
        XK = KK.dy * aK + iK,
        VK = KK => Math.max(-1, Math.min(1, KK));
      return {
        dx: VK(AK / pK),
        dy: VK(XK / aK)
      }
    }

    function jK(KK, wK, iK, pK) {
      return wK <= 0 || iK <= 0 ? 1 : Math.max(.05, Math.min(1, KK / wK, pK / iK))
    }

    function tK(KK, wK, iK) {
      return Math.min(KK.right, wK.right) - Math.max(KK.left, wK.left) > iK && Math.min(KK.bottom, wK.bottom) - Math.max(KK.top, wK.top) > iK
    }

    function RK(KK, wK) {
      const iK = (KK, wK, iK, pK) => wK - KK > pK - iK ? iK - KK > wK - pK ? pK - wK : iK - KK : KK < iK ? iK - KK : wK > pK ? pK - wK : 0;
      return {
        x: iK(KK.left, KK.right, wK.left, wK.right),
        y: iK(KK.top, KK.bottom, wK.top, wK.bottom)
      }
    }

    function cK(KK, wK, iK) {
      return tK(KK, {
        left: 0,
        top: 0,
        right: wK,
        bottom: iK
      }, 0)
    }
  },
  8460: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => cK,
      F: () => RK,
      I: () => tK,
      c: () => UK,
      g: () => hK,
      j: () => HK,
      l: () => vK,
      n: () => PK,
      o: () => jK,
      p: () => LK,
      t: () => bK,
      v: () => NK,
      z: () => sK
    });
    var pK = iK(8429),
      aK = iK(5068);
    const AK = {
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
        ...Object.fromEntries(aK.H.map((KK => [KK, "menu"])))
      },
      XK = {
        ...AK,
        ...Object.fromEntries(aK.U.map((KK => [KK, "menuRow"])))
      },
      VK = ["menuRow", "menuChat", "social"],
      rK = aK.B.filter((KK => !VK.includes(KK))),
      QK = rK.filter((KK => !(0, aK.P)(KK, !0) && "chat" !== KK && "quickChat" !== KK)).flatMap((KK => "menu" === KK ? ["menuRow", ...aK.U] : [KK])),
      WK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = wK ? XK : AK;
        return (wK ? QK : rK).filter((wK => iK[wK] === KK))
      },
      UK = new Set(WK("cluster")),
      vK = new Set(WK("inventory")),
      sK = KK => "inventory" === KK || vK.has(KK),
      jK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = (wK ? XK : AK)[KK];
        return void 0 === iK ? [] : [iK, ...jK(iK, wK)]
      },
      tK = function(KK) {
        return [KK, ...jK(KK, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      RK = (KK, wK, iK) => "bag" === KK && wK ? iK("inventory") ? ["inventory"] : iK("shop") ? [KK, "shop"] : [KK] : [KK],
      cK = (KK, wK, iK, aK) => {
        const AK = KK => {
          const AK = wK[KK],
            {
              x: XK,
              y: VK
            } = AK && aK(KK) ? (0, pK.H)(AK, iK) : {
              x: 0,
              y: 0
            };
          return AK && {
            left: AK.left + XK,
            top: AK.top + VK,
            right: AK.right + XK,
            bottom: AK.bottom + VK
          }
        };
        return KK.flatMap((KK => {
          const XK = wK[KK];
          if ("inventory" !== KK || !XK || XK.right - XK.left <= iK.right - iK.left && XK.bottom - XK.top <= iK.bottom - iK.top) return [KK];
          const [VK, rK] = [AK("shop"), AK("bag")];
          return VK && rK && !(0, pK.l)(VK, rK, 0) ? ["shop", "bag"].filter(aK) : [KK]
        }))
      },
      PK = new Map([
        ["cluster", UK],
        ["inventory", vK]
      ]),
      uK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: KK,
          label: `hudLayout:${KK}`,
          ...aK.A[KK],
          parent: (wK ? XK : AK)[KK]
        }
      },
      YK = ["cluster"],
      qK = KK => {
        const wK = KK ? XK : AK,
          iK = wK => [wK, ...WK(wK, KK).flatMap(iK)],
          pK = [...YK, ...(KK ? QK : rK).filter((KK => !YK.includes(KK) && !wK[KK]))];
        return pK.flatMap(iK).map((wK => uK(wK, KK)))
      },
      gK = qK(!1),
      IK = qK(!0),
      LK = KK => KK ? IK : gK,
      HK = Object.fromEntries(aK.B.map((KK => [KK, uK(KK)]))),
      hK = "data-hud-el";

    function NK(KK, wK, iK, pK) {
      const aK = iK(function(KK, wK) {
          return "attack" !== KK || wK ? HK[KK].label : "hudLayout:attackContext"
        }(KK, wK)),
        AK = pK[KK];
      return AK ? iK("hudLayout:slotWithKey", {
        slot: aK,
        key: AK
      }) : aK
    }

    function bK(KK, wK, iK, pK) {
      return KK.map((KK => NK(KK, wK, iK, pK))).join(", ")
    }
  },
  8444: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      g: () => aK,
      h: () => pK,
      j: () => AK,
      n: () => UK,
      o: () => rK,
      q: () => WK,
      s: () => QK,
      w: () => VK
    });
    const pK = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      aK = {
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

    function AK(KK) {
      return KK ? ["X"] : ["P", "X"]
    }
    const XK = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function VK(KK) {
      const wK = KK.querySelector(".InGameUi .TouchComponentsButtons");
      if (!wK) return XK;
      const iK = {},
        aK = {};
      for (const XK of pK) {
        const KK = wK.querySelector(`.TouchSlot${XK} > .TouchKey`);
        if (KK) {
          var AK, VK;
          iK[XK] = KK.cloneNode(!0);
          const wK = (null !== (AK = null === (VK = KK.querySelector(".TouchKeyLabel")) || void 0 === VK ? void 0 : VK.textContent) && void 0 !== AK ? AK : "").split(/\s+/).filter((KK => !/[\d\xd7]/.test(KK))).join(" ");
          wK && (aK[XK] = wK)
        }
      }
      const rK = wK => {
          const iK = KK.querySelector(`.InGameUi ${wK}`);
          return null !== iK && !iK.classList.contains("Hidden")
        },
        QK = [...KK.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((KK => KK.cloneNode(!0)));
      return {
        faces: Object.keys(iK).length > 0 ? iK : null,
        names: aK,
        shop: rK(".TouchInventoryKey.ShopKey"),
        bag: rK(".TouchInventoryKey.BagKey"),
        sprint: rK(".TouchSprintHit"),
        items: QK.length > 0 ? QK : null
      }
    }

    function rK(KK, wK) {
      const {
        faces: iK
      } = KK;
      return null === iK || pK.some((KK => aK[KK] === wK && void 0 !== iK[KK]))
    }

    function QK(KK, wK) {
      const iK = {};
      for (const pK of [...AK(wK), "G"]) {
        const wK = KK.names[pK];
        wK && (iK[aK[pK]] = wK)
      }
      return iK
    }

    function WK(KK, wK) {
      const {
        faces: iK
      } = KK;
      if (null === iK) return [];
      const pK = new Set(Object.keys(iK).map((KK => aK[KK])));
      return AK(wK).filter((KK => !pK.has(aK[KK])))
    }

    function UK(KK, wK) {
      KK.replaceChildren(...[...wK.childNodes].map((KK => KK.cloneNode(!0))))
    }
  },
  8453: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      d: () => WK
    });
    var pK = iK(8429),
      aK = iK(8460),
      AK = iK(5068),
      XK = iK(5142);
    const VK = 2,
      rK = new Set(["effects"]),
      QK = (KK, wK, iK, pK) => {
        const VK = (0, aK.o)(wK, pK).includes(KK) ? KK : (0, aK.o)(KK, pK).includes(wK) ? wK : null;
        if (null === VK || "joystick" === VK || "chat" === VK) return !1;
        const rK = VK === KK ? wK : KK;
        if ((0, AK.S)(VK)) return (0, XK.q)(rK, iK.hudElements[rK], pK);
        if ("hotbar" !== VK || !(0, aK.z)(rK)) return !0;
        if ((0, AK.N)(iK.hudElements[rK]) || (0, AK.N)(iK.hudElements.inventory)) return !1;
        return !(iK.hudLocked.includes(rK) || iK.hudLocked.includes("inventory")) || (0, AK.K)(iK.hudElements.hotbar)
      };

    function WK(KK, wK, iK) {
      let XK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const WK = KK => (0, aK.I)(KK, XK).some((KK => (0, AK.z)(iK.hudElements, KK)));
      if (WK(KK) || rK.has(KK)) return [];
      const UK = KK => {
          var wK, pK;
          return "shop" === KK && 1 !== (null !== (wK = null === (pK = iK.hudElements.bag) || void 0 === pK ? void 0 : pK[2]) && void 0 !== wK ? wK : 1) || (0, aK.I)(KK, XK).some((KK => void 0 !== iK.hudElements[KK]))
        },
        vK = aK.n.get(KK),
        sK = wK.filter((wK => {
          let {
            id: iK
          } = wK;
          return vK ? vK.has(iK) && !WK(iK) : iK === KK
        })),
        jK = new Set;
      for (const aK of wK) aK.id === KK || null !== vK && void 0 !== vK && vK.has(aK.id) || jK.has(aK.id) || WK(aK.id) || rK.has(aK.id) || sK.some((KK => {
        let {
          id: wK,
          box: AK
        } = KK;
        return !QK(wK, aK.id, iK, XK) && (UK(wK) || UK(aK.id)) && (0, pK.l)(AK, aK.box, VK)
      })) && jK.add(aK.id);
      return [...jK]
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