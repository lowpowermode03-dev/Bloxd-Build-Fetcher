export const id = 20;
export const ids = [20];
export const modules = {
  42350: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk,
      g: () => lk,
      i: () => nk,
      j: () => qk,
      l: () => Mk,
      o: () => pk,
      q: () => gk
    });
    var Qk = Gk(39111),
      hk = Gk(4287),
      ck = Gk(4290),
      xk = Gk(12767),
      Hk = Gk(1905),
      Jk = Gk(6615),
      dk = Gk(68),
      Zk = Gk(87),
      jk = Gk(1322);

    function Mk() {
      var kk;
      return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
        children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function nk(kk) {
      var mk;
      let {
        show: Gk
      } = kk;
      (0, Hk.k)(hk.f, (0, hk.D)());
      const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
      return (0, dk.useEffect)((() => {
        var kk;
        Gk || (null === Jk || void 0 === Jk || null === (kk = Jk.onClose) || void 0 === kk || kk.call(Jk), (0, ck.p)())
      }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
        showing: Gk,
        globallyUniqueKey: "clientGameMenu",
        children: null === Jk || void 0 === Jk ? void 0 : Jk.content
      })
    }
    const ek = new Map;

    function Xk(kk) {
      let mk = ek.get(kk);
      return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
    }

    function Uk(kk) {
      let {
        placement: mk = "bottom"
      } = kk;
      const Gk = (0, dk.useRef)(null);
      return (0, dk.useLayoutEffect)((() => Xk(mk).claim(Gk.current)), [mk]), (0, jk.jsx)("div", {
        ref: Gk,
        id: `clientGameHud-${mk}`,
        style: {
          display: "contents"
        }
      })
    }

    function gk(kk) {
      return (0, Jk.i)(Xk(kk))
    }

    function lk(kk) {
      let {
        children: mk,
        placement: Gk = "bottom"
      } = kk;
      const Qk = gk(Gk);
      return Qk ? (0, Zk.createPortal)(mk, Qk) : null
    }
    const pk = new Jk.e;

    function qk() {
      const kk = (0, Jk.i)(pk);
      return (0, jk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, jk.jsx)(Uk, {
          placement: "topCentre"
        })
      })
    }
  },
  39111: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(6957),
      hk = Gk(6946);

    function ck(kk) {
      let {
        children: mk,
        showing: Gk,
        globallyUniqueKey: ck,
        alwaysMountChildren: xk = !1,
        doGameplayStartStopOnShow: Hk = !0,
        keepsMovement: Jk = !1
      } = kk;
      return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
    }
  },
  13034: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Mk,
      C: () => Xk,
      E: () => Pk,
      I: () => Lk,
      K: () => ik,
      N: () => Uk,
      O: () => Sk,
      S: () => ek,
      e: () => Rk,
      f: () => Ck,
      j: () => nk,
      l: () => pk,
      o: () => qk,
      s: () => Zk,
      t: () => Jk,
      v: () => dk,
      y: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(5009),
      ck = Gk(4408),
      xk = Gk(27),
      Hk = Gk(6603);
    const Jk = 8,
      dk = "InGameHeaderContainer",
      Zk = "TopLeftStack",
      jk = `.${dk}, .${Zk}`,
      Mk = "TopRightElements",
      nk = "--InGameHeaderRowsHeight";

    function ek(kk, mk, Gk) {
      const Qk = new ResizeObserver((() => {
        const Qk = `${kk.offsetHeight}px`;
        mk.style.getPropertyValue(Gk) !== Qk && mk.style.setProperty(Gk, Qk)
      }));
      return Qk.observe(kk), () => {
        Qk.disconnect(), mk.style.removeProperty(Gk)
      }
    }
    const Xk = "TopRightAlerts";

    function Uk(kk) {
      const [mk] = (0, hk.d)(), [Gk, ck] = (0, Qk.useState)(!1);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const mk = document.querySelector(jk),
          Gk = document.querySelector(`.${Mk}`),
          Qk = () => {
            const Qk = kk.getBoundingClientRect(),
              hk = mk ? mk.getBoundingClientRect().right : 0,
              xk = Gk ? Gk.getBoundingClientRect().left : window.innerWidth,
              Hk = Qk.left < hk + Jk,
              dk = Qk.right > xk - Jk;
            ck(Hk || dk)
          };
        Qk();
        const hk = new ResizeObserver(Qk);
        return hk.observe(kk), mk && hk.observe(mk), Gk && hk.observe(Gk), () => {
          hk.disconnect()
        }
      }), [kk, mk]), Gk
    }
    const gk = `.InGameUi .${dk}, .InGameUi .${Zk}`,
      lk = [gk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pk = `.InGameUi .${Mk}`,
      qk = `${pk} .${Hk.b}`,
      Ck = "cornerPushed",
      Rk = 1e3;

    function Pk(kk, mk, Gk) {
      for (const Qk of Gk) mk.includes(Qk) || kk.observe(Qk);
      for (const Qk of mk) Gk.includes(Qk) || kk.unobserve(Qk);
      return Gk
    }

    function Lk(kk, mk) {
      return Ik(kk).some((kk => Tk(kk, mk)))
    }

    function ik(kk, mk) {
      return Ik(kk).some((kk => {
        var Gk;
        return kk.getBoundingClientRect().bottom > mk.top && 0 !== (null === (Gk = kk.closest(`.${Hk.i}-exit`)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().height) && Tk(kk, mk)
      }))
    }

    function Ik(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Hk.i} .NotificationToast`))
    }

    function Tk(kk, mk) {
      const Gk = kk.getBoundingClientRect(),
        Qk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return Gk.width > 0 && mk.left < Gk.right - Qk + Jk && mk.right > Gk.left - Qk - Jk
    }
    const vk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Sk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Hk, dk] = (0, Qk.useState)(vk), Zk = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const Qk = new ResizeObserver((() => {
          ek()
        }));
        Qk.observe(kk), mk && mk !== kk && Qk.observe(mk);
        let Hk = [],
          jk = null;

        function Mk(kk, mk, Gk) {
          dk((Qk => Qk.top === kk && Qk.bottom === mk && Qk.belowToasts === Gk ? Qk : {
            top: kk,
            bottom: mk,
            belowToasts: Gk
          }))
        }

        function nk(kk) {
          var Gk, Qk;
          const hk = null !== (Gk = null === mk || void 0 === mk || null === (Qk = mk.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== Gk ? Gk : 0;
          return Math.ceil(kk + Jk / 2) - Math.round(hk)
        }

        function ek() {
          var mk;
          const ck = kk.getBoundingClientRect(),
            xk = Math.ceil(ck.bottom),
            dk = function() {
              var kk, mk;
              const Gk = lk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              jk = hk ? document.querySelector(qk) : null;
              const ck = null === (kk = jk) || void 0 === kk ? void 0 : kk.closest(pk),
                xk = null === (mk = jk) || void 0 === mk ? void 0 : mk.closest(`.${Xk}`);
              return Hk = Pk(Qk, Hk, jk && ck && xk ? [...Gk, jk, ck, xk] : Gk), Gk
            }(),
            Zk = function(kk) {
              if (!jk) return null;
              const mk = jk.getBoundingClientRect();
              return mk.height <= 0 ? null : Lk(jk, kk) ? nk(mk.bottom) : null
            }(ck),
            ek = dk.filter((kk => {
              const mk = kk.getBoundingClientRect();
              return mk.width > 0 && mk.height > 0 && ck.left < mk.right + Jk && ck.right > mk.left - Jk
            }));
          if (0 === ek.length && !Gk) return void Mk(null, xk, Zk);
          const Uk = dk.find((kk => kk.matches(gk)));
          Mk(nk(Math.max(null !== (mk = null === Uk || void 0 === Uk ? void 0 : Uk.getBoundingClientRect().bottom) && void 0 !== mk ? mk : 0, ...ek.map((kk => kk.getBoundingClientRect().bottom)))), xk, Zk)
        }
        Zk.current = ek;
        const Uk = setInterval(ek, Rk);
        ek(), window.addEventListener("resize", ek);
        const Ck = (0, xk.n)(ck.d, ek);
        return () => {
          Zk.current = null, Qk.disconnect(), clearInterval(Uk), window.removeEventListener("resize", ek), Ck()
        }
      }), [kk, mk, Gk, hk]), (0, Qk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Zk.current) || void 0 === kk || kk.call(Zk)
      }), [Hk.top, Hk.belowToasts]), Hk
    }
  },
  42359: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => hk,
      g: () => ck
    });
    var Qk = Gk(68);

    function hk(kk) {
      return Hk(kk, Jk)
    }

    function ck(kk) {
      return Hk(kk, dk)
    }

    function xk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function Hk(kk, mk) {
      const [, Gk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        if (0 === kk) return;
        const Qk = window.setInterval((() => {
          const Qk = mk(kk);
          Gk((mk => (null === mk || void 0 === mk ? void 0 : mk.endsAt) === kk && mk.value === Qk ? mk : {
            endsAt: kk,
            value: Qk
          }))
        }), 250);
        return () => {
          window.clearInterval(Qk)
        }
      }), [kk, mk]), mk(kk)
    }

    function Jk(kk) {
      return (kk - performance.now()) / 1e3
    }

    function dk(kk) {
      return Math.max(0, Math.ceil(Jk(kk)))
    }
  },
  42393: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    const Qk = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function hk(kk, mk, Gk) {
      const hk = Math.abs(kk - mk),
        ck = Date.now() - Gk;
      for (const xk of Qk)
        if (kk < xk.maxDist) return hk >= xk.hardUpdateDist || ck > xk.timeBetweenSoftChecks && hk >= xk.softUpdateDist;
      return !1
    }
  },
  12767: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => hk
    });
    let Qk = null;
    const hk = function(kk) {
        const mk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Qk = mk, () => {
          Qk === mk && (Qk = null)
        }
      },
      ck = () => {
        var kk;
        return null !== (kk = Qk) && void 0 !== kk && kk.canCycle() ? Qk.cycle : null
      }
  },
  65756: (kk, mk, Gk) => {
    function Qk(kk, mk, Gk) {
      var Qk;
      const {
        width: hk,
        height: ck
      } = Gk, xk = null !== (Qk = kk.text) && void 0 !== Qk ? Qk : kk, Hk = (xk.x / 100 - .5) * hk, Jk = (xk.y / 100 - .5) * ck, dk = hk / 2 - mk.x;
      if (null !== kk.text && Math.abs(Hk) <= dk && Jk >= mk.top - ck / 2 && Jk <= ck / 2 - mk.bottom) return {
        x: xk.x,
        y: xk.y
      };
      const Zk = Math.min(0 === Hk ? 1 / 0 : dk / Math.abs(Hk), Jk > 0 ? (ck / 2 - mk.bottom) / Jk : Jk < 0 ? (mk.top - ck / 2) / Jk : 1 / 0);
      return !Number.isFinite(Zk) || Zk < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Hk * Zk / hk * 100,
        y: 50 + Jk * Zk / ck * 100
      }
    }
    Gk.d(mk, {
      e: () => Qk
    })
  },
  65416: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    const Qk = 1e3;

    function hk(kk, mk) {
      const Gk = performance.now() + kk;
      return 0 !== mk && Math.abs(Gk - mk) < Qk ? mk : Gk
    }
  },
  65754: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk
    });
    var Qk = Gk(42393),
      hk = Gk(1424),
      ck = Gk(1480),
      xk = Gk(65519),
      Hk = Gk(65756);
    class Jk {
      constructor(kk, mk) {
        var Gk;
        this.classes = kk, this.distanceKey = mk, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Xe = !1, this.Aq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Aq), null === (Gk = window.visualViewport) || void 0 === Gk || Gk.addEventListener("resize", this.Aq)
      }
      bindMarker(kk) {
        const mk = this.refs.get(kk);
        if (mk) return mk;
        const Gk = mk => {
          var Qk;
          null === (Qk = this.markers.get(kk)) || void 0 === Qk || Qk.stopObserving(), this.markers.delete(kk), mk && !this.Xe ? (this.markers.set(kk, this.mount(mk)), this.refs.set(kk, Gk)) : this.refs.delete(kk)
        };
        return this.refs.set(kk, Gk), Gk
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(kk) {
        this.render = kk
      }
      update(kk, mk, Gk, Qk, hk) {
        const ck = this.markers.get(kk);
        ck && (ck.target ??= [0, 0, 0], ck.target[0] = mk, ck.target[1] = Gk, ck.target[2] = Qk, this.place(ck), this.LQ(ck, hk && Math.hypot(mk - hk[0], Gk - hk[1], Qk - hk[2])))
      }
      toggleClass(kk, mk, Gk) {
        var Qk;
        null === (Qk = this.markers.get(kk)) || void 0 === Qk || Qk.root.classList.toggle(mk, Gk)
      }
      dispose() {
        var kk;
        this.Xe = !0, window.removeEventListener("resize", this.Aq), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", this.Aq);
        for (const mk of this.markers.values()) mk.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(kk) {
        const {
          render: mk,
          viewport: Gk
        } = this;
        if (!mk || !kk.target) return;
        const Qk = (50 - mk.screenBandPct.y) / 100 * Gk.height,
          hk = {
            x: kk.halfSize.width + 8,
            top: kk.halfSize.height + 8,
            bottom: kk.halfSize.height + kk.labelsBelow + Qk
          },
          ck = mk.projectWorldPosToViewport(kk.target),
          Jk = null !== ck && void 0 !== ck ? ck : mk.projectWorldPosToScreenPos(kk.target),
          dk = (0, Hk.e)({
            x: Jk.x,
            y: Jk.y,
            text: ck
          }, hk, Gk);
        (0, xk.d)(kk.root, Math.round(100 * dk.x) / 100, Math.round(100 * dk.y) / 100)
      }
      LQ(kk, mk) {
        if (null === mk) return void(null !== kk.metres && (kk.metres = null, kk.distance.textContent = ""));
        const Gk = Date.now();
        (null === kk.metres || (0, Qk.c)(mk, kk.metres, kk.metresShownAt)) && (kk.metres = Math.round(mk), kk.metresShownAt = Gk, kk.distance.textContent = (0, hk.y)(ck.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(kk.metres)
        }))
      }
      mount(kk) {
        const mk = {
            root: kk,
            distance: kk.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          Gk = kk.querySelector(`.${this.classes.labels}`),
          Qk = new ResizeObserver((() => {
            mk.halfSize = {
              width: Math.max(kk.offsetWidth, Gk.offsetWidth) / 2,
              height: kk.offsetHeight / 2
            }, mk.labelsBelow = Gk.offsetTop + Gk.offsetHeight - kk.offsetHeight, this.place(mk)
          }));
        return Qk.observe(kk, {
          box: "border-box"
        }), Qk.observe(Gk, {
          box: "border-box"
        }), mk.stopObserving = () => {
          Qk.disconnect()
        }, mk
      }
    }
  },
  65740: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Zm
    });
    const Qk = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var hk = Gk(68),
      ck = Gk(4287),
      xk = Gk(65743),
      Hk = Gk(9752),
      Jk = Gk(42366),
      dk = Gk(2300),
      Zk = Gk(27);
    const jk = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const Mk = 32;

    function nk(kk, mk, Gk, Qk) {
      return {
        tag: "line",
        attrs: {
          x1: kk,
          y1: mk,
          x2: Gk,
          y2: Qk,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function ek(kk) {
      return {
        tag: "circle",
        attrs: {
          cx: Mk,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk,
          r: kk,
          class: "Fill"
        }
      }
    }

    function Xk(kk, mk) {
      return {
        tag: "path",
        attrs: {
          d: kk,
          "stroke-width": mk
        }
      }
    }

    function Uk(kk, mk, Gk) {
      return {
        tag: "circle",
        attrs: {
          cx: Mk,
          cy: Mk,
          r: kk,
          "stroke-width": mk,
          class: Gk
        }
      }
    }

    function gk(kk, mk, Gk) {
      return {
        tag: "text",
        attrs: {
          x: kk,
          y: mk,
          class: "Fill Label"
        },
        text: Gk
      }
    }
    const lk = {
      pistol: kk => [nk(Mk, Mk - kk - 5, Mk, Mk - kk), nk(Mk - kk - 5, Mk, Mk - kk, Mk), nk(Mk + kk, Mk, Mk + kk + 5, Mk), ek(1.4)],
      rifle: kk => [nk(Mk, Mk - kk - 8, Mk, Mk - kk), nk(Mk, Mk + kk, Mk, Mk + kk + 8), nk(Mk - kk - 8, Mk, Mk - kk, Mk), nk(Mk + kk, Mk, Mk + kk + 8, Mk), ek(1)],
      smg: kk => {
        const mk = Math.PI / 2,
          Gk = [];
        for (let xk = 0; xk < 4; xk++) Gk.push((hk = xk * mk + .35, ck = (xk + 1) * mk - .35, Xk(`M${Mk+(Qk=6+kk)*Math.cos(hk)} ${Mk+Qk*Math.sin(hk)} A${Qk} ${Qk} 0 0 1 ${Mk+Qk*Math.cos(ck)} ${Mk+Qk*Math.sin(ck)}`, 2)));
        var Qk, hk, ck;
        return [...Gk, ek(1.4)]
      },
      shotgun: kk => [Uk(kk, 3, "Ring Outline"), Uk(kk, 1.5, "Ring")],
      marksman: kk => [Xk(`M${26-kk/2} ${39+kk/2} L32 33 L${38+kk/2} ${39+kk/2}`, 2), nk(14 - kk, Mk, 24 - kk, Mk, 1.5), nk(40 + kk, Mk, 50 + kk, Mk, 1.5), nk(14 - kk, 30, 14 - kk, 34, 1.5), nk(50 + kk, 30, 50 + kk, 34, 1.5)],
      machineGun: kk => {
        const mk = 10 + kk,
          Gk = [];
        for (const [Qk, hk] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Gk.push(Xk(`M${Mk+Qk*mk} ${Mk+hk*(mk-5)} L${Mk+Qk*mk} ${Mk+hk*mk} L${Mk+Qk*(mk-5)} ${Mk+hk*mk}`, 2));
        return [...Gk, nk(Mk, 28, Mk, 36, 1.5), nk(28, Mk, 36, Mk, 1.5)]
      },
      launcher: () => [nk(14, 30, 50, 30, 1.5), nk(Mk, 24, Mk, 52, 1.5), nk(28, 38, 36, 38, 1.5), nk(29, 44, 35, 44, 1.5), nk(30, 50, 34, 50, 1.5), gk(38, 40, "100"), gk(37, 46, "200"), ek(1.4, 30)],
      melee: () => [Xk("M32 26 L38 32 L32 38 L26 32 Z", 1.5), ek(1.2)],
      throwable: () => [ek(1.6)]
    };

    function pk(kk) {
      let {
        tag: mk,
        attrs: Gk,
        text: Qk
      } = kk, hk = `<${mk}`;
      for (const [ck, xk] of Object.entries(Gk)) hk += ` ${ck}="${xk}"`;
      return void 0 === Qk ? `${hk}/>` : `${hk}>${Qk}</${mk}>`
    }
    class qk {
      constructor(kk, mk) {
        this.api = kk, this.localPlayerId = mk, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = kk => {
          this.element = kk, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, kk && !this.enabled && (kk.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, dk.getRemInPx)()))
        }, this.tokens = [Zk.l.subscribe("aimingOverlay", (kk => {
          this.sniperOverlay = "sniper" === kk
        })), Zk.l.subscribe("mouseState", (kk => {
          let {
            isDown: mk
          } = kk;
          this.mouseDown = mk
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      pT(kk) {
        kk !== this.enabled && (this.enabled = kk, this.drawnVisible = null, kk || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(kk, mk) {
        var Gk, Qk;
        if (!this.enabled) return;
        const {
          api: hk
        } = this, ck = hk.isAlive(this.localPlayerId) && null !== (Gk = null === (Qk = hk.zK(this.localPlayerId)) || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : null, xk = (Hk = ck) && jk[Hk] || null;
        var Hk;
        if (this.setOwnsCrosshair(null !== xk), !this.element) return;
        const Jk = hk.getHeldGunInaccuracy(),
          dk = null !== Jk,
          Zk = null !== xk && !this.sniperOverlay && hk.isCrosshairShown();
        if (Zk !== this.drawnVisible && (this.drawnVisible = Zk, this.element.style.display = Zk ? "block" : "none"), !Zk) return;
        const Mk = dk ? function(kk) {
            return "launcher" === kk || "melee" === kk || "throwable" === kk ? "none" : "shotgun" === kk ? "cone" : "offset"
          }(xk) : "none",
          nk = null !== Jk && void 0 !== Jk ? Jk : 0;
        "cone" === Mk ? this.drawCone(xk, this.coneRadiusVh(nk, mk) * this.gapPerVh, kk) : (this.coneDrawn = !1, this.draw(xk, "none" === Mk ? 2 : this.offsetGap(nk)));
        const ek = !dk && this.mouseDown;
        ek !== this.drawnPressed && (this.drawnPressed = ek, this.element.classList.toggle("Pressed", ek))
      }
      dispose() {
        for (const kk of this.tokens) Zk.l.unsubscribe(kk);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(kk, mk) {
        var Gk, Qk;
        kk !== this.drawnFamily ? (this.drawnFamily = kk, this.drawnGap = mk, this.element.innerHTML = function(kk, mk) {
          return `<svg viewBox="0 0 64 64">${lk[kk](mk).map(pk).join("")}</svg>`
        }(kk, mk), this.shapes = Array.from(null !== (Gk = null === (Qk = this.element.firstElementChild) || void 0 === Qk ? void 0 : Qk.children) && void 0 !== Gk ? Gk : [])) : mk !== this.drawnGap && (this.drawnGap = mk, function(kk, mk, Gk) {
          const Qk = lk[mk](Gk);
          for (let hk = 0; hk < Qk.length; hk++)
            for (const [mk, Gk] of Object.entries(Qk[hk].attrs)) {
              const Qk = String(Gk);
              kk[hk].getAttribute(mk) !== Qk && kk[hk].setAttribute(mk, Qk)
            }
        }(this.shapes, kk, mk))
      }
      drawCone(kk, mk, Gk) {
        kk === this.drawnFamily && this.coneDrawn ? this.shownRadius += (mk - this.shownRadius) * (1 - Math.exp(-Gk / 80)) : this.shownRadius = mk, this.coneDrawn = !0, this.draw(kk, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(kk, mk) {
        if (!(mk > 0)) return 1;
        const Gk = kk * Hk.c / 2;
        return Math.max(50 * Math.tan(Gk) / mk, 1)
      }
      offsetGap(kk) {
        const mk = 2 + ((0, Jk.f)(kk) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * mk) / 2)
      }
      setOwnsCrosshair(kk) {
        kk !== this.ownsCrosshair && (this.ownsCrosshair = kk, document.body.classList.toggle("FrontlineCustomCrosshair", kk))
      }
    }
    var Ck = Gk(1291),
      Rk = Gk.n(Ck),
      Pk = Gk(42350),
      Lk = Gk(13034),
      ik = Gk(1424),
      Ik = Gk(1905),
      Tk = Gk(42359),
      vk = Gk(65752),
      Sk = Gk(65416);
    const uk = "frontlineHudChanged",
      Dk = "frontlineScoreboardChanged";
    class ak {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      fj(kk) {
        this.wire = kk, Zk.l.Ij(uk, kk, !0)
      }
      receiveScoreboard(kk) {
        const mk = "scoreboard" === kk[0] ? (0, Sk.d)(kk[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: kk,
          endsAt: mk
        }, Zk.l.Ij(Dk, this.scoreboard, !0)
      }
    }
    var wk = Gk(1322);
    const Ek = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Yk(kk) {
      let {
        className: mk,
        point: Gk
      } = kk;
      const [Qk, hk, ck, xk, Hk, Jk] = Gk;
      return (0, wk.jsxs)("div", {
        className: Rk()(mk, `Owner-${hk||"None"}`, `Leader-${xk||"None"}`, {
          Contested: Hk,
          Here: Jk
        }),
        children: [(0, wk.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Qk
        }), (0, wk.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${ck}%`
          }
        })]
      })
    }
    const Ok = (0, hk.memo)((function(kk) {
        let {
          points: mk,
          markers: Gk
        } = kk;
        const {
          t: Qk
        } = (0, ik.F)();
        return mk ? (0, wk.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: mk.map((kk => {
            const [mk, , , , , , , hk] = kk;
            return (0, wk.jsxs)("div", {
              ref: Gk.points.bindMarker(mk),
              className: "FrontlinePointMarker",
              children: [(0, wk.jsx)(Yk, {
                className: "FrontlinePointMarkerTile",
                point: kk
              }), (0, wk.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [hk && (0, wk.jsx)("span", {
                  className: Rk()("FrontlinePointMarkerHomeTurf", `Team-${hk}`),
                  children: Qk("frontlineHud:homeTurf", {
                    team: Qk(Ek[hk])
                  })
                }), (0, wk.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, mk)
          }))
        }) : null
      })),
      Kk = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      bk = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function tk(kk) {
      let {
        hud: mk,
        crosshair: Gk,
        damage: Qk,
        markers: hk
      } = kk;
      const ck = (0, Ik.k)(uk, mk.getWire()),
        xk = (0, Ik.k)(Dk, mk.getScoreboard());
      return (0, wk.jsxs)(wk.Fragment, {
        children: [(0, wk.jsx)(vk.e, {
          controller: Qk
        }), (0, wk.jsx)(Ok, {
          points: "scoreboard" === xk.wire[0] ? xk.wire[6] : null,
          markers: hk
        }), (0, wk.jsx)(Nk, {
          view: xk
        }), (0, wk.jsx)("div", {
          className: "FrontlineReticle",
          ref: Gk.bindElement
        }), (0, wk.jsx)(Pk.g, {
          children: (0, wk.jsx)(Bk, {
            wire: ck
          })
        })]
      })
    }
    const Bk = (0, hk.memo)((function(kk) {
        let {
          wire: mk
        } = kk;
        const {
          t: Gk
        } = (0, ik.F)();
        if ("capture" === mk[0]) {
          const [, kk, Qk, hk, ck, xk, Hk] = mk, Jk = Math.round(hk / 100 * 24);
          return (0, wk.jsxs)("div", {
            className: Rk()("FrontlinePlate", `Status-${Qk}`, `Leader-${ck||"None"}`),
            children: [(0, wk.jsx)(Ak, {}), (0, wk.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, wk.jsx)("span", {
                className: "FrontlineObjective",
                children: kk
              }), (0, wk.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, wk.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Gk("frontlineHud:objective", {
                    point: kk,
                    friendly: xk,
                    enemy: Hk
                  })
                }), (0, wk.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Gk(Kk[Qk])
                })]
              }), (0, wk.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(hk).padStart(3, "0"), (0, wk.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, wk.jsx)(Vk, {
              segments: 24,
              lit: Jk
            })]
          })
        }
        if ("alert" === mk[0]) {
          const [, kk, Qk, hk] = mk;
          return (0, wk.jsxs)("div", {
            className: Rk()("FrontlinePlate", "FrontlineAlert", `Tone-${hk}`),
            children: [(0, wk.jsx)(Ak, {}), (0, wk.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Gk(bk[kk])
            }), (0, wk.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Qk
            })]
          })
        }
        return null
      })),
      Nk = (0, hk.memo)((function(kk) {
        let {
          view: mk
        } = kk;
        const {
          t: Gk
        } = (0, ik.F)(), Qk = (0, hk.useRef)(null), ck = function(kk, mk) {
          const [Gk, Qk] = (0, hk.useState)(!1);
          return (0, hk.useLayoutEffect)((() => {
            const mk = kk.current;
            if (!mk) return;
            const Gk = document.querySelector(Lk.y),
              hk = document.querySelector(`.${Lk.A}`),
              ck = () => {
                var kk;
                const ck = mk.querySelector(".FrontlineTeamTrack"),
                  xk = (0, dk.getRemInPx)(),
                  Hk = mk.getBoundingClientRect().width - 2 * (null !== (kk = null === ck || void 0 === ck ? void 0 : ck.getBoundingClientRect().width) && void 0 !== kk ? kk : 0),
                  Jk = window.innerWidth / 2,
                  Zk = Gk ? Gk.getBoundingClientRect().right : 0,
                  jk = hk ? hk.getBoundingClientRect().left : window.innerWidth,
                  Mk = Math.min(Jk - Zk, jk - Jk) - Lk.t - Hk / 2,
                  nk = Mk < 6 * xk,
                  ek = nk ? (window.innerWidth - Hk) / 2 - Lk.t : Mk;
                mk.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(ek,14*xk)))}px`), Qk(nk)
              };
            ck();
            const xk = new ResizeObserver(ck);
            for (const kk of [mk, Gk, hk]) kk && xk.observe(kk);
            return window.addEventListener("resize", ck), () => {
              xk.disconnect(), window.removeEventListener("resize", ck)
            }
          }), [kk, mk]), Gk
        }(Qk, "scoreboard" === mk.wire[0]);
        if ("scoreboard" !== mk.wire[0]) return null;
        const [, xk, Hk, Jk, Zk, , jk] = mk.wire, Mk = "Red" === xk ? "Blue" : "Red";
        return (0, wk.jsxs)("div", {
          className: Rk()("FrontlineScoreboardContainer", {
            Below: ck
          }),
          children: [(0, wk.jsxs)("div", {
            ref: Qk,
            className: "FrontlineScoreboard",
            children: [(0, wk.jsx)(Ak, {}), (0, wk.jsx)(Wk, {
              team: xk,
              tickets: Hk,
              goal: Zk,
              side: "Friendly"
            }), (0, wk.jsx)("div", {
              className: "FrontlinePoints",
              children: jk.map((kk => (0, wk.jsx)(Yk, {
                className: "FrontlinePoint",
                point: kk
              }, kk[0])))
            }), (0, wk.jsx)(Wk, {
              team: Mk,
              tickets: Jk,
              goal: Zk,
              side: "Enemy"
            })]
          }), (0, wk.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, wk.jsx)(zk, {
              endsAt: mk.endsAt
            }), (0, wk.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Gk("frontlineHud:ticketGoal", {
                goal: Zk
              })
            })]
          })]
        })
      }));

    function Wk(kk) {
      let {
        team: mk,
        tickets: Gk,
        goal: Qk,
        side: hk
      } = kk;
      const {
        t: ck
      } = (0, ik.F)(), xk = String(Gk).padStart(3, "0"), Hk = xk.search(/[1-9]/), Jk = -1 === Hk ? xk : xk.slice(0, Hk), dk = Math.min(20, Math.floor(Gk / Qk * 20));
      return (0, wk.jsxs)("div", {
        className: Rk()("FrontlineTeamScore", hk, `Team-${mk}`),
        children: [(0, wk.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, wk.jsx)("span", {
            className: "Lead",
            children: Jk
          }), -1 !== Hk && xk.slice(Hk)]
        }), (0, wk.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, wk.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: ck(Ek[mk])
          }), (0, wk.jsx)(Vk, {
            segments: 20,
            lit: dk
          })]
        })]
      })
    }

    function Vk(kk) {
      let {
        segments: mk,
        lit: Gk
      } = kk;
      return (0, wk.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: mk
        }, ((kk, mk) => (0, wk.jsx)("i", {
          className: Rk()({
            Lit: mk < Gk
          })
        }, mk)))
      })
    }

    function zk(kk) {
      let {
        endsAt: mk
      } = kk;
      const Gk = (0, Tk.g)(mk);
      return (0, wk.jsx)("div", {
        className: Rk()("FrontlineClock", {
          Urgent: Gk <= 60
        }),
        children: (0, Tk.c)(Gk)
      })
    }

    function Ak() {
      return (0, wk.jsxs)(wk.Fragment, {
        children: [(0, wk.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, wk.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var yk = Gk(65754);
    class Fk {
      constructor(kk) {
        this.hud = kk, this.points = new yk.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(kk, mk) {
        this.points.setRender(kk);
        const Gk = this.hud.getScoreboard().wire;
        if ("scoreboard" === Gk[0] && this.points.hasMarkers())
          for (const [Qk, , , , , , hk] of Gk[6]) hk && this.points.update(Qk, hk[0], hk[1] + 2.5, hk[2], mk)
      }
    }
    var fk = Gk(9513),
      rk = Gk(4529);
    const sk = "frontlineRoundEndChanged";
    class km {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      fj(kk) {
        const mk = "roundEnd" === kk[0] ? performance.now() + kk[5] : 0;
        this.view = {
          wire: kk,
          key: this.view.key + 1,
          endsAt: mk
        }, Zk.l.Ij(sk, this.view, !0)
      }
    }
    var mm = Gk(3973);
    const Gm = (0, hk.lazy)((() => (0, rk.b)(Promise.all([Gk.e(321), Gk.e(290)]).then((() => Gk(68007))), (kk => kk.FrontlineMvpLineup)))),
      Qm = [4800, 4e3, 3200],
      hm = [1, 0, 2],
      cm = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      xm = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Hm(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, Ik.k)(sk, mk.getView()),
        Qk = (0, Tk.d)(Gk.endsAt);
      return "roundEnd" !== Gk.wire[0] || 1e3 * Qk < -2e3 ? null : (0, wk.jsx)(Jm, {
        wire: Gk.wire,
        secondsLeft: Math.max(0, Math.ceil(Qk))
      }, Gk.key)
    }
    const Jm = (0, hk.memo)((function(kk) {
      let {
        wire: mk,
        secondsLeft: Gk
      } = kk;
      const {
        t: ck
      } = (0, ik.F)();
      (0, hk.useEffect)((() => (0, mm.g)()), []);
      const [, xk, Hk, Jk, dk, , Zk, jk] = mk, Mk = (0, hk.useMemo)((() => hm.filter((kk => kk < jk.length))), [jk]), nk = (0, hk.useMemo)((() => Mk.map((kk => {
        const [, , , , , mk, Gk] = jk[kk];
        return {
          cosmetics: Qk.map(((kk, Gk) => [kk, mk[Gk]])),
          size: 0 === kk ? 1.15 : .85,
          heldGun: {
            name: Gk,
            aimed: 0 === kk
          },
          showAfterMs: Qm[kk]
        }
      }))), [jk, Mk]);
      return (0, wk.jsxs)("div", {
        className: Rk()("FrontlineRoundEnd", `Result-${xk}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, wk.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, wk.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, wk.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, wk.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, wk.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (ek = ck(cm[xk]), /\p{Script=Arabic}/u.test(ek) ? [ek] : (0, fk.c)(ek)).map(((kk, mk) => (0, wk.jsx)("span", {
              style: {
                "--letter": mk
              },
              children: kk
            }, mk)))]
          }), (0, wk.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Hk && "victory" === xk && (0, wk.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: ck("frontlineRoundEnd:comeback")
            }), (0, wk.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, wk.jsx)("b", {
                className: "Friendly",
                children: Jk
              }), " \u2013 ", (0, wk.jsx)("b", {
                className: "Enemy",
                children: dk
              })]
            })]
          })]
        }), Mk.length > 0 && (0, wk.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Mk.length
          },
          children: [(0, wk.jsx)(hk.Suspense, {
            fallback: null,
            children: (0, wk.jsx)(Gm, {
              className: "FrontlineRoundEndLineup",
              players: nk
            })
          }), Mk.map((kk => (0, wk.jsx)(dm, {
            mvp: jk[kk],
            place: kk
          }, kk)))]
        }), (0, wk.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: ck("frontlineRoundEnd:nextFront", {
            map: Zk,
            seconds: String(Gk)
          })
        })]
      });
      var ek
    }));

    function dm(kk) {
      let {
        mvp: mk,
        place: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ik.F)(), [hk, ck, xk, Hk, Jk] = mk, [dk, Zk] = Qk(function(kk, mk) {
        return 1 === mk && "damage" !== kk ? `frontlineRoundEnd:${kk}One` : `frontlineRoundEnd:${kk}`
      }(xk, Hk), {
        name: "\0",
        count: Hk.toLocaleString()
      }).split("\0");
      return (0, wk.jsxs)("div", {
        className: Rk()("FrontlineMvpCard", `Place-${Gk+1}`, `Team-${ck}`),
        style: {
          "--revealMs": `${Qm[Gk]}ms`
        },
        children: [(0, wk.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, wk.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, wk.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Qk(xm[Gk])
        }), (0, wk.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [dk, (0, wk.jsx)("span", {
            className: "FrontlineMvpName",
            children: hk
          }), Zk]
        }), (0, wk.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Jk
        })]
      })
    }
    const Zm = function(kk, mk, Gk, Qk) {
      let {
        localPlayerId: Hk
      } = Qk;
      const Jk = new ak,
        dk = new km;
      let Zk = null,
        jk = null,
        Mk = null,
        nk = null,
        ek = null,
        Xk = [!1, !1];
      const Uk = () => {
        var kk, mk;
        const [Gk, Qk] = Xk;
        null === (kk = jk) || void 0 === kk || kk.pT(!Gk), null === (mk = Mk) || void 0 === mk || mk.pT(!Qk)
      };
      return {
        onCreate: kk => {
          Zk = kk, jk = new qk(kk, Hk), Mk = new xk.d(kk, Hk), nk = new Fk(Jk), Uk(), ek = (0, ck.S)((0, hk.createElement)(hk.Fragment, null, (0, hk.createElement)(tk, {
            hud: Jk,
            crosshair: jk,
            damage: Mk,
            markers: nk
          }), (0, hk.createElement)(Hm, {
            controller: dk
          })))
        },
        onClose: () => {
          var kk, mk, Gk, Qk;
          null === (kk = ek) || void 0 === kk || kk(), null === (mk = jk) || void 0 === mk || mk.dispose(), jk = null, null === (Gk = Mk) || void 0 === Gk || Gk.dispose(), Mk = null, null === (Qk = nk) || void 0 === Qk || Qk.points.dispose(), nk = null, Zk = null
        },
        onAfterRender: (kk, mk) => {
          var Gk, Qk, hk, ck, xk;
          null === (Gk = jk) || void 0 === Gk || Gk.frame(kk, mk.tanHalfFovY), null === (Qk = Mk) || void 0 === Qk || Qk.frame(mk.cameraHeading), null === (hk = nk) || void 0 === hk || hk.frame(mk, null !== (ck = null === (xk = Zk) || void 0 === xk ? void 0 : xk.getPositionView(Hk)) && void 0 !== ck ? ck : null)
        },
        onReceivedMessageFromServer: (kk, mk) => {
          "frontlineHud" === kk ? Jk.fj(mk) : "frontlineScoreboard" === kk ? Jk.receiveScoreboard(mk) : "frontlineRoundEnd" === kk ? dk.fj(mk) : "frontlinePrefs" === kk && (Xk = mk, Uk())
        }
      }
    }
  },
  65752: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(1322);
    const ck = (0, Qk.memo)((function(kk) {
      let {
        controller: mk
      } = kk;
      return (0, hk.jsxs)("div", {
        className: "DamageFeedback",
        ref: mk.bindElement,
        children: [(0, hk.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, hk.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, hk.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65743: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk
    });
    var Qk = Gk(4260),
      hk = Gk(27);
    const ck = "DamageFeedbackArcsShown",
      xk = "DamageFeedbackLowShown",
      Hk = .45,
      Jk = .2;
    class dk {
      constructor(kk, mk) {
        let {
          arcs: Gk = !0,
          edgeGlow: Qk = !0,
          lowHealthShade: ck = !0,
          enabled: xk = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = kk, this.localPlayerId = mk, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.YQ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
          var mk, Gk;
          this.clearHits(), this.root = kk, this.lowLayer = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== mk ? mk : null, this.arcLayer = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackArcs")) && void 0 !== Gk ? Gk : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Gk,
          edgeGlow: Qk,
          lowHealthShade: ck
        }, this.enabled = xk, this.token = hk.l.subscribe("damagedByOtherPlayer", (kk => {
          let {
            direction: mk,
            wQ: Gk
          } = kk;
          this.onHurt(mk, Gk)
        })), this.syncHealth(), this.showBodyClasses()
      }
      pT(kk) {
        kk !== this.enabled && (this.enabled = kk, this.showBodyClasses(), kk || this.clearHits(), this.showRoot())
      }
      frame(kk) {
        this.syncHealth(), this.cameraHeading = kk;
        for (const mk of this.arcs) this.drawArcAngle(mk)
      }
      dispose() {
        hk.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ck, xk)
      }
      showBodyClasses() {
        document.body.classList.toggle(ck, this.enabled && this.parts.arcs), document.body.classList.toggle(xk, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var kk;
        const mk = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null;
        Gk !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Gk);
        const hk = (0, Qk.d)(mk, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ck = (0, Qk.d)(mk, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          xk = (0, Qk.d)(mk, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(hk, this.readHealth) && Object.is(ck, this.readShield) && Object.is(xk, this.readMaxHealth)) return;
        if (this.readHealth = hk, this.readShield = ck, this.readMaxHealth = xk, null === hk || void 0 === hk || !xk) return this.lastHealthPool = null, this.maxHealth = null, this.YQ = 1, this.dead = !1, void this.drawLow();
        const Hk = hk + (null !== ck && void 0 !== ck ? ck : 0);
        if (null !== this.lastHealthPool && Hk < this.lastHealthPool) {
          const kk = performance.now(),
            mk = (this.lastHealthPool - Hk) / xk;
          this.lastDrop = kk - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + mk,
            at: this.lastDrop.at
          } : {
            frac: mk,
            at: kk
          }
        }
        this.dead = hk <= 0, this.dead && this.clearHits(), this.lastHealthPool = Hk, this.maxHealth = xk, this.YQ = hk > 0 ? hk / xk : 1, this.drawLow()
      }
      onHurt(kk, mk) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Gk = Math.min(1, this.takeDamageFrac(mk) / .3);
        null !== kk && this.parts.arcs && this.showArc(kk, Gk), this.parts.edgeGlow && this.flashEdge(null === kk ? null : kk - this.cameraHeading, .4 + .6 * Gk)
      }
      takeDamageFrac(kk) {
        if (void 0 !== kk && this.maxHealth) return kk / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: mk
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, mk
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const kk = jk((Hk - this.YQ) / .25),
          mk = jk((Jk - this.YQ) / .15000000000000002),
          Gk = this.YQ < Hk;
        this.lowLayer.classList.toggle("Active", Gk), this.lowLayer.classList.toggle("Critical", this.YQ < Jk), this.lowLayer.style.opacity = String(Gk ? .55 + .3 * kk + .15 * mk : 0)
      }
      showArc(kk, mk) {
        var Gk, Qk;
        if (!this.arcLayer) return;
        let hk = this.arcs.find((mk => Zk(mk.direction, kk) < .6));
        if (!hk) {
          const mk = document.createElement("div");
          mk.className = "DamageFeedbackArc", mk.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(mk), hk = {
            element: mk,
            direction: kk,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(hk)
        }
        hk.direction = kk, this.drawArcAngle(hk);
        const ck = hk.fade ? Number(getComputedStyle(hk.element).opacity) : 0;
        null === (Gk = hk.fade) || void 0 === Gk || Gk.cancel(), null === (Qk = hk.pop) || void 0 === Qk || Qk.cancel(), hk.element.style.opacity = "1";
        const xk = hk.element.animate([{
          opacity: ck
        }, {
          opacity: 1
        }], 144);
        hk.fade = xk, hk.pop = hk.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * mk
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Hk = hk;
        xk.onfinish = () => {
          if (Hk.fade !== xk) return;
          const kk = Hk.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          kk.startTime = xk.startTime, Hk.fade = kk, kk.onfinish = () => {
            Hk.fade === kk && (Hk.element.remove(), Mk(this.arcs, Hk))
          }
        }
      }
      drawArcAngle(kk) {
        const mk = kk.direction - this.cameraHeading;
        (null === kk.drawnAngle || Math.abs(mk - kk.drawnAngle) > .005) && (kk.drawnAngle = mk, kk.element.style.rotate = `${mk}rad`)
      }
      flashEdge(kk, mk) {
        var Gk, Qk, hk;
        if (!this.root) return;
        let ck = this.flashes.find((mk => null === mk.angle || null === kk ? mk.angle === kk : Zk(mk.angle, kk) < .5));
        if (!ck) {
          const mk = document.createElement("div");
          mk.className = "DamageFeedbackFlash";
          const Gk = mk.appendChild(document.createElement("div"));
          Gk.className = "DamageFeedbackFlashGlow", this.root.insertBefore(mk, this.arcLayer), ck = {
            element: mk,
            glow: Gk,
            angle: kk,
            level: 0,
            animation: null
          }, this.flashes.push(ck)
        }
        const xk = null === (Gk = ck.animation) || void 0 === Gk || null === (Qk = Gk.effect) || void 0 === Qk ? void 0 : Qk.getComputedTiming().progress,
          Hk = null === xk || void 0 === xk ? 0 : ck.level * (1 - xk);
        ck.level = Math.min(1, Math.max(mk, Hk + .6 * mk)), ck.angle = kk;
        const {
          x: Jk,
          y: dk,
          rx: jk,
          ry: nk
        } = function(kk, mk) {
          const Gk = window.innerWidth,
            Qk = window.innerHeight;
          if (null === kk) return {
            x: Gk / 2,
            y: Qk / 2,
            rx: 0,
            ry: 0
          };
          const hk = Math.sin(kk),
            ck = -Math.cos(kk),
            xk = Gk / 2 / Math.max(1e-6, Math.abs(hk)),
            Hk = Qk / 2 / Math.max(1e-6, Math.abs(ck)),
            Jk = Math.min(xk, Hk),
            dk = Math.round(Gk / 2 + hk * Jk),
            Zk = Math.round(Qk / 2 + ck * Jk),
            jk = Qk / 100 * (.85 + .25 * mk),
            Mk = xk <= Hk,
            nk = Math.round((Mk ? 30 : 74) * jk),
            ek = Math.round((Mk ? 58 : 26) * jk);
          return {
            x: dk,
            y: Zk,
            rx: nk,
            ry: ek
          }
        }(kk, ck.level), {
          style: ek
        } = ck.glow;
        ck.glow.classList.toggle("Everywhere", null === kk), ek.setProperty("--glowX", `${Jk}px`), ek.setProperty("--glowY", `${dk}px`), ek.setProperty("--glowRx", `${jk}px`), ek.setProperty("--glowRy", `${nk}px`), ck.element.style.transformOrigin = `${Jk}px ${dk}px`, null === (hk = ck.animation) || void 0 === hk || hk.cancel();
        const Xk = ck.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ck.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ck.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ck.level
        });
        ck.animation = Xk;
        const Uk = ck;
        Xk.onfinish = () => {
          Uk.animation === Xk && (Uk.element.remove(), Mk(this.flashes, Uk))
        }
      }
      clearHits() {
        for (const Qk of this.arcs) {
          var kk, mk;
          null === (kk = Qk.fade) || void 0 === kk || kk.cancel(), Qk.fade = null, null === (mk = Qk.pop) || void 0 === mk || mk.cancel(), Qk.element.remove()
        }
        this.arcs.length = 0;
        for (const Qk of this.flashes) {
          var Gk;
          null === (Gk = Qk.animation) || void 0 === Gk || Gk.cancel(), Qk.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Zk(kk, mk) {
      return Math.abs(Math.atan2(Math.sin(kk - mk), Math.cos(kk - mk)))
    }

    function jk(kk) {
      return Math.max(0, Math.min(1, kk))
    }

    function Mk(kk, mk) {
      const Gk = kk.indexOf(mk); - 1 !== Gk && kk.splice(Gk, 1)
    }
  },
  9513: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    const Qk = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function hk(kk) {
      return null === Qk ? Array.from(kk) : Array.from(Qk.segment(kk), (kk => {
        let {
          segment: mk
        } = kk;
        return mk
      }))
    }
  },
  65519: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => ck
    });
    const Qk = new WeakMap;

    function hk(kk) {
      let mk = Qk.get(kk);
      return mk || (mk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Qk.set(kk, mk)), mk
    }

    function ck(kk, mk) {
      const Gk = hk(kk);
      Gk.hidden !== mk && (Gk.hidden = mk, kk.hidden = mk)
    }

    function xk(kk, mk, Gk) {
      const Qk = hk(kk);
      Qk.x === mk && Qk.y === Gk || (Qk.x = mk, Qk.y = Gk, kk.style.translate = `${mk}vw ${Gk}vh`)
    }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);