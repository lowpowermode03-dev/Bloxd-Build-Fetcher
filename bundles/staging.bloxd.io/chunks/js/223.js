export const id = 223;
export const ids = [223];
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
  65289: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      h: () => Hk,
      j: () => hk
    });
    const Qk = 1 / .6;

    function hk(kk, mk, Gk) {
      return {
        at: kk,
        colours: [mk, Gk],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ck = {
      kind: "smokePuff"
    };

    function xk(kk) {
      const [
        [mk, Gk, Qk],
        [hk, ck, xk]
      ] = kk.colours, [Hk, Jk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, dk = {
        minColor: [mk, Gk, Qk, Hk],
        maxColor: [hk, ck, xk, Jk]
      }, Zk = [{
        timeFraction: 0,
        ...dk
      }];
      return kk.hold && Zk.push({
        timeFraction: kk.hold,
        ...dk
      }), Zk.push({
        timeFraction: 1,
        minColor: [mk, Gk, Qk, 0],
        maxColor: [hk, ck, xk, 0]
      }), Zk
    }
    class Hk {
      constructor(kk, mk, Gk) {
        this.style = kk, this.capacity = mk, this.half = Gk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, mk, Gk) {
        var Qk;
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gk === this.lastFrame) return !1;
        if (this.lastFrame = Gk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ck = null !== (Qk = this.particles) && void 0 !== Qk ? Qk : this.make(kk, mk, Gk);
        return ck && (ck.moveTo(mk, this.half), ck.emit(hk)), !0
      }
      make(kk, mk, Gk) {
        if (Gk - this.failedFrame < this.retryFrames && Gk >= this.failedFrame) return null;
        const hk = kk.createParticles(function(kk, mk) {
          var Gk, hk;
          return {
            texture: null !== (Gk = kk.texture) && void 0 !== Gk ? Gk : kk.soft ? ck : "square_particle",
            capacity: mk,
            minLifeTime: kk.life[0] / Qk,
            maxLifeTime: kk.life[1] / Qk,
            minEmitPower: kk.power[0] * Qk,
            maxEmitPower: kk.power[1] * Qk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Qk * Qk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (hk = kk.ramp, hk.map((kk => {
              let {
                at: mk,
                colours: [
                  [Gk, Qk, hk],
                  [ck, xk, Hk]
                ],
                alpha: Jk
              } = kk;
              return {
                timeFraction: mk,
                minColor: [Gk, Qk, hk, Jk],
                maxColor: [ck, xk, Hk, Jk]
              }
            }))) : xk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: mk,
          half: this.half
        });
        return hk.isLive() ? (this.retryFrames = 0, this.particles = hk, hk) : (hk.dispose(), this.failedFrame = Gk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65842: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(110);
    class hk {
      constructor(kk, mk) {
        this.api = kk, this.style = mk, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Qk.isMobile)() ? mk.touch : mk.desktop;
        const {
          half: Gk,
          low: hk,
          high: ck
        } = mk.box;
        this.boxHalfExtents = [Gk, (ck - hk) / 2, Gk]
      }
      onAfterRender(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gk = performance.now(),
          Qk = 0 === this.lastMs ? 0 : Math.min(Gk - this.lastMs, 250) / 1e3;
        this.lastMs = Gk;
        const {
          half: hk,
          low: ck,
          high: xk
        } = this.style.box, Hk = Math.hypot(kk[0] - this.last[0], kk[1] - this.last[1], kk[2] - this.last[2]) > hk;
        if (this.last[0] = kk[0], this.last[1] = kk[1], this.last[2] = kk[2], Hk && this.dispose(), (Hk || Gk >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Gk + 250, this.roofed = this.hasRoof(kk)), !this.api.particlesEnabled()) return void this.dispose();
        const Jk = this.tier.perS * mk;
        if (this.roofed || Jk <= 0) return void(this.budget = 0);
        const dk = this.at;
        let Zk;
        dk[0] = kk[0], dk[1] = kk[1] + (ck + xk) / 2, dk[2] = kk[2], this.system ? (this.budget = Math.min(this.budget + Jk * Qk, Jk / 4), Zk = Math.floor(this.budget), this.budget -= Zk) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: dk,
          half: this.boxHalfExtents
        }), Zk = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Zk > 0 && (this.system.moveTo(dk, this.boxHalfExtents), this.system.emit(Zk))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var kk;
        null === (kk = this.system) || void 0 === kk || kk.dispose(), this.system = null
      }
      hasRoof(kk) {
        let [mk, Gk, Qk] = kk;
        const hk = Math.floor(mk),
          ck = Math.floor(Qk);
        let xk = 0;
        for (let Hk = Math.floor(Gk) + 1; Hk <= Math.floor(Gk) + this.style.box.high; Hk++)
          if (xk = this.api.isSolidToPlayerBlockId(this.api.getBlockId(hk, Hk, ck)) ? xk + 1 : 0, xk >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65848: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      h: () => Jk
    });
    var Qk = Gk(3922),
      hk = Gk(65289);

    function ck(kk, mk, Gk, Qk) {
      let [hk, ck, xk] = kk;
      return [{
        timeFraction: 0,
        minColor: [hk, ck, xk, 0]
      }, {
        timeFraction: Gk,
        minColor: [hk, ck, xk, mk]
      }, {
        timeFraction: Qk,
        minColor: [hk, ck, xk, mk]
      }, {
        timeFraction: 1,
        minColor: [hk, ck, xk, 0]
      }]
    }
    const xk = [8, 12],
      Hk = .3,
      Jk = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: xk[0] / hk.e,
          maxLifeTime: xk[1] / hk.e,
          minEmitPower: 1.1 * hk.e * .8,
          maxEmitPower: 1.1 * hk.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Hk, -1, Hk],
          colorGradients: ck([245, 250, 255], .9, .12, .85),
          blendMode: Qk.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      dk = [.9, 1.2],
      Zk = [.04, .1],
      jk = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: dk[0] / hk.e,
          maxLifeTime: dk[1] / hk.e,
          minEmitPower: 14 * hk.e * .9,
          maxEmitPower: 14 * hk.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Zk[0], -1, Zk[0]],
          dir2: [Zk[1], -1, Zk[1]],
          colorGradients: ck([190, 210, 235], .6, .08, .9),
          blendMode: Qk.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);