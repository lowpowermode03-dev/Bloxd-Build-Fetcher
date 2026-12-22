export const id = 143;
export const ids = [143];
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
  7909: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(1922),
      Hk = Gk(5240),
      Jk = Gk(822),
      dk = Gk(5189),
      Zk = Gk(6507),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        game: mk
      } = kk;
      const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Qk = (0, dk.c)(mk, Gk),
        Mk = (0, Hk.e)(Qk),
        nk = void 0 !== Mk.blurhash;
      return (0, jk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
          loaderType: "Secondary"
        }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
          className: hk()("SchematicImage", Zk.f, {
            SchematicImageFadeIn: Mk.fadeIn && !nk
          }),
          style: (0, Zk.d)(Mk),
          children: (0, jk.jsx)(Zk.b, {
            image: Mk
          })
        }), Mk.failed && (0, jk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jk.jsx)(ck.c, {
            name: "face-dizzy"
          })
        })]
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
  7918: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        columns: mk,
        rows: Gk,
        getRowKey: hk,
        renderRow: Hk,
        className: Jk,
        style: dk
      } = kk;
      return (0, xk.jsxs)("table", {
        className: ck()("Table", Jk),
        style: dk,
        children: [(0, xk.jsx)("thead", {
          children: (0, xk.jsx)("tr", {
            children: mk.map((kk => (0, xk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, xk.jsx)("tbody", {
          children: Gk.map(((kk, mk) => (0, xk.jsx)(Qk.Fragment, {
            children: Hk(kk, mk)
          }, hk(kk))))
        })]
      })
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
  42141: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => ck,
      i: () => Mk,
      j: () => Hk,
      k: () => Jk,
      n: () => nk,
      r: () => dk
    });
    var Qk = Gk(27),
      hk = Gk(1724);
    const ck = "clientGameKillfeedChanged";
    let xk = null;

    function Hk() {
      return (0, hk.g)() ? null : xk
    }

    function Jk() {
      Qk.l.Ij(ck)
    }

    function dk(kk) {
      return xk = kk, Jk(), () => {
        xk === kk && (xk = null, Jk())
      }
    }
    const Zk = "clientGameHeldItemLabelChanged";
    let jk = null;

    function Mk() {
      return (0, hk.g)() ? null : jk
    }

    function nk(kk) {
      return jk = kk, Qk.l.Ij(Zk), () => {
        jk === kk && (jk = null, Qk.l.Ij(Zk))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);