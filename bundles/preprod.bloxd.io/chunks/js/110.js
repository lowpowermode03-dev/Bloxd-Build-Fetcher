export const id = 110;
export const ids = [110];
export const modules = {
  8383: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      h: () => cm,
      j: () => bm,
      k: () => ym
    });
    var am = Qm(7577),
      Xm = Qm(8356),
      Om = Qm(5222);
    const nm = [{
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
      gm = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Ym(mm) {
      return nm.find((xm => mm.matches(xm.key)))
    }

    function cm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = Ym(mm)) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : null
    }

    function Km(mm) {
      const xm = mm.getBoundingClientRect(),
        Qm = function(mm) {
          var xm;
          const Qm = Ym(mm),
            am = null === (xm = mm.parentElement) || void 0 === xm ? void 0 : xm.style;
          return Qm && am ? {
            x: parseFloat(am.getPropertyValue(Qm.x)) || 0,
            y: parseFloat(am.getPropertyValue(Qm.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(mm);
      return {
        left: xm.left - Qm.x,
        top: xm.top - Qm.y,
        right: xm.right - Qm.x,
        bottom: xm.bottom - Qm.y,
        width: xm.width,
        height: xm.height,
        move: Qm
      }
    }

    function ym(mm, xm) {
      return mm.classList.contains((0, Om.M)(xm))
    }

    function em(mm, xm) {
      return ["hotbar", "inventory", xm].some((xm => mm.classList.contains((0, Om.M)(xm)) || "" !== mm.style.getPropertyValue((0, Om.U)(xm))))
    }

    function Fm(mm) {
      return Math.abs(mm) < 1 ? 0 : Math.round(mm)
    }

    function bm(mm) {
      var xm, Qm;
      let Om = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(mm) {
        var xm;
        const Qm = mm.defaultView;
        if (!Qm || !mm.body) return null;
        let am = Vm.get(mm);
        null !== (xm = am) && void 0 !== xm && xm.isConnected || (am = mm.createElement("div"), am.setAttribute("aria-hidden", "true"), am.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", mm.body.appendChild(am), Vm.set(mm, am));
        const Xm = am.getBoundingClientRect();
        if (Xm.width <= 0 || Xm.height <= 0) return null;
        return {
          top: Xm.top,
          right: Qm.innerWidth - Xm.right,
          bottom: Qm.innerHeight - Xm.bottom,
          left: Xm.left
        }
      }(mm);
      const Ym = mm.querySelector(gm),
        cm = mm.defaultView;
      if (!Ym || !cm || null === Om || Ym.classList.contains("InventoryOpen") || Ym.closest(".TouchInventoryOpen") || Ym.querySelector("[data-pressing]")) return;
      const bm = am.d.heldHudSize(),
        Dm = (0, Xm.C)(null !== (xm = null === bm || void 0 === bm ? void 0 : bm.width) && void 0 !== xm ? xm : cm.innerWidth, null !== (Qm = null === bm || void 0 === bm ? void 0 : bm.height) && void 0 !== Qm ? Qm : cm.innerHeight, Om),
        um = nm.map((xm => {
          var Qm;
          const am = Ym.querySelector(xm.key),
            Xm = am ? Km(am) : null;
          return {
            vars: xm,
            was: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.move) && void 0 !== Qm ? Qm : {
              x: 0,
              y: 0
            },
            box: Xm && Xm.width > 0 && Xm.height > 0 ? Xm : null,
            placed: em(mm.documentElement, xm.id),
            ownMove: ym(mm.documentElement, xm.id)
          }
        })),
        [Pm, tm] = um,
        Jm = Pm.box && tm.box && !Pm.ownMove && !tm.ownMove && (Pm.placed || tm.placed) && Pm.box.left < tm.box.right && tm.box.left < Pm.box.right ? (0, Xm.I)([Pm.box, tm.box]) : null;
      for (const {
          vars: am,
          was: nm,
          box: gm,
          placed: Km
        }
        of um) {
        let mm = {
          x: 0,
          y: 0
        };
        if (Km && !gm) continue;
        const xm = null !== Jm && void 0 !== Jm ? Jm : Km ? gm : null;
        if (xm) {
          const Qm = (0, Xm.F)(xm, Dm);
          mm = {
            x: Fm(Qm.x),
            y: Fm(Qm.y)
          }
        }
        mm.x === nm.x && mm.y === nm.y || (0 === mm.x && 0 === mm.y ? (Ym.style.removeProperty(am.x), Ym.style.removeProperty(am.y), am.on && Ym.style.removeProperty(am.on)) : (Ym.style.setProperty(am.x, `${mm.x}px`), Ym.style.setProperty(am.y, `${mm.y}px`), am.on && Ym.style.setProperty(am.on, "1")))
      }
    }
    const Vm = new WeakMap
  },
  8381: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Ym,
      G: () => tm,
      H: () => Vm,
      J: () => Fm,
      N: () => cm,
      Q: () => bm,
      R: () => km,
      U: () => om,
      Y: () => Km,
      e: () => Xm,
      h: () => Om,
      k: () => Dm,
      o: () => gm,
      q: () => nm,
      t: () => Jm,
      x: () => ym,
      y: () => Zm
    });
    var am = Qm(8362);
    const Xm = 6,
      Om = 4,
      nm = ["HudMove-inventory", "HudLocked-inventory"],
      gm = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Ym(mm) {
      return mm.contains("TouchHotbar") && !mm.contains("TouchHotbarKeysAbove") && !nm.some((xm => mm.contains(xm)))
    }

    function cm(mm) {
      let {
        left: xm,
        right: Qm,
        height: am,
        rowTop: nm,
        besideBottom: gm,
        obstacles: Ym
      } = mm;
      const cm = Ym.filter((mm => mm.left < Qm + Xm && mm.right > xm - Xm));
      let Km = gm;
      for (let Xm = 0; Xm <= cm.length; Xm++) {
        const mm = cm.filter((mm => mm.top < Km + Om && mm.bottom > Km - am - Om));
        if (0 === mm.length) break;
        Km = Math.min(...mm.map((mm => mm.top))) - Om
      }
      return Km === gm ? null : Math.ceil(nm - Km)
    }

    function Km(mm) {
      let {
        start: xm,
        end: Qm,
        width: am,
        zoneRight: Om
      } = mm;
      const nm = Math.max(0, Math.floor(Qm - xm - am));
      return null === Om ? 0 : Math.min(nm, Math.max(0, Math.ceil(Om + Xm - xm)))
    }

    function ym(mm) {
      var xm;
      const Qm = mm.querySelector(".JoystickZone"),
        am = null === Qm || void 0 === Qm ? void 0 : Qm.getBoundingClientRect();
      if (!Qm || !am || 0 === am.width) return null;
      const Xm = null === (xm = Qm.parentElement) || void 0 === xm ? void 0 : xm.getBoundingClientRect();
      return Xm && Xm.width > 0 ? Math.min(am.right, Xm.left + Xm.width * em) : am.right
    }
    const em = .35;

    function Fm(mm) {
      return Array.from(mm.children).filter((mm => !mm.classList.contains("HotBarRow")))
    }

    function bm(mm, xm, Qm, am) {
      let Xm = mm;
      for (let Om = 0; Om < xm.length; Om++) {
        const mm = Qm(Xm),
          Om = xm.filter((xm => xm.left < mm.right && xm.right > mm.left && xm.top < mm.bottom && xm.bottom > mm.top));
        if (0 === Om.length) break;
        Xm = am(Math.min(...Om.map((mm => mm.top))))
      }
      return Xm
    }

    function Vm(mm) {
      return function(mm) {
        const xm = [],
          Qm = (mm, am) => {
            const Xm = mm.getBoundingClientRect();
            if (Xm.width > 0 && Xm.height > 0) xm.push(mm);
            else if (am < 2)
              for (const xm of Array.from(mm.children)) Qm(xm, am + 1)
          };
        for (const am of mm) Qm(am, 0);
        return xm
      }(Fm(mm).flatMap((mm => mm.classList.contains("AuraBarWrapper") ? [] : mm.classList.contains("BottomScreenStatBarList") ? Array.from(mm.children) : [mm]))).filter((mm => !mm.matches(Dm)))
    }
    const Dm = "[data-over-keys]",
      um = 8;

    function Pm(mm, xm, Qm) {
      const am = (mm.top + mm.bottom) / 2;
      let Xm = mm.bottom;
      for (let nm = 0; nm <= xm.length; nm++) {
        const Qm = Xm - (mm.bottom - mm.top),
          Om = xm.filter((xm => xm.left < mm.right && xm.right > mm.left && xm.top < Xm + um && xm.bottom > Qm));
        if (0 === Om.length) break;
        const nm = Om.reduce(((mm, xm) => xm.top < mm.top ? xm : mm));
        if (nm.top < am && nm.bottom < mm.bottom) return 0;
        Xm = nm.top - um
      }
      const Om = Math.ceil(mm.bottom - Xm);
      return mm.top - Om < Qm ? 0 : Om
    }

    function tm(mm) {
      const xm = mm.querySelector(".BottomMiddleElements"),
        Qm = xm ? Array.from(xm.querySelectorAll(Dm)) : [];
      if (0 === Qm.length || mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Xm = Array.from(mm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(am.f).filter((mm => null !== mm));
      for (const am of Qm) {
        const mm = am.getBoundingClientRect(),
          xm = parseFloat(am.style.getPropertyValue("--over-keys-lift")) || 0,
          Qm = mm.width > 0 ? Pm({
            left: mm.left,
            top: mm.top + xm,
            right: mm.right,
            bottom: mm.bottom + xm
          }, Xm, 0) : 0;
        Qm !== xm && (0 === Qm ? am.style.removeProperty("--over-keys-lift") : am.style.setProperty("--over-keys-lift", `${Qm}px`))
      }
    }

    function Jm(mm, xm) {
      var Qm;
      const am = null === (Qm = mm.querySelector(":scope > .AuraBarWrapper")) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect();
      return (am && am.height > 0 ? am.top : xm) - Om
    }
    const Am = ".BottomScreenMessage, [data-passing-over-row]";

    function Zm(mm, xm, Qm, am, Xm) {
      const Om = mm => mm.map((mm => mm.getBoundingClientRect())),
        nm = cm({
          ...Qm,
          obstacles: Om(Qm.obstacles.filter((mm => !mm.matches(Am))))
        }),
        gm = xm.ownerDocument.defaultView,
        Ym = `${null===gm||void 0===gm?void 0:gm.innerWidth}x${null===gm||void 0===gm?void 0:gm.innerHeight}:${am}:${Math.round(Qm.rowTop)}`,
        Km = mm.get(xm),
        ym = (null === Km || void 0 === Km ? void 0 : Km.at) === Ym ? (em = Km.rise, Fm = nm, null === em ? Fm : null === Fm ? em : Math.max(em, Fm)) : nm;
      var em, Fm;
      const bm = cm({
        ...Qm,
        besideBottom: null === ym ? Qm.besideBottom : Qm.rowTop - ym,
        obstacles: Om(Qm.obstacles)
      });
      return Xm && mm.set(xm, {
        at: Ym,
        rise: ym
      }), null !== bm && void 0 !== bm ? bm : ym
    }

    function km(mm, xm, Qm, am) {
      var Xm;
      return (null === xm || void 0 === xm ? void 0 : xm.shift) !== Qm.shift && mm.style.setProperty(am.shift, `${Qm.shift}px`), (null === xm || void 0 === xm ? void 0 : xm.rise) !== Qm.rise && om(mm, am.riseClass, am.rise, Qm.rise), (null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.shift) && void 0 !== Xm ? Xm : 0) !== Qm.shift
    }

    function om(mm, xm, Qm, am) {
      mm.classList.toggle(xm, null !== am), null === am ? mm.style.removeProperty(Qm) : mm.style.setProperty(Qm, `${am}px`)
    }
  },
  8389: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym
    });
    var am = Qm(8381),
      Xm = Qm(5222),
      Om = Qm(1391),
      nm = Qm(8383);
    const gm = new WeakMap,
      Ym = new WeakMap,
      cm = new WeakMap,
      Km = 1.9;

    function ym(mm) {
      em(mm) && em(mm)
    }

    function em(mm) {
      var xm, Qm, ym;
      const em = mm.documentElement,
        Fm = em.classList;
      if (!Fm.contains("TouchHotbar") || !Fm.contains("TouchHotbarKeysAbove") || am.q.some((mm => Fm.contains(mm))) || !1 !== (null === (xm = mm.defaultView) || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm ? void 0 : Qm.call(xm, Om.g).matches)) return !1;
      const bm = mm.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Vm = null === bm || void 0 === bm ? void 0 : bm.closest(".BottomMiddleElements"),
        Dm = null === bm || void 0 === bm ? void 0 : bm.parentElement,
        um = null === Dm || void 0 === Dm ? void 0 : Dm.querySelector(".HotBarGameItemsContainer");
      if (!bm || !Vm || !Dm || !um || Vm.classList.contains("TouchInventoryOpen") || bm.querySelector("[data-pressing]")) return !1;
      const Pm = function(mm, xm) {
          const Qm = mm.getBoundingClientRect();
          if (0 === Qm.width) return null;
          const am = [Qm, ...Array.from(mm.children).filter((mm => {
            const Qm = (0, nm.h)(mm);
            return null !== Qm && !(0, nm.k)(xm, Qm)
          })).map((mm => (0, nm.e)(mm))).filter((mm => mm.width > 0))];
          return {
            left: Math.min(...am.map((mm => mm.left))),
            top: Math.min(...am.map((mm => mm.top))),
            right: Math.max(...am.map((mm => mm.right))),
            bottom: Math.max(...am.map((mm => mm.bottom)))
          }
        }(bm, em),
        tm = Ym.get(Vm),
        Jm = {
          shift: 0,
          rise: null
        };
      let Am = 0;
      if (Pm) {
        var Zm;
        const xm = um.getBoundingClientRect(),
          Qm = Pm.right - Pm.left,
          Om = Pm.bottom - Pm.top;
        Jm.shift = (0, am.Y)({
          start: xm.left,
          end: xm.right,
          width: Qm,
          zoneRight: (0, am.x)(mm)
        });
        const Ym = Dm.getBoundingClientRect().top,
          cm = (0, am.t)(Vm, Ym),
          ym = (0, am.H)(Vm).filter((mm => !mm.classList.contains("BottomScreenMessage"))),
          Fm = xm.left + Jm.shift;
        if (Jm.rise = (0, am.y)(gm, Vm, {
            left: Fm,
            right: Fm + Qm,
            height: Om,
            rowTop: Ym,
            besideBottom: cm,
            obstacles: ym
          }, `${Math.round(xm.left)}+${Jm.shift}:${Math.round(Qm)}x${Math.round(Om)}`, (null !== (Zm = null === tm || void 0 === tm ? void 0 : tm.shift) && void 0 !== Zm ? Zm : 0) === Jm.shift), (0, nm.k)(em, "shop") || (0, nm.k)(em, "bag")) {
          const xm = Km * (0, Xm.bb)(mm),
            Qm = null !== Jm.rise ? Ym - Jm.rise : Ym - am.h - (bm.classList.contains("NoAuraBar") ? 0 : xm);
          Am = Math.round(Ym - am.h - xm - Qm)
        }
      }
      return Ym.set(Vm, Jm), (null !== (ym = cm.get(Vm)) && void 0 !== ym ? ym : 0) !== Am && (0 === Am ? Vm.style.removeProperty("--touch-keys-above-moved-drop") : Vm.style.setProperty("--touch-keys-above-moved-drop", `${Am}px`), cm.set(Vm, Am)), (0, am.R)(Vm, tm, Jm, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8349: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Tm,
      c: () => Zm
    });
    var am = Qm(8356),
      Xm = Qm(8362),
      Om = Qm(1391),
      nm = Qm(8381),
      gm = Qm(8383);
    const Ym = 6;
    var cm = Qm(8389);
    const Km = 8,
      ym = 10,
      em = 6.5;

    function Fm(mm) {
      var xm, Qm, am, Om;
      const gm = mm.querySelector(".BottomMiddleElements"),
        Ym = null === gm || void 0 === gm || null === (xm = gm.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === xm ? void 0 : xm.getBoundingClientRect();
      if (!gm || !Ym || 0 === Ym.width || gm.classList.contains("TouchInventoryOpen")) return;
      const cm = null === (Qm = gm.querySelector(":scope > .AuraBarWrapper")) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect(),
        Fm = parseFloat(null !== (am = null === (Om = mm.defaultView) || void 0 === Om ? void 0 : Om.getComputedStyle(mm.documentElement).fontSize) && void 0 !== am ? am : "") || 16,
        bm = [...(0, nm.H)(gm), ...Array.from(gm.querySelectorAll(nm.k)), ...Array.from(gm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((mm => mm.classList.contains("TouchInventoryKey") ? (0, Xm.f)(mm) : mm.getBoundingClientRect())).filter((mm => null !== mm && mm.right > mm.left && mm.bottom > mm.top)),
        Vm = cm && cm.height > 0 ? null : function(mm) {
          let {
            slotsLeft: xm,
            slotsRight: Qm,
            slotsTop: am,
            reach: Xm,
            minRoom: Om,
            boxes: nm
          } = mm, gm = Qm + Km;
          for (const cm of nm) cm.left < Qm && cm.right > xm && cm.top < am && cm.bottom > am - Xm && (gm = Math.min(gm, cm.left));
          const Ym = Math.floor(gm - Km - xm);
          return Ym >= Om ? Ym : null
        }({
          slotsLeft: Ym.left,
          slotsRight: Ym.right,
          slotsTop: Ym.top,
          reach: em * Fm,
          minRoom: ym * Fm,
          boxes: bm
        }),
        Dm = null === Vm ? "" : `${Vm}px`;
      gm.style.getPropertyValue("--selected-name-room") !== Dm && (0, nm.U)(gm, "NameOverSlots", "--selected-name-room", Vm)
    }
    var bm = Qm(8392);

    function Vm(mm) {
      var xm, Qm, am, Xm;
      let Om = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm => (0, nm.N)({
        ...mm,
        ...xm
      });
      if (mm.shopMoved) return {
        overSlots: !0,
        shift: (0, nm.Y)({
          start: mm.slotsLeft,
          end: mm.slotsRight,
          width: mm.width,
          zoneRight: mm.zoneRight
        }),
        rise: null
      };
      const gm = null !== (xm = mm.endLift) && void 0 !== xm ? xm : 0,
        Ym = Math.min(null !== (Qm = mm.roomWidth) && void 0 !== Qm ? Qm : mm.width, mm.width),
        cm = Math.min(null !== (am = mm.roomHeight) && void 0 !== am ? am : mm.height, mm.height),
        Km = gm > 0 || Ym !== mm.width || cm !== mm.height,
        ym = {
          left: mm.endRight - Ym,
          right: mm.endRight,
          height: cm,
          besideBottom: mm.endBottom,
          judge: Km
        },
        em = function(mm, xm, Qm, am) {
          const Xm = nm.e;
          return Pm(mm, xm, Qm, am, mm.touchKeys, Xm, (mm => ({
            left: xm.left - Xm,
            top: mm - xm.height - Xm,
            right: xm.right + Xm,
            bottom: mm + Xm
          })))
        }(mm, ym, Om(ym), Om);
      if (!Km) return {
        overSlots: !1,
        shift: 0,
        rise: Dm(mm, um(mm, ym, em, Om))
      };
      const Fm = mm.endBottom - gm,
        bm = null === em ? Fm : Math.min(Fm, mm.rowTop - em),
        Vm = {
          left: mm.endRight - mm.width,
          right: mm.endRight,
          height: mm.height,
          besideBottom: bm
        },
        tm = bm === Fm ? Om(Vm) : null !== (Xm = Om(Vm)) && void 0 !== Xm ? Xm : Math.ceil(mm.rowTop - bm);
      return {
        overSlots: !1,
        shift: 0,
        rise: Dm(mm, um(mm, Vm, tm, Om))
      }
    }

    function Dm(mm, xm) {
      return null === xm ? null : Math.min(xm, Math.max(0, Math.floor(mm.rowTop - mm.height)))
    }

    function um(mm, xm, Qm, am) {
      var Xm;
      const Om = xm.right - Math.max(mm.width, tm);
      return Pm(mm, xm, Qm, am, null !== (Xm = mm.keyFaces) && void 0 !== Xm ? Xm : [], nm.h, (Qm => ({
        left: Om,
        top: Qm - Math.max(mm.height, tm),
        right: xm.right,
        bottom: Qm
      })))
    }

    function Pm(mm, xm, Qm, am, Xm, Om, gm) {
      return (0, nm.Q)(Qm, Xm, (Qm => gm(null === Qm ? xm.besideBottom : mm.rowTop - Qm)), (Qm => {
        var Xm;
        const nm = Qm - Om;
        return null !== (Xm = am({
          ...xm,
          besideBottom: nm,
          judge: !0
        })) && void 0 !== Xm ? Xm : Math.ceil(mm.rowTop - nm)
      }))
    }
    const tm = 36,
      Jm = new WeakMap,
      Am = new WeakMap;

    function Zm(mm) {
      let {
        inGame: xm = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      km(mm) && km(mm), (0, cm.c)(mm), (0, bm.l)(mm), xm && (0, gm.j)(mm), (0, nm.G)(mm), Fm(mm)
    }

    function km(mm) {
      var xm, Qm;
      const Xm = mm.documentElement.classList,
        cm = (0, gm.k)(mm.documentElement, "shop"),
        Km = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        ym = null === Km || void 0 === Km ? void 0 : Km.parentElement,
        em = null === Km || void 0 === Km ? void 0 : Km.closest(".BottomMiddleElements"),
        Fm = null === em || void 0 === em ? void 0 : em.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Km || !ym || !em || !Fm || em.classList.contains("TouchInventoryOpen")) return !1;
      const bm = Jm.get(em);
      if (function(mm, xm) {
          var Qm;
          return !(!mm.contains("TouchHotbar") || !mm.contains("TouchHotbarBagOnly")) && (nm.q.some((xm => mm.contains(xm))) || mm.contains("HudMove-shop") && !0 === (null === xm || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm ? void 0 : Qm.call(xm, Om.g).matches))
        }(Xm, mm.defaultView)) return om(em, bm, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, nm.C)(Xm) || cm && (null === (xm = mm.defaultView) || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm || !Qm.call(xm, Om.e).matches)) return !1;
      const Dm = Km.getBoundingClientRect(),
        um = function(mm) {
          const xm = mm.querySelector(".BagKey"),
            Qm = xm.offsetHeight;
          if (0 === Qm) return null;
          const am = mm.getBoundingClientRect(),
            Xm = Math.max(0, xm.getBoundingClientRect().height - Qm);
          return {
            right: am.right,
            bottom: am.bottom - Qm - Ym,
            lift: Xm
          }
        }(ym);
      if (0 === Dm.width || null === um) return !1;
      const Pm = Fm.getBoundingClientRect(),
        tm = ym.getBoundingClientRect().top,
        Zm = (0, nm.H)(em),
        km = Vm({
          slotsLeft: Pm.left,
          slotsRight: Pm.right,
          width: Dm.width,
          height: Dm.height,
          roomWidth: Km.offsetWidth || Dm.width,
          roomHeight: Km.offsetHeight || Dm.height,
          zoneRight: (0, nm.x)(mm),
          rowTop: tm,
          obstacles: [],
          endRight: um.right,
          endBottom: um.bottom,
          endLift: um.lift,
          touchKeys: (0, am.s)(mm.querySelectorAll(Tm)),
          keyFaces: Sm(mm),
          shopMoved: cm
        }, (mm => {
          var xm, Qm;
          return (0, nm.y)(Am, em, {
            ...mm,
            rowTop: tm,
            obstacles: Zm
          }, `end ${Math.round(um.bottom-mm.besideBottom)}:${Math.round(mm.right-mm.left)}x${Math.round(mm.height)}`, !(null !== (xm = mm.judge) && void 0 !== xm && xm) && !(null !== (Qm = null === bm || void 0 === bm ? void 0 : bm.overSlots) && void 0 !== Qm && Qm))
        }));
      return om(em, bm, km)
    }

    function om(mm, xm, Qm) {
      var am;
      Jm.set(mm, Qm), (null === xm || void 0 === xm ? void 0 : xm.overSlots) !== Qm.overSlots && mm.classList.toggle("ShopOverSlots", Qm.overSlots);
      return (0, nm.R)(mm, xm, Qm, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (am = null === xm || void 0 === xm ? void 0 : xm.overSlots) && void 0 !== am && am) !== Qm.overSlots
    }

    function Sm(mm) {
      return Array.from(mm.querySelectorAll(Tm)).flatMap((mm => {
        const xm = mm.firstElementChild ? (0, Xm.c)(mm) : null;
        return xm && xm.right > xm.left && xm.bottom > xm.top ? [xm] : []
      }))
    }
    const Tm = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8392: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Pm,
      f: () => tm,
      i: () => Vm,
      k: () => Dm,
      l: () => Am,
      n: () => Jm
    });
    var am = Qm(8356),
      Xm = Qm(8381),
      Om = Qm(8383),
      nm = Qm(1391),
      gm = Qm(7547),
      Ym = Qm(8308);
    const cm = 36;

    function Km(mm) {
      return {
        box: mm,
        gap: Ym.b.minGap
      }
    }
    const ym = new WeakMap,
      em = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Fm(mm, xm) {
      var Qm;
      const am = `${xm.x},${xm.y}`;
      if ((null !== (Qm = ym.get(mm)) && void 0 !== Qm ? Qm : "0,0") !== am) {
        ym.set(mm, am);
        for (const [Qm, Xm] of [
            [em[0], 0 === xm.x ? "" : `${xm.x}px`],
            [em[1], 0 === xm.y ? "" : `${xm.y}px`],
            [em[2], "0,0" === am ? "" : "1"]
          ]) "" === Xm ? mm.style.removeProperty(Qm) : mm.style.setProperty(Qm, Xm)
      }
    }
    const bm = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Vm = ".LeftCentre",
      Dm = `${Vm} .CustomIcon`,
      um = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Pm = ".InGameHeaderAndChat",
      tm = `${Pm} > .Chat`;

    function Jm(mm) {
      const {
        classList: xm,
        style: Qm
      } = mm, am = xm.contains("Resting") || xm.contains("AutorunHome");
      return [xm.contains("Resting"), am, Qm.display, Qm.width, am ? Qm.transform : "" !== Qm.transform].join("|")
    }

    function Am(mm) {
      var xm;
      const Qm = mm.documentElement.classList,
        Ym = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        ym = null === Ym || void 0 === Ym ? void 0 : Ym.closest(".BottomMiddleElements"),
        em = null !== ym && void 0 !== ym ? ym : mm.querySelector(".BottomMiddleElements"),
        Vm = mm.defaultView,
        Pm = (0, Om.k)(mm.documentElement, "shop"),
        tm = (0, Xm.C)(Qm) && !Pm;
      if (!Ym || !ym || !Vm || !Qm.contains("TouchHotbar") || Pm || !tm && (!Qm.contains("TouchHotbarKeysAbove") || !0 !== (null === (xm = Vm.matchMedia) || void 0 === xm ? void 0 : xm.call(Vm, nm.g).matches)) || "hidden" === getComputedStyle(Ym).visibility) return void(em && Fm(em, {
        x: 0,
        y: 0
      }));
      if (Ym.closest(".InventoryOpen") || mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Jm = function(mm, xm) {
        const Qm = mm.querySelector(".JoystickZone .Joystick"),
          Xm = null === Qm || void 0 === Qm ? void 0 : Qm.closest(".JoystickZone");
        if (!Qm || !Xm) return null;
        const Om = Qm.classList.contains("Resting"),
          nm = Om && mm.documentElement.classList.contains(gm.e),
          Ym = function(mm) {
            let {
              resting: xm,
              shown: Qm,
              placed: am
            } = mm;
            return xm ? Qm ? "drawn" : "none" : Qm ? am ? "hold" : "drawn" : "placeholder"
          }({
            resting: Om || Qm.classList.contains("AutorunHome"),
            shown: !nm && "none" !== xm.getComputedStyle(Qm).display,
            placed: "" !== Qm.style.transform
          });
        if ("hold" === Ym || "none" === Ym) return "hold" === Ym ? "hold" : null;
        const cm = Xm.getBoundingClientRect();
        if (0 === cm.width || 0 === cm.height) return null;
        const Km = "drawn" === Ym && (Om || Qm.classList.contains("AutorunHome")) ? function(mm, xm) {
          const Qm = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(mm.style.transform),
            am = parseFloat(mm.style.width);
          if (!Qm || !(am > 0)) return null;
          const Xm = xm.left + Number(Qm[1]),
            Om = xm.top + Number(Qm[2]);
          return {
            left: Xm,
            top: Om,
            right: Xm + am,
            bottom: Om + am
          }
        }(Qm, cm) : null;
        if (Km) return Km;
        if ("drawn" === Ym) {
          var ym;
          const mm = (null !== (ym = Qm.querySelector(".JoystickBase")) && void 0 !== ym ? ym : Qm).getBoundingClientRect();
          return mm.width > 0 ? (0, am.d)(mm) : null
        }
        const em = parseFloat(Qm.style.width);
        if (!(em > 0)) return null;
        const Fm = cm.left + .15 * xm.innerWidth,
          bm = cm.top + .5 * xm.innerHeight;
        return {
          left: Fm,
          top: bm,
          right: Fm + em,
          bottom: bm + em
        }
      }(mm, Vm);
      if ("hold" === Jm) return;
      Fm(ym, {
        x: 0,
        y: 0
      });
      const Am = (0, Om.e)(Ym);
      if (0 === Am.width) return;
      const Zm = {
          left: Math.min(Am.left, Am.right - cm),
          top: Math.min(Am.top, Am.bottom - cm),
          right: Am.right,
          bottom: Am.bottom
        },
        km = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        om = km && "hidden" !== getComputedStyle(km).visibility ? (0, Om.e)(km) : null,
        Sm = om && om.width > 0 && om.height > 0 ? [{
          left: om.left,
          top: Math.min(om.top, om.bottom - cm),
          right: Math.max(om.right, om.left + cm),
          bottom: om.bottom
        }] : [],
        Tm = tm ? (0, Xm.H)(ym) : [],
        rm = (0, am.s)([...mm.querySelectorAll(bm), ...Tm]),
        dm = {
          left: 0,
          top: 0,
          right: Vm.innerWidth,
          bottom: Vm.innerHeight
        };
      if (tm) return void Fm(ym, function(mm, xm, Qm, Om) {
        if (!xm || !(0, am.k)(mm, (0, am.x)(xm, Xm.e), 0)) return {
          x: 0,
          y: 0
        };
        const nm = (0, Xm.Q)(Math.floor(xm.top - Xm.e - mm.bottom), Om, (xm => ({
          left: mm.left,
          top: mm.top + xm,
          right: mm.right,
          bottom: mm.bottom + xm
        })), (xm => Math.floor(xm - Xm.e - mm.bottom)));
        return mm.top + nm >= Qm.top ? {
          x: 0,
          y: nm
        } : {
          x: 0,
          y: 0
        }
      }(Zm, Jm, dm, Sm.concat(rm)));
      var sm;
      Fm(ym, function(mm, xm, Qm, Xm, Om) {
        var nm, gm, Ym;
        const cm = xm.map((mm => {
            let {
              box: xm,
              gap: Qm
            } = mm;
            return (0, am.x)(xm, Qm)
          })),
          Km = xm => ({
            left: mm.left + xm.x,
            top: mm.top + xm.y,
            right: mm.right + xm.x,
            bottom: mm.bottom + xm.y
          }),
          ym = (mm, xm) => !mm.some((mm => (0, am.k)(Km(xm), mm, 0)));
        if (ym(cm, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const em = cm.flatMap((xm => [{
            x: 0,
            y: xm.top - mm.bottom
          }, {
            x: 0,
            y: xm.bottom - mm.top
          }, {
            x: xm.left - mm.right,
            y: 0
          }, {
            x: xm.right - mm.left,
            y: 0
          }])).sort(((mm, xm) => Math.abs(mm.x) + Math.abs(mm.y) - (Math.abs(xm.x) + Math.abs(xm.y)))),
          Fm = mm => {
            const xm = Km(mm);
            return xm.left >= Qm.left && xm.top >= Qm.top && xm.right <= Qm.right && xm.bottom <= Qm.bottom
          },
          bm = null !== (nm = null !== (gm = null !== (Ym = em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm) && ym(Om, mm)))) && void 0 !== Ym ? Ym : em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm)))) && void 0 !== gm ? gm : em.find(Fm)) && void 0 !== nm ? nm : em[0];
        return {
          x: Math.round(bm.x),
          y: Math.round(bm.y)
        }
      }(Zm, (Jm ? [(sm = Jm, {
        box: sm,
        gap: Xm.e
      })] : []).concat((0, am.s)(mm.querySelectorAll(Dm)).map(Km)), dm, Sm, rm.concat((0, am.s)(mm.querySelectorAll(um)))))
    }
  },
  8401: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => Fm,
      j: () => bm,
      k: () => tm
    });
    var am = Qm(54),
      Xm = Qm(16),
      Om = Qm(7577),
      nm = Qm(1136),
      gm = Qm(1391),
      Ym = Qm(1920),
      cm = Qm(5072),
      Km = Qm(5145),
      ym = Qm(5222);
    const em = "--touch-hotbar-ends-spare";

    function Fm(mm, xm) {
      return parseFloat(getComputedStyle(mm.documentElement).getPropertyValue(xm))
    }

    function bm(mm) {
      var xm, Qm;
      if (Fm(mm, em) >= 0) return "ends";
      const am = mm.defaultView;
      return (!0 === (null === am || void 0 === am || null === (xm = am.matchMedia) || void 0 === xm ? void 0 : xm.call(am, gm.e).matches) || !0 === (null === am || void 0 === am || null === (Qm = am.matchMedia) || void 0 === Qm ? void 0 : Qm.call(am, gm.g).matches)) && !mm.documentElement.classList.contains(ym.m) && Fm(mm, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, Vm, , Dm] = ym.S, um = new WeakMap;

    function Pm(mm) {
      var xm;
      const Qm = Om.d.isHeld(),
        am = (0, Km.z)(),
        Ym = null !== (xm = um.get(am)) && void 0 !== xm ? xm : new Map,
        cm = function() {
          const {
            left: mm,
            right: xm
          } = Xm.e.get("notchSize"), {
            style: Qm,
            classList: am
          } = document.documentElement;
          return [...(0, nm.f)(((mm, xm) => [mm, (0, gm.k)(mm, xm), (0, gm.u)(mm, xm)])), Xm.e.get("isTouchScreen"), Math.min(mm, xm), Math.max(mm, xm), Qm.getPropertyValue("--ui-size"), Qm.getPropertyValue(Dm), Qm.getPropertyValue(Vm), am.contains(ym.m)].join("|")
        }(),
        Pm = Ym.get(cm);
      if (void 0 !== Pm && ("ends" !== Pm.place || Pm.join === mm)) return Pm.place;
      const tm = bm(document);
      return void 0 !== Pm ? (Pm.join = mm, Qm || "bagOnly" !== tm || (Pm.place = tm), Pm.place) : (Qm || Number.isNaN(Fm(document, em)) || um.set(am, Ym.set(cm, {
        place: tm,
        join: mm
      })), tm)
    }

    function tm() {
      const mm = (0, nm.k)(((mm, xm) => `${mm}:${(0,gm.k)(mm,xm)?"portrait":"landscape"}`)),
        {
          left: xm,
          right: Qm
        } = (0, Xm.s)(["notchSize"]).notchSize,
        Km = (0, cm.h)(),
        [em, Fm] = (0, am.useState)((() => Pm(Km))),
        bm = (0, am.useCallback)((() => {
          Om.d.heldHudSize() || Fm(Pm(Km))
        }), [Km]);
      return (0, am.useLayoutEffect)(bm, [bm, mm, xm, Qm]), (0, Ym.d)(ym.g, bm), (0, am.useEffect)((() => Om.d.onRelease(bm)), [bm]), em
    }
  },
  8362: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em,
      f: () => ym,
      j: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(8356),
      nm = Qm(5222),
      gm = Qm(8368),
      Ym = Qm(8372),
      cm = Qm(7065);

    function Km(mm) {
      const xm = mm.getBoundingClientRect();
      return xm.width > 0 && xm.height > 0 ? (0, Om.d)(xm) : null
    }

    function ym(mm) {
      if (mm.classList.contains("TouchInventoryKey") && mm.classList.contains("Hidden")) return null;
      const xm = mm.ownerDocument.documentElement.classList,
        Qm = mm.classList.contains("ShopKey") ? "HudHide-shop" : mm.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Qm && (xm.contains(Qm) || xm.contains("HudHide-inventory")) ? null : Km(mm)
    }

    function em(mm) {
      const xm = Km(mm),
        Qm = mm.firstElementChild;
      if (null === xm) return null;
      const {
        x: am,
        y: Xm
      } = (0, Om.b)(xm), nm = Qm.offsetWidth / 2, gm = Qm.offsetHeight / 2;
      return {
        left: am - nm,
        top: Xm - gm,
        right: am + nm,
        bottom: Xm + gm
      }
    }
    const Fm = `.TouchInventoryKey, .TouchSprintKey, ${nm.c}`;

    function bm(mm, xm) {
      const Qm = xm.map((xm => {
        const Qm = mm.ownerDocument.createElement("div");
        return Qm.className = `TouchSlotProbe TouchSlot${xm}`, {
          slot: xm,
          probe: Qm
        }
      }));
      mm.append(...Qm.map((mm => {
        let {
          probe: xm
        } = mm;
        return xm
      })));
      try {
        const am = Qm.map((mm => {
          let {
            slot: xm,
            probe: Qm
          } = mm;
          return {
            slot: xm,
            face: Km(Qm)
          }
        }));
        if (am.every((mm => {
            let {
              face: xm
            } = mm;
            return null === xm
          }))) return null;
        const Xm = [...mm.querySelectorAll(":scope > .TouchKeyHit")].filter((mm => mm.classList.contains("BoostKey") || !xm.some((xm => mm.classList.contains(`TouchSlot${xm}`))))).map(em),
          nm = [...mm.ownerDocument.querySelectorAll(Fm)].map(ym);
        return function(mm, xm) {
          const Qm = [...xm],
            am = [],
            Xm = [];
          for (const {
              face: gm,
              slot: cm
            }
            of mm) null !== gm && (Qm.some((mm => (0, Om.k)(gm, mm, Ym.b))) ? Xm.push(cm) : (am.push(cm), Qm.push(gm)));
          const nm = [...am, ...Xm];
          return mm.map((mm => {
            let {
              slot: xm,
              face: Qm
            } = mm;
            return null === Qm ? xm : nm.shift()
          }))
        }(am, [...Xm, ...nm].filter((mm => null !== mm)))
      } finally {
        for (const {
            probe: mm
          }
          of Qm) mm.remove()
      }
    }

    function Vm(mm, xm) {
      const [Qm, Om] = (0, am.useState)((() => (0, gm.i)(mm)));
      return (0, am.useLayoutEffect)((() => {
        var Qm;
        const am = xm.current;
        if (!am) return;
        const Ym = (0, gm.i)(mm),
          Km = () => {
            const mm = bm(am, Ym);
            Om((xm => {
              const Qm = null !== mm && void 0 !== mm ? mm : xm.length === Ym.length ? xm : Ym;
              return Qm.join() === xm.join() ? xm : Qm
            }))
          };
        Km(), window.addEventListener("resize", Km);
        const ym = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Km);
        null === ym || void 0 === ym || ym.observe(null !== (Qm = am.closest(".BottomRightElements")) && void 0 !== Qm ? Qm : am);
        const em = [(0, Xm.n)(nm.g, Km), (0, Xm.n)(cm.e, Km), (0, Xm.n)(nm.x, Km)];
        return () => {
          window.removeEventListener("resize", Km), null === ym || void 0 === ym || ym.disconnect();
          for (const mm of em) mm()
        }
      }), [mm, xm]), Qm.length === (0, gm.i)(mm).length ? Qm : (0, gm.i)(mm)
    }
  },
  8356: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => bm,
      C: () => ym,
      F: () => Dm,
      I: () => Om,
      b: () => Xm,
      c: () => cm,
      d: () => am,
      g: () => um,
      k: () => Vm,
      n: () => em,
      p: () => nm,
      s: () => Ym,
      v: () => Fm,
      x: () => gm,
      z: () => Km
    });
    const am = mm => ({
      left: mm.left,
      top: mm.top,
      right: mm.right,
      bottom: mm.bottom
    });

    function Xm(mm) {
      return {
        x: (mm.left + mm.right) / 2,
        y: (mm.top + mm.bottom) / 2
      }
    }

    function Om(mm) {
      return 0 === mm.length ? null : mm.reduce(((mm, xm) => ({
        left: Math.min(mm.left, xm.left),
        top: Math.min(mm.top, xm.top),
        right: Math.max(mm.right, xm.right),
        bottom: Math.max(mm.bottom, xm.bottom)
      })))
    }

    function nm(mm, xm) {
      const Qm = Math.max(0, (xm - (mm.right - mm.left)) / 2),
        am = Math.max(0, (xm - (mm.bottom - mm.top)) / 2);
      return {
        left: mm.left - Qm,
        top: mm.top - am,
        right: mm.right + Qm,
        bottom: mm.bottom + am
      }
    }

    function gm(mm, xm) {
      return {
        left: mm.left - xm,
        top: mm.top - xm,
        right: mm.right + xm,
        bottom: mm.bottom + xm
      }
    }

    function Ym(mm) {
      return Array.from(mm).flatMap((mm => {
        const xm = mm.getBoundingClientRect();
        return xm.width > 0 && xm.height > 0 ? [am(xm)] : []
      }))
    }

    function cm(mm, xm) {
      return xm.x >= mm.left && xm.x <= mm.right && xm.y >= mm.top && xm.y <= mm.bottom
    }

    function Km(mm, xm, Qm) {
      let am = null,
        Om = 1 / 0;
      for (const {
          id: Xm,
          box: nm
        }
        of xm) {
        const xm = (nm.right - nm.left) * (nm.bottom - nm.top);
        cm(nm, mm) && xm < Om && (Om = xm, am = Xm)
      }
      if (null !== am) return am;
      let gm = 1 / 0;
      for (const {
          id: Ym,
          box: Km
        }
        of xm) {
        if (!cm(nm(Km, Qm), mm)) continue;
        const xm = Xm(Km),
          Om = Math.hypot(mm.x - xm.x, mm.y - xm.y);
        Om < gm && (gm = Om, am = Ym)
      }
      return am
    }

    function ym(mm, xm, Qm) {
      return {
        left: Qm.left,
        top: Qm.top,
        right: mm - Qm.right,
        bottom: xm - Qm.bottom
      }
    }

    function em(mm, xm, Qm, am) {
      const Xm = (mm, xm, Qm) => Math.max(Math.min(xm, 0), Math.min(Math.max(Qm, 0), mm));
      return {
        x: Xm(xm, am.left - mm.left, am.right - mm.right),
        y: Xm(Qm, am.top - mm.top, am.bottom - mm.bottom)
      }
    }

    function Fm(mm, xm, Qm, am, Xm) {
      const Om = mm.dx * am + xm,
        nm = mm.dy * Xm + Qm,
        gm = mm => Math.max(-1, Math.min(1, mm));
      return {
        dx: gm(Om / am),
        dy: gm(nm / Xm)
      }
    }

    function bm(mm, xm, Qm, am) {
      return xm <= 0 || Qm <= 0 ? 1 : Math.max(.05, Math.min(1, mm / xm, am / Qm))
    }

    function Vm(mm, xm, Qm) {
      return Math.min(mm.right, xm.right) - Math.max(mm.left, xm.left) > Qm && Math.min(mm.bottom, xm.bottom) - Math.max(mm.top, xm.top) > Qm
    }

    function Dm(mm, xm) {
      const Qm = (mm, xm, Qm, am) => xm - mm > am - Qm ? Qm - mm > xm - am ? am - xm : Qm - mm : mm < Qm ? Qm - mm : xm > am ? am - xm : 0;
      return {
        x: Qm(mm.left, mm.right, xm.left, xm.right),
        y: Qm(mm.top, mm.bottom, xm.top, xm.bottom)
      }
    }

    function um(mm, xm, Qm) {
      return Vm(mm, {
        left: 0,
        top: 0,
        right: xm,
        bottom: Qm
      }, 0)
    }
  },
  8377: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Vm,
      c: () => ym,
      d: () => Tm,
      e: () => Sm,
      f: () => em,
      i: () => Pm,
      l: () => bm,
      o: () => om,
      s: () => dm,
      t: () => rm,
      v: () => Fm,
      w: () => um,
      z: () => Dm
    });
    var am = Qm(8356),
      Xm = Qm(5145);
    const Om = {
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
        ...Object.fromEntries(Xm.R.map((mm => [mm, "menu"])))
      },
      nm = {
        ...Om,
        ...Object.fromEntries(Xm.db.map((mm => [mm, "menuRow"])))
      },
      gm = ["menuRow", "menuChat", "social"],
      Ym = Xm.J.filter((mm => !gm.includes(mm))),
      cm = Ym.filter((mm => !(0, Xm.ab)(mm, !0) && "chat" !== mm && "quickChat" !== mm)).flatMap((mm => "menu" === mm ? ["menuRow", ...Xm.db] : [mm])),
      Km = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = xm ? nm : Om;
        return (xm ? cm : Ym).filter((xm => Qm[xm] === mm))
      },
      ym = new Set(Km("cluster")),
      em = new Set(Km("inventory")),
      Fm = mm => "inventory" === mm || em.has(mm),
      bm = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = (xm ? nm : Om)[mm];
        return void 0 === Qm ? [] : [Qm, ...bm(Qm, xm)]
      },
      Vm = function(mm) {
        return [mm, ...bm(mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      Dm = (mm, xm, Qm) => "bag" === mm && xm ? Qm("inventory") ? ["inventory"] : Qm("shop") ? [mm, "shop"] : [mm] : [mm],
      um = (mm, xm, Qm, Xm) => {
        const Om = mm => {
          const Om = xm[mm],
            {
              x: nm,
              y: gm
            } = Om && Xm(mm) ? (0, am.F)(Om, Qm) : {
              x: 0,
              y: 0
            };
          return Om && {
            left: Om.left + nm,
            top: Om.top + gm,
            right: Om.right + nm,
            bottom: Om.bottom + gm
          }
        };
        return mm.flatMap((mm => {
          const nm = xm[mm];
          if ("inventory" !== mm || !nm || nm.right - nm.left <= Qm.right - Qm.left && nm.bottom - nm.top <= Qm.bottom - Qm.top) return [mm];
          const [gm, Ym] = [Om("shop"), Om("bag")];
          return gm && Ym && !(0, am.k)(gm, Ym, 0) ? ["shop", "bag"].filter(Xm) : [mm]
        }))
      },
      Pm = new Map([
        ["cluster", ym],
        ["inventory", em]
      ]),
      tm = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: mm,
          label: `hudLayout:${mm}`,
          ...Xm.H[mm],
          parent: (xm ? nm : Om)[mm]
        }
      },
      Jm = ["cluster"],
      Am = mm => {
        const xm = mm ? nm : Om,
          Qm = xm => [xm, ...Km(xm, mm).flatMap(Qm)],
          am = [...Jm, ...(mm ? cm : Ym).filter((mm => !Jm.includes(mm) && !xm[mm]))];
        return am.flatMap(Qm).map((xm => tm(xm, mm)))
      },
      Zm = Am(!1),
      km = Am(!0),
      om = mm => mm ? km : Zm,
      Sm = Object.fromEntries(Xm.J.map((mm => [mm, tm(mm)]))),
      Tm = "data-hud-el";

    function rm(mm, xm, Qm, am) {
      const Xm = Qm(function(mm, xm) {
          return "attack" !== mm || xm ? Sm[mm].label : "hudLayout:attackContext"
        }(mm, xm)),
        Om = am[mm];
      return Om ? Qm("hudLayout:slotWithKey", {
        slot: Xm,
        key: Om
      }) : Xm
    }

    function dm(mm, xm, Qm, am) {
      return mm.map((mm => rm(mm, xm, Qm, am))).join(", ")
    }
  },
  8368: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => Xm,
      f: () => am,
      i: () => Om,
      j: () => ym,
      n: () => Ym,
      o: () => Km,
      s: () => cm,
      v: () => gm
    });
    const am = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Xm = {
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

    function Om(mm) {
      return mm ? ["X"] : ["P", "X"]
    }
    const nm = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function gm(mm) {
      const xm = mm.querySelector(".InGameUi .TouchComponentsButtons");
      if (!xm) return nm;
      const Qm = {},
        Xm = {};
      for (const nm of am) {
        const mm = xm.querySelector(`.TouchSlot${nm} > .TouchKey`);
        if (mm) {
          var Om, gm;
          Qm[nm] = mm.cloneNode(!0);
          const xm = (null !== (Om = null === (gm = mm.querySelector(".TouchKeyLabel")) || void 0 === gm ? void 0 : gm.textContent) && void 0 !== Om ? Om : "").split(/\s+/).filter((mm => !/[\d\xd7]/.test(mm))).join(" ");
          xm && (Xm[nm] = xm)
        }
      }
      const Ym = xm => {
          const Qm = mm.querySelector(`.InGameUi ${xm}`);
          return null !== Qm && !Qm.classList.contains("Hidden")
        },
        cm = [...mm.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((mm => mm.cloneNode(!0)));
      return {
        faces: Object.keys(Qm).length > 0 ? Qm : null,
        names: Xm,
        shop: Ym(".TouchInventoryKey.ShopKey"),
        bag: Ym(".TouchInventoryKey.BagKey"),
        sprint: Ym(".TouchSprintHit"),
        items: cm.length > 0 ? cm : null
      }
    }

    function Ym(mm, xm) {
      const {
        faces: Qm
      } = mm;
      return null === Qm || am.some((mm => Xm[mm] === xm && void 0 !== Qm[mm]))
    }

    function cm(mm, xm) {
      const Qm = {};
      for (const am of [...Om(xm), "G"]) {
        const xm = mm.names[am];
        xm && (Qm[Xm[am]] = xm)
      }
      return Qm
    }

    function Km(mm, xm) {
      const {
        faces: Qm
      } = mm;
      if (null === Qm) return [];
      const am = new Set(Object.keys(Qm).map((mm => Xm[mm])));
      return Om(xm).filter((mm => !am.has(Xm[mm])))
    }

    function ym(mm, xm) {
      mm.replaceChildren(...[...xm.childNodes].map((mm => mm.cloneNode(!0))))
    }
  },
  8372: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => Km
    });
    var am = Qm(8356),
      Xm = Qm(8377),
      Om = Qm(5145),
      nm = Qm(5212);
    const gm = 2,
      Ym = new Set(["effects"]),
      cm = (mm, xm, Qm, am) => {
        const gm = (0, Xm.l)(xm, am).includes(mm) ? mm : (0, Xm.l)(mm, am).includes(xm) ? xm : null;
        if (null === gm || "joystick" === gm || "chat" === gm) return !1;
        const Ym = gm === mm ? xm : mm;
        if ((0, Om.cb)(gm)) return (0, nm.v)(Ym, Qm.hudElements[Ym], am);
        if ("hotbar" !== gm || !(0, Xm.v)(Ym)) return !0;
        if ((0, Om.$)(Qm.hudElements[Ym]) || (0, Om.$)(Qm.hudElements.inventory)) return !1;
        return !(Qm.hudLocked.includes(Ym) || Qm.hudLocked.includes("inventory")) || (0, Om.Y)(Qm.hudElements.hotbar)
      };

    function Km(mm, xm, Qm) {
      let nm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Km = mm => (0, Xm.A)(mm, nm).some((mm => (0, Om.E)(Qm.hudElements, mm)));
      if (Km(mm) || Ym.has(mm)) return [];
      const ym = mm => {
          var xm, am;
          return "shop" === mm && 1 !== (null !== (xm = null === (am = Qm.hudElements.bag) || void 0 === am ? void 0 : am[2]) && void 0 !== xm ? xm : 1) || (0, Xm.A)(mm, nm).some((mm => void 0 !== Qm.hudElements[mm]))
        },
        em = Xm.i.get(mm),
        Fm = xm.filter((xm => {
          let {
            id: Qm
          } = xm;
          return em ? em.has(Qm) && !Km(Qm) : Qm === mm
        })),
        bm = new Set;
      for (const Xm of xm) Xm.id === mm || null !== em && void 0 !== em && em.has(Xm.id) || bm.has(Xm.id) || Km(Xm.id) || Ym.has(Xm.id) || Fm.some((mm => {
        let {
          id: xm,
          box: Om
        } = mm;
        return !cm(xm, Xm.id, Qm, nm) && (ym(xm) || ym(Xm.id)) && (0, am.k)(Om, Xm.box, gm)
      })) && bm.add(Xm.id);
      return [...bm]
    }
  },
  8308: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);