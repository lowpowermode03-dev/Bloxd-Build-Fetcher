export const id = 108;
export const ids = [108];
export const modules = {
  7924: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Dt,
      j: () => Mt,
      m: () => xt
    });
    var kt = Bt(7037),
      St = Bt(7888),
      Nt = Bt(4574);
    const gt = [{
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
      Lt = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Yt(tt) {
      return gt.find((rt => tt.matches(rt.key)))
    }

    function Dt(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = Yt(tt)) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : null
    }

    function dt(tt) {
      const rt = tt.getBoundingClientRect(),
        Bt = function(tt) {
          var rt;
          const Bt = Yt(tt),
            kt = null === (rt = tt.parentElement) || void 0 === rt ? void 0 : rt.style;
          return Bt && kt ? {
            x: parseFloat(kt.getPropertyValue(Bt.x)) || 0,
            y: parseFloat(kt.getPropertyValue(Bt.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(tt);
      return {
        left: rt.left - Bt.x,
        top: rt.top - Bt.y,
        right: rt.right - Bt.x,
        bottom: rt.bottom - Bt.y,
        width: rt.width,
        height: rt.height,
        move: Bt
      }
    }

    function xt(tt, rt) {
      return tt.classList.contains((0, Nt.H)(rt))
    }

    function nt(tt, rt) {
      return ["hotbar", "inventory", rt].some((rt => tt.classList.contains((0, Nt.H)(rt)) || "" !== tt.style.getPropertyValue((0, Nt.N)(rt))))
    }

    function Ut(tt) {
      return Math.abs(tt) < 1 ? 0 : Math.round(tt)
    }

    function Mt(tt) {
      var rt, Bt;
      let Nt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(tt) {
        var rt;
        const Bt = tt.defaultView;
        if (!Bt || !tt.body) return null;
        let kt = it.get(tt);
        null !== (rt = kt) && void 0 !== rt && rt.isConnected || (kt = tt.createElement("div"), kt.setAttribute("aria-hidden", "true"), kt.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", tt.body.appendChild(kt), it.set(tt, kt));
        const St = kt.getBoundingClientRect();
        if (St.width <= 0 || St.height <= 0) return null;
        return {
          top: St.top,
          right: Bt.innerWidth - St.right,
          bottom: Bt.innerHeight - St.bottom,
          left: St.left
        }
      }(tt);
      const Yt = tt.querySelector(Lt),
        Dt = tt.defaultView;
      if (!Yt || !Dt || null === Nt || Yt.classList.contains("InventoryOpen") || Yt.closest(".TouchInventoryOpen") || Yt.querySelector("[data-pressing]")) return;
      const Mt = kt.e.heldHudSize(),
        Wt = (0, St.x)(null !== (rt = null === Mt || void 0 === Mt ? void 0 : Mt.width) && void 0 !== rt ? rt : Dt.innerWidth, null !== (Bt = null === Mt || void 0 === Mt ? void 0 : Mt.height) && void 0 !== Bt ? Bt : Dt.innerHeight, Nt),
        ft = gt.map((rt => {
          var Bt;
          const kt = Yt.querySelector(rt.key),
            St = kt ? dt(kt) : null;
          return {
            vars: rt,
            was: null !== (Bt = null === St || void 0 === St ? void 0 : St.move) && void 0 !== Bt ? Bt : {
              x: 0,
              y: 0
            },
            box: St && St.width > 0 && St.height > 0 ? St : null,
            placed: nt(tt.documentElement, rt.id),
            ownMove: xt(tt.documentElement, rt.id)
          }
        })),
        [Kt, Zt] = ft,
        Xt = Kt.box && Zt.box && !Kt.ownMove && !Zt.ownMove && (Kt.placed || Zt.placed) && Kt.box.left < Zt.box.right && Zt.box.left < Kt.box.right ? (0, St.C)([Kt.box, Zt.box]) : null;
      for (const {
          vars: kt,
          was: gt,
          box: Lt,
          placed: dt
        }
        of ft) {
        let tt = {
          x: 0,
          y: 0
        };
        if (dt && !Lt) continue;
        const rt = null !== Xt && void 0 !== Xt ? Xt : dt ? Lt : null;
        if (rt) {
          const Bt = (0, St.A)(rt, Wt);
          tt = {
            x: Ut(Bt.x),
            y: Ut(Bt.y)
          }
        }
        tt.x === gt.x && tt.y === gt.y || (0 === tt.x && 0 === tt.y ? (Yt.style.removeProperty(kt.x), Yt.style.removeProperty(kt.y), kt.on && Yt.style.removeProperty(kt.on)) : (Yt.style.setProperty(kt.x, `${tt.x}px`), Yt.style.setProperty(kt.y, `${tt.y}px`), kt.on && Yt.style.setProperty(kt.on, "1")))
      }
    }
    const it = new WeakMap
  },
  7922: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => it,
      C: () => Ut,
      G: () => Dt,
      K: () => Mt,
      L: () => ht,
      M: () => Ot,
      P: () => dt,
      c: () => St,
      e: () => Nt,
      i: () => Wt,
      k: () => Lt,
      m: () => gt,
      o: () => Xt,
      q: () => xt,
      u: () => wt,
      v: () => Yt,
      z: () => Zt
    });
    var kt = Bt(7893);
    const St = 6,
      Nt = 4,
      gt = ["HudMove-inventory", "HudLocked-inventory"],
      Lt = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Yt(tt) {
      return tt.contains("TouchHotbar") && !tt.contains("TouchHotbarKeysAbove") && !gt.some((rt => tt.contains(rt)))
    }

    function Dt(tt) {
      let {
        left: rt,
        right: Bt,
        height: kt,
        rowTop: gt,
        besideBottom: Lt,
        obstacles: Yt
      } = tt;
      const Dt = Yt.filter((tt => tt.left < Bt + St && tt.right > rt - St));
      let dt = Lt;
      for (let St = 0; St <= Dt.length; St++) {
        const tt = Dt.filter((tt => tt.top < dt + Nt && tt.bottom > dt - kt - Nt));
        if (0 === tt.length) break;
        dt = Math.min(...tt.map((tt => tt.top))) - Nt
      }
      return dt === Lt ? null : Math.ceil(gt - dt)
    }

    function dt(tt) {
      let {
        start: rt,
        end: Bt,
        width: kt,
        zoneRight: Nt
      } = tt;
      const gt = Math.max(0, Math.floor(Bt - rt - kt));
      return null === Nt ? 0 : Math.min(gt, Math.max(0, Math.ceil(Nt + St - rt)))
    }

    function xt(tt) {
      var rt;
      const Bt = tt.querySelector(".JoystickZone"),
        kt = null === Bt || void 0 === Bt ? void 0 : Bt.getBoundingClientRect();
      if (!Bt || !kt || 0 === kt.width) return null;
      const St = null === (rt = Bt.parentElement) || void 0 === rt ? void 0 : rt.getBoundingClientRect();
      return St && St.width > 0 ? Math.min(kt.right, St.left + St.width * nt) : kt.right
    }
    const nt = .35;

    function Ut(tt) {
      return Array.from(tt.children).filter((tt => !tt.classList.contains("HotBarRow")))
    }

    function Mt(tt, rt, Bt, kt) {
      let St = tt;
      for (let Nt = 0; Nt < rt.length; Nt++) {
        const tt = Bt(St),
          Nt = rt.filter((rt => rt.left < tt.right && rt.right > tt.left && rt.top < tt.bottom && rt.bottom > tt.top));
        if (0 === Nt.length) break;
        St = kt(Math.min(...Nt.map((tt => tt.top))))
      }
      return St
    }

    function it(tt) {
      return function(tt) {
        const rt = [],
          Bt = (tt, kt) => {
            const St = tt.getBoundingClientRect();
            if (St.width > 0 && St.height > 0) rt.push(tt);
            else if (kt < 2)
              for (const rt of Array.from(tt.children)) Bt(rt, kt + 1)
          };
        for (const kt of tt) Bt(kt, 0);
        return rt
      }(Ut(tt).flatMap((tt => tt.classList.contains("AuraBarWrapper") ? [] : tt.classList.contains("BottomScreenStatBarList") ? Array.from(tt.children) : [tt]))).filter((tt => !tt.matches(Wt)))
    }
    const Wt = "[data-over-keys]",
      ft = 8;

    function Kt(tt, rt, Bt) {
      const kt = (tt.top + tt.bottom) / 2;
      let St = tt.bottom;
      for (let gt = 0; gt <= rt.length; gt++) {
        const Bt = St - (tt.bottom - tt.top),
          Nt = rt.filter((rt => rt.left < tt.right && rt.right > tt.left && rt.top < St + ft && rt.bottom > Bt));
        if (0 === Nt.length) break;
        const gt = Nt.reduce(((tt, rt) => rt.top < tt.top ? rt : tt));
        if (gt.top < kt && gt.bottom < tt.bottom) return 0;
        St = gt.top - ft
      }
      const Nt = Math.ceil(tt.bottom - St);
      return tt.top - Nt < Bt ? 0 : Nt
    }

    function Zt(tt) {
      const rt = tt.querySelector(".BottomMiddleElements"),
        Bt = rt ? Array.from(rt.querySelectorAll(Wt)) : [];
      if (0 === Bt.length || tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const St = Array.from(tt.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(kt.g).filter((tt => null !== tt));
      for (const kt of Bt) {
        const tt = kt.getBoundingClientRect(),
          rt = parseFloat(kt.style.getPropertyValue("--over-keys-lift")) || 0,
          Bt = tt.width > 0 ? Kt({
            left: tt.left,
            top: tt.top + rt,
            right: tt.right,
            bottom: tt.bottom + rt
          }, St, 0) : 0;
        Bt !== rt && (0 === Bt ? kt.style.removeProperty("--over-keys-lift") : kt.style.setProperty("--over-keys-lift", `${Bt}px`))
      }
    }

    function Xt(tt, rt) {
      var Bt;
      const kt = null === (Bt = tt.querySelector(":scope > .AuraBarWrapper")) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect();
      return (kt && kt.height > 0 ? kt.top : rt) - Nt
    }
    const Qt = ".BottomScreenMessage, [data-passing-over-row]";

    function wt(tt, rt, Bt, kt, St) {
      const Nt = tt => tt.map((tt => tt.getBoundingClientRect())),
        gt = Dt({
          ...Bt,
          obstacles: Nt(Bt.obstacles.filter((tt => !tt.matches(Qt))))
        }),
        Lt = rt.ownerDocument.defaultView,
        Yt = `${null===Lt||void 0===Lt?void 0:Lt.innerWidth}x${null===Lt||void 0===Lt?void 0:Lt.innerHeight}:${kt}:${Math.round(Bt.rowTop)}`,
        dt = tt.get(rt),
        xt = (null === dt || void 0 === dt ? void 0 : dt.at) === Yt ? (nt = dt.rise, Ut = gt, null === nt ? Ut : null === Ut ? nt : Math.max(nt, Ut)) : gt;
      var nt, Ut;
      const Mt = Dt({
        ...Bt,
        besideBottom: null === xt ? Bt.besideBottom : Bt.rowTop - xt,
        obstacles: Nt(Bt.obstacles)
      });
      return St && tt.set(rt, {
        at: Yt,
        rise: xt
      }), null !== Mt && void 0 !== Mt ? Mt : xt
    }

    function ht(tt, rt, Bt, kt) {
      var St;
      return (null === rt || void 0 === rt ? void 0 : rt.shift) !== Bt.shift && tt.style.setProperty(kt.shift, `${Bt.shift}px`), (null === rt || void 0 === rt ? void 0 : rt.rise) !== Bt.rise && Ot(tt, kt.riseClass, kt.rise, Bt.rise), (null !== (St = null === rt || void 0 === rt ? void 0 : rt.shift) && void 0 !== St ? St : 0) !== Bt.shift
    }

    function Ot(tt, rt, Bt, kt) {
      tt.classList.toggle(rt, null !== kt), null === kt ? tt.style.removeProperty(Bt) : tt.style.setProperty(Bt, `${kt}px`)
    }
  },
  7932: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt
    });
    var kt = Bt(7922),
      St = Bt(4574),
      Nt = Bt(1357),
      gt = Bt(7924);
    const Lt = new WeakMap,
      Yt = new WeakMap,
      Dt = new WeakMap,
      dt = 1.9;

    function xt(tt) {
      nt(tt) && nt(tt)
    }

    function nt(tt) {
      var rt, Bt, xt;
      const nt = tt.documentElement,
        Ut = nt.classList;
      if (!Ut.contains("TouchHotbar") || !Ut.contains("TouchHotbarKeysAbove") || kt.m.some((tt => Ut.contains(tt))) || !1 !== (null === (rt = tt.defaultView) || void 0 === rt || null === (Bt = rt.matchMedia) || void 0 === Bt ? void 0 : Bt.call(rt, Nt.f).matches)) return !1;
      const Mt = tt.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        it = null === Mt || void 0 === Mt ? void 0 : Mt.closest(".BottomMiddleElements"),
        Wt = null === Mt || void 0 === Mt ? void 0 : Mt.parentElement,
        ft = null === Wt || void 0 === Wt ? void 0 : Wt.querySelector(".HotBarGameItemsContainer");
      if (!Mt || !it || !Wt || !ft || it.classList.contains("TouchInventoryOpen") || Mt.querySelector("[data-pressing]")) return !1;
      const Kt = function(tt, rt) {
          const Bt = tt.getBoundingClientRect();
          if (0 === Bt.width) return null;
          const kt = [Bt, ...Array.from(tt.children).filter((tt => {
            const Bt = (0, gt.f)(tt);
            return null !== Bt && !(0, gt.m)(rt, Bt)
          })).map((tt => (0, gt.b)(tt))).filter((tt => tt.width > 0))];
          return {
            left: Math.min(...kt.map((tt => tt.left))),
            top: Math.min(...kt.map((tt => tt.top))),
            right: Math.max(...kt.map((tt => tt.right))),
            bottom: Math.max(...kt.map((tt => tt.bottom)))
          }
        }(Mt, nt),
        Zt = Yt.get(it),
        Xt = {
          shift: 0,
          rise: null
        };
      let Qt = 0;
      if (Kt) {
        var wt;
        const rt = ft.getBoundingClientRect(),
          Bt = Kt.right - Kt.left,
          Nt = Kt.bottom - Kt.top;
        Xt.shift = (0, kt.P)({
          start: rt.left,
          end: rt.right,
          width: Bt,
          zoneRight: (0, kt.q)(tt)
        });
        const Yt = Wt.getBoundingClientRect().top,
          Dt = (0, kt.o)(it, Yt),
          xt = (0, kt.B)(it).filter((tt => !tt.classList.contains("BottomScreenMessage"))),
          Ut = rt.left + Xt.shift;
        if (Xt.rise = (0, kt.u)(Lt, it, {
            left: Ut,
            right: Ut + Bt,
            height: Nt,
            rowTop: Yt,
            besideBottom: Dt,
            obstacles: xt
          }, `${Math.round(rt.left)}+${Xt.shift}:${Math.round(Bt)}x${Math.round(Nt)}`, (null !== (wt = null === Zt || void 0 === Zt ? void 0 : Zt.shift) && void 0 !== wt ? wt : 0) === Xt.shift), (0, gt.m)(nt, "shop") || (0, gt.m)(nt, "bag")) {
          const rt = dt * (0, St.R)(tt),
            Bt = null !== Xt.rise ? Yt - Xt.rise : Yt - kt.e - (Mt.classList.contains("NoAuraBar") ? 0 : rt);
          Qt = Math.round(Yt - kt.e - rt - Bt)
        }
      }
      return Yt.set(it, Xt), (null !== (xt = Dt.get(it)) && void 0 !== xt ? xt : 0) !== Qt && (0 === Qt ? it.style.removeProperty("--touch-keys-above-moved-drop") : it.style.setProperty("--touch-keys-above-moved-drop", `${Qt}px`), Dt.set(it, Qt)), (0, kt.L)(it, Zt, Xt, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  7880: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Pt,
      d: () => wt
    });
    var kt = Bt(7888),
      St = Bt(7893),
      Nt = Bt(1357),
      gt = Bt(7922),
      Lt = Bt(7924);
    const Yt = 6;
    var Dt = Bt(7932);
    const dt = 8,
      xt = 10,
      nt = 6.5;

    function Ut(tt) {
      var rt, Bt, kt, Nt;
      const Lt = tt.querySelector(".BottomMiddleElements"),
        Yt = null === Lt || void 0 === Lt || null === (rt = Lt.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === rt ? void 0 : rt.getBoundingClientRect();
      if (!Lt || !Yt || 0 === Yt.width || Lt.classList.contains("TouchInventoryOpen")) return;
      const Dt = null === (Bt = Lt.querySelector(":scope > .AuraBarWrapper")) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect(),
        Ut = parseFloat(null !== (kt = null === (Nt = tt.defaultView) || void 0 === Nt ? void 0 : Nt.getComputedStyle(tt.documentElement).fontSize) && void 0 !== kt ? kt : "") || 16,
        Mt = [...(0, gt.B)(Lt), ...Array.from(Lt.querySelectorAll(gt.i)), ...Array.from(Lt.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((tt => tt.classList.contains("TouchInventoryKey") ? (0, St.g)(tt) : tt.getBoundingClientRect())).filter((tt => null !== tt && tt.right > tt.left && tt.bottom > tt.top)),
        it = Dt && Dt.height > 0 ? null : function(tt) {
          let {
            slotsLeft: rt,
            slotsRight: Bt,
            slotsTop: kt,
            reach: St,
            minRoom: Nt,
            boxes: gt
          } = tt, Lt = Bt + dt;
          for (const Dt of gt) Dt.left < Bt && Dt.right > rt && Dt.top < kt && Dt.bottom > kt - St && (Lt = Math.min(Lt, Dt.left));
          const Yt = Math.floor(Lt - dt - rt);
          return Yt >= Nt ? Yt : null
        }({
          slotsLeft: Yt.left,
          slotsRight: Yt.right,
          slotsTop: Yt.top,
          reach: nt * Ut,
          minRoom: xt * Ut,
          boxes: Mt
        }),
        Wt = null === it ? "" : `${it}px`;
      Lt.style.getPropertyValue("--selected-name-room") !== Wt && (0, gt.M)(Lt, "NameOverSlots", "--selected-name-room", it)
    }
    var Mt = Bt(7941);

    function it(tt) {
      var rt, Bt, kt, St;
      let Nt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rt => (0, gt.G)({
        ...tt,
        ...rt
      });
      if (tt.shopMoved) return {
        overSlots: !0,
        shift: (0, gt.P)({
          start: tt.slotsLeft,
          end: tt.slotsRight,
          width: tt.width,
          zoneRight: tt.zoneRight
        }),
        rise: null
      };
      const Lt = null !== (rt = tt.endLift) && void 0 !== rt ? rt : 0,
        Yt = Math.min(null !== (Bt = tt.roomWidth) && void 0 !== Bt ? Bt : tt.width, tt.width),
        Dt = Math.min(null !== (kt = tt.roomHeight) && void 0 !== kt ? kt : tt.height, tt.height),
        dt = Lt > 0 || Yt !== tt.width || Dt !== tt.height,
        xt = {
          left: tt.endRight - Yt,
          right: tt.endRight,
          height: Dt,
          besideBottom: tt.endBottom,
          judge: dt
        },
        nt = function(tt, rt, Bt, kt) {
          const St = gt.c;
          return Kt(tt, rt, Bt, kt, tt.touchKeys, St, (tt => ({
            left: rt.left - St,
            top: tt - rt.height - St,
            right: rt.right + St,
            bottom: tt + St
          })))
        }(tt, xt, Nt(xt), Nt);
      if (!dt) return {
        overSlots: !1,
        shift: 0,
        rise: Wt(tt, ft(tt, xt, nt, Nt))
      };
      const Ut = tt.endBottom - Lt,
        Mt = null === nt ? Ut : Math.min(Ut, tt.rowTop - nt),
        it = {
          left: tt.endRight - tt.width,
          right: tt.endRight,
          height: tt.height,
          besideBottom: Mt
        },
        Zt = Mt === Ut ? Nt(it) : null !== (St = Nt(it)) && void 0 !== St ? St : Math.ceil(tt.rowTop - Mt);
      return {
        overSlots: !1,
        shift: 0,
        rise: Wt(tt, ft(tt, it, Zt, Nt))
      }
    }

    function Wt(tt, rt) {
      return null === rt ? null : Math.min(rt, Math.max(0, Math.floor(tt.rowTop - tt.height)))
    }

    function ft(tt, rt, Bt, kt) {
      var St;
      const Nt = rt.right - Math.max(tt.width, Zt);
      return Kt(tt, rt, Bt, kt, null !== (St = tt.keyFaces) && void 0 !== St ? St : [], gt.e, (Bt => ({
        left: Nt,
        top: Bt - Math.max(tt.height, Zt),
        right: rt.right,
        bottom: Bt
      })))
    }

    function Kt(tt, rt, Bt, kt, St, Nt, Lt) {
      return (0, gt.K)(Bt, St, (Bt => Lt(null === Bt ? rt.besideBottom : tt.rowTop - Bt)), (Bt => {
        var St;
        const gt = Bt - Nt;
        return null !== (St = kt({
          ...rt,
          besideBottom: gt,
          judge: !0
        })) && void 0 !== St ? St : Math.ceil(tt.rowTop - gt)
      }))
    }
    const Zt = 36,
      Xt = new WeakMap,
      Qt = new WeakMap;

    function wt(tt) {
      let {
        inGame: rt = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      ht(tt) && ht(tt), (0, Dt.d)(tt), (0, Mt.k)(tt), rt && (0, Lt.j)(tt), (0, gt.z)(tt), Ut(tt)
    }

    function ht(tt) {
      var rt, Bt;
      const St = tt.documentElement.classList,
        Dt = (0, Lt.m)(tt.documentElement, "shop"),
        dt = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        xt = null === dt || void 0 === dt ? void 0 : dt.parentElement,
        nt = null === dt || void 0 === dt ? void 0 : dt.closest(".BottomMiddleElements"),
        Ut = null === nt || void 0 === nt ? void 0 : nt.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!dt || !xt || !nt || !Ut || nt.classList.contains("TouchInventoryOpen")) return !1;
      const Mt = Xt.get(nt);
      if (function(tt, rt) {
          var Bt;
          return !(!tt.contains("TouchHotbar") || !tt.contains("TouchHotbarBagOnly")) && (gt.m.some((rt => tt.contains(rt))) || tt.contains("HudMove-shop") && !0 === (null === rt || void 0 === rt || null === (Bt = rt.matchMedia) || void 0 === Bt ? void 0 : Bt.call(rt, Nt.f).matches))
        }(St, tt.defaultView)) return Ot(nt, Mt, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, gt.v)(St) || Dt && (null === (rt = tt.defaultView) || void 0 === rt || null === (Bt = rt.matchMedia) || void 0 === Bt || !Bt.call(rt, Nt.b).matches)) return !1;
      const Wt = dt.getBoundingClientRect(),
        ft = function(tt) {
          const rt = tt.querySelector(".BagKey"),
            Bt = rt.offsetHeight;
          if (0 === Bt) return null;
          const kt = tt.getBoundingClientRect(),
            St = Math.max(0, rt.getBoundingClientRect().height - Bt);
          return {
            right: kt.right,
            bottom: kt.bottom - Bt - Yt,
            lift: St
          }
        }(xt);
      if (0 === Wt.width || null === ft) return !1;
      const Kt = Ut.getBoundingClientRect(),
        Zt = xt.getBoundingClientRect().top,
        wt = (0, gt.B)(nt),
        ht = it({
          slotsLeft: Kt.left,
          slotsRight: Kt.right,
          width: Wt.width,
          height: Wt.height,
          roomWidth: dt.offsetWidth || Wt.width,
          roomHeight: dt.offsetHeight || Wt.height,
          zoneRight: (0, gt.q)(tt),
          rowTop: Zt,
          obstacles: [],
          endRight: ft.right,
          endBottom: ft.bottom,
          endLift: ft.lift,
          touchKeys: (0, kt.p)(tt.querySelectorAll(Pt)),
          keyFaces: jt(tt),
          shopMoved: Dt
        }, (tt => {
          var rt, Bt;
          return (0, gt.u)(Qt, nt, {
            ...tt,
            rowTop: Zt,
            obstacles: wt
          }, `end ${Math.round(ft.bottom-tt.besideBottom)}:${Math.round(tt.right-tt.left)}x${Math.round(tt.height)}`, !(null !== (rt = tt.judge) && void 0 !== rt && rt) && !(null !== (Bt = null === Mt || void 0 === Mt ? void 0 : Mt.overSlots) && void 0 !== Bt && Bt))
        }));
      return Ot(nt, Mt, ht)
    }

    function Ot(tt, rt, Bt) {
      var kt;
      Xt.set(tt, Bt), (null === rt || void 0 === rt ? void 0 : rt.overSlots) !== Bt.overSlots && tt.classList.toggle("ShopOverSlots", Bt.overSlots);
      return (0, gt.L)(tt, rt, Bt, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (kt = null === rt || void 0 === rt ? void 0 : rt.overSlots) && void 0 !== kt && kt) !== Bt.overSlots
    }

    function jt(tt) {
      return Array.from(tt.querySelectorAll(Pt)).flatMap((tt => {
        const rt = tt.firstElementChild ? (0, St.d)(tt) : null;
        return rt && rt.right > rt.left && rt.bottom > rt.top ? [rt] : []
      }))
    }
    const Pt = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  7941: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Kt,
      d: () => Zt,
      g: () => it,
      j: () => Wt,
      k: () => Qt,
      m: () => Xt
    });
    var kt = Bt(7888),
      St = Bt(7922),
      Nt = Bt(7924),
      gt = Bt(1357),
      Lt = Bt(7006),
      Yt = Bt(7846);
    const Dt = 36;

    function dt(tt) {
      return {
        box: tt,
        gap: Yt.c.minGap
      }
    }
    const xt = new WeakMap,
      nt = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Ut(tt, rt) {
      var Bt;
      const kt = `${rt.x},${rt.y}`;
      if ((null !== (Bt = xt.get(tt)) && void 0 !== Bt ? Bt : "0,0") !== kt) {
        xt.set(tt, kt);
        for (const [Bt, St] of [
            [nt[0], 0 === rt.x ? "" : `${rt.x}px`],
            [nt[1], 0 === rt.y ? "" : `${rt.y}px`],
            [nt[2], "0,0" === kt ? "" : "1"]
          ]) "" === St ? tt.style.removeProperty(Bt) : tt.style.setProperty(Bt, St)
      }
    }
    const Mt = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      it = ".LeftCentre",
      Wt = `${it} .CustomIcon`,
      ft = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Kt = ".InGameHeaderAndChat",
      Zt = `${Kt} > .Chat`;

    function Xt(tt) {
      const {
        classList: rt,
        style: Bt
      } = tt, kt = rt.contains("Resting") || rt.contains("AutorunHome");
      return [rt.contains("Resting"), kt, Bt.display, Bt.width, kt ? Bt.transform : "" !== Bt.transform].join("|")
    }

    function Qt(tt) {
      var rt;
      const Bt = tt.documentElement.classList,
        Yt = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        xt = null === Yt || void 0 === Yt ? void 0 : Yt.closest(".BottomMiddleElements"),
        nt = null !== xt && void 0 !== xt ? xt : tt.querySelector(".BottomMiddleElements"),
        it = tt.defaultView,
        Kt = (0, Nt.m)(tt.documentElement, "shop"),
        Zt = (0, St.v)(Bt) && !Kt;
      if (!Yt || !xt || !it || !Bt.contains("TouchHotbar") || Kt || !Zt && (!Bt.contains("TouchHotbarKeysAbove") || !0 !== (null === (rt = it.matchMedia) || void 0 === rt ? void 0 : rt.call(it, gt.f).matches)) || "hidden" === getComputedStyle(Yt).visibility) return void(nt && Ut(nt, {
        x: 0,
        y: 0
      }));
      if (Yt.closest(".InventoryOpen") || tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Xt = function(tt, rt) {
        const Bt = tt.querySelector(".JoystickZone .Joystick"),
          St = null === Bt || void 0 === Bt ? void 0 : Bt.closest(".JoystickZone");
        if (!Bt || !St) return null;
        const Nt = Bt.classList.contains("Resting"),
          gt = Nt && tt.documentElement.classList.contains(Lt.b),
          Yt = function(tt) {
            let {
              resting: rt,
              shown: Bt,
              placed: kt
            } = tt;
            return rt ? Bt ? "drawn" : "none" : Bt ? kt ? "hold" : "drawn" : "placeholder"
          }({
            resting: Nt || Bt.classList.contains("AutorunHome"),
            shown: !gt && "none" !== rt.getComputedStyle(Bt).display,
            placed: "" !== Bt.style.transform
          });
        if ("hold" === Yt || "none" === Yt) return "hold" === Yt ? "hold" : null;
        const Dt = St.getBoundingClientRect();
        if (0 === Dt.width || 0 === Dt.height) return null;
        const dt = "drawn" === Yt && (Nt || Bt.classList.contains("AutorunHome")) ? function(tt, rt) {
          const Bt = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(tt.style.transform),
            kt = parseFloat(tt.style.width);
          if (!Bt || !(kt > 0)) return null;
          const St = rt.left + Number(Bt[1]),
            Nt = rt.top + Number(Bt[2]);
          return {
            left: St,
            top: Nt,
            right: St + kt,
            bottom: Nt + kt
          }
        }(Bt, Dt) : null;
        if (dt) return dt;
        if ("drawn" === Yt) {
          var xt;
          const tt = (null !== (xt = Bt.querySelector(".JoystickBase")) && void 0 !== xt ? xt : Bt).getBoundingClientRect();
          return tt.width > 0 ? (0, kt.f)(tt) : null
        }
        const nt = parseFloat(Bt.style.width);
        if (!(nt > 0)) return null;
        const Ut = Dt.left + .15 * rt.innerWidth,
          Mt = Dt.top + .5 * rt.innerHeight;
        return {
          left: Ut,
          top: Mt,
          right: Ut + nt,
          bottom: Mt + nt
        }
      }(tt, it);
      if ("hold" === Xt) return;
      Ut(xt, {
        x: 0,
        y: 0
      });
      const Qt = (0, Nt.b)(Yt);
      if (0 === Qt.width) return;
      const wt = {
          left: Math.min(Qt.left, Qt.right - Dt),
          top: Math.min(Qt.top, Qt.bottom - Dt),
          right: Qt.right,
          bottom: Qt.bottom
        },
        ht = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Ot = ht && "hidden" !== getComputedStyle(ht).visibility ? (0, Nt.b)(ht) : null,
        jt = Ot && Ot.width > 0 && Ot.height > 0 ? [{
          left: Ot.left,
          top: Math.min(Ot.top, Ot.bottom - Dt),
          right: Math.max(Ot.right, Ot.left + Dt),
          bottom: Ot.bottom
        }] : [],
        Pt = Zt ? (0, St.B)(xt) : [],
        ct = (0, kt.p)([...tt.querySelectorAll(Mt), ...Pt]),
        bt = {
          left: 0,
          top: 0,
          right: it.innerWidth,
          bottom: it.innerHeight
        };
      if (Zt) return void Ut(xt, function(tt, rt, Bt, Nt) {
        if (!rt || !(0, kt.i)(tt, (0, kt.s)(rt, St.c), 0)) return {
          x: 0,
          y: 0
        };
        const gt = (0, St.K)(Math.floor(rt.top - St.c - tt.bottom), Nt, (rt => ({
          left: tt.left,
          top: tt.top + rt,
          right: tt.right,
          bottom: tt.bottom + rt
        })), (rt => Math.floor(rt - St.c - tt.bottom)));
        return tt.top + gt >= Bt.top ? {
          x: 0,
          y: gt
        } : {
          x: 0,
          y: 0
        }
      }(wt, Xt, bt, jt.concat(ct)));
      var mt;
      Ut(xt, function(tt, rt, Bt, St, Nt) {
        var gt, Lt, Yt;
        const Dt = rt.map((tt => {
            let {
              box: rt,
              gap: Bt
            } = tt;
            return (0, kt.s)(rt, Bt)
          })),
          dt = rt => ({
            left: tt.left + rt.x,
            top: tt.top + rt.y,
            right: tt.right + rt.x,
            bottom: tt.bottom + rt.y
          }),
          xt = (tt, rt) => !tt.some((tt => (0, kt.i)(dt(rt), tt, 0)));
        if (xt(Dt, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const nt = Dt.flatMap((rt => [{
            x: 0,
            y: rt.top - tt.bottom
          }, {
            x: 0,
            y: rt.bottom - tt.top
          }, {
            x: rt.left - tt.right,
            y: 0
          }, {
            x: rt.right - tt.left,
            y: 0
          }])).sort(((tt, rt) => Math.abs(tt.x) + Math.abs(tt.y) - (Math.abs(rt.x) + Math.abs(rt.y)))),
          Ut = tt => {
            const rt = dt(tt);
            return rt.left >= Bt.left && rt.top >= Bt.top && rt.right <= Bt.right && rt.bottom <= Bt.bottom
          },
          Mt = null !== (gt = null !== (Lt = null !== (Yt = nt.find((tt => xt(Dt, tt) && Ut(tt) && xt(St, tt) && xt(Nt, tt)))) && void 0 !== Yt ? Yt : nt.find((tt => xt(Dt, tt) && Ut(tt) && xt(St, tt)))) && void 0 !== Lt ? Lt : nt.find(Ut)) && void 0 !== gt ? gt : nt[0];
        return {
          x: Math.round(Mt.x),
          y: Math.round(Mt.y)
        }
      }(wt, (Xt ? [(mt = Xt, {
        box: mt,
        gap: St.c
      })] : []).concat((0, kt.p)(tt.querySelectorAll(Wt)).map(dt)), bt, jt, ct.concat((0, kt.p)(tt.querySelectorAll(ft)))))
    }
  },
  7950: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      f: () => Ut,
      h: () => Mt,
      i: () => Zt
    });
    var kt = Bt(69),
      St = Bt(13),
      Nt = Bt(7037),
      gt = Bt(1117),
      Lt = Bt(1357),
      Yt = Bt(1895),
      Dt = Bt(4420),
      dt = Bt(4487),
      xt = Bt(4574);
    const nt = "--touch-hotbar-ends-spare";

    function Ut(tt, rt) {
      return parseFloat(getComputedStyle(tt.documentElement).getPropertyValue(rt))
    }

    function Mt(tt) {
      var rt, Bt;
      if (Ut(tt, nt) >= 0) return "ends";
      const kt = tt.defaultView;
      return (!0 === (null === kt || void 0 === kt || null === (rt = kt.matchMedia) || void 0 === rt ? void 0 : rt.call(kt, Lt.b).matches) || !0 === (null === kt || void 0 === kt || null === (Bt = kt.matchMedia) || void 0 === Bt ? void 0 : Bt.call(kt, Lt.f).matches)) && !tt.documentElement.classList.contains(xt.m) && Ut(tt, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, it, , Wt] = xt.M, ft = new WeakMap;

    function Kt(tt) {
      var rt;
      const Bt = Nt.e.isHeld(),
        kt = (0, dt.r)(),
        Yt = null !== (rt = ft.get(kt)) && void 0 !== rt ? rt : new Map,
        Dt = function() {
          const {
            left: tt,
            right: rt
          } = St.e.get("notchSize"), {
            style: Bt,
            classList: kt
          } = document.documentElement;
          return [...(0, gt.h)(((tt, rt) => [tt, (0, Lt.i)(tt, rt), (0, Lt.u)(tt, rt)])), St.e.get("isTouchScreen"), Math.min(tt, rt), Math.max(tt, rt), Bt.getPropertyValue("--ui-size"), Bt.getPropertyValue(Wt), Bt.getPropertyValue(it), kt.contains(xt.m)].join("|")
        }(),
        Kt = Yt.get(Dt);
      if (void 0 !== Kt && ("ends" !== Kt.place || Kt.join === tt)) return Kt.place;
      const Zt = Mt(document);
      return void 0 !== Kt ? (Kt.join = tt, Bt || "bagOnly" !== Zt || (Kt.place = Zt), Kt.place) : (Bt || Number.isNaN(Ut(document, nt)) || ft.set(kt, Yt.set(Dt, {
        place: Zt,
        join: tt
      })), Zt)
    }

    function Zt() {
      const tt = (0, gt.n)(((tt, rt) => `${tt}:${(0,Lt.i)(tt,rt)?"portrait":"landscape"}`)),
        {
          left: rt,
          right: Bt
        } = (0, St.j)(["notchSize"]).notchSize,
        dt = (0, Dt.k)(),
        [nt, Ut] = (0, kt.useState)((() => Kt(dt))),
        Mt = (0, kt.useCallback)((() => {
          Nt.e.heldHudSize() || Ut(Kt(dt))
        }), [dt]);
      return (0, kt.useLayoutEffect)(Mt, [Mt, tt, rt, Bt]), (0, Yt.e)(xt.g, Mt), (0, kt.useEffect)((() => Nt.e.onRelease(Mt)), [Mt]), nt
    }
  },
  7893: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      g: () => xt,
      h: () => it
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(7888),
      gt = Bt(4574),
      Lt = Bt(7901),
      Yt = Bt(7910),
      Dt = Bt(6548);

    function dt(tt) {
      const rt = tt.getBoundingClientRect();
      return rt.width > 0 && rt.height > 0 ? (0, Nt.f)(rt) : null
    }

    function xt(tt) {
      if (tt.classList.contains("TouchInventoryKey") && tt.classList.contains("Hidden")) return null;
      const rt = tt.ownerDocument.documentElement.classList,
        Bt = tt.classList.contains("ShopKey") ? "HudHide-shop" : tt.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Bt && (rt.contains(Bt) || rt.contains("HudHide-inventory")) ? null : dt(tt)
    }

    function nt(tt) {
      const rt = dt(tt),
        Bt = tt.firstElementChild;
      if (null === rt) return null;
      const {
        x: kt,
        y: St
      } = (0, Nt.c)(rt), gt = Bt.offsetWidth / 2, Lt = Bt.offsetHeight / 2;
      return {
        left: kt - gt,
        top: St - Lt,
        right: kt + gt,
        bottom: St + Lt
      }
    }
    const Ut = `.TouchInventoryKey, .TouchSprintKey, ${gt.c}`;

    function Mt(tt, rt) {
      const Bt = rt.map((rt => {
        const Bt = tt.ownerDocument.createElement("div");
        return Bt.className = `TouchSlotProbe TouchSlot${rt}`, {
          slot: rt,
          probe: Bt
        }
      }));
      tt.append(...Bt.map((tt => {
        let {
          probe: rt
        } = tt;
        return rt
      })));
      try {
        const kt = Bt.map((tt => {
          let {
            slot: rt,
            probe: Bt
          } = tt;
          return {
            slot: rt,
            face: dt(Bt)
          }
        }));
        if (kt.every((tt => {
            let {
              face: rt
            } = tt;
            return null === rt
          }))) return null;
        const St = [...tt.querySelectorAll(":scope > .TouchKeyHit")].filter((tt => tt.classList.contains("BoostKey") || !rt.some((rt => tt.classList.contains(`TouchSlot${rt}`))))).map(nt),
          gt = [...tt.ownerDocument.querySelectorAll(Ut)].map(xt);
        return function(tt, rt) {
          const Bt = [...rt],
            kt = [],
            St = [];
          for (const {
              face: Lt,
              slot: Dt
            }
            of tt) null !== Lt && (Bt.some((tt => (0, Nt.i)(Lt, tt, Yt.e))) ? St.push(Dt) : (kt.push(Dt), Bt.push(Lt)));
          const gt = [...kt, ...St];
          return tt.map((tt => {
            let {
              slot: rt,
              face: Bt
            } = tt;
            return null === Bt ? rt : gt.shift()
          }))
        }(kt, [...St, ...gt].filter((tt => null !== tt)))
      } finally {
        for (const {
            probe: tt
          }
          of Bt) tt.remove()
      }
    }

    function it(tt, rt) {
      const [Bt, Nt] = (0, kt.useState)((() => (0, Lt.m)(tt)));
      return (0, kt.useLayoutEffect)((() => {
        var Bt;
        const kt = rt.current;
        if (!kt) return;
        const Yt = (0, Lt.m)(tt),
          dt = () => {
            const tt = Mt(kt, Yt);
            Nt((rt => {
              const Bt = null !== tt && void 0 !== tt ? tt : rt.length === Yt.length ? rt : Yt;
              return Bt.join() === rt.join() ? rt : Bt
            }))
          };
        dt(), window.addEventListener("resize", dt);
        const xt = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(dt);
        null === xt || void 0 === xt || xt.observe(null !== (Bt = kt.closest(".BottomRightElements")) && void 0 !== Bt ? Bt : kt);
        const nt = [(0, St.j)(gt.g, dt), (0, St.j)(Dt.c, dt), (0, St.j)(gt.w, dt)];
        return () => {
          window.removeEventListener("resize", dt), null === xt || void 0 === xt || xt.disconnect();
          for (const tt of nt) tt()
        }
      }), [tt, rt]), Bt.length === (0, Lt.m)(tt).length ? Bt : (0, Lt.m)(tt)
    }
  },
  7888: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Wt,
      C: () => Nt,
      c: () => St,
      e: () => Dt,
      f: () => kt,
      h: () => ft,
      i: () => it,
      j: () => nt,
      n: () => gt,
      p: () => Yt,
      q: () => Ut,
      s: () => Lt,
      v: () => dt,
      w: () => Mt,
      x: () => xt
    });
    const kt = tt => ({
      left: tt.left,
      top: tt.top,
      right: tt.right,
      bottom: tt.bottom
    });

    function St(tt) {
      return {
        x: (tt.left + tt.right) / 2,
        y: (tt.top + tt.bottom) / 2
      }
    }

    function Nt(tt) {
      return 0 === tt.length ? null : tt.reduce(((tt, rt) => ({
        left: Math.min(tt.left, rt.left),
        top: Math.min(tt.top, rt.top),
        right: Math.max(tt.right, rt.right),
        bottom: Math.max(tt.bottom, rt.bottom)
      })))
    }

    function gt(tt, rt) {
      const Bt = Math.max(0, (rt - (tt.right - tt.left)) / 2),
        kt = Math.max(0, (rt - (tt.bottom - tt.top)) / 2);
      return {
        left: tt.left - Bt,
        top: tt.top - kt,
        right: tt.right + Bt,
        bottom: tt.bottom + kt
      }
    }

    function Lt(tt, rt) {
      return {
        left: tt.left - rt,
        top: tt.top - rt,
        right: tt.right + rt,
        bottom: tt.bottom + rt
      }
    }

    function Yt(tt) {
      return Array.from(tt).flatMap((tt => {
        const rt = tt.getBoundingClientRect();
        return rt.width > 0 && rt.height > 0 ? [kt(rt)] : []
      }))
    }

    function Dt(tt, rt) {
      return rt.x >= tt.left && rt.x <= tt.right && rt.y >= tt.top && rt.y <= tt.bottom
    }

    function dt(tt, rt, Bt) {
      let kt = null,
        Nt = 1 / 0;
      for (const {
          id: St,
          box: gt
        }
        of rt) {
        const rt = (gt.right - gt.left) * (gt.bottom - gt.top);
        Dt(gt, tt) && rt < Nt && (Nt = rt, kt = St)
      }
      if (null !== kt) return kt;
      let Lt = 1 / 0;
      for (const {
          id: Yt,
          box: dt
        }
        of rt) {
        if (!Dt(gt(dt, Bt), tt)) continue;
        const rt = St(dt),
          Nt = Math.hypot(tt.x - rt.x, tt.y - rt.y);
        Nt < Lt && (Lt = Nt, kt = Yt)
      }
      return kt
    }

    function xt(tt, rt, Bt) {
      return {
        left: Bt.left,
        top: Bt.top,
        right: tt - Bt.right,
        bottom: rt - Bt.bottom
      }
    }

    function nt(tt, rt, Bt, kt) {
      const St = (tt, rt, Bt) => Math.max(Math.min(rt, 0), Math.min(Math.max(Bt, 0), tt));
      return {
        x: St(rt, kt.left - tt.left, kt.right - tt.right),
        y: St(Bt, kt.top - tt.top, kt.bottom - tt.bottom)
      }
    }

    function Ut(tt, rt, Bt, kt, St) {
      const Nt = tt.dx * kt + rt,
        gt = tt.dy * St + Bt,
        Lt = tt => Math.max(-1, Math.min(1, tt));
      return {
        dx: Lt(Nt / kt),
        dy: Lt(gt / St)
      }
    }

    function Mt(tt, rt, Bt, kt) {
      return rt <= 0 || Bt <= 0 ? 1 : Math.max(.05, Math.min(1, tt / rt, kt / Bt))
    }

    function it(tt, rt, Bt) {
      return Math.min(tt.right, rt.right) - Math.max(tt.left, rt.left) > Bt && Math.min(tt.bottom, rt.bottom) - Math.max(tt.top, rt.top) > Bt
    }

    function Wt(tt, rt) {
      const Bt = (tt, rt, Bt, kt) => rt - tt > kt - Bt ? Bt - tt > rt - kt ? kt - rt : Bt - tt : tt < Bt ? Bt - tt : rt > kt ? kt - rt : 0;
      return {
        x: Bt(tt.left, tt.right, rt.left, rt.right),
        y: Bt(tt.top, tt.bottom, rt.top, rt.bottom)
      }
    }

    function ft(tt, rt, Bt) {
      return it(tt, {
        left: 0,
        top: 0,
        right: rt,
        bottom: Bt
      }, 0)
    }
  },
  7913: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => ft,
      E: () => Wt,
      H: () => it,
      e: () => xt,
      i: () => Pt,
      j: () => jt,
      n: () => nt,
      o: () => Kt,
      p: () => Mt,
      q: () => Ot,
      u: () => bt,
      y: () => ct,
      z: () => Ut
    });
    var kt = Bt(7888),
      St = Bt(4487);
    const Nt = {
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
        ...Object.fromEntries(St.O.map((tt => [tt, "menu"])))
      },
      gt = {
        ...Nt,
        ...Object.fromEntries(St.cb.map((tt => [tt, "menuRow"])))
      },
      Lt = ["menuRow", "menuChat", "social"],
      Yt = St.E.filter((tt => !Lt.includes(tt))),
      Dt = Yt.filter((tt => !(0, St.Y)(tt, !0) && "chat" !== tt && "quickChat" !== tt)).flatMap((tt => "menu" === tt ? ["menuRow", ...St.cb] : [tt])),
      dt = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = rt ? gt : Nt;
        return (rt ? Dt : Yt).filter((rt => Bt[rt] === tt))
      },
      xt = new Set(dt("cluster")),
      nt = new Set(dt("inventory")),
      Ut = tt => "inventory" === tt || nt.has(tt),
      Mt = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = (rt ? gt : Nt)[tt];
        return void 0 === Bt ? [] : [Bt, ...Mt(Bt, rt)]
      },
      it = function(tt) {
        return [tt, ...Mt(tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      Wt = (tt, rt, Bt) => "bag" === tt && rt ? Bt("inventory") ? ["inventory"] : Bt("shop") ? [tt, "shop"] : [tt] : [tt],
      ft = (tt, rt, Bt, St) => {
        const Nt = tt => {
          const Nt = rt[tt],
            {
              x: gt,
              y: Lt
            } = Nt && St(tt) ? (0, kt.A)(Nt, Bt) : {
              x: 0,
              y: 0
            };
          return Nt && {
            left: Nt.left + gt,
            top: Nt.top + Lt,
            right: Nt.right + gt,
            bottom: Nt.bottom + Lt
          }
        };
        return tt.flatMap((tt => {
          const gt = rt[tt];
          if ("inventory" !== tt || !gt || gt.right - gt.left <= Bt.right - Bt.left && gt.bottom - gt.top <= Bt.bottom - Bt.top) return [tt];
          const [Lt, Yt] = [Nt("shop"), Nt("bag")];
          return Lt && Yt && !(0, kt.i)(Lt, Yt, 0) ? ["shop", "bag"].filter(St) : [tt]
        }))
      },
      Kt = new Map([
        ["cluster", xt],
        ["inventory", nt]
      ]),
      Zt = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: tt,
          label: `hudLayout:${tt}`,
          ...St.D[tt],
          parent: (rt ? gt : Nt)[tt]
        }
      },
      Xt = ["cluster"],
      Qt = tt => {
        const rt = tt ? gt : Nt,
          Bt = rt => [rt, ...dt(rt, tt).flatMap(Bt)],
          kt = [...Xt, ...(tt ? Dt : Yt).filter((tt => !Xt.includes(tt) && !rt[tt]))];
        return kt.flatMap(Bt).map((rt => Zt(rt, tt)))
      },
      wt = Qt(!1),
      ht = Qt(!0),
      Ot = tt => tt ? ht : wt,
      jt = Object.fromEntries(St.E.map((tt => [tt, Zt(tt)]))),
      Pt = "data-hud-el";

    function ct(tt, rt, Bt, kt) {
      const St = Bt(function(tt, rt) {
          return "attack" !== tt || rt ? jt[tt].label : "hudLayout:attackContext"
        }(tt, rt)),
        Nt = kt[tt];
      return Nt ? Bt("hudLayout:slotWithKey", {
        slot: St,
        key: Nt
      }) : St
    }

    function bt(tt, rt, Bt, kt) {
      return tt.map((tt => ct(tt, rt, Bt, kt))).join(", ")
    }
  },
  7901: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      g: () => St,
      j: () => kt,
      m: () => Nt,
      n: () => xt,
      r: () => Yt,
      v: () => dt,
      w: () => Dt,
      z: () => Lt
    });
    const kt = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      St = {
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

    function Nt(tt) {
      return tt ? ["X"] : ["P", "X"]
    }
    const gt = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function Lt(tt) {
      const rt = tt.querySelector(".InGameUi .TouchComponentsButtons");
      if (!rt) return gt;
      const Bt = {},
        St = {};
      for (const gt of kt) {
        const tt = rt.querySelector(`.TouchSlot${gt} > .TouchKey`);
        if (tt) {
          var Nt, Lt;
          Bt[gt] = tt.cloneNode(!0);
          const rt = (null !== (Nt = null === (Lt = tt.querySelector(".TouchKeyLabel")) || void 0 === Lt ? void 0 : Lt.textContent) && void 0 !== Nt ? Nt : "").split(/\s+/).filter((tt => !/[\d\xd7]/.test(tt))).join(" ");
          rt && (St[gt] = rt)
        }
      }
      const Yt = rt => {
          const Bt = tt.querySelector(`.InGameUi ${rt}`);
          return null !== Bt && !Bt.classList.contains("Hidden")
        },
        Dt = [...tt.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((tt => tt.cloneNode(!0)));
      return {
        faces: Object.keys(Bt).length > 0 ? Bt : null,
        names: St,
        shop: Yt(".TouchInventoryKey.ShopKey"),
        bag: Yt(".TouchInventoryKey.BagKey"),
        sprint: Yt(".TouchSprintHit"),
        items: Dt.length > 0 ? Dt : null
      }
    }

    function Yt(tt, rt) {
      const {
        faces: Bt
      } = tt;
      return null === Bt || kt.some((tt => St[tt] === rt && void 0 !== Bt[tt]))
    }

    function Dt(tt, rt) {
      const Bt = {};
      for (const kt of [...Nt(rt), "G"]) {
        const rt = tt.names[kt];
        rt && (Bt[St[kt]] = rt)
      }
      return Bt
    }

    function dt(tt, rt) {
      const {
        faces: Bt
      } = tt;
      if (null === Bt) return [];
      const kt = new Set(Object.keys(Bt).map((tt => St[tt])));
      return Nt(rt).filter((tt => !kt.has(St[tt])))
    }

    function xt(tt, rt) {
      tt.replaceChildren(...[...rt.childNodes].map((tt => tt.cloneNode(!0))))
    }
  },
  7910: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      g: () => dt
    });
    var kt = Bt(7888),
      St = Bt(7913),
      Nt = Bt(4487),
      gt = Bt(4562);
    const Lt = 2,
      Yt = new Set(["effects"]),
      Dt = (tt, rt, Bt, kt) => {
        const Lt = (0, St.p)(rt, kt).includes(tt) ? tt : (0, St.p)(tt, kt).includes(rt) ? rt : null;
        if (null === Lt || "joystick" === Lt || "chat" === Lt) return !1;
        const Yt = Lt === tt ? rt : tt;
        if ((0, Nt.ab)(Lt)) return (0, gt.A)(Yt, Bt.hudElements[Yt], kt);
        if ("hotbar" !== Lt || !(0, St.z)(Yt)) return !0;
        if ((0, Nt.U)(Bt.hudElements[Yt]) || (0, Nt.U)(Bt.hudElements.inventory)) return !1;
        return !(Bt.hudLocked.includes(Yt) || Bt.hudLocked.includes("inventory")) || (0, Nt.T)(Bt.hudElements.hotbar)
      };

    function dt(tt, rt, Bt) {
      let gt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const dt = tt => (0, St.H)(tt, gt).some((tt => (0, Nt.z)(Bt.hudElements, tt)));
      if (dt(tt) || Yt.has(tt)) return [];
      const xt = tt => {
          var rt, kt;
          return "shop" === tt && 1 !== (null !== (rt = null === (kt = Bt.hudElements.bag) || void 0 === kt ? void 0 : kt[2]) && void 0 !== rt ? rt : 1) || (0, St.H)(tt, gt).some((tt => void 0 !== Bt.hudElements[tt]))
        },
        nt = St.o.get(tt),
        Ut = rt.filter((rt => {
          let {
            id: Bt
          } = rt;
          return nt ? nt.has(Bt) && !dt(Bt) : Bt === tt
        })),
        Mt = new Set;
      for (const St of rt) St.id === tt || null !== nt && void 0 !== nt && nt.has(St.id) || Mt.has(St.id) || dt(St.id) || Yt.has(St.id) || Ut.some((tt => {
        let {
          id: rt,
          box: Nt
        } = tt;
        return !Dt(rt, St.id, Bt, gt) && (xt(rt) || xt(St.id)) && (0, kt.i)(Nt, St.box, Lt)
      })) && Mt.add(St.id);
      return [...Mt]
    }
  },
  7846: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);