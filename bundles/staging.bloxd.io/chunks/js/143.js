export const id = 143;
export const ids = [143];
export const modules = {
  42453: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF,
      f: () => vF,
      g: () => CF,
      j: () => MF,
      n: () => AF,
      q: () => QF,
      u: () => bF
    });
    var EF = yF(39270),
      VF = yF(4263),
      UF = yF(4271),
      ZF = yF(12743),
      pF = yF(1920),
      uF = yF(6615),
      HF = yF(70),
      NF = yF(87),
      rF = yF(1343);

    function AF() {
      var FF;
      return (0, pF.g)(VF.c, (0, VF.z)()), (0, rF.jsx)(rF.Fragment, {
        children: null === (FF = (0, VF.z)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function CF(FF) {
      var LF;
      let {
        show: yF
      } = FF;
      (0, pF.g)(VF.c, (0, VF.z)());
      const uF = null === (LF = (0, VF.z)()) || void 0 === LF ? void 0 : LF.menu;
      return (0, HF.useEffect)((() => {
        var FF;
        yF || (null === uF || void 0 === uF || null === (FF = uF.onClose) || void 0 === FF || FF.call(uF), (0, UF.k)())
      }), [yF, uF]), (0, HF.useEffect)((() => yF ? (0, ZF.e)(UF.r, UF.f) : void 0), [yF]), (0, rF.jsx)(EF.b, {
        showing: yF,
        globallyUniqueKey: "clientGameMenu",
        children: null === uF || void 0 === uF ? void 0 : uF.content
      })
    }
    const JF = new Map;

    function GF(FF) {
      let LF = JF.get(FF);
      return LF || (LF = new uF.c, JF.set(FF, LF)), LF
    }

    function eF(FF) {
      let {
        placement: LF = "bottom"
      } = FF;
      const yF = (0, HF.useRef)(null);
      return (0, HF.useLayoutEffect)((() => GF(LF).claim(yF.current)), [LF]), (0, rF.jsx)("div", {
        ref: yF,
        id: `clientGameHud-${LF}`,
        style: {
          display: "contents"
        }
      })
    }

    function bF(FF) {
      return (0, uF.e)(GF(FF))
    }

    function vF(FF) {
      let {
        children: LF,
        placement: yF = "bottom"
      } = FF;
      const EF = bF(yF);
      return EF ? (0, NF.createPortal)(LF, EF) : null
    }
    const QF = new uF.c;

    function MF() {
      const FF = (0, uF.e)(QF);
      return (0, rF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, rF.jsx)(eF, {
          placement: "topCentre"
        })
      })
    }
  },
  7892: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1945),
      pF = yF(5181),
      uF = yF(784),
      HF = yF(5126),
      NF = yF(6500),
      rF = yF(1343);

    function AF(FF) {
      let {
        game: LF
      } = FF;
      const yF = (0, uF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        EF = (0, HF.e)(LF, yF),
        AF = (0, pF.e)(EF),
        CF = void 0 !== AF.blurhash;
      return (0, rF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AF.isLoading && !CF && (0, rF.jsx)(ZF.c, {
          loaderType: "Secondary"
        }), !AF.failed && (null !== AF.src || CF) && (0, rF.jsx)("div", {
          className: VF()("SchematicImage", NF.g, {
            SchematicImageFadeIn: AF.fadeIn && !CF
          }),
          style: (0, NF.e)(AF),
          children: (0, rF.jsx)(NF.d, {
            image: AF
          })
        }), AF.failed && (0, rF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rF.jsx)(UF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39270: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(6991),
      VF = yF(6981);

    function UF(FF) {
      let {
        children: LF,
        showing: yF,
        globallyUniqueKey: UF,
        alwaysMountChildren: ZF = !1,
        doGameplayStartStopOnShow: pF = !0,
        keepsMovement: uF = !1
      } = FF;
      return (0, VF.c)(!0, yF, UF, uF), (0, EF.e)(pF, yF), yF || ZF ? LF : null
    }
  },
  7897: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1343);

    function pF(FF) {
      let {
        columns: LF,
        rows: yF,
        getRowKey: VF,
        renderRow: pF,
        className: uF,
        style: HF
      } = FF;
      return (0, ZF.jsxs)("table", {
        className: UF()("Table", uF),
        style: HF,
        children: [(0, ZF.jsx)("thead", {
          children: (0, ZF.jsx)("tr", {
            children: LF.map((FF => (0, ZF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, ZF.jsx)("tbody", {
          children: yF.map(((FF, LF) => (0, ZF.jsx)(EF.Fragment, {
            children: pF(FF, LF)
          }, VF(FF))))
        })]
      })
    }
  },
  13025: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => AF,
      C: () => GF,
      G: () => RF,
      J: () => qF,
      K: () => gF,
      L: () => eF,
      O: () => kF,
      S: () => JF,
      d: () => aF,
      g: () => wF,
      h: () => CF,
      j: () => QF,
      k: () => MF,
      o: () => NF,
      s: () => uF,
      u: () => HF,
      w: () => rF
    });
    var EF = yF(70),
      VF = yF(4973),
      UF = yF(4380),
      ZF = yF(22),
      pF = yF(6592);
    const uF = 8,
      HF = "InGameHeaderContainer",
      NF = "TopLeftStack",
      rF = `.${HF}, .${NF}`,
      AF = "TopRightElements",
      CF = "--InGameHeaderRowsHeight";

    function JF(FF, LF, yF) {
      const EF = new ResizeObserver((() => {
        const EF = `${FF.offsetHeight}px`;
        LF.style.getPropertyValue(yF) !== EF && LF.style.setProperty(yF, EF)
      }));
      return EF.observe(FF), () => {
        EF.disconnect(), LF.style.removeProperty(yF)
      }
    }
    const GF = "TopRightAlerts";

    function eF(FF) {
      const [LF] = (0, VF.b)(), [yF, UF] = (0, EF.useState)(!1);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const LF = document.querySelector(rF),
          yF = document.querySelector(`.${AF}`),
          EF = () => {
            const EF = FF.getBoundingClientRect(),
              VF = LF ? LF.getBoundingClientRect().right : 0,
              ZF = yF ? yF.getBoundingClientRect().left : window.innerWidth,
              pF = EF.left < VF + uF,
              HF = EF.right > ZF - uF;
            UF(pF || HF)
          };
        EF();
        const VF = new ResizeObserver(EF);
        return VF.observe(FF), LF && VF.observe(LF), yF && VF.observe(yF), () => {
          VF.disconnect()
        }
      }), [FF, LF]), yF
    }
    const bF = `.InGameUi .${HF}, .InGameUi .${NF}`,
      vF = [bF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = `.InGameUi .${AF}`,
      MF = `${QF} .${pF.b}`,
      wF = "cornerPushed",
      aF = 1e3;

    function RF(FF, LF, yF) {
      for (const EF of yF) LF.includes(EF) || FF.observe(EF);
      for (const EF of LF) yF.includes(EF) || FF.unobserve(EF);
      return yF
    }

    function qF(FF, LF) {
      return fF(FF).some((FF => tF(FF, LF)))
    }

    function gF(FF, LF) {
      return fF(FF).some((FF => {
        var yF;
        return FF.getBoundingClientRect().bottom > LF.top && 0 !== (null === (yF = FF.closest(`.${pF.g}-exit`)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().height) && tF(FF, LF)
      }))
    }

    function fF(FF) {
      return Array.from(FF.querySelectorAll(`:scope > .${pF.g} .NotificationToast`))
    }

    function tF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = new DOMMatrixReadOnly(getComputedStyle(FF).transform).m41;
      return yF.width > 0 && LF.left < yF.right - EF + uF && LF.right > yF.left - EF - uF
    }
    const XF = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pF, HF] = (0, EF.useState)(XF), NF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const EF = new ResizeObserver((() => {
          JF()
        }));
        EF.observe(FF), LF && LF !== FF && EF.observe(LF);
        let pF = [],
          rF = null;

        function AF(FF, LF, yF) {
          HF((EF => EF.top === FF && EF.bottom === LF && EF.belowToasts === yF ? EF : {
            top: FF,
            bottom: LF,
            belowToasts: yF
          }))
        }

        function CF(FF) {
          var yF, EF;
          const VF = null !== (yF = null === LF || void 0 === LF || null === (EF = LF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : 0;
          return Math.ceil(FF + uF / 2) - Math.round(VF)
        }

        function JF() {
          var LF;
          const UF = FF.getBoundingClientRect(),
            ZF = Math.ceil(UF.bottom),
            HF = function() {
              var FF, LF;
              const yF = vF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              rF = VF ? document.querySelector(MF) : null;
              const UF = null === (FF = rF) || void 0 === FF ? void 0 : FF.closest(QF),
                ZF = null === (LF = rF) || void 0 === LF ? void 0 : LF.closest(`.${GF}`);
              return pF = RF(EF, pF, rF && UF && ZF ? [...yF, rF, UF, ZF] : yF), yF
            }(),
            NF = function(FF) {
              if (!rF) return null;
              const LF = rF.getBoundingClientRect();
              return LF.height <= 0 ? null : qF(rF, FF) ? CF(LF.bottom) : null
            }(UF),
            JF = HF.filter((FF => {
              const LF = FF.getBoundingClientRect();
              return LF.width > 0 && LF.height > 0 && UF.left < LF.right + uF && UF.right > LF.left - uF
            }));
          if (0 === JF.length && !yF) return void AF(null, ZF, NF);
          const eF = HF.find((FF => FF.matches(bF)));
          AF(CF(Math.max(null !== (LF = null === eF || void 0 === eF ? void 0 : eF.getBoundingClientRect().bottom) && void 0 !== LF ? LF : 0, ...JF.map((FF => FF.getBoundingClientRect().bottom)))), ZF, NF)
        }
        NF.current = JF;
        const eF = setInterval(JF, aF);
        JF(), window.addEventListener("resize", JF);
        const wF = (0, ZF.l)(UF.f, JF);
        return () => {
          NF.current = null, EF.disconnect(), clearInterval(eF), window.removeEventListener("resize", JF), wF()
        }
      }), [FF, LF, yF, VF]), (0, EF.useLayoutEffect)((() => {
        var FF;
        null === (FF = NF.current) || void 0 === FF || FF.call(NF)
      }), [pF.top, pF.belowToasts]), pF
    }
  },
  42466: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => VF,
      e: () => UF
    });
    var EF = yF(70);

    function VF(FF) {
      return pF(FF, uF)
    }

    function UF(FF) {
      return pF(FF, HF)
    }

    function ZF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function pF(FF, LF) {
      const [, yF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        if (0 === FF) return;
        const EF = window.setInterval((() => {
          const EF = LF(FF);
          yF((LF => (null === LF || void 0 === LF ? void 0 : LF.endsAt) === FF && LF.value === EF ? LF : {
            endsAt: FF,
            value: EF
          }))
        }), 250);
        return () => {
          window.clearInterval(EF)
        }
      }), [FF, LF]), LF(FF)
    }

    function uF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function HF(FF) {
      return Math.max(0, Math.ceil(uF(FF)))
    }
  },
  12743: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    let EF = null;
    const VF = function(FF) {
        const LF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EF = LF, () => {
          EF === LF && (EF = null)
        }
      },
      UF = () => {
        var FF;
        return null !== (FF = EF) && void 0 !== FF && FF.canCycle() ? EF.cycle : null
      }
  },
  42267: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => UF,
      e: () => AF,
      i: () => pF,
      k: () => uF,
      n: () => CF,
      r: () => HF
    });
    var EF = yF(22),
      VF = yF(1765);
    const UF = "clientGameKillfeedChanged";
    let ZF = null;

    function pF() {
      return (0, VF.f)() ? null : ZF
    }

    function uF() {
      EF.j.Hr(UF)
    }

    function HF(FF) {
      return ZF = FF, uF(), () => {
        ZF === FF && (ZF = null, uF())
      }
    }
    const NF = "clientGameHeldItemLabelChanged";
    let rF = null;

    function AF() {
      return (0, VF.f)() ? null : rF
    }

    function CF(FF) {
      return rF = FF, EF.j.Hr(NF), () => {
        rF === FF && (rF = null, EF.j.Hr(NF))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);