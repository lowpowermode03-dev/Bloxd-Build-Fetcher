export const id = 109;
export const ids = [109];
export const modules = {
  8353: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      g: () => Sw,
      h: () => Dw,
      i: () => Hw
    });
    var sw = xw(7543),
      Kw = xw(8321),
      ow = xw(5132);
    const vw = [{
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
      Ow = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Ww(ww) {
      return vw.find((dw => ww.matches(dw.key)))
    }

    function Sw(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = Ww(ww)) || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : null
    }

    function Cw(ww) {
      const dw = ww.getBoundingClientRect(),
        xw = function(ww) {
          var dw;
          const xw = Ww(ww),
            sw = null === (dw = ww.parentElement) || void 0 === dw ? void 0 : dw.style;
          return xw && sw ? {
            x: parseFloat(sw.getPropertyValue(xw.x)) || 0,
            y: parseFloat(sw.getPropertyValue(xw.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(ww);
      return {
        left: dw.left - xw.x,
        top: dw.top - xw.y,
        right: dw.right - xw.x,
        bottom: dw.bottom - xw.y,
        width: dw.width,
        height: dw.height,
        move: xw
      }
    }

    function Hw(ww, dw) {
      return ww.classList.contains((0, ow.J)(dw))
    }

    function bw(ww, dw) {
      return ["hotbar", "inventory", dw].some((dw => ww.classList.contains((0, ow.J)(dw)) || "" !== ww.style.getPropertyValue((0, ow.P)(dw))))
    }

    function mw(ww) {
      return Math.abs(ww) < 1 ? 0 : Math.round(ww)
    }

    function Dw(ww) {
      var dw, xw;
      let ow = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ww) {
        var dw;
        const xw = ww.defaultView;
        if (!xw || !ww.body) return null;
        let sw = Yw.get(ww);
        null !== (dw = sw) && void 0 !== dw && dw.isConnected || (sw = ww.createElement("div"), sw.setAttribute("aria-hidden", "true"), sw.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", ww.body.appendChild(sw), Yw.set(ww, sw));
        const Kw = sw.getBoundingClientRect();
        if (Kw.width <= 0 || Kw.height <= 0) return null;
        return {
          top: Kw.top,
          right: xw.innerWidth - Kw.right,
          bottom: xw.innerHeight - Kw.bottom,
          left: Kw.left
        }
      }(ww);
      const Ww = ww.querySelector(Ow),
        Sw = ww.defaultView;
      if (!Ww || !Sw || null === ow || Ww.classList.contains("InventoryOpen") || Ww.closest(".TouchInventoryOpen") || Ww.querySelector("[data-pressing]")) return;
      const Dw = sw.d.heldHudSize(),
        tw = (0, Kw.B)(null !== (dw = null === Dw || void 0 === Dw ? void 0 : Dw.width) && void 0 !== dw ? dw : Sw.innerWidth, null !== (xw = null === Dw || void 0 === Dw ? void 0 : Dw.height) && void 0 !== xw ? xw : Sw.innerHeight, ow),
        Mw = vw.map((dw => {
          var xw;
          const sw = Ww.querySelector(dw.key),
            Kw = sw ? Cw(sw) : null;
          return {
            vars: dw,
            was: null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.move) && void 0 !== xw ? xw : {
              x: 0,
              y: 0
            },
            box: Kw && Kw.width > 0 && Kw.height > 0 ? Kw : null,
            placed: bw(ww.documentElement, dw.id),
            ownMove: Hw(ww.documentElement, dw.id)
          }
        })),
        [nw, Vw] = Mw,
        Iw = nw.box && Vw.box && !nw.ownMove && !Vw.ownMove && (nw.placed || Vw.placed) && nw.box.left < Vw.box.right && Vw.box.left < nw.box.right ? (0, Kw.F)([nw.box, Vw.box]) : null;
      for (const {
          vars: sw,
          was: vw,
          box: Ow,
          placed: Cw
        }
        of Mw) {
        let ww = {
          x: 0,
          y: 0
        };
        if (Cw && !Ow) continue;
        const dw = null !== Iw && void 0 !== Iw ? Iw : Cw ? Ow : null;
        if (dw) {
          const xw = (0, Kw.C)(dw, tw);
          ww = {
            x: mw(xw.x),
            y: mw(xw.y)
          }
        }
        ww.x === vw.x && ww.y === vw.y || (0 === ww.x && 0 === ww.y ? (Ww.style.removeProperty(sw.x), Ww.style.removeProperty(sw.y), sw.on && Ww.style.removeProperty(sw.on)) : (Ww.style.setProperty(sw.x, `${ww.x}px`), Ww.style.setProperty(sw.y, `${ww.y}px`), sw.on && Ww.style.setProperty(sw.on, "1")))
      }
    }
    const Yw = new WeakMap
  },
  8344: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Sw,
      F: () => Dw,
      G: () => yw,
      J: () => Ew,
      L: () => Cw,
      b: () => Kw,
      c: () => ow,
      d: () => tw,
      e: () => Ow,
      h: () => vw,
      i: () => Iw,
      m: () => Hw,
      p: () => Pw,
      r: () => Ww,
      s: () => Vw,
      w: () => Yw,
      z: () => mw
    });
    var sw = xw(8325);
    const Kw = 6,
      ow = 4,
      vw = ["HudMove-inventory", "HudLocked-inventory"],
      Ow = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Ww(ww) {
      return ww.contains("TouchHotbar") && !ww.contains("TouchHotbarKeysAbove") && !vw.some((dw => ww.contains(dw)))
    }

    function Sw(ww) {
      let {
        left: dw,
        right: xw,
        height: sw,
        rowTop: vw,
        besideBottom: Ow,
        obstacles: Ww
      } = ww;
      const Sw = Ww.filter((ww => ww.left < xw + Kw && ww.right > dw - Kw));
      let Cw = Ow;
      for (let Kw = 0; Kw <= Sw.length; Kw++) {
        const ww = Sw.filter((ww => ww.top < Cw + ow && ww.bottom > Cw - sw - ow));
        if (0 === ww.length) break;
        Cw = Math.min(...ww.map((ww => ww.top))) - ow
      }
      return Cw === Ow ? null : Math.ceil(vw - Cw)
    }

    function Cw(ww) {
      let {
        start: dw,
        end: xw,
        width: sw,
        zoneRight: ow
      } = ww;
      const vw = Math.max(0, Math.floor(xw - dw - sw));
      return null === ow ? 0 : Math.min(vw, Math.max(0, Math.ceil(ow + Kw - dw)))
    }

    function Hw(ww) {
      var dw;
      const xw = ww.querySelector(".JoystickZone"),
        sw = null === xw || void 0 === xw ? void 0 : xw.getBoundingClientRect();
      if (!xw || !sw || 0 === sw.width) return null;
      const Kw = null === (dw = xw.parentElement) || void 0 === dw ? void 0 : dw.getBoundingClientRect();
      return Kw && Kw.width > 0 ? Math.min(sw.right, Kw.left + Kw.width * bw) : sw.right
    }
    const bw = .35;

    function mw(ww) {
      return Array.from(ww.children).filter((ww => !ww.classList.contains("HotBarRow")))
    }

    function Dw(ww, dw, xw, sw) {
      let Kw = ww;
      for (let ow = 0; ow < dw.length; ow++) {
        const ww = xw(Kw),
          ow = dw.filter((dw => dw.left < ww.right && dw.right > ww.left && dw.top < ww.bottom && dw.bottom > ww.top));
        if (0 === ow.length) break;
        Kw = sw(Math.min(...ow.map((ww => ww.top))))
      }
      return Kw
    }

    function Yw(ww) {
      return function(ww) {
        const dw = [],
          xw = (ww, sw) => {
            const Kw = ww.getBoundingClientRect();
            if (Kw.width > 0 && Kw.height > 0) dw.push(ww);
            else if (sw < 2)
              for (const dw of Array.from(ww.children)) xw(dw, sw + 1)
          };
        for (const sw of ww) xw(sw, 0);
        return dw
      }(mw(ww).flatMap((ww => ww.classList.contains("AuraBarWrapper") ? [] : ww.classList.contains("BottomScreenStatBarList") ? Array.from(ww.children) : [ww]))).filter((ww => !ww.matches(tw)))
    }
    const tw = "[data-over-keys]",
      Mw = 8;

    function nw(ww, dw, xw) {
      const sw = (ww.top + ww.bottom) / 2;
      let Kw = ww.bottom;
      for (let vw = 0; vw <= dw.length; vw++) {
        const xw = Kw - (ww.bottom - ww.top),
          ow = dw.filter((dw => dw.left < ww.right && dw.right > ww.left && dw.top < Kw + Mw && dw.bottom > xw));
        if (0 === ow.length) break;
        const vw = ow.reduce(((ww, dw) => dw.top < ww.top ? dw : ww));
        if (vw.top < sw && vw.bottom < ww.bottom) return 0;
        Kw = vw.top - Mw
      }
      const ow = Math.ceil(ww.bottom - Kw);
      return ww.top - ow < xw ? 0 : ow
    }

    function Vw(ww) {
      const dw = ww.querySelector(".BottomMiddleElements"),
        xw = dw ? Array.from(dw.querySelectorAll(tw)) : [];
      if (0 === xw.length || ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Kw = Array.from(ww.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(sw.f).filter((ww => null !== ww));
      for (const sw of xw) {
        const ww = sw.getBoundingClientRect(),
          dw = parseFloat(sw.style.getPropertyValue("--over-keys-lift")) || 0,
          xw = ww.width > 0 ? nw({
            left: ww.left,
            top: ww.top + dw,
            right: ww.right,
            bottom: ww.bottom + dw
          }, Kw, 0) : 0;
        xw !== dw && (0 === xw ? sw.style.removeProperty("--over-keys-lift") : sw.style.setProperty("--over-keys-lift", `${xw}px`))
      }
    }

    function Iw(ww, dw) {
      var xw;
      const sw = null === (xw = ww.querySelector(":scope > .AuraBarWrapper")) || void 0 === xw ? void 0 : xw.getBoundingClientRect();
      return (sw && sw.height > 0 ? sw.top : dw) - ow
    }
    const Nw = ".BottomScreenMessage, [data-passing-over-row]";

    function Pw(ww, dw, xw, sw, Kw) {
      const ow = ww => ww.map((ww => ww.getBoundingClientRect())),
        vw = Sw({
          ...xw,
          obstacles: ow(xw.obstacles.filter((ww => !ww.matches(Nw))))
        }),
        Ow = dw.ownerDocument.defaultView,
        Ww = `${null===Ow||void 0===Ow?void 0:Ow.innerWidth}x${null===Ow||void 0===Ow?void 0:Ow.innerHeight}:${sw}:${Math.round(xw.rowTop)}`,
        Cw = ww.get(dw),
        Hw = (null === Cw || void 0 === Cw ? void 0 : Cw.at) === Ww ? (bw = Cw.rise, mw = vw, null === bw ? mw : null === mw ? bw : Math.max(bw, mw)) : vw;
      var bw, mw;
      const Dw = Sw({
        ...xw,
        besideBottom: null === Hw ? xw.besideBottom : xw.rowTop - Hw,
        obstacles: ow(xw.obstacles)
      });
      return Kw && ww.set(dw, {
        at: Ww,
        rise: Hw
      }), null !== Dw && void 0 !== Dw ? Dw : Hw
    }

    function yw(ww, dw, xw, sw) {
      var Kw;
      return (null === dw || void 0 === dw ? void 0 : dw.shift) !== xw.shift && ww.style.setProperty(sw.shift, `${xw.shift}px`), (null === dw || void 0 === dw ? void 0 : dw.rise) !== xw.rise && Ew(ww, sw.riseClass, sw.rise, xw.rise), (null !== (Kw = null === dw || void 0 === dw ? void 0 : dw.shift) && void 0 !== Kw ? Kw : 0) !== xw.shift
    }

    function Ew(ww, dw, xw, sw) {
      ww.classList.toggle(dw, null !== sw), null === sw ? ww.style.removeProperty(xw) : ww.style.setProperty(xw, `${sw}px`)
    }
  },
  8360: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw
    });
    var sw = xw(8344),
      Kw = xw(5132),
      ow = xw(1470),
      vw = xw(8353);
    const Ow = new WeakMap,
      Ww = new WeakMap,
      Sw = new WeakMap,
      Cw = 1.9;

    function Hw(ww) {
      bw(ww) && bw(ww)
    }

    function bw(ww) {
      var dw, xw, Hw;
      const bw = ww.documentElement,
        mw = bw.classList;
      if (!mw.contains("TouchHotbar") || !mw.contains("TouchHotbarKeysAbove") || sw.h.some((ww => mw.contains(ww))) || !1 !== (null === (dw = ww.defaultView) || void 0 === dw || null === (xw = dw.matchMedia) || void 0 === xw ? void 0 : xw.call(dw, ow.c).matches)) return !1;
      const Dw = ww.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Yw = null === Dw || void 0 === Dw ? void 0 : Dw.closest(".BottomMiddleElements"),
        tw = null === Dw || void 0 === Dw ? void 0 : Dw.parentElement,
        Mw = null === tw || void 0 === tw ? void 0 : tw.querySelector(".HotBarGameItemsContainer");
      if (!Dw || !Yw || !tw || !Mw || Yw.classList.contains("TouchInventoryOpen") || Dw.querySelector("[data-pressing]")) return !1;
      const nw = function(ww, dw) {
          const xw = ww.getBoundingClientRect();
          if (0 === xw.width) return null;
          const sw = [xw, ...Array.from(ww.children).filter((ww => {
            const xw = (0, vw.g)(ww);
            return null !== xw && !(0, vw.i)(dw, xw)
          })).map((ww => (0, vw.e)(ww))).filter((ww => ww.width > 0))];
          return {
            left: Math.min(...sw.map((ww => ww.left))),
            top: Math.min(...sw.map((ww => ww.top))),
            right: Math.max(...sw.map((ww => ww.right))),
            bottom: Math.max(...sw.map((ww => ww.bottom)))
          }
        }(Dw, bw),
        Vw = Ww.get(Yw),
        Iw = {
          shift: 0,
          rise: null
        };
      let Nw = 0;
      if (nw) {
        var Pw;
        const dw = Mw.getBoundingClientRect(),
          xw = nw.right - nw.left,
          ow = nw.bottom - nw.top;
        Iw.shift = (0, sw.L)({
          start: dw.left,
          end: dw.right,
          width: xw,
          zoneRight: (0, sw.m)(ww)
        });
        const Ww = tw.getBoundingClientRect().top,
          Sw = (0, sw.i)(Yw, Ww),
          Hw = (0, sw.w)(Yw).filter((ww => !ww.classList.contains("BottomScreenMessage"))),
          mw = dw.left + Iw.shift;
        if (Iw.rise = (0, sw.p)(Ow, Yw, {
            left: mw,
            right: mw + xw,
            height: ow,
            rowTop: Ww,
            besideBottom: Sw,
            obstacles: Hw
          }, `${Math.round(dw.left)}+${Iw.shift}:${Math.round(xw)}x${Math.round(ow)}`, (null !== (Pw = null === Vw || void 0 === Vw ? void 0 : Vw.shift) && void 0 !== Pw ? Pw : 0) === Iw.shift), (0, vw.i)(bw, "shop") || (0, vw.i)(bw, "bag")) {
          const dw = Cw * (0, Kw.W)(ww),
            xw = null !== Iw.rise ? Ww - Iw.rise : Ww - sw.c - (Dw.classList.contains("NoAuraBar") ? 0 : dw);
          Nw = Math.round(Ww - sw.c - dw - xw)
        }
      }
      return Ww.set(Yw, Iw), (null !== (Hw = Sw.get(Yw)) && void 0 !== Hw ? Hw : 0) !== Nw && (0 === Nw ? Yw.style.removeProperty("--touch-keys-above-moved-drop") : Yw.style.setProperty("--touch-keys-above-moved-drop", `${Nw}px`), Sw.set(Yw, Nw)), (0, sw.G)(Yw, Vw, Iw, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8313: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Jw,
      f: () => Pw
    });
    var sw = xw(8321),
      Kw = xw(8325),
      ow = xw(1470),
      vw = xw(8344),
      Ow = xw(8353);
    const Ww = 6;
    var Sw = xw(8360);
    const Cw = 8,
      Hw = 10,
      bw = 6.5;

    function mw(ww) {
      var dw, xw, sw, ow;
      const Ow = ww.querySelector(".BottomMiddleElements"),
        Ww = null === Ow || void 0 === Ow || null === (dw = Ow.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === dw ? void 0 : dw.getBoundingClientRect();
      if (!Ow || !Ww || 0 === Ww.width || Ow.classList.contains("TouchInventoryOpen")) return;
      const Sw = null === (xw = Ow.querySelector(":scope > .AuraBarWrapper")) || void 0 === xw ? void 0 : xw.getBoundingClientRect(),
        mw = parseFloat(null !== (sw = null === (ow = ww.defaultView) || void 0 === ow ? void 0 : ow.getComputedStyle(ww.documentElement).fontSize) && void 0 !== sw ? sw : "") || 16,
        Dw = [...(0, vw.w)(Ow), ...Array.from(Ow.querySelectorAll(vw.d)), ...Array.from(Ow.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ww => ww.classList.contains("TouchInventoryKey") ? (0, Kw.f)(ww) : ww.getBoundingClientRect())).filter((ww => null !== ww && ww.right > ww.left && ww.bottom > ww.top)),
        Yw = Sw && Sw.height > 0 ? null : function(ww) {
          let {
            slotsLeft: dw,
            slotsRight: xw,
            slotsTop: sw,
            reach: Kw,
            minRoom: ow,
            boxes: vw
          } = ww, Ow = xw + Cw;
          for (const Sw of vw) Sw.left < xw && Sw.right > dw && Sw.top < sw && Sw.bottom > sw - Kw && (Ow = Math.min(Ow, Sw.left));
          const Ww = Math.floor(Ow - Cw - dw);
          return Ww >= ow ? Ww : null
        }({
          slotsLeft: Ww.left,
          slotsRight: Ww.right,
          slotsTop: Ww.top,
          reach: bw * mw,
          minRoom: Hw * mw,
          boxes: Dw
        }),
        tw = null === Yw ? "" : `${Yw}px`;
      Ow.style.getPropertyValue("--selected-name-room") !== tw && (0, vw.J)(Ow, "NameOverSlots", "--selected-name-room", Yw)
    }
    var Dw = xw(8369);

    function Yw(ww) {
      var dw, xw, sw, Kw;
      let ow = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dw => (0, vw.D)({
        ...ww,
        ...dw
      });
      if (ww.shopMoved) return {
        overSlots: !0,
        shift: (0, vw.L)({
          start: ww.slotsLeft,
          end: ww.slotsRight,
          width: ww.width,
          zoneRight: ww.zoneRight
        }),
        rise: null
      };
      const Ow = null !== (dw = ww.endLift) && void 0 !== dw ? dw : 0,
        Ww = Math.min(null !== (xw = ww.roomWidth) && void 0 !== xw ? xw : ww.width, ww.width),
        Sw = Math.min(null !== (sw = ww.roomHeight) && void 0 !== sw ? sw : ww.height, ww.height),
        Cw = Ow > 0 || Ww !== ww.width || Sw !== ww.height,
        Hw = {
          left: ww.endRight - Ww,
          right: ww.endRight,
          height: Sw,
          besideBottom: ww.endBottom,
          judge: Cw
        },
        bw = function(ww, dw, xw, sw) {
          const Kw = vw.b;
          return nw(ww, dw, xw, sw, ww.touchKeys, Kw, (ww => ({
            left: dw.left - Kw,
            top: ww - dw.height - Kw,
            right: dw.right + Kw,
            bottom: ww + Kw
          })))
        }(ww, Hw, ow(Hw), ow);
      if (!Cw) return {
        overSlots: !1,
        shift: 0,
        rise: tw(ww, Mw(ww, Hw, bw, ow))
      };
      const mw = ww.endBottom - Ow,
        Dw = null === bw ? mw : Math.min(mw, ww.rowTop - bw),
        Yw = {
          left: ww.endRight - ww.width,
          right: ww.endRight,
          height: ww.height,
          besideBottom: Dw
        },
        Vw = Dw === mw ? ow(Yw) : null !== (Kw = ow(Yw)) && void 0 !== Kw ? Kw : Math.ceil(ww.rowTop - Dw);
      return {
        overSlots: !1,
        shift: 0,
        rise: tw(ww, Mw(ww, Yw, Vw, ow))
      }
    }

    function tw(ww, dw) {
      return null === dw ? null : Math.min(dw, Math.max(0, Math.floor(ww.rowTop - ww.height)))
    }

    function Mw(ww, dw, xw, sw) {
      var Kw;
      const ow = dw.right - Math.max(ww.width, Vw);
      return nw(ww, dw, xw, sw, null !== (Kw = ww.keyFaces) && void 0 !== Kw ? Kw : [], vw.c, (xw => ({
        left: ow,
        top: xw - Math.max(ww.height, Vw),
        right: dw.right,
        bottom: xw
      })))
    }

    function nw(ww, dw, xw, sw, Kw, ow, Ow) {
      return (0, vw.F)(xw, Kw, (xw => Ow(null === xw ? dw.besideBottom : ww.rowTop - xw)), (xw => {
        var Kw;
        const vw = xw - ow;
        return null !== (Kw = sw({
          ...dw,
          besideBottom: vw,
          judge: !0
        })) && void 0 !== Kw ? Kw : Math.ceil(ww.rowTop - vw)
      }))
    }
    const Vw = 36,
      Iw = new WeakMap,
      Nw = new WeakMap;

    function Pw(ww) {
      let {
        inGame: dw = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      yw(ww) && yw(ww), (0, Sw.c)(ww), (0, Dw.j)(ww), dw && (0, Ow.h)(ww), (0, vw.s)(ww), mw(ww)
    }

    function yw(ww) {
      var dw, xw;
      const Kw = ww.documentElement.classList,
        Sw = (0, Ow.i)(ww.documentElement, "shop"),
        Cw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Hw = null === Cw || void 0 === Cw ? void 0 : Cw.parentElement,
        bw = null === Cw || void 0 === Cw ? void 0 : Cw.closest(".BottomMiddleElements"),
        mw = null === bw || void 0 === bw ? void 0 : bw.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Cw || !Hw || !bw || !mw || bw.classList.contains("TouchInventoryOpen")) return !1;
      const Dw = Iw.get(bw);
      if (function(ww, dw) {
          var xw;
          return !(!ww.contains("TouchHotbar") || !ww.contains("TouchHotbarBagOnly")) && (vw.h.some((dw => ww.contains(dw))) || ww.contains("HudMove-shop") && !0 === (null === dw || void 0 === dw || null === (xw = dw.matchMedia) || void 0 === xw ? void 0 : xw.call(dw, ow.c).matches))
        }(Kw, ww.defaultView)) return Ew(bw, Dw, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, vw.r)(Kw) || Sw && (null === (dw = ww.defaultView) || void 0 === dw || null === (xw = dw.matchMedia) || void 0 === xw || !xw.call(dw, ow.b).matches)) return !1;
      const tw = Cw.getBoundingClientRect(),
        Mw = function(ww) {
          const dw = ww.querySelector(".BagKey"),
            xw = dw.offsetHeight;
          if (0 === xw) return null;
          const sw = ww.getBoundingClientRect(),
            Kw = Math.max(0, dw.getBoundingClientRect().height - xw);
          return {
            right: sw.right,
            bottom: sw.bottom - xw - Ww,
            lift: Kw
          }
        }(Hw);
      if (0 === tw.width || null === Mw) return !1;
      const nw = mw.getBoundingClientRect(),
        Vw = Hw.getBoundingClientRect().top,
        Pw = (0, vw.w)(bw),
        yw = Yw({
          slotsLeft: nw.left,
          slotsRight: nw.right,
          width: tw.width,
          height: tw.height,
          roomWidth: Cw.offsetWidth || tw.width,
          roomHeight: Cw.offsetHeight || tw.height,
          zoneRight: (0, vw.m)(ww),
          rowTop: Vw,
          obstacles: [],
          endRight: Mw.right,
          endBottom: Mw.bottom,
          endLift: Mw.lift,
          touchKeys: (0, sw.m)(ww.querySelectorAll(Jw)),
          keyFaces: fw(ww),
          shopMoved: Sw
        }, (ww => {
          var dw, xw;
          return (0, vw.p)(Nw, bw, {
            ...ww,
            rowTop: Vw,
            obstacles: Pw
          }, `end ${Math.round(Mw.bottom-ww.besideBottom)}:${Math.round(ww.right-ww.left)}x${Math.round(ww.height)}`, !(null !== (dw = ww.judge) && void 0 !== dw && dw) && !(null !== (xw = null === Dw || void 0 === Dw ? void 0 : Dw.overSlots) && void 0 !== xw && xw))
        }));
      return Ew(bw, Dw, yw)
    }

    function Ew(ww, dw, xw) {
      var sw;
      Iw.set(ww, xw), (null === dw || void 0 === dw ? void 0 : dw.overSlots) !== xw.overSlots && ww.classList.toggle("ShopOverSlots", xw.overSlots);
      return (0, vw.G)(ww, dw, xw, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (sw = null === dw || void 0 === dw ? void 0 : dw.overSlots) && void 0 !== sw && sw) !== xw.overSlots
    }

    function fw(ww) {
      return Array.from(ww.querySelectorAll(Jw)).flatMap((ww => {
        const dw = ww.firstElementChild ? (0, Kw.d)(ww) : null;
        return dw && dw.right > dw.left && dw.bottom > dw.top ? [dw] : []
      }))
    }
    const Jw = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8369: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => nw,
      f: () => Vw,
      g: () => Yw,
      h: () => tw,
      j: () => Nw,
      k: () => Iw
    });
    var sw = xw(8321),
      Kw = xw(8344),
      ow = xw(8353),
      vw = xw(1470),
      Ow = xw(7522),
      Ww = xw(8284);
    const Sw = 36;

    function Cw(ww) {
      return {
        box: ww,
        gap: Ww.c.minGap
      }
    }
    const Hw = new WeakMap,
      bw = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function mw(ww, dw) {
      var xw;
      const sw = `${dw.x},${dw.y}`;
      if ((null !== (xw = Hw.get(ww)) && void 0 !== xw ? xw : "0,0") !== sw) {
        Hw.set(ww, sw);
        for (const [xw, Kw] of [
            [bw[0], 0 === dw.x ? "" : `${dw.x}px`],
            [bw[1], 0 === dw.y ? "" : `${dw.y}px`],
            [bw[2], "0,0" === sw ? "" : "1"]
          ]) "" === Kw ? ww.style.removeProperty(xw) : ww.style.setProperty(xw, Kw)
      }
    }
    const Dw = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Yw = ".LeftCentre",
      tw = `${Yw} .CustomIcon`,
      Mw = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      nw = ".InGameHeaderAndChat",
      Vw = `${nw} > .Chat`;

    function Iw(ww) {
      const {
        classList: dw,
        style: xw
      } = ww, sw = dw.contains("Resting") || dw.contains("AutorunHome");
      return [dw.contains("Resting"), sw, xw.display, xw.width, sw ? xw.transform : "" !== xw.transform].join("|")
    }

    function Nw(ww) {
      var dw;
      const xw = ww.documentElement.classList,
        Ww = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Hw = null === Ww || void 0 === Ww ? void 0 : Ww.closest(".BottomMiddleElements"),
        bw = null !== Hw && void 0 !== Hw ? Hw : ww.querySelector(".BottomMiddleElements"),
        Yw = ww.defaultView,
        nw = (0, ow.i)(ww.documentElement, "shop"),
        Vw = (0, Kw.r)(xw) && !nw;
      if (!Ww || !Hw || !Yw || !xw.contains("TouchHotbar") || nw || !Vw && (!xw.contains("TouchHotbarKeysAbove") || !0 !== (null === (dw = Yw.matchMedia) || void 0 === dw ? void 0 : dw.call(Yw, vw.c).matches)) || "hidden" === getComputedStyle(Ww).visibility) return void(bw && mw(bw, {
        x: 0,
        y: 0
      }));
      if (Ww.closest(".InventoryOpen") || ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Iw = function(ww, dw) {
        const xw = ww.querySelector(".JoystickZone .Joystick"),
          Kw = null === xw || void 0 === xw ? void 0 : xw.closest(".JoystickZone");
        if (!xw || !Kw) return null;
        const ow = xw.classList.contains("Resting"),
          vw = ow && ww.documentElement.classList.contains(Ow.d),
          Ww = function(ww) {
            let {
              resting: dw,
              shown: xw,
              placed: sw
            } = ww;
            return dw ? xw ? "drawn" : "none" : xw ? sw ? "hold" : "drawn" : "placeholder"
          }({
            resting: ow || xw.classList.contains("AutorunHome"),
            shown: !vw && "none" !== dw.getComputedStyle(xw).display,
            placed: "" !== xw.style.transform
          });
        if ("hold" === Ww || "none" === Ww) return "hold" === Ww ? "hold" : null;
        const Sw = Kw.getBoundingClientRect();
        if (0 === Sw.width || 0 === Sw.height) return null;
        const Cw = "drawn" === Ww && (ow || xw.classList.contains("AutorunHome")) ? function(ww, dw) {
          const xw = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ww.style.transform),
            sw = parseFloat(ww.style.width);
          if (!xw || !(sw > 0)) return null;
          const Kw = dw.left + Number(xw[1]),
            ow = dw.top + Number(xw[2]);
          return {
            left: Kw,
            top: ow,
            right: Kw + sw,
            bottom: ow + sw
          }
        }(xw, Sw) : null;
        if (Cw) return Cw;
        if ("drawn" === Ww) {
          var Hw;
          const ww = (null !== (Hw = xw.querySelector(".JoystickBase")) && void 0 !== Hw ? Hw : xw).getBoundingClientRect();
          return ww.width > 0 ? (0, sw.d)(ww) : null
        }
        const bw = parseFloat(xw.style.width);
        if (!(bw > 0)) return null;
        const mw = Sw.left + .15 * dw.innerWidth,
          Dw = Sw.top + .5 * dw.innerHeight;
        return {
          left: mw,
          top: Dw,
          right: mw + bw,
          bottom: Dw + bw
        }
      }(ww, Yw);
      if ("hold" === Iw) return;
      mw(Hw, {
        x: 0,
        y: 0
      });
      const Nw = (0, ow.e)(Ww);
      if (0 === Nw.width) return;
      const Pw = {
          left: Math.min(Nw.left, Nw.right - Sw),
          top: Math.min(Nw.top, Nw.bottom - Sw),
          right: Nw.right,
          bottom: Nw.bottom
        },
        yw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Ew = yw && "hidden" !== getComputedStyle(yw).visibility ? (0, ow.e)(yw) : null,
        fw = Ew && Ew.width > 0 && Ew.height > 0 ? [{
          left: Ew.left,
          top: Math.min(Ew.top, Ew.bottom - Sw),
          right: Math.max(Ew.right, Ew.left + Sw),
          bottom: Ew.bottom
        }] : [],
        Jw = Vw ? (0, Kw.w)(Hw) : [],
        pw = (0, sw.m)([...ww.querySelectorAll(Dw), ...Jw]),
        Tw = {
          left: 0,
          top: 0,
          right: Yw.innerWidth,
          bottom: Yw.innerHeight
        };
      if (Vw) return void mw(Hw, function(ww, dw, xw, ow) {
        if (!dw || !(0, sw.h)(ww, (0, sw.t)(dw, Kw.b), 0)) return {
          x: 0,
          y: 0
        };
        const vw = (0, Kw.F)(Math.floor(dw.top - Kw.b - ww.bottom), ow, (dw => ({
          left: ww.left,
          top: ww.top + dw,
          right: ww.right,
          bottom: ww.bottom + dw
        })), (dw => Math.floor(dw - Kw.b - ww.bottom)));
        return ww.top + vw >= xw.top ? {
          x: 0,
          y: vw
        } : {
          x: 0,
          y: 0
        }
      }(Pw, Iw, Tw, fw.concat(pw)));
      var Uw;
      mw(Hw, function(ww, dw, xw, Kw, ow) {
        var vw, Ow, Ww;
        const Sw = dw.map((ww => {
            let {
              box: dw,
              gap: xw
            } = ww;
            return (0, sw.t)(dw, xw)
          })),
          Cw = dw => ({
            left: ww.left + dw.x,
            top: ww.top + dw.y,
            right: ww.right + dw.x,
            bottom: ww.bottom + dw.y
          }),
          Hw = (ww, dw) => !ww.some((ww => (0, sw.h)(Cw(dw), ww, 0)));
        if (Hw(Sw, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const bw = Sw.flatMap((dw => [{
            x: 0,
            y: dw.top - ww.bottom
          }, {
            x: 0,
            y: dw.bottom - ww.top
          }, {
            x: dw.left - ww.right,
            y: 0
          }, {
            x: dw.right - ww.left,
            y: 0
          }])).sort(((ww, dw) => Math.abs(ww.x) + Math.abs(ww.y) - (Math.abs(dw.x) + Math.abs(dw.y)))),
          mw = ww => {
            const dw = Cw(ww);
            return dw.left >= xw.left && dw.top >= xw.top && dw.right <= xw.right && dw.bottom <= xw.bottom
          },
          Dw = null !== (vw = null !== (Ow = null !== (Ww = bw.find((ww => Hw(Sw, ww) && mw(ww) && Hw(Kw, ww) && Hw(ow, ww)))) && void 0 !== Ww ? Ww : bw.find((ww => Hw(Sw, ww) && mw(ww) && Hw(Kw, ww)))) && void 0 !== Ow ? Ow : bw.find(mw)) && void 0 !== vw ? vw : bw[0];
        return {
          x: Math.round(Dw.x),
          y: Math.round(Dw.y)
        }
      }(Pw, (Iw ? [(Uw = Iw, {
        box: Uw,
        gap: Kw.b
      })] : []).concat((0, sw.m)(ww.querySelectorAll(tw)).map(Cw)), Tw, fw, pw.concat((0, sw.m)(ww.querySelectorAll(Mw)))))
    }
  },
  8376: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      f: () => mw,
      g: () => Dw,
      i: () => Vw
    });
    var sw = xw(66),
      Kw = xw(14),
      ow = xw(7543),
      vw = xw(1189),
      Ow = xw(1470),
      Ww = xw(2038),
      Sw = xw(4998),
      Cw = xw(5060),
      Hw = xw(5132);
    const bw = "--touch-hotbar-ends-spare";

    function mw(ww, dw) {
      return parseFloat(getComputedStyle(ww.documentElement).getPropertyValue(dw))
    }

    function Dw(ww) {
      var dw, xw;
      if (mw(ww, bw) >= 0) return "ends";
      const sw = ww.defaultView;
      return (!0 === (null === sw || void 0 === sw || null === (dw = sw.matchMedia) || void 0 === dw ? void 0 : dw.call(sw, Ow.b).matches) || !0 === (null === sw || void 0 === sw || null === (xw = sw.matchMedia) || void 0 === xw ? void 0 : xw.call(sw, Ow.c).matches)) && !ww.documentElement.classList.contains(Hw.k) && mw(ww, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, Yw, , tw] = Hw.N, Mw = new WeakMap;

    function nw(ww) {
      var dw;
      const xw = ow.d.isHeld(),
        sw = (0, Cw.v)(),
        Ww = null !== (dw = Mw.get(sw)) && void 0 !== dw ? dw : new Map,
        Sw = function() {
          const {
            left: ww,
            right: dw
          } = Kw.c.get("notchSize"), {
            style: xw,
            classList: sw
          } = document.documentElement;
          return [...(0, vw.c)(((ww, dw) => [ww, (0, Ow.e)(ww, dw), (0, Ow.h)(ww, dw)])), Kw.c.get("isTouchScreen"), Math.min(ww, dw), Math.max(ww, dw), xw.getPropertyValue("--ui-size"), xw.getPropertyValue(tw), xw.getPropertyValue(Yw), sw.contains(Hw.k)].join("|")
        }(),
        nw = Ww.get(Sw);
      if (void 0 !== nw && ("ends" !== nw.place || nw.join === ww)) return nw.place;
      const Vw = Dw(document);
      return void 0 !== nw ? (nw.join = ww, xw || "bagOnly" !== Vw || (nw.place = Vw), nw.place) : (xw || Number.isNaN(mw(document, bw)) || Mw.set(sw, Ww.set(Sw, {
        place: Vw,
        join: ww
      })), Vw)
    }

    function Vw() {
      const ww = (0, vw.j)(((ww, dw) => `${ww}:${(0,Ow.e)(ww,dw)?"portrait":"landscape"}`)),
        {
          left: dw,
          right: xw
        } = (0, Kw.o)(["notchSize"]).notchSize,
        Cw = (0, Sw.j)(),
        [bw, mw] = (0, sw.useState)((() => nw(Cw))),
        Dw = (0, sw.useCallback)((() => {
          ow.d.heldHudSize() || mw(nw(Cw))
        }), [Cw]);
      return (0, sw.useLayoutEffect)(Dw, [Dw, ww, dw, xw]), (0, Ww.h)(Hw.d, Dw), (0, sw.useEffect)((() => ow.d.onRelease(Dw)), [Dw]), bw
    }
  },
  8325: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      f: () => Hw,
      h: () => Yw
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(8321),
      vw = xw(5132),
      Ow = xw(8329),
      Ww = xw(8331),
      Sw = xw(6990);

    function Cw(ww) {
      const dw = ww.getBoundingClientRect();
      return dw.width > 0 && dw.height > 0 ? (0, ow.d)(dw) : null
    }

    function Hw(ww) {
      if (ww.classList.contains("TouchInventoryKey") && ww.classList.contains("Hidden")) return null;
      const dw = ww.ownerDocument.documentElement.classList,
        xw = ww.classList.contains("ShopKey") ? "HudHide-shop" : ww.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== xw && (dw.contains(xw) || dw.contains("HudHide-inventory")) ? null : Cw(ww)
    }

    function bw(ww) {
      const dw = Cw(ww),
        xw = ww.firstElementChild;
      if (null === dw) return null;
      const {
        x: sw,
        y: Kw
      } = (0, ow.b)(dw), vw = xw.offsetWidth / 2, Ow = xw.offsetHeight / 2;
      return {
        left: sw - vw,
        top: Kw - Ow,
        right: sw + vw,
        bottom: Kw + Ow
      }
    }
    const mw = `.TouchInventoryKey, .TouchSprintKey, ${vw.b}`;

    function Dw(ww, dw) {
      const xw = dw.map((dw => {
        const xw = ww.ownerDocument.createElement("div");
        return xw.className = `TouchSlotProbe TouchSlot${dw}`, {
          slot: dw,
          probe: xw
        }
      }));
      ww.append(...xw.map((ww => {
        let {
          probe: dw
        } = ww;
        return dw
      })));
      try {
        const sw = xw.map((ww => {
          let {
            slot: dw,
            probe: xw
          } = ww;
          return {
            slot: dw,
            face: Cw(xw)
          }
        }));
        if (sw.every((ww => {
            let {
              face: dw
            } = ww;
            return null === dw
          }))) return null;
        const Kw = [...ww.querySelectorAll(":scope > .TouchKeyHit")].filter((ww => ww.classList.contains("BoostKey") || !dw.some((dw => ww.classList.contains(`TouchSlot${dw}`))))).map(bw),
          vw = [...ww.ownerDocument.querySelectorAll(mw)].map(Hw);
        return function(ww, dw) {
          const xw = [...dw],
            sw = [],
            Kw = [];
          for (const {
              face: Ow,
              slot: Sw
            }
            of ww) null !== Ow && (xw.some((ww => (0, ow.h)(Ow, ww, Ww.b))) ? Kw.push(Sw) : (sw.push(Sw), xw.push(Ow)));
          const vw = [...sw, ...Kw];
          return ww.map((ww => {
            let {
              slot: dw,
              face: xw
            } = ww;
            return null === xw ? dw : vw.shift()
          }))
        }(sw, [...Kw, ...vw].filter((ww => null !== ww)))
      } finally {
        for (const {
            probe: ww
          }
          of xw) ww.remove()
      }
    }

    function Yw(ww, dw) {
      const [xw, ow] = (0, sw.useState)((() => (0, Ow.g)(ww)));
      return (0, sw.useLayoutEffect)((() => {
        var xw;
        const sw = dw.current;
        if (!sw) return;
        const Ww = (0, Ow.g)(ww),
          Cw = () => {
            const ww = Dw(sw, Ww);
            ow((dw => {
              const xw = null !== ww && void 0 !== ww ? ww : dw.length === Ww.length ? dw : Ww;
              return xw.join() === dw.join() ? dw : xw
            }))
          };
        Cw(), window.addEventListener("resize", Cw);
        const Hw = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Cw);
        null === Hw || void 0 === Hw || Hw.observe(null !== (xw = sw.closest(".BottomRightElements")) && void 0 !== xw ? xw : sw);
        const bw = [(0, Kw.q)(vw.d, Cw), (0, Kw.q)(Sw.b, Cw), (0, Kw.q)(vw.y, Cw)];
        return () => {
          window.removeEventListener("resize", Cw), null === Hw || void 0 === Hw || Hw.disconnect();
          for (const ww of bw) ww()
        }
      }), [ww, dw]), xw.length === (0, Ow.g)(ww).length ? xw : (0, Ow.g)(ww)
    }
  },
  8321: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Hw,
      C: () => tw,
      F: () => ow,
      b: () => Kw,
      c: () => Sw,
      d: () => sw,
      e: () => Mw,
      h: () => Yw,
      i: () => bw,
      j: () => vw,
      m: () => Ww,
      q: () => mw,
      t: () => Ow,
      x: () => Cw,
      y: () => Dw
    });
    const sw = ww => ({
      left: ww.left,
      top: ww.top,
      right: ww.right,
      bottom: ww.bottom
    });

    function Kw(ww) {
      return {
        x: (ww.left + ww.right) / 2,
        y: (ww.top + ww.bottom) / 2
      }
    }

    function ow(ww) {
      return 0 === ww.length ? null : ww.reduce(((ww, dw) => ({
        left: Math.min(ww.left, dw.left),
        top: Math.min(ww.top, dw.top),
        right: Math.max(ww.right, dw.right),
        bottom: Math.max(ww.bottom, dw.bottom)
      })))
    }

    function vw(ww, dw) {
      const xw = Math.max(0, (dw - (ww.right - ww.left)) / 2),
        sw = Math.max(0, (dw - (ww.bottom - ww.top)) / 2);
      return {
        left: ww.left - xw,
        top: ww.top - sw,
        right: ww.right + xw,
        bottom: ww.bottom + sw
      }
    }

    function Ow(ww, dw) {
      return {
        left: ww.left - dw,
        top: ww.top - dw,
        right: ww.right + dw,
        bottom: ww.bottom + dw
      }
    }

    function Ww(ww) {
      return Array.from(ww).flatMap((ww => {
        const dw = ww.getBoundingClientRect();
        return dw.width > 0 && dw.height > 0 ? [sw(dw)] : []
      }))
    }

    function Sw(ww, dw) {
      return dw.x >= ww.left && dw.x <= ww.right && dw.y >= ww.top && dw.y <= ww.bottom
    }

    function Cw(ww, dw, xw) {
      let sw = null,
        ow = 1 / 0;
      for (const {
          id: Kw,
          box: vw
        }
        of dw) {
        const dw = (vw.right - vw.left) * (vw.bottom - vw.top);
        Sw(vw, ww) && dw < ow && (ow = dw, sw = Kw)
      }
      if (null !== sw) return sw;
      let Ow = 1 / 0;
      for (const {
          id: Ww,
          box: Cw
        }
        of dw) {
        if (!Sw(vw(Cw, xw), ww)) continue;
        const dw = Kw(Cw),
          ow = Math.hypot(ww.x - dw.x, ww.y - dw.y);
        ow < Ow && (Ow = ow, sw = Ww)
      }
      return sw
    }

    function Hw(ww, dw, xw) {
      return {
        left: xw.left,
        top: xw.top,
        right: ww - xw.right,
        bottom: dw - xw.bottom
      }
    }

    function bw(ww, dw, xw, sw) {
      const Kw = (ww, dw, xw) => Math.max(Math.min(dw, 0), Math.min(Math.max(xw, 0), ww));
      return {
        x: Kw(dw, sw.left - ww.left, sw.right - ww.right),
        y: Kw(xw, sw.top - ww.top, sw.bottom - ww.bottom)
      }
    }

    function mw(ww, dw, xw, sw, Kw) {
      const ow = ww.dx * sw + dw,
        vw = ww.dy * Kw + xw,
        Ow = ww => Math.max(-1, Math.min(1, ww));
      return {
        dx: Ow(ow / sw),
        dy: Ow(vw / Kw)
      }
    }

    function Dw(ww, dw, xw, sw) {
      return dw <= 0 || xw <= 0 ? 1 : Math.max(.05, Math.min(1, ww / dw, sw / xw))
    }

    function Yw(ww, dw, xw) {
      return Math.min(ww.right, dw.right) - Math.max(ww.left, dw.left) > xw && Math.min(ww.bottom, dw.bottom) - Math.max(ww.top, dw.top) > xw
    }

    function tw(ww, dw) {
      const xw = (ww, dw, xw, sw) => dw - ww > sw - xw ? xw - ww > dw - sw ? sw - dw : xw - ww : ww < xw ? xw - ww : dw > sw ? sw - dw : 0;
      return {
        x: xw(ww.left, ww.right, dw.left, dw.right),
        y: xw(ww.top, ww.bottom, dw.top, dw.bottom)
      }
    }

    function Mw(ww, dw, xw) {
      return Yw(ww, {
        left: 0,
        top: 0,
        right: dw,
        bottom: xw
      }, 0)
    }
  },
  8338: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => Mw,
      C: () => tw,
      G: () => Yw,
      d: () => Hw,
      g: () => Jw,
      h: () => fw,
      j: () => bw,
      l: () => nw,
      m: () => Dw,
      n: () => Ew,
      r: () => Tw,
      v: () => pw,
      w: () => mw
    });
    var sw = xw(8321),
      Kw = xw(5060);
    const ow = {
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
        ...Object.fromEntries(Kw.K.map((ww => [ww, "menu"])))
      },
      vw = {
        ...ow,
        ...Object.fromEntries(Kw.$.map((ww => [ww, "menuRow"])))
      },
      Ow = ["menuRow", "menuChat", "social"],
      Ww = Kw.D.filter((ww => !Ow.includes(ww))),
      Sw = Ww.filter((ww => !(0, Kw.V)(ww, !0) && "chat" !== ww && "quickChat" !== ww)).flatMap((ww => "menu" === ww ? ["menuRow", ...Kw.$] : [ww])),
      Cw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = dw ? vw : ow;
        return (dw ? Sw : Ww).filter((dw => xw[dw] === ww))
      },
      Hw = new Set(Cw("cluster")),
      bw = new Set(Cw("inventory")),
      mw = ww => "inventory" === ww || bw.has(ww),
      Dw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = (dw ? vw : ow)[ww];
        return void 0 === xw ? [] : [xw, ...Dw(xw, dw)]
      },
      Yw = function(ww) {
        return [ww, ...Dw(ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      tw = (ww, dw, xw) => "bag" === ww && dw ? xw("inventory") ? ["inventory"] : xw("shop") ? [ww, "shop"] : [ww] : [ww],
      Mw = (ww, dw, xw, Kw) => {
        const ow = ww => {
          const ow = dw[ww],
            {
              x: vw,
              y: Ow
            } = ow && Kw(ww) ? (0, sw.C)(ow, xw) : {
              x: 0,
              y: 0
            };
          return ow && {
            left: ow.left + vw,
            top: ow.top + Ow,
            right: ow.right + vw,
            bottom: ow.bottom + Ow
          }
        };
        return ww.flatMap((ww => {
          const vw = dw[ww];
          if ("inventory" !== ww || !vw || vw.right - vw.left <= xw.right - xw.left && vw.bottom - vw.top <= xw.bottom - xw.top) return [ww];
          const [Ow, Ww] = [ow("shop"), ow("bag")];
          return Ow && Ww && !(0, sw.h)(Ow, Ww, 0) ? ["shop", "bag"].filter(Kw) : [ww]
        }))
      },
      nw = new Map([
        ["cluster", Hw],
        ["inventory", bw]
      ]),
      Vw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: ww,
          label: `hudLayout:${ww}`,
          ...Kw.B[ww],
          parent: (dw ? vw : ow)[ww]
        }
      },
      Iw = ["cluster"],
      Nw = ww => {
        const dw = ww ? vw : ow,
          xw = dw => [dw, ...Cw(dw, ww).flatMap(xw)],
          sw = [...Iw, ...(ww ? Sw : Ww).filter((ww => !Iw.includes(ww) && !dw[ww]))];
        return sw.flatMap(xw).map((dw => Vw(dw, ww)))
      },
      Pw = Nw(!1),
      yw = Nw(!0),
      Ew = ww => ww ? yw : Pw,
      fw = Object.fromEntries(Kw.D.map((ww => [ww, Vw(ww)]))),
      Jw = "data-hud-el";

    function pw(ww, dw, xw, sw) {
      const Kw = xw(function(ww, dw) {
          return "attack" !== ww || dw ? fw[ww].label : "hudLayout:attackContext"
        }(ww, dw)),
        ow = sw[ww];
      return ow ? xw("hudLayout:slotWithKey", {
        slot: Kw,
        key: ow
      }) : Kw
    }

    function Tw(ww, dw, xw, sw) {
      return ww.map((ww => pw(ww, dw, xw, sw))).join(", ")
    }
  },
  8329: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      c: () => Kw,
      f: () => sw,
      g: () => ow,
      h: () => Hw,
      l: () => Ww,
      p: () => Cw,
      t: () => Sw,
      w: () => Ow
    });
    const sw = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Kw = {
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

    function ow(ww) {
      return ww ? ["X"] : ["P", "X"]
    }
    const vw = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function Ow(ww) {
      const dw = ww.querySelector(".InGameUi .TouchComponentsButtons");
      if (!dw) return vw;
      const xw = {},
        Kw = {};
      for (const vw of sw) {
        const ww = dw.querySelector(`.TouchSlot${vw} > .TouchKey`);
        if (ww) {
          var ow, Ow;
          xw[vw] = ww.cloneNode(!0);
          const dw = (null !== (ow = null === (Ow = ww.querySelector(".TouchKeyLabel")) || void 0 === Ow ? void 0 : Ow.textContent) && void 0 !== ow ? ow : "").split(/\s+/).filter((ww => !/[\d\xd7]/.test(ww))).join(" ");
          dw && (Kw[vw] = dw)
        }
      }
      const Ww = dw => {
          const xw = ww.querySelector(`.InGameUi ${dw}`);
          return null !== xw && !xw.classList.contains("Hidden")
        },
        Sw = [...ww.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ww => ww.cloneNode(!0)));
      return {
        faces: Object.keys(xw).length > 0 ? xw : null,
        names: Kw,
        shop: Ww(".TouchInventoryKey.ShopKey"),
        bag: Ww(".TouchInventoryKey.BagKey"),
        sprint: Ww(".TouchSprintHit"),
        items: Sw.length > 0 ? Sw : null
      }
    }

    function Ww(ww, dw) {
      const {
        faces: xw
      } = ww;
      return null === xw || sw.some((ww => Kw[ww] === dw && void 0 !== xw[ww]))
    }

    function Sw(ww, dw) {
      const xw = {};
      for (const sw of [...ow(dw), "G"]) {
        const dw = ww.names[sw];
        dw && (xw[Kw[sw]] = dw)
      }
      return xw
    }

    function Cw(ww, dw) {
      const {
        faces: xw
      } = ww;
      if (null === xw) return [];
      const sw = new Set(Object.keys(xw).map((ww => Kw[ww])));
      return ow(dw).filter((ww => !sw.has(Kw[ww])))
    }

    function Hw(ww, dw) {
      ww.replaceChildren(...[...dw.childNodes].map((ww => ww.cloneNode(!0))))
    }
  },
  8331: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      c: () => Cw
    });
    var sw = xw(8321),
      Kw = xw(8338),
      ow = xw(5060),
      vw = xw(5114);
    const Ow = 2,
      Ww = new Set(["effects"]),
      Sw = (ww, dw, xw, sw) => {
        const Ow = (0, Kw.m)(dw, sw).includes(ww) ? ww : (0, Kw.m)(ww, sw).includes(dw) ? dw : null;
        if (null === Ow || "joystick" === Ow || "chat" === Ow) return !1;
        const Ww = Ow === ww ? dw : ww;
        if ((0, ow.Z)(Ow)) return (0, vw.z)(Ww, xw.hudElements[Ww], sw);
        if ("hotbar" !== Ow || !(0, Kw.w)(Ww)) return !0;
        if ((0, ow.S)(xw.hudElements[Ww]) || (0, ow.S)(xw.hudElements.inventory)) return !1;
        return !(xw.hudLocked.includes(Ww) || xw.hudLocked.includes("inventory")) || (0, ow.Q)(xw.hudElements.hotbar)
      };

    function Cw(ww, dw, xw) {
      let vw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Cw = ww => (0, Kw.G)(ww, vw).some((ww => (0, ow.A)(xw.hudElements, ww)));
      if (Cw(ww) || Ww.has(ww)) return [];
      const Hw = ww => {
          var dw, sw;
          return "shop" === ww && 1 !== (null !== (dw = null === (sw = xw.hudElements.bag) || void 0 === sw ? void 0 : sw[2]) && void 0 !== dw ? dw : 1) || (0, Kw.G)(ww, vw).some((ww => void 0 !== xw.hudElements[ww]))
        },
        bw = Kw.l.get(ww),
        mw = dw.filter((dw => {
          let {
            id: xw
          } = dw;
          return bw ? bw.has(xw) && !Cw(xw) : xw === ww
        })),
        Dw = new Set;
      for (const Kw of dw) Kw.id === ww || null !== bw && void 0 !== bw && bw.has(Kw.id) || Dw.has(Kw.id) || Cw(Kw.id) || Ww.has(Kw.id) || mw.some((ww => {
        let {
          id: dw,
          box: ow
        } = ww;
        return !Sw(dw, Kw.id, xw, vw) && (Hw(dw) || Hw(Kw.id)) && (0, sw.h)(ow, Kw.box, Ow)
      })) && Dw.add(Kw.id);
      return [...Dw]
    }
  },
  8284: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);