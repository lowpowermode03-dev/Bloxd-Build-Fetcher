export const id = 143;
export const ids = [143];
export const modules = {
  42380: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      h: () => hI,
      k: () => HI,
      n: () => zI,
      o: () => TI,
      r: () => pI,
      v: () => BI
    });
    var AI = eI(39175),
      XI = eI(4155),
      aI = eI(4162),
      KI = eI(12583),
      SI = eI(1840),
      fI = eI(6488),
      GI = eI(73),
      uI = eI(97),
      yI = eI(1336);

    function TI() {
      var II;
      return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
        children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
      })
    }

    function HI(II) {
      var LI;
      let {
        show: eI
      } = II;
      (0, SI.m)(XI.g, (0, XI.w)());
      const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
      return (0, GI.useEffect)((() => {
        var II;
        eI || (null === fI || void 0 === fI || null === (II = fI.onClose) || void 0 === II || II.call(fI), (0, aI.p)())
      }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
        showing: eI,
        globallyUniqueKey: "clientGameMenu",
        children: null === fI || void 0 === fI ? void 0 : fI.content
      })
    }
    const vI = new Map;

    function cI(II) {
      let LI = vI.get(II);
      return LI || (LI = new fI.b, vI.set(II, LI)), LI
    }

    function JI(II) {
      let {
        placement: LI = "bottom"
      } = II;
      const eI = (0, GI.useRef)(null);
      return (0, GI.useLayoutEffect)((() => cI(LI).claim(eI.current)), [LI]), (0, yI.jsx)("div", {
        ref: eI,
        id: `clientGameHud-${LI}`,
        style: {
          display: "contents"
        }
      })
    }

    function BI(II) {
      return (0, fI.e)(cI(II))
    }

    function hI(II) {
      let {
        children: LI,
        placement: eI = "bottom"
      } = II;
      const AI = BI(eI);
      return AI ? (0, uI.createPortal)(LI, AI) : null
    }
    const pI = new fI.b;

    function zI() {
      const II = (0, fI.e)(pI);
      return (0, yI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, yI.jsx)(JI, {
          placement: "topCentre"
        })
      })
    }
  },
  7784: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(1864),
      SI = eI(5083),
      fI = eI(813),
      GI = eI(5043),
      uI = eI(6367),
      yI = eI(1336);

    function TI(II) {
      let {
        game: LI
      } = II;
      const eI = (0, fI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AI = (0, GI.e)(LI, eI),
        TI = (0, SI.c)(AI),
        HI = void 0 !== TI.blurhash;
      return (0, yI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
          loaderType: "Secondary"
        }), !TI.failed && (null !== TI.src || HI) && (0, yI.jsx)("div", {
          className: XI()("SchematicImage", uI.j, {
            SchematicImageFadeIn: TI.fadeIn && !HI
          }),
          style: (0, uI.h)(TI),
          children: (0, yI.jsx)(uI.d, {
            image: TI
          })
        }), TI.failed && (0, yI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, yI.jsx)(aI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39175: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(6834),
      XI = eI(6826);

    function aI(II) {
      let {
        children: LI,
        showing: eI,
        globallyUniqueKey: aI,
        alwaysMountChildren: KI = !1,
        doGameplayStartStopOnShow: SI = !0,
        keepsMovement: fI = !1
      } = II;
      return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
    }
  },
  7793: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1336);

    function SI(II) {
      let {
        columns: LI,
        rows: eI,
        getRowKey: XI,
        renderRow: SI,
        className: fI,
        style: GI
      } = II;
      return (0, KI.jsxs)("table", {
        className: aI()("Table", fI),
        style: GI,
        children: [(0, KI.jsx)("thead", {
          children: (0, KI.jsx)("tr", {
            children: LI.map((II => (0, KI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, KI.jsx)("tbody", {
          children: eI.map(((II, LI) => (0, KI.jsx)(AI.Fragment, {
            children: SI(II, LI)
          }, XI(II))))
        })]
      })
    }
  },
  12858: (II, LI, eI) => {
    eI.d(LI, {
      B: () => UI,
      C: () => JI,
      G: () => lI,
      I: () => vI,
      b: () => CI,
      c: () => dI,
      d: () => HI,
      f: () => pI,
      g: () => zI,
      i: () => uI,
      j: () => fI,
      n: () => GI,
      r: () => yI,
      s: () => TI,
      u: () => cI,
      y: () => wI,
      z: () => mI
    });
    var AI = eI(73),
      XI = eI(4910),
      aI = eI(4284),
      KI = eI(29),
      SI = eI(6466);
    const fI = 8,
      GI = "InGameHeaderContainer",
      uI = "TopLeftStack",
      yI = `.${GI}, .${uI}`,
      TI = "TopRightElements",
      HI = "--InGameHeaderRowsHeight";

    function vI(II, LI, eI) {
      const AI = new ResizeObserver((() => {
        const AI = `${II.offsetHeight}px`;
        LI.style.getPropertyValue(eI) !== AI && LI.style.setProperty(eI, AI)
      }));
      return AI.observe(II), () => {
        AI.disconnect(), LI.style.removeProperty(eI)
      }
    }
    const cI = "TopRightAlerts";

    function JI(II) {
      const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const LI = document.querySelector(yI),
          eI = document.querySelector(`.${TI}`),
          AI = () => {
            const AI = II.getBoundingClientRect(),
              XI = LI ? LI.getBoundingClientRect().right : 0,
              KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
              SI = AI.left < XI + fI,
              GI = AI.right > KI - fI;
            aI(SI || GI)
          };
        AI();
        const XI = new ResizeObserver(AI);
        return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
          XI.disconnect()
        }
      }), [II, LI]), eI
    }
    const BI = `.InGameUi .${GI}, .InGameUi .${uI}`,
      hI = [BI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pI = `.InGameUi .${TI}`,
      zI = `${pI} .${SI.d}`,
      dI = "cornerPushed",
      CI = 1e3;

    function wI(II, LI, eI) {
      for (const AI of eI) LI.includes(AI) || II.observe(AI);
      for (const AI of LI) eI.includes(AI) || II.unobserve(AI);
      return eI
    }

    function mI(II, LI) {
      return sI(II).some((II => WI(II, LI)))
    }

    function UI(II, LI) {
      return sI(II).some((II => {
        var eI;
        return II.getBoundingClientRect().bottom > LI.top && 0 !== (null === (eI = II.closest(`.${SI.j}-exit`)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().height) && WI(II, LI)
      }))
    }

    function sI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
    }

    function WI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
    }
    const FI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [SI, GI] = (0, AI.useState)(FI), uI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const AI = new ResizeObserver((() => {
          vI()
        }));
        AI.observe(II), LI && LI !== II && AI.observe(LI);
        let SI = [],
          yI = null;

        function TI(II, LI, eI) {
          GI((AI => AI.top === II && AI.bottom === LI && AI.belowToasts === eI ? AI : {
            top: II,
            bottom: LI,
            belowToasts: eI
          }))
        }

        function HI(II) {
          var eI, AI;
          const XI = null !== (eI = null === LI || void 0 === LI || null === (AI = LI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          return Math.ceil(II + fI / 2) - Math.round(XI)
        }

        function vI() {
          var LI;
          const aI = II.getBoundingClientRect(),
            KI = Math.ceil(aI.bottom),
            GI = function() {
              var II, LI;
              const eI = hI.map((II => document.querySelector(II))).filter((II => null !== II));
              yI = XI ? document.querySelector(zI) : null;
              const aI = null === (II = yI) || void 0 === II ? void 0 : II.closest(pI),
                KI = null === (LI = yI) || void 0 === LI ? void 0 : LI.closest(`.${cI}`);
              return SI = wI(AI, SI, yI && aI && KI ? [...eI, yI, aI, KI] : eI), eI
            }(),
            uI = function(II) {
              if (!yI) return null;
              const LI = yI.getBoundingClientRect();
              return LI.height <= 0 ? null : mI(yI, II) ? HI(LI.bottom) : null
            }(aI),
            vI = GI.filter((II => {
              const LI = II.getBoundingClientRect();
              return LI.width > 0 && LI.height > 0 && aI.left < LI.right + fI && aI.right > LI.left - fI
            }));
          if (0 === vI.length && !eI) return void TI(null, KI, uI);
          const JI = GI.find((II => II.matches(BI)));
          TI(HI(Math.max(null !== (LI = null === JI || void 0 === JI ? void 0 : JI.getBoundingClientRect().bottom) && void 0 !== LI ? LI : 0, ...vI.map((II => II.getBoundingClientRect().bottom)))), KI, uI)
        }
        uI.current = vI;
        const JI = setInterval(vI, CI);
        vI(), window.addEventListener("resize", vI);
        const dI = (0, KI.j)(aI.i, vI);
        return () => {
          uI.current = null, AI.disconnect(), clearInterval(JI), window.removeEventListener("resize", vI), dI()
        }
      }), [II, LI, eI, XI]), (0, AI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [SI.top, SI.belowToasts]), SI
    }
  },
  42394: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      e: () => XI,
      i: () => aI
    });
    var AI = eI(73);

    function XI(II) {
      return SI(II, fI)
    }

    function aI(II) {
      return SI(II, GI)
    }

    function KI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function SI(II, LI) {
      const [, eI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        if (0 === II) return;
        const AI = window.setInterval((() => {
          const AI = LI(II);
          eI((LI => (null === LI || void 0 === LI ? void 0 : LI.endsAt) === II && LI.value === AI ? LI : {
            endsAt: II,
            value: AI
          }))
        }), 250);
        return () => {
          window.clearInterval(AI)
        }
      }), [II, LI]), LI(II)
    }

    function fI(II) {
      return (II - performance.now()) / 1e3
    }

    function GI(II) {
      return Math.max(0, Math.ceil(fI(II)))
    }
  },
  12583: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    let AI = null;
    const XI = function(II) {
        const LI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AI = LI, () => {
          AI === LI && (AI = null)
        }
      },
      aI = () => {
        var II;
        return null !== (II = AI) && void 0 !== II && II.canCycle() ? AI.cycle : null
      }
  },
  42157: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      g: () => aI,
      h: () => TI,
      l: () => SI,
      p: () => fI,
      s: () => HI,
      w: () => GI
    });
    var AI = eI(29),
      XI = eI(1713);
    const aI = "clientGameKillfeedChanged";
    let KI = null;

    function SI() {
      return (0, XI.g)() ? null : KI
    }

    function fI() {
      AI.i.zy(aI)
    }

    function GI(II) {
      return KI = II, fI(), () => {
        KI === II && (KI = null, fI())
      }
    }
    const uI = "clientGameHeldItemLabelChanged";
    let yI = null;

    function TI() {
      return (0, XI.g)() ? null : yI
    }

    function HI(II) {
      return yI = II, AI.i.zy(uI), () => {
        yI === II && (yI = null, AI.i.zy(uI))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);