export const id = 107;
export const ids = [107];
export const modules = {
  13056: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      f: () => dk,
      j: () => ek,
      l: () => jk
    });
    var Qk = Gk(6873),
      hk = Gk(13012),
      ck = Gk(4408);
    const xk = [{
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
      Hk = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Jk(kk) {
      return xk.find((mk => kk.matches(mk.key)))
    }

    function dk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = Jk(kk)) || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : null
    }

    function Zk(kk) {
      const mk = kk.getBoundingClientRect(),
        Gk = function(kk) {
          var mk;
          const Gk = Jk(kk),
            Qk = null === (mk = kk.parentElement) || void 0 === mk ? void 0 : mk.style;
          return Gk && Qk ? {
            x: parseFloat(Qk.getPropertyValue(Gk.x)) || 0,
            y: parseFloat(Qk.getPropertyValue(Gk.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(kk);
      return {
        left: mk.left - Gk.x,
        top: mk.top - Gk.y,
        right: mk.right - Gk.x,
        bottom: mk.bottom - Gk.y,
        width: mk.width,
        height: mk.height,
        move: Gk
      }
    }

    function jk(kk, mk) {
      return kk.classList.contains((0, ck.x)(mk))
    }

    function Mk(kk, mk) {
      return ["hotbar", "inventory", mk].some((mk => kk.classList.contains((0, ck.x)(mk)) || "" !== kk.style.getPropertyValue((0, ck.B)(mk))))
    }

    function nk(kk) {
      return Math.abs(kk) < 1 ? 0 : Math.round(kk)
    }

    function ek(kk) {
      var mk, Gk;
      let ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
        var mk;
        const Gk = kk.defaultView;
        if (!Gk || !kk.body) return null;
        let Qk = Xk.get(kk);
        null !== (mk = Qk) && void 0 !== mk && mk.isConnected || (Qk = kk.createElement("div"), Qk.setAttribute("aria-hidden", "true"), Qk.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", kk.body.appendChild(Qk), Xk.set(kk, Qk));
        const hk = Qk.getBoundingClientRect();
        if (hk.width <= 0 || hk.height <= 0) return null;
        return {
          top: hk.top,
          right: Gk.innerWidth - hk.right,
          bottom: Gk.innerHeight - hk.bottom,
          left: hk.left
        }
      }(kk);
      const Jk = kk.querySelector(Hk),
        dk = kk.defaultView;
      if (!Jk || !dk || null === ck || Jk.classList.contains("InventoryOpen") || Jk.closest(".TouchInventoryOpen") || Jk.querySelector("[data-pressing]")) return;
      const ek = Qk.e.heldHudSize(),
        Uk = (0, hk.H)(null !== (mk = null === ek || void 0 === ek ? void 0 : ek.width) && void 0 !== mk ? mk : dk.innerWidth, null !== (Gk = null === ek || void 0 === ek ? void 0 : ek.height) && void 0 !== Gk ? Gk : dk.innerHeight, ck),
        gk = xk.map((mk => {
          var Gk;
          const Qk = Jk.querySelector(mk.key),
            hk = Qk ? Zk(Qk) : null;
          return {
            vars: mk,
            was: null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.move) && void 0 !== Gk ? Gk : {
              x: 0,
              y: 0
            },
            box: hk && hk.width > 0 && hk.height > 0 ? hk : null,
            placed: Mk(kk.documentElement, mk.id),
            ownMove: jk(kk.documentElement, mk.id)
          }
        })),
        [lk, pk] = gk,
        qk = lk.box && pk.box && !lk.ownMove && !pk.ownMove && (lk.placed || pk.placed) && lk.box.left < pk.box.right && pk.box.left < lk.box.right ? (0, hk.N)([lk.box, pk.box]) : null;
      for (const {
          vars: Qk,
          was: xk,
          box: Hk,
          placed: Zk
        }
        of gk) {
        let kk = {
          x: 0,
          y: 0
        };
        if (Zk && !Hk) continue;
        const mk = null !== qk && void 0 !== qk ? qk : Zk ? Hk : null;
        if (mk) {
          const Gk = (0, hk.L)(mk, Uk);
          kk = {
            x: nk(Gk.x),
            y: nk(Gk.y)
          }
        }
        kk.x === xk.x && kk.y === xk.y || (0 === kk.x && 0 === kk.y ? (Jk.style.removeProperty(Qk.x), Jk.style.removeProperty(Qk.y), Qk.on && Jk.style.removeProperty(Qk.on)) : (Jk.style.setProperty(Qk.x, `${kk.x}px`), Jk.style.setProperty(Qk.y, `${kk.y}px`), Qk.on && Jk.style.setProperty(Qk.on, "1")))
      }
    }
    const Xk = new WeakMap
  },
  13044: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => nk,
      B: () => dk,
      F: () => ek,
      I: () => Pk,
      J: () => Lk,
      M: () => Zk,
      b: () => hk,
      f: () => ck,
      h: () => Uk,
      i: () => Hk,
      l: () => xk,
      p: () => qk,
      q: () => jk,
      r: () => Rk,
      v: () => Jk,
      y: () => pk,
      z: () => Xk
    });
    var Qk = Gk(13048);
    const hk = 6,
      ck = 4,
      xk = ["HudMove-inventory", "HudLocked-inventory"],
      Hk = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Jk(kk) {
      return kk.contains("TouchHotbar") && !kk.contains("TouchHotbarKeysAbove") && !xk.some((mk => kk.contains(mk)))
    }

    function dk(kk) {
      let {
        left: mk,
        right: Gk,
        height: Qk,
        rowTop: xk,
        besideBottom: Hk,
        obstacles: Jk
      } = kk;
      const dk = Jk.filter((kk => kk.left < Gk + hk && kk.right > mk - hk));
      let Zk = Hk;
      for (let hk = 0; hk <= dk.length; hk++) {
        const kk = dk.filter((kk => kk.top < Zk + ck && kk.bottom > Zk - Qk - ck));
        if (0 === kk.length) break;
        Zk = Math.min(...kk.map((kk => kk.top))) - ck
      }
      return Zk === Hk ? null : Math.ceil(xk - Zk)
    }

    function Zk(kk) {
      let {
        start: mk,
        end: Gk,
        width: Qk,
        zoneRight: ck
      } = kk;
      const xk = Math.max(0, Math.floor(Gk - mk - Qk));
      return null === ck ? 0 : Math.min(xk, Math.max(0, Math.ceil(ck + hk - mk)))
    }

    function jk(kk) {
      var mk;
      const Gk = kk.querySelector(".JoystickZone"),
        Qk = null === Gk || void 0 === Gk ? void 0 : Gk.getBoundingClientRect();
      if (!Gk || !Qk || 0 === Qk.width) return null;
      const hk = null === (mk = Gk.parentElement) || void 0 === mk ? void 0 : mk.getBoundingClientRect();
      return hk && hk.width > 0 ? Math.min(Qk.right, hk.left + hk.width * Mk) : Qk.right
    }
    const Mk = .35;

    function nk(kk) {
      return Array.from(kk.children).filter((kk => !kk.classList.contains("HotBarRow")))
    }

    function ek(kk, mk, Gk, Qk) {
      let hk = kk;
      for (let ck = 0; ck < mk.length; ck++) {
        const kk = Gk(hk),
          ck = mk.filter((mk => mk.left < kk.right && mk.right > kk.left && mk.top < kk.bottom && mk.bottom > kk.top));
        if (0 === ck.length) break;
        hk = Qk(Math.min(...ck.map((kk => kk.top))))
      }
      return hk
    }

    function Xk(kk) {
      return function(kk) {
        const mk = [],
          Gk = (kk, Qk) => {
            const hk = kk.getBoundingClientRect();
            if (hk.width > 0 && hk.height > 0) mk.push(kk);
            else if (Qk < 2)
              for (const mk of Array.from(kk.children)) Gk(mk, Qk + 1)
          };
        for (const Qk of kk) Gk(Qk, 0);
        return mk
      }(nk(kk).flatMap((kk => kk.classList.contains("AuraBarWrapper") ? [] : kk.classList.contains("BottomScreenStatBarList") ? Array.from(kk.children) : [kk]))).filter((kk => !kk.matches(Uk)))
    }
    const Uk = "[data-over-keys]",
      gk = 8;

    function lk(kk, mk, Gk) {
      const Qk = (kk.top + kk.bottom) / 2;
      let hk = kk.bottom;
      for (let xk = 0; xk <= mk.length; xk++) {
        const Gk = hk - (kk.bottom - kk.top),
          ck = mk.filter((mk => mk.left < kk.right && mk.right > kk.left && mk.top < hk + gk && mk.bottom > Gk));
        if (0 === ck.length) break;
        const xk = ck.reduce(((kk, mk) => mk.top < kk.top ? mk : kk));
        if (xk.top < Qk && xk.bottom < kk.bottom) return 0;
        hk = xk.top - gk
      }
      const ck = Math.ceil(kk.bottom - hk);
      return kk.top - ck < Gk ? 0 : ck
    }

    function pk(kk) {
      const mk = kk.querySelector(".BottomMiddleElements"),
        Gk = mk ? Array.from(mk.querySelectorAll(Uk)) : [];
      if (0 === Gk.length || kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const hk = Array.from(kk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Qk.g).filter((kk => null !== kk));
      for (const Qk of Gk) {
        const kk = Qk.getBoundingClientRect(),
          mk = parseFloat(Qk.style.getPropertyValue("--over-keys-lift")) || 0,
          Gk = kk.width > 0 ? lk({
            left: kk.left,
            top: kk.top + mk,
            right: kk.right,
            bottom: kk.bottom + mk
          }, hk, 0) : 0;
        Gk !== mk && (0 === Gk ? Qk.style.removeProperty("--over-keys-lift") : Qk.style.setProperty("--over-keys-lift", `${Gk}px`))
      }
    }

    function qk(kk, mk) {
      var Gk;
      const Qk = null === (Gk = kk.querySelector(":scope > .AuraBarWrapper")) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect();
      return (Qk && Qk.height > 0 ? Qk.top : mk) - ck
    }
    const Ck = ".BottomScreenMessage, [data-passing-over-row]";

    function Rk(kk, mk, Gk, Qk, hk) {
      const ck = kk => kk.map((kk => kk.getBoundingClientRect())),
        xk = dk({
          ...Gk,
          obstacles: ck(Gk.obstacles.filter((kk => !kk.matches(Ck))))
        }),
        Hk = mk.ownerDocument.defaultView,
        Jk = `${null===Hk||void 0===Hk?void 0:Hk.innerWidth}x${null===Hk||void 0===Hk?void 0:Hk.innerHeight}:${Qk}:${Math.round(Gk.rowTop)}`,
        Zk = kk.get(mk),
        jk = (null === Zk || void 0 === Zk ? void 0 : Zk.at) === Jk ? (Mk = Zk.rise, nk = xk, null === Mk ? nk : null === nk ? Mk : Math.max(Mk, nk)) : xk;
      var Mk, nk;
      const ek = dk({
        ...Gk,
        besideBottom: null === jk ? Gk.besideBottom : Gk.rowTop - jk,
        obstacles: ck(Gk.obstacles)
      });
      return hk && kk.set(mk, {
        at: Jk,
        rise: jk
      }), null !== ek && void 0 !== ek ? ek : jk
    }

    function Pk(kk, mk, Gk, Qk) {
      var hk;
      return (null === mk || void 0 === mk ? void 0 : mk.shift) !== Gk.shift && kk.style.setProperty(Qk.shift, `${Gk.shift}px`), (null === mk || void 0 === mk ? void 0 : mk.rise) !== Gk.rise && Lk(kk, Qk.riseClass, Qk.rise, Gk.rise), (null !== (hk = null === mk || void 0 === mk ? void 0 : mk.shift) && void 0 !== hk ? hk : 0) !== Gk.shift
    }

    function Lk(kk, mk, Gk, Qk) {
      kk.classList.toggle(mk, null !== Qk), null === Qk ? kk.style.removeProperty(Gk) : kk.style.setProperty(Gk, `${Qk}px`)
    }
  },
  13041: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk
    });
    var Qk = Gk(13044),
      hk = Gk(4408),
      ck = Gk(1347),
      xk = Gk(13056);
    const Hk = new WeakMap,
      Jk = new WeakMap,
      dk = new WeakMap,
      Zk = 1.9;

    function jk(kk) {
      Mk(kk) && Mk(kk)
    }

    function Mk(kk) {
      var mk, Gk, jk;
      const Mk = kk.documentElement,
        nk = Mk.classList;
      if (!nk.contains("TouchHotbar") || !nk.contains("TouchHotbarKeysAbove") || Qk.l.some((kk => nk.contains(kk))) || !1 !== (null === (mk = kk.defaultView) || void 0 === mk || null === (Gk = mk.matchMedia) || void 0 === Gk ? void 0 : Gk.call(mk, ck.f).matches)) return !1;
      const ek = kk.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Xk = null === ek || void 0 === ek ? void 0 : ek.closest(".BottomMiddleElements"),
        Uk = null === ek || void 0 === ek ? void 0 : ek.parentElement,
        gk = null === Uk || void 0 === Uk ? void 0 : Uk.querySelector(".HotBarGameItemsContainer");
      if (!ek || !Xk || !Uk || !gk || Xk.classList.contains("TouchInventoryOpen") || ek.querySelector("[data-pressing]")) return !1;
      const lk = function(kk, mk) {
          const Gk = kk.getBoundingClientRect();
          if (0 === Gk.width) return null;
          const Qk = [Gk, ...Array.from(kk.children).filter((kk => {
            const Gk = (0, xk.f)(kk);
            return null !== Gk && !(0, xk.l)(mk, Gk)
          })).map((kk => (0, xk.c)(kk))).filter((kk => kk.width > 0))];
          return {
            left: Math.min(...Qk.map((kk => kk.left))),
            top: Math.min(...Qk.map((kk => kk.top))),
            right: Math.max(...Qk.map((kk => kk.right))),
            bottom: Math.max(...Qk.map((kk => kk.bottom)))
          }
        }(ek, Mk),
        pk = Jk.get(Xk),
        qk = {
          shift: 0,
          rise: null
        };
      let Ck = 0;
      if (lk) {
        var Rk;
        const mk = gk.getBoundingClientRect(),
          Gk = lk.right - lk.left,
          ck = lk.bottom - lk.top;
        qk.shift = (0, Qk.M)({
          start: mk.left,
          end: mk.right,
          width: Gk,
          zoneRight: (0, Qk.q)(kk)
        });
        const Jk = Uk.getBoundingClientRect().top,
          dk = (0, Qk.p)(Xk, Jk),
          jk = (0, Qk.z)(Xk).filter((kk => !kk.classList.contains("BottomScreenMessage"))),
          nk = mk.left + qk.shift;
        if (qk.rise = (0, Qk.r)(Hk, Xk, {
            left: nk,
            right: nk + Gk,
            height: ck,
            rowTop: Jk,
            besideBottom: dk,
            obstacles: jk
          }, `${Math.round(mk.left)}+${qk.shift}:${Math.round(Gk)}x${Math.round(ck)}`, (null !== (Rk = null === pk || void 0 === pk ? void 0 : pk.shift) && void 0 !== Rk ? Rk : 0) === qk.shift), (0, xk.l)(Mk, "shop") || (0, xk.l)(Mk, "bag")) {
          const mk = Zk * (0, hk.I)(kk),
            Gk = null !== qk.rise ? Jk - qk.rise : Jk - Qk.f - (ek.classList.contains("NoAuraBar") ? 0 : mk);
          Ck = Math.round(Jk - Qk.f - mk - Gk)
        }
      }
      return Jk.set(Xk, qk), (null !== (jk = dk.get(Xk)) && void 0 !== jk ? jk : 0) !== Ck && (0 === Ck ? Xk.style.removeProperty("--touch-keys-above-moved-drop") : Xk.style.setProperty("--touch-keys-above-moved-drop", `${Ck}px`), dk.set(Xk, Ck)), (0, Qk.I)(Xk, pk, qk, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  13060: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Rk
    });
    var Qk = Gk(13012),
      hk = Gk(13048),
      ck = Gk(1347),
      xk = Gk(13044),
      Hk = Gk(13056);
    const Jk = 6;
    var dk = Gk(13041);
    const Zk = 8,
      jk = 10,
      Mk = 6.5;

    function nk(kk) {
      var mk, Gk, Qk, ck;
      const Hk = kk.querySelector(".BottomMiddleElements"),
        Jk = null === Hk || void 0 === Hk || null === (mk = Hk.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === mk ? void 0 : mk.getBoundingClientRect();
      if (!Hk || !Jk || 0 === Jk.width || Hk.classList.contains("TouchInventoryOpen")) return;
      const dk = null === (Gk = Hk.querySelector(":scope > .AuraBarWrapper")) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect(),
        nk = parseFloat(null !== (Qk = null === (ck = kk.defaultView) || void 0 === ck ? void 0 : ck.getComputedStyle(kk.documentElement).fontSize) && void 0 !== Qk ? Qk : "") || 16,
        ek = [...(0, xk.z)(Hk), ...Array.from(Hk.querySelectorAll(xk.h)), ...Array.from(Hk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((kk => kk.classList.contains("TouchInventoryKey") ? (0, hk.g)(kk) : kk.getBoundingClientRect())).filter((kk => null !== kk && kk.right > kk.left && kk.bottom > kk.top)),
        Xk = dk && dk.height > 0 ? null : function(kk) {
          let {
            slotsLeft: mk,
            slotsRight: Gk,
            slotsTop: Qk,
            reach: hk,
            minRoom: ck,
            boxes: xk
          } = kk, Hk = Gk + Zk;
          for (const dk of xk) dk.left < Gk && dk.right > mk && dk.top < Qk && dk.bottom > Qk - hk && (Hk = Math.min(Hk, dk.left));
          const Jk = Math.floor(Hk - Zk - mk);
          return Jk >= ck ? Jk : null
        }({
          slotsLeft: Jk.left,
          slotsRight: Jk.right,
          slotsTop: Jk.top,
          reach: Mk * nk,
          minRoom: jk * nk,
          boxes: ek
        }),
        Uk = null === Xk ? "" : `${Xk}px`;
      Hk.style.getPropertyValue("--selected-name-room") !== Uk && (0, xk.J)(Hk, "NameOverSlots", "--selected-name-room", Xk)
    }
    var ek = Gk(13062);

    function Xk(kk) {
      var mk, Gk, Qk, hk;
      let ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mk => (0, xk.B)({
        ...kk,
        ...mk
      });
      if (kk.shopMoved) return {
        overSlots: !0,
        shift: (0, xk.M)({
          start: kk.slotsLeft,
          end: kk.slotsRight,
          width: kk.width,
          zoneRight: kk.zoneRight
        }),
        rise: null
      };
      const Hk = null !== (mk = kk.endLift) && void 0 !== mk ? mk : 0,
        Jk = Math.min(null !== (Gk = kk.roomWidth) && void 0 !== Gk ? Gk : kk.width, kk.width),
        dk = Math.min(null !== (Qk = kk.roomHeight) && void 0 !== Qk ? Qk : kk.height, kk.height),
        Zk = Hk > 0 || Jk !== kk.width || dk !== kk.height,
        jk = {
          left: kk.endRight - Jk,
          right: kk.endRight,
          height: dk,
          besideBottom: kk.endBottom,
          judge: Zk
        },
        Mk = function(kk, mk, Gk, Qk) {
          const hk = xk.b;
          return lk(kk, mk, Gk, Qk, kk.touchKeys, hk, (kk => ({
            left: mk.left - hk,
            top: kk - mk.height - hk,
            right: mk.right + hk,
            bottom: kk + hk
          })))
        }(kk, jk, ck(jk), ck);
      if (!Zk) return {
        overSlots: !1,
        shift: 0,
        rise: Uk(kk, gk(kk, jk, Mk, ck))
      };
      const nk = kk.endBottom - Hk,
        ek = null === Mk ? nk : Math.min(nk, kk.rowTop - Mk),
        Xk = {
          left: kk.endRight - kk.width,
          right: kk.endRight,
          height: kk.height,
          besideBottom: ek
        },
        pk = ek === nk ? ck(Xk) : null !== (hk = ck(Xk)) && void 0 !== hk ? hk : Math.ceil(kk.rowTop - ek);
      return {
        overSlots: !1,
        shift: 0,
        rise: Uk(kk, gk(kk, Xk, pk, ck))
      }
    }

    function Uk(kk, mk) {
      return null === mk ? null : Math.min(mk, Math.max(0, Math.floor(kk.rowTop - kk.height)))
    }

    function gk(kk, mk, Gk, Qk) {
      var hk;
      const ck = mk.right - Math.max(kk.width, pk);
      return lk(kk, mk, Gk, Qk, null !== (hk = kk.keyFaces) && void 0 !== hk ? hk : [], xk.f, (Gk => ({
        left: ck,
        top: Gk - Math.max(kk.height, pk),
        right: mk.right,
        bottom: Gk
      })))
    }

    function lk(kk, mk, Gk, Qk, hk, ck, Hk) {
      return (0, xk.F)(Gk, hk, (Gk => Hk(null === Gk ? mk.besideBottom : kk.rowTop - Gk)), (Gk => {
        var hk;
        const xk = Gk - ck;
        return null !== (hk = Qk({
          ...mk,
          besideBottom: xk,
          judge: !0
        })) && void 0 !== hk ? hk : Math.ceil(kk.rowTop - xk)
      }))
    }
    const pk = 36,
      qk = new WeakMap,
      Ck = new WeakMap;

    function Rk(kk) {
      let {
        inGame: mk = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Pk(kk) && Pk(kk), (0, dk.b)(kk), (0, ek.n)(kk), mk && (0, Hk.j)(kk), (0, xk.y)(kk), nk(kk)
    }

    function Pk(kk) {
      var mk, Gk;
      const hk = kk.documentElement.classList,
        dk = (0, Hk.l)(kk.documentElement, "shop"),
        Zk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        jk = null === Zk || void 0 === Zk ? void 0 : Zk.parentElement,
        Mk = null === Zk || void 0 === Zk ? void 0 : Zk.closest(".BottomMiddleElements"),
        nk = null === Mk || void 0 === Mk ? void 0 : Mk.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Zk || !jk || !Mk || !nk || Mk.classList.contains("TouchInventoryOpen")) return !1;
      const ek = qk.get(Mk);
      if (function(kk, mk) {
          var Gk;
          return !(!kk.contains("TouchHotbar") || !kk.contains("TouchHotbarBagOnly")) && (xk.l.some((mk => kk.contains(mk))) || kk.contains("HudMove-shop") && !0 === (null === mk || void 0 === mk || null === (Gk = mk.matchMedia) || void 0 === Gk ? void 0 : Gk.call(mk, ck.f).matches))
        }(hk, kk.defaultView)) return Lk(Mk, ek, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, xk.v)(hk) || dk && (null === (mk = kk.defaultView) || void 0 === mk || null === (Gk = mk.matchMedia) || void 0 === Gk || !Gk.call(mk, ck.b).matches)) return !1;
      const Uk = Zk.getBoundingClientRect(),
        gk = function(kk) {
          const mk = kk.querySelector(".BagKey"),
            Gk = mk.offsetHeight;
          if (0 === Gk) return null;
          const Qk = kk.getBoundingClientRect(),
            hk = Math.max(0, mk.getBoundingClientRect().height - Gk);
          return {
            right: Qk.right,
            bottom: Qk.bottom - Gk - Jk,
            lift: hk
          }
        }(jk);
      if (0 === Uk.width || null === gk) return !1;
      const lk = nk.getBoundingClientRect(),
        pk = jk.getBoundingClientRect().top,
        Rk = (0, xk.z)(Mk),
        Pk = Xk({
          slotsLeft: lk.left,
          slotsRight: lk.right,
          width: Uk.width,
          height: Uk.height,
          roomWidth: Zk.offsetWidth || Uk.width,
          roomHeight: Zk.offsetHeight || Uk.height,
          zoneRight: (0, xk.q)(kk),
          rowTop: pk,
          obstacles: [],
          endRight: gk.right,
          endBottom: gk.bottom,
          endLift: gk.lift,
          touchKeys: (0, Qk.v)(kk.querySelectorAll(Ik)),
          keyFaces: ik(kk),
          shopMoved: dk
        }, (kk => {
          var mk, Gk;
          return (0, xk.r)(Ck, Mk, {
            ...kk,
            rowTop: pk,
            obstacles: Rk
          }, `end ${Math.round(gk.bottom-kk.besideBottom)}:${Math.round(kk.right-kk.left)}x${Math.round(kk.height)}`, !(null !== (mk = kk.judge) && void 0 !== mk && mk) && !(null !== (Gk = null === ek || void 0 === ek ? void 0 : ek.overSlots) && void 0 !== Gk && Gk))
        }));
      return Lk(Mk, ek, Pk)
    }

    function Lk(kk, mk, Gk) {
      var Qk;
      qk.set(kk, Gk), (null === mk || void 0 === mk ? void 0 : mk.overSlots) !== Gk.overSlots && kk.classList.toggle("ShopOverSlots", Gk.overSlots);
      return (0, xk.I)(kk, mk, Gk, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Qk = null === mk || void 0 === mk ? void 0 : mk.overSlots) && void 0 !== Qk && Qk) !== Gk.overSlots
    }

    function ik(kk) {
      return Array.from(kk.querySelectorAll(Ik)).flatMap((kk => {
        const mk = kk.firstElementChild ? (0, hk.e)(kk) : null;
        return mk && mk.right > mk.left && mk.bottom > mk.top ? [mk] : []
      }))
    }
    const Ik = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  13062: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => lk,
      f: () => pk,
      j: () => Xk,
      k: () => Uk,
      n: () => Ck,
      q: () => qk
    });
    var Qk = Gk(13012),
      hk = Gk(13044),
      ck = Gk(13056),
      xk = Gk(1347),
      Hk = Gk(6853),
      Jk = Gk(7614);
    const dk = 36;

    function Zk(kk) {
      return {
        box: kk,
        gap: Jk.c.minGap
      }
    }
    const jk = new WeakMap,
      Mk = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function nk(kk, mk) {
      var Gk;
      const Qk = `${mk.x},${mk.y}`;
      if ((null !== (Gk = jk.get(kk)) && void 0 !== Gk ? Gk : "0,0") !== Qk) {
        jk.set(kk, Qk);
        for (const [Gk, hk] of [
            [Mk[0], 0 === mk.x ? "" : `${mk.x}px`],
            [Mk[1], 0 === mk.y ? "" : `${mk.y}px`],
            [Mk[2], "0,0" === Qk ? "" : "1"]
          ]) "" === hk ? kk.style.removeProperty(Gk) : kk.style.setProperty(Gk, hk)
      }
    }
    const ek = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Xk = ".LeftCentre",
      Uk = `${Xk} .CustomIcon`,
      gk = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      lk = ".InGameHeaderAndChat",
      pk = `${lk} > .Chat`;

    function qk(kk) {
      const {
        classList: mk,
        style: Gk
      } = kk, Qk = mk.contains("Resting") || mk.contains("AutorunHome");
      return [mk.contains("Resting"), Qk, Gk.display, Gk.width, Qk ? Gk.transform : "" !== Gk.transform].join("|")
    }

    function Ck(kk) {
      var mk;
      const Gk = kk.documentElement.classList,
        Jk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        jk = null === Jk || void 0 === Jk ? void 0 : Jk.closest(".BottomMiddleElements"),
        Mk = null !== jk && void 0 !== jk ? jk : kk.querySelector(".BottomMiddleElements"),
        Xk = kk.defaultView,
        lk = (0, ck.l)(kk.documentElement, "shop"),
        pk = (0, hk.v)(Gk) && !lk;
      if (!Jk || !jk || !Xk || !Gk.contains("TouchHotbar") || lk || !pk && (!Gk.contains("TouchHotbarKeysAbove") || !0 !== (null === (mk = Xk.matchMedia) || void 0 === mk ? void 0 : mk.call(Xk, xk.f).matches)) || "hidden" === getComputedStyle(Jk).visibility) return void(Mk && nk(Mk, {
        x: 0,
        y: 0
      }));
      if (Jk.closest(".InventoryOpen") || kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const qk = function(kk, mk) {
        const Gk = kk.querySelector(".JoystickZone .Joystick"),
          hk = null === Gk || void 0 === Gk ? void 0 : Gk.closest(".JoystickZone");
        if (!Gk || !hk) return null;
        const ck = Gk.classList.contains("Resting"),
          xk = ck && kk.documentElement.classList.contains(Hk.b),
          Jk = function(kk) {
            let {
              resting: mk,
              shown: Gk,
              placed: Qk
            } = kk;
            return mk ? Gk ? "drawn" : "none" : Gk ? Qk ? "hold" : "drawn" : "placeholder"
          }({
            resting: ck || Gk.classList.contains("AutorunHome"),
            shown: !xk && "none" !== mk.getComputedStyle(Gk).display,
            placed: "" !== Gk.style.transform
          });
        if ("hold" === Jk || "none" === Jk) return "hold" === Jk ? "hold" : null;
        const dk = hk.getBoundingClientRect();
        if (0 === dk.width || 0 === dk.height) return null;
        const Zk = "drawn" === Jk && (ck || Gk.classList.contains("AutorunHome")) ? function(kk, mk) {
          const Gk = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(kk.style.transform),
            Qk = parseFloat(kk.style.width);
          if (!Gk || !(Qk > 0)) return null;
          const hk = mk.left + Number(Gk[1]),
            ck = mk.top + Number(Gk[2]);
          return {
            left: hk,
            top: ck,
            right: hk + Qk,
            bottom: ck + Qk
          }
        }(Gk, dk) : null;
        if (Zk) return Zk;
        if ("drawn" === Jk) {
          var jk;
          const kk = (null !== (jk = Gk.querySelector(".JoystickBase")) && void 0 !== jk ? jk : Gk).getBoundingClientRect();
          return kk.width > 0 ? (0, Qk.h)(kk) : null
        }
        const Mk = parseFloat(Gk.style.width);
        if (!(Mk > 0)) return null;
        const nk = dk.left + .15 * mk.innerWidth,
          ek = dk.top + .5 * mk.innerHeight;
        return {
          left: nk,
          top: ek,
          right: nk + Mk,
          bottom: ek + Mk
        }
      }(kk, Xk);
      if ("hold" === qk) return;
      nk(jk, {
        x: 0,
        y: 0
      });
      const Ck = (0, ck.c)(Jk);
      if (0 === Ck.width) return;
      const Rk = {
          left: Math.min(Ck.left, Ck.right - dk),
          top: Math.min(Ck.top, Ck.bottom - dk),
          right: Ck.right,
          bottom: Ck.bottom
        },
        Pk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Lk = Pk && "hidden" !== getComputedStyle(Pk).visibility ? (0, ck.c)(Pk) : null,
        ik = Lk && Lk.width > 0 && Lk.height > 0 ? [{
          left: Lk.left,
          top: Math.min(Lk.top, Lk.bottom - dk),
          right: Math.max(Lk.right, Lk.left + dk),
          bottom: Lk.bottom
        }] : [],
        Ik = pk ? (0, hk.z)(jk) : [],
        Tk = (0, Qk.v)([...kk.querySelectorAll(ek), ...Ik]),
        vk = {
          left: 0,
          top: 0,
          right: Xk.innerWidth,
          bottom: Xk.innerHeight
        };
      if (pk) return void nk(jk, function(kk, mk, Gk, ck) {
        if (!mk || !(0, Qk.n)(kk, (0, Qk.y)(mk, hk.b), 0)) return {
          x: 0,
          y: 0
        };
        const xk = (0, hk.F)(Math.floor(mk.top - hk.b - kk.bottom), ck, (mk => ({
          left: kk.left,
          top: kk.top + mk,
          right: kk.right,
          bottom: kk.bottom + mk
        })), (mk => Math.floor(mk - hk.b - kk.bottom)));
        return kk.top + xk >= Gk.top ? {
          x: 0,
          y: xk
        } : {
          x: 0,
          y: 0
        }
      }(Rk, qk, vk, ik.concat(Tk)));
      var Sk;
      nk(jk, function(kk, mk, Gk, hk, ck) {
        var xk, Hk, Jk;
        const dk = mk.map((kk => {
            let {
              box: mk,
              gap: Gk
            } = kk;
            return (0, Qk.y)(mk, Gk)
          })),
          Zk = mk => ({
            left: kk.left + mk.x,
            top: kk.top + mk.y,
            right: kk.right + mk.x,
            bottom: kk.bottom + mk.y
          }),
          jk = (kk, mk) => !kk.some((kk => (0, Qk.n)(Zk(mk), kk, 0)));
        if (jk(dk, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const Mk = dk.flatMap((mk => [{
            x: 0,
            y: mk.top - kk.bottom
          }, {
            x: 0,
            y: mk.bottom - kk.top
          }, {
            x: mk.left - kk.right,
            y: 0
          }, {
            x: mk.right - kk.left,
            y: 0
          }])).sort(((kk, mk) => Math.abs(kk.x) + Math.abs(kk.y) - (Math.abs(mk.x) + Math.abs(mk.y)))),
          nk = kk => {
            const mk = Zk(kk);
            return mk.left >= Gk.left && mk.top >= Gk.top && mk.right <= Gk.right && mk.bottom <= Gk.bottom
          },
          ek = null !== (xk = null !== (Hk = null !== (Jk = Mk.find((kk => jk(dk, kk) && nk(kk) && jk(hk, kk) && jk(ck, kk)))) && void 0 !== Jk ? Jk : Mk.find((kk => jk(dk, kk) && nk(kk) && jk(hk, kk)))) && void 0 !== Hk ? Hk : Mk.find(nk)) && void 0 !== xk ? xk : Mk[0];
        return {
          x: Math.round(ek.x),
          y: Math.round(ek.y)
        }
      }(Rk, (qk ? [(Sk = qk, {
        box: Sk,
        gap: hk.b
      })] : []).concat((0, Qk.v)(kk.querySelectorAll(Uk)).map(Zk)), vk, ik, Tk.concat((0, Qk.v)(kk.querySelectorAll(gk)))))
    }
  },
  13068: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      h: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(6873),
      ck = Gk(1111),
      xk = Gk(1347),
      Hk = Gk(1905),
      Jk = Gk(4408);

    function dk(kk, mk) {
      return parseFloat(getComputedStyle(kk.documentElement).getPropertyValue(mk))
    }

    function Zk(kk) {
      var mk, Gk;
      if (dk(kk, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const Qk = kk.defaultView;
      return (!0 === (null === Qk || void 0 === Qk || null === (mk = Qk.matchMedia) || void 0 === mk ? void 0 : mk.call(Qk, xk.b).matches) || !0 === (null === Qk || void 0 === Qk || null === (Gk = Qk.matchMedia) || void 0 === Gk ? void 0 : Gk.call(Qk, xk.f).matches)) && !kk.documentElement.classList.contains(Jk.i) && dk(kk, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function jk() {
      const kk = (0, ck.i)(((kk, mk) => `${kk}:${(0,xk.g)(kk,mk)?"portrait":"landscape"}`)),
        [mk, Gk] = (0, Qk.useState)((() => Zk(document)));
      return (0, Qk.useLayoutEffect)((() => {
        hk.e.heldHudSize() || Gk(Zk(document))
      }), [kk]), (0, Hk.h)(Jk.d, (() => {
        Gk(Zk(document))
      })), mk
    }
  },
  13048: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      g: () => jk,
      i: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(13012),
      xk = Gk(4408),
      Hk = Gk(13030),
      Jk = Gk(13021),
      dk = Gk(6400);

    function Zk(kk) {
      const mk = kk.getBoundingClientRect();
      return mk.width > 0 && mk.height > 0 ? (0, ck.h)(mk) : null
    }

    function jk(kk) {
      if (kk.classList.contains("TouchInventoryKey") && kk.classList.contains("Hidden")) return null;
      const mk = kk.ownerDocument.documentElement.classList,
        Gk = kk.classList.contains("ShopKey") ? "HudHide-shop" : kk.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Gk && (mk.contains(Gk) || mk.contains("HudHide-inventory")) ? null : Zk(kk)
    }

    function Mk(kk) {
      const mk = Zk(kk),
        Gk = kk.firstElementChild;
      if (null === mk) return null;
      const {
        x: Qk,
        y: hk
      } = (0, ck.c)(mk), xk = Gk.offsetWidth / 2, Hk = Gk.offsetHeight / 2;
      return {
        left: Qk - xk,
        top: hk - Hk,
        right: Qk + xk,
        bottom: hk + Hk
      }
    }
    const nk = `.TouchInventoryKey, .TouchSprintKey, ${xk.b}`;

    function ek(kk, mk) {
      const Gk = mk.map((mk => {
        const Gk = kk.ownerDocument.createElement("div");
        return Gk.className = `TouchSlotProbe TouchSlot${mk}`, {
          slot: mk,
          probe: Gk
        }
      }));
      kk.append(...Gk.map((kk => {
        let {
          probe: mk
        } = kk;
        return mk
      })));
      try {
        const Qk = Gk.map((kk => {
          let {
            slot: mk,
            probe: Gk
          } = kk;
          return {
            slot: mk,
            face: Zk(Gk)
          }
        }));
        if (Qk.every((kk => {
            let {
              face: mk
            } = kk;
            return null === mk
          }))) return null;
        const hk = [...kk.querySelectorAll(":scope > .TouchKeyHit")].filter((kk => kk.classList.contains("BoostKey") || !mk.some((mk => kk.classList.contains(`TouchSlot${mk}`))))).map(Mk),
          xk = [...kk.ownerDocument.querySelectorAll(nk)].map(jk);
        return function(kk, mk) {
          const Gk = [...mk],
            Qk = [],
            hk = [];
          for (const {
              face: Hk,
              slot: dk
            }
            of kk) null !== Hk && (Gk.some((kk => (0, ck.n)(Hk, kk, Jk.d))) ? hk.push(dk) : (Qk.push(dk), Gk.push(Hk)));
          const xk = [...Qk, ...hk];
          return kk.map((kk => {
            let {
              slot: mk,
              face: Gk
            } = kk;
            return null === Gk ? mk : xk.shift()
          }))
        }(Qk, [...hk, ...xk].filter((kk => null !== kk)))
      } finally {
        for (const {
            probe: kk
          }
          of Gk) kk.remove()
      }
    }

    function Xk(kk, mk) {
      const [Gk, ck] = (0, Qk.useState)((() => (0, Hk.m)(kk)));
      return (0, Qk.useLayoutEffect)((() => {
        var Gk;
        const Qk = mk.current;
        if (!Qk) return;
        const Jk = (0, Hk.m)(kk),
          Zk = () => {
            const kk = ek(Qk, Jk);
            ck((mk => {
              const Gk = null !== kk && void 0 !== kk ? kk : mk.length === Jk.length ? mk : Jk;
              return Gk.join() === mk.join() ? mk : Gk
            }))
          };
        Zk(), window.addEventListener("resize", Zk);
        const jk = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Zk);
        null === jk || void 0 === jk || jk.observe(null !== (Gk = Qk.closest(".BottomRightElements")) && void 0 !== Gk ? Gk : Qk);
        const Mk = [(0, hk.n)(xk.d, Zk), (0, hk.n)(dk.e, Zk), (0, hk.n)(xk.n, Zk)];
        return () => {
          window.removeEventListener("resize", Zk), null === jk || void 0 === jk || jk.disconnect();
          for (const kk of Mk) kk()
        }
      }), [kk, mk]), Gk.length === (0, Hk.m)(kk).length ? Gk : (0, Hk.m)(kk)
    }
  },
  13012: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Zk,
      D: () => ek,
      H: () => jk,
      L: () => Uk,
      N: () => ck,
      c: () => hk,
      g: () => dk,
      h: () => Qk,
      l: () => gk,
      n: () => Xk,
      r: () => Mk,
      s: () => xk,
      v: () => Jk,
      w: () => nk,
      y: () => Hk
    });
    const Qk = kk => ({
      left: kk.left,
      top: kk.top,
      right: kk.right,
      bottom: kk.bottom
    });

    function hk(kk) {
      return {
        x: (kk.left + kk.right) / 2,
        y: (kk.top + kk.bottom) / 2
      }
    }

    function ck(kk) {
      return 0 === kk.length ? null : kk.reduce(((kk, mk) => ({
        left: Math.min(kk.left, mk.left),
        top: Math.min(kk.top, mk.top),
        right: Math.max(kk.right, mk.right),
        bottom: Math.max(kk.bottom, mk.bottom)
      })))
    }

    function xk(kk, mk) {
      const Gk = Math.max(0, (mk - (kk.right - kk.left)) / 2),
        Qk = Math.max(0, (mk - (kk.bottom - kk.top)) / 2);
      return {
        left: kk.left - Gk,
        top: kk.top - Qk,
        right: kk.right + Gk,
        bottom: kk.bottom + Qk
      }
    }

    function Hk(kk, mk) {
      return {
        left: kk.left - mk,
        top: kk.top - mk,
        right: kk.right + mk,
        bottom: kk.bottom + mk
      }
    }

    function Jk(kk) {
      return Array.from(kk).flatMap((kk => {
        const mk = kk.getBoundingClientRect();
        return mk.width > 0 && mk.height > 0 ? [Qk(mk)] : []
      }))
    }

    function dk(kk, mk) {
      return mk.x >= kk.left && mk.x <= kk.right && mk.y >= kk.top && mk.y <= kk.bottom
    }

    function Zk(kk, mk, Gk) {
      let Qk = null,
        ck = 1 / 0;
      for (const {
          id: hk,
          box: xk
        }
        of mk) {
        const mk = (xk.right - xk.left) * (xk.bottom - xk.top);
        dk(xk, kk) && mk < ck && (ck = mk, Qk = hk)
      }
      if (null !== Qk) return Qk;
      let Hk = 1 / 0;
      for (const {
          id: Jk,
          box: Zk
        }
        of mk) {
        if (!dk(xk(Zk, Gk), kk)) continue;
        const mk = hk(Zk),
          ck = Math.hypot(kk.x - mk.x, kk.y - mk.y);
        ck < Hk && (Hk = ck, Qk = Jk)
      }
      return Qk
    }

    function jk(kk, mk, Gk) {
      return {
        left: Gk.left,
        top: Gk.top,
        right: kk - Gk.right,
        bottom: mk - Gk.bottom
      }
    }

    function Mk(kk, mk, Gk, Qk) {
      const hk = (kk, mk, Gk) => Math.max(Math.min(mk, 0), Math.min(Math.max(Gk, 0), kk));
      return {
        x: hk(mk, Qk.left - kk.left, Qk.right - kk.right),
        y: hk(Gk, Qk.top - kk.top, Qk.bottom - kk.bottom)
      }
    }

    function nk(kk, mk, Gk, Qk, hk) {
      const ck = kk.dx * Qk + mk,
        xk = kk.dy * hk + Gk,
        Hk = kk => Math.max(-1, Math.min(1, kk));
      return {
        dx: Hk(ck / Qk),
        dy: Hk(xk / hk)
      }
    }

    function ek(kk, mk, Gk, Qk) {
      return mk <= 0 || Gk <= 0 ? 1 : Math.max(.05, Math.min(1, kk / mk, Qk / Gk))
    }

    function Xk(kk, mk, Gk) {
      return Math.min(kk.right, mk.right) - Math.max(kk.left, mk.left) > Gk && Math.min(kk.bottom, mk.bottom) - Math.max(kk.top, mk.top) > Gk
    }

    function Uk(kk, mk) {
      const Gk = (kk, mk, Gk, Qk) => mk - kk > Qk - Gk ? Gk - kk > mk - Qk ? Qk - mk : Gk - kk : kk < Gk ? Gk - kk : mk > Qk ? Qk - mk : 0;
      return {
        x: Gk(kk.left, kk.right, mk.left, mk.right),
        y: Gk(kk.top, kk.bottom, mk.top, mk.bottom)
      }
    }

    function gk(kk, mk, Gk) {
      return Xk(kk, {
        left: 0,
        top: 0,
        right: mk,
        bottom: Gk
      }, 0)
    }
  },
  13010: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Tk,
      D: () => nk,
      F: () => gk,
      I: () => Uk,
      L: () => Xk,
      d: () => jk,
      h: () => Ik,
      k: () => ik,
      n: () => Mk,
      p: () => lk,
      s: () => ek,
      v: () => Lk,
      x: () => vk
    });
    var Qk = Gk(13012),
      hk = Gk(4322);
    const ck = {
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
        ...Object.fromEntries(hk.F.map((kk => [kk, "menu"])))
      },
      xk = {
        ...ck,
        ...Object.fromEntries(hk.W.map((kk => [kk, "menuRow"])))
      },
      Hk = ["menuRow", "menuChat", "social"],
      Jk = hk.A.filter((kk => !Hk.includes(kk))),
      dk = Jk.filter((kk => !(0, hk.Q)(kk, !0) && "chat" !== kk && "quickChat" !== kk)).flatMap((kk => "menu" === kk ? ["menuRow", ...hk.W] : [kk])),
      Zk = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = mk ? xk : ck;
        return (mk ? dk : Jk).filter((mk => Gk[mk] === kk))
      },
      jk = new Set(Zk("cluster")),
      Mk = new Set(Zk("inventory")),
      nk = kk => "inventory" === kk || Mk.has(kk),
      ek = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = (mk ? xk : ck)[kk];
        return void 0 === Gk ? [] : [Gk, ...ek(Gk, mk)]
      },
      Xk = function(kk) {
        return [kk, ...ek(kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      Uk = (kk, mk, Gk) => "bag" === kk && mk ? Gk("inventory") ? ["inventory"] : Gk("shop") ? [kk, "shop"] : [kk] : [kk],
      gk = (kk, mk, Gk, hk) => {
        const ck = kk => {
          const ck = mk[kk],
            {
              x: xk,
              y: Hk
            } = ck && hk(kk) ? (0, Qk.L)(ck, Gk) : {
              x: 0,
              y: 0
            };
          return ck && {
            left: ck.left + xk,
            top: ck.top + Hk,
            right: ck.right + xk,
            bottom: ck.bottom + Hk
          }
        };
        return kk.flatMap((kk => {
          const xk = mk[kk];
          if ("inventory" !== kk || !xk || xk.right - xk.left <= Gk.right - Gk.left && xk.bottom - xk.top <= Gk.bottom - Gk.top) return [kk];
          const [Hk, Jk] = [ck("shop"), ck("bag")];
          return Hk && Jk && !(0, Qk.n)(Hk, Jk, 0) ? ["shop", "bag"].filter(hk) : [kk]
        }))
      },
      lk = new Map([
        ["cluster", jk],
        ["inventory", Mk]
      ]),
      pk = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: kk,
          label: `hudLayout:${kk}`,
          ...hk.z[kk],
          parent: (mk ? xk : ck)[kk]
        }
      },
      qk = ["cluster"],
      Ck = kk => {
        const mk = kk ? xk : ck,
          Gk = mk => [mk, ...Zk(mk, kk).flatMap(Gk)],
          Qk = [...qk, ...(kk ? dk : Jk).filter((kk => !qk.includes(kk) && !mk[kk]))];
        return Qk.flatMap(Gk).map((mk => pk(mk, kk)))
      },
      Rk = Ck(!1),
      Pk = Ck(!0),
      Lk = kk => kk ? Pk : Rk,
      ik = Object.fromEntries(hk.A.map((kk => [kk, pk(kk)]))),
      Ik = "data-hud-el";

    function Tk(kk, mk, Gk, Qk) {
      const hk = Gk(function(kk, mk) {
          return "attack" !== kk || mk ? ik[kk].label : "hudLayout:attackContext"
        }(kk, mk)),
        ck = Qk[kk];
      return ck ? Gk("hudLayout:slotWithKey", {
        slot: hk,
        key: ck
      }) : hk
    }

    function vk(kk, mk, Gk, Qk) {
      return kk.map((kk => Tk(kk, mk, Gk, Qk))).join(", ")
    }
  },
  13030: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      i: () => hk,
      l: () => Qk,
      m: () => ck,
      q: () => jk,
      r: () => Jk,
      t: () => Zk,
      u: () => dk,
      w: () => Hk
    });
    const Qk = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      hk = {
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

    function ck(kk) {
      return kk ? ["X"] : ["P", "X"]
    }
    const xk = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function Hk(kk) {
      const mk = kk.querySelector(".InGameUi .TouchComponentsButtons");
      if (!mk) return xk;
      const Gk = {},
        hk = {};
      for (const xk of Qk) {
        const kk = mk.querySelector(`.TouchSlot${xk} > .TouchKey`);
        if (kk) {
          var ck, Hk;
          Gk[xk] = kk.cloneNode(!0);
          const mk = (null !== (ck = null === (Hk = kk.querySelector(".TouchKeyLabel")) || void 0 === Hk ? void 0 : Hk.textContent) && void 0 !== ck ? ck : "").split(/\s+/).filter((kk => !/[\d\xd7]/.test(kk))).join(" ");
          mk && (hk[xk] = mk)
        }
      }
      const Jk = mk => {
          const Gk = kk.querySelector(`.InGameUi ${mk}`);
          return null !== Gk && !Gk.classList.contains("Hidden")
        },
        dk = [...kk.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((kk => kk.cloneNode(!0)));
      return {
        faces: Object.keys(Gk).length > 0 ? Gk : null,
        names: hk,
        shop: Jk(".TouchInventoryKey.ShopKey"),
        bag: Jk(".TouchInventoryKey.BagKey"),
        sprint: Jk(".TouchSprintHit"),
        items: dk.length > 0 ? dk : null
      }
    }

    function Jk(kk, mk) {
      const {
        faces: Gk
      } = kk;
      return null === Gk || Qk.some((kk => hk[kk] === mk && void 0 !== Gk[kk]))
    }

    function dk(kk, mk) {
      const Gk = {};
      for (const Qk of [...ck(mk), "G"]) {
        const mk = kk.names[Qk];
        mk && (Gk[hk[Qk]] = mk)
      }
      return Gk
    }

    function Zk(kk, mk) {
      const {
        faces: Gk
      } = kk;
      if (null === Gk) return [];
      const Qk = new Set(Object.keys(Gk).map((kk => hk[kk])));
      return ck(mk).filter((kk => !Qk.has(hk[kk])))
    }

    function jk(kk, mk) {
      kk.replaceChildren(...[...mk.childNodes].map((kk => kk.cloneNode(!0))))
    }
  },
  13021: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      f: () => Zk
    });
    var Qk = Gk(13012),
      hk = Gk(13010),
      ck = Gk(4322),
      xk = Gk(4400);
    const Hk = 2,
      Jk = new Set(["effects"]),
      dk = (kk, mk, Gk, Qk) => {
        const Hk = (0, hk.s)(mk, Qk).includes(kk) ? kk : (0, hk.s)(kk, Qk).includes(mk) ? mk : null;
        if (null === Hk || "joystick" === Hk || "chat" === Hk) return !1;
        const Jk = Hk === kk ? mk : kk;
        if ((0, ck.U)(Hk)) return (0, xk.w)(Jk, Gk.hudElements[Jk], Qk);
        if ("hotbar" !== Hk || !(0, hk.D)(Jk)) return !0;
        if ((0, ck.M)(Gk.hudElements[Jk]) || (0, ck.M)(Gk.hudElements.inventory)) return !1;
        return !(Gk.hudLocked.includes(Jk) || Gk.hudLocked.includes("inventory")) || (0, ck.K)(Gk.hudElements.hotbar)
      };

    function Zk(kk, mk, Gk) {
      let xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Zk = kk => (0, hk.L)(kk, xk).some((kk => (0, ck.v)(Gk.hudElements, kk)));
      if (Zk(kk) || Jk.has(kk)) return [];
      const jk = kk => {
          var mk, Qk;
          return "shop" === kk && 1 !== (null !== (mk = null === (Qk = Gk.hudElements.bag) || void 0 === Qk ? void 0 : Qk[2]) && void 0 !== mk ? mk : 1) || (0, hk.L)(kk, xk).some((kk => void 0 !== Gk.hudElements[kk]))
        },
        Mk = hk.p.get(kk),
        nk = mk.filter((mk => {
          let {
            id: Gk
          } = mk;
          return Mk ? Mk.has(Gk) && !Zk(Gk) : Gk === kk
        })),
        ek = new Set;
      for (const hk of mk) hk.id === kk || null !== Mk && void 0 !== Mk && Mk.has(hk.id) || ek.has(hk.id) || Zk(hk.id) || Jk.has(hk.id) || nk.some((kk => {
        let {
          id: mk,
          box: ck
        } = kk;
        return !dk(mk, hk.id, Gk, xk) && (jk(mk) || jk(hk.id)) && (0, Qk.n)(ck, hk.box, Hk)
      })) && ek.add(hk.id);
      return [...ek]
    }
  },
  10438: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => jk
    });
    var Qk = Gk(68);
    const hk = "data-tab-swipe-ignore",
      ck = {
        [hk]: ""
      },
      xk = 60,
      Hk = 2.5,
      Jk = 700,
      dk = 24,
      Zk = `input, textarea, select, [contenteditable], [${hk}]`;

    function jk(kk, mk, Gk) {
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk, (0, Qk.useEffect)((() => {
        const Gk = kk.current;
        if (!mk || null === Gk) return;
        let Qk = null;
        const ck = kk => {
            Qk = null;
            const mk = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || mk.clientX < dk || mk.clientX > window.innerWidth - dk || null !== kk.target.closest(Zk) || (Qk = {
              x: mk.clientX,
              y: mk.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          jk = kk => {
            const mk = Qk;
            if (Qk = null, null === mk || kk.touches.length > 0 || kk.timeStamp - mk.time > Jk) return;
            const ck = kk.changedTouches[0],
              dk = ck.clientX - mk.x,
              Zk = ck.clientY - mk.y;
            Math.abs(dk) >= xk && Math.abs(dk) >= Hk * Math.abs(Zk) && ! function(kk, mk) {
              for (let Gk = kk; null !== Gk && Gk !== mk; Gk = Gk.parentElement)
                if (Gk.scrollWidth > Gk.clientWidth + 1) {
                  const kk = getComputedStyle(Gk).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(mk.target, Gk) && hk.current(dk < 0 ? 1 : -1)
          },
          Mk = () => {
            Qk = null
          };
        return Gk.addEventListener("touchstart", ck, {
          passive: !0
        }), Gk.addEventListener("touchend", jk, {
          passive: !0
        }), Gk.addEventListener("touchcancel", Mk, {
          passive: !0
        }), () => {
          Gk.removeEventListener("touchstart", ck), Gk.removeEventListener("touchend", jk), Gk.removeEventListener("touchcancel", Mk)
        }
      }), [kk, mk])
    }
  },
  12724: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk
    });
    const Qk = "controllerOpenKeyboard",
      hk = "controllerKeyboardVisible"
  },
  12848: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => gk,
      g: () => Ck,
      j: () => qk,
      l: () => pk,
      n: () => Rk,
      p: () => Pk
    });
    var Qk = Gk(450),
      hk = Gk(68),
      ck = Gk(1905),
      xk = Gk(1424),
      Hk = Gk(27),
      Jk = Gk(39),
      dk = Gk(12844);
    const Zk = "quickChatPhrases",
      jk = "quickChatCustomPhrasesChanged",
      Mk = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      nk = kk => {
        if ("string" !== typeof kk) return null;
        const mk = kk.trim().slice(0, Qk.Bc).trim();
        return "" === mk || mk.startsWith("/") ? null : mk
      },
      ek = kk => {
        const mk = {};
        if (!Array.isArray(kk)) return mk;
        for (const Gk of kk) {
          if (!Array.isArray(Gk)) continue;
          const kk = dk.f.find((kk => Mk[kk] === Gk[0])),
            Qk = nk(Gk[1]);
          void 0 !== kk && null !== Qk && (mk[kk] = Qk)
        }
        return mk
      };
    let Xk = ek(Jk.j.getItem(Zk));
    const Uk = () => {
      Xk = ek(Jk.j.getItem(Zk))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (kk => {
      kk.key !== Jk.j.userKeyToStorageKey(Zk) && null !== kk.key || (Uk(), Hk.l.Ij(jk, Xk))
    }));
    const gk = () => Xk,
      lk = kk => {
        Xk = kk;
        const mk = (kk => dk.f.flatMap((mk => {
          const Gk = kk[mk];
          return void 0 === Gk ? [] : [
            [Mk[mk], Gk]
          ]
        })))(kk);
        0 === mk.length ? Jk.j.removeItem(Zk) : Jk.j.setItem(Zk, mk), Hk.l.Ij(jk, kk)
      },
      pk = (kk, mk, Gk) => {
        const Qk = nk(mk),
          hk = {
            ...Xk
          };
        null === Qk || Qk === Gk ? delete hk[kk] : hk[kk] = Qk, hk[kk] !== Xk[kk] && lk(hk)
      },
      qk = kk => {
        if (void 0 !== Xk[kk]) {
          const mk = {
            ...Xk
          };
          delete mk[kk], lk(mk)
        }
      },
      Ck = () => {
        Object.keys(Xk).length > 0 && lk({})
      },
      Rk = () => (0, ck.k)(jk, Xk),
      Pk = () => {
        const {
          t: kk
        } = (0, xk.F)(), mk = Rk();
        return (0, hk.useMemo)((() => dk.f.map((Gk => {
          var Qk;
          return null !== (Qk = mk[Gk]) && void 0 !== Qk ? Qk : kk(Gk)
        }))), [kk, mk])
      }
  },
  12844: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      f: () => Qk,
      i: () => hk
    });
    const Qk = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const hk = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(kk) {
          return !(kk - this.lastSendMs < 2e3) && (this.lastSendMs = kk, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      ck = (kk, mk, Gk) => {
        if (!kk.startsWith("/")) return [];
        const Qk = [];
        for (let hk = mk.length - 1; hk >= 0 && Qk.length < Gk; hk--) {
          const Gk = mk[hk].trim();
          Gk.startsWith(kk) && Gk !== kk && !Qk.includes(Gk) && Qk.push(Gk)
        }
        return Qk
      }
  },
  12959: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk
    });
    var Qk = Gk(19),
      hk = Gk(2997),
      ck = Gk(1757),
      xk = Gk(1830),
      Hk = Gk(6642);
    const Jk = async () => {
      if ((0, xk.j)()) {
        if (!0 !== await ck.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Qk.b.get("gameState")) return
      }
      const kk = await (0, Hk.c)();
      "stay" !== kk && "inGame" === Qk.b.get("gameState") && ("save" === kk && (0, Hk.h)(), (0, hk.d)())
    }
  },
  12999: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(19),
      hk = Gk(1724),
      ck = Gk(110);
    const xk = {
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

    function Hk() {
      return (0, ck.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Jk = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, mk) {
        var Gk;
        if (!this.deps.enabled()) return;
        const Qk = xk[kk],
          hk = null !== mk && void 0 !== mk ? mk : Qk.pattern;
        if (null === hk) return void console.warn("No vibration pattern for", kk);
        const ck = this.deps.now();
        ck - this.lastAnyAt < 40 && Qk.priority < this.playingPriority || ck - (null !== (Gk = this.lastAt.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < Qk.minGapMs || ck < this.playingUntil && Qk.priority < this.playingPriority || (this.lastAt.set(kk, ck), this.lastAnyAt = ck, this.playingUntil = ck + hk.reduce(((kk, mk) => kk + mk), 0), this.playingPriority = Qk.priority, this.deps.vibrate(hk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => Hk() && Qk.b.get("isTouchScreen") && Qk.b.get("clientEscMenuOptions").vibration && !(0, hk.g)()
    })
  },
  12919: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => hk
    });
    let Qk = null;

    function hk() {
      Qk = performance.now()
    }

    function ck() {
      return Qk
    }
  },
  12995: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => xk,
      k: () => Hk,
      m: () => Jk
    });
    var Qk = Gk(27);
    const hk = "touchSprintChanged";
    let ck = !0;

    function xk() {
      return ck
    }

    function Hk(kk) {
      kk !== ck && (ck = kk, Qk.l.Ij(hk, kk))
    }

    function Jk(kk, mk) {
      return null !== kk && null !== mk && kk > mk
    }
  },
  7614: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk
    });
    const Qk = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12840: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return !kk.hidden && (mk || !kk.isRewardedAd)
    }

    function hk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function ck(kk, mk) {
      var Gk;
      if ("dropdown" === (null === (Gk = kk.userInput) || void 0 === Gk ? void 0 : Gk.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const Gk of kk.userInput.dropdownOptions)
          if (hk(Gk) === mk) return "object" === typeof Gk ? Gk.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", mk)
      }
      return kk.cost
    }

    function xk(kk, mk, Gk) {
      var Qk;
      const hk = null !== (Qk = Gk.excludedPlayers) && void 0 !== Qk ? Qk : [mk];
      return kk.filter((kk => !hk.includes(kk)))
    }
    Gk.d(mk, {
      d: () => ck,
      e: () => hk,
      f: () => xk,
      i: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);