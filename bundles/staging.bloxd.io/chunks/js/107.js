export const id = 107;
export const ids = [107];
export const modules = {
  13038: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      f: () => HF,
      i: () => JF,
      k: () => rF
    });
    var EF = yF(6882),
      VF = yF(13002),
      UF = yF(4380);
    const ZF = [{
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
      pF = ".HotBarContainer.Touch .TouchInventoryKeys";

    function uF(FF) {
      return ZF.find((LF => FF.matches(LF.key)))
    }

    function HF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = uF(FF)) || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : null
    }

    function NF(FF) {
      const LF = FF.getBoundingClientRect(),
        yF = function(FF) {
          var LF;
          const yF = uF(FF),
            EF = null === (LF = FF.parentElement) || void 0 === LF ? void 0 : LF.style;
          return yF && EF ? {
            x: parseFloat(EF.getPropertyValue(yF.x)) || 0,
            y: parseFloat(EF.getPropertyValue(yF.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(FF);
      return {
        left: LF.left - yF.x,
        top: LF.top - yF.y,
        right: LF.right - yF.x,
        bottom: LF.bottom - yF.y,
        width: LF.width,
        height: LF.height,
        move: yF
      }
    }

    function rF(FF, LF) {
      return FF.classList.contains((0, UF.B)(LF))
    }

    function AF(FF, LF) {
      return ["hotbar", "inventory", LF].some((LF => FF.classList.contains((0, UF.B)(LF)) || "" !== FF.style.getPropertyValue((0, UF.I)(LF))))
    }

    function CF(FF) {
      return Math.abs(FF) < 1 ? 0 : Math.round(FF)
    }

    function JF(FF) {
      var LF, yF;
      let UF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(FF) {
        var LF;
        const yF = FF.defaultView;
        if (!yF || !FF.body) return null;
        let EF = GF.get(FF);
        null !== (LF = EF) && void 0 !== LF && LF.isConnected || (EF = FF.createElement("div"), EF.setAttribute("aria-hidden", "true"), EF.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", FF.body.appendChild(EF), GF.set(FF, EF));
        const VF = EF.getBoundingClientRect();
        if (VF.width <= 0 || VF.height <= 0) return null;
        return {
          top: VF.top,
          right: yF.innerWidth - VF.right,
          bottom: yF.innerHeight - VF.bottom,
          left: VF.left
        }
      }(FF);
      const uF = FF.querySelector(pF),
        HF = FF.defaultView;
      if (!uF || !HF || null === UF || uF.classList.contains("InventoryOpen") || uF.closest(".TouchInventoryOpen") || uF.querySelector("[data-pressing]")) return;
      const JF = EF.c.heldHudSize(),
        eF = (0, VF.J)(null !== (LF = null === JF || void 0 === JF ? void 0 : JF.width) && void 0 !== LF ? LF : HF.innerWidth, null !== (yF = null === JF || void 0 === JF ? void 0 : JF.height) && void 0 !== yF ? yF : HF.innerHeight, UF),
        bF = ZF.map((LF => {
          var yF;
          const EF = uF.querySelector(LF.key),
            VF = EF ? NF(EF) : null;
          return {
            vars: LF,
            was: null !== (yF = null === VF || void 0 === VF ? void 0 : VF.move) && void 0 !== yF ? yF : {
              x: 0,
              y: 0
            },
            box: VF && VF.width > 0 && VF.height > 0 ? VF : null,
            placed: AF(FF.documentElement, LF.id),
            ownMove: rF(FF.documentElement, LF.id)
          }
        })),
        [vF, QF] = bF,
        MF = vF.box && QF.box && !vF.ownMove && !QF.ownMove && (vF.placed || QF.placed) && vF.box.left < QF.box.right && QF.box.left < vF.box.right ? (0, VF.Q)([vF.box, QF.box]) : null;
      for (const {
          vars: EF,
          was: ZF,
          box: pF,
          placed: NF
        }
        of bF) {
        let FF = {
          x: 0,
          y: 0
        };
        if (NF && !pF) continue;
        const LF = null !== MF && void 0 !== MF ? MF : NF ? pF : null;
        if (LF) {
          const yF = (0, VF.M)(LF, eF);
          FF = {
            x: CF(yF.x),
            y: CF(yF.y)
          }
        }
        FF.x === ZF.x && FF.y === ZF.y || (0 === FF.x && 0 === FF.y ? (uF.style.removeProperty(EF.x), uF.style.removeProperty(EF.y), EF.on && uF.style.removeProperty(EF.on)) : (uF.style.setProperty(EF.x, `${FF.x}px`), uF.style.setProperty(EF.y, `${FF.y}px`), EF.on && uF.style.setProperty(EF.on, "1")))
      }
    }
    const GF = new WeakMap
  },
  13031: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => CF,
      C: () => HF,
      E: () => JF,
      H: () => RF,
      J: () => qF,
      L: () => NF,
      e: () => VF,
      g: () => UF,
      k: () => eF,
      l: () => pF,
      p: () => ZF,
      q: () => MF,
      r: () => rF,
      s: () => aF,
      t: () => uF,
      w: () => QF,
      x: () => GF
    });
    var EF = yF(13034);
    const VF = 6,
      UF = 4,
      ZF = ["HudMove-inventory", "HudLocked-inventory"],
      pF = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function uF(FF) {
      return FF.contains("TouchHotbar") && !FF.contains("TouchHotbarKeysAbove") && !ZF.some((LF => FF.contains(LF)))
    }

    function HF(FF) {
      let {
        left: LF,
        right: yF,
        height: EF,
        rowTop: ZF,
        besideBottom: pF,
        obstacles: uF
      } = FF;
      const HF = uF.filter((FF => FF.left < yF + VF && FF.right > LF - VF));
      let NF = pF;
      for (let VF = 0; VF <= HF.length; VF++) {
        const FF = HF.filter((FF => FF.top < NF + UF && FF.bottom > NF - EF - UF));
        if (0 === FF.length) break;
        NF = Math.min(...FF.map((FF => FF.top))) - UF
      }
      return NF === pF ? null : Math.ceil(ZF - NF)
    }

    function NF(FF) {
      let {
        start: LF,
        end: yF,
        width: EF,
        zoneRight: UF
      } = FF;
      const ZF = Math.max(0, Math.floor(yF - LF - EF));
      return null === UF ? 0 : Math.min(ZF, Math.max(0, Math.ceil(UF + VF - LF)))
    }

    function rF(FF) {
      var LF;
      const yF = FF.querySelector(".JoystickZone"),
        EF = null === yF || void 0 === yF ? void 0 : yF.getBoundingClientRect();
      if (!yF || !EF || 0 === EF.width) return null;
      const VF = null === (LF = yF.parentElement) || void 0 === LF ? void 0 : LF.getBoundingClientRect();
      return VF && VF.width > 0 ? Math.min(EF.right, VF.left + VF.width * AF) : EF.right
    }
    const AF = .35;

    function CF(FF) {
      return Array.from(FF.children).filter((FF => !FF.classList.contains("HotBarRow")))
    }

    function JF(FF, LF, yF, EF) {
      let VF = FF;
      for (let UF = 0; UF < LF.length; UF++) {
        const FF = yF(VF),
          UF = LF.filter((LF => LF.left < FF.right && LF.right > FF.left && LF.top < FF.bottom && LF.bottom > FF.top));
        if (0 === UF.length) break;
        VF = EF(Math.min(...UF.map((FF => FF.top))))
      }
      return VF
    }

    function GF(FF) {
      return function(FF) {
        const LF = [],
          yF = (FF, EF) => {
            const VF = FF.getBoundingClientRect();
            if (VF.width > 0 && VF.height > 0) LF.push(FF);
            else if (EF < 2)
              for (const LF of Array.from(FF.children)) yF(LF, EF + 1)
          };
        for (const EF of FF) yF(EF, 0);
        return LF
      }(CF(FF).flatMap((FF => FF.classList.contains("AuraBarWrapper") ? [] : FF.classList.contains("BottomScreenStatBarList") ? Array.from(FF.children) : [FF]))).filter((FF => !FF.matches(eF)))
    }
    const eF = "[data-over-keys]",
      bF = 8;

    function vF(FF, LF, yF) {
      const EF = (FF.top + FF.bottom) / 2;
      let VF = FF.bottom;
      for (let ZF = 0; ZF <= LF.length; ZF++) {
        const yF = VF - (FF.bottom - FF.top),
          UF = LF.filter((LF => LF.left < FF.right && LF.right > FF.left && LF.top < VF + bF && LF.bottom > yF));
        if (0 === UF.length) break;
        const ZF = UF.reduce(((FF, LF) => LF.top < FF.top ? LF : FF));
        if (ZF.top < EF && ZF.bottom < FF.bottom) return 0;
        VF = ZF.top - bF
      }
      const UF = Math.ceil(FF.bottom - VF);
      return FF.top - UF < yF ? 0 : UF
    }

    function QF(FF) {
      const LF = FF.querySelector(".BottomMiddleElements"),
        yF = LF ? Array.from(LF.querySelectorAll(eF)) : [];
      if (0 === yF.length || FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const VF = Array.from(FF.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(EF.e).filter((FF => null !== FF));
      for (const EF of yF) {
        const FF = EF.getBoundingClientRect(),
          LF = parseFloat(EF.style.getPropertyValue("--over-keys-lift")) || 0,
          yF = FF.width > 0 ? vF({
            left: FF.left,
            top: FF.top + LF,
            right: FF.right,
            bottom: FF.bottom + LF
          }, VF, 0) : 0;
        yF !== LF && (0 === yF ? EF.style.removeProperty("--over-keys-lift") : EF.style.setProperty("--over-keys-lift", `${yF}px`))
      }
    }

    function MF(FF, LF) {
      var yF;
      const EF = null === (yF = FF.querySelector(":scope > .AuraBarWrapper")) || void 0 === yF ? void 0 : yF.getBoundingClientRect();
      return (EF && EF.height > 0 ? EF.top : LF) - UF
    }
    const wF = ".BottomScreenMessage, [data-passing-over-row]";

    function aF(FF, LF, yF, EF, VF) {
      const UF = FF => FF.map((FF => FF.getBoundingClientRect())),
        ZF = HF({
          ...yF,
          obstacles: UF(yF.obstacles.filter((FF => !FF.matches(wF))))
        }),
        pF = LF.ownerDocument.defaultView,
        uF = `${null===pF||void 0===pF?void 0:pF.innerWidth}x${null===pF||void 0===pF?void 0:pF.innerHeight}:${EF}:${Math.round(yF.rowTop)}`,
        NF = FF.get(LF),
        rF = (null === NF || void 0 === NF ? void 0 : NF.at) === uF ? (AF = NF.rise, CF = ZF, null === AF ? CF : null === CF ? AF : Math.max(AF, CF)) : ZF;
      var AF, CF;
      const JF = HF({
        ...yF,
        besideBottom: null === rF ? yF.besideBottom : yF.rowTop - rF,
        obstacles: UF(yF.obstacles)
      });
      return VF && FF.set(LF, {
        at: uF,
        rise: rF
      }), null !== JF && void 0 !== JF ? JF : rF
    }

    function RF(FF, LF, yF, EF) {
      var VF;
      return (null === LF || void 0 === LF ? void 0 : LF.shift) !== yF.shift && FF.style.setProperty(EF.shift, `${yF.shift}px`), (null === LF || void 0 === LF ? void 0 : LF.rise) !== yF.rise && qF(FF, EF.riseClass, EF.rise, yF.rise), (null !== (VF = null === LF || void 0 === LF ? void 0 : LF.shift) && void 0 !== VF ? VF : 0) !== yF.shift
    }

    function qF(FF, LF, yF, EF) {
      FF.classList.toggle(LF, null !== EF), null === EF ? FF.style.removeProperty(yF) : FF.style.setProperty(yF, `${EF}px`)
    }
  },
  13027: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF
    });
    var EF = yF(13031),
      VF = yF(4380),
      UF = yF(1368),
      ZF = yF(13038);
    const pF = new WeakMap,
      uF = new WeakMap,
      HF = new WeakMap,
      NF = 1.9;

    function rF(FF) {
      AF(FF) && AF(FF)
    }

    function AF(FF) {
      var LF, yF, rF;
      const AF = FF.documentElement,
        CF = AF.classList;
      if (!CF.contains("TouchHotbar") || !CF.contains("TouchHotbarKeysAbove") || EF.p.some((FF => CF.contains(FF))) || !1 !== (null === (LF = FF.defaultView) || void 0 === LF || null === (yF = LF.matchMedia) || void 0 === yF ? void 0 : yF.call(LF, UF.i).matches)) return !1;
      const JF = FF.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        GF = null === JF || void 0 === JF ? void 0 : JF.closest(".BottomMiddleElements"),
        eF = null === JF || void 0 === JF ? void 0 : JF.parentElement,
        bF = null === eF || void 0 === eF ? void 0 : eF.querySelector(".HotBarGameItemsContainer");
      if (!JF || !GF || !eF || !bF || GF.classList.contains("TouchInventoryOpen") || JF.querySelector("[data-pressing]")) return !1;
      const vF = function(FF, LF) {
          const yF = FF.getBoundingClientRect();
          if (0 === yF.width) return null;
          const EF = [yF, ...Array.from(FF.children).filter((FF => {
            const yF = (0, ZF.f)(FF);
            return null !== yF && !(0, ZF.k)(LF, yF)
          })).map((FF => (0, ZF.c)(FF))).filter((FF => FF.width > 0))];
          return {
            left: Math.min(...EF.map((FF => FF.left))),
            top: Math.min(...EF.map((FF => FF.top))),
            right: Math.max(...EF.map((FF => FF.right))),
            bottom: Math.max(...EF.map((FF => FF.bottom)))
          }
        }(JF, AF),
        QF = uF.get(GF),
        MF = {
          shift: 0,
          rise: null
        };
      let wF = 0;
      if (vF) {
        var aF;
        const LF = bF.getBoundingClientRect(),
          yF = vF.right - vF.left,
          UF = vF.bottom - vF.top;
        MF.shift = (0, EF.L)({
          start: LF.left,
          end: LF.right,
          width: yF,
          zoneRight: (0, EF.r)(FF)
        });
        const uF = eF.getBoundingClientRect().top,
          HF = (0, EF.q)(GF, uF),
          rF = (0, EF.x)(GF).filter((FF => !FF.classList.contains("BottomScreenMessage"))),
          CF = LF.left + MF.shift;
        if (MF.rise = (0, EF.s)(pF, GF, {
            left: CF,
            right: CF + yF,
            height: UF,
            rowTop: uF,
            besideBottom: HF,
            obstacles: rF
          }, `${Math.round(LF.left)}+${MF.shift}:${Math.round(yF)}x${Math.round(UF)}`, (null !== (aF = null === QF || void 0 === QF ? void 0 : QF.shift) && void 0 !== aF ? aF : 0) === MF.shift), (0, ZF.k)(AF, "shop") || (0, ZF.k)(AF, "bag")) {
          const LF = NF * (0, VF.O)(FF),
            yF = null !== MF.rise ? uF - MF.rise : uF - EF.g - (JF.classList.contains("NoAuraBar") ? 0 : LF);
          wF = Math.round(uF - EF.g - LF - yF)
        }
      }
      return uF.set(GF, MF), (null !== (rF = HF.get(GF)) && void 0 !== rF ? rF : 0) !== wF && (0 === wF ? GF.style.removeProperty("--touch-keys-above-moved-drop") : GF.style.setProperty("--touch-keys-above-moved-drop", `${wF}px`), HF.set(GF, wF)), (0, EF.H)(GF, QF, MF, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  13043: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => aF
    });
    var EF = yF(13002),
      VF = yF(13034),
      UF = yF(1368),
      ZF = yF(13031),
      pF = yF(13038);
    const uF = 6;
    var HF = yF(13027);
    const NF = 8,
      rF = 10,
      AF = 6.5;

    function CF(FF) {
      var LF, yF, EF, UF;
      const pF = FF.querySelector(".BottomMiddleElements"),
        uF = null === pF || void 0 === pF || null === (LF = pF.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === LF ? void 0 : LF.getBoundingClientRect();
      if (!pF || !uF || 0 === uF.width || pF.classList.contains("TouchInventoryOpen")) return;
      const HF = null === (yF = pF.querySelector(":scope > .AuraBarWrapper")) || void 0 === yF ? void 0 : yF.getBoundingClientRect(),
        CF = parseFloat(null !== (EF = null === (UF = FF.defaultView) || void 0 === UF ? void 0 : UF.getComputedStyle(FF.documentElement).fontSize) && void 0 !== EF ? EF : "") || 16,
        JF = [...(0, ZF.x)(pF), ...Array.from(pF.querySelectorAll(ZF.k)), ...Array.from(pF.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((FF => FF.classList.contains("TouchInventoryKey") ? (0, VF.e)(FF) : FF.getBoundingClientRect())).filter((FF => null !== FF && FF.right > FF.left && FF.bottom > FF.top)),
        GF = HF && HF.height > 0 ? null : function(FF) {
          let {
            slotsLeft: LF,
            slotsRight: yF,
            slotsTop: EF,
            reach: VF,
            minRoom: UF,
            boxes: ZF
          } = FF, pF = yF + NF;
          for (const HF of ZF) HF.left < yF && HF.right > LF && HF.top < EF && HF.bottom > EF - VF && (pF = Math.min(pF, HF.left));
          const uF = Math.floor(pF - NF - LF);
          return uF >= UF ? uF : null
        }({
          slotsLeft: uF.left,
          slotsRight: uF.right,
          slotsTop: uF.top,
          reach: AF * CF,
          minRoom: rF * CF,
          boxes: JF
        }),
        eF = null === GF ? "" : `${GF}px`;
      pF.style.getPropertyValue("--selected-name-room") !== eF && (0, ZF.J)(pF, "NameOverSlots", "--selected-name-room", GF)
    }
    var JF = yF(13046);

    function GF(FF) {
      var LF, yF, EF, VF;
      let UF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LF => (0, ZF.C)({
        ...FF,
        ...LF
      });
      if (FF.shopMoved) return {
        overSlots: !0,
        shift: (0, ZF.L)({
          start: FF.slotsLeft,
          end: FF.slotsRight,
          width: FF.width,
          zoneRight: FF.zoneRight
        }),
        rise: null
      };
      const pF = null !== (LF = FF.endLift) && void 0 !== LF ? LF : 0,
        uF = Math.min(null !== (yF = FF.roomWidth) && void 0 !== yF ? yF : FF.width, FF.width),
        HF = Math.min(null !== (EF = FF.roomHeight) && void 0 !== EF ? EF : FF.height, FF.height),
        NF = pF > 0 || uF !== FF.width || HF !== FF.height,
        rF = {
          left: FF.endRight - uF,
          right: FF.endRight,
          height: HF,
          besideBottom: FF.endBottom,
          judge: NF
        },
        AF = function(FF, LF, yF, EF) {
          const VF = ZF.e;
          return vF(FF, LF, yF, EF, FF.touchKeys, VF, (FF => ({
            left: LF.left - VF,
            top: FF - LF.height - VF,
            right: LF.right + VF,
            bottom: FF + VF
          })))
        }(FF, rF, UF(rF), UF);
      if (!NF) return {
        overSlots: !1,
        shift: 0,
        rise: eF(FF, bF(FF, rF, AF, UF))
      };
      const CF = FF.endBottom - pF,
        JF = null === AF ? CF : Math.min(CF, FF.rowTop - AF),
        GF = {
          left: FF.endRight - FF.width,
          right: FF.endRight,
          height: FF.height,
          besideBottom: JF
        },
        QF = JF === CF ? UF(GF) : null !== (VF = UF(GF)) && void 0 !== VF ? VF : Math.ceil(FF.rowTop - JF);
      return {
        overSlots: !1,
        shift: 0,
        rise: eF(FF, bF(FF, GF, QF, UF))
      }
    }

    function eF(FF, LF) {
      return null === LF ? null : Math.min(LF, Math.max(0, Math.floor(FF.rowTop - FF.height)))
    }

    function bF(FF, LF, yF, EF) {
      var VF;
      const UF = LF.right - Math.max(FF.width, QF);
      return vF(FF, LF, yF, EF, null !== (VF = FF.keyFaces) && void 0 !== VF ? VF : [], ZF.g, (yF => ({
        left: UF,
        top: yF - Math.max(FF.height, QF),
        right: LF.right,
        bottom: yF
      })))
    }

    function vF(FF, LF, yF, EF, VF, UF, pF) {
      return (0, ZF.E)(yF, VF, (yF => pF(null === yF ? LF.besideBottom : FF.rowTop - yF)), (yF => {
        var VF;
        const ZF = yF - UF;
        return null !== (VF = EF({
          ...LF,
          besideBottom: ZF,
          judge: !0
        })) && void 0 !== VF ? VF : Math.ceil(FF.rowTop - ZF)
      }))
    }
    const QF = 36,
      MF = new WeakMap,
      wF = new WeakMap;

    function aF(FF) {
      let {
        inGame: LF = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      RF(FF) && RF(FF), (0, HF.d)(FF), (0, JF.j)(FF), LF && (0, pF.i)(FF), (0, ZF.w)(FF), CF(FF)
    }

    function RF(FF) {
      var LF, yF;
      const VF = FF.documentElement.classList,
        HF = (0, pF.k)(FF.documentElement, "shop"),
        NF = FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        rF = null === NF || void 0 === NF ? void 0 : NF.parentElement,
        AF = null === NF || void 0 === NF ? void 0 : NF.closest(".BottomMiddleElements"),
        CF = null === AF || void 0 === AF ? void 0 : AF.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!NF || !rF || !AF || !CF || AF.classList.contains("TouchInventoryOpen")) return !1;
      const JF = MF.get(AF);
      if (function(FF, LF) {
          var yF;
          return !(!FF.contains("TouchHotbar") || !FF.contains("TouchHotbarBagOnly")) && (ZF.p.some((LF => FF.contains(LF))) || FF.contains("HudMove-shop") && !0 === (null === LF || void 0 === LF || null === (yF = LF.matchMedia) || void 0 === yF ? void 0 : yF.call(LF, UF.i).matches))
        }(VF, FF.defaultView)) return qF(AF, JF, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, ZF.t)(VF) || HF && (null === (LF = FF.defaultView) || void 0 === LF || null === (yF = LF.matchMedia) || void 0 === yF || !yF.call(LF, UF.e).matches)) return !1;
      const eF = NF.getBoundingClientRect(),
        bF = function(FF) {
          const LF = FF.querySelector(".BagKey"),
            yF = LF.offsetHeight;
          if (0 === yF) return null;
          const EF = FF.getBoundingClientRect(),
            VF = Math.max(0, LF.getBoundingClientRect().height - yF);
          return {
            right: EF.right,
            bottom: EF.bottom - yF - uF,
            lift: VF
          }
        }(rF);
      if (0 === eF.width || null === bF) return !1;
      const vF = CF.getBoundingClientRect(),
        QF = rF.getBoundingClientRect().top,
        aF = (0, ZF.x)(AF),
        RF = GF({
          slotsLeft: vF.left,
          slotsRight: vF.right,
          width: eF.width,
          height: eF.height,
          roomWidth: NF.offsetWidth || eF.width,
          roomHeight: NF.offsetHeight || eF.height,
          zoneRight: (0, ZF.r)(FF),
          rowTop: QF,
          obstacles: [],
          endRight: bF.right,
          endBottom: bF.bottom,
          endLift: bF.lift,
          touchKeys: (0, EF.u)(FF.querySelectorAll(fF)),
          keyFaces: gF(FF),
          shopMoved: HF
        }, (FF => {
          var LF, yF;
          return (0, ZF.s)(wF, AF, {
            ...FF,
            rowTop: QF,
            obstacles: aF
          }, `end ${Math.round(bF.bottom-FF.besideBottom)}:${Math.round(FF.right-FF.left)}x${Math.round(FF.height)}`, !(null !== (LF = FF.judge) && void 0 !== LF && LF) && !(null !== (yF = null === JF || void 0 === JF ? void 0 : JF.overSlots) && void 0 !== yF && yF))
        }));
      return qF(AF, JF, RF)
    }

    function qF(FF, LF, yF) {
      var EF;
      MF.set(FF, yF), (null === LF || void 0 === LF ? void 0 : LF.overSlots) !== yF.overSlots && FF.classList.toggle("ShopOverSlots", yF.overSlots);
      return (0, ZF.H)(FF, LF, yF, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (EF = null === LF || void 0 === LF ? void 0 : LF.overSlots) && void 0 !== EF && EF) !== yF.overSlots
    }

    function gF(FF) {
      return Array.from(FF.querySelectorAll(fF)).flatMap((FF => {
        const LF = FF.firstElementChild ? (0, VF.c)(FF) : null;
        return LF && LF.right > LF.left && LF.bottom > LF.top ? [LF] : []
      }))
    }
    const fF = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  13046: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => vF,
      d: () => QF,
      f: () => GF,
      g: () => eF,
      j: () => wF,
      m: () => MF
    });
    var EF = yF(13002),
      VF = yF(13031),
      UF = yF(13038),
      ZF = yF(1368),
      pF = yF(6860),
      uF = yF(7620);
    const HF = 36;

    function NF(FF) {
      return {
        box: FF,
        gap: uF.c.minGap
      }
    }
    const rF = new WeakMap,
      AF = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function CF(FF, LF) {
      var yF;
      const EF = `${LF.x},${LF.y}`;
      if ((null !== (yF = rF.get(FF)) && void 0 !== yF ? yF : "0,0") !== EF) {
        rF.set(FF, EF);
        for (const [yF, VF] of [
            [AF[0], 0 === LF.x ? "" : `${LF.x}px`],
            [AF[1], 0 === LF.y ? "" : `${LF.y}px`],
            [AF[2], "0,0" === EF ? "" : "1"]
          ]) "" === VF ? FF.style.removeProperty(yF) : FF.style.setProperty(yF, VF)
      }
    }
    const JF = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      GF = ".LeftCentre",
      eF = `${GF} .CustomIcon`,
      bF = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      vF = ".InGameHeaderAndChat",
      QF = `${vF} > .Chat`;

    function MF(FF) {
      const {
        classList: LF,
        style: yF
      } = FF, EF = LF.contains("Resting") || LF.contains("AutorunHome");
      return [LF.contains("Resting"), EF, yF.display, yF.width, EF ? yF.transform : "" !== yF.transform].join("|")
    }

    function wF(FF) {
      var LF;
      const yF = FF.documentElement.classList,
        uF = FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        rF = null === uF || void 0 === uF ? void 0 : uF.closest(".BottomMiddleElements"),
        AF = null !== rF && void 0 !== rF ? rF : FF.querySelector(".BottomMiddleElements"),
        GF = FF.defaultView,
        vF = (0, UF.k)(FF.documentElement, "shop"),
        QF = (0, VF.t)(yF) && !vF;
      if (!uF || !rF || !GF || !yF.contains("TouchHotbar") || vF || !QF && (!yF.contains("TouchHotbarKeysAbove") || !0 !== (null === (LF = GF.matchMedia) || void 0 === LF ? void 0 : LF.call(GF, ZF.i).matches)) || "hidden" === getComputedStyle(uF).visibility) return void(AF && CF(AF, {
        x: 0,
        y: 0
      }));
      if (uF.closest(".InventoryOpen") || FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const MF = function(FF, LF) {
        const yF = FF.querySelector(".JoystickZone .Joystick"),
          VF = null === yF || void 0 === yF ? void 0 : yF.closest(".JoystickZone");
        if (!yF || !VF) return null;
        const UF = yF.classList.contains("Resting"),
          ZF = UF && FF.documentElement.classList.contains(pF.d),
          uF = function(FF) {
            let {
              resting: LF,
              shown: yF,
              placed: EF
            } = FF;
            return LF ? yF ? "drawn" : "none" : yF ? EF ? "hold" : "drawn" : "placeholder"
          }({
            resting: UF || yF.classList.contains("AutorunHome"),
            shown: !ZF && "none" !== LF.getComputedStyle(yF).display,
            placed: "" !== yF.style.transform
          });
        if ("hold" === uF || "none" === uF) return "hold" === uF ? "hold" : null;
        const HF = VF.getBoundingClientRect();
        if (0 === HF.width || 0 === HF.height) return null;
        const NF = "drawn" === uF && (UF || yF.classList.contains("AutorunHome")) ? function(FF, LF) {
          const yF = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(FF.style.transform),
            EF = parseFloat(FF.style.width);
          if (!yF || !(EF > 0)) return null;
          const VF = LF.left + Number(yF[1]),
            UF = LF.top + Number(yF[2]);
          return {
            left: VF,
            top: UF,
            right: VF + EF,
            bottom: UF + EF
          }
        }(yF, HF) : null;
        if (NF) return NF;
        if ("drawn" === uF) {
          var rF;
          const FF = (null !== (rF = yF.querySelector(".JoystickBase")) && void 0 !== rF ? rF : yF).getBoundingClientRect();
          return FF.width > 0 ? (0, EF.h)(FF) : null
        }
        const AF = parseFloat(yF.style.width);
        if (!(AF > 0)) return null;
        const CF = HF.left + .15 * LF.innerWidth,
          JF = HF.top + .5 * LF.innerHeight;
        return {
          left: CF,
          top: JF,
          right: CF + AF,
          bottom: JF + AF
        }
      }(FF, GF);
      if ("hold" === MF) return;
      CF(rF, {
        x: 0,
        y: 0
      });
      const wF = (0, UF.c)(uF);
      if (0 === wF.width) return;
      const aF = {
          left: Math.min(wF.left, wF.right - HF),
          top: Math.min(wF.top, wF.bottom - HF),
          right: wF.right,
          bottom: wF.bottom
        },
        RF = FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        qF = RF && "hidden" !== getComputedStyle(RF).visibility ? (0, UF.c)(RF) : null,
        gF = qF && qF.width > 0 && qF.height > 0 ? [{
          left: qF.left,
          top: Math.min(qF.top, qF.bottom - HF),
          right: Math.max(qF.right, qF.left + HF),
          bottom: qF.bottom
        }] : [],
        fF = QF ? (0, VF.x)(rF) : [],
        tF = (0, EF.u)([...FF.querySelectorAll(JF), ...fF]),
        XF = {
          left: 0,
          top: 0,
          right: GF.innerWidth,
          bottom: GF.innerHeight
        };
      if (QF) return void CF(rF, function(FF, LF, yF, UF) {
        if (!LF || !(0, EF.m)(FF, (0, EF.A)(LF, VF.e), 0)) return {
          x: 0,
          y: 0
        };
        const ZF = (0, VF.E)(Math.floor(LF.top - VF.e - FF.bottom), UF, (LF => ({
          left: FF.left,
          top: FF.top + LF,
          right: FF.right,
          bottom: FF.bottom + LF
        })), (LF => Math.floor(LF - VF.e - FF.bottom)));
        return FF.top + ZF >= yF.top ? {
          x: 0,
          y: ZF
        } : {
          x: 0,
          y: 0
        }
      }(aF, MF, XF, gF.concat(tF)));
      var kF;
      CF(rF, function(FF, LF, yF, VF, UF) {
        var ZF, pF, uF;
        const HF = LF.map((FF => {
            let {
              box: LF,
              gap: yF
            } = FF;
            return (0, EF.A)(LF, yF)
          })),
          NF = LF => ({
            left: FF.left + LF.x,
            top: FF.top + LF.y,
            right: FF.right + LF.x,
            bottom: FF.bottom + LF.y
          }),
          rF = (FF, LF) => !FF.some((FF => (0, EF.m)(NF(LF), FF, 0)));
        if (rF(HF, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const AF = HF.flatMap((LF => [{
            x: 0,
            y: LF.top - FF.bottom
          }, {
            x: 0,
            y: LF.bottom - FF.top
          }, {
            x: LF.left - FF.right,
            y: 0
          }, {
            x: LF.right - FF.left,
            y: 0
          }])).sort(((FF, LF) => Math.abs(FF.x) + Math.abs(FF.y) - (Math.abs(LF.x) + Math.abs(LF.y)))),
          CF = FF => {
            const LF = NF(FF);
            return LF.left >= yF.left && LF.top >= yF.top && LF.right <= yF.right && LF.bottom <= yF.bottom
          },
          JF = null !== (ZF = null !== (pF = null !== (uF = AF.find((FF => rF(HF, FF) && CF(FF) && rF(VF, FF) && rF(UF, FF)))) && void 0 !== uF ? uF : AF.find((FF => rF(HF, FF) && CF(FF) && rF(VF, FF)))) && void 0 !== pF ? pF : AF.find(CF)) && void 0 !== ZF ? ZF : AF[0];
        return {
          x: Math.round(JF.x),
          y: Math.round(JF.y)
        }
      }(aF, (MF ? [(kF = MF, {
        box: kF,
        gap: VF.e
      })] : []).concat((0, EF.u)(FF.querySelectorAll(eF)).map(NF)), XF, gF, tF.concat((0, EF.u)(FF.querySelectorAll(bF)))))
    }
  },
  13051: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF,
      e: () => rF
    });
    var EF = yF(70),
      VF = yF(6882),
      UF = yF(1078),
      ZF = yF(1368),
      pF = yF(1920),
      uF = yF(4380);

    function HF(FF, LF) {
      return parseFloat(getComputedStyle(FF.documentElement).getPropertyValue(LF))
    }

    function NF(FF) {
      var LF, yF;
      if (HF(FF, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const EF = FF.defaultView;
      return (!0 === (null === EF || void 0 === EF || null === (LF = EF.matchMedia) || void 0 === LF ? void 0 : LF.call(EF, ZF.e).matches) || !0 === (null === EF || void 0 === EF || null === (yF = EF.matchMedia) || void 0 === yF ? void 0 : yF.call(EF, ZF.i).matches)) && !FF.documentElement.classList.contains(uF.j) && HF(FF, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function rF() {
      const FF = (0, UF.l)(((FF, LF) => `${FF}:${(0,ZF.k)(FF,LF)?"portrait":"landscape"}`)),
        [LF, yF] = (0, EF.useState)((() => NF(document)));
      return (0, EF.useLayoutEffect)((() => {
        VF.c.heldHudSize() || yF(NF(document))
      }), [FF]), (0, pF.f)(uF.f, (() => {
        yF(NF(document))
      })), LF
    }
  },
  13034: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      e: () => rF,
      i: () => GF
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(13002),
      ZF = yF(4380),
      pF = yF(13016),
      uF = yF(13009),
      HF = yF(6391);

    function NF(FF) {
      const LF = FF.getBoundingClientRect();
      return LF.width > 0 && LF.height > 0 ? (0, UF.h)(LF) : null
    }

    function rF(FF) {
      if (FF.classList.contains("TouchInventoryKey") && FF.classList.contains("Hidden")) return null;
      const LF = FF.ownerDocument.documentElement.classList,
        yF = FF.classList.contains("ShopKey") ? "HudHide-shop" : FF.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== yF && (LF.contains(yF) || LF.contains("HudHide-inventory")) ? null : NF(FF)
    }

    function AF(FF) {
      const LF = NF(FF),
        yF = FF.firstElementChild;
      if (null === LF) return null;
      const {
        x: EF,
        y: VF
      } = (0, UF.c)(LF), ZF = yF.offsetWidth / 2, pF = yF.offsetHeight / 2;
      return {
        left: EF - ZF,
        top: VF - pF,
        right: EF + ZF,
        bottom: VF + pF
      }
    }
    const CF = `.TouchInventoryKey, .TouchSprintKey, ${ZF.c}`;

    function JF(FF, LF) {
      const yF = LF.map((LF => {
        const yF = FF.ownerDocument.createElement("div");
        return yF.className = `TouchSlotProbe TouchSlot${LF}`, {
          slot: LF,
          probe: yF
        }
      }));
      FF.append(...yF.map((FF => {
        let {
          probe: LF
        } = FF;
        return LF
      })));
      try {
        const EF = yF.map((FF => {
          let {
            slot: LF,
            probe: yF
          } = FF;
          return {
            slot: LF,
            face: NF(yF)
          }
        }));
        if (EF.every((FF => {
            let {
              face: LF
            } = FF;
            return null === LF
          }))) return null;
        const VF = [...FF.querySelectorAll(":scope > .TouchKeyHit")].filter((FF => FF.classList.contains("BoostKey") || !LF.some((LF => FF.classList.contains(`TouchSlot${LF}`))))).map(AF),
          ZF = [...FF.ownerDocument.querySelectorAll(CF)].map(rF);
        return function(FF, LF) {
          const yF = [...LF],
            EF = [],
            VF = [];
          for (const {
              face: pF,
              slot: HF
            }
            of FF) null !== pF && (yF.some((FF => (0, UF.m)(pF, FF, uF.d))) ? VF.push(HF) : (EF.push(HF), yF.push(pF)));
          const ZF = [...EF, ...VF];
          return FF.map((FF => {
            let {
              slot: LF,
              face: yF
            } = FF;
            return null === yF ? LF : ZF.shift()
          }))
        }(EF, [...VF, ...ZF].filter((FF => null !== FF)))
      } finally {
        for (const {
            probe: FF
          }
          of yF) FF.remove()
      }
    }

    function GF(FF, LF) {
      const [yF, UF] = (0, EF.useState)((() => (0, pF.j)(FF)));
      return (0, EF.useLayoutEffect)((() => {
        var yF;
        const EF = LF.current;
        if (!EF) return;
        const uF = (0, pF.j)(FF),
          NF = () => {
            const FF = JF(EF, uF);
            UF((LF => {
              const yF = null !== FF && void 0 !== FF ? FF : LF.length === uF.length ? LF : uF;
              return yF.join() === LF.join() ? LF : yF
            }))
          };
        NF(), window.addEventListener("resize", NF);
        const rF = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(NF);
        null === rF || void 0 === rF || rF.observe(null !== (yF = EF.closest(".BottomRightElements")) && void 0 !== yF ? yF : EF);
        const AF = [(0, VF.l)(ZF.f, NF), (0, VF.l)(HF.c, NF), (0, VF.l)(ZF.r, NF)];
        return () => {
          window.removeEventListener("resize", NF), null === rF || void 0 === rF || rF.disconnect();
          for (const FF of AF) FF()
        }
      }), [FF, LF]), yF.length === (0, pF.j)(FF).length ? yF : (0, pF.j)(FF)
    }
  },
  13002: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => pF,
      D: () => NF,
      G: () => JF,
      J: () => rF,
      M: () => eF,
      Q: () => UF,
      c: () => VF,
      g: () => HF,
      h: () => EF,
      k: () => bF,
      m: () => GF,
      n: () => AF,
      r: () => ZF,
      u: () => uF,
      w: () => CF
    });
    const EF = FF => ({
      left: FF.left,
      top: FF.top,
      right: FF.right,
      bottom: FF.bottom
    });

    function VF(FF) {
      return {
        x: (FF.left + FF.right) / 2,
        y: (FF.top + FF.bottom) / 2
      }
    }

    function UF(FF) {
      return 0 === FF.length ? null : FF.reduce(((FF, LF) => ({
        left: Math.min(FF.left, LF.left),
        top: Math.min(FF.top, LF.top),
        right: Math.max(FF.right, LF.right),
        bottom: Math.max(FF.bottom, LF.bottom)
      })))
    }

    function ZF(FF, LF) {
      const yF = Math.max(0, (LF - (FF.right - FF.left)) / 2),
        EF = Math.max(0, (LF - (FF.bottom - FF.top)) / 2);
      return {
        left: FF.left - yF,
        top: FF.top - EF,
        right: FF.right + yF,
        bottom: FF.bottom + EF
      }
    }

    function pF(FF, LF) {
      return {
        left: FF.left - LF,
        top: FF.top - LF,
        right: FF.right + LF,
        bottom: FF.bottom + LF
      }
    }

    function uF(FF) {
      return Array.from(FF).flatMap((FF => {
        const LF = FF.getBoundingClientRect();
        return LF.width > 0 && LF.height > 0 ? [EF(LF)] : []
      }))
    }

    function HF(FF, LF) {
      return LF.x >= FF.left && LF.x <= FF.right && LF.y >= FF.top && LF.y <= FF.bottom
    }

    function NF(FF, LF, yF) {
      let EF = null,
        UF = 1 / 0;
      for (const {
          id: VF,
          box: ZF
        }
        of LF) {
        const LF = (ZF.right - ZF.left) * (ZF.bottom - ZF.top);
        HF(ZF, FF) && LF < UF && (UF = LF, EF = VF)
      }
      if (null !== EF) return EF;
      let pF = 1 / 0;
      for (const {
          id: uF,
          box: NF
        }
        of LF) {
        if (!HF(ZF(NF, yF), FF)) continue;
        const LF = VF(NF),
          UF = Math.hypot(FF.x - LF.x, FF.y - LF.y);
        UF < pF && (pF = UF, EF = uF)
      }
      return EF
    }

    function rF(FF, LF, yF) {
      return {
        left: yF.left,
        top: yF.top,
        right: FF - yF.right,
        bottom: LF - yF.bottom
      }
    }

    function AF(FF, LF, yF, EF) {
      const VF = (FF, LF, yF) => Math.max(Math.min(LF, 0), Math.min(Math.max(yF, 0), FF));
      return {
        x: VF(LF, EF.left - FF.left, EF.right - FF.right),
        y: VF(yF, EF.top - FF.top, EF.bottom - FF.bottom)
      }
    }

    function CF(FF, LF, yF, EF, VF) {
      const UF = FF.dx * EF + LF,
        ZF = FF.dy * VF + yF,
        pF = FF => Math.max(-1, Math.min(1, FF));
      return {
        dx: pF(UF / EF),
        dy: pF(ZF / VF)
      }
    }

    function JF(FF, LF, yF, EF) {
      return LF <= 0 || yF <= 0 ? 1 : Math.max(.05, Math.min(1, FF / LF, EF / yF))
    }

    function GF(FF, LF, yF) {
      return Math.min(FF.right, LF.right) - Math.max(FF.left, LF.left) > yF && Math.min(FF.bottom, LF.bottom) - Math.max(FF.top, LF.top) > yF
    }

    function eF(FF, LF) {
      const yF = (FF, LF, yF, EF) => LF - FF > EF - yF ? yF - FF > LF - EF ? EF - LF : yF - FF : FF < yF ? yF - FF : LF > EF ? EF - LF : 0;
      return {
        x: yF(FF.left, FF.right, LF.left, LF.right),
        y: yF(FF.top, FF.bottom, LF.top, LF.bottom)
      }
    }

    function bF(FF, LF, yF) {
      return GF(FF, {
        left: 0,
        top: 0,
        right: LF,
        bottom: yF
      }, 0)
    }
  },
  12994: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => bF,
      H: () => eF,
      L: () => GF,
      c: () => rF,
      d: () => fF,
      h: () => gF,
      i: () => AF,
      l: () => vF,
      n: () => JF,
      q: () => qF,
      t: () => XF,
      w: () => tF,
      z: () => CF
    });
    var EF = yF(13002),
      VF = yF(4299);
    const UF = {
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
        ...Object.fromEntries(VF.S.map((FF => [FF, "menu"])))
      },
      ZF = {
        ...UF,
        ...Object.fromEntries(VF.db.map((FF => [FF, "menuRow"])))
      },
      pF = ["menuRow", "menuChat", "social"],
      uF = VF.H.filter((FF => !pF.includes(FF))),
      HF = uF.filter((FF => !(0, VF.$)(FF, !0) && "chat" !== FF && "quickChat" !== FF)).flatMap((FF => "menu" === FF ? ["menuRow", ...VF.db] : [FF])),
      NF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = LF ? ZF : UF;
        return (LF ? HF : uF).filter((LF => yF[LF] === FF))
      },
      rF = new Set(NF("cluster")),
      AF = new Set(NF("inventory")),
      CF = FF => "inventory" === FF || AF.has(FF),
      JF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = (LF ? ZF : UF)[FF];
        return void 0 === yF ? [] : [yF, ...JF(yF, LF)]
      },
      GF = function(FF) {
        return [FF, ...JF(FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      eF = (FF, LF, yF) => "bag" === FF && LF ? yF("inventory") ? ["inventory"] : yF("shop") ? [FF, "shop"] : [FF] : [FF],
      bF = (FF, LF, yF, VF) => {
        const UF = FF => {
          const UF = LF[FF],
            {
              x: ZF,
              y: pF
            } = UF && VF(FF) ? (0, EF.M)(UF, yF) : {
              x: 0,
              y: 0
            };
          return UF && {
            left: UF.left + ZF,
            top: UF.top + pF,
            right: UF.right + ZF,
            bottom: UF.bottom + pF
          }
        };
        return FF.flatMap((FF => {
          const ZF = LF[FF];
          if ("inventory" !== FF || !ZF || ZF.right - ZF.left <= yF.right - yF.left && ZF.bottom - ZF.top <= yF.bottom - yF.top) return [FF];
          const [pF, uF] = [UF("shop"), UF("bag")];
          return pF && uF && !(0, EF.m)(pF, uF, 0) ? ["shop", "bag"].filter(VF) : [FF]
        }))
      },
      vF = new Map([
        ["cluster", rF],
        ["inventory", AF]
      ]),
      QF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: FF,
          label: `hudLayout:${FF}`,
          ...VF.D[FF],
          parent: (LF ? ZF : UF)[FF]
        }
      },
      MF = ["cluster"],
      wF = FF => {
        const LF = FF ? ZF : UF,
          yF = LF => [LF, ...NF(LF, FF).flatMap(yF)],
          EF = [...MF, ...(FF ? HF : uF).filter((FF => !MF.includes(FF) && !LF[FF]))];
        return EF.flatMap(yF).map((LF => QF(LF, FF)))
      },
      aF = wF(!1),
      RF = wF(!0),
      qF = FF => FF ? RF : aF,
      gF = Object.fromEntries(VF.H.map((FF => [FF, QF(FF)]))),
      fF = "data-hud-el";

    function tF(FF, LF, yF, EF) {
      const VF = yF(function(FF, LF) {
          return "attack" !== FF || LF ? gF[FF].label : "hudLayout:attackContext"
        }(FF, LF)),
        UF = EF[FF];
      return UF ? yF("hudLayout:slotWithKey", {
        slot: VF,
        key: UF
      }) : VF
    }

    function XF(FF, LF, yF, EF) {
      return FF.map((FF => tF(FF, LF, yF, EF))).join(", ")
    }
  },
  13016: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      e: () => VF,
      h: () => EF,
      j: () => UF,
      l: () => rF,
      p: () => uF,
      r: () => NF,
      v: () => HF,
      w: () => pF
    });
    const EF = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      VF = {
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

    function UF(FF) {
      return FF ? ["X"] : ["P", "X"]
    }
    const ZF = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function pF(FF) {
      const LF = FF.querySelector(".InGameUi .TouchComponentsButtons");
      if (!LF) return ZF;
      const yF = {},
        VF = {};
      for (const ZF of EF) {
        const FF = LF.querySelector(`.TouchSlot${ZF} > .TouchKey`);
        if (FF) {
          var UF, pF;
          yF[ZF] = FF.cloneNode(!0);
          const LF = (null !== (UF = null === (pF = FF.querySelector(".TouchKeyLabel")) || void 0 === pF ? void 0 : pF.textContent) && void 0 !== UF ? UF : "").split(/\s+/).filter((FF => !/[\d\xd7]/.test(FF))).join(" ");
          LF && (VF[ZF] = LF)
        }
      }
      const uF = LF => {
          const yF = FF.querySelector(`.InGameUi ${LF}`);
          return null !== yF && !yF.classList.contains("Hidden")
        },
        HF = [...FF.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((FF => FF.cloneNode(!0)));
      return {
        faces: Object.keys(yF).length > 0 ? yF : null,
        names: VF,
        shop: uF(".TouchInventoryKey.ShopKey"),
        bag: uF(".TouchInventoryKey.BagKey"),
        sprint: uF(".TouchSprintHit"),
        items: HF.length > 0 ? HF : null
      }
    }

    function uF(FF, LF) {
      const {
        faces: yF
      } = FF;
      return null === yF || EF.some((FF => VF[FF] === LF && void 0 !== yF[FF]))
    }

    function HF(FF, LF) {
      const yF = {};
      for (const EF of [...UF(LF), "G"]) {
        const LF = FF.names[EF];
        LF && (yF[VF[EF]] = LF)
      }
      return yF
    }

    function NF(FF, LF) {
      const {
        faces: yF
      } = FF;
      if (null === yF) return [];
      const EF = new Set(Object.keys(yF).map((FF => VF[FF])));
      return UF(LF).filter((FF => !EF.has(VF[FF])))
    }

    function rF(FF, LF) {
      FF.replaceChildren(...[...LF.childNodes].map((FF => FF.cloneNode(!0))))
    }
  },
  13009: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      h: () => NF
    });
    var EF = yF(13002),
      VF = yF(12994),
      UF = yF(4299),
      ZF = yF(4367);
    const pF = 2,
      uF = new Set(["effects"]),
      HF = (FF, LF, yF, EF) => {
        const pF = (0, VF.n)(LF, EF).includes(FF) ? FF : (0, VF.n)(FF, EF).includes(LF) ? LF : null;
        if (null === pF || "joystick" === pF || "chat" === pF) return !1;
        const uF = pF === FF ? LF : FF;
        if ((0, UF.bb)(pF)) return (0, ZF.v)(uF, yF.hudElements[uF], EF);
        if ("hotbar" !== pF || !(0, VF.z)(uF)) return !0;
        if ((0, UF.Y)(yF.hudElements[uF]) || (0, UF.Y)(yF.hudElements.inventory)) return !1;
        return !(yF.hudLocked.includes(uF) || yF.hudLocked.includes("inventory")) || (0, UF.W)(yF.hudElements.hotbar)
      };

    function NF(FF, LF, yF) {
      let ZF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const NF = FF => (0, VF.L)(FF, ZF).some((FF => (0, UF.z)(yF.hudElements, FF)));
      if (NF(FF) || uF.has(FF)) return [];
      const rF = FF => {
          var LF, EF;
          return "shop" === FF && 1 !== (null !== (LF = null === (EF = yF.hudElements.bag) || void 0 === EF ? void 0 : EF[2]) && void 0 !== LF ? LF : 1) || (0, VF.L)(FF, ZF).some((FF => void 0 !== yF.hudElements[FF]))
        },
        AF = VF.l.get(FF),
        CF = LF.filter((LF => {
          let {
            id: yF
          } = LF;
          return AF ? AF.has(yF) && !NF(yF) : yF === FF
        })),
        JF = new Set;
      for (const VF of LF) VF.id === FF || null !== AF && void 0 !== AF && AF.has(VF.id) || JF.has(VF.id) || NF(VF.id) || uF.has(VF.id) || CF.some((FF => {
        let {
          id: LF,
          box: UF
        } = FF;
        return !HF(LF, VF.id, yF, ZF) && (rF(LF) || rF(VF.id)) && (0, EF.m)(UF, VF.box, pF)
      })) && JF.add(VF.id);
      return [...JF]
    }
  },
  10395: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      f: () => rF
    });
    var EF = yF(70);
    const VF = "data-tab-swipe-ignore",
      UF = {
        [VF]: ""
      },
      ZF = 60,
      pF = 2.5,
      uF = 700,
      HF = 24,
      NF = `input, textarea, select, [contenteditable], [${VF}]`;

    function rF(FF, LF, yF) {
      const VF = (0, EF.useRef)(yF);
      VF.current = yF, (0, EF.useEffect)((() => {
        const yF = FF.current;
        if (!LF || null === yF) return;
        let EF = null;
        const UF = FF => {
            EF = null;
            const LF = FF.touches[0];
            1 !== FF.touches.length || !(FF.target instanceof Element) || LF.clientX < HF || LF.clientX > window.innerWidth - HF || null !== FF.target.closest(NF) || (EF = {
              x: LF.clientX,
              y: LF.clientY,
              time: FF.timeStamp,
              target: FF.target
            })
          },
          rF = FF => {
            const LF = EF;
            if (EF = null, null === LF || FF.touches.length > 0 || FF.timeStamp - LF.time > uF) return;
            const UF = FF.changedTouches[0],
              HF = UF.clientX - LF.x,
              NF = UF.clientY - LF.y;
            Math.abs(HF) >= ZF && Math.abs(HF) >= pF * Math.abs(NF) && ! function(FF, LF) {
              for (let yF = FF; null !== yF && yF !== LF; yF = yF.parentElement)
                if (yF.scrollWidth > yF.clientWidth + 1) {
                  const FF = getComputedStyle(yF).overflowX;
                  if ("auto" === FF || "scroll" === FF) return !0
                } return !1
            }(LF.target, yF) && VF.current(HF < 0 ? 1 : -1)
          },
          AF = () => {
            EF = null
          };
        return yF.addEventListener("touchstart", UF, {
          passive: !0
        }), yF.addEventListener("touchend", rF, {
          passive: !0
        }), yF.addEventListener("touchcancel", AF, {
          passive: !0
        }), () => {
          yF.removeEventListener("touchstart", UF), yF.removeEventListener("touchend", rF), yF.removeEventListener("touchcancel", AF)
        }
      }), [FF, LF])
    }
  },
  12707: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      f: () => EF
    });
    const EF = "controllerOpenKeyboard",
      VF = "controllerKeyboardVisible"
  },
  12832: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => bF,
      f: () => wF,
      g: () => MF,
      k: () => QF,
      n: () => aF,
      r: () => RF
    });
    var EF = yF(439),
      VF = yF(70),
      UF = yF(1920),
      ZF = yF(1469),
      pF = yF(22),
      uF = yF(36),
      HF = yF(12823);
    const NF = "quickChatPhrases",
      rF = "quickChatCustomPhrasesChanged",
      AF = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      CF = FF => {
        if ("string" !== typeof FF) return null;
        const LF = FF.trim().slice(0, EF.Fc).trim();
        return "" === LF || LF.startsWith("/") ? null : LF
      },
      JF = FF => {
        const LF = {};
        if (!Array.isArray(FF)) return LF;
        for (const yF of FF) {
          if (!Array.isArray(yF)) continue;
          const FF = HF.g.find((FF => AF[FF] === yF[0])),
            EF = CF(yF[1]);
          void 0 !== FF && null !== EF && (LF[FF] = EF)
        }
        return LF
      };
    let GF = JF(uF.g.getItem(NF));
    const eF = () => {
      GF = JF(uF.g.getItem(NF))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (FF => {
      FF.key !== uF.g.userKeyToStorageKey(NF) && null !== FF.key || (eF(), pF.j.Hr(rF, GF))
    }));
    const bF = () => GF,
      vF = FF => {
        GF = FF;
        const LF = (FF => HF.g.flatMap((LF => {
          const yF = FF[LF];
          return void 0 === yF ? [] : [
            [AF[LF], yF]
          ]
        })))(FF);
        0 === LF.length ? uF.g.removeItem(NF) : uF.g.setItem(NF, LF), pF.j.Hr(rF, FF)
      },
      QF = (FF, LF, yF) => {
        const EF = CF(LF),
          VF = {
            ...GF
          };
        null === EF || EF === yF ? delete VF[FF] : VF[FF] = EF, VF[FF] !== GF[FF] && vF(VF)
      },
      MF = FF => {
        if (void 0 !== GF[FF]) {
          const LF = {
            ...GF
          };
          delete LF[FF], vF(LF)
        }
      },
      wF = () => {
        Object.keys(GF).length > 0 && vF({})
      },
      aF = () => (0, UF.g)(rF, GF),
      RF = () => {
        const {
          t: FF
        } = (0, ZF.H)(), LF = aF();
        return (0, VF.useMemo)((() => HF.g.map((yF => {
          var EF;
          return null !== (EF = LF[yF]) && void 0 !== EF ? EF : FF(yF)
        }))), [FF, LF])
      }
  },
  12823: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      g: () => EF,
      j: () => VF
    });
    const EF = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const VF = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(FF) {
          return !(FF - this.lastSendMs < 2e3) && (this.lastSendMs = FF, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      UF = (FF, LF, yF) => {
        if (!FF.startsWith("/")) return [];
        const EF = [];
        for (let VF = LF.length - 1; VF >= 0 && EF.length < yF; VF--) {
          const yF = LF[VF].trim();
          yF.startsWith(FF) && yF !== FF && !EF.includes(yF) && EF.push(yF)
        }
        return EF
      }
  },
  12928: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF
    });
    var EF = yF(15),
      VF = yF(3005),
      UF = yF(1789),
      ZF = yF(1842),
      pF = yF(6639);
    const uF = async () => {
      if ((0, ZF.m)()) {
        if (!0 !== await UF.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== EF.b.get("gameState")) return
      }
      const FF = await (0, pF.d)();
      "stay" !== FF && "inGame" === EF.b.get("gameState") && ("save" === FF && (0, pF.j)(), (0, VF.g)())
    }
  },
  12980: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => uF
    });
    var EF = yF(15),
      VF = yF(1765),
      UF = yF(104);
    const ZF = {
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

    function pF() {
      return (0, UF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, LF) {
        var yF;
        if (!this.deps.enabled()) return;
        const EF = ZF[FF],
          VF = null !== LF && void 0 !== LF ? LF : EF.pattern;
        if (null === VF) return void console.warn("No vibration pattern for", FF);
        const UF = this.deps.now();
        UF - this.lastAnyAt < 40 && EF.priority < this.playingPriority || UF - (null !== (yF = this.lastAt.get(FF)) && void 0 !== yF ? yF : -1 / 0) < EF.minGapMs || UF < this.playingUntil && EF.priority < this.playingPriority || (this.lastAt.set(FF, UF), this.lastAnyAt = UF, this.playingUntil = UF + VF.reduce(((FF, LF) => FF + LF), 0), this.playingPriority = EF.priority, this.deps.vibrate(VF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => pF() && EF.b.get("isTouchScreen") && EF.b.get("clientEscMenuOptions").vibration && !(0, VF.f)()
    })
  },
  12898: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => VF
    });
    let EF = null;

    function VF() {
      EF = performance.now()
    }

    function UF() {
      return EF
    }
  },
  12972: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => ZF,
      h: () => pF,
      l: () => uF
    });
    var EF = yF(22);
    const VF = "touchSprintChanged";
    let UF = !0;

    function ZF() {
      return UF
    }

    function pF(FF) {
      FF !== UF && (UF = FF, EF.j.Hr(VF, FF))
    }

    function uF(FF, LF) {
      return null !== FF && null !== LF && FF > LF
    }
  },
  7620: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12816: (FF, LF, yF) => {
    function EF(FF, LF) {
      return !FF.hidden && (LF || !FF.isRewardedAd)
    }

    function VF(FF) {
      return "object" === typeof FF ? FF.option : FF
    }

    function UF(FF, LF) {
      var yF;
      if ("dropdown" === (null === (yF = FF.userInput) || void 0 === yF ? void 0 : yF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
        for (const yF of FF.userInput.dropdownOptions)
          if (VF(yF) === LF) return "object" === typeof yF ? yF.cost : FF.cost;
        console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", LF)
      }
      return FF.cost
    }

    function ZF(FF, LF, yF) {
      var EF;
      const VF = null !== (EF = yF.excludedPlayers) && void 0 !== EF ? EF : [LF];
      return FF.filter((FF => !VF.includes(FF)))
    }
    yF.d(LF, {
      e: () => UF,
      f: () => VF,
      h: () => ZF,
      j: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);