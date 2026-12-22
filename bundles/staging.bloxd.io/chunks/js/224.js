export const id = 224;
export const ids = [224];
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
  65323: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => xk,
      j: () => Hk,
      m: () => dk,
      n: () => jk,
      p: () => Mk,
      r: () => Zk
    });
    const Qk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      hk = [0, 1, 2, 0, 2, 3],
      ck = [4, 5];

    function xk(kk, mk, Gk, Qk, hk) {
      for (let xk = 0; xk < 6; xk++) ck.includes(xk) === hk && nk(kk, mk, Gk, Qk, xk)
    }

    function Hk(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < 6; hk++) nk(kk, mk, Gk, Qk, hk)
    }

    function Jk(kk, mk, Gk, Qk, hk) {
      for (let ck = 0; ck < 3; ck++) {
        const [xk, Jk] = [(ck + 1) % 3, (ck + 2) % 3];
        for (const dk of [-1, 1])
          for (const Zk of [-1, 1]) {
            const jk = [Gk[0], Gk[1], Gk[2]];
            jk[xk] += dk * Qk[xk] / 2, jk[Jk] += Zk * Qk[Jk] / 2;
            const Mk = [hk, hk, hk];
            Mk[ck] = Qk[ck] + hk, Hk(kk, mk, jk, Mk)
          }
      }
    }

    function dk(kk, mk, Gk, ck, xk) {
      for (let Hk = 0; Hk < 6; Hk++)
        for (const Jk of [0, 1]) {
          const [dk, Zk, jk] = [Jk + 2, Jk + 1, (Jk + 3) % 4], Mk = kk.length / 3;
          for (const [mk, hk] of [
              [Jk, Zk],
              [dk, Zk],
              [dk, jk],
              [Jk, jk]
            ])
            for (let Jk = 0; Jk < 3; Jk++) {
              const dk = Qk[3 * (4 * Hk + mk) + Jk],
                Zk = Qk[3 * (4 * Hk + hk) + Jk];
              kk.push((dk + (Zk - dk) * xk) * ck / 2 + Gk[Jk])
            }
          for (const kk of hk) mk.push(Mk + kk)
        }
    }

    function Zk(kk, mk, Gk) {
      const Qk = [mk[0] - kk[0], mk[1] - kk[1], mk[2] - kk[2]],
        hk = [(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2],
        ck = [];
      for (let xk = 0; xk < 3; xk++) {
        const Hk = (xk + 1) % 3,
          Jk = (xk + 2) % 3;
        for (const dk of [kk[Hk], mk[Hk]])
          for (const Zk of [kk[Jk], mk[Jk]]) {
            const kk = [0, 0, 0],
              mk = [Gk, Gk, Gk];
            kk[xk] = hk[xk], mk[xk] = Qk[xk] + Gk, kk[Hk] = dk, kk[Jk] = Zk, ck.push([kk, mk])
          }
      }
      return ck
    }

    function jk(kk, mk, Gk) {
      const Qk = mk[0][0],
        hk = [],
        ck = [];
      for (const [xk, Jk] of mk) Hk(hk, ck, [xk[0] - Qk[0], xk[1] - Qk[1], xk[2] - Qk[2]], Jk);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function Mk(kk, mk, Gk, Qk) {
      const hk = [],
        ck = [];
      for (const [xk, Jk, dk, Zk, jk, Mk] of mk) Hk(hk, ck, [Zk + .5, jk + .5, Mk + .5], [xk, Jk, dk]);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function nk(kk, mk, Gk, ck, xk) {
      let [Hk, Jk, dk] = Gk, [Zk, jk, Mk] = ck;
      const nk = kk.length / 3;
      for (let hk = 4 * xk; hk < 4 * xk + 4; hk++) kk.push(Qk[3 * hk] * Zk / 2 + Hk, Qk[3 * hk + 1] * jk / 2 + Jk, Qk[3 * hk + 2] * Mk / 2 + dk);
      for (const Qk of hk) mk.push(nk + Qk)
    }
  },
  65526: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(65519);
    const hk = 5,
      ck = [0, 0, 0],
      xk = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Hk(kk, mk, Gk, Hk, Jk, dk) {
      let [Zk, jk, Mk] = Hk;
      const nk = (Zk + .5 - Gk[0]) ** 2 + (jk - Gk[1]) ** 2 + (Mk + .5 - Gk[2]) ** 2;
      let ek = null;
      nk <= dk ** 2 && (ck[0] = Zk + .5, ck[1] = jk + Jk, ck[2] = Mk + .5, ek = mk.projectWorldPosToViewport(ck));
      const Xk = null !== ek && ek.x > -hk && ek.x < 100 + hk && ek.y > -hk && ek.y < 100 + hk;
      return (0, Qk.g)(kk, !Xk), Xk ? (xk.x = ek.x, xk.y = ek.y, xk.distSq = nk, xk) : null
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
  65512: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Ck,
      G: () => qk,
      J: () => Mk,
      M: () => Xk,
      N: () => gk,
      Q: () => hk,
      c: () => Zk,
      f: () => Jk,
      h: () => pk,
      j: () => dk,
      n: () => Hk,
      o: () => xk,
      q: () => ck,
      u: () => nk,
      v: () => Rk,
      z: () => Pk
    });
    var Qk = Gk(9859);

    function hk(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    const ck = 2e3,
      xk = .005,
      Hk = .001,
      Jk = 2,
      dk = "Fluid Tank",
      Zk = "Coolant Mixer",
      jk = 144;

    function Mk(kk) {
      const mk = kk.split("|")[0];
      return (0, Qk.n)(mk) ? mk === Qk.e ? "cryo" : "water" : null
    }
    const nk = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      ek = 63;

    function Xk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Gk = mk ? function(kk, mk, Gk) {
        const Qk = nk.findIndex((Qk => {
          let [hk, ck, xk] = Qk;
          return hk === kk && ck === mk && xk === Gk
        }));
        return Qk < 0 ? 0 : 1 << Qk
      }(mk[0], mk[1], mk[2]) : 0;
      return "maker" === kk ? {
        kind: kk,
        faces: Gk
      } : "user" === kk ? {
        kind: kk,
        faces: ek & ~Gk
      } : {
        kind: kk,
        faces: ek
      }
    }

    function Uk(kk) {
      return "pipe" === kk || "tank" === kk || "maker" === kk
    }

    function gk(kk, mk, Gk) {
      return 0 !== (kk.faces & 1 << Gk) && 0 !== (mk.faces & 1 << (1 ^ Gk)) && (Uk(kk.kind) || Uk(mk.kind))
    }
    const lk = (kk, mk, Gk, Qk) => ({
        input: kk,
        inputAmount: Qk,
        output: mk,
        outputAmount: Gk
      }),
      pk = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [lk("Uranium Grit", "Uranium Pellet", 1, 12), lk("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [lk("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: jk,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function qk(kk, mk) {
      return 1e3 * (null !== mk && void 0 !== mk ? mk : 0) / kk.opMs
    }

    function Ck(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gk = qk(pk["Coolant Mixer"], jk) * mk;
      return kk <= 0 ? 0 : Math.ceil(kk / Gk - 1e-9)
    }
    const Rk = "baf2Water",
      Pk = "baf2WaterRequest"
  },
  65548: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ik,
      i: () => qk,
      j: () => pk
    });
    var Qk = Gk(9761),
      hk = Gk(9784),
      ck = Gk(9859),
      xk = Gk(65512),
      Hk = Gk(9843);
    const Jk = (0, xk.M)("pipe"),
      dk = (0, xk.M)("tank"),
      Zk = (0, xk.M)("port"),
      jk = "Reactor Port";

    function Mk(kk, mk, Gk) {
      const Qk = new Set([ck.h, ck.e, jk, ...mk, ...Gk, ...kk ? [xk.j] : []]);
      return {
        makers: new Set(mk),
        roots: Qk
      }
    }
    const nk = {
        water: Mk(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xk.c]),
        cryo: Mk(!1, [xk.c], [])
      },
      ek = new Set([...nk.water.roots, ...nk.cryo.roots]),
      Xk = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Uk = hk.h.map((kk => Xk[kk])),
      gk = Uk.map((kk => {
        let [mk, Gk, Qk] = kk;
        return xk.u.findIndex((kk => {
          let [hk, ck, xk] = kk;
          return hk === mk && ck === Gk && xk === Qk
        }))
      }));

    function lk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Gk = Qk.g[kk],
        hk = null === Gk || void 0 === Gk ? void 0 : Gk.meta.rootName,
        Mk = nk[mk];
      if (!hk || !Mk.roots.has(hk)) return null;
      if ((0, ck.n)(hk)) return (0, xk.J)(Gk.name) === mk ? Jk : null;
      if (hk === xk.j) return dk;
      if (hk === jk) return Gk.name.endsWith("|Water") ? Zk : null;
      const [ek, Xk] = Hk.e[(Gk.meta.rot || 1) - 1];
      return (0, xk.M)(Mk.makers.has(hk) ? "maker" : "user", [-ek, 0, -Xk])
    }

    function pk(kk, mk, Gk, hk) {
      let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Hk
      } = nk[ck];
      return Uk.some(((dk, Zk) => {
        var jk, Mk;
        let [nk, ek, Xk] = dk;
        const Uk = kk(mk + nk, Gk + ek, hk + Xk),
          pk = lk(Uk, ck);
        return null !== pk && Hk.has(null !== (jk = null === (Mk = Qk.g[Uk]) || void 0 === Mk ? void 0 : Mk.meta.rootName) && void 0 !== jk ? jk : "") && !(0, xk.N)(Jk, pk, gk[Zk])
      }))
    }

    function qk(kk) {
      const mk = Qk.g[kk];
      return mk ? (0, xk.J)(mk.name) : null
    }
    let Ck = null;

    function Rk(kk) {
      if (!Ck) {
        Ck = new Map;
        for (const kk of ["water", "cryo"])
          for (let mk = 0; mk < 64; mk++)
            for (const Gk of [!1, !0]) Ck.set((0, ck.r)(kk, mk, Gk), {
              CM: kk,
              mask: mk,
              full: Gk
            })
      }
      return Ck.get(kk)
    }
    const Pk = new Map(Array.from({
      length: ck.j + 1
    }, ((kk, mk) => [(0, ck.t)(mk), mk])));

    function Lk(kk, mk, Gk, hk, ck, xk) {
      return Uk.some(((Hk, Jk) => {
        var dk, Zk, jk;
        let [Mk, nk, ek] = Hk;
        if (0 === (xk >> Jk & 1)) return !1;
        const Xk = null !== (dk = null === (Zk = Qk.g[kk(mk + Mk, Gk + nk, hk + ek)]) || void 0 === Zk ? void 0 : Zk.name) && void 0 !== dk ? dk : "",
          Uk = Rk(Xk);
        return Uk ? Uk.CM === ck && Uk.full : (null !== (jk = function(kk) {
          var mk;
          return null !== (mk = Pk.get(kk)) && void 0 !== mk ? mk : null
        }(Xk)) && void 0 !== jk ? jk : 0) > 0
      }))
    }
    class ik {
      constructor() {
        this.reshapeOffsets = Uk
      }
      handles(kk) {
        return null !== qk(kk)
      }
      affects(kk) {
        var mk, Gk;
        return ek.has(null !== (mk = null === (Gk = Qk.g[kk]) || void 0 === Gk ? void 0 : Gk.meta.rootName) && void 0 !== mk ? mk : "")
      }
      placedBy(kk) {
        var mk;
        return (null === (mk = Qk.g[kk]) || void 0 === mk ? void 0 : mk.meta.rootName) === ck.e ? ck.h : null
      }
      shape(kk, mk, Gk, hk, Hk, dk) {
        var Zk, jk, Mk;
        const nk = null !== (Zk = null === (jk = Qk.g[Hk]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Zk ? Zk : "",
          ek = dk || nk !== ck.h ? null !== (Mk = (0, xk.J)(nk)) && void 0 !== Mk ? Mk : "water" : function(kk, mk, Gk, Qk) {
            return Uk.some(((hk, ck) => {
              let [Hk, dk, Zk] = hk;
              const jk = lk(kk(mk + Hk, Gk + dk, Qk + Zk), "cryo");
              return null !== jk && "port" !== jk.kind && (0, xk.N)(Jk, jk, gk[ck])
            })) ? "cryo" : "water"
          }(kk, mk, Gk, hk),
          Xk = function(kk, mk, Gk, Qk) {
            let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              ck = 0;
            return Uk.forEach(((Hk, dk) => {
              let [Zk, jk, Mk] = Hk;
              const nk = lk(kk(mk + Zk, Gk + jk, Qk + Mk), hk);
              nk && (0, xk.N)(Jk, nk, gk[dk]) && (ck |= 1 << dk)
            })), ck
          }(kk, mk, Gk, hk, ek),
          pk = dk ? function(kk) {
            var mk;
            return !0 === (null === (mk = Rk(kk)) || void 0 === mk ? void 0 : mk.full)
          }(nk) : Lk(kk, mk, Gk, hk, ek, Xk);
        return (0, Qk.h)((0, ck.r)(ek, Xk, pk))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);