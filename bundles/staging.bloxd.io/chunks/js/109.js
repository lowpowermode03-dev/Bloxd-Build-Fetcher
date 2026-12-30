export const id = 109;
export const ids = [109];
export const modules = {
  8399: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      g: () => Lm,
      h: () => km,
      i: () => hm
    });
    var dm = Um(7559),
      xm = Um(8360),
      Am = Um(5096);
    const Dm = [{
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
      Bm = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Pm(mm) {
      return Dm.find((Hm => mm.matches(Hm.key)))
    }

    function Lm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = Pm(mm)) || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : null
    }

    function Fm(mm) {
      const Hm = mm.getBoundingClientRect(),
        Um = function(mm) {
          var Hm;
          const Um = Pm(mm),
            dm = null === (Hm = mm.parentElement) || void 0 === Hm ? void 0 : Hm.style;
          return Um && dm ? {
            x: parseFloat(dm.getPropertyValue(Um.x)) || 0,
            y: parseFloat(dm.getPropertyValue(Um.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(mm);
      return {
        left: Hm.left - Um.x,
        top: Hm.top - Um.y,
        right: Hm.right - Um.x,
        bottom: Hm.bottom - Um.y,
        width: Hm.width,
        height: Hm.height,
        move: Um
      }
    }

    function hm(mm, Hm) {
      return mm.classList.contains((0, Am.E)(Hm))
    }

    function bm(mm, Hm) {
      return ["hotbar", "inventory", Hm].some((Hm => mm.classList.contains((0, Am.E)(Hm)) || "" !== mm.style.getPropertyValue((0, Am.N)(Hm))))
    }

    function am(mm) {
      return Math.abs(mm) < 1 ? 0 : Math.round(mm)
    }

    function km(mm) {
      var Hm, Um;
      let Am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(mm) {
        var Hm;
        const Um = mm.defaultView;
        if (!Um || !mm.body) return null;
        let dm = Rm.get(mm);
        null !== (Hm = dm) && void 0 !== Hm && Hm.isConnected || (dm = mm.createElement("div"), dm.setAttribute("aria-hidden", "true"), dm.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", mm.body.appendChild(dm), Rm.set(mm, dm));
        const xm = dm.getBoundingClientRect();
        if (xm.width <= 0 || xm.height <= 0) return null;
        return {
          top: xm.top,
          right: Um.innerWidth - xm.right,
          bottom: Um.innerHeight - xm.bottom,
          left: xm.left
        }
      }(mm);
      const Pm = mm.querySelector(Bm),
        Lm = mm.defaultView;
      if (!Pm || !Lm || null === Am || Pm.classList.contains("InventoryOpen") || Pm.closest(".TouchInventoryOpen") || Pm.querySelector("[data-pressing]")) return;
      const km = dm.c.heldHudSize(),
        lm = (0, xm.J)(null !== (Hm = null === km || void 0 === km ? void 0 : km.width) && void 0 !== Hm ? Hm : Lm.innerWidth, null !== (Um = null === km || void 0 === km ? void 0 : km.height) && void 0 !== Um ? Um : Lm.innerHeight, Am),
        Im = Dm.map((Hm => {
          var Um;
          const dm = Pm.querySelector(Hm.key),
            xm = dm ? Fm(dm) : null;
          return {
            vars: Hm,
            was: null !== (Um = null === xm || void 0 === xm ? void 0 : xm.move) && void 0 !== Um ? Um : {
              x: 0,
              y: 0
            },
            box: xm && xm.width > 0 && xm.height > 0 ? xm : null,
            placed: bm(mm.documentElement, Hm.id),
            ownMove: hm(mm.documentElement, Hm.id)
          }
        })),
        [Nm, sm] = Im,
        pm = Nm.box && sm.box && !Nm.ownMove && !sm.ownMove && (Nm.placed || sm.placed) && Nm.box.left < sm.box.right && sm.box.left < Nm.box.right ? (0, xm.M)([Nm.box, sm.box]) : null;
      for (const {
          vars: dm,
          was: Dm,
          box: Bm,
          placed: Fm
        }
        of Im) {
        let mm = {
          x: 0,
          y: 0
        };
        if (Fm && !Bm) continue;
        const Hm = null !== pm && void 0 !== pm ? pm : Fm ? Bm : null;
        if (Hm) {
          const Um = (0, xm.K)(Hm, lm);
          mm = {
            x: am(Um.x),
            y: am(Um.y)
          }
        }
        mm.x === Dm.x && mm.y === Dm.y || (0 === mm.x && 0 === mm.y ? (Pm.style.removeProperty(dm.x), Pm.style.removeProperty(dm.y), dm.on && Pm.style.removeProperty(dm.on)) : (Pm.style.setProperty(dm.x, `${mm.x}px`), Pm.style.setProperty(dm.y, `${mm.y}px`), dm.on && Pm.style.setProperty(dm.on, "1")))
      }
    }
    const Rm = new WeakMap
  },
  8391: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => am,
      F: () => Lm,
      J: () => km,
      M: () => Qm,
      N: () => qm,
      P: () => Fm,
      d: () => xm,
      f: () => Am,
      g: () => lm,
      h: () => Bm,
      j: () => Dm,
      n: () => pm,
      o: () => hm,
      r: () => Km,
      t: () => Pm,
      w: () => sm,
      y: () => Rm
    });
    var dm = Um(8368);
    const xm = 6,
      Am = 4,
      Dm = ["HudMove-inventory", "HudLocked-inventory"],
      Bm = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Pm(mm) {
      return mm.contains("TouchHotbar") && !mm.contains("TouchHotbarKeysAbove") && !Dm.some((Hm => mm.contains(Hm)))
    }

    function Lm(mm) {
      let {
        left: Hm,
        right: Um,
        height: dm,
        rowTop: Dm,
        besideBottom: Bm,
        obstacles: Pm
      } = mm;
      const Lm = Pm.filter((mm => mm.left < Um + xm && mm.right > Hm - xm));
      let Fm = Bm;
      for (let xm = 0; xm <= Lm.length; xm++) {
        const mm = Lm.filter((mm => mm.top < Fm + Am && mm.bottom > Fm - dm - Am));
        if (0 === mm.length) break;
        Fm = Math.min(...mm.map((mm => mm.top))) - Am
      }
      return Fm === Bm ? null : Math.ceil(Dm - Fm)
    }

    function Fm(mm) {
      let {
        start: Hm,
        end: Um,
        width: dm,
        zoneRight: Am
      } = mm;
      const Dm = Math.max(0, Math.floor(Um - Hm - dm));
      return null === Am ? 0 : Math.min(Dm, Math.max(0, Math.ceil(Am + xm - Hm)))
    }

    function hm(mm) {
      var Hm;
      const Um = mm.querySelector(".JoystickZone"),
        dm = null === Um || void 0 === Um ? void 0 : Um.getBoundingClientRect();
      if (!Um || !dm || 0 === dm.width) return null;
      const xm = null === (Hm = Um.parentElement) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect();
      return xm && xm.width > 0 ? Math.min(dm.right, xm.left + xm.width * bm) : dm.right
    }
    const bm = .35;

    function am(mm) {
      return Array.from(mm.children).filter((mm => !mm.classList.contains("HotBarRow")))
    }

    function km(mm, Hm, Um, dm) {
      let xm = mm;
      for (let Am = 0; Am < Hm.length; Am++) {
        const mm = Um(xm),
          Am = Hm.filter((Hm => Hm.left < mm.right && Hm.right > mm.left && Hm.top < mm.bottom && Hm.bottom > mm.top));
        if (0 === Am.length) break;
        xm = dm(Math.min(...Am.map((mm => mm.top))))
      }
      return xm
    }

    function Rm(mm) {
      return function(mm) {
        const Hm = [],
          Um = (mm, dm) => {
            const xm = mm.getBoundingClientRect();
            if (xm.width > 0 && xm.height > 0) Hm.push(mm);
            else if (dm < 2)
              for (const Hm of Array.from(mm.children)) Um(Hm, dm + 1)
          };
        for (const dm of mm) Um(dm, 0);
        return Hm
      }(am(mm).flatMap((mm => mm.classList.contains("AuraBarWrapper") ? [] : mm.classList.contains("BottomScreenStatBarList") ? Array.from(mm.children) : [mm]))).filter((mm => !mm.matches(lm)))
    }
    const lm = "[data-over-keys]",
      Im = 8;

    function Nm(mm, Hm, Um) {
      const dm = (mm.top + mm.bottom) / 2;
      let xm = mm.bottom;
      for (let Dm = 0; Dm <= Hm.length; Dm++) {
        const Um = xm - (mm.bottom - mm.top),
          Am = Hm.filter((Hm => Hm.left < mm.right && Hm.right > mm.left && Hm.top < xm + Im && Hm.bottom > Um));
        if (0 === Am.length) break;
        const Dm = Am.reduce(((mm, Hm) => Hm.top < mm.top ? Hm : mm));
        if (Dm.top < dm && Dm.bottom < mm.bottom) return 0;
        xm = Dm.top - Im
      }
      const Am = Math.ceil(mm.bottom - xm);
      return mm.top - Am < Um ? 0 : Am
    }

    function sm(mm) {
      const Hm = mm.querySelector(".BottomMiddleElements"),
        Um = Hm ? Array.from(Hm.querySelectorAll(lm)) : [];
      if (0 === Um.length || mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const xm = Array.from(mm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(dm.d).filter((mm => null !== mm));
      for (const dm of Um) {
        const mm = dm.getBoundingClientRect(),
          Hm = parseFloat(dm.style.getPropertyValue("--over-keys-lift")) || 0,
          Um = mm.width > 0 ? Nm({
            left: mm.left,
            top: mm.top + Hm,
            right: mm.right,
            bottom: mm.bottom + Hm
          }, xm, 0) : 0;
        Um !== Hm && (0 === Um ? dm.style.removeProperty("--over-keys-lift") : dm.style.setProperty("--over-keys-lift", `${Um}px`))
      }
    }

    function pm(mm, Hm) {
      var Um;
      const dm = null === (Um = mm.querySelector(":scope > .AuraBarWrapper")) || void 0 === Um ? void 0 : Um.getBoundingClientRect();
      return (dm && dm.height > 0 ? dm.top : Hm) - Am
    }
    const Mm = ".BottomScreenMessage, [data-passing-over-row]";

    function Km(mm, Hm, Um, dm, xm) {
      const Am = mm => mm.map((mm => mm.getBoundingClientRect())),
        Dm = Lm({
          ...Um,
          obstacles: Am(Um.obstacles.filter((mm => !mm.matches(Mm))))
        }),
        Bm = Hm.ownerDocument.defaultView,
        Pm = `${null===Bm||void 0===Bm?void 0:Bm.innerWidth}x${null===Bm||void 0===Bm?void 0:Bm.innerHeight}:${dm}:${Math.round(Um.rowTop)}`,
        Fm = mm.get(Hm),
        hm = (null === Fm || void 0 === Fm ? void 0 : Fm.at) === Pm ? (bm = Fm.rise, am = Dm, null === bm ? am : null === am ? bm : Math.max(bm, am)) : Dm;
      var bm, am;
      const km = Lm({
        ...Um,
        besideBottom: null === hm ? Um.besideBottom : Um.rowTop - hm,
        obstacles: Am(Um.obstacles)
      });
      return xm && mm.set(Hm, {
        at: Pm,
        rise: hm
      }), null !== km && void 0 !== km ? km : hm
    }

    function Qm(mm, Hm, Um, dm) {
      var xm;
      return (null === Hm || void 0 === Hm ? void 0 : Hm.shift) !== Um.shift && mm.style.setProperty(dm.shift, `${Um.shift}px`), (null === Hm || void 0 === Hm ? void 0 : Hm.rise) !== Um.rise && qm(mm, dm.riseClass, dm.rise, Um.rise), (null !== (xm = null === Hm || void 0 === Hm ? void 0 : Hm.shift) && void 0 !== xm ? xm : 0) !== Um.shift
    }

    function qm(mm, Hm, Um, dm) {
      mm.classList.toggle(Hm, null !== dm), null === dm ? mm.style.removeProperty(Um) : mm.style.setProperty(Um, `${dm}px`)
    }
  },
  8408: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm
    });
    var dm = Um(8391),
      xm = Um(5096),
      Am = Um(1373),
      Dm = Um(8399);
    const Bm = new WeakMap,
      Pm = new WeakMap,
      Lm = new WeakMap,
      Fm = 1.9;

    function hm(mm) {
      bm(mm) && bm(mm)
    }

    function bm(mm) {
      var Hm, Um, hm;
      const bm = mm.documentElement,
        am = bm.classList;
      if (!am.contains("TouchHotbar") || !am.contains("TouchHotbarKeysAbove") || dm.j.some((mm => am.contains(mm))) || !1 !== (null === (Hm = mm.defaultView) || void 0 === Hm || null === (Um = Hm.matchMedia) || void 0 === Um ? void 0 : Um.call(Hm, Am.g).matches)) return !1;
      const km = mm.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Rm = null === km || void 0 === km ? void 0 : km.closest(".BottomMiddleElements"),
        lm = null === km || void 0 === km ? void 0 : km.parentElement,
        Im = null === lm || void 0 === lm ? void 0 : lm.querySelector(".HotBarGameItemsContainer");
      if (!km || !Rm || !lm || !Im || Rm.classList.contains("TouchInventoryOpen") || km.querySelector("[data-pressing]")) return !1;
      const Nm = function(mm, Hm) {
          const Um = mm.getBoundingClientRect();
          if (0 === Um.width) return null;
          const dm = [Um, ...Array.from(mm.children).filter((mm => {
            const Um = (0, Dm.g)(mm);
            return null !== Um && !(0, Dm.i)(Hm, Um)
          })).map((mm => (0, Dm.e)(mm))).filter((mm => mm.width > 0))];
          return {
            left: Math.min(...dm.map((mm => mm.left))),
            top: Math.min(...dm.map((mm => mm.top))),
            right: Math.max(...dm.map((mm => mm.right))),
            bottom: Math.max(...dm.map((mm => mm.bottom)))
          }
        }(km, bm),
        sm = Pm.get(Rm),
        pm = {
          shift: 0,
          rise: null
        };
      let Mm = 0;
      if (Nm) {
        var Km;
        const Hm = Im.getBoundingClientRect(),
          Um = Nm.right - Nm.left,
          Am = Nm.bottom - Nm.top;
        pm.shift = (0, dm.P)({
          start: Hm.left,
          end: Hm.right,
          width: Um,
          zoneRight: (0, dm.o)(mm)
        });
        const Pm = lm.getBoundingClientRect().top,
          Lm = (0, dm.n)(Rm, Pm),
          hm = (0, dm.y)(Rm).filter((mm => !mm.classList.contains("BottomScreenMessage"))),
          am = Hm.left + pm.shift;
        if (pm.rise = (0, dm.r)(Bm, Rm, {
            left: am,
            right: am + Um,
            height: Am,
            rowTop: Pm,
            besideBottom: Lm,
            obstacles: hm
          }, `${Math.round(Hm.left)}+${pm.shift}:${Math.round(Um)}x${Math.round(Am)}`, (null !== (Km = null === sm || void 0 === sm ? void 0 : sm.shift) && void 0 !== Km ? Km : 0) === pm.shift), (0, Dm.i)(bm, "shop") || (0, Dm.i)(bm, "bag")) {
          const Hm = Fm * (0, xm.S)(mm),
            Um = null !== pm.rise ? Pm - pm.rise : Pm - dm.f - (km.classList.contains("NoAuraBar") ? 0 : Hm);
          Mm = Math.round(Pm - dm.f - Hm - Um)
        }
      }
      return Pm.set(Rm, pm), (null !== (hm = Lm.get(Rm)) && void 0 !== hm ? hm : 0) !== Mm && (0 === Mm ? Rm.style.removeProperty("--touch-keys-above-moved-drop") : Rm.style.setProperty("--touch-keys-above-moved-drop", `${Mm}px`), Lm.set(Rm, Mm)), (0, dm.M)(Rm, sm, pm, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8356: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Xm,
      i: () => Km
    });
    var dm = Um(8360),
      xm = Um(8368),
      Am = Um(1373),
      Dm = Um(8391),
      Bm = Um(8399);
    const Pm = 6;
    var Lm = Um(8408);
    const Fm = 8,
      hm = 10,
      bm = 6.5;

    function am(mm) {
      var Hm, Um, dm, Am;
      const Bm = mm.querySelector(".BottomMiddleElements"),
        Pm = null === Bm || void 0 === Bm || null === (Hm = Bm.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect();
      if (!Bm || !Pm || 0 === Pm.width || Bm.classList.contains("TouchInventoryOpen")) return;
      const Lm = null === (Um = Bm.querySelector(":scope > .AuraBarWrapper")) || void 0 === Um ? void 0 : Um.getBoundingClientRect(),
        am = parseFloat(null !== (dm = null === (Am = mm.defaultView) || void 0 === Am ? void 0 : Am.getComputedStyle(mm.documentElement).fontSize) && void 0 !== dm ? dm : "") || 16,
        km = [...(0, Dm.y)(Bm), ...Array.from(Bm.querySelectorAll(Dm.g)), ...Array.from(Bm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((mm => mm.classList.contains("TouchInventoryKey") ? (0, xm.d)(mm) : mm.getBoundingClientRect())).filter((mm => null !== mm && mm.right > mm.left && mm.bottom > mm.top)),
        Rm = Lm && Lm.height > 0 ? null : function(mm) {
          let {
            slotsLeft: Hm,
            slotsRight: Um,
            slotsTop: dm,
            reach: xm,
            minRoom: Am,
            boxes: Dm
          } = mm, Bm = Um + Fm;
          for (const Lm of Dm) Lm.left < Um && Lm.right > Hm && Lm.top < dm && Lm.bottom > dm - xm && (Bm = Math.min(Bm, Lm.left));
          const Pm = Math.floor(Bm - Fm - Hm);
          return Pm >= Am ? Pm : null
        }({
          slotsLeft: Pm.left,
          slotsRight: Pm.right,
          slotsTop: Pm.top,
          reach: bm * am,
          minRoom: hm * am,
          boxes: km
        }),
        lm = null === Rm ? "" : `${Rm}px`;
      Bm.style.getPropertyValue("--selected-name-room") !== lm && (0, Dm.N)(Bm, "NameOverSlots", "--selected-name-room", Rm)
    }
    var km = Um(8412);

    function Rm(mm) {
      var Hm, Um, dm, xm;
      let Am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hm => (0, Dm.F)({
        ...mm,
        ...Hm
      });
      if (mm.shopMoved) return {
        overSlots: !0,
        shift: (0, Dm.P)({
          start: mm.slotsLeft,
          end: mm.slotsRight,
          width: mm.width,
          zoneRight: mm.zoneRight
        }),
        rise: null
      };
      const Bm = null !== (Hm = mm.endLift) && void 0 !== Hm ? Hm : 0,
        Pm = Math.min(null !== (Um = mm.roomWidth) && void 0 !== Um ? Um : mm.width, mm.width),
        Lm = Math.min(null !== (dm = mm.roomHeight) && void 0 !== dm ? dm : mm.height, mm.height),
        Fm = Bm > 0 || Pm !== mm.width || Lm !== mm.height,
        hm = {
          left: mm.endRight - Pm,
          right: mm.endRight,
          height: Lm,
          besideBottom: mm.endBottom,
          judge: Fm
        },
        bm = function(mm, Hm, Um, dm) {
          const xm = Dm.d;
          return Nm(mm, Hm, Um, dm, mm.touchKeys, xm, (mm => ({
            left: Hm.left - xm,
            top: mm - Hm.height - xm,
            right: Hm.right + xm,
            bottom: mm + xm
          })))
        }(mm, hm, Am(hm), Am);
      if (!Fm) return {
        overSlots: !1,
        shift: 0,
        rise: lm(mm, Im(mm, hm, bm, Am))
      };
      const am = mm.endBottom - Bm,
        km = null === bm ? am : Math.min(am, mm.rowTop - bm),
        Rm = {
          left: mm.endRight - mm.width,
          right: mm.endRight,
          height: mm.height,
          besideBottom: km
        },
        sm = km === am ? Am(Rm) : null !== (xm = Am(Rm)) && void 0 !== xm ? xm : Math.ceil(mm.rowTop - km);
      return {
        overSlots: !1,
        shift: 0,
        rise: lm(mm, Im(mm, Rm, sm, Am))
      }
    }

    function lm(mm, Hm) {
      return null === Hm ? null : Math.min(Hm, Math.max(0, Math.floor(mm.rowTop - mm.height)))
    }

    function Im(mm, Hm, Um, dm) {
      var xm;
      const Am = Hm.right - Math.max(mm.width, sm);
      return Nm(mm, Hm, Um, dm, null !== (xm = mm.keyFaces) && void 0 !== xm ? xm : [], Dm.f, (Um => ({
        left: Am,
        top: Um - Math.max(mm.height, sm),
        right: Hm.right,
        bottom: Um
      })))
    }

    function Nm(mm, Hm, Um, dm, xm, Am, Bm) {
      return (0, Dm.J)(Um, xm, (Um => Bm(null === Um ? Hm.besideBottom : mm.rowTop - Um)), (Um => {
        var xm;
        const Dm = Um - Am;
        return null !== (xm = dm({
          ...Hm,
          besideBottom: Dm,
          judge: !0
        })) && void 0 !== xm ? xm : Math.ceil(mm.rowTop - Dm)
      }))
    }
    const sm = 36,
      pm = new WeakMap,
      Mm = new WeakMap;

    function Km(mm) {
      let {
        inGame: Hm = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Qm(mm) && Qm(mm), (0, Lm.c)(mm), (0, km.p)(mm), Hm && (0, Bm.h)(mm), (0, Dm.w)(mm), am(mm)
    }

    function Qm(mm) {
      var Hm, Um;
      const xm = mm.documentElement.classList,
        Lm = (0, Bm.i)(mm.documentElement, "shop"),
        Fm = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        hm = null === Fm || void 0 === Fm ? void 0 : Fm.parentElement,
        bm = null === Fm || void 0 === Fm ? void 0 : Fm.closest(".BottomMiddleElements"),
        am = null === bm || void 0 === bm ? void 0 : bm.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Fm || !hm || !bm || !am || bm.classList.contains("TouchInventoryOpen")) return !1;
      const km = pm.get(bm);
      if (function(mm, Hm) {
          var Um;
          return !(!mm.contains("TouchHotbar") || !mm.contains("TouchHotbarBagOnly")) && (Dm.j.some((Hm => mm.contains(Hm))) || mm.contains("HudMove-shop") && !0 === (null === Hm || void 0 === Hm || null === (Um = Hm.matchMedia) || void 0 === Um ? void 0 : Um.call(Hm, Am.g).matches))
        }(xm, mm.defaultView)) return qm(bm, km, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, Dm.t)(xm) || Lm && (null === (Hm = mm.defaultView) || void 0 === Hm || null === (Um = Hm.matchMedia) || void 0 === Um || !Um.call(Hm, Am.c).matches)) return !1;
      const lm = Fm.getBoundingClientRect(),
        Im = function(mm) {
          const Hm = mm.querySelector(".BagKey"),
            Um = Hm.offsetHeight;
          if (0 === Um) return null;
          const dm = mm.getBoundingClientRect(),
            xm = Math.max(0, Hm.getBoundingClientRect().height - Um);
          return {
            right: dm.right,
            bottom: dm.bottom - Um - Pm,
            lift: xm
          }
        }(hm);
      if (0 === lm.width || null === Im) return !1;
      const Nm = am.getBoundingClientRect(),
        sm = hm.getBoundingClientRect().top,
        Km = (0, Dm.y)(bm),
        Qm = Rm({
          slotsLeft: Nm.left,
          slotsRight: Nm.right,
          width: lm.width,
          height: lm.height,
          roomWidth: Fm.offsetWidth || lm.width,
          roomHeight: Fm.offsetHeight || lm.height,
          zoneRight: (0, Dm.o)(mm),
          rowTop: sm,
          obstacles: [],
          endRight: Im.right,
          endBottom: Im.bottom,
          endLift: Im.lift,
          touchKeys: (0, dm.t)(mm.querySelectorAll(Xm)),
          keyFaces: cm(mm),
          shopMoved: Lm
        }, (mm => {
          var Hm, Um;
          return (0, Dm.r)(Mm, bm, {
            ...mm,
            rowTop: sm,
            obstacles: Km
          }, `end ${Math.round(Im.bottom-mm.besideBottom)}:${Math.round(mm.right-mm.left)}x${Math.round(mm.height)}`, !(null !== (Hm = mm.judge) && void 0 !== Hm && Hm) && !(null !== (Um = null === km || void 0 === km ? void 0 : km.overSlots) && void 0 !== Um && Um))
        }));
      return qm(bm, km, Qm)
    }

    function qm(mm, Hm, Um) {
      var dm;
      pm.set(mm, Um), (null === Hm || void 0 === Hm ? void 0 : Hm.overSlots) !== Um.overSlots && mm.classList.toggle("ShopOverSlots", Um.overSlots);
      return (0, Dm.M)(mm, Hm, Um, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (dm = null === Hm || void 0 === Hm ? void 0 : Hm.overSlots) && void 0 !== dm && dm) !== Um.overSlots
    }

    function cm(mm) {
      return Array.from(mm.querySelectorAll(Xm)).flatMap((mm => {
        const Hm = mm.firstElementChild ? (0, xm.b)(mm) : null;
        return Hm && Hm.right > Hm.left && Hm.bottom > Hm.top ? [Hm] : []
      }))
    }
    const Xm = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8412: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Nm,
      f: () => sm,
      i: () => Rm,
      l: () => lm,
      p: () => Mm,
      t: () => pm
    });
    var dm = Um(8360),
      xm = Um(8391),
      Am = Um(8399),
      Dm = Um(1373),
      Bm = Um(7532),
      Pm = Um(8319);
    const Lm = 36;

    function Fm(mm) {
      return {
        box: mm,
        gap: Pm.c.minGap
      }
    }
    const hm = new WeakMap,
      bm = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function am(mm, Hm) {
      var Um;
      const dm = `${Hm.x},${Hm.y}`;
      if ((null !== (Um = hm.get(mm)) && void 0 !== Um ? Um : "0,0") !== dm) {
        hm.set(mm, dm);
        for (const [Um, xm] of [
            [bm[0], 0 === Hm.x ? "" : `${Hm.x}px`],
            [bm[1], 0 === Hm.y ? "" : `${Hm.y}px`],
            [bm[2], "0,0" === dm ? "" : "1"]
          ]) "" === xm ? mm.style.removeProperty(Um) : mm.style.setProperty(Um, xm)
      }
    }
    const km = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Rm = ".LeftCentre",
      lm = `${Rm} .CustomIcon`,
      Im = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Nm = ".InGameHeaderAndChat",
      sm = `${Nm} > .Chat`;

    function pm(mm) {
      const {
        classList: Hm,
        style: Um
      } = mm, dm = Hm.contains("Resting") || Hm.contains("AutorunHome");
      return [Hm.contains("Resting"), dm, Um.display, Um.width, dm ? Um.transform : "" !== Um.transform].join("|")
    }

    function Mm(mm) {
      var Hm;
      const Um = mm.documentElement.classList,
        Pm = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        hm = null === Pm || void 0 === Pm ? void 0 : Pm.closest(".BottomMiddleElements"),
        bm = null !== hm && void 0 !== hm ? hm : mm.querySelector(".BottomMiddleElements"),
        Rm = mm.defaultView,
        Nm = (0, Am.i)(mm.documentElement, "shop"),
        sm = (0, xm.t)(Um) && !Nm;
      if (!Pm || !hm || !Rm || !Um.contains("TouchHotbar") || Nm || !sm && (!Um.contains("TouchHotbarKeysAbove") || !0 !== (null === (Hm = Rm.matchMedia) || void 0 === Hm ? void 0 : Hm.call(Rm, Dm.g).matches)) || "hidden" === getComputedStyle(Pm).visibility) return void(bm && am(bm, {
        x: 0,
        y: 0
      }));
      if (Pm.closest(".InventoryOpen") || mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const pm = function(mm, Hm) {
        const Um = mm.querySelector(".JoystickZone .Joystick"),
          xm = null === Um || void 0 === Um ? void 0 : Um.closest(".JoystickZone");
        if (!Um || !xm) return null;
        const Am = Um.classList.contains("Resting"),
          Dm = Am && mm.documentElement.classList.contains(Bm.e),
          Pm = function(mm) {
            let {
              resting: Hm,
              shown: Um,
              placed: dm
            } = mm;
            return Hm ? Um ? "drawn" : "none" : Um ? dm ? "hold" : "drawn" : "placeholder"
          }({
            resting: Am || Um.classList.contains("AutorunHome"),
            shown: !Dm && "none" !== Hm.getComputedStyle(Um).display,
            placed: "" !== Um.style.transform
          });
        if ("hold" === Pm || "none" === Pm) return "hold" === Pm ? "hold" : null;
        const Lm = xm.getBoundingClientRect();
        if (0 === Lm.width || 0 === Lm.height) return null;
        const Fm = "drawn" === Pm && (Am || Um.classList.contains("AutorunHome")) ? function(mm, Hm) {
          const Um = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(mm.style.transform),
            dm = parseFloat(mm.style.width);
          if (!Um || !(dm > 0)) return null;
          const xm = Hm.left + Number(Um[1]),
            Am = Hm.top + Number(Um[2]);
          return {
            left: xm,
            top: Am,
            right: xm + dm,
            bottom: Am + dm
          }
        }(Um, Lm) : null;
        if (Fm) return Fm;
        if ("drawn" === Pm) {
          var hm;
          const mm = (null !== (hm = Um.querySelector(".JoystickBase")) && void 0 !== hm ? hm : Um).getBoundingClientRect();
          return mm.width > 0 ? (0, dm.i)(mm) : null
        }
        const bm = parseFloat(Um.style.width);
        if (!(bm > 0)) return null;
        const am = Lm.left + .15 * Hm.innerWidth,
          km = Lm.top + .5 * Hm.innerHeight;
        return {
          left: am,
          top: km,
          right: am + bm,
          bottom: km + bm
        }
      }(mm, Rm);
      if ("hold" === pm) return;
      am(hm, {
        x: 0,
        y: 0
      });
      const Mm = (0, Am.e)(Pm);
      if (0 === Mm.width) return;
      const Km = {
          left: Math.min(Mm.left, Mm.right - Lm),
          top: Math.min(Mm.top, Mm.bottom - Lm),
          right: Mm.right,
          bottom: Mm.bottom
        },
        Qm = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        qm = Qm && "hidden" !== getComputedStyle(Qm).visibility ? (0, Am.e)(Qm) : null,
        cm = qm && qm.width > 0 && qm.height > 0 ? [{
          left: qm.left,
          top: Math.min(qm.top, qm.bottom - Lm),
          right: Math.max(qm.right, qm.left + Lm),
          bottom: qm.bottom
        }] : [],
        Xm = sm ? (0, xm.y)(hm) : [],
        tm = (0, dm.t)([...mm.querySelectorAll(km), ...Xm]),
        jm = {
          left: 0,
          top: 0,
          right: Rm.innerWidth,
          bottom: Rm.innerHeight
        };
      if (sm) return void am(hm, function(mm, Hm, Um, Am) {
        if (!Hm || !(0, dm.n)(mm, (0, dm.x)(Hm, xm.d), 0)) return {
          x: 0,
          y: 0
        };
        const Dm = (0, xm.J)(Math.floor(Hm.top - xm.d - mm.bottom), Am, (Hm => ({
          left: mm.left,
          top: mm.top + Hm,
          right: mm.right,
          bottom: mm.bottom + Hm
        })), (Hm => Math.floor(Hm - xm.d - mm.bottom)));
        return mm.top + Dm >= Um.top ? {
          x: 0,
          y: Dm
        } : {
          x: 0,
          y: 0
        }
      }(Km, pm, jm, cm.concat(tm)));
      var Zm;
      am(hm, function(mm, Hm, Um, xm, Am) {
        var Dm, Bm, Pm;
        const Lm = Hm.map((mm => {
            let {
              box: Hm,
              gap: Um
            } = mm;
            return (0, dm.x)(Hm, Um)
          })),
          Fm = Hm => ({
            left: mm.left + Hm.x,
            top: mm.top + Hm.y,
            right: mm.right + Hm.x,
            bottom: mm.bottom + Hm.y
          }),
          hm = (mm, Hm) => !mm.some((mm => (0, dm.n)(Fm(Hm), mm, 0)));
        if (hm(Lm, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const bm = Lm.flatMap((Hm => [{
            x: 0,
            y: Hm.top - mm.bottom
          }, {
            x: 0,
            y: Hm.bottom - mm.top
          }, {
            x: Hm.left - mm.right,
            y: 0
          }, {
            x: Hm.right - mm.left,
            y: 0
          }])).sort(((mm, Hm) => Math.abs(mm.x) + Math.abs(mm.y) - (Math.abs(Hm.x) + Math.abs(Hm.y)))),
          am = mm => {
            const Hm = Fm(mm);
            return Hm.left >= Um.left && Hm.top >= Um.top && Hm.right <= Um.right && Hm.bottom <= Um.bottom
          },
          km = null !== (Dm = null !== (Bm = null !== (Pm = bm.find((mm => hm(Lm, mm) && am(mm) && hm(xm, mm) && hm(Am, mm)))) && void 0 !== Pm ? Pm : bm.find((mm => hm(Lm, mm) && am(mm) && hm(xm, mm)))) && void 0 !== Bm ? Bm : bm.find(am)) && void 0 !== Dm ? Dm : bm[0];
        return {
          x: Math.round(km.x),
          y: Math.round(km.y)
        }
      }(Km, (pm ? [(Zm = pm, {
        box: Zm,
        gap: xm.d
      })] : []).concat((0, dm.t)(mm.querySelectorAll(lm)).map(Fm)), jm, cm, tm.concat((0, dm.t)(mm.querySelectorAll(Im)))))
    }
  },
  8415: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      f: () => am,
      i: () => km,
      m: () => sm
    });
    var dm = Um(50),
      xm = Um(14),
      Am = Um(7559),
      Dm = Um(1140),
      Bm = Um(1373),
      Pm = Um(1934),
      Lm = Um(4972),
      Fm = Um(5024),
      hm = Um(5096);
    const bm = "--touch-hotbar-ends-spare";

    function am(mm, Hm) {
      return parseFloat(getComputedStyle(mm.documentElement).getPropertyValue(Hm))
    }

    function km(mm) {
      var Hm, Um;
      if (am(mm, bm) >= 0) return "ends";
      const dm = mm.defaultView;
      return (!0 === (null === dm || void 0 === dm || null === (Hm = dm.matchMedia) || void 0 === Hm ? void 0 : Hm.call(dm, Bm.c).matches) || !0 === (null === dm || void 0 === dm || null === (Um = dm.matchMedia) || void 0 === Um ? void 0 : Um.call(dm, Bm.g).matches)) && !mm.documentElement.classList.contains(hm.l) && am(mm, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, Rm, , lm] = hm.L, Im = new WeakMap;

    function Nm(mm) {
      var Hm;
      const Um = Am.c.isHeld(),
        dm = (0, Fm.m)(),
        Pm = null !== (Hm = Im.get(dm)) && void 0 !== Hm ? Hm : new Map,
        Lm = function() {
          const {
            left: mm,
            right: Hm
          } = xm.d.get("notchSize"), {
            style: Um,
            classList: dm
          } = document.documentElement;
          return [...(0, Dm.f)(((mm, Hm) => [mm, (0, Bm.i)(mm, Hm), (0, Bm.p)(mm, Hm)])), xm.d.get("isTouchScreen"), Math.min(mm, Hm), Math.max(mm, Hm), Um.getPropertyValue("--ui-size"), Um.getPropertyValue(lm), Um.getPropertyValue(Rm), dm.contains(hm.l)].join("|")
        }(),
        Nm = Pm.get(Lm);
      if (void 0 !== Nm && ("ends" !== Nm.place || Nm.join === mm)) return Nm.place;
      const sm = km(document);
      return void 0 !== Nm ? (Nm.join = mm, Um || "bagOnly" !== sm || (Nm.place = sm), Nm.place) : (Um || Number.isNaN(am(document, bm)) || Im.set(dm, Pm.set(Lm, {
        place: sm,
        join: mm
      })), sm)
    }

    function sm() {
      const mm = (0, Dm.l)(((mm, Hm) => `${mm}:${(0,Bm.i)(mm,Hm)?"portrait":"landscape"}`)),
        {
          left: Hm,
          right: Um
        } = (0, xm.l)(["notchSize"]).notchSize,
        Fm = (0, Lm.j)(),
        [bm, am] = (0, dm.useState)((() => Nm(Fm))),
        km = (0, dm.useCallback)((() => {
          Am.c.heldHudSize() || am(Nm(Fm))
        }), [Fm]);
      return (0, dm.useLayoutEffect)(km, [km, mm, Hm, Um]), (0, Pm.e)(hm.f, km), (0, dm.useEffect)((() => Am.c.onRelease(km)), [km]), bm
    }
  },
  8368: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm,
      d: () => hm,
      f: () => Rm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(8360),
      Dm = Um(5096),
      Bm = Um(8377),
      Pm = Um(8383),
      Lm = Um(7033);

    function Fm(mm) {
      const Hm = mm.getBoundingClientRect();
      return Hm.width > 0 && Hm.height > 0 ? (0, Am.i)(Hm) : null
    }

    function hm(mm) {
      if (mm.classList.contains("TouchInventoryKey") && mm.classList.contains("Hidden")) return null;
      const Hm = mm.ownerDocument.documentElement.classList,
        Um = mm.classList.contains("ShopKey") ? "HudHide-shop" : mm.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Um && (Hm.contains(Um) || Hm.contains("HudHide-inventory")) ? null : Fm(mm)
    }

    function bm(mm) {
      const Hm = Fm(mm),
        Um = mm.firstElementChild;
      if (null === Hm) return null;
      const {
        x: dm,
        y: xm
      } = (0, Am.d)(Hm), Dm = Um.offsetWidth / 2, Bm = Um.offsetHeight / 2;
      return {
        left: dm - Dm,
        top: xm - Bm,
        right: dm + Dm,
        bottom: xm + Bm
      }
    }
    const am = `.TouchInventoryKey, .TouchSprintKey, ${Dm.d}`;

    function km(mm, Hm) {
      const Um = Hm.map((Hm => {
        const Um = mm.ownerDocument.createElement("div");
        return Um.className = `TouchSlotProbe TouchSlot${Hm}`, {
          slot: Hm,
          probe: Um
        }
      }));
      mm.append(...Um.map((mm => {
        let {
          probe: Hm
        } = mm;
        return Hm
      })));
      try {
        const dm = Um.map((mm => {
          let {
            slot: Hm,
            probe: Um
          } = mm;
          return {
            slot: Hm,
            face: Fm(Um)
          }
        }));
        if (dm.every((mm => {
            let {
              face: Hm
            } = mm;
            return null === Hm
          }))) return null;
        const xm = [...mm.querySelectorAll(":scope > .TouchKeyHit")].filter((mm => mm.classList.contains("BoostKey") || !Hm.some((Hm => mm.classList.contains(`TouchSlot${Hm}`))))).map(bm),
          Dm = [...mm.ownerDocument.querySelectorAll(am)].map(hm);
        return function(mm, Hm) {
          const Um = [...Hm],
            dm = [],
            xm = [];
          for (const {
              face: Bm,
              slot: Lm
            }
            of mm) null !== Bm && (Um.some((mm => (0, Am.n)(Bm, mm, Pm.d))) ? xm.push(Lm) : (dm.push(Lm), Um.push(Bm)));
          const Dm = [...dm, ...xm];
          return mm.map((mm => {
            let {
              slot: Hm,
              face: Um
            } = mm;
            return null === Um ? Hm : Dm.shift()
          }))
        }(dm, [...xm, ...Dm].filter((mm => null !== mm)))
      } finally {
        for (const {
            probe: mm
          }
          of Um) mm.remove()
      }
    }

    function Rm(mm, Hm) {
      const [Um, Am] = (0, dm.useState)((() => (0, Bm.i)(mm)));
      return (0, dm.useLayoutEffect)((() => {
        var Um;
        const dm = Hm.current;
        if (!dm) return;
        const Pm = (0, Bm.i)(mm),
          Fm = () => {
            const mm = km(dm, Pm);
            Am((Hm => {
              const Um = null !== mm && void 0 !== mm ? mm : Hm.length === Pm.length ? Hm : Pm;
              return Um.join() === Hm.join() ? Hm : Um
            }))
          };
        Fm(), window.addEventListener("resize", Fm);
        const hm = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Fm);
        null === hm || void 0 === hm || hm.observe(null !== (Um = dm.closest(".BottomRightElements")) && void 0 !== Um ? Um : dm);
        const bm = [(0, xm.p)(Dm.f, Fm), (0, xm.p)(Lm.e, Fm), (0, xm.p)(Dm.v, Fm)];
        return () => {
          window.removeEventListener("resize", Fm), null === hm || void 0 === hm || hm.disconnect();
          for (const mm of bm) mm()
        }
      }), [mm, Hm]), Um.length === (0, Bm.i)(mm).length ? Um : (0, Bm.i)(mm)
    }
  },
  8360: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Fm,
      F: () => km,
      J: () => hm,
      K: () => lm,
      M: () => Am,
      d: () => xm,
      e: () => Lm,
      i: () => dm,
      l: () => Im,
      n: () => Rm,
      q: () => bm,
      s: () => Dm,
      t: () => Pm,
      v: () => am,
      x: () => Bm
    });
    const dm = mm => ({
      left: mm.left,
      top: mm.top,
      right: mm.right,
      bottom: mm.bottom
    });

    function xm(mm) {
      return {
        x: (mm.left + mm.right) / 2,
        y: (mm.top + mm.bottom) / 2
      }
    }

    function Am(mm) {
      return 0 === mm.length ? null : mm.reduce(((mm, Hm) => ({
        left: Math.min(mm.left, Hm.left),
        top: Math.min(mm.top, Hm.top),
        right: Math.max(mm.right, Hm.right),
        bottom: Math.max(mm.bottom, Hm.bottom)
      })))
    }

    function Dm(mm, Hm) {
      const Um = Math.max(0, (Hm - (mm.right - mm.left)) / 2),
        dm = Math.max(0, (Hm - (mm.bottom - mm.top)) / 2);
      return {
        left: mm.left - Um,
        top: mm.top - dm,
        right: mm.right + Um,
        bottom: mm.bottom + dm
      }
    }

    function Bm(mm, Hm) {
      return {
        left: mm.left - Hm,
        top: mm.top - Hm,
        right: mm.right + Hm,
        bottom: mm.bottom + Hm
      }
    }

    function Pm(mm) {
      return Array.from(mm).flatMap((mm => {
        const Hm = mm.getBoundingClientRect();
        return Hm.width > 0 && Hm.height > 0 ? [dm(Hm)] : []
      }))
    }

    function Lm(mm, Hm) {
      return Hm.x >= mm.left && Hm.x <= mm.right && Hm.y >= mm.top && Hm.y <= mm.bottom
    }

    function Fm(mm, Hm, Um) {
      let dm = null,
        Am = 1 / 0;
      for (const {
          id: xm,
          box: Dm
        }
        of Hm) {
        const Hm = (Dm.right - Dm.left) * (Dm.bottom - Dm.top);
        Lm(Dm, mm) && Hm < Am && (Am = Hm, dm = xm)
      }
      if (null !== dm) return dm;
      let Bm = 1 / 0;
      for (const {
          id: Pm,
          box: Fm
        }
        of Hm) {
        if (!Lm(Dm(Fm, Um), mm)) continue;
        const Hm = xm(Fm),
          Am = Math.hypot(mm.x - Hm.x, mm.y - Hm.y);
        Am < Bm && (Bm = Am, dm = Pm)
      }
      return dm
    }

    function hm(mm, Hm, Um) {
      return {
        left: Um.left,
        top: Um.top,
        right: mm - Um.right,
        bottom: Hm - Um.bottom
      }
    }

    function bm(mm, Hm, Um, dm) {
      const xm = (mm, Hm, Um) => Math.max(Math.min(Hm, 0), Math.min(Math.max(Um, 0), mm));
      return {
        x: xm(Hm, dm.left - mm.left, dm.right - mm.right),
        y: xm(Um, dm.top - mm.top, dm.bottom - mm.bottom)
      }
    }

    function am(mm, Hm, Um, dm, xm) {
      const Am = mm.dx * dm + Hm,
        Dm = mm.dy * xm + Um,
        Bm = mm => Math.max(-1, Math.min(1, mm));
      return {
        dx: Bm(Am / dm),
        dy: Bm(Dm / xm)
      }
    }

    function km(mm, Hm, Um, dm) {
      return Hm <= 0 || Um <= 0 ? 1 : Math.max(.05, Math.min(1, mm / Hm, dm / Um))
    }

    function Rm(mm, Hm, Um) {
      return Math.min(mm.right, Hm.right) - Math.max(mm.left, Hm.left) > Um && Math.min(mm.bottom, Hm.bottom) - Math.max(mm.top, Hm.top) > Um
    }

    function lm(mm, Hm) {
      const Um = (mm, Hm, Um, dm) => Hm - mm > dm - Um ? Um - mm > Hm - dm ? dm - Hm : Um - mm : mm < Um ? Um - mm : Hm > dm ? dm - Hm : 0;
      return {
        x: Um(mm.left, mm.right, Hm.left, Hm.right),
        y: Um(mm.top, mm.bottom, Hm.top, Hm.bottom)
      }
    }

    function Im(mm, Hm, Um) {
      return Rm(mm, {
        left: 0,
        top: 0,
        right: Hm,
        bottom: Um
      }, 0)
    }
  },
  8386: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => lm,
      E: () => Rm,
      b: () => hm,
      d: () => Xm,
      e: () => cm,
      h: () => bm,
      k: () => Nm,
      n: () => km,
      r: () => qm,
      u: () => jm,
      x: () => tm,
      y: () => am,
      z: () => Im
    });
    var dm = Um(8360),
      xm = Um(5024);
    const Am = {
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
        ...Object.fromEntries(xm.M.map((mm => [mm, "menu"])))
      },
      Dm = {
        ...Am,
        ...Object.fromEntries(xm.Z.map((mm => [mm, "menuRow"])))
      },
      Bm = ["menuRow", "menuChat", "social"],
      Pm = xm.A.filter((mm => !Bm.includes(mm))),
      Lm = Pm.filter((mm => !(0, xm.V)(mm, !0) && "chat" !== mm && "quickChat" !== mm)).flatMap((mm => "menu" === mm ? ["menuRow", ...xm.Z] : [mm])),
      Fm = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = Hm ? Dm : Am;
        return (Hm ? Lm : Pm).filter((Hm => Um[Hm] === mm))
      },
      hm = new Set(Fm("cluster")),
      bm = new Set(Fm("inventory")),
      am = mm => "inventory" === mm || bm.has(mm),
      km = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = (Hm ? Dm : Am)[mm];
        return void 0 === Um ? [] : [Um, ...km(Um, Hm)]
      },
      Rm = function(mm) {
        return [mm, ...km(mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      lm = (mm, Hm, Um) => "bag" === mm && Hm ? Um("inventory") ? ["inventory"] : Um("shop") ? [mm, "shop"] : [mm] : [mm],
      Im = (mm, Hm, Um, xm) => {
        const Am = mm => {
          const Am = Hm[mm],
            {
              x: Dm,
              y: Bm
            } = Am && xm(mm) ? (0, dm.K)(Am, Um) : {
              x: 0,
              y: 0
            };
          return Am && {
            left: Am.left + Dm,
            top: Am.top + Bm,
            right: Am.right + Dm,
            bottom: Am.bottom + Bm
          }
        };
        return mm.flatMap((mm => {
          const Dm = Hm[mm];
          if ("inventory" !== mm || !Dm || Dm.right - Dm.left <= Um.right - Um.left && Dm.bottom - Dm.top <= Um.bottom - Um.top) return [mm];
          const [Bm, Pm] = [Am("shop"), Am("bag")];
          return Bm && Pm && !(0, dm.n)(Bm, Pm, 0) ? ["shop", "bag"].filter(xm) : [mm]
        }))
      },
      Nm = new Map([
        ["cluster", hm],
        ["inventory", bm]
      ]),
      sm = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: mm,
          label: `hudLayout:${mm}`,
          ...xm.x[mm],
          parent: (Hm ? Dm : Am)[mm]
        }
      },
      pm = ["cluster"],
      Mm = mm => {
        const Hm = mm ? Dm : Am,
          Um = Hm => [Hm, ...Fm(Hm, mm).flatMap(Um)],
          dm = [...pm, ...(mm ? Lm : Pm).filter((mm => !pm.includes(mm) && !Hm[mm]))];
        return dm.flatMap(Um).map((Hm => sm(Hm, mm)))
      },
      Km = Mm(!1),
      Qm = Mm(!0),
      qm = mm => mm ? Qm : Km,
      cm = Object.fromEntries(xm.A.map((mm => [mm, sm(mm)]))),
      Xm = "data-hud-el";

    function tm(mm, Hm, Um, dm) {
      const xm = Um(function(mm, Hm) {
          return "attack" !== mm || Hm ? cm[mm].label : "hudLayout:attackContext"
        }(mm, Hm)),
        Am = dm[mm];
      return Am ? Um("hudLayout:slotWithKey", {
        slot: xm,
        key: Am
      }) : xm
    }

    function jm(mm, Hm, Um, dm) {
      return mm.map((mm => tm(mm, Hm, Um, dm))).join(", ")
    }
  },
  8377: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      e: () => xm,
      h: () => dm,
      i: () => Am,
      l: () => hm,
      o: () => Pm,
      r: () => Fm,
      u: () => Lm,
      y: () => Bm
    });
    const dm = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      xm = {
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

    function Am(mm) {
      return mm ? ["X"] : ["P", "X"]
    }
    const Dm = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function Bm(mm) {
      const Hm = mm.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Hm) return Dm;
      const Um = {},
        xm = {};
      for (const Dm of dm) {
        const mm = Hm.querySelector(`.TouchSlot${Dm} > .TouchKey`);
        if (mm) {
          var Am, Bm;
          Um[Dm] = mm.cloneNode(!0);
          const Hm = (null !== (Am = null === (Bm = mm.querySelector(".TouchKeyLabel")) || void 0 === Bm ? void 0 : Bm.textContent) && void 0 !== Am ? Am : "").split(/\s+/).filter((mm => !/[\d\xd7]/.test(mm))).join(" ");
          Hm && (xm[Dm] = Hm)
        }
      }
      const Pm = Hm => {
          const Um = mm.querySelector(`.InGameUi ${Hm}`);
          return null !== Um && !Um.classList.contains("Hidden")
        },
        Lm = [...mm.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((mm => mm.cloneNode(!0)));
      return {
        faces: Object.keys(Um).length > 0 ? Um : null,
        names: xm,
        shop: Pm(".TouchInventoryKey.ShopKey"),
        bag: Pm(".TouchInventoryKey.BagKey"),
        sprint: Pm(".TouchSprintHit"),
        items: Lm.length > 0 ? Lm : null
      }
    }

    function Pm(mm, Hm) {
      const {
        faces: Um
      } = mm;
      return null === Um || dm.some((mm => xm[mm] === Hm && void 0 !== Um[mm]))
    }

    function Lm(mm, Hm) {
      const Um = {};
      for (const dm of [...Am(Hm), "G"]) {
        const Hm = mm.names[dm];
        Hm && (Um[xm[dm]] = Hm)
      }
      return Um
    }

    function Fm(mm, Hm) {
      const {
        faces: Um
      } = mm;
      if (null === Um) return [];
      const dm = new Set(Object.keys(Um).map((mm => xm[mm])));
      return Am(Hm).filter((mm => !dm.has(xm[mm])))
    }

    function hm(mm, Hm) {
      mm.replaceChildren(...[...Hm.childNodes].map((mm => mm.cloneNode(!0))))
    }
  },
  8383: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      g: () => Fm
    });
    var dm = Um(8360),
      xm = Um(8386),
      Am = Um(5024),
      Dm = Um(5081);
    const Bm = 2,
      Pm = new Set(["effects"]),
      Lm = (mm, Hm, Um, dm) => {
        const Bm = (0, xm.n)(Hm, dm).includes(mm) ? mm : (0, xm.n)(mm, dm).includes(Hm) ? Hm : null;
        if (null === Bm || "joystick" === Bm || "chat" === Bm) return !1;
        const Pm = Bm === mm ? Hm : mm;
        if ((0, Am.X)(Bm)) return (0, Dm.v)(Pm, Um.hudElements[Pm], dm);
        if ("hotbar" !== Bm || !(0, xm.y)(Pm)) return !0;
        if ((0, Am.S)(Um.hudElements[Pm]) || (0, Am.S)(Um.hudElements.inventory)) return !1;
        return !(Um.hudLocked.includes(Pm) || Um.hudLocked.includes("inventory")) || (0, Am.R)(Um.hudElements.hotbar)
      };

    function Fm(mm, Hm, Um) {
      let Dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Fm = mm => (0, xm.E)(mm, Dm).some((mm => (0, Am.t)(Um.hudElements, mm)));
      if (Fm(mm) || Pm.has(mm)) return [];
      const hm = mm => {
          var Hm, dm;
          return "shop" === mm && 1 !== (null !== (Hm = null === (dm = Um.hudElements.bag) || void 0 === dm ? void 0 : dm[2]) && void 0 !== Hm ? Hm : 1) || (0, xm.E)(mm, Dm).some((mm => void 0 !== Um.hudElements[mm]))
        },
        bm = xm.k.get(mm),
        am = Hm.filter((Hm => {
          let {
            id: Um
          } = Hm;
          return bm ? bm.has(Um) && !Fm(Um) : Um === mm
        })),
        km = new Set;
      for (const xm of Hm) xm.id === mm || null !== bm && void 0 !== bm && bm.has(xm.id) || km.has(xm.id) || Fm(xm.id) || Pm.has(xm.id) || am.some((mm => {
        let {
          id: Hm,
          box: Am
        } = mm;
        return !Lm(Hm, xm.id, Um, Dm) && (hm(Hm) || hm(xm.id)) && (0, dm.n)(Am, xm.box, Bm)
      })) && km.add(xm.id);
      return [...km]
    }
  },
  8319: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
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