export const id = 20;
export const ids = [20];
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
  42413: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = [{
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

    function XI(II, LI, eI) {
      const XI = Math.abs(II - LI),
        aI = Date.now() - eI;
      for (const KI of AI)
        if (II < KI.maxDist) return XI >= KI.hardUpdateDist || aI > KI.timeBetweenSoftChecks && XI >= KI.softUpdateDist;
      return !1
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
  65836: (II, LI, eI) => {
    function AI(II, LI, eI) {
      var AI;
      const {
        width: XI,
        height: aI
      } = eI, KI = null !== (AI = II.text) && void 0 !== AI ? AI : II, SI = (KI.x / 100 - .5) * XI, fI = (KI.y / 100 - .5) * aI, GI = XI / 2 - LI.x;
      if (null !== II.text && Math.abs(SI) <= GI && fI >= LI.top - aI / 2 && fI <= aI / 2 - LI.bottom) return {
        x: KI.x,
        y: KI.y
      };
      const uI = Math.min(0 === SI ? 1 / 0 : GI / Math.abs(SI), fI > 0 ? (aI / 2 - LI.bottom) / fI : fI < 0 ? (LI.top - aI / 2) / fI : 1 / 0);
      return !Number.isFinite(uI) || uI < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + SI * uI / XI * 100,
        y: 50 + fI * uI / aI * 100
      }
    }
    eI.d(LI, {
      c: () => AI
    })
  },
  65460: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = 1e3;

    function XI(II, LI) {
      const eI = performance.now() + II;
      return 0 !== LI && Math.abs(eI - LI) < AI ? LI : eI
    }
  },
  65834: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(42413),
      XI = eI(1438),
      aI = eI(1493),
      KI = eI(65578),
      SI = eI(65836);
    class fI {
      constructor(II, LI) {
        var eI;
        this.classes = II, this.distanceKey = LI, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Av = !1, this.Xp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Xp), null === (eI = window.visualViewport) || void 0 === eI || eI.addEventListener("resize", this.Xp)
      }
      bindMarker(II) {
        const LI = this.refs.get(II);
        if (LI) return LI;
        const eI = LI => {
          var AI;
          null === (AI = this.markers.get(II)) || void 0 === AI || AI.stopObserving(), this.markers.delete(II), LI && !this.Av ? (this.markers.set(II, this.mount(LI)), this.refs.set(II, eI)) : this.refs.delete(II)
        };
        return this.refs.set(II, eI), eI
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(II) {
        this.render = II
      }
      update(II, LI, eI, AI, XI) {
        const aI = this.markers.get(II);
        aI && (aI.target ??= [0, 0, 0], aI.target[0] = LI, aI.target[1] = eI, aI.target[2] = AI, this.place(aI), this.mA(aI, XI && Math.hypot(LI - XI[0], eI - XI[1], AI - XI[2])))
      }
      toggleClass(II, LI, eI) {
        var AI;
        null === (AI = this.markers.get(II)) || void 0 === AI || AI.root.classList.toggle(LI, eI)
      }
      dispose() {
        var II;
        this.Av = !0, window.removeEventListener("resize", this.Xp), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", this.Xp);
        for (const LI of this.markers.values()) LI.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(II) {
        const {
          render: LI,
          viewport: eI
        } = this;
        if (!LI || !II.target) return;
        const AI = (50 - LI.screenBandPct.y) / 100 * eI.height,
          XI = {
            x: II.halfSize.width + 8,
            top: II.halfSize.height + 8,
            bottom: II.halfSize.height + II.labelsBelow + AI
          },
          aI = LI.projectWorldPosToViewport(II.target),
          fI = null !== aI && void 0 !== aI ? aI : LI.projectWorldPosToScreenPos(II.target),
          GI = (0, SI.c)({
            x: fI.x,
            y: fI.y,
            text: aI
          }, XI, eI);
        (0, KI.b)(II.root, Math.round(100 * GI.x) / 100, Math.round(100 * GI.y) / 100)
      }
      mA(II, LI) {
        if (null === LI) return void(null !== II.metres && (II.metres = null, II.distance.textContent = ""));
        const eI = Date.now();
        (null === II.metres || (0, AI.d)(LI, II.metres, II.metresShownAt)) && (II.metres = Math.round(LI), II.metresShownAt = eI, II.distance.textContent = (0, XI.y)(aI.i.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(II.metres)
        }))
      }
      mount(II) {
        const LI = {
            root: II,
            distance: II.querySelector(`.${this.classes.distance}`),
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
          eI = II.querySelector(`.${this.classes.labels}`),
          AI = new ResizeObserver((() => {
            LI.halfSize = {
              width: Math.max(II.offsetWidth, eI.offsetWidth) / 2,
              height: II.offsetHeight / 2
            }, LI.labelsBelow = eI.offsetTop + eI.offsetHeight - II.offsetHeight, this.place(LI)
          }));
        return AI.observe(II, {
          box: "border-box"
        }), AI.observe(eI, {
          box: "border-box"
        }), LI.stopObserving = () => {
          AI.disconnect()
        }, LI
      }
    }
  },
  65816: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => GL
    });
    const AI = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var XI = eI(73),
      aI = eI(4155),
      KI = eI(65824),
      SI = eI(9537),
      fI = eI(42397),
      GI = eI(2294),
      uI = eI(29);
    const yI = {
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
    const TI = 32;

    function HI(II, LI, eI, AI) {
      return {
        tag: "line",
        attrs: {
          x1: II,
          y1: LI,
          x2: eI,
          y2: AI,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function vI(II) {
      return {
        tag: "circle",
        attrs: {
          cx: TI,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI,
          r: II,
          class: "Fill"
        }
      }
    }

    function cI(II, LI) {
      return {
        tag: "path",
        attrs: {
          d: II,
          "stroke-width": LI
        }
      }
    }

    function JI(II, LI, eI) {
      return {
        tag: "circle",
        attrs: {
          cx: TI,
          cy: TI,
          r: II,
          "stroke-width": LI,
          class: eI
        }
      }
    }

    function BI(II, LI, eI) {
      return {
        tag: "text",
        attrs: {
          x: II,
          y: LI,
          class: "Fill Label"
        },
        text: eI
      }
    }
    const hI = {
      pistol: II => [HI(TI, TI - II - 5, TI, TI - II), HI(TI - II - 5, TI, TI - II, TI), HI(TI + II, TI, TI + II + 5, TI), vI(1.4)],
      rifle: II => [HI(TI, TI - II - 8, TI, TI - II), HI(TI, TI + II, TI, TI + II + 8), HI(TI - II - 8, TI, TI - II, TI), HI(TI + II, TI, TI + II + 8, TI), vI(1)],
      smg: II => {
        const LI = Math.PI / 2,
          eI = [];
        for (let KI = 0; KI < 4; KI++) eI.push((XI = KI * LI + .35, aI = (KI + 1) * LI - .35, cI(`M${TI+(AI=6+II)*Math.cos(XI)} ${TI+AI*Math.sin(XI)} A${AI} ${AI} 0 0 1 ${TI+AI*Math.cos(aI)} ${TI+AI*Math.sin(aI)}`, 2)));
        var AI, XI, aI;
        return [...eI, vI(1.4)]
      },
      shotgun: II => [JI(II, 3, "Ring Outline"), JI(II, 1.5, "Ring")],
      marksman: II => [cI(`M${26-II/2} ${39+II/2} L32 33 L${38+II/2} ${39+II/2}`, 2), HI(14 - II, TI, 24 - II, TI, 1.5), HI(40 + II, TI, 50 + II, TI, 1.5), HI(14 - II, 30, 14 - II, 34, 1.5), HI(50 + II, 30, 50 + II, 34, 1.5)],
      machineGun: II => {
        const LI = 10 + II,
          eI = [];
        for (const [AI, XI] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) eI.push(cI(`M${TI+AI*LI} ${TI+XI*(LI-5)} L${TI+AI*LI} ${TI+XI*LI} L${TI+AI*(LI-5)} ${TI+XI*LI}`, 2));
        return [...eI, HI(TI, 28, TI, 36, 1.5), HI(28, TI, 36, TI, 1.5)]
      },
      launcher: () => [HI(14, 30, 50, 30, 1.5), HI(TI, 24, TI, 52, 1.5), HI(28, 38, 36, 38, 1.5), HI(29, 44, 35, 44, 1.5), HI(30, 50, 34, 50, 1.5), BI(38, 40, "100"), BI(37, 46, "200"), vI(1.4, 30)],
      melee: () => [cI("M32 26 L38 32 L32 38 L26 32 Z", 1.5), vI(1.2)],
      throwable: () => [vI(1.6)]
    };

    function pI(II) {
      let {
        tag: LI,
        attrs: eI,
        text: AI
      } = II, XI = `<${LI}`;
      for (const [aI, KI] of Object.entries(eI)) XI += ` ${aI}="${KI}"`;
      return void 0 === AI ? `${XI}/>` : `${XI}>${AI}</${LI}>`
    }
    class zI {
      constructor(II, LI) {
        this.api = II, this.localPlayerId = LI, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = II => {
          this.element = II, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, II && !this.enabled && (II.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, GI.getRemInPx)()))
        }, this.tokens = [uI.i.subscribe("aimingOverlay", (II => {
          this.sniperOverlay = "sniper" === II
        })), uI.i.subscribe("mouseState", (II => {
          let {
            isDown: LI
          } = II;
          this.mouseDown = LI
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      fW(II) {
        II !== this.enabled && (this.enabled = II, this.drawnVisible = null, II || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(II, LI) {
        var eI, AI;
        if (!this.enabled) return;
        const {
          api: XI
        } = this, aI = XI.isAlive(this.localPlayerId) && null !== (eI = null === (AI = XI.tV(this.localPlayerId)) || void 0 === AI ? void 0 : AI.name) && void 0 !== eI ? eI : null, KI = (SI = aI) && yI[SI] || null;
        var SI;
        if (this.setOwnsCrosshair(null !== KI), !this.element) return;
        const fI = XI.getHeldGunInaccuracy(),
          GI = null !== fI,
          uI = null !== KI && !this.sniperOverlay && XI.isCrosshairShown();
        if (uI !== this.drawnVisible && (this.drawnVisible = uI, this.element.style.display = uI ? "block" : "none"), !uI) return;
        const TI = GI ? function(II) {
            return "launcher" === II || "melee" === II || "throwable" === II ? "none" : "shotgun" === II ? "cone" : "offset"
          }(KI) : "none",
          HI = null !== fI && void 0 !== fI ? fI : 0;
        "cone" === TI ? this.drawCone(KI, this.coneRadiusVh(HI, LI) * this.gapPerVh, II) : (this.coneDrawn = !1, this.draw(KI, "none" === TI ? 2 : this.offsetGap(HI)));
        const vI = !GI && this.mouseDown;
        vI !== this.drawnPressed && (this.drawnPressed = vI, this.element.classList.toggle("Pressed", vI))
      }
      dispose() {
        for (const II of this.tokens) uI.i.unsubscribe(II);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(II, LI) {
        var eI, AI;
        II !== this.drawnFamily ? (this.drawnFamily = II, this.drawnGap = LI, this.element.innerHTML = function(II, LI) {
          return `<svg viewBox="0 0 64 64">${hI[II](LI).map(pI).join("")}</svg>`
        }(II, LI), this.shapes = Array.from(null !== (eI = null === (AI = this.element.firstElementChild) || void 0 === AI ? void 0 : AI.children) && void 0 !== eI ? eI : [])) : LI !== this.drawnGap && (this.drawnGap = LI, function(II, LI, eI) {
          const AI = hI[LI](eI);
          for (let XI = 0; XI < AI.length; XI++)
            for (const [LI, eI] of Object.entries(AI[XI].attrs)) {
              const AI = String(eI);
              II[XI].getAttribute(LI) !== AI && II[XI].setAttribute(LI, AI)
            }
        }(this.shapes, II, LI))
      }
      drawCone(II, LI, eI) {
        II === this.drawnFamily && this.coneDrawn ? this.shownRadius += (LI - this.shownRadius) * (1 - Math.exp(-eI / 80)) : this.shownRadius = LI, this.coneDrawn = !0, this.draw(II, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(II, LI) {
        if (!(LI > 0)) return 1;
        const eI = II * SI.d / 2;
        return Math.max(50 * Math.tan(eI) / LI, 1)
      }
      offsetGap(II) {
        const LI = 2 + ((0, fI.f)(II) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * LI) / 2)
      }
      setOwnsCrosshair(II) {
        II !== this.ownsCrosshair && (this.ownsCrosshair = II, document.body.classList.toggle("FrontlineCustomCrosshair", II))
      }
    }
    var dI = eI(1309),
      CI = eI.n(dI),
      wI = eI(42380),
      mI = eI(12858),
      UI = eI(1438),
      sI = eI(1840),
      WI = eI(42394),
      FI = eI(65829),
      lI = eI(65460);
    const nI = "frontlineHudChanged",
      DI = "frontlineScoreboardChanged";
    class OI {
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
      Ry(II) {
        this.wire = II, uI.i.zy(nI, II, !0)
      }
      receiveScoreboard(II) {
        const LI = "scoreboard" === II[0] ? (0, lI.d)(II[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: II,
          endsAt: LI
        }, uI.i.zy(DI, this.scoreboard, !0)
      }
    }
    var MI = eI(1336);
    const NI = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function ZI(II) {
      let {
        className: LI,
        point: eI
      } = II;
      const [AI, XI, aI, KI, SI, fI] = eI;
      return (0, MI.jsxs)("div", {
        className: CI()(LI, `Owner-${XI||"None"}`, `Leader-${KI||"None"}`, {
          Contested: SI,
          Here: fI
        }),
        children: [(0, MI.jsx)("span", {
          className: "FrontlinePointLetter",
          children: AI
        }), (0, MI.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${aI}%`
          }
        })]
      })
    }
    const jI = (0, XI.memo)((function(II) {
        let {
          points: LI,
          markers: eI
        } = II;
        const {
          t: AI
        } = (0, UI.C)();
        return LI ? (0, MI.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: LI.map((II => {
            const [LI, , , , , , , XI] = II;
            return (0, MI.jsxs)("div", {
              ref: eI.points.bindMarker(LI),
              className: "FrontlinePointMarker",
              children: [(0, MI.jsx)(ZI, {
                className: "FrontlinePointMarkerTile",
                point: II
              }), (0, MI.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [XI && (0, MI.jsx)("span", {
                  className: CI()("FrontlinePointMarkerHomeTurf", `Team-${XI}`),
                  children: AI("frontlineHud:homeTurf", {
                    team: AI(NI[XI])
                  })
                }), (0, MI.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, LI)
          }))
        }) : null
      })),
      QI = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      iI = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function VI(II) {
      let {
        hud: LI,
        crosshair: eI,
        damage: AI,
        markers: XI
      } = II;
      const aI = (0, sI.m)(nI, LI.getWire()),
        KI = (0, sI.m)(DI, LI.getScoreboard());
      return (0, MI.jsxs)(MI.Fragment, {
        children: [(0, MI.jsx)(FI.e, {
          controller: AI
        }), (0, MI.jsx)(jI, {
          points: "scoreboard" === KI.wire[0] ? KI.wire[6] : null,
          markers: XI
        }), (0, MI.jsx)(xI, {
          view: KI
        }), (0, MI.jsx)("div", {
          className: "FrontlineReticle",
          ref: eI.bindElement
        }), (0, MI.jsx)(wI.h, {
          children: (0, MI.jsx)(EI, {
            wire: aI
          })
        })]
      })
    }
    const EI = (0, XI.memo)((function(II) {
        let {
          wire: LI
        } = II;
        const {
          t: eI
        } = (0, UI.C)();
        if ("capture" === LI[0]) {
          const [, II, AI, XI, aI, KI, SI] = LI, fI = Math.round(XI / 100 * 24);
          return (0, MI.jsxs)("div", {
            className: CI()("FrontlinePlate", `Status-${AI}`, `Leader-${aI||"None"}`),
            children: [(0, MI.jsx)(qI, {}), (0, MI.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, MI.jsx)("span", {
                className: "FrontlineObjective",
                children: II
              }), (0, MI.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, MI.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: eI("frontlineHud:objective", {
                    point: II,
                    friendly: KI,
                    enemy: SI
                  })
                }), (0, MI.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: eI(QI[AI])
                })]
              }), (0, MI.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(XI).padStart(3, "0"), (0, MI.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, MI.jsx)(rI, {
              segments: 24,
              lit: fI
            })]
          })
        }
        if ("alert" === LI[0]) {
          const [, II, AI, XI] = LI;
          return (0, MI.jsxs)("div", {
            className: CI()("FrontlinePlate", "FrontlineAlert", `Tone-${XI}`),
            children: [(0, MI.jsx)(qI, {}), (0, MI.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: eI(iI[II])
            }), (0, MI.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: AI
            })]
          })
        }
        return null
      })),
      xI = (0, XI.memo)((function(II) {
        let {
          view: LI
        } = II;
        const {
          t: eI
        } = (0, UI.C)(), AI = (0, XI.useRef)(null), aI = function(II, LI) {
          const [eI, AI] = (0, XI.useState)(!1);
          return (0, XI.useLayoutEffect)((() => {
            const LI = II.current;
            if (!LI) return;
            const eI = document.querySelector(mI.r),
              XI = document.querySelector(`.${mI.s}`),
              aI = () => {
                var II;
                const aI = LI.querySelector(".FrontlineTeamTrack"),
                  KI = (0, GI.getRemInPx)(),
                  SI = LI.getBoundingClientRect().width - 2 * (null !== (II = null === aI || void 0 === aI ? void 0 : aI.getBoundingClientRect().width) && void 0 !== II ? II : 0),
                  fI = window.innerWidth / 2,
                  uI = eI ? eI.getBoundingClientRect().right : 0,
                  yI = XI ? XI.getBoundingClientRect().left : window.innerWidth,
                  TI = Math.min(fI - uI, yI - fI) - mI.j - SI / 2,
                  HI = TI < 6 * KI,
                  vI = HI ? (window.innerWidth - SI) / 2 - mI.j : TI;
                LI.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(vI,14*KI)))}px`), AI(HI)
              };
            aI();
            const KI = new ResizeObserver(aI);
            for (const II of [LI, eI, XI]) II && KI.observe(II);
            return window.addEventListener("resize", aI), () => {
              KI.disconnect(), window.removeEventListener("resize", aI)
            }
          }), [II, LI]), eI
        }(AI, "scoreboard" === LI.wire[0]);
        if ("scoreboard" !== LI.wire[0]) return null;
        const [, KI, SI, fI, uI, , yI] = LI.wire, TI = "Red" === KI ? "Blue" : "Red";
        return (0, MI.jsxs)("div", {
          className: CI()("FrontlineScoreboardContainer", {
            Below: aI
          }),
          children: [(0, MI.jsxs)("div", {
            ref: AI,
            className: "FrontlineScoreboard",
            children: [(0, MI.jsx)(qI, {}), (0, MI.jsx)(YI, {
              team: KI,
              tickets: SI,
              goal: uI,
              side: "Friendly"
            }), (0, MI.jsx)("div", {
              className: "FrontlinePoints",
              children: yI.map((II => (0, MI.jsx)(ZI, {
                className: "FrontlinePoint",
                point: II
              }, II[0])))
            }), (0, MI.jsx)(YI, {
              team: TI,
              tickets: fI,
              goal: uI,
              side: "Enemy"
            })]
          }), (0, MI.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, MI.jsx)(RI, {
              endsAt: LI.endsAt
            }), (0, MI.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: eI("frontlineHud:ticketGoal", {
                goal: uI
              })
            })]
          })]
        })
      }));

    function YI(II) {
      let {
        team: LI,
        tickets: eI,
        goal: AI,
        side: XI
      } = II;
      const {
        t: aI
      } = (0, UI.C)(), KI = String(eI).padStart(3, "0"), SI = KI.search(/[1-9]/), fI = -1 === SI ? KI : KI.slice(0, SI), GI = Math.min(20, Math.floor(eI / AI * 20));
      return (0, MI.jsxs)("div", {
        className: CI()("FrontlineTeamScore", XI, `Team-${LI}`),
        children: [(0, MI.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, MI.jsx)("span", {
            className: "Lead",
            children: fI
          }), -1 !== SI && KI.slice(SI)]
        }), (0, MI.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, MI.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: aI(NI[LI])
          }), (0, MI.jsx)(rI, {
            segments: 20,
            lit: GI
          })]
        })]
      })
    }

    function rI(II) {
      let {
        segments: LI,
        lit: eI
      } = II;
      return (0, MI.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: LI
        }, ((II, LI) => (0, MI.jsx)("i", {
          className: CI()({
            Lit: LI < eI
          })
        }, LI)))
      })
    }

    function RI(II) {
      let {
        endsAt: LI
      } = II;
      const eI = (0, WI.i)(LI);
      return (0, MI.jsx)("div", {
        className: CI()("FrontlineClock", {
          Urgent: eI <= 60
        }),
        children: (0, WI.c)(eI)
      })
    }

    function qI() {
      return (0, MI.jsxs)(MI.Fragment, {
        children: [(0, MI.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, MI.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var tI = eI(65834);
    class gI {
      constructor(II) {
        this.hud = II, this.points = new tI.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(II, LI) {
        this.points.setRender(II);
        const eI = this.hud.getScoreboard().wire;
        if ("scoreboard" === eI[0] && this.points.hasMarkers())
          for (const [AI, , , , , , XI] of eI[6]) XI && this.points.update(AI, XI[0], XI[1] + 2.5, XI[2], LI)
      }
    }
    var PI = eI(9319),
      bI = eI(4419);
    const kI = "frontlineRoundEndChanged";
    class oI {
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
      Ry(II) {
        const LI = "roundEnd" === II[0] ? performance.now() + II[5] : 0;
        this.view = {
          wire: II,
          key: this.view.key + 1,
          endsAt: LI
        }, uI.i.zy(kI, this.view, !0)
      }
    }
    var IL = eI(3889);
    const LL = (0, XI.lazy)((() => (0, bI.d)(Promise.all([eI.e(321), eI.e(290)]).then((() => eI(68107))), (II => II.FrontlineMvpLineup)))),
      eL = [4800, 4e3, 3200],
      AL = [1, 0, 2],
      XL = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      aL = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function KL(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, sI.m)(kI, LI.getView()),
        AI = (0, WI.e)(eI.endsAt);
      return "roundEnd" !== eI.wire[0] || 1e3 * AI < -2e3 ? null : (0, MI.jsx)(SL, {
        wire: eI.wire,
        secondsLeft: Math.max(0, Math.ceil(AI))
      }, eI.key)
    }
    const SL = (0, XI.memo)((function(II) {
      let {
        wire: LI,
        secondsLeft: eI
      } = II;
      const {
        t: aI
      } = (0, UI.C)();
      (0, XI.useEffect)((() => (0, IL.e)()), []);
      const [, KI, SI, fI, GI, , uI, yI] = LI, TI = (0, XI.useMemo)((() => AL.filter((II => II < yI.length))), [yI]), HI = (0, XI.useMemo)((() => TI.map((II => {
        const [, , , , , LI, eI] = yI[II];
        return {
          cosmetics: AI.map(((II, eI) => [II, LI[eI]])),
          size: 0 === II ? 1.15 : .85,
          heldGun: {
            name: eI,
            aimed: 0 === II
          },
          showAfterMs: eL[II]
        }
      }))), [yI, TI]);
      return (0, MI.jsxs)("div", {
        className: CI()("FrontlineRoundEnd", `Result-${KI}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, MI.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, MI.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, MI.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, MI.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, MI.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (vI = aI(XL[KI]), /\p{Script=Arabic}/u.test(vI) ? [vI] : (0, PI.e)(vI)).map(((II, LI) => (0, MI.jsx)("span", {
              style: {
                "--letter": LI
              },
              children: II
            }, LI)))]
          }), (0, MI.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [SI && "victory" === KI && (0, MI.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: aI("frontlineRoundEnd:comeback")
            }), (0, MI.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, MI.jsx)("b", {
                className: "Friendly",
                children: fI
              }), " \u2013 ", (0, MI.jsx)("b", {
                className: "Enemy",
                children: GI
              })]
            })]
          })]
        }), TI.length > 0 && (0, MI.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": TI.length
          },
          children: [(0, MI.jsx)(XI.Suspense, {
            fallback: null,
            children: (0, MI.jsx)(LL, {
              className: "FrontlineRoundEndLineup",
              players: HI
            })
          }), TI.map((II => (0, MI.jsx)(fL, {
            mvp: yI[II],
            place: II
          }, II)))]
        }), (0, MI.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: aI("frontlineRoundEnd:nextFront", {
            map: uI,
            seconds: String(eI)
          })
        })]
      });
      var vI
    }));

    function fL(II) {
      let {
        mvp: LI,
        place: eI
      } = II;
      const {
        t: AI
      } = (0, UI.C)(), [XI, aI, KI, SI, fI] = LI, [GI, uI] = AI(function(II, LI) {
        return 1 === LI && "damage" !== II ? `frontlineRoundEnd:${II}One` : `frontlineRoundEnd:${II}`
      }(KI, SI), {
        name: "\0",
        count: SI.toLocaleString()
      }).split("\0");
      return (0, MI.jsxs)("div", {
        className: CI()("FrontlineMvpCard", `Place-${eI+1}`, `Team-${aI}`),
        style: {
          "--revealMs": `${eL[eI]}ms`
        },
        children: [(0, MI.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, MI.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, MI.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: AI(aL[eI])
        }), (0, MI.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [GI, (0, MI.jsx)("span", {
            className: "FrontlineMvpName",
            children: XI
          }), uI]
        }), (0, MI.jsx)("div", {
          className: "FrontlineMvpKit",
          children: fI
        })]
      })
    }
    const GL = function(II, LI, eI, AI) {
      let {
        localPlayerId: SI
      } = AI;
      const fI = new OI,
        GI = new oI;
      let uI = null,
        yI = null,
        TI = null,
        HI = null,
        vI = null,
        cI = [!1, !1];
      const JI = () => {
        var II, LI;
        const [eI, AI] = cI;
        null === (II = yI) || void 0 === II || II.fW(!eI), null === (LI = TI) || void 0 === LI || LI.fW(!AI)
      };
      return {
        onCreate: II => {
          uI = II, yI = new zI(II, SI), TI = new KI.c(II, SI), HI = new gI(fI), JI(), vI = (0, aI.I)((0, XI.createElement)(XI.Fragment, null, (0, XI.createElement)(VI, {
            hud: fI,
            crosshair: yI,
            damage: TI,
            markers: HI
          }), (0, XI.createElement)(KL, {
            controller: GI
          })))
        },
        onClose: () => {
          var II, LI, eI, AI;
          null === (II = vI) || void 0 === II || II(), null === (LI = yI) || void 0 === LI || LI.dispose(), yI = null, null === (eI = TI) || void 0 === eI || eI.dispose(), TI = null, null === (AI = HI) || void 0 === AI || AI.points.dispose(), HI = null, uI = null
        },
        onAfterRender: (II, LI) => {
          var eI, AI, XI, aI, KI;
          null === (eI = yI) || void 0 === eI || eI.frame(II, LI.tanHalfFovY), null === (AI = TI) || void 0 === AI || AI.frame(LI.cameraHeading), null === (XI = HI) || void 0 === XI || XI.frame(LI, null !== (aI = null === (KI = uI) || void 0 === KI ? void 0 : KI.getPositionView(SI)) && void 0 !== aI ? aI : null)
        },
        onReceivedMessageFromServer: (II, LI) => {
          "frontlineHud" === II ? fI.Ry(LI) : "frontlineScoreboard" === II ? fI.receiveScoreboard(LI) : "frontlineRoundEnd" === II ? GI.Ry(LI) : "frontlinePrefs" === II && (cI = LI, JI())
        }
      }
    }
  },
  65829: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(73),
      XI = eI(1336);
    const aI = (0, AI.memo)((function(II) {
      let {
        controller: LI
      } = II;
      return (0, XI.jsxs)("div", {
        className: "DamageFeedback",
        ref: LI.bindElement,
        children: [(0, XI.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, XI.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, XI.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65824: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(4132),
      XI = eI(29);
    const aI = "DamageFeedbackArcsShown",
      KI = "DamageFeedbackLowShown",
      SI = .45,
      fI = .2;
    class GI {
      constructor(II, LI) {
        let {
          arcs: eI = !0,
          edgeGlow: AI = !0,
          lowHealthShade: aI = !0,
          enabled: KI = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = II, this.localPlayerId = LI, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ZA = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = II => {
          var LI, eI;
          this.clearHits(), this.root = II, this.lowLayer = null !== (LI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== LI ? LI : null, this.arcLayer = null !== (eI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackArcs")) && void 0 !== eI ? eI : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: eI,
          edgeGlow: AI,
          lowHealthShade: aI
        }, this.enabled = KI, this.token = XI.i.subscribe("damagedByOtherPlayer", (II => {
          let {
            direction: LI,
            MA: eI
          } = II;
          this.onHurt(LI, eI)
        })), this.syncHealth(), this.showBodyClasses()
      }
      fW(II) {
        II !== this.enabled && (this.enabled = II, this.showBodyClasses(), II || this.clearHits(), this.showRoot())
      }
      frame(II) {
        this.syncHealth(), this.cameraHeading = II;
        for (const LI of this.arcs) this.drawArcAngle(LI)
      }
      dispose() {
        XI.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aI, KI)
      }
      showBodyClasses() {
        document.body.classList.toggle(aI, this.enabled && this.parts.arcs), document.body.classList.toggle(KI, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var II;
        const LI = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          eI = null !== (II = null === LI || void 0 === LI ? void 0 : LI.watchingId) && void 0 !== II ? II : null;
        eI !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = eI);
        const XI = (0, AI.g)(LI, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          aI = (0, AI.g)(LI, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          KI = (0, AI.g)(LI, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(XI, this.readHealth) && Object.is(aI, this.readShield) && Object.is(KI, this.readMaxHealth)) return;
        if (this.readHealth = XI, this.readShield = aI, this.readMaxHealth = KI, null === XI || void 0 === XI || !KI) return this.lastHealthPool = null, this.maxHealth = null, this.ZA = 1, this.dead = !1, void this.drawLow();
        const SI = XI + (null !== aI && void 0 !== aI ? aI : 0);
        if (null !== this.lastHealthPool && SI < this.lastHealthPool) {
          const II = performance.now(),
            LI = (this.lastHealthPool - SI) / KI;
          this.lastDrop = II - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + LI,
            at: this.lastDrop.at
          } : {
            frac: LI,
            at: II
          }
        }
        this.dead = XI <= 0, this.dead && this.clearHits(), this.lastHealthPool = SI, this.maxHealth = KI, this.ZA = XI > 0 ? XI / KI : 1, this.drawLow()
      }
      onHurt(II, LI) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const eI = Math.min(1, this.takeDamageFrac(LI) / .3);
        null !== II && this.parts.arcs && this.showArc(II, eI), this.parts.edgeGlow && this.flashEdge(null === II ? null : II - this.cameraHeading, .4 + .6 * eI)
      }
      takeDamageFrac(II) {
        if (void 0 !== II && this.maxHealth) return II / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: LI
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, LI
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const II = yI((SI - this.ZA) / .25),
          LI = yI((fI - this.ZA) / .15000000000000002),
          eI = this.ZA < SI;
        this.lowLayer.classList.toggle("Active", eI), this.lowLayer.classList.toggle("Critical", this.ZA < fI), this.lowLayer.style.opacity = String(eI ? .55 + .3 * II + .15 * LI : 0)
      }
      showArc(II, LI) {
        var eI, AI;
        if (!this.arcLayer) return;
        let XI = this.arcs.find((LI => uI(LI.direction, II) < .6));
        if (!XI) {
          const LI = document.createElement("div");
          LI.className = "DamageFeedbackArc", LI.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(LI), XI = {
            element: LI,
            direction: II,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(XI)
        }
        XI.direction = II, this.drawArcAngle(XI);
        const aI = XI.fade ? Number(getComputedStyle(XI.element).opacity) : 0;
        null === (eI = XI.fade) || void 0 === eI || eI.cancel(), null === (AI = XI.pop) || void 0 === AI || AI.cancel(), XI.element.style.opacity = "1";
        const KI = XI.element.animate([{
          opacity: aI
        }, {
          opacity: 1
        }], 144);
        XI.fade = KI, XI.pop = XI.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * LI
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const SI = XI;
        KI.onfinish = () => {
          if (SI.fade !== KI) return;
          const II = SI.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          II.startTime = KI.startTime, SI.fade = II, II.onfinish = () => {
            SI.fade === II && (SI.element.remove(), TI(this.arcs, SI))
          }
        }
      }
      drawArcAngle(II) {
        const LI = II.direction - this.cameraHeading;
        (null === II.drawnAngle || Math.abs(LI - II.drawnAngle) > .005) && (II.drawnAngle = LI, II.element.style.rotate = `${LI}rad`)
      }
      flashEdge(II, LI) {
        var eI, AI, XI;
        if (!this.root) return;
        let aI = this.flashes.find((LI => null === LI.angle || null === II ? LI.angle === II : uI(LI.angle, II) < .5));
        if (!aI) {
          const LI = document.createElement("div");
          LI.className = "DamageFeedbackFlash";
          const eI = LI.appendChild(document.createElement("div"));
          eI.className = "DamageFeedbackFlashGlow", this.root.insertBefore(LI, this.arcLayer), aI = {
            element: LI,
            glow: eI,
            angle: II,
            level: 0,
            animation: null
          }, this.flashes.push(aI)
        }
        const KI = null === (eI = aI.animation) || void 0 === eI || null === (AI = eI.effect) || void 0 === AI ? void 0 : AI.getComputedTiming().progress,
          SI = null === KI || void 0 === KI ? 0 : aI.level * (1 - KI);
        aI.level = Math.min(1, Math.max(LI, SI + .6 * LI)), aI.angle = II;
        const {
          x: fI,
          y: GI,
          rx: yI,
          ry: HI
        } = function(II, LI) {
          const eI = window.innerWidth,
            AI = window.innerHeight;
          if (null === II) return {
            x: eI / 2,
            y: AI / 2,
            rx: 0,
            ry: 0
          };
          const XI = Math.sin(II),
            aI = -Math.cos(II),
            KI = eI / 2 / Math.max(1e-6, Math.abs(XI)),
            SI = AI / 2 / Math.max(1e-6, Math.abs(aI)),
            fI = Math.min(KI, SI),
            GI = Math.round(eI / 2 + XI * fI),
            uI = Math.round(AI / 2 + aI * fI),
            yI = AI / 100 * (.85 + .25 * LI),
            TI = KI <= SI,
            HI = Math.round((TI ? 30 : 74) * yI),
            vI = Math.round((TI ? 58 : 26) * yI);
          return {
            x: GI,
            y: uI,
            rx: HI,
            ry: vI
          }
        }(II, aI.level), {
          style: vI
        } = aI.glow;
        aI.glow.classList.toggle("Everywhere", null === II), vI.setProperty("--glowX", `${fI}px`), vI.setProperty("--glowY", `${GI}px`), vI.setProperty("--glowRx", `${yI}px`), vI.setProperty("--glowRy", `${HI}px`), aI.element.style.transformOrigin = `${fI}px ${GI}px`, null === (XI = aI.animation) || void 0 === XI || XI.cancel();
        const cI = aI.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: aI.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * aI.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * aI.level
        });
        aI.animation = cI;
        const JI = aI;
        cI.onfinish = () => {
          JI.animation === cI && (JI.element.remove(), TI(this.flashes, JI))
        }
      }
      clearHits() {
        for (const AI of this.arcs) {
          var II, LI;
          null === (II = AI.fade) || void 0 === II || II.cancel(), AI.fade = null, null === (LI = AI.pop) || void 0 === LI || LI.cancel(), AI.element.remove()
        }
        this.arcs.length = 0;
        for (const AI of this.flashes) {
          var eI;
          null === (eI = AI.animation) || void 0 === eI || eI.cancel(), AI.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function uI(II, LI) {
      return Math.abs(Math.atan2(Math.sin(II - LI), Math.cos(II - LI)))
    }

    function yI(II) {
      return Math.max(0, Math.min(1, II))
    }

    function TI(II, LI) {
      const eI = II.indexOf(LI); - 1 !== eI && II.splice(eI, 1)
    }
  },
  9319: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    const AI = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function XI(II) {
      return null === AI ? Array.from(II) : Array.from(AI.segment(II), (II => {
        let {
          segment: LI
        } = II;
        return LI
      }))
    }
  },
  65578: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI
    });
    const AI = new WeakMap;

    function XI(II) {
      let LI = AI.get(II);
      return LI || (LI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, AI.set(II, LI)), LI
    }

    function aI(II, LI) {
      const eI = XI(II);
      eI.hidden !== LI && (eI.hidden = LI, II.hidden = LI)
    }

    function KI(II, LI, eI) {
      const AI = XI(II);
      AI.x === LI && AI.y === eI || (AI.x = LI, AI.y = eI, II.style.translate = `${LI}vw ${eI}vh`)
    }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
for (const II in modules) Object.freeze(modules[II]);