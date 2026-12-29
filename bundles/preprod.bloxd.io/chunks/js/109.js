export const id = 109;
export const ids = [109];
export const modules = {
  8235: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      g: () => Rh,
      i: () => Hh,
      m: () => oh
    });
    var xh = Bh(7420),
      Vh = Bh(8204),
      kh = Bh(5002);
    const Oh = [{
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
      vh = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Zh(hh) {
      return Oh.find((bh => hh.matches(bh.key)))
    }

    function Rh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = Zh(hh)) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null
    }

    function nh(hh) {
      const bh = hh.getBoundingClientRect(),
        Bh = function(hh) {
          var bh;
          const Bh = Zh(hh),
            xh = null === (bh = hh.parentElement) || void 0 === bh ? void 0 : bh.style;
          return Bh && xh ? {
            x: parseFloat(xh.getPropertyValue(Bh.x)) || 0,
            y: parseFloat(xh.getPropertyValue(Bh.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(hh);
      return {
        left: bh.left - Bh.x,
        top: bh.top - Bh.y,
        right: bh.right - Bh.x,
        bottom: bh.bottom - Bh.y,
        width: bh.width,
        height: bh.height,
        move: Bh
      }
    }

    function oh(hh, bh) {
      return hh.classList.contains((0, kh.N)(bh))
    }

    function Wh(hh, bh) {
      return ["hotbar", "inventory", bh].some((bh => hh.classList.contains((0, kh.N)(bh)) || "" !== hh.style.getPropertyValue((0, kh.V)(bh))))
    }

    function Th(hh) {
      return Math.abs(hh) < 1 ? 0 : Math.round(hh)
    }

    function Hh(hh) {
      var bh, Bh;
      let kh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(hh) {
        var bh;
        const Bh = hh.defaultView;
        if (!Bh || !hh.body) return null;
        let xh = th.get(hh);
        null !== (bh = xh) && void 0 !== bh && bh.isConnected || (xh = hh.createElement("div"), xh.setAttribute("aria-hidden", "true"), xh.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", hh.body.appendChild(xh), th.set(hh, xh));
        const Vh = xh.getBoundingClientRect();
        if (Vh.width <= 0 || Vh.height <= 0) return null;
        return {
          top: Vh.top,
          right: Bh.innerWidth - Vh.right,
          bottom: Bh.innerHeight - Vh.bottom,
          left: Vh.left
        }
      }(hh);
      const Zh = hh.querySelector(vh),
        Rh = hh.defaultView;
      if (!Zh || !Rh || null === kh || Zh.classList.contains("InventoryOpen") || Zh.closest(".TouchInventoryOpen") || Zh.querySelector("[data-pressing]")) return;
      const Hh = xh.d.heldHudSize(),
        fh = (0, Vh.D)(null !== (bh = null === Hh || void 0 === Hh ? void 0 : Hh.width) && void 0 !== bh ? bh : Rh.innerWidth, null !== (Bh = null === Hh || void 0 === Hh ? void 0 : Hh.height) && void 0 !== Bh ? Bh : Rh.innerHeight, kh),
        Xh = Oh.map((bh => {
          var Bh;
          const xh = Zh.querySelector(bh.key),
            Vh = xh ? nh(xh) : null;
          return {
            vars: bh,
            was: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.move) && void 0 !== Bh ? Bh : {
              x: 0,
              y: 0
            },
            box: Vh && Vh.width > 0 && Vh.height > 0 ? Vh : null,
            placed: Wh(hh.documentElement, bh.id),
            ownMove: oh(hh.documentElement, bh.id)
          }
        })),
        [Kh, mh] = Xh,
        wh = Kh.box && mh.box && !Kh.ownMove && !mh.ownMove && (Kh.placed || mh.placed) && Kh.box.left < mh.box.right && mh.box.left < Kh.box.right ? (0, Vh.I)([Kh.box, mh.box]) : null;
      for (const {
          vars: xh,
          was: Oh,
          box: vh,
          placed: nh
        }
        of Xh) {
        let hh = {
          x: 0,
          y: 0
        };
        if (nh && !vh) continue;
        const bh = null !== wh && void 0 !== wh ? wh : nh ? vh : null;
        if (bh) {
          const Bh = (0, Vh.G)(bh, fh);
          hh = {
            x: Th(Bh.x),
            y: Th(Bh.y)
          }
        }
        hh.x === Oh.x && hh.y === Oh.y || (0 === hh.x && 0 === hh.y ? (Zh.style.removeProperty(xh.x), Zh.style.removeProperty(xh.y), xh.on && Zh.style.removeProperty(xh.on)) : (Zh.style.setProperty(xh.x, `${hh.x}px`), Zh.style.setProperty(xh.y, `${hh.y}px`), xh.on && Zh.style.setProperty(xh.on, "1")))
      }
    }
    const th = new WeakMap
  },
  8231: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Th,
      B: () => Rh,
      F: () => Hh,
      J: () => ih,
      K: () => Yh,
      L: () => nh,
      c: () => Vh,
      f: () => kh,
      h: () => fh,
      j: () => vh,
      k: () => Oh,
      l: () => wh,
      m: () => oh,
      o: () => Ch,
      r: () => Zh,
      u: () => mh,
      y: () => th
    });
    var xh = Bh(8208);
    const Vh = 6,
      kh = 4,
      Oh = ["HudMove-inventory", "HudLocked-inventory"],
      vh = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Zh(hh) {
      return hh.contains("TouchHotbar") && !hh.contains("TouchHotbarKeysAbove") && !Oh.some((bh => hh.contains(bh)))
    }

    function Rh(hh) {
      let {
        left: bh,
        right: Bh,
        height: xh,
        rowTop: Oh,
        besideBottom: vh,
        obstacles: Zh
      } = hh;
      const Rh = Zh.filter((hh => hh.left < Bh + Vh && hh.right > bh - Vh));
      let nh = vh;
      for (let Vh = 0; Vh <= Rh.length; Vh++) {
        const hh = Rh.filter((hh => hh.top < nh + kh && hh.bottom > nh - xh - kh));
        if (0 === hh.length) break;
        nh = Math.min(...hh.map((hh => hh.top))) - kh
      }
      return nh === vh ? null : Math.ceil(Oh - nh)
    }

    function nh(hh) {
      let {
        start: bh,
        end: Bh,
        width: xh,
        zoneRight: kh
      } = hh;
      const Oh = Math.max(0, Math.floor(Bh - bh - xh));
      return null === kh ? 0 : Math.min(Oh, Math.max(0, Math.ceil(kh + Vh - bh)))
    }

    function oh(hh) {
      var bh;
      const Bh = hh.querySelector(".JoystickZone"),
        xh = null === Bh || void 0 === Bh ? void 0 : Bh.getBoundingClientRect();
      if (!Bh || !xh || 0 === xh.width) return null;
      const Vh = null === (bh = Bh.parentElement) || void 0 === bh ? void 0 : bh.getBoundingClientRect();
      return Vh && Vh.width > 0 ? Math.min(xh.right, Vh.left + Vh.width * Wh) : xh.right
    }
    const Wh = .35;

    function Th(hh) {
      return Array.from(hh.children).filter((hh => !hh.classList.contains("HotBarRow")))
    }

    function Hh(hh, bh, Bh, xh) {
      let Vh = hh;
      for (let kh = 0; kh < bh.length; kh++) {
        const hh = Bh(Vh),
          kh = bh.filter((bh => bh.left < hh.right && bh.right > hh.left && bh.top < hh.bottom && bh.bottom > hh.top));
        if (0 === kh.length) break;
        Vh = xh(Math.min(...kh.map((hh => hh.top))))
      }
      return Vh
    }

    function th(hh) {
      return function(hh) {
        const bh = [],
          Bh = (hh, xh) => {
            const Vh = hh.getBoundingClientRect();
            if (Vh.width > 0 && Vh.height > 0) bh.push(hh);
            else if (xh < 2)
              for (const bh of Array.from(hh.children)) Bh(bh, xh + 1)
          };
        for (const xh of hh) Bh(xh, 0);
        return bh
      }(Th(hh).flatMap((hh => hh.classList.contains("AuraBarWrapper") ? [] : hh.classList.contains("BottomScreenStatBarList") ? Array.from(hh.children) : [hh]))).filter((hh => !hh.matches(fh)))
    }
    const fh = "[data-over-keys]",
      Xh = 8;

    function Kh(hh, bh, Bh) {
      const xh = (hh.top + hh.bottom) / 2;
      let Vh = hh.bottom;
      for (let Oh = 0; Oh <= bh.length; Oh++) {
        const Bh = Vh - (hh.bottom - hh.top),
          kh = bh.filter((bh => bh.left < hh.right && bh.right > hh.left && bh.top < Vh + Xh && bh.bottom > Bh));
        if (0 === kh.length) break;
        const Oh = kh.reduce(((hh, bh) => bh.top < hh.top ? bh : hh));
        if (Oh.top < xh && Oh.bottom < hh.bottom) return 0;
        Vh = Oh.top - Xh
      }
      const kh = Math.ceil(hh.bottom - Vh);
      return hh.top - kh < Bh ? 0 : kh
    }

    function mh(hh) {
      const bh = hh.querySelector(".BottomMiddleElements"),
        Bh = bh ? Array.from(bh.querySelectorAll(fh)) : [];
      if (0 === Bh.length || hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Vh = Array.from(hh.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(xh.d).filter((hh => null !== hh));
      for (const xh of Bh) {
        const hh = xh.getBoundingClientRect(),
          bh = parseFloat(xh.style.getPropertyValue("--over-keys-lift")) || 0,
          Bh = hh.width > 0 ? Kh({
            left: hh.left,
            top: hh.top + bh,
            right: hh.right,
            bottom: hh.bottom + bh
          }, Vh, 0) : 0;
        Bh !== bh && (0 === Bh ? xh.style.removeProperty("--over-keys-lift") : xh.style.setProperty("--over-keys-lift", `${Bh}px`))
      }
    }

    function wh(hh, bh) {
      var Bh;
      const xh = null === (Bh = hh.querySelector(":scope > .AuraBarWrapper")) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect();
      return (xh && xh.height > 0 ? xh.top : bh) - kh
    }
    const lh = ".BottomScreenMessage, [data-passing-over-row]";

    function Ch(hh, bh, Bh, xh, Vh) {
      const kh = hh => hh.map((hh => hh.getBoundingClientRect())),
        Oh = Rh({
          ...Bh,
          obstacles: kh(Bh.obstacles.filter((hh => !hh.matches(lh))))
        }),
        vh = bh.ownerDocument.defaultView,
        Zh = `${null===vh||void 0===vh?void 0:vh.innerWidth}x${null===vh||void 0===vh?void 0:vh.innerHeight}:${xh}:${Math.round(Bh.rowTop)}`,
        nh = hh.get(bh),
        oh = (null === nh || void 0 === nh ? void 0 : nh.at) === Zh ? (Wh = nh.rise, Th = Oh, null === Wh ? Th : null === Th ? Wh : Math.max(Wh, Th)) : Oh;
      var Wh, Th;
      const Hh = Rh({
        ...Bh,
        besideBottom: null === oh ? Bh.besideBottom : Bh.rowTop - oh,
        obstacles: kh(Bh.obstacles)
      });
      return Vh && hh.set(bh, {
        at: Zh,
        rise: oh
      }), null !== Hh && void 0 !== Hh ? Hh : oh
    }

    function ih(hh, bh, Bh, xh) {
      var Vh;
      return (null === bh || void 0 === bh ? void 0 : bh.shift) !== Bh.shift && hh.style.setProperty(xh.shift, `${Bh.shift}px`), (null === bh || void 0 === bh ? void 0 : bh.rise) !== Bh.rise && Yh(hh, xh.riseClass, xh.rise, Bh.rise), (null !== (Vh = null === bh || void 0 === bh ? void 0 : bh.shift) && void 0 !== Vh ? Vh : 0) !== Bh.shift
    }

    function Yh(hh, bh, Bh, xh) {
      hh.classList.toggle(bh, null !== xh), null === xh ? hh.style.removeProperty(Bh) : hh.style.setProperty(Bh, `${xh}px`)
    }
  },
  8244: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh
    });
    var xh = Bh(8231),
      Vh = Bh(5002),
      kh = Bh(1384),
      Oh = Bh(8235);
    const vh = new WeakMap,
      Zh = new WeakMap,
      Rh = new WeakMap,
      nh = 1.9;

    function oh(hh) {
      Wh(hh) && Wh(hh)
    }

    function Wh(hh) {
      var bh, Bh, oh;
      const Wh = hh.documentElement,
        Th = Wh.classList;
      if (!Th.contains("TouchHotbar") || !Th.contains("TouchHotbarKeysAbove") || xh.k.some((hh => Th.contains(hh))) || !1 !== (null === (bh = hh.defaultView) || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh ? void 0 : Bh.call(bh, kh.g).matches)) return !1;
      const Hh = hh.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        th = null === Hh || void 0 === Hh ? void 0 : Hh.closest(".BottomMiddleElements"),
        fh = null === Hh || void 0 === Hh ? void 0 : Hh.parentElement,
        Xh = null === fh || void 0 === fh ? void 0 : fh.querySelector(".HotBarGameItemsContainer");
      if (!Hh || !th || !fh || !Xh || th.classList.contains("TouchInventoryOpen") || Hh.querySelector("[data-pressing]")) return !1;
      const Kh = function(hh, bh) {
          const Bh = hh.getBoundingClientRect();
          if (0 === Bh.width) return null;
          const xh = [Bh, ...Array.from(hh.children).filter((hh => {
            const Bh = (0, Oh.g)(hh);
            return null !== Bh && !(0, Oh.m)(bh, Bh)
          })).map((hh => (0, Oh.c)(hh))).filter((hh => hh.width > 0))];
          return {
            left: Math.min(...xh.map((hh => hh.left))),
            top: Math.min(...xh.map((hh => hh.top))),
            right: Math.max(...xh.map((hh => hh.right))),
            bottom: Math.max(...xh.map((hh => hh.bottom)))
          }
        }(Hh, Wh),
        mh = Zh.get(th),
        wh = {
          shift: 0,
          rise: null
        };
      let lh = 0;
      if (Kh) {
        var Ch;
        const bh = Xh.getBoundingClientRect(),
          Bh = Kh.right - Kh.left,
          kh = Kh.bottom - Kh.top;
        wh.shift = (0, xh.L)({
          start: bh.left,
          end: bh.right,
          width: Bh,
          zoneRight: (0, xh.m)(hh)
        });
        const Zh = fh.getBoundingClientRect().top,
          Rh = (0, xh.l)(th, Zh),
          oh = (0, xh.y)(th).filter((hh => !hh.classList.contains("BottomScreenMessage"))),
          Th = bh.left + wh.shift;
        if (wh.rise = (0, xh.o)(vh, th, {
            left: Th,
            right: Th + Bh,
            height: kh,
            rowTop: Zh,
            besideBottom: Rh,
            obstacles: oh
          }, `${Math.round(bh.left)}+${wh.shift}:${Math.round(Bh)}x${Math.round(kh)}`, (null !== (Ch = null === mh || void 0 === mh ? void 0 : mh.shift) && void 0 !== Ch ? Ch : 0) === wh.shift), (0, Oh.m)(Wh, "shop") || (0, Oh.m)(Wh, "bag")) {
          const bh = nh * (0, Vh.$)(hh),
            Bh = null !== wh.rise ? Zh - wh.rise : Zh - xh.f - (Hh.classList.contains("NoAuraBar") ? 0 : bh);
          lh = Math.round(Zh - xh.f - bh - Bh)
        }
      }
      return Zh.set(th, wh), (null !== (oh = Rh.get(th)) && void 0 !== oh ? oh : 0) !== lh && (0 === lh ? th.style.removeProperty("--touch-keys-above-moved-drop") : th.style.setProperty("--touch-keys-above-moved-drop", `${lh}px`), Rh.set(th, lh)), (0, xh.J)(th, mh, wh, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8199: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Lh,
      c: () => Ch
    });
    var xh = Bh(8204),
      Vh = Bh(8208),
      kh = Bh(1384),
      Oh = Bh(8231),
      vh = Bh(8235);
    const Zh = 6;
    var Rh = Bh(8244);
    const nh = 8,
      oh = 10,
      Wh = 6.5;

    function Th(hh) {
      var bh, Bh, xh, kh;
      const vh = hh.querySelector(".BottomMiddleElements"),
        Zh = null === vh || void 0 === vh || null === (bh = vh.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === bh ? void 0 : bh.getBoundingClientRect();
      if (!vh || !Zh || 0 === Zh.width || vh.classList.contains("TouchInventoryOpen")) return;
      const Rh = null === (Bh = vh.querySelector(":scope > .AuraBarWrapper")) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect(),
        Th = parseFloat(null !== (xh = null === (kh = hh.defaultView) || void 0 === kh ? void 0 : kh.getComputedStyle(hh.documentElement).fontSize) && void 0 !== xh ? xh : "") || 16,
        Hh = [...(0, Oh.y)(vh), ...Array.from(vh.querySelectorAll(Oh.h)), ...Array.from(vh.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((hh => hh.classList.contains("TouchInventoryKey") ? (0, Vh.d)(hh) : hh.getBoundingClientRect())).filter((hh => null !== hh && hh.right > hh.left && hh.bottom > hh.top)),
        th = Rh && Rh.height > 0 ? null : function(hh) {
          let {
            slotsLeft: bh,
            slotsRight: Bh,
            slotsTop: xh,
            reach: Vh,
            minRoom: kh,
            boxes: Oh
          } = hh, vh = Bh + nh;
          for (const Rh of Oh) Rh.left < Bh && Rh.right > bh && Rh.top < xh && Rh.bottom > xh - Vh && (vh = Math.min(vh, Rh.left));
          const Zh = Math.floor(vh - nh - bh);
          return Zh >= kh ? Zh : null
        }({
          slotsLeft: Zh.left,
          slotsRight: Zh.right,
          slotsTop: Zh.top,
          reach: Wh * Th,
          minRoom: oh * Th,
          boxes: Hh
        }),
        fh = null === th ? "" : `${th}px`;
      vh.style.getPropertyValue("--selected-name-room") !== fh && (0, Oh.K)(vh, "NameOverSlots", "--selected-name-room", th)
    }
    var Hh = Bh(8246);

    function th(hh) {
      var bh, Bh, xh, Vh;
      let kh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bh => (0, Oh.B)({
        ...hh,
        ...bh
      });
      if (hh.shopMoved) return {
        overSlots: !0,
        shift: (0, Oh.L)({
          start: hh.slotsLeft,
          end: hh.slotsRight,
          width: hh.width,
          zoneRight: hh.zoneRight
        }),
        rise: null
      };
      const vh = null !== (bh = hh.endLift) && void 0 !== bh ? bh : 0,
        Zh = Math.min(null !== (Bh = hh.roomWidth) && void 0 !== Bh ? Bh : hh.width, hh.width),
        Rh = Math.min(null !== (xh = hh.roomHeight) && void 0 !== xh ? xh : hh.height, hh.height),
        nh = vh > 0 || Zh !== hh.width || Rh !== hh.height,
        oh = {
          left: hh.endRight - Zh,
          right: hh.endRight,
          height: Rh,
          besideBottom: hh.endBottom,
          judge: nh
        },
        Wh = function(hh, bh, Bh, xh) {
          const Vh = Oh.c;
          return Kh(hh, bh, Bh, xh, hh.touchKeys, Vh, (hh => ({
            left: bh.left - Vh,
            top: hh - bh.height - Vh,
            right: bh.right + Vh,
            bottom: hh + Vh
          })))
        }(hh, oh, kh(oh), kh);
      if (!nh) return {
        overSlots: !1,
        shift: 0,
        rise: fh(hh, Xh(hh, oh, Wh, kh))
      };
      const Th = hh.endBottom - vh,
        Hh = null === Wh ? Th : Math.min(Th, hh.rowTop - Wh),
        th = {
          left: hh.endRight - hh.width,
          right: hh.endRight,
          height: hh.height,
          besideBottom: Hh
        },
        mh = Hh === Th ? kh(th) : null !== (Vh = kh(th)) && void 0 !== Vh ? Vh : Math.ceil(hh.rowTop - Hh);
      return {
        overSlots: !1,
        shift: 0,
        rise: fh(hh, Xh(hh, th, mh, kh))
      }
    }

    function fh(hh, bh) {
      return null === bh ? null : Math.min(bh, Math.max(0, Math.floor(hh.rowTop - hh.height)))
    }

    function Xh(hh, bh, Bh, xh) {
      var Vh;
      const kh = bh.right - Math.max(hh.width, mh);
      return Kh(hh, bh, Bh, xh, null !== (Vh = hh.keyFaces) && void 0 !== Vh ? Vh : [], Oh.f, (Bh => ({
        left: kh,
        top: Bh - Math.max(hh.height, mh),
        right: bh.right,
        bottom: Bh
      })))
    }

    function Kh(hh, bh, Bh, xh, Vh, kh, vh) {
      return (0, Oh.F)(Bh, Vh, (Bh => vh(null === Bh ? bh.besideBottom : hh.rowTop - Bh)), (Bh => {
        var Vh;
        const Oh = Bh - kh;
        return null !== (Vh = xh({
          ...bh,
          besideBottom: Oh,
          judge: !0
        })) && void 0 !== Vh ? Vh : Math.ceil(hh.rowTop - Oh)
      }))
    }
    const mh = 36,
      wh = new WeakMap,
      lh = new WeakMap;

    function Ch(hh) {
      let {
        inGame: bh = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      ih(hh) && ih(hh), (0, Rh.e)(hh), (0, Hh.q)(hh), bh && (0, vh.i)(hh), (0, Oh.u)(hh), Th(hh)
    }

    function ih(hh) {
      var bh, Bh;
      const Vh = hh.documentElement.classList,
        Rh = (0, vh.m)(hh.documentElement, "shop"),
        nh = hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        oh = null === nh || void 0 === nh ? void 0 : nh.parentElement,
        Wh = null === nh || void 0 === nh ? void 0 : nh.closest(".BottomMiddleElements"),
        Th = null === Wh || void 0 === Wh ? void 0 : Wh.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!nh || !oh || !Wh || !Th || Wh.classList.contains("TouchInventoryOpen")) return !1;
      const Hh = wh.get(Wh);
      if (function(hh, bh) {
          var Bh;
          return !(!hh.contains("TouchHotbar") || !hh.contains("TouchHotbarBagOnly")) && (Oh.k.some((bh => hh.contains(bh))) || hh.contains("HudMove-shop") && !0 === (null === bh || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh ? void 0 : Bh.call(bh, kh.g).matches))
        }(Vh, hh.defaultView)) return Yh(Wh, Hh, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, Oh.r)(Vh) || Rh && (null === (bh = hh.defaultView) || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh || !Bh.call(bh, kh.e).matches)) return !1;
      const fh = nh.getBoundingClientRect(),
        Xh = function(hh) {
          const bh = hh.querySelector(".BagKey"),
            Bh = bh.offsetHeight;
          if (0 === Bh) return null;
          const xh = hh.getBoundingClientRect(),
            Vh = Math.max(0, bh.getBoundingClientRect().height - Bh);
          return {
            right: xh.right,
            bottom: xh.bottom - Bh - Zh,
            lift: Vh
          }
        }(oh);
      if (0 === fh.width || null === Xh) return !1;
      const Kh = Th.getBoundingClientRect(),
        mh = oh.getBoundingClientRect().top,
        Ch = (0, Oh.y)(Wh),
        ih = th({
          slotsLeft: Kh.left,
          slotsRight: Kh.right,
          width: fh.width,
          height: fh.height,
          roomWidth: nh.offsetWidth || fh.width,
          roomHeight: nh.offsetHeight || fh.height,
          zoneRight: (0, Oh.m)(hh),
          rowTop: mh,
          obstacles: [],
          endRight: Xh.right,
          endBottom: Xh.bottom,
          endLift: Xh.lift,
          touchKeys: (0, xh.p)(hh.querySelectorAll(Lh)),
          keyFaces: Qh(hh),
          shopMoved: Rh
        }, (hh => {
          var bh, Bh;
          return (0, Oh.o)(lh, Wh, {
            ...hh,
            rowTop: mh,
            obstacles: Ch
          }, `end ${Math.round(Xh.bottom-hh.besideBottom)}:${Math.round(hh.right-hh.left)}x${Math.round(hh.height)}`, !(null !== (bh = hh.judge) && void 0 !== bh && bh) && !(null !== (Bh = null === Hh || void 0 === Hh ? void 0 : Hh.overSlots) && void 0 !== Bh && Bh))
        }));
      return Yh(Wh, Hh, ih)
    }

    function Yh(hh, bh, Bh) {
      var xh;
      wh.set(hh, Bh), (null === bh || void 0 === bh ? void 0 : bh.overSlots) !== Bh.overSlots && hh.classList.toggle("ShopOverSlots", Bh.overSlots);
      return (0, Oh.J)(hh, bh, Bh, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (xh = null === bh || void 0 === bh ? void 0 : bh.overSlots) && void 0 !== xh && xh) !== Bh.overSlots
    }

    function Qh(hh) {
      return Array.from(hh.querySelectorAll(Lh)).flatMap((hh => {
        const bh = hh.firstElementChild ? (0, Vh.c)(hh) : null;
        return bh && bh.right > bh.left && bh.bottom > bh.top ? [bh] : []
      }))
    }
    const Lh = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8246: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Kh,
      g: () => mh,
      k: () => th,
      n: () => fh,
      q: () => lh,
      r: () => wh
    });
    var xh = Bh(8204),
      Vh = Bh(8231),
      kh = Bh(8235),
      Oh = Bh(1384),
      vh = Bh(7390),
      Zh = Bh(8162);
    const Rh = 36;

    function nh(hh) {
      return {
        box: hh,
        gap: Zh.d.minGap
      }
    }
    const oh = new WeakMap,
      Wh = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Th(hh, bh) {
      var Bh;
      const xh = `${bh.x},${bh.y}`;
      if ((null !== (Bh = oh.get(hh)) && void 0 !== Bh ? Bh : "0,0") !== xh) {
        oh.set(hh, xh);
        for (const [Bh, Vh] of [
            [Wh[0], 0 === bh.x ? "" : `${bh.x}px`],
            [Wh[1], 0 === bh.y ? "" : `${bh.y}px`],
            [Wh[2], "0,0" === xh ? "" : "1"]
          ]) "" === Vh ? hh.style.removeProperty(Bh) : hh.style.setProperty(Bh, Vh)
      }
    }
    const Hh = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      th = ".LeftCentre",
      fh = `${th} .CustomIcon`,
      Xh = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Kh = ".InGameHeaderAndChat",
      mh = `${Kh} > .Chat`;

    function wh(hh) {
      const {
        classList: bh,
        style: Bh
      } = hh, xh = bh.contains("Resting") || bh.contains("AutorunHome");
      return [bh.contains("Resting"), xh, Bh.display, Bh.width, xh ? Bh.transform : "" !== Bh.transform].join("|")
    }

    function lh(hh) {
      var bh;
      const Bh = hh.documentElement.classList,
        Zh = hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        oh = null === Zh || void 0 === Zh ? void 0 : Zh.closest(".BottomMiddleElements"),
        Wh = null !== oh && void 0 !== oh ? oh : hh.querySelector(".BottomMiddleElements"),
        th = hh.defaultView,
        Kh = (0, kh.m)(hh.documentElement, "shop"),
        mh = (0, Vh.r)(Bh) && !Kh;
      if (!Zh || !oh || !th || !Bh.contains("TouchHotbar") || Kh || !mh && (!Bh.contains("TouchHotbarKeysAbove") || !0 !== (null === (bh = th.matchMedia) || void 0 === bh ? void 0 : bh.call(th, Oh.g).matches)) || "hidden" === getComputedStyle(Zh).visibility) return void(Wh && Th(Wh, {
        x: 0,
        y: 0
      }));
      if (Zh.closest(".InventoryOpen") || hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const wh = function(hh, bh) {
        const Bh = hh.querySelector(".JoystickZone .Joystick"),
          Vh = null === Bh || void 0 === Bh ? void 0 : Bh.closest(".JoystickZone");
        if (!Bh || !Vh) return null;
        const kh = Bh.classList.contains("Resting"),
          Oh = kh && hh.documentElement.classList.contains(vh.e),
          Zh = function(hh) {
            let {
              resting: bh,
              shown: Bh,
              placed: xh
            } = hh;
            return bh ? Bh ? "drawn" : "none" : Bh ? xh ? "hold" : "drawn" : "placeholder"
          }({
            resting: kh || Bh.classList.contains("AutorunHome"),
            shown: !Oh && "none" !== bh.getComputedStyle(Bh).display,
            placed: "" !== Bh.style.transform
          });
        if ("hold" === Zh || "none" === Zh) return "hold" === Zh ? "hold" : null;
        const Rh = Vh.getBoundingClientRect();
        if (0 === Rh.width || 0 === Rh.height) return null;
        const nh = "drawn" === Zh && (kh || Bh.classList.contains("AutorunHome")) ? function(hh, bh) {
          const Bh = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(hh.style.transform),
            xh = parseFloat(hh.style.width);
          if (!Bh || !(xh > 0)) return null;
          const Vh = bh.left + Number(Bh[1]),
            kh = bh.top + Number(Bh[2]);
          return {
            left: Vh,
            top: kh,
            right: Vh + xh,
            bottom: kh + xh
          }
        }(Bh, Rh) : null;
        if (nh) return nh;
        if ("drawn" === Zh) {
          var oh;
          const hh = (null !== (oh = Bh.querySelector(".JoystickBase")) && void 0 !== oh ? oh : Bh).getBoundingClientRect();
          return hh.width > 0 ? (0, xh.f)(hh) : null
        }
        const Wh = parseFloat(Bh.style.width);
        if (!(Wh > 0)) return null;
        const Th = Rh.left + .15 * bh.innerWidth,
          Hh = Rh.top + .5 * bh.innerHeight;
        return {
          left: Th,
          top: Hh,
          right: Th + Wh,
          bottom: Hh + Wh
        }
      }(hh, th);
      if ("hold" === wh) return;
      Th(oh, {
        x: 0,
        y: 0
      });
      const lh = (0, kh.c)(Zh);
      if (0 === lh.width) return;
      const Ch = {
          left: Math.min(lh.left, lh.right - Rh),
          top: Math.min(lh.top, lh.bottom - Rh),
          right: lh.right,
          bottom: lh.bottom
        },
        ih = hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Yh = ih && "hidden" !== getComputedStyle(ih).visibility ? (0, kh.c)(ih) : null,
        Qh = Yh && Yh.width > 0 && Yh.height > 0 ? [{
          left: Yh.left,
          top: Math.min(Yh.top, Yh.bottom - Rh),
          right: Math.max(Yh.right, Yh.left + Rh),
          bottom: Yh.bottom
        }] : [],
        Lh = mh ? (0, Vh.y)(oh) : [],
        ph = (0, xh.p)([...hh.querySelectorAll(Hh), ...Lh]),
        dh = {
          left: 0,
          top: 0,
          right: th.innerWidth,
          bottom: th.innerHeight
        };
      if (mh) return void Th(oh, function(hh, bh, Bh, kh) {
        if (!bh || !(0, xh.i)(hh, (0, xh.u)(bh, Vh.c), 0)) return {
          x: 0,
          y: 0
        };
        const Oh = (0, Vh.F)(Math.floor(bh.top - Vh.c - hh.bottom), kh, (bh => ({
          left: hh.left,
          top: hh.top + bh,
          right: hh.right,
          bottom: hh.bottom + bh
        })), (bh => Math.floor(bh - Vh.c - hh.bottom)));
        return hh.top + Oh >= Bh.top ? {
          x: 0,
          y: Oh
        } : {
          x: 0,
          y: 0
        }
      }(Ch, wh, dh, Qh.concat(ph)));
      var Ih;
      Th(oh, function(hh, bh, Bh, Vh, kh) {
        var Oh, vh, Zh;
        const Rh = bh.map((hh => {
            let {
              box: bh,
              gap: Bh
            } = hh;
            return (0, xh.u)(bh, Bh)
          })),
          nh = bh => ({
            left: hh.left + bh.x,
            top: hh.top + bh.y,
            right: hh.right + bh.x,
            bottom: hh.bottom + bh.y
          }),
          oh = (hh, bh) => !hh.some((hh => (0, xh.i)(nh(bh), hh, 0)));
        if (oh(Rh, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const Wh = Rh.flatMap((bh => [{
            x: 0,
            y: bh.top - hh.bottom
          }, {
            x: 0,
            y: bh.bottom - hh.top
          }, {
            x: bh.left - hh.right,
            y: 0
          }, {
            x: bh.right - hh.left,
            y: 0
          }])).sort(((hh, bh) => Math.abs(hh.x) + Math.abs(hh.y) - (Math.abs(bh.x) + Math.abs(bh.y)))),
          Th = hh => {
            const bh = nh(hh);
            return bh.left >= Bh.left && bh.top >= Bh.top && bh.right <= Bh.right && bh.bottom <= Bh.bottom
          },
          Hh = null !== (Oh = null !== (vh = null !== (Zh = Wh.find((hh => oh(Rh, hh) && Th(hh) && oh(Vh, hh) && oh(kh, hh)))) && void 0 !== Zh ? Zh : Wh.find((hh => oh(Rh, hh) && Th(hh) && oh(Vh, hh)))) && void 0 !== vh ? vh : Wh.find(Th)) && void 0 !== Oh ? Oh : Wh[0];
        return {
          x: Math.round(Hh.x),
          y: Math.round(Hh.y)
        }
      }(Ch, (wh ? [(Ih = wh, {
        box: Ih,
        gap: Vh.c
      })] : []).concat((0, xh.p)(hh.querySelectorAll(fh)).map(nh)), dh, Qh, ph.concat((0, xh.p)(hh.querySelectorAll(Xh)))))
    }
  },
  8254: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh,
      f: () => Th,
      i: () => Hh,
      m: () => mh
    });
    var xh = Bh(52),
      Vh = Bh(19),
      kh = Bh(7420),
      Oh = Bh(1114),
      vh = Bh(1384),
      Zh = Bh(1910),
      Rh = Bh(4875),
      nh = Bh(4924),
      oh = Bh(5002);
    const Wh = "--touch-hotbar-ends-spare";

    function Th(hh, bh) {
      return parseFloat(getComputedStyle(hh.documentElement).getPropertyValue(bh))
    }

    function Hh(hh) {
      var bh, Bh;
      if (Th(hh, Wh) >= 0) return "ends";
      const xh = hh.defaultView;
      return (!0 === (null === xh || void 0 === xh || null === (bh = xh.matchMedia) || void 0 === bh ? void 0 : bh.call(xh, vh.e).matches) || !0 === (null === xh || void 0 === xh || null === (Bh = xh.matchMedia) || void 0 === Bh ? void 0 : Bh.call(xh, vh.g).matches)) && !hh.documentElement.classList.contains(oh.m) && Th(hh, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, th, , fh] = oh.S, Xh = new WeakMap;

    function Kh(hh) {
      var bh;
      const Bh = kh.d.isHeld(),
        xh = (0, nh.p)(),
        Zh = null !== (bh = Xh.get(xh)) && void 0 !== bh ? bh : new Map,
        Rh = function() {
          const {
            left: hh,
            right: bh
          } = Vh.d.get("notchSize"), {
            style: Bh,
            classList: xh
          } = document.documentElement;
          return [...(0, Oh.f)(((hh, bh) => [hh, (0, vh.i)(hh, bh), (0, vh.p)(hh, bh)])), Vh.d.get("isTouchScreen"), Math.min(hh, bh), Math.max(hh, bh), Bh.getPropertyValue("--ui-size"), Bh.getPropertyValue(fh), Bh.getPropertyValue(th), xh.contains(oh.m)].join("|")
        }(),
        Kh = Zh.get(Rh);
      if (void 0 !== Kh && ("ends" !== Kh.place || Kh.join === hh)) return Kh.place;
      const mh = Hh(document);
      return void 0 !== Kh ? (Kh.join = hh, Bh || "bagOnly" !== mh || (Kh.place = mh), Kh.place) : (Bh || Number.isNaN(Th(document, Wh)) || Xh.set(xh, Zh.set(Rh, {
        place: mh,
        join: hh
      })), mh)
    }

    function mh() {
      const hh = (0, Oh.k)(((hh, bh) => `${hh}:${(0,vh.i)(hh,bh)?"portrait":"landscape"}`)),
        {
          left: bh,
          right: Bh
        } = (0, Vh.m)(["notchSize"]).notchSize,
        nh = (0, Rh.m)(),
        [Wh, Th] = (0, xh.useState)((() => Kh(nh))),
        Hh = (0, xh.useCallback)((() => {
          kh.d.heldHudSize() || Th(Kh(nh))
        }), [nh]);
      return (0, xh.useLayoutEffect)(Hh, [Hh, hh, bh, Bh]), (0, Zh.h)(oh.i, Hh), (0, xh.useEffect)((() => kh.d.onRelease(Hh)), [Hh]), Wh
    }
  },
  8208: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      d: () => oh,
      g: () => th
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(8204),
      Oh = Bh(5002),
      vh = Bh(8214),
      Zh = Bh(8222),
      Rh = Bh(6915);

    function nh(hh) {
      const bh = hh.getBoundingClientRect();
      return bh.width > 0 && bh.height > 0 ? (0, kh.f)(bh) : null
    }

    function oh(hh) {
      if (hh.classList.contains("TouchInventoryKey") && hh.classList.contains("Hidden")) return null;
      const bh = hh.ownerDocument.documentElement.classList,
        Bh = hh.classList.contains("ShopKey") ? "HudHide-shop" : hh.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Bh && (bh.contains(Bh) || bh.contains("HudHide-inventory")) ? null : nh(hh)
    }

    function Wh(hh) {
      const bh = nh(hh),
        Bh = hh.firstElementChild;
      if (null === bh) return null;
      const {
        x: xh,
        y: Vh
      } = (0, kh.b)(bh), Oh = Bh.offsetWidth / 2, vh = Bh.offsetHeight / 2;
      return {
        left: xh - Oh,
        top: Vh - vh,
        right: xh + Oh,
        bottom: Vh + vh
      }
    }
    const Th = `.TouchInventoryKey, .TouchSprintKey, ${Oh.e}`;

    function Hh(hh, bh) {
      const Bh = bh.map((bh => {
        const Bh = hh.ownerDocument.createElement("div");
        return Bh.className = `TouchSlotProbe TouchSlot${bh}`, {
          slot: bh,
          probe: Bh
        }
      }));
      hh.append(...Bh.map((hh => {
        let {
          probe: bh
        } = hh;
        return bh
      })));
      try {
        const xh = Bh.map((hh => {
          let {
            slot: bh,
            probe: Bh
          } = hh;
          return {
            slot: bh,
            face: nh(Bh)
          }
        }));
        if (xh.every((hh => {
            let {
              face: bh
            } = hh;
            return null === bh
          }))) return null;
        const Vh = [...hh.querySelectorAll(":scope > .TouchKeyHit")].filter((hh => hh.classList.contains("BoostKey") || !bh.some((bh => hh.classList.contains(`TouchSlot${bh}`))))).map(Wh),
          Oh = [...hh.ownerDocument.querySelectorAll(Th)].map(oh);
        return function(hh, bh) {
          const Bh = [...bh],
            xh = [],
            Vh = [];
          for (const {
              face: vh,
              slot: Rh
            }
            of hh) null !== vh && (Bh.some((hh => (0, kh.i)(vh, hh, Zh.d))) ? Vh.push(Rh) : (xh.push(Rh), Bh.push(vh)));
          const Oh = [...xh, ...Vh];
          return hh.map((hh => {
            let {
              slot: bh,
              face: Bh
            } = hh;
            return null === Bh ? bh : Oh.shift()
          }))
        }(xh, [...Vh, ...Oh].filter((hh => null !== hh)))
      } finally {
        for (const {
            probe: hh
          }
          of Bh) hh.remove()
      }
    }

    function th(hh, bh) {
      const [Bh, kh] = (0, xh.useState)((() => (0, vh.k)(hh)));
      return (0, xh.useLayoutEffect)((() => {
        var Bh;
        const xh = bh.current;
        if (!xh) return;
        const Zh = (0, vh.k)(hh),
          nh = () => {
            const hh = Hh(xh, Zh);
            kh((bh => {
              const Bh = null !== hh && void 0 !== hh ? hh : bh.length === Zh.length ? bh : Zh;
              return Bh.join() === bh.join() ? bh : Bh
            }))
          };
        nh(), window.addEventListener("resize", nh);
        const oh = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(nh);
        null === oh || void 0 === oh || oh.observe(null !== (Bh = xh.closest(".BottomRightElements")) && void 0 !== Bh ? Bh : xh);
        const Wh = [(0, Vh.m)(Oh.i, nh), (0, Vh.m)(Rh.c, nh), (0, Vh.m)(Oh.v, nh)];
        return () => {
          window.removeEventListener("resize", nh), null === oh || void 0 === oh || oh.disconnect();
          for (const hh of Wh) hh()
        }
      }), [hh, bh]), Bh.length === (0, vh.k)(hh).length ? Bh : (0, vh.k)(hh)
    }
  },
  8204: (hh, bh, Bh) => {
    Bh.d(bh, {
      D: () => oh,
      G: () => fh,
      I: () => kh,
      b: () => Vh,
      e: () => Rh,
      f: () => xh,
      g: () => Xh,
      i: () => th,
      j: () => Wh,
      m: () => Oh,
      p: () => Zh,
      r: () => Th,
      u: () => vh,
      x: () => nh,
      z: () => Hh
    });
    const xh = hh => ({
      left: hh.left,
      top: hh.top,
      right: hh.right,
      bottom: hh.bottom
    });

    function Vh(hh) {
      return {
        x: (hh.left + hh.right) / 2,
        y: (hh.top + hh.bottom) / 2
      }
    }

    function kh(hh) {
      return 0 === hh.length ? null : hh.reduce(((hh, bh) => ({
        left: Math.min(hh.left, bh.left),
        top: Math.min(hh.top, bh.top),
        right: Math.max(hh.right, bh.right),
        bottom: Math.max(hh.bottom, bh.bottom)
      })))
    }

    function Oh(hh, bh) {
      const Bh = Math.max(0, (bh - (hh.right - hh.left)) / 2),
        xh = Math.max(0, (bh - (hh.bottom - hh.top)) / 2);
      return {
        left: hh.left - Bh,
        top: hh.top - xh,
        right: hh.right + Bh,
        bottom: hh.bottom + xh
      }
    }

    function vh(hh, bh) {
      return {
        left: hh.left - bh,
        top: hh.top - bh,
        right: hh.right + bh,
        bottom: hh.bottom + bh
      }
    }

    function Zh(hh) {
      return Array.from(hh).flatMap((hh => {
        const bh = hh.getBoundingClientRect();
        return bh.width > 0 && bh.height > 0 ? [xh(bh)] : []
      }))
    }

    function Rh(hh, bh) {
      return bh.x >= hh.left && bh.x <= hh.right && bh.y >= hh.top && bh.y <= hh.bottom
    }

    function nh(hh, bh, Bh) {
      let xh = null,
        kh = 1 / 0;
      for (const {
          id: Vh,
          box: Oh
        }
        of bh) {
        const bh = (Oh.right - Oh.left) * (Oh.bottom - Oh.top);
        Rh(Oh, hh) && bh < kh && (kh = bh, xh = Vh)
      }
      if (null !== xh) return xh;
      let vh = 1 / 0;
      for (const {
          id: Zh,
          box: nh
        }
        of bh) {
        if (!Rh(Oh(nh, Bh), hh)) continue;
        const bh = Vh(nh),
          kh = Math.hypot(hh.x - bh.x, hh.y - bh.y);
        kh < vh && (vh = kh, xh = Zh)
      }
      return xh
    }

    function oh(hh, bh, Bh) {
      return {
        left: Bh.left,
        top: Bh.top,
        right: hh - Bh.right,
        bottom: bh - Bh.bottom
      }
    }

    function Wh(hh, bh, Bh, xh) {
      const Vh = (hh, bh, Bh) => Math.max(Math.min(bh, 0), Math.min(Math.max(Bh, 0), hh));
      return {
        x: Vh(bh, xh.left - hh.left, xh.right - hh.right),
        y: Vh(Bh, xh.top - hh.top, xh.bottom - hh.bottom)
      }
    }

    function Th(hh, bh, Bh, xh, Vh) {
      const kh = hh.dx * xh + bh,
        Oh = hh.dy * Vh + Bh,
        vh = hh => Math.max(-1, Math.min(1, hh));
      return {
        dx: vh(kh / xh),
        dy: vh(Oh / Vh)
      }
    }

    function Hh(hh, bh, Bh, xh) {
      return bh <= 0 || Bh <= 0 ? 1 : Math.max(.05, Math.min(1, hh / bh, xh / Bh))
    }

    function th(hh, bh, Bh) {
      return Math.min(hh.right, bh.right) - Math.max(hh.left, bh.left) > Bh && Math.min(hh.bottom, bh.bottom) - Math.max(hh.top, bh.top) > Bh
    }

    function fh(hh, bh) {
      const Bh = (hh, bh, Bh, xh) => bh - hh > xh - Bh ? Bh - hh > bh - xh ? xh - bh : Bh - hh : hh < Bh ? Bh - hh : bh > xh ? xh - bh : 0;
      return {
        x: Bh(hh.left, hh.right, bh.left, bh.right),
        y: Bh(hh.top, hh.bottom, bh.top, bh.bottom)
      }
    }

    function Xh(hh, bh, Bh) {
      return th(hh, {
        left: 0,
        top: 0,
        right: bh,
        bottom: Bh
      }, 0)
    }
  },
  8226: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Xh,
      E: () => fh,
      I: () => th,
      e: () => oh,
      g: () => Lh,
      h: () => Qh,
      k: () => Wh,
      m: () => Kh,
      n: () => Hh,
      o: () => Yh,
      s: () => dh,
      w: () => ph,
      y: () => Th
    });
    var xh = Bh(8204),
      Vh = Bh(4924);
    const kh = {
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
        ...Object.fromEntries(Vh.G.map((hh => [hh, "menu"])))
      },
      Oh = {
        ...kh,
        ...Object.fromEntries(Vh.R.map((hh => [hh, "menuRow"])))
      },
      vh = ["menuRow", "menuChat", "social"],
      Zh = Vh.y.filter((hh => !vh.includes(hh))),
      Rh = Zh.filter((hh => !(0, Vh.N)(hh, !0) && "chat" !== hh && "quickChat" !== hh)).flatMap((hh => "menu" === hh ? ["menuRow", ...Vh.R] : [hh])),
      nh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = bh ? Oh : kh;
        return (bh ? Rh : Zh).filter((bh => Bh[bh] === hh))
      },
      oh = new Set(nh("cluster")),
      Wh = new Set(nh("inventory")),
      Th = hh => "inventory" === hh || Wh.has(hh),
      Hh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = (bh ? Oh : kh)[hh];
        return void 0 === Bh ? [] : [Bh, ...Hh(Bh, bh)]
      },
      th = function(hh) {
        return [hh, ...Hh(hh, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      fh = (hh, bh, Bh) => "bag" === hh && bh ? Bh("inventory") ? ["inventory"] : Bh("shop") ? [hh, "shop"] : [hh] : [hh],
      Xh = (hh, bh, Bh, Vh) => {
        const kh = hh => {
          const kh = bh[hh],
            {
              x: Oh,
              y: vh
            } = kh && Vh(hh) ? (0, xh.G)(kh, Bh) : {
              x: 0,
              y: 0
            };
          return kh && {
            left: kh.left + Oh,
            top: kh.top + vh,
            right: kh.right + Oh,
            bottom: kh.bottom + vh
          }
        };
        return hh.flatMap((hh => {
          const Oh = bh[hh];
          if ("inventory" !== hh || !Oh || Oh.right - Oh.left <= Bh.right - Bh.left && Oh.bottom - Oh.top <= Bh.bottom - Bh.top) return [hh];
          const [vh, Zh] = [kh("shop"), kh("bag")];
          return vh && Zh && !(0, xh.i)(vh, Zh, 0) ? ["shop", "bag"].filter(Vh) : [hh]
        }))
      },
      Kh = new Map([
        ["cluster", oh],
        ["inventory", Wh]
      ]),
      mh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: hh,
          label: `hudLayout:${hh}`,
          ...Vh.x[hh],
          parent: (bh ? Oh : kh)[hh]
        }
      },
      wh = ["cluster"],
      lh = hh => {
        const bh = hh ? Oh : kh,
          Bh = bh => [bh, ...nh(bh, hh).flatMap(Bh)],
          xh = [...wh, ...(hh ? Rh : Zh).filter((hh => !wh.includes(hh) && !bh[hh]))];
        return xh.flatMap(Bh).map((bh => mh(bh, hh)))
      },
      Ch = lh(!1),
      ih = lh(!0),
      Yh = hh => hh ? ih : Ch,
      Qh = Object.fromEntries(Vh.y.map((hh => [hh, mh(hh)]))),
      Lh = "data-hud-el";

    function ph(hh, bh, Bh, xh) {
      const Vh = Bh(function(hh, bh) {
          return "attack" !== hh || bh ? Qh[hh].label : "hudLayout:attackContext"
        }(hh, bh)),
        kh = xh[hh];
      return kh ? Bh("hudLayout:slotWithKey", {
        slot: Vh,
        key: kh
      }) : Vh
    }

    function dh(hh, bh, Bh, xh) {
      return hh.map((hh => ph(hh, bh, Bh, xh))).join(", ")
    }
  },
  8214: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      g: () => Vh,
      i: () => xh,
      k: () => kh,
      o: () => oh,
      r: () => Zh,
      t: () => nh,
      v: () => Rh,
      z: () => vh
    });
    const xh = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Vh = {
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

    function kh(hh) {
      return hh ? ["X"] : ["P", "X"]
    }
    const Oh = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function vh(hh) {
      const bh = hh.querySelector(".InGameUi .TouchComponentsButtons");
      if (!bh) return Oh;
      const Bh = {},
        Vh = {};
      for (const Oh of xh) {
        const hh = bh.querySelector(`.TouchSlot${Oh} > .TouchKey`);
        if (hh) {
          var kh, vh;
          Bh[Oh] = hh.cloneNode(!0);
          const bh = (null !== (kh = null === (vh = hh.querySelector(".TouchKeyLabel")) || void 0 === vh ? void 0 : vh.textContent) && void 0 !== kh ? kh : "").split(/\s+/).filter((hh => !/[\d\xd7]/.test(hh))).join(" ");
          bh && (Vh[Oh] = bh)
        }
      }
      const Zh = bh => {
          const Bh = hh.querySelector(`.InGameUi ${bh}`);
          return null !== Bh && !Bh.classList.contains("Hidden")
        },
        Rh = [...hh.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((hh => hh.cloneNode(!0)));
      return {
        faces: Object.keys(Bh).length > 0 ? Bh : null,
        names: Vh,
        shop: Zh(".TouchInventoryKey.ShopKey"),
        bag: Zh(".TouchInventoryKey.BagKey"),
        sprint: Zh(".TouchSprintHit"),
        items: Rh.length > 0 ? Rh : null
      }
    }

    function Zh(hh, bh) {
      const {
        faces: Bh
      } = hh;
      return null === Bh || xh.some((hh => Vh[hh] === bh && void 0 !== Bh[hh]))
    }

    function Rh(hh, bh) {
      const Bh = {};
      for (const xh of [...kh(bh), "G"]) {
        const bh = hh.names[xh];
        bh && (Bh[Vh[xh]] = bh)
      }
      return Bh
    }

    function nh(hh, bh) {
      const {
        faces: Bh
      } = hh;
      if (null === Bh) return [];
      const xh = new Set(Object.keys(Bh).map((hh => Vh[hh])));
      return kh(bh).filter((hh => !xh.has(Vh[hh])))
    }

    function oh(hh, bh) {
      hh.replaceChildren(...[...bh.childNodes].map((hh => hh.cloneNode(!0))))
    }
  },
  8222: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      g: () => nh
    });
    var xh = Bh(8204),
      Vh = Bh(8226),
      kh = Bh(4924),
      Oh = Bh(4992);
    const vh = 2,
      Zh = new Set(["effects"]),
      Rh = (hh, bh, Bh, xh) => {
        const vh = (0, Vh.n)(bh, xh).includes(hh) ? hh : (0, Vh.n)(hh, xh).includes(bh) ? bh : null;
        if (null === vh || "joystick" === vh || "chat" === vh) return !1;
        const Zh = vh === hh ? bh : hh;
        if ((0, kh.O)(vh)) return (0, Oh.z)(Zh, Bh.hudElements[Zh], xh);
        if ("hotbar" !== vh || !(0, Vh.y)(Zh)) return !0;
        if ((0, kh.J)(Bh.hudElements[Zh]) || (0, kh.J)(Bh.hudElements.inventory)) return !1;
        return !(Bh.hudLocked.includes(Zh) || Bh.hudLocked.includes("inventory")) || (0, kh.I)(Bh.hudElements.hotbar)
      };

    function nh(hh, bh, Bh) {
      let Oh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const nh = hh => (0, Vh.I)(hh, Oh).some((hh => (0, kh.w)(Bh.hudElements, hh)));
      if (nh(hh) || Zh.has(hh)) return [];
      const oh = hh => {
          var bh, xh;
          return "shop" === hh && 1 !== (null !== (bh = null === (xh = Bh.hudElements.bag) || void 0 === xh ? void 0 : xh[2]) && void 0 !== bh ? bh : 1) || (0, Vh.I)(hh, Oh).some((hh => void 0 !== Bh.hudElements[hh]))
        },
        Wh = Vh.m.get(hh),
        Th = bh.filter((bh => {
          let {
            id: Bh
          } = bh;
          return Wh ? Wh.has(Bh) && !nh(Bh) : Bh === hh
        })),
        Hh = new Set;
      for (const Vh of bh) Vh.id === hh || null !== Wh && void 0 !== Wh && Wh.has(Vh.id) || Hh.has(Vh.id) || nh(Vh.id) || Zh.has(Vh.id) || Th.some((hh => {
        let {
          id: bh,
          box: kh
        } = hh;
        return !Rh(bh, Vh.id, Bh, Oh) && (oh(bh) || oh(Vh.id)) && (0, xh.i)(kh, Vh.box, vh)
      })) && Hh.add(Vh.id);
      return [...Hh]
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