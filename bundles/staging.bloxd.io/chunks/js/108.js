export const id = 108;
export const ids = [108];
export const modules = {
  7956: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      f: () => Ii,
      g: () => Zi,
      k: () => Si
    });
    var ei = Ui(7214),
      Ri = Ui(7925),
      Wi = Ui(4681);
    const mi = [{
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
      li = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Gi(ii) {
      return mi.find((ui => ii.matches(ui.key)))
    }

    function Ii(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = Gi(ii)) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null
    }

    function vi(ii) {
      const ui = ii.getBoundingClientRect(),
        Ui = function(ii) {
          var ui;
          const Ui = Gi(ii),
            ei = null === (ui = ii.parentElement) || void 0 === ui ? void 0 : ui.style;
          return Ui && ei ? {
            x: parseFloat(ei.getPropertyValue(Ui.x)) || 0,
            y: parseFloat(ei.getPropertyValue(Ui.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(ii);
      return {
        left: ui.left - Ui.x,
        top: ui.top - Ui.y,
        right: ui.right - Ui.x,
        bottom: ui.bottom - Ui.y,
        width: ui.width,
        height: ui.height,
        move: Ui
      }
    }

    function Si(ii, ui) {
      return ii.classList.contains((0, Wi.F)(ui))
    }

    function Pi(ii, ui) {
      return ["hotbar", "inventory", ui].some((ui => ii.classList.contains((0, Wi.F)(ui)) || "" !== ii.style.getPropertyValue((0, Wi.M)(ui))))
    }

    function Di(ii) {
      return Math.abs(ii) < 1 ? 0 : Math.round(ii)
    }

    function Zi(ii) {
      var ui, Ui;
      let Wi = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ii) {
        var ui;
        const Ui = ii.defaultView;
        if (!Ui || !ii.body) return null;
        let ei = Xi.get(ii);
        null !== (ui = ei) && void 0 !== ui && ui.isConnected || (ei = ii.createElement("div"), ei.setAttribute("aria-hidden", "true"), ei.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", ii.body.appendChild(ei), Xi.set(ii, ei));
        const Ri = ei.getBoundingClientRect();
        if (Ri.width <= 0 || Ri.height <= 0) return null;
        return {
          top: Ri.top,
          right: Ui.innerWidth - Ri.right,
          bottom: Ui.innerHeight - Ri.bottom,
          left: Ri.left
        }
      }(ii);
      const Gi = ii.querySelector(li),
        Ii = ii.defaultView;
      if (!Gi || !Ii || null === Wi || Gi.classList.contains("InventoryOpen") || Gi.closest(".TouchInventoryOpen") || Gi.querySelector("[data-pressing]")) return;
      const Zi = ei.d.heldHudSize(),
        Qi = (0, Ri.I)(null !== (ui = null === Zi || void 0 === Zi ? void 0 : Zi.width) && void 0 !== ui ? ui : Ii.innerWidth, null !== (Ui = null === Zi || void 0 === Zi ? void 0 : Zi.height) && void 0 !== Ui ? Ui : Ii.innerHeight, Wi),
        zi = mi.map((ui => {
          var Ui;
          const ei = Gi.querySelector(ui.key),
            Ri = ei ? vi(ei) : null;
          return {
            vars: ui,
            was: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.move) && void 0 !== Ui ? Ui : {
              x: 0,
              y: 0
            },
            box: Ri && Ri.width > 0 && Ri.height > 0 ? Ri : null,
            placed: Pi(ii.documentElement, ui.id),
            ownMove: Si(ii.documentElement, ui.id)
          }
        })),
        [Yi, di] = zi,
        si = Yi.box && di.box && !Yi.ownMove && !di.ownMove && (Yi.placed || di.placed) && Yi.box.left < di.box.right && di.box.left < Yi.box.right ? (0, Ri.O)([Yi.box, di.box]) : null;
      for (const {
          vars: ei,
          was: mi,
          box: li,
          placed: vi
        }
        of zi) {
        let ii = {
          x: 0,
          y: 0
        };
        if (vi && !li) continue;
        const ui = null !== si && void 0 !== si ? si : vi ? li : null;
        if (ui) {
          const Ui = (0, Ri.K)(ui, Qi);
          ii = {
            x: Di(Ui.x),
            y: Di(Ui.y)
          }
        }
        ii.x === mi.x && ii.y === mi.y || (0 === ii.x && 0 === ii.y ? (Gi.style.removeProperty(ei.x), Gi.style.removeProperty(ei.y), ei.on && Gi.style.removeProperty(ei.on)) : (Gi.style.setProperty(ei.x, `${ii.x}px`), Gi.style.setProperty(ei.y, `${ii.y}px`), ei.on && Gi.style.setProperty(ei.on, "1")))
      }
    }
    const Xi = new WeakMap
  },
  7950: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Di,
      D: () => Ii,
      G: () => Zi,
      I: () => Ti,
      J: () => qi,
      K: () => vi,
      c: () => Ri,
      e: () => Wi,
      g: () => Qi,
      j: () => li,
      k: () => mi,
      l: () => si,
      m: () => Si,
      q: () => ti,
      u: () => Gi,
      v: () => di,
      x: () => Xi
    });
    var ei = Ui(7932);
    const Ri = 6,
      Wi = 4,
      mi = ["HudMove-inventory", "HudLocked-inventory"],
      li = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Gi(ii) {
      return ii.contains("TouchHotbar") && !ii.contains("TouchHotbarKeysAbove") && !mi.some((ui => ii.contains(ui)))
    }

    function Ii(ii) {
      let {
        left: ui,
        right: Ui,
        height: ei,
        rowTop: mi,
        besideBottom: li,
        obstacles: Gi
      } = ii;
      const Ii = Gi.filter((ii => ii.left < Ui + Ri && ii.right > ui - Ri));
      let vi = li;
      for (let Ri = 0; Ri <= Ii.length; Ri++) {
        const ii = Ii.filter((ii => ii.top < vi + Wi && ii.bottom > vi - ei - Wi));
        if (0 === ii.length) break;
        vi = Math.min(...ii.map((ii => ii.top))) - Wi
      }
      return vi === li ? null : Math.ceil(mi - vi)
    }

    function vi(ii) {
      let {
        start: ui,
        end: Ui,
        width: ei,
        zoneRight: Wi
      } = ii;
      const mi = Math.max(0, Math.floor(Ui - ui - ei));
      return null === Wi ? 0 : Math.min(mi, Math.max(0, Math.ceil(Wi + Ri - ui)))
    }

    function Si(ii) {
      var ui;
      const Ui = ii.querySelector(".JoystickZone"),
        ei = null === Ui || void 0 === Ui ? void 0 : Ui.getBoundingClientRect();
      if (!Ui || !ei || 0 === ei.width) return null;
      const Ri = null === (ui = Ui.parentElement) || void 0 === ui ? void 0 : ui.getBoundingClientRect();
      return Ri && Ri.width > 0 ? Math.min(ei.right, Ri.left + Ri.width * Pi) : ei.right
    }
    const Pi = .35;

    function Di(ii) {
      return Array.from(ii.children).filter((ii => !ii.classList.contains("HotBarRow")))
    }

    function Zi(ii, ui, Ui, ei) {
      let Ri = ii;
      for (let Wi = 0; Wi < ui.length; Wi++) {
        const ii = Ui(Ri),
          Wi = ui.filter((ui => ui.left < ii.right && ui.right > ii.left && ui.top < ii.bottom && ui.bottom > ii.top));
        if (0 === Wi.length) break;
        Ri = ei(Math.min(...Wi.map((ii => ii.top))))
      }
      return Ri
    }

    function Xi(ii) {
      return function(ii) {
        const ui = [],
          Ui = (ii, ei) => {
            const Ri = ii.getBoundingClientRect();
            if (Ri.width > 0 && Ri.height > 0) ui.push(ii);
            else if (ei < 2)
              for (const ui of Array.from(ii.children)) Ui(ui, ei + 1)
          };
        for (const ei of ii) Ui(ei, 0);
        return ui
      }(Di(ii).flatMap((ii => ii.classList.contains("AuraBarWrapper") ? [] : ii.classList.contains("BottomScreenStatBarList") ? Array.from(ii.children) : [ii]))).filter((ii => !ii.matches(Qi)))
    }
    const Qi = "[data-over-keys]",
      zi = 8;

    function Yi(ii, ui, Ui) {
      const ei = (ii.top + ii.bottom) / 2;
      let Ri = ii.bottom;
      for (let mi = 0; mi <= ui.length; mi++) {
        const Ui = Ri - (ii.bottom - ii.top),
          Wi = ui.filter((ui => ui.left < ii.right && ui.right > ii.left && ui.top < Ri + zi && ui.bottom > Ui));
        if (0 === Wi.length) break;
        const mi = Wi.reduce(((ii, ui) => ui.top < ii.top ? ui : ii));
        if (mi.top < ei && mi.bottom < ii.bottom) return 0;
        Ri = mi.top - zi
      }
      const Wi = Math.ceil(ii.bottom - Ri);
      return ii.top - Wi < Ui ? 0 : Wi
    }

    function di(ii) {
      const ui = ii.querySelector(".BottomMiddleElements"),
        Ui = ui ? Array.from(ui.querySelectorAll(Qi)) : [];
      if (0 === Ui.length || ii.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Ri = Array.from(ii.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(ei.g).filter((ii => null !== ii));
      for (const ei of Ui) {
        const ii = ei.getBoundingClientRect(),
          ui = parseFloat(ei.style.getPropertyValue("--over-keys-lift")) || 0,
          Ui = ii.width > 0 ? Yi({
            left: ii.left,
            top: ii.top + ui,
            right: ii.right,
            bottom: ii.bottom + ui
          }, Ri, 0) : 0;
        Ui !== ui && (0 === Ui ? ei.style.removeProperty("--over-keys-lift") : ei.style.setProperty("--over-keys-lift", `${Ui}px`))
      }
    }

    function si(ii, ui) {
      var Ui;
      const ei = null === (Ui = ii.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect();
      return (ei && ei.height > 0 ? ei.top : ui) - Wi
    }
    const Oi = ".BottomScreenMessage, [data-passing-over-row]";

    function ti(ii, ui, Ui, ei, Ri) {
      const Wi = ii => ii.map((ii => ii.getBoundingClientRect())),
        mi = Ii({
          ...Ui,
          obstacles: Wi(Ui.obstacles.filter((ii => !ii.matches(Oi))))
        }),
        li = ui.ownerDocument.defaultView,
        Gi = `${null===li||void 0===li?void 0:li.innerWidth}x${null===li||void 0===li?void 0:li.innerHeight}:${ei}:${Math.round(Ui.rowTop)}`,
        vi = ii.get(ui),
        Si = (null === vi || void 0 === vi ? void 0 : vi.at) === Gi ? (Pi = vi.rise, Di = mi, null === Pi ? Di : null === Di ? Pi : Math.max(Pi, Di)) : mi;
      var Pi, Di;
      const Zi = Ii({
        ...Ui,
        besideBottom: null === Si ? Ui.besideBottom : Ui.rowTop - Si,
        obstacles: Wi(Ui.obstacles)
      });
      return Ri && ii.set(ui, {
        at: Gi,
        rise: Si
      }), null !== Zi && void 0 !== Zi ? Zi : Si
    }

    function Ti(ii, ui, Ui, ei) {
      var Ri;
      return (null === ui || void 0 === ui ? void 0 : ui.shift) !== Ui.shift && ii.style.setProperty(ei.shift, `${Ui.shift}px`), (null === ui || void 0 === ui ? void 0 : ui.rise) !== Ui.rise && qi(ii, ei.riseClass, ei.rise, Ui.rise), (null !== (Ri = null === ui || void 0 === ui ? void 0 : ui.shift) && void 0 !== Ri ? Ri : 0) !== Ui.shift
    }

    function qi(ii, ui, Ui, ei) {
      ii.classList.toggle(ui, null !== ei), null === ei ? ii.style.removeProperty(Ui) : ii.style.setProperty(Ui, `${ei}px`)
    }
  },
  7963: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si
    });
    var ei = Ui(7950),
      Ri = Ui(4681),
      Wi = Ui(1390),
      mi = Ui(7956);
    const li = new WeakMap,
      Gi = new WeakMap,
      Ii = new WeakMap,
      vi = 1.9;

    function Si(ii) {
      Pi(ii) && Pi(ii)
    }

    function Pi(ii) {
      var ui, Ui, Si;
      const Pi = ii.documentElement,
        Di = Pi.classList;
      if (!Di.contains("TouchHotbar") || !Di.contains("TouchHotbarKeysAbove") || ei.k.some((ii => Di.contains(ii))) || !1 !== (null === (ui = ii.defaultView) || void 0 === ui || null === (Ui = ui.matchMedia) || void 0 === Ui ? void 0 : Ui.call(ui, Wi.g).matches)) return !1;
      const Zi = ii.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Xi = null === Zi || void 0 === Zi ? void 0 : Zi.closest(".BottomMiddleElements"),
        Qi = null === Zi || void 0 === Zi ? void 0 : Zi.parentElement,
        zi = null === Qi || void 0 === Qi ? void 0 : Qi.querySelector(".HotBarGameItemsContainer");
      if (!Zi || !Xi || !Qi || !zi || Xi.classList.contains("TouchInventoryOpen") || Zi.querySelector("[data-pressing]")) return !1;
      const Yi = function(ii, ui) {
          const Ui = ii.getBoundingClientRect();
          if (0 === Ui.width) return null;
          const ei = [Ui, ...Array.from(ii.children).filter((ii => {
            const Ui = (0, mi.f)(ii);
            return null !== Ui && !(0, mi.k)(ui, Ui)
          })).map((ii => (0, mi.b)(ii))).filter((ii => ii.width > 0))];
          return {
            left: Math.min(...ei.map((ii => ii.left))),
            top: Math.min(...ei.map((ii => ii.top))),
            right: Math.max(...ei.map((ii => ii.right))),
            bottom: Math.max(...ei.map((ii => ii.bottom)))
          }
        }(Zi, Pi),
        di = Gi.get(Xi),
        si = {
          shift: 0,
          rise: null
        };
      let Oi = 0;
      if (Yi) {
        var ti;
        const ui = zi.getBoundingClientRect(),
          Ui = Yi.right - Yi.left,
          Wi = Yi.bottom - Yi.top;
        si.shift = (0, ei.K)({
          start: ui.left,
          end: ui.right,
          width: Ui,
          zoneRight: (0, ei.m)(ii)
        });
        const Gi = Qi.getBoundingClientRect().top,
          Ii = (0, ei.l)(Xi, Gi),
          Si = (0, ei.x)(Xi).filter((ii => !ii.classList.contains("BottomScreenMessage"))),
          Di = ui.left + si.shift;
        if (si.rise = (0, ei.q)(li, Xi, {
            left: Di,
            right: Di + Ui,
            height: Wi,
            rowTop: Gi,
            besideBottom: Ii,
            obstacles: Si
          }, `${Math.round(ui.left)}+${si.shift}:${Math.round(Ui)}x${Math.round(Wi)}`, (null !== (ti = null === di || void 0 === di ? void 0 : di.shift) && void 0 !== ti ? ti : 0) === si.shift), (0, mi.k)(Pi, "shop") || (0, mi.k)(Pi, "bag")) {
          const ui = vi * (0, Ri.U)(ii),
            Ui = null !== si.rise ? Gi - si.rise : Gi - ei.e - (Zi.classList.contains("NoAuraBar") ? 0 : ui);
          Oi = Math.round(Gi - ei.e - ui - Ui)
        }
      }
      return Gi.set(Xi, si), (null !== (Si = Ii.get(Xi)) && void 0 !== Si ? Si : 0) !== Oi && (0 === Oi ? Xi.style.removeProperty("--touch-keys-above-moved-drop") : Xi.style.setProperty("--touch-keys-above-moved-drop", `${Oi}px`), Ii.set(Xi, Oi)), (0, ei.I)(Xi, di, si, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  7922: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ri,
      g: () => ti
    });
    var ei = Ui(7925),
      Ri = Ui(7932),
      Wi = Ui(1390),
      mi = Ui(7950),
      li = Ui(7956);
    const Gi = 6;
    var Ii = Ui(7963);
    const vi = 8,
      Si = 10,
      Pi = 6.5;

    function Di(ii) {
      var ui, Ui, ei, Wi;
      const li = ii.querySelector(".BottomMiddleElements"),
        Gi = null === li || void 0 === li || null === (ui = li.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === ui ? void 0 : ui.getBoundingClientRect();
      if (!li || !Gi || 0 === Gi.width || li.classList.contains("TouchInventoryOpen")) return;
      const Ii = null === (Ui = li.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect(),
        Di = parseFloat(null !== (ei = null === (Wi = ii.defaultView) || void 0 === Wi ? void 0 : Wi.getComputedStyle(ii.documentElement).fontSize) && void 0 !== ei ? ei : "") || 16,
        Zi = [...(0, mi.x)(li), ...Array.from(li.querySelectorAll(mi.g)), ...Array.from(li.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ii => ii.classList.contains("TouchInventoryKey") ? (0, Ri.g)(ii) : ii.getBoundingClientRect())).filter((ii => null !== ii && ii.right > ii.left && ii.bottom > ii.top)),
        Xi = Ii && Ii.height > 0 ? null : function(ii) {
          let {
            slotsLeft: ui,
            slotsRight: Ui,
            slotsTop: ei,
            reach: Ri,
            minRoom: Wi,
            boxes: mi
          } = ii, li = Ui + vi;
          for (const Ii of mi) Ii.left < Ui && Ii.right > ui && Ii.top < ei && Ii.bottom > ei - Ri && (li = Math.min(li, Ii.left));
          const Gi = Math.floor(li - vi - ui);
          return Gi >= Wi ? Gi : null
        }({
          slotsLeft: Gi.left,
          slotsRight: Gi.right,
          slotsTop: Gi.top,
          reach: Pi * Di,
          minRoom: Si * Di,
          boxes: Zi
        }),
        Qi = null === Xi ? "" : `${Xi}px`;
      li.style.getPropertyValue("--selected-name-room") !== Qi && (0, mi.J)(li, "NameOverSlots", "--selected-name-room", Xi)
    }
    var Zi = Ui(7967);

    function Xi(ii) {
      var ui, Ui, ei, Ri;
      let Wi = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ui => (0, mi.D)({
        ...ii,
        ...ui
      });
      if (ii.shopMoved) return {
        overSlots: !0,
        shift: (0, mi.K)({
          start: ii.slotsLeft,
          end: ii.slotsRight,
          width: ii.width,
          zoneRight: ii.zoneRight
        }),
        rise: null
      };
      const li = null !== (ui = ii.endLift) && void 0 !== ui ? ui : 0,
        Gi = Math.min(null !== (Ui = ii.roomWidth) && void 0 !== Ui ? Ui : ii.width, ii.width),
        Ii = Math.min(null !== (ei = ii.roomHeight) && void 0 !== ei ? ei : ii.height, ii.height),
        vi = li > 0 || Gi !== ii.width || Ii !== ii.height,
        Si = {
          left: ii.endRight - Gi,
          right: ii.endRight,
          height: Ii,
          besideBottom: ii.endBottom,
          judge: vi
        },
        Pi = function(ii, ui, Ui, ei) {
          const Ri = mi.c;
          return Yi(ii, ui, Ui, ei, ii.touchKeys, Ri, (ii => ({
            left: ui.left - Ri,
            top: ii - ui.height - Ri,
            right: ui.right + Ri,
            bottom: ii + Ri
          })))
        }(ii, Si, Wi(Si), Wi);
      if (!vi) return {
        overSlots: !1,
        shift: 0,
        rise: Qi(ii, zi(ii, Si, Pi, Wi))
      };
      const Di = ii.endBottom - li,
        Zi = null === Pi ? Di : Math.min(Di, ii.rowTop - Pi),
        Xi = {
          left: ii.endRight - ii.width,
          right: ii.endRight,
          height: ii.height,
          besideBottom: Zi
        },
        di = Zi === Di ? Wi(Xi) : null !== (Ri = Wi(Xi)) && void 0 !== Ri ? Ri : Math.ceil(ii.rowTop - Zi);
      return {
        overSlots: !1,
        shift: 0,
        rise: Qi(ii, zi(ii, Xi, di, Wi))
      }
    }

    function Qi(ii, ui) {
      return null === ui ? null : Math.min(ui, Math.max(0, Math.floor(ii.rowTop - ii.height)))
    }

    function zi(ii, ui, Ui, ei) {
      var Ri;
      const Wi = ui.right - Math.max(ii.width, di);
      return Yi(ii, ui, Ui, ei, null !== (Ri = ii.keyFaces) && void 0 !== Ri ? Ri : [], mi.e, (Ui => ({
        left: Wi,
        top: Ui - Math.max(ii.height, di),
        right: ui.right,
        bottom: Ui
      })))
    }

    function Yi(ii, ui, Ui, ei, Ri, Wi, li) {
      return (0, mi.G)(Ui, Ri, (Ui => li(null === Ui ? ui.besideBottom : ii.rowTop - Ui)), (Ui => {
        var Ri;
        const mi = Ui - Wi;
        return null !== (Ri = ei({
          ...ui,
          besideBottom: mi,
          judge: !0
        })) && void 0 !== Ri ? Ri : Math.ceil(ii.rowTop - mi)
      }))
    }
    const di = 36,
      si = new WeakMap,
      Oi = new WeakMap;

    function ti(ii) {
      let {
        inGame: ui = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ti(ii) && Ti(ii), (0, Ii.e)(ii), (0, Zi.l)(ii), ui && (0, li.g)(ii), (0, mi.v)(ii), Di(ii)
    }

    function Ti(ii) {
      var ui, Ui;
      const Ri = ii.documentElement.classList,
        Ii = (0, li.k)(ii.documentElement, "shop"),
        vi = ii.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Si = null === vi || void 0 === vi ? void 0 : vi.parentElement,
        Pi = null === vi || void 0 === vi ? void 0 : vi.closest(".BottomMiddleElements"),
        Di = null === Pi || void 0 === Pi ? void 0 : Pi.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!vi || !Si || !Pi || !Di || Pi.classList.contains("TouchInventoryOpen")) return !1;
      const Zi = si.get(Pi);
      if (function(ii, ui) {
          var Ui;
          return !(!ii.contains("TouchHotbar") || !ii.contains("TouchHotbarBagOnly")) && (mi.k.some((ui => ii.contains(ui))) || ii.contains("HudMove-shop") && !0 === (null === ui || void 0 === ui || null === (Ui = ui.matchMedia) || void 0 === Ui ? void 0 : Ui.call(ui, Wi.g).matches))
        }(Ri, ii.defaultView)) return qi(Pi, Zi, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, mi.u)(Ri) || Ii && (null === (ui = ii.defaultView) || void 0 === ui || null === (Ui = ui.matchMedia) || void 0 === Ui || !Ui.call(ui, Wi.e).matches)) return !1;
      const Qi = vi.getBoundingClientRect(),
        zi = function(ii) {
          const ui = ii.querySelector(".BagKey"),
            Ui = ui.offsetHeight;
          if (0 === Ui) return null;
          const ei = ii.getBoundingClientRect(),
            Ri = Math.max(0, ui.getBoundingClientRect().height - Ui);
          return {
            right: ei.right,
            bottom: ei.bottom - Ui - Gi,
            lift: Ri
          }
        }(Si);
      if (0 === Qi.width || null === zi) return !1;
      const Yi = Di.getBoundingClientRect(),
        di = Si.getBoundingClientRect().top,
        ti = (0, mi.x)(Pi),
        Ti = Xi({
          slotsLeft: Yi.left,
          slotsRight: Yi.right,
          width: Qi.width,
          height: Qi.height,
          roomWidth: vi.offsetWidth || Qi.width,
          roomHeight: vi.offsetHeight || Qi.height,
          zoneRight: (0, mi.m)(ii),
          rowTop: di,
          obstacles: [],
          endRight: zi.right,
          endBottom: zi.bottom,
          endLift: zi.lift,
          touchKeys: (0, ei.v)(ii.querySelectorAll(ri)),
          keyFaces: gi(ii),
          shopMoved: Ii
        }, (ii => {
          var ui, Ui;
          return (0, mi.q)(Oi, Pi, {
            ...ii,
            rowTop: di,
            obstacles: ti
          }, `end ${Math.round(zi.bottom-ii.besideBottom)}:${Math.round(ii.right-ii.left)}x${Math.round(ii.height)}`, !(null !== (ui = ii.judge) && void 0 !== ui && ui) && !(null !== (Ui = null === Zi || void 0 === Zi ? void 0 : Zi.overSlots) && void 0 !== Ui && Ui))
        }));
      return qi(Pi, Zi, Ti)
    }

    function qi(ii, ui, Ui) {
      var ei;
      si.set(ii, Ui), (null === ui || void 0 === ui ? void 0 : ui.overSlots) !== Ui.overSlots && ii.classList.toggle("ShopOverSlots", Ui.overSlots);
      return (0, mi.I)(ii, ui, Ui, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (ei = null === ui || void 0 === ui ? void 0 : ui.overSlots) && void 0 !== ei && ei) !== Ui.overSlots
    }

    function gi(ii) {
      return Array.from(ii.querySelectorAll(ri)).flatMap((ii => {
        const ui = ii.firstElementChild ? (0, Ri.e)(ii) : null;
        return ui && ui.right > ui.left && ui.bottom > ui.top ? [ui] : []
      }))
    }
    const ri = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  7967: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Yi,
      f: () => di,
      i: () => Xi,
      j: () => Qi,
      l: () => Oi,
      n: () => si
    });
    var ei = Ui(7925),
      Ri = Ui(7950),
      Wi = Ui(7956),
      mi = Ui(1390),
      li = Ui(7187),
      Gi = Ui(7894);
    const Ii = 36;

    function vi(ii) {
      return {
        box: ii,
        gap: Gi.b.minGap
      }
    }
    const Si = new WeakMap,
      Pi = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Di(ii, ui) {
      var Ui;
      const ei = `${ui.x},${ui.y}`;
      if ((null !== (Ui = Si.get(ii)) && void 0 !== Ui ? Ui : "0,0") !== ei) {
        Si.set(ii, ei);
        for (const [Ui, Ri] of [
            [Pi[0], 0 === ui.x ? "" : `${ui.x}px`],
            [Pi[1], 0 === ui.y ? "" : `${ui.y}px`],
            [Pi[2], "0,0" === ei ? "" : "1"]
          ]) "" === Ri ? ii.style.removeProperty(Ui) : ii.style.setProperty(Ui, Ri)
      }
    }
    const Zi = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Xi = ".LeftCentre",
      Qi = `${Xi} .CustomIcon`,
      zi = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Yi = ".InGameHeaderAndChat",
      di = `${Yi} > .Chat`;

    function si(ii) {
      const {
        classList: ui,
        style: Ui
      } = ii, ei = ui.contains("Resting") || ui.contains("AutorunHome");
      return [ui.contains("Resting"), ei, Ui.display, Ui.width, ei ? Ui.transform : "" !== Ui.transform].join("|")
    }

    function Oi(ii) {
      var ui;
      const Ui = ii.documentElement.classList,
        Gi = ii.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Si = null === Gi || void 0 === Gi ? void 0 : Gi.closest(".BottomMiddleElements"),
        Pi = null !== Si && void 0 !== Si ? Si : ii.querySelector(".BottomMiddleElements"),
        Xi = ii.defaultView,
        Yi = (0, Wi.k)(ii.documentElement, "shop"),
        di = (0, Ri.u)(Ui) && !Yi;
      if (!Gi || !Si || !Xi || !Ui.contains("TouchHotbar") || Yi || !di && (!Ui.contains("TouchHotbarKeysAbove") || !0 !== (null === (ui = Xi.matchMedia) || void 0 === ui ? void 0 : ui.call(Xi, mi.g).matches)) || "hidden" === getComputedStyle(Gi).visibility) return void(Pi && Di(Pi, {
        x: 0,
        y: 0
      }));
      if (Gi.closest(".InventoryOpen") || ii.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const si = function(ii, ui) {
        const Ui = ii.querySelector(".JoystickZone .Joystick"),
          Ri = null === Ui || void 0 === Ui ? void 0 : Ui.closest(".JoystickZone");
        if (!Ui || !Ri) return null;
        const Wi = Ui.classList.contains("Resting"),
          mi = Wi && ii.documentElement.classList.contains(li.b),
          Gi = function(ii) {
            let {
              resting: ui,
              shown: Ui,
              placed: ei
            } = ii;
            return ui ? Ui ? "drawn" : "none" : Ui ? ei ? "hold" : "drawn" : "placeholder"
          }({
            resting: Wi || Ui.classList.contains("AutorunHome"),
            shown: !mi && "none" !== ui.getComputedStyle(Ui).display,
            placed: "" !== Ui.style.transform
          });
        if ("hold" === Gi || "none" === Gi) return "hold" === Gi ? "hold" : null;
        const Ii = Ri.getBoundingClientRect();
        if (0 === Ii.width || 0 === Ii.height) return null;
        const vi = "drawn" === Gi && (Wi || Ui.classList.contains("AutorunHome")) ? function(ii, ui) {
          const Ui = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ii.style.transform),
            ei = parseFloat(ii.style.width);
          if (!Ui || !(ei > 0)) return null;
          const Ri = ui.left + Number(Ui[1]),
            Wi = ui.top + Number(Ui[2]);
          return {
            left: Ri,
            top: Wi,
            right: Ri + ei,
            bottom: Wi + ei
          }
        }(Ui, Ii) : null;
        if (vi) return vi;
        if ("drawn" === Gi) {
          var Si;
          const ii = (null !== (Si = Ui.querySelector(".JoystickBase")) && void 0 !== Si ? Si : Ui).getBoundingClientRect();
          return ii.width > 0 ? (0, ei.j)(ii) : null
        }
        const Pi = parseFloat(Ui.style.width);
        if (!(Pi > 0)) return null;
        const Di = Ii.left + .15 * ui.innerWidth,
          Zi = Ii.top + .5 * ui.innerHeight;
        return {
          left: Di,
          top: Zi,
          right: Di + Pi,
          bottom: Zi + Pi
        }
      }(ii, Xi);
      if ("hold" === si) return;
      Di(Si, {
        x: 0,
        y: 0
      });
      const Oi = (0, Wi.b)(Gi);
      if (0 === Oi.width) return;
      const ti = {
          left: Math.min(Oi.left, Oi.right - Ii),
          top: Math.min(Oi.top, Oi.bottom - Ii),
          right: Oi.right,
          bottom: Oi.bottom
        },
        Ti = ii.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        qi = Ti && "hidden" !== getComputedStyle(Ti).visibility ? (0, Wi.b)(Ti) : null,
        gi = qi && qi.width > 0 && qi.height > 0 ? [{
          left: qi.left,
          top: Math.min(qi.top, qi.bottom - Ii),
          right: Math.max(qi.right, qi.left + Ii),
          bottom: qi.bottom
        }] : [],
        ri = di ? (0, Ri.x)(Si) : [],
        ki = (0, ei.v)([...ii.querySelectorAll(Zi), ...ri]),
        ji = {
          left: 0,
          top: 0,
          right: Xi.innerWidth,
          bottom: Xi.innerHeight
        };
      if (di) return void Di(Si, function(ii, ui, Ui, Wi) {
        if (!ui || !(0, ei.o)(ii, (0, ei.A)(ui, Ri.c), 0)) return {
          x: 0,
          y: 0
        };
        const mi = (0, Ri.G)(Math.floor(ui.top - Ri.c - ii.bottom), Wi, (ui => ({
          left: ii.left,
          top: ii.top + ui,
          right: ii.right,
          bottom: ii.bottom + ui
        })), (ui => Math.floor(ui - Ri.c - ii.bottom)));
        return ii.top + mi >= Ui.top ? {
          x: 0,
          y: mi
        } : {
          x: 0,
          y: 0
        }
      }(ti, si, ji, gi.concat(ki)));
      var ni;
      Di(Si, function(ii, ui, Ui, Ri, Wi) {
        var mi, li, Gi;
        const Ii = ui.map((ii => {
            let {
              box: ui,
              gap: Ui
            } = ii;
            return (0, ei.A)(ui, Ui)
          })),
          vi = ui => ({
            left: ii.left + ui.x,
            top: ii.top + ui.y,
            right: ii.right + ui.x,
            bottom: ii.bottom + ui.y
          }),
          Si = (ii, ui) => !ii.some((ii => (0, ei.o)(vi(ui), ii, 0)));
        if (Si(Ii, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const Pi = Ii.flatMap((ui => [{
            x: 0,
            y: ui.top - ii.bottom
          }, {
            x: 0,
            y: ui.bottom - ii.top
          }, {
            x: ui.left - ii.right,
            y: 0
          }, {
            x: ui.right - ii.left,
            y: 0
          }])).sort(((ii, ui) => Math.abs(ii.x) + Math.abs(ii.y) - (Math.abs(ui.x) + Math.abs(ui.y)))),
          Di = ii => {
            const ui = vi(ii);
            return ui.left >= Ui.left && ui.top >= Ui.top && ui.right <= Ui.right && ui.bottom <= Ui.bottom
          },
          Zi = null !== (mi = null !== (li = null !== (Gi = Pi.find((ii => Si(Ii, ii) && Di(ii) && Si(Ri, ii) && Si(Wi, ii)))) && void 0 !== Gi ? Gi : Pi.find((ii => Si(Ii, ii) && Di(ii) && Si(Ri, ii)))) && void 0 !== li ? li : Pi.find(Di)) && void 0 !== mi ? mi : Pi[0];
        return {
          x: Math.round(Zi.x),
          y: Math.round(Zi.y)
        }
      }(ti, (si ? [(ni = si, {
        box: ni,
        gap: Ri.c
      })] : []).concat((0, ei.v)(ii.querySelectorAll(Qi)).map(vi)), ji, gi, ki.concat((0, ei.v)(ii.querySelectorAll(zi)))))
    }
  },
  7969: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      f: () => Di,
      i: () => Zi,
      j: () => di
    });
    var ei = Ui(80),
      Ri = Ui(22),
      Wi = Ui(7214),
      mi = Ui(1148),
      li = Ui(1390),
      Gi = Ui(1928),
      Ii = Ui(4541),
      vi = Ui(4604),
      Si = Ui(4681);
    const Pi = "--touch-hotbar-ends-spare";

    function Di(ii, ui) {
      return parseFloat(getComputedStyle(ii.documentElement).getPropertyValue(ui))
    }

    function Zi(ii) {
      var ui, Ui;
      if (Di(ii, Pi) >= 0) return "ends";
      const ei = ii.defaultView;
      return (!0 === (null === ei || void 0 === ei || null === (ui = ei.matchMedia) || void 0 === ui ? void 0 : ui.call(ei, li.e).matches) || !0 === (null === ei || void 0 === ei || null === (Ui = ei.matchMedia) || void 0 === Ui ? void 0 : Ui.call(ei, li.g).matches)) && !ii.documentElement.classList.contains(Si.j) && Di(ii, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, Xi, , Qi] = Si.J, zi = new WeakMap;

    function Yi(ii) {
      var ui;
      const Ui = Wi.d.isHeld(),
        ei = (0, vi.w)(),
        Gi = null !== (ui = zi.get(ei)) && void 0 !== ui ? ui : new Map,
        Ii = function() {
          const {
            left: ii,
            right: ui
          } = Ri.c.get("notchSize"), {
            style: Ui,
            classList: ei
          } = document.documentElement;
          return [...(0, mi.g)(((ii, ui) => [ii, (0, li.i)(ii, ui), (0, li.s)(ii, ui)])), Ri.c.get("isTouchScreen"), Math.min(ii, ui), Math.max(ii, ui), Ui.getPropertyValue("--ui-size"), Ui.getPropertyValue(Qi), Ui.getPropertyValue(Xi), ei.contains(Si.j)].join("|")
        }(),
        Yi = Gi.get(Ii);
      if (void 0 !== Yi && ("ends" !== Yi.place || Yi.join === ii)) return Yi.place;
      const di = Zi(document);
      return void 0 !== Yi ? (Yi.join = ii, Ui || "bagOnly" !== di || (Yi.place = di), Yi.place) : (Ui || Number.isNaN(Di(document, Pi)) || zi.set(ei, Gi.set(Ii, {
        place: di,
        join: ii
      })), di)
    }

    function di() {
      const ii = (0, mi.n)(((ii, ui) => `${ii}:${(0,li.i)(ii,ui)?"portrait":"landscape"}`)),
        {
          left: ui,
          right: Ui
        } = (0, Ri.j)(["notchSize"]).notchSize,
        vi = (0, Ii.j)(),
        [Pi, Di] = (0, ei.useState)((() => Yi(vi))),
        Zi = (0, ei.useCallback)((() => {
          Wi.d.heldHudSize() || Di(Yi(vi))
        }), [vi]);
      return (0, ei.useLayoutEffect)(Zi, [Zi, ii, ui, Ui]), (0, Gi.h)(Si.f, Zi), (0, ei.useEffect)((() => Wi.d.onRelease(Zi)), [Zi]), Pi
    }
  },
  7932: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Pi,
      g: () => Si,
      i: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(7925),
      mi = Ui(4681),
      li = Ui(7937),
      Gi = Ui(7942),
      Ii = Ui(6713);

    function vi(ii) {
      const ui = ii.getBoundingClientRect();
      return ui.width > 0 && ui.height > 0 ? (0, Wi.j)(ui) : null
    }

    function Si(ii) {
      if (ii.classList.contains("TouchInventoryKey") && ii.classList.contains("Hidden")) return null;
      const ui = ii.ownerDocument.documentElement.classList,
        Ui = ii.classList.contains("ShopKey") ? "HudHide-shop" : ii.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Ui && (ui.contains(Ui) || ui.contains("HudHide-inventory")) ? null : vi(ii)
    }

    function Pi(ii) {
      const ui = vi(ii),
        Ui = ii.firstElementChild;
      if (null === ui) return null;
      const {
        x: ei,
        y: Ri
      } = (0, Wi.d)(ui), mi = Ui.offsetWidth / 2, li = Ui.offsetHeight / 2;
      return {
        left: ei - mi,
        top: Ri - li,
        right: ei + mi,
        bottom: Ri + li
      }
    }
    const Di = `.TouchInventoryKey, .TouchSprintKey, ${mi.d}`;

    function Zi(ii, ui) {
      const Ui = ui.map((ui => {
        const Ui = ii.ownerDocument.createElement("div");
        return Ui.className = `TouchSlotProbe TouchSlot${ui}`, {
          slot: ui,
          probe: Ui
        }
      }));
      ii.append(...Ui.map((ii => {
        let {
          probe: ui
        } = ii;
        return ui
      })));
      try {
        const ei = Ui.map((ii => {
          let {
            slot: ui,
            probe: Ui
          } = ii;
          return {
            slot: ui,
            face: vi(Ui)
          }
        }));
        if (ei.every((ii => {
            let {
              face: ui
            } = ii;
            return null === ui
          }))) return null;
        const Ri = [...ii.querySelectorAll(":scope > .TouchKeyHit")].filter((ii => ii.classList.contains("BoostKey") || !ui.some((ui => ii.classList.contains(`TouchSlot${ui}`))))).map(Pi),
          mi = [...ii.ownerDocument.querySelectorAll(Di)].map(Si);
        return function(ii, ui) {
          const Ui = [...ui],
            ei = [],
            Ri = [];
          for (const {
              face: li,
              slot: Ii
            }
            of ii) null !== li && (Ui.some((ii => (0, Wi.o)(li, ii, Gi.d))) ? Ri.push(Ii) : (ei.push(Ii), Ui.push(li)));
          const mi = [...ei, ...Ri];
          return ii.map((ii => {
            let {
              slot: ui,
              face: Ui
            } = ii;
            return null === Ui ? ui : mi.shift()
          }))
        }(ei, [...Ri, ...mi].filter((ii => null !== ii)))
      } finally {
        for (const {
            probe: ii
          }
          of Ui) ii.remove()
      }
    }

    function Xi(ii, ui) {
      const [Ui, Wi] = (0, ei.useState)((() => (0, li.q)(ii)));
      return (0, ei.useLayoutEffect)((() => {
        var Ui;
        const ei = ui.current;
        if (!ei) return;
        const Gi = (0, li.q)(ii),
          vi = () => {
            const ii = Zi(ei, Gi);
            Wi((ui => {
              const Ui = null !== ii && void 0 !== ii ? ii : ui.length === Gi.length ? ui : Gi;
              return Ui.join() === ui.join() ? ui : Ui
            }))
          };
        vi(), window.addEventListener("resize", vi);
        const Si = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(vi);
        null === Si || void 0 === Si || Si.observe(null !== (Ui = ei.closest(".BottomRightElements")) && void 0 !== Ui ? Ui : ei);
        const Pi = [(0, Ri.k)(mi.f, vi), (0, Ri.k)(Ii.d, vi), (0, Ri.k)(mi.s, vi)];
        return () => {
          window.removeEventListener("resize", vi), null === Si || void 0 === Si || Si.disconnect();
          for (const ii of Pi) ii()
        }
      }), [ii, ui]), Ui.length === (0, li.q)(ii).length ? Ui : (0, li.q)(ii)
    }
  },
  7925: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => li,
      E: () => vi,
      H: () => Zi,
      I: () => Si,
      K: () => Qi,
      O: () => Wi,
      d: () => Ri,
      g: () => Ii,
      j: () => ei,
      n: () => zi,
      o: () => Xi,
      q: () => Pi,
      r: () => mi,
      v: () => Gi,
      y: () => Di
    });
    const ei = ii => ({
      left: ii.left,
      top: ii.top,
      right: ii.right,
      bottom: ii.bottom
    });

    function Ri(ii) {
      return {
        x: (ii.left + ii.right) / 2,
        y: (ii.top + ii.bottom) / 2
      }
    }

    function Wi(ii) {
      return 0 === ii.length ? null : ii.reduce(((ii, ui) => ({
        left: Math.min(ii.left, ui.left),
        top: Math.min(ii.top, ui.top),
        right: Math.max(ii.right, ui.right),
        bottom: Math.max(ii.bottom, ui.bottom)
      })))
    }

    function mi(ii, ui) {
      const Ui = Math.max(0, (ui - (ii.right - ii.left)) / 2),
        ei = Math.max(0, (ui - (ii.bottom - ii.top)) / 2);
      return {
        left: ii.left - Ui,
        top: ii.top - ei,
        right: ii.right + Ui,
        bottom: ii.bottom + ei
      }
    }

    function li(ii, ui) {
      return {
        left: ii.left - ui,
        top: ii.top - ui,
        right: ii.right + ui,
        bottom: ii.bottom + ui
      }
    }

    function Gi(ii) {
      return Array.from(ii).flatMap((ii => {
        const ui = ii.getBoundingClientRect();
        return ui.width > 0 && ui.height > 0 ? [ei(ui)] : []
      }))
    }

    function Ii(ii, ui) {
      return ui.x >= ii.left && ui.x <= ii.right && ui.y >= ii.top && ui.y <= ii.bottom
    }

    function vi(ii, ui, Ui) {
      let ei = null,
        Wi = 1 / 0;
      for (const {
          id: Ri,
          box: mi
        }
        of ui) {
        const ui = (mi.right - mi.left) * (mi.bottom - mi.top);
        Ii(mi, ii) && ui < Wi && (Wi = ui, ei = Ri)
      }
      if (null !== ei) return ei;
      let li = 1 / 0;
      for (const {
          id: Gi,
          box: vi
        }
        of ui) {
        if (!Ii(mi(vi, Ui), ii)) continue;
        const ui = Ri(vi),
          Wi = Math.hypot(ii.x - ui.x, ii.y - ui.y);
        Wi < li && (li = Wi, ei = Gi)
      }
      return ei
    }

    function Si(ii, ui, Ui) {
      return {
        left: Ui.left,
        top: Ui.top,
        right: ii - Ui.right,
        bottom: ui - Ui.bottom
      }
    }

    function Pi(ii, ui, Ui, ei) {
      const Ri = (ii, ui, Ui) => Math.max(Math.min(ui, 0), Math.min(Math.max(Ui, 0), ii));
      return {
        x: Ri(ui, ei.left - ii.left, ei.right - ii.right),
        y: Ri(Ui, ei.top - ii.top, ei.bottom - ii.bottom)
      }
    }

    function Di(ii, ui, Ui, ei, Ri) {
      const Wi = ii.dx * ei + ui,
        mi = ii.dy * Ri + Ui,
        li = ii => Math.max(-1, Math.min(1, ii));
      return {
        dx: li(Wi / ei),
        dy: li(mi / Ri)
      }
    }

    function Zi(ii, ui, Ui, ei) {
      return ui <= 0 || Ui <= 0 ? 1 : Math.max(.05, Math.min(1, ii / ui, ei / Ui))
    }

    function Xi(ii, ui, Ui) {
      return Math.min(ii.right, ui.right) - Math.max(ii.left, ui.left) > Ui && Math.min(ii.bottom, ui.bottom) - Math.max(ii.top, ui.top) > Ui
    }

    function Qi(ii, ui) {
      const Ui = (ii, ui, Ui, ei) => ui - ii > ei - Ui ? Ui - ii > ui - ei ? ei - ui : Ui - ii : ii < Ui ? Ui - ii : ui > ei ? ei - ui : 0;
      return {
        x: Ui(ii.left, ii.right, ui.left, ui.right),
        y: Ui(ii.top, ii.bottom, ui.top, ui.bottom)
      }
    }

    function zi(ii, ui, Ui) {
      return Xi(ii, {
        left: 0,
        top: 0,
        right: ui,
        bottom: Ui
      }, 0)
    }
  },
  7947: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => zi,
      C: () => Qi,
      F: () => Xi,
      b: () => Si,
      d: () => ri,
      f: () => gi,
      i: () => Pi,
      l: () => Yi,
      m: () => Zi,
      q: () => qi,
      s: () => ji,
      w: () => ki,
      z: () => Di
    });
    var ei = Ui(7925),
      Ri = Ui(4604);
    const Wi = {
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
        ...Object.fromEntries(Ri.P.map((ii => [ii, "menu"])))
      },
      mi = {
        ...Wi,
        ...Object.fromEntries(Ri.bb.map((ii => [ii, "menuRow"])))
      },
      li = ["menuRow", "menuChat", "social"],
      Gi = Ri.J.filter((ii => !li.includes(ii))),
      Ii = Gi.filter((ii => !(0, Ri.Z)(ii, !0) && "chat" !== ii && "quickChat" !== ii)).flatMap((ii => "menu" === ii ? ["menuRow", ...Ri.bb] : [ii])),
      vi = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = ui ? mi : Wi;
        return (ui ? Ii : Gi).filter((ui => Ui[ui] === ii))
      },
      Si = new Set(vi("cluster")),
      Pi = new Set(vi("inventory")),
      Di = ii => "inventory" === ii || Pi.has(ii),
      Zi = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = (ui ? mi : Wi)[ii];
        return void 0 === Ui ? [] : [Ui, ...Zi(Ui, ui)]
      },
      Xi = function(ii) {
        return [ii, ...Zi(ii, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      Qi = (ii, ui, Ui) => "bag" === ii && ui ? Ui("inventory") ? ["inventory"] : Ui("shop") ? [ii, "shop"] : [ii] : [ii],
      zi = (ii, ui, Ui, Ri) => {
        const Wi = ii => {
          const Wi = ui[ii],
            {
              x: mi,
              y: li
            } = Wi && Ri(ii) ? (0, ei.K)(Wi, Ui) : {
              x: 0,
              y: 0
            };
          return Wi && {
            left: Wi.left + mi,
            top: Wi.top + li,
            right: Wi.right + mi,
            bottom: Wi.bottom + li
          }
        };
        return ii.flatMap((ii => {
          const mi = ui[ii];
          if ("inventory" !== ii || !mi || mi.right - mi.left <= Ui.right - Ui.left && mi.bottom - mi.top <= Ui.bottom - Ui.top) return [ii];
          const [li, Gi] = [Wi("shop"), Wi("bag")];
          return li && Gi && !(0, ei.o)(li, Gi, 0) ? ["shop", "bag"].filter(Ri) : [ii]
        }))
      },
      Yi = new Map([
        ["cluster", Si],
        ["inventory", Pi]
      ]),
      di = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: ii,
          label: `hudLayout:${ii}`,
          ...Ri.G[ii],
          parent: (ui ? mi : Wi)[ii]
        }
      },
      si = ["cluster"],
      Oi = ii => {
        const ui = ii ? mi : Wi,
          Ui = ui => [ui, ...vi(ui, ii).flatMap(Ui)],
          ei = [...si, ...(ii ? Ii : Gi).filter((ii => !si.includes(ii) && !ui[ii]))];
        return ei.flatMap(Ui).map((ui => di(ui, ii)))
      },
      ti = Oi(!1),
      Ti = Oi(!0),
      qi = ii => ii ? Ti : ti,
      gi = Object.fromEntries(Ri.J.map((ii => [ii, di(ii)]))),
      ri = "data-hud-el";

    function ki(ii, ui, Ui, ei) {
      const Ri = Ui(function(ii, ui) {
          return "attack" !== ii || ui ? gi[ii].label : "hudLayout:attackContext"
        }(ii, ui)),
        Wi = ei[ii];
      return Wi ? Ui("hudLayout:slotWithKey", {
        slot: Ri,
        key: Wi
      }) : Ri
    }

    function ji(ii, ui, Ui, ei) {
      return ii.map((ii => ki(ii, ui, Ui, ei))).join(", ")
    }
  },
  7937: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => li,
      e: () => mi,
      i: () => Ri,
      m: () => ei,
      q: () => Wi,
      r: () => Si,
      u: () => Gi,
      v: () => vi,
      y: () => Ii
    });
    const ei = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Ri = {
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

    function Wi(ii) {
      return ii ? ["X"] : ["P", "X"]
    }
    const mi = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function li(ii) {
      const ui = ii.querySelector(".InGameUi .TouchComponentsButtons");
      if (!ui) return mi;
      const Ui = {},
        Ri = {};
      for (const mi of ei) {
        const ii = ui.querySelector(`.TouchSlot${mi} > .TouchKey`);
        if (ii) {
          var Wi, li;
          Ui[mi] = ii.cloneNode(!0);
          const ui = (null !== (Wi = null === (li = ii.querySelector(".TouchKeyLabel")) || void 0 === li ? void 0 : li.textContent) && void 0 !== Wi ? Wi : "").split(/\s+/).filter((ii => !/[\d\xd7]/.test(ii))).join(" ");
          ui && (Ri[mi] = ui)
        }
      }
      const Gi = ui => {
          const Ui = ii.querySelector(`.InGameUi ${ui}`);
          return null !== Ui && !Ui.classList.contains("Hidden")
        },
        Ii = [...ii.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ii => ii.cloneNode(!0)));
      return {
        faces: Object.keys(Ui).length > 0 ? Ui : null,
        names: Ri,
        shop: Gi(".TouchInventoryKey.ShopKey"),
        bag: Gi(".TouchInventoryKey.BagKey"),
        sprint: Gi(".TouchSprintHit"),
        items: Ii.length > 0 ? Ii : null
      }
    }

    function Gi(ii, ui) {
      const {
        faces: Ui
      } = ii;
      return null === Ui || ei.some((ii => Ri[ii] === ui && void 0 !== Ui[ii]))
    }

    function Ii(ii, ui) {
      const Ui = {};
      for (const ei of [...Wi(ui), "G"]) {
        const ui = ii.names[ei];
        ui && (Ui[Ri[ei]] = ui)
      }
      return Ui
    }

    function vi(ii, ui) {
      const {
        faces: Ui
      } = ii;
      if (null === Ui) return [];
      const ei = new Set(Object.keys(Ui).map((ii => Ri[ii])));
      return Wi(ui).filter((ii => !ei.has(Ri[ii])))
    }

    function Si(ii, ui) {
      ii.replaceChildren(...[...ui.childNodes].map((ii => ii.cloneNode(!0))))
    }
  },
  7942: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => vi
    });
    var ei = Ui(7925),
      Ri = Ui(7947),
      Wi = Ui(4604),
      mi = Ui(4670);
    const li = 2,
      Gi = new Set(["effects"]),
      Ii = (ii, ui, Ui, ei) => {
        const li = (0, Ri.m)(ui, ei).includes(ii) ? ii : (0, Ri.m)(ii, ei).includes(ui) ? ui : null;
        if (null === li || "joystick" === li || "chat" === li) return !1;
        const Gi = li === ii ? ui : ii;
        if ((0, Wi.$)(li)) return (0, mi.q)(Gi, Ui.hudElements[Gi], ei);
        if ("hotbar" !== li || !(0, Ri.z)(Gi)) return !0;
        if ((0, Wi.X)(Ui.hudElements[Gi]) || (0, Wi.X)(Ui.hudElements.inventory)) return !1;
        return !(Ui.hudLocked.includes(Gi) || Ui.hudLocked.includes("inventory")) || (0, Wi.T)(Ui.hudElements.hotbar)
      };

    function vi(ii, ui, Ui) {
      let mi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const vi = ii => (0, Ri.F)(ii, mi).some((ii => (0, Wi.E)(Ui.hudElements, ii)));
      if (vi(ii) || Gi.has(ii)) return [];
      const Si = ii => {
          var ui, ei;
          return "shop" === ii && 1 !== (null !== (ui = null === (ei = Ui.hudElements.bag) || void 0 === ei ? void 0 : ei[2]) && void 0 !== ui ? ui : 1) || (0, Ri.F)(ii, mi).some((ii => void 0 !== Ui.hudElements[ii]))
        },
        Pi = Ri.l.get(ii),
        Di = ui.filter((ui => {
          let {
            id: Ui
          } = ui;
          return Pi ? Pi.has(Ui) && !vi(Ui) : Ui === ii
        })),
        Zi = new Set;
      for (const Ri of ui) Ri.id === ii || null !== Pi && void 0 !== Pi && Pi.has(Ri.id) || Zi.has(Ri.id) || vi(Ri.id) || Gi.has(Ri.id) || Di.some((ii => {
        let {
          id: ui,
          box: Wi
        } = ii;
        return !Ii(ui, Ri.id, Ui, mi) && (Si(ui) || Si(Ri.id)) && (0, ei.o)(Wi, Ri.box, li)
      })) && Zi.add(Ri.id);
      return [...Zi]
    }
  },
  7894: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);