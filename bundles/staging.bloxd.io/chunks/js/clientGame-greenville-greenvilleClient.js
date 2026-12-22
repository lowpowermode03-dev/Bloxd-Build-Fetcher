export const id = 22;
export const ids = [22];
export const modules = {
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
  43256: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(43259);
    async function XI() {
      const {
        averageColors: II
      } = await eI.e(9).then((() => eI(39434)));
      return new AI.c(II)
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
  65373: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      g: () => KI,
      j: () => SI,
      l: () => GI,
      n: () => yI,
      p: () => TI,
      q: () => uI
    });
    const AI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      XI = [0, 1, 2, 0, 2, 3],
      aI = [4, 5];

    function KI(II, LI, eI, AI, XI) {
      for (let KI = 0; KI < 6; KI++) aI.includes(KI) === XI && HI(II, LI, eI, AI, KI)
    }

    function SI(II, LI, eI, AI) {
      for (let XI = 0; XI < 6; XI++) HI(II, LI, eI, AI, XI)
    }

    function fI(II, LI, eI, AI, XI) {
      for (let aI = 0; aI < 3; aI++) {
        const [KI, fI] = [(aI + 1) % 3, (aI + 2) % 3];
        for (const GI of [-1, 1])
          for (const uI of [-1, 1]) {
            const yI = [eI[0], eI[1], eI[2]];
            yI[KI] += GI * AI[KI] / 2, yI[fI] += uI * AI[fI] / 2;
            const TI = [XI, XI, XI];
            TI[aI] = AI[aI] + XI, SI(II, LI, yI, TI)
          }
      }
    }

    function GI(II, LI, eI, aI, KI) {
      for (let SI = 0; SI < 6; SI++)
        for (const fI of [0, 1]) {
          const [GI, uI, yI] = [fI + 2, fI + 1, (fI + 3) % 4], TI = II.length / 3;
          for (const [LI, XI] of [
              [fI, uI],
              [GI, uI],
              [GI, yI],
              [fI, yI]
            ])
            for (let fI = 0; fI < 3; fI++) {
              const GI = AI[3 * (4 * SI + LI) + fI],
                uI = AI[3 * (4 * SI + XI) + fI];
              II.push((GI + (uI - GI) * KI) * aI / 2 + eI[fI])
            }
          for (const II of XI) LI.push(TI + II)
        }
    }

    function uI(II, LI, eI) {
      const AI = [LI[0] - II[0], LI[1] - II[1], LI[2] - II[2]],
        XI = [(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2],
        aI = [];
      for (let KI = 0; KI < 3; KI++) {
        const SI = (KI + 1) % 3,
          fI = (KI + 2) % 3;
        for (const GI of [II[SI], LI[SI]])
          for (const uI of [II[fI], LI[fI]]) {
            const II = [0, 0, 0],
              LI = [eI, eI, eI];
            II[KI] = XI[KI], LI[KI] = AI[KI] + eI, II[SI] = GI, II[fI] = uI, aI.push([II, LI])
          }
      }
      return aI
    }

    function yI(II, LI, eI) {
      const AI = LI[0][0],
        XI = [],
        aI = [];
      for (const [KI, fI] of LI) SI(XI, aI, [KI[0] - AI[0], KI[1] - AI[1], KI[2] - AI[2]], fI);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function TI(II, LI, eI, AI) {
      const XI = [],
        aI = [];
      for (const [KI, fI, GI, uI, yI, TI] of LI) SI(XI, aI, [uI + .5, yI + .5, TI + .5], [KI, fI, GI]);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function HI(II, LI, eI, aI, KI) {
      let [SI, fI, GI] = eI, [uI, yI, TI] = aI;
      const HI = II.length / 3;
      for (let XI = 4 * KI; XI < 4 * KI + 4; XI++) II.push(AI[3 * XI] * uI / 2 + SI, AI[3 * XI + 1] * yI / 2 + fI, AI[3 * XI + 2] * TI / 2 + GI);
      for (const AI of XI) LI.push(HI + AI)
    }
  },
  65558: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => SI
    });
    var AI = eI(441),
      XI = eI(39211),
      aI = eI(6120);

    function KI(II) {
      const LI = (0, aI.d)(II);
      return (0, AI.Lb)(II, void 0 === LI ? void 0 : (0, XI.displayNameOf)(LI))
    }

    function SI(II, LI) {
      return II(KI(LI))
    }
  },
  65843: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => gK
    });
    const AI = ["market", "demolition", "mining", "woodcutting", "farming"];
    var XI = eI(73),
      aI = eI(29),
      KI = eI(65847),
      SI = eI(4162),
      fI = eI(4155),
      GI = eI(65834),
      uI = eI(4409);
    const yI = "greenvilleBackpackView";
    class TI {
      constructor(II, LI) {
        this.zy = II, this.onCentredBurst = LI, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Ry(II) {
        if ("hide" === II[0]) this.view = null;
        else if ("show" === II[0]) {
          var LI, eI;
          const [, AI, XI, aI, KI] = II;
          this.view = {
            bag: AI,
            capacity: XI,
            shardsPerItem: aI,
            pile: KI.flatMap((II => {
              let [LI, eI] = II;
              return Array(eI).fill(LI)
            })),
            total: KI.reduce(((II, LI) => {
              let [, eI] = LI;
              return II + eI
            }), 0),
            contents: KI,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (LI = null === (eI = this.view) || void 0 === eI ? void 0 : eI.unload) && void 0 !== LI ? LI : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${II[0]} with no backpack shown`);
          if ("unload" === II[0]) {
            const LI = this.view.total >= this.view.capacity && !(0, uI.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: II[1],
                bursting: LI
              }
            }, LI && this.startBurst()
          } else {
            var AI, XI;
            const LI = II[1],
              eI = this.view.contents.find((II => {
                let [eI] = II;
                return eI === LI
              })),
              aI = this.view.contents.filter((II => {
                let [eI] = II;
                return eI !== LI
              })),
              KI = null !== (AI = null === eI || void 0 === eI ? void 0 : eI[1]) && void 0 !== AI ? AI : 0,
              SI = null !== (XI = null === eI || void 0 === eI ? void 0 : eI[2]) && void 0 !== XI ? XI : 0;
            "shard" === II[0] ? this.view = {
              ...this.view,
              contents: [...aI, [LI, KI, SI + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...aI, [LI, KI + 1, 0]],
              pile: [...this.view.pile, LI],
              arrival: {
                item: LI,
                token: ++this.arrivalToken,
                fromShards: SI > 0
              }
            }
          }
        }
        this.zy(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var II;
          this.burstTimer = null;
          const LI = null === (II = this.view) || void 0 === II ? void 0 : II.unload;
          LI && (this.view = {
            ...this.view,
            unload: {
              ...LI,
              bursting: !1
            }
          }, this.zy(this.view))
        }), 900)
      }
    }
    var HI = eI(1309),
      vI = eI.n(HI),
      cI = eI(42380),
      JI = eI(2706),
      BI = eI(5250),
      hI = eI(1840);
    const pI = eI.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const zI = eI.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var dI = eI(1336);
    const CI = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: pI,
          front: zI
        }
      },
      wI = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      mI = (0, XI.forwardRef)((function(II, LI) {
        let {
          bag: eI,
          contents: AI,
          pile: XI,
          capacity: aI,
          full: KI,
          children: SI
        } = II;
        const fI = CI[eI];
        return (0, dI.jsxs)("div", {
          ref: LI,
          className: vI()("GreenvilleBackpackBag", fI.className, {
            Full: KI
          }),
          children: [SI, (0, dI.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fI.back,
            alt: "",
            draggable: !1
          }), "rucksack" === eI && (0, dI.jsx)(sI, {
            contents: AI,
            capacity: aI
          }), "basket" === eI && (0, dI.jsx)(WI, {
            pile: XI
          }), null !== fI.front && (0, dI.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fI.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function UI() {
      for (const {
          back: II,
          front: LI
        }
        of Object.values(CI))
        for (const eI of null === LI ? [II] : [II, LI]) {
          const II = new Image;
          II.src = eI, II.decode().catch((II => {
            console.error("[greenville] bag art failed to load", eI, II)
          }))
        }
    }

    function sI(II) {
      let {
        contents: LI,
        capacity: eI
      } = II;
      const AI = [...LI].sort(((II, LI) => {
        let [eI] = II, [AI] = LI;
        return eI.localeCompare(AI)
      }));
      let XI = 0;
      return (0, dI.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: AI.map((II => {
          let [LI, AI] = II;
          const aI = Math.min(1 - XI, AI / eI),
            KI = (0, dI.jsx)(FI, {
              item: LI,
              below: XI,
              share: aI
            }, LI);
          return XI += aI, KI
        }))
      })
    }

    function WI(II) {
      let {
        pile: LI
      } = II;
      return (0, dI.jsx)(dI.Fragment, {
        children: LI.map(((II, LI) => {
          const [eI, AI, XI] = wI[LI];
          return (0, dI.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${eI}%`,
              top: `${AI}%`,
              rotate: `${XI}deg`
            },
            children: (0, dI.jsx)(JI.b, {
              itemName: II,
              amount: 0
            })
          }, LI)
        }))
      })
    }
    const FI = (0, XI.memo)((function(II) {
      let {
        item: LI,
        below: eI,
        share: AI
      } = II;
      return (0, dI.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${eI})`,
          height: `calc(var(--rise) * ${AI} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((II, eI) => (0, dI.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, dI.jsx)(JI.b, {
            itemName: LI,
            amount: 0
          })
        }, eI)))
      })
    }));
    var lI = eI(97),
      nI = eI(26),
      DI = eI(2494),
      OI = eI(1438);
    const MI = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function NI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = LI.left + LI.width / 2 - (eI.left + eI.width / 2);
      return II.animate([{
        transform: `translate(${AI}px, ${LI.bottom-eI.bottom}px) scale(${LI.width/eI.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function ZI(II) {
      let {
        view: LI,
        bursting: eI,
        leaving: AI,
        bagRef: aI,
        cornerBag: KI,
        leftFrom: SI
      } = II;
      const {
        t: fI
      } = (0, OI.C)(), {
        isTouchScreen: GI
      } = (0, nI.n)(["isTouchScreen"]), yI = (0, XI.useRef)(null), TI = (0, XI.useRef)(eI).current;
      return (0, XI.useLayoutEffect)((() => {
        const II = yI.current,
          LI = TI || (0, uI.e)() ? null : NI(II, KI.current.getBoundingClientRect());
        return () => {
          SI.current = II.getBoundingClientRect(), null === LI || void 0 === LI || LI.cancel()
        }
      }), [TI, KI, SI]), (0, XI.useLayoutEffect)((() => {
        if (!eI || (0, uI.e)()) return;
        const II = aI.current.animate(MI, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          II.cancel()
        }
      }), [eI, aI]), (0, lI.createPortal)((0, dI.jsxs)("div", {
        className: vI()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === LI.bag,
          Bursting: eI,
          Leaving: AI
        }),
        role: "status",
        children: [(0, dI.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: fI("basket" === LI.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, dI.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, dI.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, dI.jsx)("div", {
            ref: yI,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, dI.jsx)(mI, {
              ref: aI,
              bag: LI.bag,
              contents: LI.contents,
              pile: LI.pile,
              capacity: LI.capacity,
              full: !eI
            })
          })]
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === LI.bag && fI("greenvilleGame:basketReturnClerk"), "rucksack" === LI.bag && GI && fI("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === LI.bag && !GI && (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)(DI.d, {
              noaAction: "SpecialAction2"
            }), fI("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var jI = eI(2532),
      QI = eI(65852);
    const iI = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let VI = 1;

    function EI(II) {
      let {
        x: LI,
        y: eI
      } = II;
      return {
        x: Math.min(Math.max(LI, 32), window.innerWidth - 32),
        y: Math.min(Math.max(eI, 32), window.innerHeight - 32)
      }
    }

    function xI(II) {
      let {
        unload: LI,
        from: eI
      } = II;
      const AI = (0, BI.c)(),
        [aI, KI] = (0, XI.useState)([]),
        [SI, fI] = (0, XI.useState)([]),
        GI = (0, XI.useRef)(null),
        yI = (0, XI.useRef)(null === LI || void 0 === LI ? void 0 : LI.token);
      (0, XI.useLayoutEffect)((() => {
        if (null !== LI && LI.token !== yI.current && (yI.current = LI.token, !AI && !(0, uI.e)())) {
          const II = function(II, LI) {
            const eI = Math.max(1, Math.min(4, Math.floor(14 / II.items.length))),
              AI = [];
            for (const [aI, KI] of II.items) {
              const II = Math.min(KI, eI);
              for (let LI = 0; LI < II; LI++) AI.push({
                item: aI,
                gain: LI === II - 1 ? KI : null
              })
            }
            const XI = {
              x: LI.left + LI.width / 2,
              y: LI.top + .55 * LI.height
            };
            return AI.map(((II, eI) => {
              let {
                item: aI,
                gain: KI
              } = II;
              const SI = (240 * (eI + .5) / AI.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                fI = LI.height * (.6 + .35 * Math.random());
              return {
                id: VI++,
                item: aI,
                order: eI,
                from: XI,
                burstTo: EI({
                  x: XI.x + Math.cos(SI) * fI,
                  y: XI.y + Math.sin(SI) * fI
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: KI
              }
            }))
          }(LI, eI.current.getBoundingClientRect());
          KI((LI => [...LI, ...II]))
        }
      }), [LI]), (0, XI.useEffect)((() => () => {
        var II;
        null === (II = GI.current) || void 0 === II || II.cancel()
      }), []);
      const TI = (0, XI.useCallback)(((II, LI) => {
          var eI;
          null !== LI && void 0 !== LI && LI.slot && (null === (eI = GI.current) || void 0 === eI || eI.cancel(), GI.current = LI.element.animate(iI, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== LI && null !== II.gain) {
            const eI = LI.element.getBoundingClientRect(),
              AI = {
                id: II.id,
                item: II.item,
                count: II.gain,
                at: {
                  x: eI.left + eI.width / 2,
                  y: eI.top
                }
              };
            fI((II => [...II, AI]))
          }
          KI((LI => LI.filter((LI => LI.id !== II.id))))
        }), []),
        HI = (0, XI.useCallback)((II => {
          fI((LI => LI.filter((LI => LI.id !== II))))
        }), []);
      return (0, lI.createPortal)((0, dI.jsxs)(dI.Fragment, {
        children: [aI.map((II => (0, dI.jsx)(rI, {
          flight: II,
          onLanded: TI
        }, II.id))), SI.map((II => (0, dI.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: II.at.x,
            top: II.at.y
          },
          onAnimationEnd: () => {
            HI(II.id)
          },
          children: ["+", II.count, (0, dI.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, dI.jsx)(JI.b, {
              itemName: II.item,
              amount: 0
            })
          })]
        }, II.id)))]
      }), document.body)
    }

    function YI(II, LI, eI) {
      let {
        x: AI,
        y: XI
      } = II;
      return `translate(${AI}px, ${XI}px) scale(${LI}) rotate(${eI}deg)`
    }

    function rI(II) {
      let {
        flight: LI,
        onLanded: eI
      } = II;
      const AI = (0, XI.useRef)(null);
      return (0, XI.useEffect)((() => {
        const {
          from: II,
          burstTo: XI,
          spinDeg: aI,
          order: KI
        } = LI, SI = AI.current, fI = SI.animate([{
          transform: YI(II, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: YI(XI, 1.3, aI),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * KI,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let GI = null;
        return fI.onfinish = () => {
          const II = function(II) {
            const LI = jI.gameBridge.latest("hotbar").items.findIndex((LI => (null === LI || void 0 === LI ? void 0 : LI.name) === II)),
              eI = -1 === LI ? null : (0, QI.b)(LI);
            if (null !== eI) return {
              element: eI,
              slot: !0
            };
            const AI = document.querySelector(".HotBar");
            return null === AI ? null : {
              element: AI,
              slot: !1
            }
          }(LI.item);
          if (null === II) return void eI(LI, null);
          const AI = II.element.getBoundingClientRect();
          GI = SI.animate([{
            transform: YI(XI, 1.3, aI),
            easing: "ease-out"
          }, {
            transform: YI({
              x: XI.x,
              y: XI.y - 24
            }, 1.4, 1.1 * aI),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: YI({
              x: AI.left + AI.width / 2,
              y: AI.top + AI.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * KI,
            fill: "both"
          }), GI.onfinish = () => {
            eI(LI, II)
          }
        }, () => {
          fI.onfinish = null, fI.cancel(), null !== GI && (GI.onfinish = null, GI.cancel())
        }
      }), [LI, eI]), (0, dI.jsx)("div", {
        ref: AI,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, dI.jsx)(JI.b, {
          itemName: LI.item,
          amount: 0
        })
      })
    }
    const RI = 1800,
      qI = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      tI = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let gI = 1;

    function PI(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(yI, null), (0, XI.useEffect)(UI, []);
      const eI = LI.getView();
      return null === eI ? null : (0, dI.jsx)(cI.h, {
        placement: "bottomLeft",
        children: (0, dI.jsx)(bI, {
          view: eI
        })
      })
    }

    function bI(II) {
      let {
        view: LI
      } = II;
      const eI = (0, BI.c)(),
        [AI, aI] = (0, XI.useState)([]),
        KI = (0, XI.useRef)(null),
        SI = (0, XI.useRef)(null),
        fI = (0, XI.useRef)(null),
        GI = (0, XI.useRef)(null),
        yI = (0, XI.useRef)([]),
        TI = (0, XI.useRef)({
          arrival: LI.arrival,
          showToken: LI.showToken
        }),
        {
          arrival: HI,
          showToken: cI,
          unload: hI
        } = LI,
        pI = null !== hI && hI.bursting;
      (0, XI.useLayoutEffect)((() => {
        var II;
        if (cI !== TI.current.showToken) aI([]);
        else if (null !== HI && HI.token !== (null === (II = TI.current.arrival) || void 0 === II ? void 0 : II.token) && !(0, uI.e)()) {
          const II = {
            id: gI++,
            item: HI.item,
            fromShards: HI.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          aI((LI => LI.length < 6 ? [...LI, II] : LI))
        }
        TI.current = {
          arrival: HI,
          showToken: cI
        }
      }), [HI, cI]), (0, XI.useEffect)((() => () => {
        for (const II of yI.current) II.cancel()
      }), []);
      const zI = (0, XI.useCallback)((() => {
          for (const II of yI.current) II.cancel();
          yI.current = [KI.current.animate(qI, {
            duration: 300,
            easing: "ease-out"
          }), GI.current.animate(tI, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        CI = (0, XI.useCallback)((II => {
          aI((LI => LI.filter((LI => LI.id !== II)))), zI()
        }), [zI]),
        wI = LI.total - AI.length,
        UI = wI >= LI.capacity,
        sI = function(II) {
          const [LI, eI] = (0, XI.useState)(null);
          return (0, XI.useLayoutEffect)((() => {
            if (!II) return void eI(null);
            eI("shown");
            const LI = window.setTimeout((() => {
                eI("leaving")
              }), RI),
              AI = window.setTimeout((() => {
                eI(null)
              }), 2050);
            return () => {
              window.clearTimeout(LI), window.clearTimeout(AI)
            }
          }), [II]), LI
        }("basket" === LI.bag && UI),
        WI = !eI && ("basket" === LI.bag ? null !== sI : UI || pI);
      (0, XI.useLayoutEffect)((() => {
        const II = fI.current;
        if (WI || null === II) return;
        if (fI.current = null, (0, uI.e)()) return;
        const LI = NI(KI.current, II);
        return () => {
          LI.cancel()
        }
      }), [WI]);
      const FI = LI.contents.map((II => {
          let [eI, XI, aI] = II;
          const KI = AI.filter((II => II.item === eI)),
            SI = KI.some((II => II.fromShards));
          return [eI, XI - KI.length, SI ? LI.shardsPerItem : aI]
        })),
        lI = FI.filter((II => {
          let [, LI, eI] = II;
          return LI > 0 || eI > 0
        })).reverse().slice(0, 4);
      return (0, dI.jsxs)("div", {
        className: vI()("GreenvilleBackpack", {
          Basket: "basket" === LI.bag,
          Away: WI
        }),
        children: [(0, dI.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, dI.jsx)("span", {
            ref: GI,
            className: vI()("GreenvilleBackpackTotal", {
              Full: UI
            }),
            children: wI
          }), (0, dI.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", LI.capacity]
          })]
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, dI.jsx)(mI, {
            ref: KI,
            bag: LI.bag,
            contents: FI,
            pile: LI.pile.slice(0, LI.pile.length - AI.length),
            capacity: LI.capacity,
            full: UI,
            children: AI.map((II => (0, dI.jsx)(oI, {
              drop: II,
              onLanded: CI
            }, II.id)))
          }), WI && (0, dI.jsx)(ZI, {
            view: LI,
            bursting: pI,
            leaving: "leaving" === sI,
            bagRef: SI,
            cornerBag: KI,
            leftFrom: fI
          }), (0, dI.jsx)(xI, {
            unload: hI,
            from: WI ? SI : KI
          }), (0, dI.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: lI.length > 0 && (0, dI.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: lI.map((II => {
                let [eI, AI, XI] = II;
                return (0, dI.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, dI.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, dI.jsx)(JI.b, {
                      itemName: eI,
                      amount: 0
                    })
                  }), AI > 0 && (0, dI.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", AI]
                  }), XI > 0 && (0, dI.jsx)(kI, {
                    shards: XI,
                    shardsPerItem: LI.shardsPerItem
                  })]
                }, eI)
              }))
            })
          })]
        })]
      })
    }

    function kI(II) {
      let {
        shards: LI,
        shardsPerItem: eI
      } = II;
      return (0, dI.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: eI
        }, ((II, eI) => (0, dI.jsx)("span", {
          className: vI()("GreenvilleBackpackShard", {
            Filled: eI < LI
          })
        }, eI)))
      })
    }

    function oI(II) {
      let {
        drop: LI,
        onLanded: eI
      } = II;
      const AI = (0, XI.useRef)(null);
      return (0, XI.useLayoutEffect)((() => {
        const {
          driftEm: II,
          spinDeg: XI
        } = LI, aI = AI.current.animate([{
          transform: `translate(${II}em, -3.2em) rotate(${XI}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*II}em, -2.4em) rotate(${.7*XI}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return aI.onfinish = () => {
          eI(LI.id)
        }, () => {
          aI.onfinish = null, aI.cancel()
        }
      }), [LI, eI]), (0, dI.jsx)("div", {
        ref: AI,
        className: "GreenvilleBackpackFalling",
        children: (0, dI.jsx)(JI.b, {
          itemName: LI.item,
          amount: 0
        })
      })
    }
    var IL = eI(9698),
      LL = eI(4126),
      eL = eI(1533),
      AL = eI(4566);
    const XL = "gold",
      aL = "Gold Coin";

    function KL() {
      var II, LI;
      return null !== (II = null === (LI = (0, LL.j)("currencyAmounts")) || void 0 === LI ? void 0 : LI[XL].amount) && void 0 !== II ? II : 0
    }
    const SL = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      fL = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let GL = 1;

    function uL(II) {
      var LI;
      let {
        sounds: eI
      } = II;
      const AI = null === (LI = (0, LL.j)("currencyAmounts")) || void 0 === LI ? void 0 : LI[XL];
      return !AI || AI.hidden ? null : (0, dI.jsx)(yL, {
        gold: AI.amount,
        sounds: eI
      })
    }

    function yL(II) {
      let {
        gold: LI,
        sounds: eI
      } = II;
      const AI = (0, BI.c)(),
        [aI, KI] = (0, XI.useState)([]),
        SI = (0, XI.useRef)(null),
        fI = (0, XI.useRef)(null),
        GI = (0, XI.useRef)(null),
        yI = (0, XI.useRef)(null),
        TI = (0, XI.useRef)(LI);
      (0, XI.useLayoutEffect)((() => {
        const II = LI - TI.current;
        if (TI.current = LI, !(II <= 0) && (eI.onGain(), !AI && !(0, uI.e)())) {
          const LI = function(II) {
            const LI = Math.max(1, Math.min(8, Math.floor(II))),
              eI = Math.floor(II / LI),
              AI = [];
            for (let XI = 0; XI < LI; XI++) {
              const aI = -Math.PI / 2 + (1 === LI ? 0 : 2.4 * (XI / (LI - 1) - .5)) + .3 * (Math.random() - .5),
                KI = 40 + 35 * Math.random();
              AI.push({
                id: GL++,
                burst: {
                  x: Math.cos(aI) * KI,
                  y: Math.sin(aI) * KI
                },
                gold: XI === LI - 1 ? II - eI * (LI - 1) : eI,
                delayMs: 45 * XI,
                step: XI,
                steps: LI
              })
            }
            return AI
          }(II);
          KI((II => [...II, ...LI.slice(0, Math.max(0, 24 - II.length))]))
        }
      }), [LI]), (0, XI.useEffect)((() => () => {
        var II;
        null === (II = GI.current) || void 0 === II || II.cancel()
      }), []), (0, XI.useLayoutEffect)((() => () => {
        AL.f.setInFlight(XL, 0)
      }), []);
      const HI = (0, XI.useCallback)(((II, LI) => {
          yI.current = LI, eI.onCoinLanded(II.step, II.steps), KI((LI => LI.filter((LI => {
            let {
              id: eI
            } = LI;
            return eI !== II.id
          }))))
        }), [eI]),
        vI = aI.length,
        cI = (0, XI.useRef)(vI);
      (0, XI.useEffect)((() => {
        var II, LI;
        vI < cI.current && (null === (II = GI.current) || void 0 === II || II.cancel(), GI.current = (null !== (LI = yI.current) && void 0 !== LI ? LI : SI.current).animate(0 === vI ? fL : SL, {
          duration: 0 === vI ? 380 : 160,
          easing: "ease-out"
        }));
        cI.current = vI
      }), [vI]);
      const hI = aI.reduce(((II, LI) => II + LI.gold), 0);
      return (0, XI.useLayoutEffect)((() => {
        AL.f.setInFlight(XL, hI)
      }), [hI]), (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(eL.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, dI.jsxs)("div", {
            ref: SI,
            className: "GreenvilleGoldPurseBody",
            children: [(0, dI.jsx)("span", {
              ref: fI,
              className: "GreenvilleGoldPurseIcon",
              children: (0, dI.jsx)(JI.b, {
                itemName: aL,
                amount: 0
              })
            }), (0, dI.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, IL.i)(Math.max(0, LI - hI))
            })]
          })
        }), (0, lI.createPortal)(aI.map((II => (0, dI.jsx)(TL, {
          coin: II,
          target: fI,
          onLanded: HI
        }, II.id))), document.body)]
      })
    }

    function TL(II) {
      let {
        coin: LI,
        target: eI,
        onLanded: AI
      } = II;
      const aI = (0, XI.useRef)(null),
        [KI] = (0, XI.useState)((() => AL.f.getLanding(XL))),
        [SI, fI] = (0, XI.useState)(null !== KI);
      return (0, XI.useEffect)((() => {
        const II = (null !== KI && void 0 !== KI ? KI : eI.current).getBoundingClientRect(),
          {
            burst: XI
          } = LI,
          SI = window.innerWidth / 2,
          GI = window.innerHeight / 2,
          uI = II.left + II.width / 2,
          yI = II.top + II.height / 2,
          TI = aI.current.animate([{
            transform: `translate(${SI}px, ${GI}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${SI+.7*XI.x}px, ${GI+.7*XI.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${SI+XI.x}px, ${GI+XI.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${SI+XI.x}px, ${GI+XI.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${uI}px, ${yI}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: LI.delayMs,
            fill: "both"
          });
        let HI = TI;
        HI.onfinish = () => {
          AI(LI, KI)
        };
        const vI = AL.f.subscribe((() => {
          var II;
          if (null === KI || HI !== TI || AL.f.hasLanding(XL, KI)) return;
          const XI = eI.current.getBoundingClientRect();
          TI.commitStyles(), HI = aI.current.animate([{
            transform: `translate(${XI.left+XI.width/2}px, ${XI.top+XI.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + LI.delayMs - Number(null !== (II = TI.currentTime) && void 0 !== II ? II : 0)),
            easing: "ease-in",
            fill: "both"
          }), HI.onfinish = () => {
            AI(LI, null)
          }, TI.onfinish = null, TI.cancel(), fI(!1)
        }));
        return () => {
          vI(), HI.onfinish = null, HI.cancel()
        }
      }), [LI, eI, KI, AI]), (0, dI.jsx)("div", {
        ref: aI,
        className: vI()("GreenvilleGoldCoin", {
          IntoMenu: SI
        }),
        children: (0, dI.jsx)(JI.b, {
          itemName: aL,
          amount: 0
        })
      })
    }
    var HL = eI(45216);
    class vL {
      constructor(II) {
        this.onTimedOut = II, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HL.b;
        this.timer ??= setTimeout(this.onTimeout, II)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class cL {
      constructor(II, LI) {
        this.send = II, this.onAnswersTimedOut = LI, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const II = performance.now();
          for (; this.unanswered.length > 0 && II - this.unanswered[0].sentAtMs >= HL.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new vL(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((II => {
          let {
            request: LI
          } = II;
          return LI
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(II) {
        const LI = this.nextId++;
        this.unanswered.push({
          request: II,
          id: LI,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(II, LI)
      }
      takeAnswer(II) {
        const LI = this.unanswered.findIndex((LI => LI.id === II));
        if (-1 === LI) return null;
        const {
          request: eI
        } = this.unanswered[LI];
        return this.unanswered.splice(0, LI + 1), this.waitForOldest(), eI
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + HL.b - performance.now()))
      }
    }
    class JL {
      constructor(II, LI, eI) {
        this.confirmed = II, this.send = LI, this.onAnswersTimedOut = eI, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new vL(this.onAnswerTimeout)
      }
      confirm(II) {
        this.confirmed = II
      }
      getLastPending() {
        var II, LI;
        return null !== (II = this.held) && void 0 !== II ? II : null === (LI = this.sent) || void 0 === LI ? void 0 : LI.Xv
      }
      getLatest() {
        var II;
        return null !== (II = this.getLastPending()) && void 0 !== II ? II : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(II) {
        void 0 === this.sent ? this.sendPick(II) : this.held = II
      }
      takeAnswer(II, LI) {
        var eI;
        this.confirmed = LI, II === (null === (eI = this.sent) || void 0 === eI ? void 0 : eI.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(II) {
        this.sent = {
          Xv: II,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(II, this.sent.id)
      }
      sendHeld() {
        const II = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== II && II !== this.confirmed && (this.sendPick(II), !0)
      }
    }
    class BL {
      constructor(II, LI, eI) {
        this.closed = II, this.zy = LI, this.menu = eI, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = II
      }
      getView() {
        return this.view
      }
      show(II) {
        this.set(II), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(II) {
        this.view = II, this.zy(II)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const hL = "greenvilleDepotView",
      pL = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class zL extends BL {
      constructor(II, LI, eI) {
        super(pL, II, LI), this.picks = void 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.Xv = II => {
          const LI = this.getView();
          II !== LI.picked && (this.picks.push(II), this.set({
            ...LI,
            picked: II,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            picked: this.picks.getLatest()
          })
        }, this.picks = new JL(0, eI, this.onAnswersTimedOut)
      }
      Ry(II) {
        if ("openDepot" === II[0]) {
          const LI = II[4];
          null !== LI && this.picks.takeAnswer(LI, II[2]);
          const eI = this.getView();
          if (null !== LI && !eI.open) return;
          this.picks.confirm(II[2]);
          const AI = this.picks.getLatest(),
            XI = !eI.open;
          this.show({
            open: !0,
            explosives: II[1],
            picked: AI,
            selected: XI ? AI : eI.selected,
            level: II[3],
            line: XI ? "demolitionDepotIntro" : eI.line
          })
        } else "closeDepot" !== II[0] && "hide" !== II[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var dL = eI(1771),
      CL = eI(1853),
      wL = eI(39211),
      mL = eI(6120),
      UL = eI(2492),
      sL = eI(6828);

    function WL(II) {
      var LI;
      let {
        item: eI,
        className: AI
      } = II;
      return (0, dI.jsx)(UL.b, {
        className: AI,
        text: null !== (LI = (0, wL.displayNameOf)((0, mL.d)(eI))) && void 0 !== LI ? LI : eI
      })
    }

    function FL(II) {
      let {
        item: LI
      } = II;
      return (0, dI.jsx)(JI.b, {
        itemName: LI,
        amount: 0
      })
    }

    function lL(II) {
      let {
        open: LI,
        onDismiss: eI,
        title: AI,
        className: XI,
        headerExtra: aI,
        tabs: KI,
        status: SI,
        children: fI
      } = II;
      const GI = `${XI}Title`;
      return (0, dI.jsx)(sL.b, {
        show: LI,
        close: eI,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, dI.jsxs)("section", {
          className: vI()("GreenvilleBoard", XI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": GI,
          children: [(0, dI.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, dI.jsx)("h2", {
              id: GI,
              className: "VisuallyHidden",
              children: AI
            }), aI, (0, dI.jsx)(CL.i, {
              onClick: eI
            })]
          }), KI, (0, dI.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: fI
          }), SI && (0, dI.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: SI.speaker
            }), SI.line]
          })]
        })
      })
    }

    function nL(II) {
      let {
        tabs: LI,
        selected: eI,
        onSelect: AI
      } = II;
      return (0, dI.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: LI.map((II => {
          const LI = II.id === eI;
          return (0, dI.jsxs)("button", {
            type: "button",
            className: vI()("GreenvilleBoardTab", {
              Selected: LI
            }),
            "aria-pressed": LI,
            "data-pad-tab": !0,
            "data-pad-selected": LI ? "true" : void 0,
            onClick: () => {
              AI(II.id)
            },
            children: [II.label, II.badge]
          }, II.id)
        }))
      })
    }

    function DL(II) {
      let {
        className: LI,
        roomy: eI = !1,
        children: AI
      } = II;
      return (0, dI.jsx)("div", {
        className: vI()("GreenvilleBoardTiles", LI, {
          Roomy: eI
        }),
        style: eI ? {
          "--tile-columns": (aI = XI.Children.count(AI), aI <= 3 ? aI : Math.min(4, Math.ceil(aI / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: AI
      });
      var aI
    }

    function OL(II) {
      let {
        icon: LI,
        name: eI,
        selected: AI,
        locked: XI = !1,
        className: aI,
        onSelect: KI,
        children: SI
      } = II;
      return (0, dI.jsxs)("button", {
        type: "button",
        className: vI()("GreenvilleBoardTile", aI, {
          Selected: AI,
          Locked: XI
        }),
        "aria-pressed": AI,
        "data-pad-default-focus": AI || void 0,
        onClick: KI,
        children: [(0, dI.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: LI
        }), (0, dI.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: eI
        }), SI]
      })
    }

    function ML(II) {
      let {
        icon: LI,
        name: eI,
        badges: AI,
        children: XI
      } = II;
      return (0, dI.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, dI.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, dI.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: LI
            })
          }), (0, dI.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, dI.jsx)("h3", {
              children: eI
            }), AI && (0, dI.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: AI
            })]
          })]
        }), XI]
      })
    }

    function NL(II) {
      let {
        level: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return (0, dI.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, dI.jsx)(dL.d, {
          name: "lock"
        }), eI("greenvilleGame:boardLevelBadge", {
          level: LI
        })]
      })
    }

    function ZL() {
      const {
        t: II
      } = (0, OI.C)();
      return (0, dI.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: II("greenvilleGame:demolitionDepotPicked")
      })
    }

    function jL(II) {
      let {
        line: LI,
        picked: eI,
        level: AI
      } = II;
      const XI = LI[3];
      return (0, dI.jsxs)(dI.Fragment, {
        children: [eI && (0, dI.jsx)(ZL, {}), XI > AI && (0, dI.jsx)(NL, {
          level: XI
        })]
      })
    }

    function QL(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), XI = LI.selected, aI = LI.explosives[XI], [KI, SI, fI, GI, uI] = aI, yI = XI === LI.picked, TI = GI > LI.level;
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(FL, {
          item: KI
        }),
        name: AI(`greenvilleGame:${SI}`),
        badges: TI && (0, dI.jsx)(NL, {
          level: GI
        }),
        children: [(0, dI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: AI(`greenvilleGame:${fI}`)
        }), (0, dI.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: AI("greenvilleGame:demolitionDepotMaxLive", {
            count: uI
          })
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [yI && (0, dI.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: AI("greenvilleGame:demolitionDepotPicked")
          }), !yI && (0, dI.jsx)(CL.f, {
            disabled: TI,
            onClick: () => {
              eI.Xv(XI)
            },
            children: AI("greenvilleGame:demolitionDepotLoad")
          }), TI && (0, dI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AI("greenvilleGame:demolitionDepotLocked", {
              level: GI
            })
          })]
        })]
      })
    }

    function iL(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, hI.m)(hL, LI.getView()),
        {
          t: AI
        } = (0, OI.C)();
      return 0 === eI.explosives.length ? null : (0, dI.jsxs)(lL, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, dI.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: AI("greenvilleGame:demolitionDepotLevel", {
            level: eI.level
          })
        }),
        status: {
          speaker: AI("greenvilleGame:demolitionGrubnikName"),
          line: AI(`greenvilleGame:${eI.line}`)
        },
        children: [(0, dI.jsx)(DL, {
          roomy: !0,
          children: eI.explosives.map(((II, XI) => {
            const [aI, KI, SI, fI, GI] = II;
            return (0, dI.jsxs)(OL, {
              icon: (0, dI.jsx)(FL, {
                item: aI
              }),
              name: AI(`greenvilleGame:${KI}`),
              selected: XI === eI.selected,
              locked: fI > eI.level,
              className: vI()("GreenvilleDepotCrate", {
                Picked: XI === eI.picked
              }),
              onSelect: () => {
                LI.select(XI)
              },
              children: [(0, dI.jsx)(jL, {
                line: II,
                picked: XI === eI.picked,
                level: eI.level
              }), (0, dI.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: AI("greenvilleGame:demolitionDepotMaxLive", {
                  count: GI
                })
              }), (0, dI.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: AI(`greenvilleGame:${SI}`)
              })]
            }, aI)
          }))
        }), (0, dI.jsx)(QL, {
          view: eI,
          controller: LI
        })]
      })
    }
    const VL = "greenvilleGarageView",
      EL = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class xL extends BL {
      constructor(II, LI, eI) {
        super(EL, II, LI), this.picks = void 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.Xv = II => {
          II !== this.picks.getLastPending() && (this.picks.push(II), this.set({
            ...this.getView(),
            out: II,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new JL(null, eI, this.onAnswersTimedOut)
      }
      Ry(II) {
        if ("open" === II[0]) {
          var LI;
          const eI = II[3];
          null !== eI && this.picks.takeAnswer(eI, II[2]);
          const AI = this.getView();
          if (null !== eI && !AI.open) return;
          this.picks.confirm(II[2]);
          const XI = II[1],
            aI = this.picks.getLatest(),
            KI = !AI.open;
          this.show({
            open: !0,
            cars: XI,
            out: aI,
            awaiting: !this.picks.isEmpty(),
            selected: KI ? null !== (LI = null !== aI && void 0 !== aI ? aI : XI[0]) && void 0 !== LI ? LI : null : AI.selected,
            line: KI ? "dealershipGarageIntro" : AI.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function YL() {
      const {
        t: II
      } = (0, OI.C)();
      return (0, dI.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: II("greenvilleGame:dealershipGarageOut")
      })
    }

    function rL(II) {
      let {
        car: LI,
        out: eI,
        awaiting: AI,
        controller: XI
      } = II;
      const {
        t: aI
      } = (0, OI.C)();
      return (0, dI.jsx)(ML, {
        icon: (0, dI.jsx)(FL, {
          item: LI
        }),
        name: (0, dI.jsx)(WL, {
          item: LI
        }),
        children: (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [eI && (0, dI.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: aI("greenvilleGame:dealershipGarageOut")
          }), (0, dI.jsx)(CL.f, {
            disabled: eI && AI,
            onClick: () => {
              XI.Xv(LI)
            },
            children: aI(eI ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function RL(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, hI.m)(VL, LI.getView()),
        {
          t: AI
        } = (0, OI.C)(),
        XI = 0 === eI.cars.length;
      return (0, dI.jsxs)(lL, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: AI("greenvilleGame:dealershipDelName"),
          line: AI(XI ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${eI.line}`)
        },
        children: [!XI && (0, dI.jsx)(DL, {
          roomy: !0,
          children: eI.cars.map((II => {
            const AI = II === eI.out;
            return (0, dI.jsx)(OL, {
              icon: (0, dI.jsx)(FL, {
                item: II
              }),
              name: (0, dI.jsx)(WL, {
                item: II
              }),
              selected: II === eI.selected,
              className: vI()("GreenvilleGarageBay", {
                Out: AI
              }),
              onSelect: () => {
                LI.select(II)
              },
              children: AI && (0, dI.jsx)(YL, {})
            }, II)
          }))
        }), null !== eI.selected && (0, dI.jsx)(rL, {
          car: eI.selected,
          out: eI.selected === eI.out,
          awaiting: eI.awaiting,
          controller: LI
        })]
      })
    }
    const qL = {
        kind: "intro"
      },
      tL = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: qL
      };

    function gL(II) {
      let [LI, eI, AI, XI, aI, KI] = II;
      return {
        slot: LI,
        titleKey: eI,
        items: AI,
        exp: XI,
        gold: aI,
        accepted: KI,
        ready: AI.every((II => {
          let [, LI, eI] = II;
          return eI >= LI
        }))
      }
    }

    function PL(II, LI) {
      return "sell" === LI.action ? function(II, LI) {
        const eI = II.sellLines.map((II => {
          const [eI, , AI] = II;
          return null !== LI && LI !== eI ? II : [eI, 0, AI]
        }));
        return {
          ...II,
          sellLines: eI
        }
      }(II, LI.item) : "accept" === LI.action ? function(II, LI) {
        var eI;
        const AI = II.orders[LI];
        return {
          ...II,
          tracked: null !== (eI = II.tracked) && void 0 !== eI ? eI : LI,
          orders: II.orders.map((II => II === AI ? {
            ...II,
            accepted: !0
          } : II)),
          sellLines: II.sellLines.map((II => {
            const [LI, eI, XI] = II, aI = AI.items.find((II => {
              let [eI] = II;
              return eI === LI
            }));
            return void 0 === aI ? II : [LI, Math.max(0, eI - aI[1]), XI]
          }))
        }
      }(II, LI.slot) : "track" === LI.action ? {
        ...II,
        tracked: LI.slot
      } : {
        ...II,
        delivering: [...II.delivering, LI.slot]
      }
    }
    const bL = "greenvilleLumberMillView",
      kL = "greenvilleLumberTrackerView";
    class oL extends BL {
      constructor(II, LI, eI, AI) {
        super(tL, II, eI), this.publishTracker = LI, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = qL, this.selectTab = II => {
          this.tab = II, this.set({
            ...this.getView(),
            tab: II
          })
        }, this.selectOrder = II => {
          this.selectedSlot = II, this.set({
            ...this.getView(),
            selectedSlot: II
          })
        }, this.selectWood = II => {
          this.selectedWood = II, this.set({
            ...this.getView(),
            selectedWood: II
          })
        }, this.accept = II => {
          this.findOrder(II).accepted || this.queue({
            action: "accept",
            slot: II
          })
        }, this.track = II => {
          this.getView().tracked !== II && this.findOrder(II).accepted && this.queue({
            action: "track",
            slot: II
          })
        }, this.deliver = II => {
          const LI = this.findOrder(II);
          LI.accepted && LI.ready && !this.getView().delivering.includes(II) && this.queue({
            action: "deliver",
            slot: II
          })
        }, this.sell = II => {
          this.getView().sellLines.some((LI => {
            let [eI, AI] = LI;
            return AI > 0 && (null === II || II === eI)
          })) && this.queue({
            action: "sell",
            item: II
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new cL(((II, LI) => {
          AI(function(II, LI) {
            return "sell" === II.action ? {
              lumberAction: "sell",
              lumberSellItem: II.item,
              greenvilleLumberRequestId: LI
            } : {
              lumberAction: II.action,
              lumberSlot: II.slot,
              greenvilleLumberRequestId: LI
            }
          }(II, LI))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Ry(II) {
        if ("open" === II[0]) {
          const eI = II[5],
            AI = null === eI ? null : this.commands.takeAnswer(eI),
            XI = !this.getView().open;
          if (null !== eI && XI) return;
          if (XI) this.onReopened(II);
          else if (null !== AI) {
            var LI;
            this.line = null !== (LI = function(II, LI, eI) {
              if ("deliver" === II.action) {
                const [, AI] = LI[1][II.slot];
                return eI[1][II.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: AI
                }
              }
              if ("sell" !== II.action) return null;
              let AI = 0;
              return LI[3].forEach(((LI, XI) => {
                let [aI, KI] = LI;
                null !== II.item && II.item !== aI || (AI += Math.max(0, KI - eI[3][XI][1]))
              })), AI > 0 ? {
                kind: "bought",
                count: AI
              } : null
            }(AI, this.board, II)) && void 0 !== LI ? LI : this.line
          }
          this.board = II, this.show(this.getBoardView())
        } else "close" === II[0] ? this.close() : (this.tracker = null === II[1] ? null : gL(II[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(II) {
        return this.getView().orders.find((LI => LI.slot === II))
      }
      onReopened(II) {
        let [, LI, , eI] = II;
        const AI = LI.map(gL).find((II => II.accepted && II.ready)),
          XI = eI.findIndex((II => {
            let [, LI] = II;
            return LI > 0
          }));
        void 0 === AI && -1 !== XI || (this.tab = "orders"), void 0 !== AI && (this.selectedSlot = AI.slot), -1 === XI || this.selectedWood < eI.length && eI[this.selectedWood][1] > 0 || (this.selectedWood = XI), this.line = qL
      }
      getBoardView() {
        const [, II, LI, eI, AI] = this.board;
        let XI = {
          open: !0,
          orders: II.map(gL),
          tracked: LI,
          sellLines: eI,
          level: AI,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const aI of this.commands.getPending()) XI = PL(XI, aI);
        return XI
      }
      queue(II) {
        this.commands.push(II), this.set(this.getBoardView())
      }
    }
    var Ie = eI(1745),
      Le = eI(2593);

    function ee(II) {
      let {
        amount: LI,
        fullAmount: eI = LI,
        item: AI = aL,
        held: XI,
        inTile: aI = !1,
        iconRef: KI
      } = II;
      return (0, dI.jsx)(Ie.c, {
        delayShow: 200,
        hoverOnly: aI,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, dI.jsx)(Ae, {
          item: AI,
          amount: LI,
          held: XI
        }),
        children: (0, dI.jsxs)("span", {
          className: vI()("GreenvilleBoardChip", {
            Short: void 0 !== XI && XI < LI
          }),
          children: [(0, dI.jsx)("span", {
            ref: KI,
            className: "GreenvilleBoardChipIcon",
            children: (0, dI.jsx)(FL, {
              item: AI
            })
          }), eI > LI && (0, dI.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: eI.toLocaleString()
          }), LI.toLocaleString()]
        })
      })
    }

    function Ae(II) {
      let {
        item: LI,
        amount: eI,
        held: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), aI = (0, Le.i)("itemInfo", (II => II[LI]));
      return (0, dI.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, dI.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, dI.jsx)(FL, {
              item: LI
            })
          }), (0, dI.jsx)(WL, {
            item: LI,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === aI || void 0 === aI ? void 0 : aI.description) && (0, dI.jsx)(UL.b, {
          text: aI.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== AI && (0, dI.jsxs)("div", {
          className: vI()("GreenvilleChipTooltipHeld", {
            Short: AI < eI
          }),
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: XI("greenvilleGame:boardYouHave")
          }), (0, dI.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: AI.toLocaleString()
            }), ` / ${eI.toLocaleString()}`]
          }), (0, dI.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, dI.jsx)("span", {
              style: {
                width: (eI > 0 ? 100 * Math.min(1, AI / eI) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Xe(II) {
      let {
        children: LI
      } = II;
      const eI = (0, XI.useRef)(null);
      (0, AL.j)(XL, eI);
      const AI = (0, AL.n)(XL, KL());
      return (0, dI.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [LI, (0, dI.jsx)(ee, {
          amount: AI,
          iconRef: eI
        })]
      })
    }

    function ae(II, LI, eI) {
      const AI = (0, XI.useRef)({
          slot: II,
          accepted: LI
        }),
        aI = (0, XI.useRef)(-1 / 0);
      return (0, XI.useLayoutEffect)((() => {
        AI.current.slot === II && AI.current.accepted && !LI && (aI.current = performance.now()), AI.current = {
          slot: II,
          accepted: LI
        }
      }), [II, LI]), () => {
        performance.now() - aI.current >= 500 && eI(II)
      }
    }
    const Ke = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Se(II, LI) {
      return II.accepted ? II.ready ? "Ready" : II.slot === LI ? "Tracking" : "Accepted" : "New"
    }

    function fe(II) {
      let {
        state: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return (0, dI.jsx)("span", {
        className: vI()("GreenvilleBoardBadge GreenvilleLumberState", LI, {
          Muted: "Accepted" === LI
        }),
        children: eI(`greenvilleGame:${Ke[LI]}`)
      })
    }

    function Ge(II) {
      let {
        order: LI
      } = II;
      return (0, dI.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: LI.items.map((II => {
          let [LI, eI, AI] = II;
          const XI = AI >= eI;
          return (0, dI.jsxs)("span", {
            className: vI()("GreenvilleLumberNeed", {
              Met: XI
            }),
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, dI.jsx)(FL, {
                item: LI
              })
            }), (0, dI.jsx)(WL, {
              item: LI,
              className: "GreenvilleLumberNeedName"
            }), (0, dI.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(AI, eI).toLocaleString(), "/", eI.toLocaleString()]
            }), (0, dI.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: XI && "\u2713"
            })]
          }, LI)
        }))
      })
    }

    function ue(II) {
      let {
        order: LI,
        inTile: eI = !1
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, dI.jsx)(ee, {
          amount: LI.gold,
          inTile: eI
        }), (0, dI.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: AI("greenvilleGame:boardExpGain", {
            exp: LI.exp
          })
        })]
      })
    }

    function ye(II) {
      let {
        view: LI,
        order: eI,
        controller: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), {
        slot: aI,
        items: KI,
        accepted: SI,
        ready: fI
      } = eI, GI = ae(aI, SI, AI.accept), uI = KI.reduce(((II, LI) => {
        let [, eI, AI] = LI;
        return II + Math.max(0, eI - AI)
      }), 0);
      return (0, dI.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!SI && (0, dI.jsx)(CL.f, {
          onClick: GI,
          children: XI("greenvilleGame:lumberBoardAccept")
        }), SI && (0, dI.jsx)(CL.k, {
          disabled: !fI,
          loading: LI.delivering.includes(aI),
          onClick: () => {
            AI.deliver(aI)
          },
          children: XI("greenvilleGame:lumberBoardDeliver")
        }), SI && !fI && (0, dI.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: XI("greenvilleGame:lumberBoardDeliverMissing", {
            count: uI
          })
        }), SI && aI !== LI.tracked && (0, dI.jsx)(CL.W, {
          onClick: () => {
            AI.track(aI)
          },
          children: XI("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Te(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), XI = LI.orders[LI.selectedSlot], aI = Se(XI, LI.tracked), KI = XI.accepted && XI.slot === LI.tracked;
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(FL, {
          item: XI.items[0][0]
        }),
        name: AI(`greenvilleGame:${XI.titleKey}`),
        badges: (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)(fe, {
            state: aI
          }), KI && "Ready" === aI && (0, dI.jsx)(fe, {
            state: "Tracking"
          })]
        }),
        children: [(0, dI.jsx)(Ge, {
          order: XI
        }), (0, dI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:lumberBoardReward")
            }), (0, dI.jsx)("dd", {
              children: (0, dI.jsx)(ue, {
                order: XI
              })
            })]
          })
        }), (0, dI.jsx)(ye, {
          view: LI,
          order: XI,
          controller: eI
        })]
      })
    }

    function He(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(DL, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: LI.orders.map((II => {
            const XI = Se(II, LI.tracked);
            return (0, dI.jsxs)(OL, {
              icon: (0, dI.jsx)(FL, {
                item: II.items[0][0]
              }),
              name: AI(`greenvilleGame:${II.titleKey}`),
              selected: II.slot === LI.selectedSlot,
              className: vI()("GreenvilleLumberTicket", XI),
              onSelect: () => {
                eI.selectOrder(II.slot)
              },
              children: [(0, dI.jsx)(fe, {
                state: XI
              }), (0, dI.jsx)(Ge, {
                order: II
              }), (0, dI.jsx)(ue, {
                order: II,
                inTile: !0
              })]
            }, II.slot)
          }))
        }), (0, dI.jsx)(Te, {
          view: LI,
          controller: eI
        })]
      })
    }

    function ve(II) {
      let {
        item: LI
      } = II;
      return (0, dI.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, dI.jsx)(FL, {
          item: LI
        })
      })
    }

    function ce(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), [XI, aI, KI] = LI.sellLines[LI.selectedWood], SI = function(II, LI) {
        let eI = 0,
          AI = 0;
        for (const XI of II.orders)
          if (XI.accepted)
            for (const [II, aI, KI] of XI.items) II === LI && (eI += aI, AI = KI);
        return Math.min(eI, AI)
      }(LI, XI), fI = LI.sellLines.some((II => {
        let [, LI] = II;
        return LI > 0
      }));
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(ve, {
          item: XI
        }),
        name: (0, dI.jsx)(WL, {
          item: XI
        }),
        badges: aI > 0 && (0, dI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: AI("greenvilleGame:lumberBoardSellHeld", {
            count: aI
          })
        }),
        children: [(0, dI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:boardYouHave")
            }), (0, dI.jsx)("dd", {
              children: (SI + aI).toLocaleString()
            })]
          }), (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:lumberBoardSellKept")
            }), (0, dI.jsx)("dd", {
              children: SI.toLocaleString()
            })]
          }), (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:lumberBoardSellSpare")
            }), (0, dI.jsx)("dd", {
              className: vI()("GreenvilleLumberSpare", {
                None: 0 === aI
              }),
              children: aI.toLocaleString()
            })]
          }), (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:lumberBoardSellEach")
            }), (0, dI.jsx)("dd", {
              children: (0, dI.jsx)(ee, {
                amount: KI
              })
            })]
          })]
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, dI.jsxs)(CL.k, {
            disabled: 0 === aI,
            onClick: () => {
              eI.sell(XI)
            },
            children: [aI > 0 && AI("greenvilleGame:lumberBoardSell", {
              count: aI
            }), 0 === aI && AI(SI > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, dI.jsx)(CL.f, {
            disabled: !fI,
            onClick: () => {
              eI.sell(null)
            },
            children: AI("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Je(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(DL, {
          className: "GreenvilleLumberWoodPile",
          children: LI.sellLines.map(((II, XI) => {
            let [aI, KI, SI] = II;
            return (0, dI.jsxs)(OL, {
              icon: (0, dI.jsx)(ve, {
                item: aI
              }),
              name: (0, dI.jsx)(WL, {
                item: aI
              }),
              selected: XI === LI.selectedWood,
              className: vI()("GreenvilleLumberWood", {
                Spare: KI > 0
              }),
              onSelect: () => {
                eI.selectWood(XI)
              },
              children: [KI > 0 && (0, dI.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: AI("greenvilleGame:lumberBoardSellHeld", {
                  count: KI
                })
              }), (0, dI.jsx)(ee, {
                amount: SI,
                inTile: !0
              })]
            }, aI)
          }))
        }), (0, dI.jsx)(ce, {
          view: LI,
          controller: eI
        })]
      })
    }

    function Be(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, hI.m)(bL, LI.getView()),
        {
          t: AI
        } = (0, OI.C)(),
        XI = function(II) {
          const {
            t: LI
          } = (0, OI.C)();
          return "delivered" === II.kind ? LI("greenvilleGame:lumberTimbertoothThanks", {
            order: LI(`greenvilleGame:${II.titleKey}`)
          }) : "bought" === II.kind ? LI("greenvilleGame:lumberTimbertoothBought", {
            count: II.count
          }) : LI("greenvilleGame:lumberBoardIntro")
        }(eI.line);
      if (0 === eI.orders.length) return null;
      const aI = eI.orders.filter((II => II.accepted && II.ready)).length,
        KI = eI.sellLines.reduce(((II, LI) => {
          let [, eI] = LI;
          return II + eI
        }), 0);
      return (0, dI.jsxs)(lL, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, dI.jsx)(Xe, {
          children: (0, dI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: AI("greenvilleGame:lumberBoardLevel", {
              level: eI.level
            })
          })
        }),
        tabs: (0, dI.jsx)(nL, {
          tabs: [{
            id: "orders",
            label: AI("greenvilleGame:lumberBoardOrders"),
            badge: aI > 0 && (0, dI.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: AI("greenvilleGame:lumberBoardReadyCount", {
                count: aI
              })
            })
          }, {
            id: "sell",
            label: AI("greenvilleGame:lumberBoardSellHeading"),
            badge: KI > 0 && (0, dI.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: AI("greenvilleGame:lumberBoardSellHeld", {
                count: KI
              })
            })
          }],
          selected: eI.tab,
          onSelect: LI.selectTab
        }),
        status: {
          speaker: AI("greenvilleGame:lumberTimbertoothName"),
          line: XI
        },
        children: ["orders" === eI.tab && (0, dI.jsx)(He, {
          view: eI,
          controller: LI
        }), "sell" === eI.tab && (0, dI.jsx)(Je, {
          view: eI,
          controller: LI
        })]
      })
    }

    function he(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(kL, null);
      const {
        t: eI
      } = (0, OI.C)(), AI = LI.getTracker();
      return null === AI ? null : (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, dI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eI(`greenvilleGame:${AI.titleKey}`)
        }), (0, dI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: AI.items.map((II => {
            let [LI, eI, AI] = II;
            return (0, dI.jsxs)("li", {
              className: vI()("GreenvilleTrackerRow", {
                Done: AI >= eI
              }),
              children: [(0, dI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, dI.jsx)(JI.b, {
                  itemName: LI,
                  amount: 0
                })
              }), (0, dI.jsx)(WL, {
                item: LI,
                className: "GreenvilleTrackerLabel"
              }), (0, dI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(AI, eI), "/", eI]
              })]
            }, LI)
          }))
        }), AI.ready && (0, dI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eI("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const pe = "greenvilleOreBuyerView",
      ze = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class de extends BL {
      constructor(II, LI, eI) {
        super(ze, II, LI), this.sales = void 0, this.serverLines = [], this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.sell = II => {
          this.getView().lines.some((LI => {
            let [eI, , , AI] = LI;
            return AI > 0 && (null === II || II === eI)
          })) && (this.sales.push(II), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            lines: this.getLines()
          })
        }, this.sales = new cL(eI, this.onAnswersTimedOut)
      }
      Ry(II) {
        if ("close" !== II[0]) {
          const [, LI, eI] = II, AI = "open" === II[0] ? II[3] : null;
          null !== AI && this.sales.takeAnswer(AI);
          const XI = this.getView();
          if ((null !== AI || "refresh" === II[0]) && !XI.open) return;
          this.serverLines = LI;
          const aI = LI.findIndex((II => II[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: XI.open ? XI.selected : Math.max(0, aI),
            level: eI
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const II = this.sales.getPending();
        return this.serverLines.map((LI => {
          const [eI, AI, XI, , aI] = LI;
          return II.some((II => null === II || II === eI)) ? [eI, AI, XI, 0, aI] : LI
        }))
      }
    }

    function Ce(II) {
      let {
        line: LI,
        level: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), [, , XI, aI, KI] = LI;
      return (0, dI.jsxs)(dI.Fragment, {
        children: [aI > 0 && (0, dI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: AI("greenvilleGame:oreBuyerHeld", {
            count: aI
          })
        }), XI > eI && (0, dI.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, dI.jsx)(dL.d, {
            name: "lock"
          }), AI("greenvilleGame:boardLevelBadge", {
            level: XI
          })]
        }), XI <= eI && KI && (0, dI.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: AI("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function we(II) {
      let {
        line: LI
      } = II;
      return (0, dI.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, dI.jsx)(FL, {
          item: LI[0]
        })
      })
    }

    function me(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), XI = LI.lines[LI.selected], [aI, KI, SI, fI, GI] = XI, uI = SI > LI.level, yI = LI.lines.some((II => II[3] > 0));
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(we, {
          line: XI
        }),
        name: (0, dI.jsx)(WL, {
          item: aI
        }),
        badges: (0, dI.jsx)(Ce, {
          line: XI,
          level: LI.level
        }),
        children: [(0, dI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:boardYouHave")
            }), (0, dI.jsx)("dd", {
              className: vI()("GreenvilleOreHeld", {
                None: 0 === fI
              }),
              children: fI.toLocaleString()
            })]
          }), (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:oreBuyerPriceEach")
            }), (0, dI.jsx)("dd", {
              children: (0, dI.jsx)(ee, {
                amount: KI
              })
            })]
          })]
        }), GI && (0, dI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: AI("greenvilleGame:oreBuyerLegendary")
        }), uI && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: AI("greenvilleGame:oreBuyerLocked", {
              level: SI
            })
          }), (0, dI.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: AI("greenvilleGame:oreBuyerTip")
          })]
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, dI.jsxs)(CL.k, {
            disabled: 0 === fI,
            onClick: () => {
              eI.sell(aI)
            },
            children: [fI > 0 && AI("greenvilleGame:oreBuyerSell", {
              count: fI
            }), 0 === fI && AI("greenvilleGame:oreBuyerSellNone")]
          }), (0, dI.jsx)(CL.f, {
            disabled: !yI,
            onClick: () => {
              eI.sell(null)
            },
            children: AI("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Ue(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, hI.m)(pe, LI.getView()),
        {
          t: AI
        } = (0, OI.C)();
      return 0 === eI.lines.length ? null : (0, dI.jsxs)(lL, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, dI.jsx)(Xe, {
          children: (0, dI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: AI("greenvilleGame:oreBuyerLevel", {
              level: eI.level
            })
          })
        }),
        status: {
          speaker: AI("greenvilleGame:oreBuyerName"),
          line: AI("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, dI.jsx)(DL, {
          roomy: !0,
          children: eI.lines.map(((II, AI) => {
            const [XI, aI, KI, SI, fI] = II;
            return (0, dI.jsxs)(OL, {
              icon: (0, dI.jsx)(we, {
                line: II
              }),
              name: (0, dI.jsx)(WL, {
                item: XI
              }),
              selected: AI === eI.selected,
              locked: KI > eI.level && 0 === SI,
              className: vI()("GreenvilleOreTile", {
                Legendary: fI
              }),
              onSelect: () => {
                LI.select(AI)
              },
              children: [(0, dI.jsx)(Ce, {
                line: II,
                level: eI.level
              }), (0, dI.jsx)(ee, {
                amount: aI,
                inTile: !0
              })]
            }, XI)
          }))
        }), (0, dI.jsx)(me, {
          view: eI,
          controller: LI
        })]
      })
    }
    const se = {
      kind: "greet"
    };

    function We(II) {
      return II.every((II => {
        let [, , LI, eI] = II;
        return eI >= LI
      }))
    }

    function Fe(II) {
      let [LI, eI, AI, XI, aI, KI] = II;
      return {
        slot: LI,
        nameKey: eI,
        needs: AI,
        exp: XI,
        gold: aI,
        accepted: KI,
        ready: We(AI)
      }
    }

    function le(II, LI) {
      let [, , eI, AI] = II;
      return LI ? eI : eI - AI
    }

    function ne(II, LI) {
      let [eI, AI] = II;
      return eI === LI.item && null !== AI === LI.golden
    }

    function De(II, LI) {
      return (LI.golden ? II.goldenLines : II.sellLines).find((II => ne(II, LI)))
    }

    function Oe(II, LI) {
      return "sell" === LI.action ? Ze(function(II, LI, eI) {
        const AI = II => {
          if (null !== LI && !ne(II, LI)) return II;
          const [AI, XI, aI, KI, SI] = II;
          return [AI, XI, aI - le(II, eI), eI ? 0 : KI, SI]
        };
        return {
          ...II,
          sellLines: II.sellLines.map(AI),
          goldenLines: Me(II.goldenLines.map(AI))
        }
      }(II, LI.kind, LI.all)) : "accept" === LI.action ? function(II, LI) {
        var eI;
        const {
          needs: AI
        } = II.orders[LI], XI = II => {
          const [LI, eI, XI, aI, KI] = II, SI = Ne(AI, II);
          return SI ? [LI, eI, XI, Math.min(XI, aI + SI[2]), KI] : II
        };
        return {
          ...II,
          tracked: null !== (eI = II.tracked) && void 0 !== eI ? eI : LI,
          orders: II.orders.map((II => II.slot === LI ? {
            ...II,
            accepted: !0
          } : II)),
          sellLines: II.sellLines.map(XI),
          goldenLines: II.goldenLines.map(XI)
        }
      }(II, LI.slot) : "track" === LI.action ? {
        ...II,
        tracked: LI.slot
      } : Ze(function(II, LI) {
        const {
          needs: eI
        } = II.orders[LI], AI = II => {
          const [LI, AI, XI, aI, KI] = II, SI = Ne(eI, II);
          return SI ? [LI, AI, XI - SI[2], aI - SI[2], KI] : II
        };
        return {
          ...II,
          sellLines: II.sellLines.map(AI),
          goldenLines: Me(II.goldenLines.map(AI)),
          delivering: [...II.delivering, LI]
        }
      }(II, LI.slot))
    }

    function Me(II) {
      return II.filter((II => {
        let [, , LI] = II;
        return LI > 0
      }))
    }

    function Ne(II, LI) {
      let [eI, AI] = LI;
      return II.find((II => {
        let [LI, XI] = II;
        return LI === eI && XI === AI
      }))
    }

    function Ze(II) {
      const LI = (LI, eI) => {
          const AI = (null === eI ? II.sellLines : II.goldenLines).find((II => {
            let [eI] = II;
            return eI === LI
          }));
          return AI ? AI[2] : 0
        },
        eI = II.orders.map((eI => {
          if (II.delivering.includes(eI.slot)) return eI;
          const AI = eI.needs.map((II => {
            let [eI, AI, XI] = II;
            return [eI, AI, XI, LI(eI, AI)]
          }));
          return {
            ...eI,
            needs: AI,
            ready: We(AI)
          }
        }));
      return {
        ...II,
        orders: eI
      }
    }

    function je(II) {
      let [, , , LI, eI] = II;
      return [...LI, ...eI].reduce(((II, LI) => {
        let [, , eI] = LI;
        return II + eI
      }), 0)
    }
    const Qe = "greenvilleFarmBoardView",
      ie = "greenvilleFarmTrackerView",
      Ve = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: se
      };
    class Ee extends BL {
      constructor(II, LI, eI, AI) {
        super(Ve, II, eI), this.publishTracker = LI, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = se, this.selectTab = II => {
          this.tab = II, this.set(this.getBoardView())
        }, this.selectOrder = II => {
          this.selectedOrder = II, this.set(this.getBoardView())
        }, this.selectProduce = II => {
          this.selectedProduce = II, this.set(this.getBoardView())
        }, this.accept = II => {
          this.getView().orders[II].accepted || this.queue({
            action: "accept",
            slot: II
          })
        }, this.track = II => {
          const LI = this.getView();
          LI.tracked !== II && LI.orders[II].accepted && this.queue({
            action: "track",
            slot: II
          })
        }, this.deliver = II => {
          const LI = this.getView(),
            eI = LI.orders[II];
          eI.accepted && eI.ready && !LI.delivering.includes(II) && this.queue({
            action: "deliver",
            slot: II
          })
        }, this.sell = (II, LI) => {
          this.queueSale({
            item: II,
            golden: LI
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new cL(((II, LI) => {
          AI(function(II, LI) {
            return "sell" !== II.action ? {
              farmAction: II.action,
              farmSlot: II.slot,
              greenvilleFarmRequestId: LI
            } : II.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: LI
            } : null === II.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: LI
            } : {
              farmAction: II.kind.golden ? "sellGolden" : "sell",
              farmSellItem: II.kind.item,
              greenvilleFarmRequestId: LI
            }
          }(II, LI))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Ry(II) {
        if ("open" === II[0]) {
          const eI = II[7],
            AI = null === eI ? null : this.commands.takeAnswer(eI),
            XI = !this.getView().open;
          if (null !== eI && XI) return;
          const aI = this.board;
          if (this.board = II, XI) this.onReopened();
          else if (null !== AI) {
            var LI;
            this.line = null !== (LI = function(II, LI, eI) {
              const AI = eI[6] - LI[6];
              if (AI <= 0) return null;
              if ("deliver" === II.action) return {
                kind: "delivered",
                nameKey: LI[1][II.slot][1],
                gold: AI
              };
              const XI = je(LI) - je(eI);
              return "sell" === II.action && XI > 0 ? {
                kind: "sold",
                count: XI,
                gold: AI
              } : null
            }(AI, aI, II)) && void 0 !== LI ? LI : this.line
          }
          this.show(this.settleView())
        } else "close" === II[0] ? this.close() : (this.tracker = null === II[1] ? null : Fe(II[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = se;
        const II = this.toView(this.board).orders.find((II => II.accepted && II.ready));
        II && (this.tab = "orders", this.selectedOrder = II.slot)
      }
      queueSale(II, LI) {
        const {
          sellLines: eI,
          goldenLines: AI
        } = this.getView();
        [...eI, ...AI].some((eI => le(eI, LI) > 0 && (null === II || ne(eI, II)))) && this.queue({
          action: "sell",
          kind: II,
          all: LI
        })
      }
      toView(II) {
        let [, LI, eI, AI, XI, aI] = II;
        return {
          open: !0,
          orders: LI.map(Fe),
          tracked: eI,
          sellLines: AI,
          goldenLines: XI,
          level: aI,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let II = this.toView(this.board);
        for (const LI of this.commands.getPending()) II = Oe(II, LI);
        return {
          ...II,
          selectedProduce: this.pickProduce(II)
        }
      }
      settleView() {
        const II = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = II.selectedProduce), II
      }
      pickProduce(II) {
        var LI, eI;
        const AI = this.selectedProduce;
        if (AI && De(II, AI)) return AI;
        if (AI) return {
          item: AI.item,
          golden: !1
        };
        const [XI, aI] = null !== (LI = null !== (eI = II.goldenLines[0]) && void 0 !== eI ? eI : II.sellLines.find((II => {
          let [, , LI] = II;
          return LI > 0
        }))) && void 0 !== LI ? LI : II.sellLines[0];
        return {
          item: XI,
          golden: null !== aI
        }
      }
      queue(II) {
        this.commands.push(II), this.set(this.getBoardView())
      }
    }
    var xe = eI(1871);

    function Ye() {
      const II = (0, XI.useRef)(null);
      return (0, xe.e)(II), (0, dI.jsx)("span", {
        ref: II,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function re(II) {
      let {
        item: LI,
        golden: eI
      } = II;
      return (0, dI.jsx)("span", {
        className: vI()("GreenvilleFarmProduce", {
          Golden: eI
        }),
        children: (0, dI.jsx)(FL, {
          item: LI
        })
      })
    }

    function Re(II) {
      let {
        item: LI,
        goldenNameKey: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return null !== eI ? (0, dI.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: AI(eI)
      }) : (0, dI.jsx)(WL, {
        item: LI
      })
    }
    const qe = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function te(II, LI) {
      return II.accepted ? II.ready ? "Ready" : LI ? "Tracking" : "Accepted" : "New"
    }

    function ge(II) {
      return II.needs.some((II => {
        let [, LI] = II;
        return null !== LI
      }))
    }

    function Pe(II) {
      let {
        order: LI
      } = II;
      const [eI, AI] = LI.needs[0];
      return (0, dI.jsx)(re, {
        item: eI,
        golden: null !== AI
      })
    }

    function be(II) {
      let {
        state: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return (0, dI.jsx)("span", {
        className: vI()("GreenvilleBoardBadge GreenvilleFarmState", LI),
        children: eI(qe[LI])
      })
    }

    function ke(II) {
      let {
        needs: LI
      } = II;
      return (0, dI.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: LI.map((II => {
          let [LI, eI, AI, XI] = II;
          const aI = XI >= AI;
          return (0, dI.jsxs)("span", {
            className: vI()("GreenvilleFarmNeed", {
              Met: aI,
              Golden: null !== eI
            }),
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, dI.jsx)(re, {
                item: LI,
                golden: null !== eI
              })
            }), (0, dI.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, dI.jsx)(Re, {
                item: LI,
                goldenNameKey: eI
              })
            }), (0, dI.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [aI && "\u2713 ", Math.min(XI, AI), "/", AI]
            })]
          }, `${LI}|${eI}`)
        }))
      })
    }

    function oe(II) {
      let {
        order: LI,
        inTile: eI = !1
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, dI.jsx)(ee, {
          amount: LI.gold,
          inTile: eI
        }), (0, dI.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: AI("greenvilleGame:boardExpGain", {
            exp: LI.exp
          })
        })]
      })
    }

    function IA(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), XI = LI.orders[LI.selectedOrder], {
        slot: aI,
        nameKey: KI,
        needs: SI,
        accepted: fI,
        ready: GI
      } = XI, uI = aI === LI.tracked, yI = ae(aI, fI, eI.accept), TI = SI.reduce(((II, LI) => {
        let [, , eI, AI] = LI;
        return II + Math.max(0, eI - AI)
      }), 0);
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(Pe, {
          order: XI
        }),
        name: AI(KI),
        badges: (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)(be, {
            state: te(XI, uI)
          }), ge(XI) && (0, dI.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: AI("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, dI.jsx)(ke, {
          needs: SI
        }), (0, dI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:farmBoardReward")
            }), (0, dI.jsx)("dd", {
              children: (0, dI.jsx)(oe, {
                order: XI
              })
            })]
          })
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!fI && (0, dI.jsx)(CL.f, {
            onClick: yI,
            children: AI("greenvilleGame:farmOrderAccept")
          }), fI && uI && (0, dI.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, dI.jsx)(dL.d, {
              name: "crosshairs"
            }), AI("greenvilleGame:farmOrderTracking")]
          }), fI && !uI && (0, dI.jsx)(CL.W, {
            onClick: () => {
              eI.track(aI)
            },
            children: AI("greenvilleGame:farmOrderTrack")
          }), fI && (0, dI.jsx)(CL.k, {
            disabled: !GI,
            loading: LI.delivering.includes(aI),
            onClick: () => {
              eI.deliver(aI)
            },
            children: AI("greenvilleGame:farmOrderDeliver")
          }), fI && !GI && (0, dI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AI("greenvilleGame:farmBoardMissing", {
              count: TI
            })
          })]
        })]
      })
    }

    function LA(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(DL, {
          roomy: !0,
          children: LI.orders.map((II => (0, dI.jsxs)(OL, {
            icon: (0, dI.jsx)(Pe, {
              order: II
            }),
            name: AI(II.nameKey),
            selected: II.slot === LI.selectedOrder,
            className: vI()("GreenvilleFarmBasket", {
              WantsGolden: ge(II)
            }),
            onSelect: () => {
              eI.selectOrder(II.slot)
            },
            children: [(0, dI.jsx)(be, {
              state: te(II, II.slot === LI.tracked)
            }), (0, dI.jsx)(ke, {
              needs: II.needs
            }), (0, dI.jsx)(oe, {
              order: II,
              inTile: !0
            })]
          }, II.slot)))
        }), (0, dI.jsx)(IA, {
          view: LI,
          controller: eI
        })]
      })
    }

    function eA(II) {
      let {
        line: LI,
        selected: eI,
        onSelect: AI
      } = II;
      const [XI, aI, KI, , SI] = LI, fI = null !== aI;
      return (0, dI.jsxs)(OL, {
        icon: (0, dI.jsx)(re, {
          item: XI,
          golden: fI
        }),
        name: (0, dI.jsx)(Re, {
          item: XI,
          goldenNameKey: aI
        }),
        selected: eI,
        className: vI()("GreenvilleFarmCrate", {
          Golden: fI,
          Empty: 0 === KI
        }),
        onSelect: AI,
        children: [fI && (0, dI.jsx)(Ye, {}), KI > 0 && (0, dI.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", KI]
        }), (0, dI.jsx)(ee, {
          amount: SI,
          inTile: !0
        })]
      })
    }

    function AA(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), XI = [...LI.sellLines, ...LI.goldenLines], aI = XI.some((II => le(II, !1) > 0)), KI = XI.some((II => le(II, !0) > 0));
      return (0, dI.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, dI.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: AI("greenvilleGame:farmBoardPrices")
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, dI.jsx)(CL.f, {
            disabled: !aI,
            onClick: eI.sellSpare,
            children: AI("greenvilleGame:farmStallSellSurplus")
          }), (0, dI.jsx)(CL.N, {
            disabled: !KI,
            onClick: eI.sellAll,
            children: AI("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function XA(II) {
      let {
        line: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), [XI, aI, KI, SI, fI] = LI, GI = null !== aI, uI = le(LI, !1);
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(re, {
          item: XI,
          golden: GI
        }),
        name: (0, dI.jsx)(Re, {
          item: XI,
          goldenNameKey: aI
        }),
        badges: GI && (0, dI.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: AI("greenvilleGame:farmBoardGolden")
        }),
        children: [GI && (0, dI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: AI("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, dI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:boardYouHave")
            }), (0, dI.jsx)("dd", {
              children: KI
            })]
          }), SI > 0 && (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:farmBoardKept")
            }), (0, dI.jsx)("dd", {
              children: SI
            })]
          }), (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:farmBoardSpare")
            }), (0, dI.jsx)("dd", {
              children: uI
            })]
          }), (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: AI("greenvilleGame:farmBoardPriceEach")
            }), (0, dI.jsx)("dd", {
              children: (0, dI.jsx)(ee, {
                amount: fI
              })
            })]
          })]
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [uI > 0 && (0, dI.jsx)(CL.k, {
            onClick: () => {
              eI.sell(XI, GI)
            },
            children: AI("greenvilleGame:farmBoardSell", {
              count: uI
            })
          }), 0 === KI && (0, dI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AI("greenvilleGame:farmStallNothing")
          }), KI > 0 && 0 === uI && (0, dI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AI("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function aA(II) {
      let {
        view: LI,
        produce: eI,
        controller: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), aI = II => {
        const [LI, XI] = II;
        return (0, dI.jsx)(eA, {
          line: II,
          selected: ne(II, eI),
          onSelect: () => {
            AI.selectProduce({
              item: LI,
              golden: null !== XI
            })
          }
        }, `${LI}|${null!==XI}`)
      };
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsxs)(DL, {
          children: [(0, dI.jsx)(AA, {
            view: LI,
            controller: AI
          }), LI.goldenLines.length > 0 && (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: XI("greenvilleGame:farmBoardGoldenCrops")
            }), LI.goldenLines.map(aI), (0, dI.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), LI.sellLines.map(aI)]
        }), (0, dI.jsx)(XA, {
          line: De(LI, eI),
          controller: AI
        })]
      })
    }

    function KA(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, hI.m)(Qe, LI.getView()),
        {
          t: AI
        } = (0, OI.C)(),
        XI = function(II) {
          const {
            t: LI
          } = (0, OI.C)();
          return "delivered" === II.kind ? LI("greenvilleGame:tillieDelivered", {
            order: LI(II.nameKey),
            gold: II.gold
          }) : "sold" === II.kind ? LI("greenvilleGame:tillieSold", {
            count: II.count,
            gold: II.gold
          }) : LI("greenvilleGame:tillieGreet")
        }(eI.line),
        aI = eI.selectedProduce;
      if (null === aI) return null;
      const KI = function(II) {
        return II.orders.filter((II => II.accepted && II.ready)).length
      }(eI);
      return (0, dI.jsxs)(lL, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, dI.jsx)(Xe, {
          children: (0, dI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: AI("greenvilleGame:farmBoardLevel", {
              level: eI.level
            })
          })
        }),
        tabs: (0, dI.jsx)(nL, {
          tabs: [{
            id: "orders",
            label: AI("greenvilleGame:farmBoardOrdersTab"),
            badge: KI > 0 && (0, dI.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: AI("greenvilleGame:farmBoardReadyCount", {
                count: KI
              })
            })
          }, {
            id: "stall",
            label: AI("greenvilleGame:farmBoardStallTab")
          }],
          selected: eI.tab,
          onSelect: LI.selectTab
        }),
        status: {
          speaker: AI("greenvilleGame:farmTillieName"),
          line: XI
        },
        children: ["orders" === eI.tab && (0, dI.jsx)(LA, {
          view: eI,
          controller: LI
        }), "stall" === eI.tab && (0, dI.jsx)(aA, {
          view: eI,
          produce: aI,
          controller: LI
        })]
      })
    }
    var SA = eI(65558);

    function fA(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(ie, null);
      const {
        t: eI
      } = (0, OI.C)(), AI = LI.getTracker();
      return null === AI ? null : (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, dI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eI(AI.nameKey)
        }), (0, dI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: AI.needs.map((II => {
            let [LI, AI, XI, aI] = II;
            return (0, dI.jsxs)("li", {
              className: vI()("GreenvilleTrackerRow", {
                Done: aI >= XI,
                Golden: null !== AI
              }),
              children: [(0, dI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, dI.jsx)(JI.b, {
                  itemName: LI,
                  amount: 0
                })
              }), (0, dI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === AI ? (0, SA.h)(eI, LI) : eI(AI)
              }), (0, dI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(aI, XI), "/", XI]
              })]
            }, `${LI}|${AI}`)
          }))
        }), AI.ready && (0, dI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eI("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const GA = "greenvillePlaceView",
      uA = "greenvilleMoodView";
    class yA {
      constructor(II, LI) {
        this.publishPlace = II, this.publishMood = LI, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Ry(II) {
        const LI = performance.now();
        switch (II[0]) {
          case "hudMood": {
            const [, eI, AI, XI, aI, KI, SI] = II;
            return this.mood = {
              energy: eI,
              earningsPercent: AI,
              breakEvenEnergy: XI,
              restedEndsAt: aI > 0 ? LI + aI : 0,
              adBoosted: KI,
              luckPercent: SI
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [LI, eI, AI] = II;
            this.place = {
              kind: LI,
              place: eI,
              levels: AI
            };
            break
          }
          case "hudJob": {
            const [LI, eI, AI, XI, aI, KI, SI, fI, GI] = II;
            this.place = {
              kind: LI,
              place: eI,
              job: AI,
              level: XI,
              expInto: aI,
              expNeeded: KI,
              status: null === SI ? null : TA(SI),
              next: null === fI ? null : {
                item: fI[0],
                nameKey: fI[1],
                level: fI[2]
              },
              stats: GI.map((II => {
                let [LI, eI, AI, XI] = II;
                return {
                  stat: LI,
                  value: eI,
                  max: AI,
                  boosted: XI
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [eI, AI, XI, aI, KI, SI, fI, GI, uI] = II;
            this.place = {
              kind: eI,
              houseName: AI,
              ownerName: XI,
              isOwner: aI,
              visitorsAllowed: KI,
              pvp: SI,
              parkour: fI,
              runStartedAt: GI < 0 ? null : this.getRunStart(LI - GI),
              bestTimes: uI.map((II => {
                let [LI, eI] = II;
                return {
                  playerName: LI,
                  seconds: eI
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [LI, eI, AI] = II;
            this.place = {
              kind: LI,
              eliminations: eI,
              wins: AI
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(II) {
        var LI;
        const eI = "hudHome" === (null === (LI = this.place) || void 0 === LI ? void 0 : LI.kind) ? this.place.runStartedAt : null;
        return null !== eI && Math.abs(eI - II) < 500 ? eI : II
      }
    }

    function TA(II) {
      switch (II[0]) {
        case "hudTier":
          return {
            kind: II[0], tierKey: II[1], locked: II[2]
          };
        case "hudBay":
          return {
            kind: II[0], materialKey: II[1], objectKey: II[2], percent: II[3]
          };
        case "hudBayEmpty":
          return {
            kind: II[0]
          };
        case "hudFarmTier":
          return {
            kind: II[0], goldenPercent: II[1]
          }
      }
    }
    var HA = eI(6254),
      vA = eI(1360),
      cA = eI(1114),
      JA = eI(6488),
      BA = eI(1509),
      hA = eI(896);
    const pA = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"i":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      zA = hA.i.jy,
      dA = 1e3 * zA,
      CA = zA,
      wA = CA + 2 * zA,
      mA = 4 * wA + CA;

    function UA(II, LI, eI) {
      return LI >= II.x0 && LI <= II.x1 && eI >= II.z0 && eI <= II.z1
    }
    const sA = pA.i,
      WA = Object.fromEntries(Object.entries(pA.e).map((II => {
        let [LI, {
          name: eI
        }] = II;
        return [LI, eI]
      })));

    function FA(II, LI) {
      return [dA + CA + II * wA, dA + CA + LI * wA]
    }

    function lA() {
      const II = [];
      sA.forEach(((LI, eI) => {
        LI.forEach(((LI, AI) => {
          if ("residential" !== LI.kind) return;
          const [XI, aI] = FA(AI, eI);
          for (const [eI, KI, SI] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) II.push({
            chunk: [XI / zA + eI, 0, aI / zA + KI],
            facing: SI,
            neighbourhood: LI.name
          })
        }))
      }));
      const LI = dA + mA / 2,
        eI = II => {
          let {
            chunk: eI
          } = II;
          return Math.hypot(eI[0] * zA + zA / 2 - LI, eI[2] * zA + zA / 2 - LI)
        };
      return II.sort(((II, LI) => eI(II) - eI(LI)))
    }
    const nA = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      DA = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function OA(II, LI) {
      switch (LI) {
        case "quarry":
          return WA.quarry;
        case "demolitionYard":
          return WA.industry;
        case "marketStreet":
          return WA.market;
        case "farm":
          return WA.farm;
        case "lumberMill":
          return WA.lumberMill;
        case "supermarket":
          return II("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return II(`greenvilleGame:${LI}`)
      }
    }

    function MA(II) {
      let {
        controller: LI,
        children: eI
      } = II;
      (0, hI.m)(GA, null);
      const [AI, aI] = (0, XI.useState)(null), [KI, SI] = (0, XI.useState)(null);
      (0, HA.k)(KI, ".RightElements"),
      function(II) {
        const LI = (0, JA.e)(cI.r),
          eI = (0, cA.m)(vA.q);
        (0, XI.useLayoutEffect)((() => {
          if (!II || null === LI || !eI) return;
          const AI = new ResizeObserver((() => {
            II.style.setProperty("--greenville-top-bar-below", `${Math.ceil(LI-II.getBoundingClientRect().top)}px`)
          }));
          return AI.observe(II, {
            box: "border-box"
          }), () => {
            AI.disconnect(), II.style.removeProperty("--greenville-top-bar-below")
          }
        }), [II, LI, eI])
      }(AI);
      const fI = LI.getPlace(),
        GI = "hudTown" === (null === fI || void 0 === fI ? void 0 : fI.kind) ? fI : null;
      return (0, dI.jsx)(cI.h, {
        placement: "topRight",
        children: (0, dI.jsx)("div", {
          ref: aI,
          className: "GreenvilleHudColumn",
          children: (0, dI.jsxs)("div", {
            ref: SI,
            className: "GreenvilleHudColumnStack",
            children: [eI, GI && (0, dI.jsx)(ZA, {
              levels: GI.levels
            }), "hudJob" === (null === fI || void 0 === fI ? void 0 : fI.kind) && (0, dI.jsx)(jA, {
              job: fI
            }), "hudHome" === (null === fI || void 0 === fI ? void 0 : fI.kind) && fI.bestTimes.length > 0 && (0, dI.jsx)(QA, {
              home: fI
            }), "hudSpleef" === (null === fI || void 0 === fI ? void 0 : fI.kind) && (0, dI.jsx)(eL.b, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, dI.jsx)(NA, {
                rows: [
                  ["greenvilleGame:spleefEliminations", fI.eliminations],
                  ["greenvilleGame:spleefWins", fI.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function NA(II) {
      let {
        rows: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return (0, dI.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: LI.map((II => {
          let [LI, AI] = II;
          return (0, dI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eI(LI)
            }), (0, dI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, IL.i)(AI)
            })]
          }, LI)
        }))
      })
    }

    function ZA(II) {
      let {
        levels: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, dI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eI("greenvilleGame:jobs")
        }), (0, dI.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: AI.map(((II, AI) => {
            const XI = LI[AI],
              aI = eI(`greenvilleGame:${II}`);
            return (0, dI.jsxs)("li", {
              className: vI()("GreenvilleJobsStripJob", {
                Max: XI >= 50
              }),
              "aria-label": eI("greenvilleGame:jobLevel", {
                job: aI,
                level: XI
              }),
              children: [(0, dI.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, dI.jsx)(JI.b, {
                  itemName: nA[II],
                  amount: 0
                })
              }), (0, dI.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: aI
              }), (0, dI.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: eI("greenvilleGame:levelShort", {
                  level: XI
                })
              })]
            }, II)
          }))
        })]
      })
    }

    function jA(II) {
      let {
        job: {
          stats: LI,
          next: eI
        }
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)(dI.Fragment, {
        children: [LI.length > 0 && (0, dI.jsx)(eL.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, dI.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: LI.map((II => {
              let {
                stat: LI,
                value: eI,
                max: XI,
                boosted: aI
              } = II;
              return (0, dI.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, dI.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: AI(DA[LI])
                }), (0, dI.jsxs)("span", {
                  className: vI()("GreenvilleTrackerValue", {
                    Boosted: aI
                  }),
                  children: [(0, IL.i)(eI), null !== XI && `/${(0,IL.i)(XI)}`]
                })]
              }, LI)
            }))
          })
        }), null !== eI && (0, dI.jsxs)(eL.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: AI("greenvilleGame:nextUnlock")
          }), (0, dI.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, dI.jsx)(JI.b, {
                itemName: eI.item,
                amount: 0
              })
            }), (0, dI.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, dI.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: AI(eI.nameKey)
              }), (0, dI.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: AI("greenvilleGame:unlockAtLevel", {
                  level: eI.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function QA(II) {
      let {
        home: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, OI.C)(), XI = (0, Le.m)("hiddenPlayerNames");
      return (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, dI.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, dI.jsx)(dL.d, {
            name: "trophy"
          }), eI("greenvilleGame:parkourBestTimes")]
        }), (0, dI.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: LI.bestTimes.slice(0, 3).map(((II, LI) => {
            let {
              playerName: aI,
              seconds: KI
            } = II;
            return (0, dI.jsxs)("li", {
              className: vI()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === LI
              }),
              children: [(0, dI.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: LI + 1
              }), (0, dI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, BA.e)(aI, XI)
              }), (0, dI.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: eI("greenvilleGame:parkourTime", {
                  seconds: KI.toLocaleString(AI.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${LI}|${aI}`)
          }))
        })]
      })
    }
    const iA = "greenvilleLevelUpsView";
    class VA {
      constructor(II) {
        this.publishReveals = II, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = II => {
          var LI, eI;
          this.dispose(), this.heldAfterToken = null !== (LI = null === (eI = this.reveals[0]) || void 0 === eI ? void 0 : eI.token) && void 0 !== LI ? LI : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), II)
        }, this.celebrate = (II, LI) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: II,
            gold: LI,
            token: ++this.token
          }])
        }, this.revealed = II => {
          this.setReveals(this.reveals.filter((LI => LI.token !== II)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((II => II.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Ry(II) {
        const [LI, eI, AI] = II;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: LI,
          level: eI,
          unlocks: AI.map((II => {
            let [LI, eI, AI] = II;
            return {
              item: LI,
              nameKey: eI,
              level: AI
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(II) {
        this.reveals = II, this.publishReveals(this.getReveals())
      }
    }
    const EA = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      xA = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      YA = Array.from({
        length: 16
      }, ((II, LI) => ({
        "--angle": 360 * LI / 16 + LI % 3 * 7 + "deg",
        "--distance": 5 + LI % 4 * 1.2 + "rem",
        "--delay": LI % 5 * 30 + "ms"
      })));

    function rA(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(iA, null);
      const eI = LI.getReveals();
      return 0 === eI.length ? null : (0, lI.createPortal)((0, dI.jsx)(RA, {
        reveal: eI[0],
        onDone: LI.revealed
      }, eI[0].token), document.body)
    }

    function RA(II) {
      let {
        reveal: LI,
        onDone: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), aI = (0, XI.useRef)(null), KI = "levelUp" === LI.kind ? LI.unlocks : [], SI = 0 === KI.length ? 2600 : 4200;
      return (0, XI.useLayoutEffect)((() => {
        const II = document.querySelector(".GreenvilleTopBar");
        II && aI.current.style.setProperty("--top-bar-bottom", `${II.getBoundingClientRect().bottom}px`)
      }), []), (0, XI.useEffect)((() => {
        const II = aI.current.animate(EA, {
          duration: SI,
          fill: "both"
        });
        return II.onfinish = () => {
          eI(LI.token)
        }, () => {
          II.onfinish = null, II.cancel()
        }
      }), [LI, SI, eI]), (0, dI.jsxs)("div", {
        ref: aI,
        className: vI()("GreenvilleLevelUpReveal", {
          Plain: 0 === KI.length
        }),
        style: {
          "--reveal-ms": `${SI}ms`,
          "--unlock-count": KI.length
        },
        role: "status",
        children: [KI.length > 0 && (0, dI.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, dI.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, dI.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, dI.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, dI.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: YA.map(((II, LI) => (0, dI.jsx)("span", {
                style: II
              }, LI)))
            }), (0, dI.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: KI.map((II => (0, dI.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, dI.jsx)(JI.b, {
                  itemName: II.item,
                  amount: 0
                })
              }, `${II.level}|${II.nameKey}`)))
            })]
          })
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === LI.kind && (0, dI.jsx)(qA, {
            levelUp: LI
          }), "celebration" === LI.kind && (0, dI.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: AI(xA[LI.celebration], {
              gold: (0, IL.i)(LI.gold)
            })
          })]
        })]
      })
    }

    function qA(II) {
      let {
        levelUp: {
          job: LI,
          level: eI,
          unlocks: AI
        }
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), aI = XI(`greenvilleGame:${LI}`);
      return (0, dI.jsxs)(dI.Fragment, {
        children: [AI.length > 0 && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: XI("greenvilleGame:levelUpUnlockHeading", {
              job: aI,
              level: 1 === AI.length ? AI[0].level : eI
            })
          }), (0, dI.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: AI.map((II => (0, dI.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: XI(II.nameKey)
            }, `${II.level}|${II.nameKey}`)))
          })]
        }), 0 === AI.length && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: XI("greenvilleGame:levelUpHeading")
          }), (0, dI.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: XI("greenvilleGame:jobLevel", {
              job: aI,
              level: eI
            })
          })]
        })]
      })
    }
    const tA = "greenvilleMarketView";

    function gA(II) {
      return II.map((II => {
        let [LI, eI, AI, XI, aI, KI] = II;
        return {
          key: `${LI}|${eI}|${AI}|${XI}|${aI}`,
          icon: LI,
          target: [eI, AI, XI],
          item: aI,
          label: KI
        }
      }))
    }

    function PA(II, LI) {
      return LI > 0 ? II + LI : 0
    }
    class bA {
      constructor(II) {
        this.zy = II, this.view = null
      }
      getView() {
        return this.view
      }
      Ry(II) {
        const LI = performance.now();
        switch (II[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [eI, AI, XI, aI, KI, SI] = II;
            this.view = {
              job: {
                kind: eI,
                goods: AI,
                shelves: aI,
                speedyEndsAt: PA(LI, KI),
                onTimeEndsAt: PA(LI, SI)
              },
              waypoints: gA(XI)
            };
            break
          }
          case "marketStock": {
            const [eI, AI, XI, aI, KI] = II;
            this.view = {
              job: {
                kind: eI,
                goods: AI,
                shelves: [],
                speedyEndsAt: PA(LI, aI),
                onTimeEndsAt: PA(LI, KI)
              },
              waypoints: gA(XI)
            };
            break
          }
          case "marketDeliver": {
            const [eI, AI, XI, aI, KI, SI] = II;
            this.view = {
              job: {
                kind: eI,
                parcelsLeft: AI,
                delivered: XI,
                gold: aI,
                endsAt: LI + SI
              },
              waypoints: gA(KI)
            };
            break
          }
        }
        this.zy(this.view)
      }
    }
    var kA = eI(42394);
    const oA = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function IX(II) {
      var LI;
      let {
        controller: eI
      } = II;
      (0, hI.m)(tA, null);
      const AI = null === (LI = eI.getView()) || void 0 === LI ? void 0 : LI.job;
      return "marketDeliver" !== (null === AI || void 0 === AI ? void 0 : AI.kind) ? null : (0, dI.jsx)(cI.h, {
        placement: "topCentre",
        children: (0, dI.jsx)(LX, {
          endsAt: AI.endsAt,
          delivered: AI.delivered
        })
      })
    }

    function LX(II) {
      let {
        endsAt: LI,
        delivered: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), aI = (0, kA.i)(LI), KI = (0, XI.useRef)(null), SI = (0, XI.useRef)(null), fI = (0, XI.useRef)({
        endsAt: LI,
        delivered: eI
      }), [GI, yI] = (0, XI.useState)(null);
      return (0, XI.useLayoutEffect)((() => {
        const II = eI > fI.current.delivered ? Math.round((LI - fI.current.endsAt) / 1e3) : 0;
        var AI;
        (fI.current = {
          endsAt: LI,
          delivered: eI
        }, II <= 0) || (yI((LI => {
          var eI;
          return {
            seconds: II,
            token: (null !== (eI = null === LI || void 0 === LI ? void 0 : LI.token) && void 0 !== eI ? eI : 0) + 1
          }
        })), (0, uI.e)() || (null === (AI = SI.current) || void 0 === AI || AI.cancel(), SI.current = KI.current.animate(oA, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [LI, eI]), (0, XI.useEffect)((() => () => {
        var II;
        null === (II = SI.current) || void 0 === II || II.cancel()
      }), []), (0, dI.jsxs)("div", {
        className: vI()("GreenvilleMarketCountdown Market", {
          Urgent: aI < 10
        }),
        role: "timer",
        children: [(0, dI.jsx)("div", {
          ref: KI,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, kA.c)(aI)
        }), null !== GI && (0, dI.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            yI(null)
          },
          children: AI("greenvilleGame:marketCountdownAdded", {
            seconds: GI.seconds
          })
        }, GI.token)]
      })
    }

    function eX(II) {
      var LI;
      let {
        controller: eI
      } = II;
      (0, hI.m)(tA, null);
      const AI = null === (LI = eI.getView()) || void 0 === LI ? void 0 : LI.job;
      return AI ? (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === AI.kind && (0, dI.jsx)(aX, {
          shift: AI
        }), "marketDeliver" !== AI.kind && (0, dI.jsx)(AX, {
          task: AI
        })]
      }) : null
    }

    function AX(II) {
      let {
        task: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)(), AI = "marketPick" === LI.kind && LI.goods.every((II => {
        let [, LI] = II;
        return 0 === LI
      }));
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eI("marketPick" === LI.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, dI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: LI.goods.map((II => {
            let [LI, AI, XI] = II;
            return (0, dI.jsxs)("li", {
              className: vI()("GreenvilleTrackerRow", {
                Done: 0 === AI
              }),
              children: [(0, dI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, dI.jsx)(JI.b, {
                  itemName: LI,
                  amount: 0
                })
              }), (0, dI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, SA.h)(eI, LI)
              }), (0, dI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [XI - AI, "/", XI]
              })]
            }, LI)
          }))
        }), AI && (0, dI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eI("greenvilleGame:marketPanelReturn")
        }), (0, dI.jsx)(XX, {
          speedyEndsAt: LI.speedyEndsAt,
          onTimeEndsAt: LI.onTimeEndsAt
        })]
      })
    }

    function XX(II) {
      let {
        speedyEndsAt: LI,
        onTimeEndsAt: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), XI = (0, kA.i)(LI), aI = (0, kA.i)(eI);
      return XI > 0 ? (0, dI.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: AI("greenvilleGame:marketPanelSpeedy", {
          seconds: XI
        })
      }) : aI > 0 ? (0, dI.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: AI("greenvilleGame:marketPanelOnTime", {
          seconds: aI
        })
      }) : null
    }

    function aX(II) {
      let {
        shift: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eI("greenvilleGame:marketPanelDeliveries")
        }), (0, dI.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, dI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eI("greenvilleGame:marketPanelParcels")
            }), (0, dI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: LI.parcelsLeft
            })]
          }), (0, dI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eI("greenvilleGame:marketPanelDelivered")
            }), (0, dI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: LI.delivered
            })]
          }), (0, dI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eI("greenvilleGame:marketPanelEarned")
            }), (0, dI.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, dI.jsx)(JI.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, dI.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, IL.i)(LI.gold)
            })]
          })]
        }), 0 === LI.parcelsLeft && (0, dI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eI("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var KX = eI(65373);
    const SX = [1, .8, .2],
      fX = .02,
      GX = [];
    class uX {
      constructor(II, LI) {
        this.api = II, this.market = LI, this.shelves = GX, this.goods = new Map
      }
      frame() {
        var II;
        const LI = null === (II = this.market.getView()) || void 0 === II ? void 0 : II.job,
          eI = "marketPick" === (null === LI || void 0 === LI ? void 0 : LI.kind) ? LI.shelves : GX;
        if (eI !== this.shelves) {
          this.shelves = eI;
          for (const [II, LI] of this.goods) {
            eI.some((LI => {
              let [eI] = LI;
              return eI === II
            })) || (this.disposeMeshes(LI), this.goods.delete(II))
          }
          for (const [II, LI] of eI) this.goods.has(II) || this.goods.set(II, [this.buildMesh(LI, !1), this.buildMesh(LI, !0)])
        }
      }
      dispose() {
        for (const II of this.goods.values()) this.disposeMeshes(II);
        this.goods.clear(), this.shelves = GX
      }
      buildMesh(II, LI) {
        const eI = [II[0], II[1], II[2]],
          AI = [],
          XI = [];
        for (let aI = 0; aI < II.length; aI += 6) {
          const KI = [II[aI] - eI[0] - fX, II[aI + 1] - eI[1] - fX, II[aI + 2] - eI[2] - fX],
            SI = [II[aI + 3] - eI[0] + fX, II[aI + 4] - eI[1] + fX, II[aI + 5] - eI[2] + fX],
            fI = [SI[0] - KI[0], SI[1] - KI[1], SI[2] - KI[2]],
            GI = [(KI[0] + SI[0]) / 2, (KI[1] + SI[1]) / 2, (KI[2] + SI[2]) / 2];
          LI ? (0, KX.d)(AI, XI, GI, fI, .06) : (0, KX.j)(AI, XI, GI, fI)
        }
        return this.api.createGameMesh({
          positions: AI,
          indices: XI
        }, {
          rgb: SX,
          alpha: LI ? .85 : .14
        }, eI)
      }
      disposeMeshes(II) {
        for (const LI of II) this.api.disposeGameMesh(LI)
      }
    }
    const yX = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      TX = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function HX(II) {
      let {
        market: LI,
        markers: eI
      } = II;
      (0, hI.m)(tA, null);
      const AI = LI.getView();
      if (null === AI || void 0 === AI || !AI.waypoints.length) return null;
      const {
        job: XI,
        waypoints: aI
      } = AI, KI = "marketDeliver" === XI.kind ? [] : XI.goods;
      return (0, dI.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: aI.map((II => {
          var LI, AI;
          return (0, dI.jsx)(vX, {
            waypoint: II,
            left: null !== (LI = null === (AI = KI.find((LI => {
              let [eI] = LI;
              return eI === II.item
            }))) || void 0 === AI ? void 0 : AI[1]) && void 0 !== LI ? LI : null,
            bind: eI.waypoints.bindMarker(II.key)
          }, II.key)
        }))
      })
    }

    function vX(II) {
      let {
        waypoint: {
          icon: LI,
          item: eI,
          label: AI
        },
        left: XI,
        bind: aI
      } = II;
      return (0, dI.jsxs)(cX, {
        bind: aI,
        look: TX[LI],
        label: AI,
        children: [null !== eI && (0, dI.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, dI.jsx)(JI.b, {
            itemName: eI,
            amount: 0
          })
        }), null !== XI && (0, dI.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", XI]
        }), null === eI && (0, dI.jsx)(dL.d, {
          name: yX[LI]
        })]
      })
    }

    function cX(II) {
      let {
        bind: LI,
        look: eI,
        label: AI,
        extra: XI,
        children: aI
      } = II;
      return (0, dI.jsxs)("div", {
        ref: LI,
        className: vI()("GreenvilleMarketWaypoint", {
          House: "house" === eI,
          Shelf: "shelf" === eI
        }),
        children: ["house" === eI && (0, dI.jsx)(JX, {}), (0, dI.jsx)(eL.b, {
          level: "plain" === eI ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: aI
        }), XI, (0, dI.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== AI && (0, dI.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: AI
          }), (0, dI.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function JX() {
      const II = (0, XI.useRef)(null);
      return (0, xe.e)(II), (0, dI.jsx)("span", {
        ref: II,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const BX = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class hX {
      constructor(II) {
        this.market = II, this.waypoints = new GI.c(BX, "greenvilleGame:marketDistance")
      }
      frame(II, LI) {
        this.waypoints.setRender(II);
        const eI = this.market.getView();
        if (eI && this.waypoints.hasMarkers())
          for (const {
              key: AI,
              icon: XI,
              target: aI
            }
            of eI.waypoints) {
            const [II, KI, SI] = aI;
            if (this.waypoints.update(AI, II, KI + 1, SI, LI), "marketShelf" === XI && "marketPick" === eI.job.kind) {
              const eI = null !== LI && Math.hypot(II - LI[0], SI - LI[2]) < 6;
              this.waypoints.toggleClass(AI, "Near", eI)
            }
          }
      }
    }
    const pX = "greenvilleMapView",
      zX = {
        open: !1
      };
    class dX extends BL {
      constructor(II, LI, eI) {
        super(zX, II, LI), this.nav = eI, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(II) {
        super.set(II), this.nav.setFullMapOpen(II.open)
      }
    }
    var CX = eI(65858),
      wX = eI(65870);
    const mX = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function UX(II, LI) {
      return LI.map(((LI, eI) => {
        const AI = LI.lastIndexOf(" "),
          XI = LI.slice(AI + 1);
        let aI = mX[XI];
        return void 0 === aI && (console.warn(`Greenville street "${LI}" has no suffix abbreviation`), aI = XI), {
          axis: II,
          line: eI,
          name: LI,
          shortName: LI.slice(0, AI),
          suffix: aI
        }
      }))
    }
    const sX = {
        eastWest: UX("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: UX("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      WX = {
        kind: "outside"
      };

    function FX(II, LI, eI) {
      return 100 * (II + 1) + LI + (eI ? 1 : 0)
    }

    function lX(II, LI, eI, AI) {
      return {
        x0: dA + II,
        z0: dA + LI,
        x1: dA + II + eI - 1,
        z1: dA + LI + AI - 1
      }
    }
    let nX = null;

    function DX(II, LI, eI, AI) {
      if (AI && "outside" !== AI.kind) {
        const {
          box: eI
        } = AI;
        if (!UA(eI, II, LI) && UA({
            x0: eI.x0 - 2,
            z0: eI.z0 - 2,
            x1: eI.x1 + 2,
            z1: eI.z1 + 2
          }, II, LI)) return AI
      }
      return function(II, LI, eI) {
        const {
          eastWest: AI,
          northSouth: XI
        } = sX;
        switch (II.kind) {
          case "outside":
            return WX;
          case "street": {
            const LI = II.segment * wA + CA,
              eI = II.line * wA;
            return {
              kind: "street",
              box: "eastWest" === II.axis ? lX(LI, eI, wA - CA, CA) : lX(eI, LI, CA, wA - CA),
              street: sX[II.axis][II.line],
              block: 100 * (II.segment + 1)
            }
          }
          case "junction": {
            const aI = lX(II.column * wA, II.row * wA, CA, CA),
              KI = [AI[II.row], XI[II.column]],
              SI = "street" === (null === eI || void 0 === eI ? void 0 : eI.kind) ? eI.street : "junction" === (null === eI || void 0 === eI ? void 0 : eI.kind) ? eI.along : null,
              fI = SI && KI.includes(SI) ? SI : Math.abs(Math.sin(LI)) > Math.abs(Math.cos(LI)) ? KI[0] : KI[1];
            return {
              kind: "junction",
              box: aI,
              along: fI,
              cross: fI === KI[0] ? KI[1] : KI[0]
            }
          }
          case "plot": {
            const LI = II.column * wA + CA + II.dx * CA,
              eI = II.row * wA + CA + II.dz * CA,
              XI = 0 === II.dz;
            return {
              kind: "plot",
              box: lX(LI, eI, CA, CA),
              plotId: (aI = (dA + LI) / CA, KI = (dA + eI) / CA, nX || (nX = new Map(lA().map(((II, LI) => {
                let {
                  chunk: eI
                } = II;
                return [`${eI[0]},${eI[2]}`, LI + 1]
              })))), nX.get(`${aI},${KI}`)),
              number: FX(II.column, 0 === II.dx ? 30 : 70, XI),
              street: AI[XI ? II.row : II.row + 1],
              neighbourhood: II.neighbourhood
            }
          }
          case "tile": {
            const {
              column: LI,
              row: eI,
              district: XI
            } = II;
            return {
              kind: "tile",
              box: lX(LI * wA + CA, eI * wA + CA, wA - CA, wA - CA),
              district: XI,
              number: FX(LI, 50, !0),
              street: AI[eI]
            }
          }
        }
        var aI, KI
      }(function(II, LI) {
        const eI = II - dA,
          AI = LI - dA;
        if (eI < 0 || AI < 0 || eI >= mA || AI >= mA) return {
          kind: "outside"
        };
        const XI = Math.floor(eI / wA),
          aI = Math.floor(AI / wA),
          KI = eI - XI * wA - CA,
          SI = AI - aI * wA - CA;
        if (KI < 0 && SI < 0) return {
          kind: "junction",
          column: XI,
          row: aI
        };
        if (SI < 0) return {
          kind: "street",
          axis: "eastWest",
          line: aI,
          segment: XI
        };
        if (KI < 0) return {
          kind: "street",
          axis: "northSouth",
          line: XI,
          segment: aI
        };
        const fI = sA[aI][XI];
        return "residential" === fI.kind ? {
          kind: "plot",
          column: XI,
          row: aI,
          dx: Math.floor(KI / CA),
          dz: Math.floor(SI / CA),
          neighbourhood: fI.name
        } : {
          kind: "tile",
          column: XI,
          row: aI,
          district: fI.district
        }
      }(II, LI), eI, AI)
    }

    function OX(II) {
      switch (II.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${II.along.name}|${II.cross.name}`;
        case "plot":
        case "tile":
          return `${II.kind}|${II.number}|${II.street.name}`;
        case "street":
          return `street|${II.block}|${II.street.name}`
      }
    }
    const MX = hA.i.jy,
      NX = {
        origin: dA,
        size: mA,
        de: -2 * MX,
        Ce: 4 * MX
      },
      ZX = new Set(["quarry", "industry"]);
    const jX = {
        origin: 1562 * MX,
        size: 13 * MX,
        de: 0,
        Ce: 5 * MX
      },
      QX = eI.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var iX = eI(65878),
      VX = eI(65867),
      EX = eI(43259),
      xX = eI(43256),
      YX = eI(915);
    const rX = hA.i.jy;
    class RX {
      constructor(II, LI, eI) {
        this.api = II, this.map = LI, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(rX, rX), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Av = !1, this.ids = new Uint16Array(rX * rX), this.tops = new Int32Array(rX * rX), this.edgeIds = new Uint16Array(rX), this.edgeTops = new Int32Array(rX), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = II => {
          this.cancelIdle = null;
          let LI = !1;
          const eI = performance.now();
          let AI = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const XI of this.order) {
              if (!this.readVersions(XI)) continue;
              const aI = !II.didTimeout && II.timeRemaining() < 2;
              if (!AI && (aI || performance.now() - eI > 6)) {
                LI = !0;
                break
              }
              AI = !1, this.versions.set(this.current, XI * this.layers), this.paint(XI % this.columns, Math.floor(XI / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(LI ? 0 : 500)
        };
        const {
          origin: AI,
          size: XI,
          de: aI,
          Ce: KI
        } = LI.area;
        this.columns = XI / rX, this.lowestLayer = aI / rX, this.layers = (KI - aI) / rX, this.plots = new Set(eI.map((II => {
          let {
            chunkX: LI,
            chunkZ: eI
          } = II;
          return eI * this.columns + LI
        }))), this.heights = new Int32Array(XI * XI).fill(EX.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = XI, this.canvas.height = XI, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== eI.length ? (this.focusOn(AI + XI / 2, AI + XI / 2), Promise.all([(0, xX.b)(), this.drawBakedMap()]).then((II => {
          let [LI] = II;
          this.colours = {
            lookup: LI,
            drawn: LI.getDrawnIds()
          }
        }), (II => {
          console.error("Greenville map: block colours failed to load", II)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(II) {
        this.host = II, null === II || void 0 === II || II.replaceChildren(this.canvas)
      }
      focusOn(II, LI) {
        const {
          columns: eI
        } = this, {
          origin: AI
        } = this.map.area, XI = Math.min(eI - 1, Math.max(0, Math.floor((II - AI) / rX))), aI = Math.min(eI - 1, Math.max(0, Math.floor((LI - AI) / rX)));
        XI === this.focus.column && aI === this.focus.row || (this.focus = {
          column: XI,
          row: aI
        }, this.order = [...this.plots].sort(((II, LI) => Math.hypot(II % eI - XI, Math.floor(II / eI) - aI) - Math.hypot(LI % eI - XI, Math.floor(LI / eI) - aI))))
      }
      forget(II, LI) {
        const eI = LI * this.columns + II;
        this.stale[eI] = 1, this.versions.fill(NaN, eI * this.layers, (eI + 1) * this.layers)
      }
      dispose() {
        var II, LI;
        null !== this.timer && clearTimeout(this.timer), null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.host = null, this.Av = !0, null === (LI = this.baked) || void 0 === LI || LI.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const II = await fetch(this.map.imageUrl);
          if (!II.ok) throw new Error(`HTTP ${II.status}`);
          const LI = await createImageBitmap(await II.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Av) return void LI.close();
          this.baked = LI, this.context.drawImage(LI, 0, 0)
        } catch (II) {
          console.error("Greenville map: the baked map failed to load", II)
        }
      }
      schedule(II) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, YX.f)(this.pass, {
            timeoutMs: 1e3
          })
        }), II)
      }
      readVersions(II) {
        const {
          origin: LI
        } = this.map.area, eI = LI / rX + II % this.columns, AI = LI / rX + Math.floor(II / this.columns);
        let XI = !1;
        for (let KI = 0; KI < this.layers; KI++) {
          var aI;
          const LI = null !== (aI = this.api.getChunkVersion(eI, this.lowestLayer + KI, AI)) && void 0 !== aI ? aI : 0;
          this.current[KI] = LI, XI ||= LI !== this.versions[II * this.layers + KI]
        }
        return XI
      }
      repaintIfPainted(II, LI) {
        const eI = LI * this.columns + II;
        II < this.columns && LI < this.columns && 1 === this.painted[eI] && this.versions.fill(NaN, eI * this.layers, (eI + 1) * this.layers)
      }
      storeHeights(II, LI) {
        const {
          size: eI
        } = this.map.area;
        let AI = !1,
          XI = !1;
        for (let aI = 0; aI < this.ids.length; aI++) {
          const KI = aI % rX,
            SI = Math.floor(aI / rX),
            fI = (LI * rX + SI) * eI + II * rX + KI,
            GI = 0 === this.ids[aI] ? EX.d : this.tops[aI];
          this.heights[fI] !== GI && (AI ||= KI === rX - 1, XI ||= SI === rX - 1, this.heights[fI] = GI)
        }
        AI && this.repaintIfPainted(II + 1, LI), XI && this.repaintIfPainted(II, LI + 1)
      }
      readEdgeHeights(II, LI, eI, AI, XI) {
        const {
          origin: aI,
          size: KI,
          de: SI,
          Ce: fI
        } = this.map.area;
        this.api.readColumnTops(II, LI, eI, AI, SI, fI, XI, this.edgeIds, this.edgeTops);
        const GI = eI - II;
        for (let uI = 0; uI < rX; uI++) {
          const eI = (LI - aI + Math.floor(uI / GI)) * KI + II - aI + uI % GI;
          this.heights[eI] = 0 === this.edgeIds[uI] ? EX.d : this.edgeTops[uI]
        }
      }
      paint(II, LI, eI, AI) {
        const {
          origin: XI,
          size: aI,
          de: KI,
          Ce: SI
        } = this.map.area, fI = LI * this.columns + II, GI = 1 === this.stale[fI];
        this.stale[fI] = 0;
        const uI = XI + II * rX,
          yI = XI + LI * rX,
          TI = aI - (II + 1) * rX,
          {
            ids: HI,
            tops: vI,
            heights: cI
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(GI && (this.context.clearRect(TI, LI * rX, rX, rX), this.baked && this.context.drawImage(this.baked, TI, LI * rX, rX, rX, TI, LI * rX, rX, rX), HI.fill(0), this.storeHeights(II, LI)));
        this.painted[fI] = 1, this.api.readColumnTops(uI, yI, uI + rX, yI + rX, KI, SI, AI, HI, vI), this.storeHeights(II, LI), this.plots.has(fI - 1) || this.readEdgeHeights(uI - 1, yI, uI, yI + rX, AI), this.plots.has(fI - this.columns) || this.readEdgeHeights(uI, yI - 1, uI + rX, yI, AI);
        const JI = this.image.data;
        for (let BI = 0; BI < rX; BI++)
          for (let AI = 0; AI < rX; AI++) {
            const XI = 4 * (BI * rX + rX - 1 - AI),
              KI = HI[BI * rX + AI];
            if (0 === KI) {
              JI[XI + 3] = 0;
              continue
            }
            const SI = II * rX + AI,
              fI = LI * rX + BI;
            eI.drawPixel(JI, XI, KI, vI[BI * rX + AI], cI[(fI - 1) * aI + SI], cI[fI * aI + SI - 1])
          }
        this.context.putImageData(this.image, TI, LI * rX)
      }
    }
    const qX = 5 * Math.PI / 180,
      tX = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class gX {
      constructor(II) {
        this.onTerrainHost = II, this.terrainHost = null, this.IT = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...tX
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = II => {
          this.terrainHost = II, this.onTerrainHost()
        }, this.mountWorld = II => {
          var LI;
          this.IT = II, this.written = {
            ...tX
          }, null === (LI = this.worldResize) || void 0 === LI || LI.disconnect(), this.worldResize = null, II && (this.worldResize = new ResizeObserver((II => {
            let [LI] = II;
            this.worldPx = {
              width: LI.contentRect.width,
              height: LI.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(II))
        }, this.mountArrow = II => {
          var LI;
          this.arrowTrack = II, this.arrow = null !== (LI = null === II || void 0 === II ? void 0 : II.querySelector(".GreenvilleNavArrow")) && void 0 !== LI ? LI : null, this.written = {
            ...tX
          }
        }, this.mountGoal = II => {
          this.goalTrack = II, II && (II.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(II) {
        this.goal = II, this.goalTrack && (this.goalTrack.hidden = null === II), this.written.left = NaN
      }
      write(II, LI, eI, AI, XI, aI, KI) {
        const {
          IT: SI,
          arrowTrack: fI,
          arrow: GI,
          written: uI
        } = this;
        if (!SI || !fI || !GI) return;
        const yI = Math.abs(Math.atan2(Math.sin(eI - uI.heading), Math.cos(eI - uI.heading))),
          TI = aI !== uI.scale,
          {
            width: HI,
            height: vI
          } = this.worldPx,
          cI = TI || !(Math.hypot((AI - uI.left) * HI, (XI - uI.top) * vI) < 1),
          JI = TI || !(Math.hypot(II - uI.u, LI - uI.v) * Math.min(HI, vI) * aI < 1);
        cI && (this.written.left = AI, this.written.top = XI, SI.style.transform = `translate(${100*AI}%, ${100*XI}%) scale(${aI})`, this.writeGoal(AI, XI, aI)), JI && (this.written.u = II, this.written.v = LI, fI.style.transform = `translate(${100*II}%, ${100*LI}%)`), (TI || yI >= qX) && (GI.style.transform = `translate(-50%, -50%) scale(${1/aI}) rotate(${180+180*eI/Math.PI}deg)`, this.written.heading = eI), TI && (SI.style.setProperty("--greenville-map-unzoom", String(1 / aI)), SI.style.setProperty("--greenville-map-fade", String(KI)), this.written.scale = aI)
      }
      writeGoal(II, LI, eI) {
        const {
          goal: AI,
          goalTrack: XI
        } = this;
        if (!AI || !XI) return;
        const aI = II + AI[0] * eI - .5,
          KI = LI + AI[1] * eI - .5,
          SI = Math.min(1, .4 / Math.max(Math.abs(aI), Math.abs(KI)));
        XI.style.transform = `translate(${100*(.5+aI*SI)}%, ${100*(.5+KI*SI)}%)`
      }
    }
    const PX = "greenvilleNavAddress",
      bX = "greenvilleNavPlots",
      kX = "greenvilleNavMarkers",
      oX = {
        kind: "outside"
      };
    class Ia {
      constructor(II, LI, eI, AI) {
        this.map = II, this.publishAddress = LI, this.publishPlots = eI, this.publishMarkers = AI, this.address = oX, this.addressKey = OX(oX), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = VX.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new gX(this.placeTerrain), this.fullMap = new gX(this.placeTerrain);
        const {
          origin: XI,
          size: aI
        } = II.area;
        this.logLocalScale = Math.log(aI / 80), this.plots = {
          plots: (II.city ? lA() : []).map(((II, LI) => {
            let {
              chunk: eI,
              facing: AI
            } = II;
            return {
              plotId: LI + 1,
              chunkX: eI[0] - XI / hA.i.jy,
              chunkZ: eI[2] - XI / hA.i.jy,
              facing: AI,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(II) {
        this.terrain = new RX(II, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(II) {
        const {
          origin: LI,
          size: eI
        } = this.map.area;
        this.minimap.setGoal(II && [(LI + eI - II.x) / eI, (II.z - LI) / eI])
      }
      Ry(II) {
        const LI = [...this.plots.plots];
        for (const [aI, KI, SI] of "plotsAll" === II[0] ? II[1] : [II[1]]) {
          const II = LI[aI - 1];
          var eI;
          if (II.state === KI && II.mine === SI || (LI[aI - 1] = {
              ...II,
              state: KI,
              mine: SI
            }), II.state !== KI) null === (eI = this.terrain) || void 0 === eI || eI.forget(II.chunkX, II.chunkZ)
        }
        this.plots = {
          plots: LI,
          animate: "plotsOne" === II[0]
        };
        const AI = LI.find((II => II.mine)),
          XI = this.map.area.origin / hA.i.jy;
        this.homeGate = AI ? function(II, LI, eI) {
          const AI = II[0] * zA,
            XI = II[2] * zA,
            aI = zA / 2 + .5;
          return "north" === LI ? [AI + aI, XI - eI] : [AI + zA - aI, XI + zA + eI]
        }([AI.chunkX + XI, 0, AI.chunkZ + XI], AI.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(II) {
        this.markers = II.map((II => {
          const [LI, eI] = [this.toMapUnits(II[2]), this.toMapUnits(II[3])];
          return "mapPlace" === II[0] ? {
            kind: "place",
            place: II[1],
            x: LI,
            z: eI
          } : {
            kind: "npc",
            face: null === II[1] ? "npc" : `npc_${II[1]}`,
            x: LI,
            z: eI
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(II) {
        II !== this.fullMapOpen && (this.fullMapOpen = II, this.fullMapZoom = VX.g, this.placeTerrain())
      }
      setFullMapZoom(II) {
        this.fullMapZoom = II
      }
      frame(II, LI, eI) {
        if (!LI) return;
        const AI = Math.floor(LI[0]),
          XI = Math.floor(LI[1]),
          aI = Math.floor(LI[2]),
          {
            origin: KI,
            size: SI
          } = this.map.area;
        if (AI !== this.block.x || XI !== this.block.y || aI !== this.block.z) {
          AI === this.block.x && aI === this.block.z || (this.terrain.focusOn(AI, aI), this.address = DX(AI, aI, II.cameraHeading, this.address)), this.block = {
            x: AI,
            y: XI,
            z: aI
          };
          const LI = this.map.city && (fI = this.address, GI = XI, uI = this.inSewers, !(GI >= (uI ? -1 : -3)) && ("street" === fI.kind || "junction" === fI.kind || "tile" === fI.kind && !ZX.has(fI.district))),
            eI = OX(this.address);
          eI === this.addressKey && LI === this.inSewers || (this.addressKey = eI, this.inSewers = LI, this.publishAddress(this.address))
        }
        var fI, GI, uI;
        const yI = performance.now(),
          TI = function(II, LI, eI, AI) {
            return !II || AI || "tile" === LI.kind && "quarry" === LI.district ? 1 : eI || "plot" !== LI.kind && "tile" !== LI.kind ? 0 : 1
          }(this.map.city, this.address, eI, this.inSewers);
        if (this.zoom !== TI) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const II = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(yI - this.lastFrameMs) / 150);
          this.zoom += (TI - this.zoom) * (Number.isNaN(II) ? 1 : II), Math.abs(TI - this.zoom) < .002 && (this.zoom = TI)
        }
        this.lastFrameMs = yI;
        const HI = (KI + SI - LI[0]) / SI,
          vI = (LI[2] - KI) / SI,
          cI = II.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: II,
            x: LI,
            y: eI
          } = this.fullMapZoom;
          this.fullMap.write(HI, vI, cI, LI, eI, II, 0)
        } else if (this.isMapShown()) {
          const II = Math.exp(this.zoom * this.logLocalScale),
            LI = HI + (.5 - HI) * this.zoom - HI * II,
            eI = vI + (.5 - vI) * this.zoom - vI * II;
          this.minimap.write(HI, vI, cI, LI, eI, II, this.zoom)
        }
      }
      toMapUnits(II) {
        return (II - this.map.area.origin) / hA.i.jy
      }
    }
    const La = mA / hA.i.jy,
      ea = `matrix(-1 0 0 1 ${La} 0)`,
      Aa = .08,
      Xa = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      aa = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Ka = {
        quarry: nA.mining,
        industry: nA.demolition,
        market: nA.market,
        lumberMill: nA.woodcutting,
        farm: nA.farming,
        dealership: "Light Blue Car"
      },
      Sa = {
        drillBay: nA.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: nA.demolition,
        farmField: nA.farming,
        woods: nA.woodcutting
      },
      fa = sA.flatMap(((II, LI) => II.map(((II, eI) => ({
        tile: II,
        x: 1 + 3 * eI,
        z: 1 + 3 * LI
      }))))),
      Ga = fa.flatMap((II => {
        let {
          tile: LI,
          x: eI,
          z: AI
        } = II;
        return "residential" === LI.kind ? [] : [{
          tile: LI,
          x: eI,
          z: AI
        }]
      })),
      ua = fa.flatMap((II => {
        let {
          tile: LI,
          x: eI,
          z: AI
        } = II;
        return "residential" === LI.kind ? [{
          name: LI.name,
          x: eI,
          z: AI
        }] : []
      })),
      ya = [...sX.eastWest, ...sX.northSouth],
      Ta = {
        "--greenville-sewers-fog": 32 / (2 * mA) * 100 + "%"
      },
      Ha = {
        "--greenville-map-tile": 2 / La * 100 + "cqw"
      };

    function va(II, LI) {
      return {
        left: (La - II) / La * 100 + "%",
        top: LI / La * 100 + "%"
      }
    }

    function ca(II) {
      let {
        axis: LI,
        line: eI
      } = II;
      const AI = .3,
        XI = 3 * eI + AI,
        aI = La - .6;
      return "eastWest" === LI ? {
        x: AI,
        y: XI,
        width: aI,
        height: .4
      } : {
        x: XI,
        y: AI,
        width: .4,
        height: aI
      }
    }

    function Ja(II) {
      let {
        controller: LI,
        full: eI = !1
      } = II;
      const AI = eI ? LI.fullMap : LI.minimap;
      (0, hI.m)(bX, null), (0, hI.m)(PX, null);
      const XI = LI.isInSewers(),
        {
          plots: aI,
          animate: KI
        } = LI.getPlots(),
        {
          city: SI
        } = LI.map;
      return (0, dI.jsxs)("div", {
        className: vI()("GreenvilleNavMap", {
          Full: eI,
          Sewers: XI
        }),
        style: eI ? Ha : void 0,
        children: [(0, dI.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: AI.mountWorld,
          children: (0, dI.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [SI && (0, dI.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${La} ${La}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, dI.jsxs)("g", {
                transform: ea,
                children: [(0, dI.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: La,
                  height: La
                }), ya.map((II => (0, dI.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...ca(II)
                }, II.name))), Ga.map((II => {
                  let {
                    tile: LI,
                    x: eI,
                    z: AI
                  } = II;
                  return (0, dI.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": LI.district,
                    x: eI,
                    y: AI,
                    width: 2,
                    height: 2
                  }, LI.district)
                })), aI.map((II => (0, dI.jsx)(pa, {
                  plot: II,
                  animate: KI
                }, II.plotId)))]
              })
            }), (0, dI.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: AI.mountTerrain
            }), SI && (0, dI.jsxs)(dI.Fragment, {
              children: [(0, dI.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${La} ${La}`,
                preserveAspectRatio: "none",
                children: (0, dI.jsx)("g", {
                  transform: ea,
                  children: aI.map((II => (0, dI.jsx)("rect", {
                    className: vI()("GreenvilleNavLot", {
                      Vacant: "vacant" === II.state,
                      Loading: "loading" === II.state,
                      Mine: II.mine
                    }),
                    x: II.chunkX + Aa,
                    y: II.chunkZ + Aa,
                    width: .84,
                    height: .84
                  }, II.plotId)))
                })
              }), XI && (0, dI.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: QX,
                alt: "",
                draggable: !1
              }), Ga.map((II => {
                let {
                  tile: LI,
                  x: eI,
                  z: AI
                } = II;
                const XI = Ka[LI.district];
                return XI && (0, dI.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: va(eI + 1, AI + 1),
                  children: (0, dI.jsx)(JI.b, {
                    itemName: XI,
                    amount: 0
                  })
                }, LI.district)
              })), eI && (0, dI.jsx)(Ba, {}), (0, dI.jsx)(ha, {
                controller: LI
              })]
            }), (0, dI.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: AI.mountArrow,
              children: [XI && (0, dI.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Ta
              }), (0, dI.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, dI.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, dI.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), aI.map((II => II.mine && (0, dI.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: va(II.chunkX + .5, II.chunkZ + ("north" === II.facing ? 0 : 1)),
              children: (0, dI.jsx)(dL.d, {
                name: "house"
              })
            }, II.plotId)))]
          })
        }), !eI && (0, dI.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: LI.minimap.mountGoal,
          children: (0, dI.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, dI.jsx)(dL.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Ba() {
      return (0, dI.jsxs)(dI.Fragment, {
        children: [Ga.map((II => {
          let {
            tile: LI,
            x: eI,
            z: AI
          } = II;
          return (0, dI.jsx)("span", {
            className: vI()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: LI.district in Ka
            }),
            style: va(eI + 1, AI + 1),
            children: WA[LI.district]
          }, LI.district)
        })), ua.map((II => {
          let {
            name: LI,
            x: eI,
            z: AI
          } = II;
          return (0, dI.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: va(eI + 1, AI + 1),
            children: LI
          }, LI)
        }))]
      })
    }

    function ha(II) {
      let {
        controller: LI
      } = II;
      return (0, hI.m)(kX, null), (0, dI.jsx)(dI.Fragment, {
        children: LI.getMarkers().map(((II, LI) => (0, dI.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: va(II.x, II.z),
          children: ["npc" === II.kind && (0, dI.jsx)(iX.d, {
            icon: II.face
          }), "place" === II.kind && (0, dI.jsx)(JI.b, {
            itemName: Sa[II.place],
            amount: 0
          })]
        }, LI)))
      })
    }
    const pa = (0, XI.memo)((function(II) {
      let {
        plot: LI,
        animate: eI
      } = II;
      const AI = (0, XI.useRef)(null),
        aI = (0, XI.useRef)(LI.state),
        KI = (0, XI.useRef)(null);
      return (0, XI.useLayoutEffect)((() => {
        var II;
        const XI = aI.current;
        aI.current = LI.state, XI !== LI.state && (null === (II = KI.current) || void 0 === II || II.cancel(), eI && !(0, uI.e)() && ("built" === LI.state ? KI.current = AI.current.animate(Xa, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === LI.state && (KI.current = AI.current.animate(aa, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [LI.state]), (0, XI.useEffect)((() => () => {
        var II;
        null === (II = KI.current) || void 0 === II || II.cancel()
      }), []), (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: LI.chunkX + Aa,
          y: LI.chunkZ + Aa,
          width: .84,
          height: .84
        }), (0, dI.jsx)("rect", {
          ref: AI,
          className: vI()("GreenvilleNavPlotRoof", {
            Loading: "loading" === LI.state,
            Built: "built" === LI.state,
            Mine: LI.mine
          }),
          x: LI.chunkX + Aa,
          y: LI.chunkZ + Aa,
          width: .84,
          height: .84
        })]
      })
    }));

    function za(II) {
      let {
        controller: LI,
        nav: eI
      } = II;
      const AI = (0, hI.m)(pX, LI.getView()),
        {
          t: aI
        } = (0, OI.C)(),
        KI = (0, XI.useRef)(null);
      return (0, dI.jsx)(lL, {
        open: AI.open,
        onDismiss: LI.dismiss,
        title: aI("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, dI.jsxs)("div", {
          ref: KI,
          className: "GreenvilleMapFrame",
          children: [(0, dI.jsx)(Ja, {
            controller: eI,
            full: !0
          }), (0, dI.jsx)(da, {
            frame: KI,
            nav: eI
          })]
        })
      })
    }

    function da(II) {
      let {
        frame: LI,
        nav: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)(), aI = (0, wX.e)(LI, !0, "", 1);
      return (0, XI.useEffect)((() => {
        eI.setFullMapZoom(aI.view)
      }), [eI, aI.view]), (0, dI.jsx)(CX.b, {
        zoom: aI,
        zoomInLabel: AI("greenvilleGame:mapZoomIn"),
        zoomOutLabel: AI("greenvilleGame:mapZoomOut")
      })
    }
    var Ca = eI(1880);

    function wa(II) {
      let {
        controller: LI,
        onOpen: eI
      } = II;
      const [AI, aI] = (0, XI.useState)((() => LI.isMapShown()));
      (0, hI.i)(PX, (() => {
        aI(LI.isMapShown())
      }));
      const KI = (0, BI.c)(),
        {
          isTouchScreen: SI
        } = (0, nI.n)(["isTouchScreen"]),
        {
          t: fI
        } = (0, OI.C)(),
        [GI, uI] = (0, XI.useState)(null);
      return function(II) {
        (0, XI.useLayoutEffect)((() => {
          if (!II) return;
          const LI = II.closest(".GreenvilleHudColumnStack"),
            eI = new ResizeObserver((() => {
              II.offsetWidth > 0 && LI.style.setProperty("--greenville-map-width", `${II.offsetWidth}px`)
            }));
          return eI.observe(II), () => {
            eI.disconnect()
          }
        }), [II])
      }(GI), (0, dI.jsx)("div", {
        className: vI()("GreenvilleNavRoom", {
          Hidden: KI || !AI
        }),
        children: (0, dI.jsxs)(eL.b, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: uI,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": fI("greenvilleGame:map"),
          ...(0, Ca.c)(eI, "pointerup"),
          onMouseDown: II => {
            II.preventDefault()
          },
          children: [(0, dI.jsx)(Ja, {
            controller: LI
          }), (0, dI.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [SI && (0, dI.jsx)(dL.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !SI && (0, dI.jsx)(DI.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ma = eI.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ua = eI.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      sa = {
        area: NX,
        imageUrl: ma,
        city: !0
      },
      Wa = {
        area: jX,
        imageUrl: Ua,
        city: !1
      };

    function Fa(II) {
      return II >= 75 ? "face-smile" : II >= 50 ? "face-diagonal-mouth" : II >= 25 ? "face-worried" : "face-dizzy"
    }

    function la(II) {
      const LI = Math.round(II);
      return `${LI>0?"+":""}${LI}%`
    }

    function na(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(uA, null);
      const eI = LI.getMood();
      return eI ? (0, dI.jsx)(cI.h, {
        placement: "statBars",
        children: (0, dI.jsx)(Da, {
          mood: eI
        })
      }) : null
    }

    function Da(II) {
      let {
        mood: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)(), AI = function(II) {
        const [, LI] = (0, XI.useState)(0);
        return (0, XI.useEffect)((() => {
          const eI = II - performance.now();
          if (eI <= 0) return;
          const AI = window.setTimeout((() => {
            LI((II => II + 1))
          }), eI);
          return () => {
            window.clearTimeout(AI)
          }
        }), [II]), II > performance.now()
      }(LI.restedEndsAt), {
        energy: aI,
        breakEvenEnergy: KI,
        luckPercent: SI
      } = LI, fI = null !== SI && void 0 !== SI ? SI : LI.earningsPercent;
      return (0, dI.jsxs)("div", {
        className: vI()("GreenvilleMoodChip", {
          Exhausted: aI < 25,
          Rested: AI,
          Tired: !AI && aI < KI && aI >= 25,
          Drained: !AI && aI < 25
        }),
        role: "img",
        "aria-label": eI("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(aI)
        }),
        children: [(0, dI.jsx)(dL.d, {
          name: Fa(aI),
          className: "GreenvilleMoodChipFace"
        }), AI && (0, dI.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: eI("greenvilleGame:moodRestedGlyph")
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${KI}%`
          },
          children: [(0, dI.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, dI.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,aI))/100})`
              }
            })
          }), (0, dI.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === SI && (0, dI.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, dI.jsx)(JI.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, dI.jsxs)("span", {
          className: vI()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(fI) > 0,
            Negative: Math.round(fI) < 0
          }),
          children: [null !== SI && (0, dI.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: eI("greenvilleGame:luck")
          }), la(fI)]
        }), LI.adBoosted && (0, dI.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, dI.jsx)(dL.d, {
            name: "bolt"
          })
        })]
      })
    }

    function Oa(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(GA, null);
      const eI = LI.getPlace();
      return "hudHome" !== (null === eI || void 0 === eI ? void 0 : eI.kind) || null === eI.runStartedAt ? null : (0, dI.jsx)(cI.h, {
        placement: "topCentre",
        children: (0, dI.jsx)(Ma, {
          startedAt: eI.runStartedAt
        })
      })
    }

    function Ma(II) {
      let {
        startedAt: LI
      } = II;
      const eI = Math.max(0, Math.floor(-(0, kA.e)(LI)));
      return (0, dI.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, dI.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(eI / 60), ":", String(eI % 60).padStart(2, "0")]
        })
      })
    }
    const Na = "greenvilleSmugglerView",
      Za = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class ja extends BL {
      constructor(II, LI, eI, AI) {
        super(Za, II, LI), this.onBought = AI, this.purchases = void 0, this.day = 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.buy = II => {
          const LI = this.getView();
          LI.open && this.purchases.isEmpty() && !LI.soldOutSlots.includes(II) && this.purchases.push([this.day, II])
        }, this.purchases = new cL(((II, LI) => {
          let [AI, XI] = II;
          eI(AI, XI, LI)
        }), (() => {}))
      }
      Ry(II) {
        if ("close" === II[0]) return void this.close();
        const [LI, eI, AI, XI, aI, KI] = II;
        null !== KI && this.purchases.takeAnswer(KI[0]);
        const SI = this.getView();
        if ("update" === LI && !SI.open) return;
        this.day = eI;
        const fI = AI.findIndex(((II, LI) => !aI.includes(LI)));
        let GI = "update" === LI ? SI : Za;
        if (null !== KI) {
          const [, II, LI] = KI;
          GI = {
            statusKey: null === II ? LI : "greenvilleGame:smugglerBought",
            boughtSlot: II
          }
        }
        const uI = {
          open: !0,
          deals: AI,
          soldOutSlots: aI,
          selected: SI.open ? SI.selected : Math.max(0, fI),
          rotatesAtMs: Date.now() + XI,
          statusKey: GI.statusKey,
          boughtSlot: GI.boughtSlot
        };
        "open" === LI ? this.show(uI) : this.set(uI), null !== KI && null !== KI[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Qa = eI(65922);
    const ia = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Va(II) {
      let {
        deal: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)(), [AI, XI] = LI;
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(WL, {
          item: AI
        }), XI > 1 && ` ${eI("greenvilleGame:smugglerAmount",{amount:XI})}`]
      })
    }

    function Ea(II, LI) {
      return II.boughtSlot === LI ? "bought" : II.soldOutSlots.includes(LI) ? "soldOut" : "forSale"
    }

    function xa(II) {
      let [, , LI, eI] = II;
      return LI < eI
    }

    function Ya(II) {
      let {
        state: LI,
        deal: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)(dI.Fragment, {
        children: ["bought" === LI && (0, dI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: AI("greenvilleGame:smugglerJustBought")
        }), "soldOut" === LI && (0, dI.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: AI("greenvilleGame:smugglerSoldOut")
        }), "forSale" === LI && xa(eI) && (0, dI.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, dI.jsx)(dL.d, {
            name: "cloud-fog"
          }), AI("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const ra = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Ra(II) {
      let {
        view: LI,
        gold: eI,
        controller: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), aI = LI.selected, KI = LI.deals[aI], [SI, , fI, GI] = KI, uI = Ea(LI, aI), yI = fI > eI;
      return (0, dI.jsxs)(ML, {
        icon: (0, dI.jsx)(FL, {
          item: SI
        }),
        name: (0, dI.jsx)(Va, {
          deal: KI
        }),
        badges: (0, dI.jsx)(Ya, {
          state: uI,
          deal: KI
        }),
        children: [(0, dI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, dI.jsxs)("div", {
            children: [(0, dI.jsx)("dt", {
              children: XI("greenvilleGame:smugglerPrice")
            }), (0, dI.jsx)("dd", {
              children: (0, dI.jsx)(ee, {
                amount: fI,
                fullAmount: "forSale" === uI ? GI : fI,
                held: "forSale" === uI ? eI : void 0
              })
            })]
          })
        }), (0, dI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === uI && yI && (0, dI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: XI("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, dI.jsx)(CL.k, {
            disabled: "forSale" !== uI || yI,
            onClick: () => {
              AI.buy(aI)
            },
            children: XI(ra[uI])
          })]
        })]
      })
    }

    function qa(II) {
      var LI;
      let {
        controller: eI
      } = II;
      const AI = (0, hI.m)(Na, eI.getView()),
        XI = KL(),
        {
          t: aI
        } = (0, OI.C)(),
        KI = (0, Qa.b)(ia, AI.rotatesAtMs, AI.open);
      return 0 === AI.deals.length ? null : (0, dI.jsxs)(lL, {
        open: AI.open,
        onDismiss: eI.dismiss,
        title: aI("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, dI.jsx)(Xe, {
          children: (0, dI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: KI
          })
        }),
        status: {
          speaker: aI("greenvilleGame:smugglerName"),
          line: aI(null !== (LI = AI.statusKey) && void 0 !== LI ? LI : "greenvilleGame:smugglerIntro")
        },
        children: [(0, dI.jsx)(DL, {
          roomy: !0,
          children: AI.deals.map(((II, LI) => {
            const [aI, , KI] = II, SI = Ea(AI, LI);
            return (0, dI.jsxs)(OL, {
              icon: (0, dI.jsx)(FL, {
                item: aI
              }),
              name: (0, dI.jsx)(Va, {
                deal: II
              }),
              selected: LI === AI.selected,
              locked: "soldOut" === SI,
              className: vI()("GreenvilleSmugglerPocket", {
                Bought: "bought" === SI
              }),
              onSelect: () => {
                eI.select(LI)
              },
              children: [(0, dI.jsx)(Ya, {
                state: SI,
                deal: II
              }), (0, dI.jsx)(ee, {
                amount: KI,
                held: "forSale" === SI ? XI : void 0,
                inTile: !0
              })]
            }, LI)
          }))
        }), (0, dI.jsx)(Ra, {
          view: AI,
          gold: XI,
          controller: eI
        })]
      })
    }
    var ta = eI(12858);
    const ga = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Pa = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function ba(II) {
      return II ? `${II.number}|${II.street.name}` : ""
    }

    function ka(II) {
      let {
        address: LI,
        large: eI,
        rootRef: AI
      } = II;
      const aI = function(II) {
          switch (II.kind) {
            case "junction":
              return [{
                street: II.along,
                number: null
              }, {
                street: II.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: II.street,
                number: II.number
              }, null];
            case "street":
              return [{
                street: II.street,
                number: II.block
              }, null]
          }
        }(LI),
        KI = eI && "plot" === LI.kind ? LI.neighbourhood : null,
        SI = (0, XI.useRef)(null),
        fI = (0, XI.useRef)(null),
        GI = (0, XI.useRef)(aI),
        yI = (0, XI.useRef)({
          large: eI,
          top: 0,
          height: 0
        }),
        TI = (0, XI.useRef)([]),
        HI = (0, XI.useRef)(null);
      (0, XI.useLayoutEffect)((() => {
        const II = GI.current;
        if (GI.current = aI, (0, uI.e)()) return;
        const LI = [];
        if (ba(II[0]) !== ba(aI[0]) && LI.push(SI.current.animate(ga, {
            duration: 180,
            easing: "ease-out"
          })), aI[1] && !II[1] && LI.push(fI.current.animate(Pa, {
            duration: 220,
            easing: "ease-out"
          })), LI.length > 0) {
          for (const II of TI.current) II.cancel();
          TI.current = LI
        }
      }), [ba(aI[0]), ba(aI[1])]), (0, XI.useLayoutEffect)((() => {
        var II;
        const LI = AI.current,
          XI = yI.current;
        yI.current = {
          large: eI,
          top: LI.offsetTop,
          height: LI.offsetHeight
        }, XI.large === eI || 0 === XI.height || 0 === LI.offsetHeight || (0, uI.e)() || (null === (II = HI.current) || void 0 === II || II.cancel(), HI.current = LI.animate([{
          transform: `translateY(${XI.top-LI.offsetTop}px) scale(${XI.height/LI.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [eI, KI, ba(aI[0]), ba(aI[1])]), (0, XI.useEffect)((() => {
        const II = AI.current,
          LI = new ResizeObserver((() => {
            yI.current = {
              ...yI.current,
              top: II.offsetTop,
              height: II.offsetHeight
            }
          }));
        return LI.observe(II.parentElement), () => {
          var II;
          LI.disconnect();
          for (const LI of TI.current) LI.cancel();
          null === (II = HI.current) || void 0 === II || II.cancel()
        }
      }), [AI]);
      const [cI, JI] = aI;
      return (0, dI.jsxs)("div", {
        ref: AI,
        className: vI()("GreenvilleNavSign", {
          Large: eI
        }),
        children: [(0, dI.jsxs)(eL.b, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== KI && (0, dI.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: KI
          }), (0, dI.jsx)(oa, {
            blade: cI,
            textRef: SI
          })]
        }), JI && (0, dI.jsx)(eL.b, {
          level: 3,
          ref: fI,
          className: "GreenvilleNavBlade",
          children: (0, dI.jsx)(oa, {
            blade: JI
          })
        })]
      })
    }

    function oa(II) {
      let {
        blade: LI,
        textRef: eI
      } = II;
      return (0, dI.jsxs)("span", {
        ref: eI,
        className: "GreenvilleNavBladeText",
        children: [null !== LI.number && (0, dI.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: LI.number
        }), (0, dI.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [LI.street.shortName, " ", (0, dI.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: LI.street.suffix
          })]
        })]
      })
    }
    const IK = "4rem",
      LK = `translateY(${IK}) scale(1.4)`,
      eK = [{
        transform: LK,
        opacity: 0
      }, {
        transform: LK,
        opacity: 1,
        offset: .12
      }, {
        transform: LK,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      AK = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function XK(II) {
      var LI;
      let {
        controller: eI,
        nav: AI
      } = II;
      (0, hI.m)(GA, null), (0, hI.m)(PX, null);
      const {
        t: aI
      } = (0, OI.C)(), KI = (0, BI.c)(), SI = (0, XI.useRef)(null), fI = (0, XI.useRef)(null), GI = (0, XI.useRef)(null), yI = (0, XI.useRef)(null), TI = (0, XI.useRef)(null), HI = (0, XI.useRef)(null), vI = (0, Le.m)("hiddenPlayerNames"), [JI, pI] = (0, XI.useState)(null), {
        top: zI,
        bottom: CI,
        belowToasts: wI
      } = (0, ta.G)(JI, JI, !1, !0), mI = eI.getPlace(), UI = AI.getAddress(), sI = AI.isInSewers(), WI = mI && function(II, LI, eI, AI, XI) {
        if (AI) return {
          key: "sewers",
          name: II("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (LI.kind) {
          case "hudTown":
            return "city" !== LI.place ? {
              key: LI.place,
              name: II(`greenvilleGame:${LI.place}`),
              eyebrow: null
            } : "tile" === eI.kind ? {
              key: `place|${WA[eI.district]}`,
              name: WA[eI.district],
              eyebrow: null
            } : "outside" === eI.kind ? {
              key: "city|outside",
              name: II("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const eI = OA(II, LI.place);
            return {
              key: `place|${eI}`,
              name: eI,
              eyebrow: null
            }
          }
          case "hudHome": {
            const eI = LI.isOwner ? II("greenvilleGame:placeYourHouse") : II("greenvilleGame:homePlayersHouse", {
                player: (0, BA.e)(LI.ownerName, XI)
              }),
              AI = `home|${LI.ownerName}|${LI.houseName}`;
            return null === LI.houseName ? {
              key: AI,
              name: eI,
              eyebrow: null
            } : {
              key: AI,
              name: LI.houseName,
              eyebrow: eI
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: II("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(aI, mI, UI, sI, vI), FI = WI ? WI.key : null;
      (0, XI.useLayoutEffect)((() => {
        var II, LI, eI, AI;
        if (null === FI) return null === (eI = yI.current) || void 0 === eI || eI.cancel(), void(null === (AI = TI.current) || void 0 === AI || AI.cancel());
        if (SI.current === FI) return;
        if (SI.current = FI, KI) return;
        const XI = (0, uI.e)();
        null === (II = yI.current) || void 0 === II || II.cancel(), yI.current = fI.current.animate(XI ? AK : eK, {
          duration: XI ? 400 : 2200
        }), null === (LI = TI.current) || void 0 === LI || LI.cancel(), !XI && GI.current && (TI.current = GI.current.animate(function(II) {
          const LI = `0 calc(${IK} + ${(1.4-1)*II}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: LI,
            offset: .12
          }, {
            translate: LI,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(fI.current.offsetHeight), {
          duration: 2200
        }))
      }), [FI]), (0, XI.useLayoutEffect)((() => () => {
        var II, LI;
        null === (II = yI.current) || void 0 === II || II.cancel(), null === (LI = TI.current) || void 0 === LI || LI.cancel(), cI.r.set(null)
      }), []);
      const lI = JI && CI;
      if ((0, XI.useLayoutEffect)((() => {
          cI.r.set(lI)
        }), [lI]), !mI) return null;
      let nI = "outside" === UI.kind || sI ? null : UI;
      return !WI || "plot" !== UI.kind && "tile" !== UI.kind ? WI && nI && (null === (LI = HI.current) || void 0 === LI ? void 0 : LI.key) === WI.key && (nI = HI.current.address) : HI.current = {
        key: WI.key,
        address: UI
      }, (0, dI.jsxs)("div", {
        ref: pI,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === zI ? void 0 : `${zI}px`,
          "--greenville-toasts-clearance": null === wI ? void 0 : `${wI}px`
        },
        children: [WI && (0, dI.jsx)(aK, {
          title: WI,
          tagRef: fI,
          job: sI || "hudJob" !== mI.kind ? null : mI,
          home: sI || "hudHome" !== mI.kind ? null : mI,
          sewers: sI
        }), nI && (0, dI.jsx)(ka, {
          address: nI,
          large: !WI,
          rootRef: GI
        })]
      })
    }

    function aK(II) {
      let {
        title: LI,
        tagRef: eI,
        job: AI,
        home: XI,
        sewers: aI
      } = II;
      return (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        ref: eI,
        className: vI()("GreenvillePlaceTag", {
          Sewers: aI
        }),
        role: "status",
        children: [null !== LI.eyebrow && (0, dI.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: LI.eyebrow
        }), (0, dI.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: LI.name
        }), AI && (0, dI.jsx)(KK, {
          job: AI
        }), XI && (0, dI.jsx)(fK, {
          home: XI
        })]
      })
    }

    function KK(II) {
      let {
        job: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)(), {
        level: AI,
        expInto: XI,
        expNeeded: aI
      } = LI, KI = 0 === aI;
      return (0, dI.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, dI.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, dI.jsx)(JI.b, {
            itemName: nA[LI.job],
            amount: 0
          })
        }), (0, dI.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: eI("greenvilleGame:levelShort", {
            level: AI
          })
        }), (0, dI.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": KI ? 100 : Math.round(XI / aI * 100),
          children: (0, dI.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${KI?1:Math.min(1,XI/aI)})`
            }
          })
        }), !KI && (0, dI.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, IL.i)(XI), "/", (0, IL.i)(aI)]
        }), KI && (0, dI.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: eI("greenvilleGame:levelMax")
        }), null !== LI.status && (0, dI.jsx)(SK, {
          status: LI.status
        })]
      })
    }

    function SK(II) {
      let {
        status: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      switch (LI.kind) {
        case "hudTier":
          return (0, dI.jsxs)("span", {
            className: vI()("GreenvillePlaceChip", {
              Locked: LI.locked
            }),
            children: [LI.locked && (0, dI.jsx)(dL.d, {
              name: "lock"
            }), eI(`greenvilleGame:${LI.tierKey}`)]
          });
        case "hudBay":
          return (0, dI.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [eI("greenvilleGame:demolitionBayObject", {
              material: eI(`greenvilleGame:${LI.materialKey}`),
              object: eI(`greenvilleGame:${LI.objectKey}`)
            }), (0, dI.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, dI.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${LI.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, dI.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: eI("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, dI.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: eI("greenvilleGame:farmGoldenChance", {
              percent: LI.goldenPercent
            })
          })
      }
    }

    function fK(II) {
      let {
        home: LI
      } = II;
      const {
        t: eI
      } = (0, OI.C)();
      return LI.pvp || LI.parkour || !LI.visitorsAllowed ? (0, dI.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [LI.pvp && (0, dI.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: eI("greenvilleGame:houseChipPvp")
        }), LI.parkour && (0, dI.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: eI("greenvilleGame:houseChipParkour")
        }), !LI.visitorsAllowed && (0, dI.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, dI.jsx)(dL.d, {
            name: "lock"
          }), eI("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const GK = "greenvilleTutorialView",
      uK = "target",
      yK = "home",
      TK = HL.b + 1e4,
      HK = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function vK(II) {
      return null === II ? "" : "jobs" === II.kind ? II.kind : `${II.owner}|${II.lineKey}|${II.action}`
    }
    class cK {
      constructor(II, LI, eI, AI, XI) {
        this.markers = II, this.zy = LI, this.send = eI, this.celebrate = AI, this.nav = XI, this.view = HK, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = II => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: II
          })
        }, this.skip = II => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: II
          })
        }, this.Xv = II => {
          const LI = this.view.picker;
          null === LI || LI.movingIn || II === this.getLatestHouse() || (this.tries.push(II), this.set({
            ...this.view,
            picker: {
              ...LI,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const II = this.view.picker;
          null === II || II.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, TK), this.set({
            ...this.view,
            picker: {
              ...II,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const II = this.view.picker;
          null !== II && this.set({
            ...this.view,
            picker: {
              ...II,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const II = this.view.picker;
          null !== II && void 0 !== II && II.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...II,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new cL(((II, LI) => {
          eI({
            tutorialAction: "try",
            tutorialHouse: II,
            greenvilleHouseTryRequestId: LI
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Ry(II) {
        switch (II[0]) {
          case "tutCard": {
            const [, LI, eI, AI, XI, aI, KI, SI, fI] = II;
            this.setCard({
              kind: "step",
              owner: LI,
              lineKey: eI,
              byDevice: AI,
              count: XI,
              goal: aI,
              action: KI,
              target: SI && {
                x: SI[0],
                y: SI[1],
                z: SI[2],
                labelKey: SI[3]
              },
              skippable: fI
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: II[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var LI;
            const [, eI, AI, XI] = II, aI = this.view.picker;
            null !== XI && this.tries.takeAnswer(XI), this.confirmedHouse = AI, this.set({
              ...this.view,
              picker: {
                houses: eI.map((II => {
                  let [LI, eI, AI] = II;
                  return {
                    schemName: LI,
                    icon: eI,
                    titleKey: AI
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (LI = null === aI || void 0 === aI ? void 0 : aI.movingIn) && void 0 !== LI && LI
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(II[1], II[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: II[1]
            })
        }
      }
      getTarget() {
        const II = this.view.card;
        return "step" === (null === II || void 0 === II ? void 0 : II.kind) ? II.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const II = this.nav.getHomeGate(),
          LI = this.getTarget();
        return null === II || LI && Math.hypot(LI.x - II[0], LI.z - II[1]) < 12 ? null : II
      }
      frame(II, LI) {
        if (this.markers.setRender(II), !this.markers.hasMarkers()) return;
        const eI = this.getTarget();
        eI && this.markers.update(uK, eI.x, eI.y + 1, eI.z, LI);
        const AI = LI && this.getShownHome();
        AI && this.markers.update(yK, AI[0], 2, AI[1], LI)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(II) {
        vK(II) !== vK(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: II
        });
        const LI = this.getTarget();
        this.nav.setGoal(LI && {
          x: LI.x,
          z: LI.z
        })
      }
      set(II) {
        this.view = II, this.zy(II)
      }
      press(II) {
        const LI = JSON.stringify(II);
        this.pressed.has(LI) || (this.pressed.set(LI, setTimeout((() => {
          this.pressed.delete(LI)
        }), 3e3)), this.send(II))
      }
      forgetPresses() {
        for (const II of this.pressed.values()) clearTimeout(II);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var II;
        return null !== (II = this.tries.getPending().at(-1)) && void 0 !== II ? II : this.confirmedHouse
      }
    }
    const JK = "GreenvilleHousePickerTitle";

    function BK() {}

    function hK(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(GK, null);
      const eI = LI.getView().picker;
      return (0, dI.jsx)(sL.b, {
        show: null !== eI,
        forcePointerUnlock: null !== eI,
        close: BK,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== eI && (0, dI.jsx)(pK, {
          picker: eI,
          controller: LI
        })
      })
    }

    function pK(II) {
      let {
        picker: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, OI.C)();
      return (0, dI.jsxs)(eL.b, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": JK,
        children: [(0, dI.jsx)("h2", {
          id: JK,
          className: "GreenvilleHousePickerTitle",
          children: AI("greenvilleGame:tutPickerTitle")
        }), (0, dI.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: LI.houses.map((II => {
            let {
              schemName: XI,
              icon: aI,
              titleKey: KI
            } = II;
            const SI = XI === LI.selected;
            return (0, dI.jsxs)("button", {
              type: "button",
              className: vI()("GreenvilleHousePickerHouse", {
                Selected: SI
              }),
              "aria-pressed": SI,
              disabled: LI.movingIn,
              "data-pad-default-focus": SI || void 0,
              onClick: () => {
                eI.Xv(XI)
              },
              children: [(0, dI.jsx)("img", {
                src: `/textures/games/greenville/${aI}`,
                alt: "",
                draggable: !1
              }), (0, dI.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: AI(`greenvilleGame:${KI}`)
              })]
            }, XI)
          }))
        }), (0, dI.jsx)(CL.k, {
          className: "GreenvilleHousePickerMoveIn",
          loading: LI.movingIn,
          onClick: eI.moveIn,
          children: AI("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var zK = eI(65562),
      dK = eI(2089),
      CK = eI(2991),
      wK = eI(6453);

    function mK(II, LI, eI, AI, aI) {
      const KI = aI ? null : AI,
        {
          isTouchScreen: SI
        } = (0, nI.n)(["isTouchScreen"]),
        fI = (0, BI.c)(),
        GI = (0, XI.useRef)(1 / 0),
        uI = LI => () => performance.now() >= GI.current && !(0, dK.x)() && null === II.getView().picker && (LI(), !0),
        yI = !SI && !fI && (null !== eI || null !== KI),
        TI = (0, wK.c)("hudCard", yI ? {
          yes: eI && uI(eI),
          no: KI && uI(KI)
        } : null);
      return (0, XI.useLayoutEffect)((() => {
        GI.current = TI ? performance.now() + CK.t : 1 / 0
      }), [TI, LI]), TI
    }

    function UK(II) {
      let {
        keyCode: LI
      } = II;
      return (0, dI.jsx)(DI.d, {
        className: "GreenvilleTutorialCardKey",
        keyCode: LI,
        padHidesKey: !0
      })
    }
    const sK = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      WK = new JA.b;

    function FK() {
      const [II, LI] = (0, XI.useState)(null);
      return (0, XI.useLayoutEffect)((() => II ? WK.claim(II) : void 0), [II]), (0, dI.jsx)("div", {
        ref: LI,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function lK(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(GK, null);
      const eI = (0, cA.m)(vA.q),
        AI = (0, cI.v)("topCentre"),
        aI = (0, JA.e)(WK),
        KI = eI ? aI : AI,
        [SI] = (0, XI.useState)((() => {
          const II = document.createElement("div");
          return II.style.display = "contents", II
        }));
      (0, XI.useLayoutEffect)((() => {
        if (KI) return KI.append(SI), () => {
          SI.remove()
        }
      }), [KI, SI]);
      const fI = LI.getView().card;
      return KI && (0, lI.createPortal)((0, dI.jsxs)(dI.Fragment, {
        children: ["step" === (null === fI || void 0 === fI ? void 0 : fI.kind) && (0, dI.jsx)(nK, {
          card: fI,
          controller: LI,
          wide: !eI
        }), "jobs" === (null === fI || void 0 === fI ? void 0 : fI.kind) && (0, dI.jsx)(DK, {
          card: fI,
          controller: LI,
          wide: !eI
        })]
      }), SI)
    }

    function nK(II) {
      let {
        card: LI,
        controller: eI,
        wide: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), {
        isTouchScreen: aI
      } = (0, nI.n)(["isTouchScreen"]), KI = XI(`greenvilleGame:${LI.lineKey}${LI.byDevice&&aI?"Touch":""}`, {
        count: (0, IL.i)(LI.count),
        goal: (0, IL.i)(LI.goal),
        target: LI.target && XI(LI.target.labelKey)
      }), SI = LI.goal > 0, fI = LI.skippable ? () => {
        eI.skip(LI.owner)
      } : null, GI = MK(), uI = mK(eI, vK(LI), "go" === LI.action ? eI.go : null, fI, GI.compact), yI = "go" === LI.action && (0, dI.jsxs)(CL.k, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: eI.go,
        children: [XI("greenvilleGame:tutGo"), uI && (0, dI.jsx)(UK, {
          keyCode: "KeyY"
        })]
      });
      return (0, dI.jsx)(NK, {
        wide: AI,
        fold: GI,
        heading: (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: KI
          }), SI && (0, dI.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, IL.i)(Math.min(LI.count, LI.goal)), "/", (0, IL.i)(LI.goal)]
          })]
        }),
        compactAction: yI,
        body: SI && (0, dI.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, dI.jsx)("span", {
            style: {
              width: `${Math.min(100,100*LI.count/LI.goal)}%`
            }
          })
        }),
        actions: (yI || fI) && (0, dI.jsxs)(dI.Fragment, {
          children: [yI, fI && (0, dI.jsx)(OK, {
            owner: LI.owner,
            skip: fI,
            showKey: uI
          })]
        })
      })
    }

    function DK(II) {
      let {
        card: LI,
        controller: eI,
        wide: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)(), aI = () => {
        eI.skip("guide")
      }, KI = MK(), SI = mK(eI, vK(LI), null, aI, KI.compact);
      return (0, dI.jsx)(NK, {
        wide: AI,
        fold: KI,
        jobs: !0,
        heading: (0, dI.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: XI("greenvilleGame:tutJobsTitle")
        }),
        body: (0, dI.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: LI.places.map((II => (0, dI.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, dI.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, dI.jsx)(JI.b, {
                itemName: nA[sK[II]],
                amount: 0
              })
            }), (0, dI.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: OA(XI, II)
            }), (0, dI.jsx)(CL.k, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                eI.goTo(II)
              },
              children: XI("greenvilleGame:tutGo")
            })]
          }, II)))
        }),
        actions: (0, dI.jsx)(OK, {
          owner: "guide",
          skip: aI,
          showKey: SI
        })
      })
    }

    function OK(II) {
      let {
        owner: LI,
        skip: eI,
        showKey: AI
      } = II;
      const {
        t: XI
      } = (0, OI.C)();
      return (0, dI.jsxs)(CL.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: eI,
        children: [XI("guide" === LI ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), AI && (0, dI.jsx)(UK, {
          keyCode: "KeyX"
        })]
      })
    }

    function MK() {
      const II = (0, zK.h)(),
        [LI, eI] = (0, XI.useState)(!1);
      return {
        phone: II,
        expanded: LI,
        setExpanded: eI,
        compact: II && !LI
      }
    }

    function NK(II) {
      let {
        wide: LI,
        fold: {
          phone: eI,
          expanded: AI,
          setExpanded: XI,
          compact: aI
        },
        jobs: KI = !1,
        heading: SI,
        compactAction: fI,
        body: GI,
        actions: uI
      } = II;
      return (0, dI.jsxs)(eL.b, {
        level: 3,
        surface: "hud",
        className: vI()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: LI,
          Jobs: KI,
          Compact: aI
        }),
        children: [(0, dI.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, dI.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [eI && (0, dI.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": AI,
              ...(0, Ca.c)((() => {
                XI(!AI)
              }), "pointerup"),
              children: [SI, (0, dI.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: AI ? "\u25b4" : "\u25be"
              })]
            }), !eI && SI, aI && fI]
          }), !aI && GI]
        }), !aI && uI && (0, dI.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: uI
        })]
      })
    }

    function ZK(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(GK, null), (0, hI.m)(bX, null);
      const {
        isTouchScreen: eI
      } = (0, nI.n)(["isTouchScreen"]), {
        t: AI
      } = (0, OI.C)(), XI = LI.getTarget(), aI = LI.getShownHome();
      return null === XI && null === aI ? null : (0, dI.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== XI && (0, dI.jsx)(cX, {
          bind: LI.markers.bindMarker(uK),
          look: "house",
          label: AI(XI.labelKey),
          extra: eI && (0, dI.jsx)(dL.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, dI.jsx)(dL.d, {
            name: "flag"
          })
        }), null !== aI && (0, dI.jsx)(cX, {
          bind: LI.markers.bindMarker(yK),
          look: "house",
          label: AI("greenvilleGame:tutMarkHome"),
          children: (0, dI.jsx)(dL.d, {
            name: "house"
          })
        })]
      })
    }
    var jK = eI(65925),
      QK = eI(65933);
    class iK {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.muffle = eI, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), II.preloadSounds(["thunderRain"])
      }
      strike(II, LI, eI) {
        const AI = this.api.getCameraPosition(),
          XI = Math.hypot(AI[0] - II, AI[2] - LI);
        if (XI > 160) return;
        if ("underground" !== this.muffle()) {
          var aI;
          const II = .55 * (1 - .6 * XI / 160) * (eI ? .35 : 1);
          null === (aI = this.flashAnimation) || void 0 === aI || aI.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: II,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const KI = setTimeout((() => {
          this.thunders.delete(KI), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - XI / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), XI / 60 * 1e3);
        this.thunders.add(KI)
      }
      dispose() {
        var II;
        null === (II = this.flashAnimation) || void 0 === II || II.cancel(), this.flash.remove();
        for (const LI of this.thunders) clearTimeout(LI);
        this.thunders.clear()
      }
    }
    const VK = {
        rain: {
          style: QK.d,
          rate: .6
        },
        storm: {
          style: QK.d,
          rate: 1
        },
        snow: {
          style: {
            ...QK.h,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      EK = "greenvilleWeatherView";
    class xK {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.name = eI, this.sound = null, II.preloadSounds([eI])
      }
      set(II, LI) {
        0 === II ? this.stop() : this.sound ? this.sound.setRelativeVolume(II).setMuffle(LI) : this.sound = this.api.playSound(this.localPlayerId, this.name, II, 1, void 0, !0).setMuffle(LI)
      }
      stop() {
        var II;
        null === (II = this.sound) || void 0 === II || II.stop(), this.sound = null
      }
    }
    class YK {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.publishWeather = eI, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new iK(II, LI, (() => this.muffle())), this.rain = new xK(II, LI, "rainLoop"), this.roofPatter = new xK(II, LI, "rainOnRoofLoop"), II.prepareSoundMuffle("underground")
      }
      Ry(II) {
        if ("weather" === II[0]) this.weather = II[1], this.publishWeather(this.weather);
        else if ("lightning" === II[0]) {
          var LI, eI;
          this.lightning.strike(II[1], II[2], null !== (LI = null === (eI = this.precipitation) || void 0 === eI ? void 0 : eI.isRoofed()) && void 0 !== LI && LI)
        } else this.inCabin = II[1]
      }
      getWeather() {
        return this.weather
      }
      frame(II, LI) {
        this.inSewers = LI;
        const eI = performance.now(),
          AI = 0 === this.lastMs ? 0 : Math.min(eI - this.lastMs, 250);
        if (this.lastMs = eI, this.shown !== this.weather && 0 === this.strength) {
          var XI, aI;
          this.shown = this.weather;
          const II = null === (XI = VK[this.shown]) || void 0 === XI ? void 0 : XI.style;
          var KI;
          if (II && II !== (null === (aI = this.precipitation) || void 0 === aI ? void 0 : aI.style)) null === (KI = this.precipitation) || void 0 === KI || KI.dispose(), this.precipitation = new jK.e(this.api, II)
        }
        const SI = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = SI > this.strength ? Math.min(SI, this.strength + AI / 2e4) : Math.max(SI, this.strength - AI / 2e4);
        const fI = VK[this.shown];
        fI && this.precipitation.onAfterRender(II, this.strength * fI.rate);
        const GI = (null === fI || void 0 === fI ? void 0 : fI.style) === QK.d ? this.strength * fI.rate : 0;
        this.rain.set(.35 * GI, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * GI : 0, null)
      }
      dispose() {
        var II;
        null === (II = this.precipitation) || void 0 === II || II.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const rK = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      RK = {
        clear: rK,
        rain: {
          ...rK,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...rK,
          deliveryGold: 1.5
        },
        snow: {
          ...rK,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...rK,
          smugglerPrice: .75
        }
      },
      qK = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function tK(II) {
      let {
        controller: LI
      } = II;
      (0, hI.m)(EK, null);
      const {
        t: eI
      } = (0, OI.C)(), AI = LI ? LI.getWeather() : "clear";
      if ("clear" === AI) return null;
      const {
        modifier: XI,
        icon: aI,
        nameKey: KI,
        perkKey: SI,
        perk: fI
      } = qK[AI], GI = eI(SI, {
        percent: Math.round(100 * Math.abs(RK[AI][fI] - 1))
      });
      return (0, dI.jsx)(cI.h, {
        placement: "statBars",
        children: (0, dI.jsxs)("div", {
          className: vI()("GreenvilleWeatherChip", XI),
          role: "img",
          "aria-label": `${eI(KI)}: ${GI}`,
          children: [(0, dI.jsx)(dL.d, {
            name: aI,
            className: "GreenvilleWeatherChipIcon"
          }), (0, dI.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: GI
          })]
        })
      })
    }
    const gK = function(II, LI, eI, AI) {
      let uI, {
        localPlayerId: HI
      } = AI;
      const vI = new VA((II => {
          aI.i.zy(iA, II)
        })),
        cI = new TI((II => {
          aI.i.zy(yI, II)
        }), vI.holdFor),
        JI = {
          onGain: () => {
            uI.playSound(HI, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (II, LI) => {
            uI.playSound(HI, "pickUp", .3, 1 + .5 * II / Math.max(1, LI - 1))
          }
        },
        BI = [],
        hI = {
          open: II => {
            for (const LI of BI) LI !== II && LI.onMenuClosed();
            (0, fI.x)()
          },
          close: fI.m,
          dismiss: fI.o
        },
        pI = new de((II => {
          aI.i.zy(pe, II)
        }), hI, ((II, LI) => {
          uI.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: II,
            greenvilleOreSellRequestId: LI
          })
        })),
        zI = new zL((II => {
          aI.i.zy(hL, II)
        }), hI, ((II, LI) => {
          uI.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: II,
            greenvilleDemolitionPickRequestId: LI
          })
        })),
        dI = new xL((II => {
          aI.i.zy(VL, II)
        }), hI, ((II, LI) => {
          uI.sendMessageToServer("greenvilleGaragePick", {
            garageCar: II,
            greenvilleGaragePickRequestId: LI
          })
        })),
        CI = new bA((II => {
          aI.i.zy(tA, II)
        })),
        wI = new yA((II => {
          aI.i.zy(GA, II)
        }), (II => {
          aI.i.zy(uA, II)
        })),
        mI = new Ia(function(II) {
          return "profIsland" === II ? Wa : sa
        }(eI), (II => {
          aI.i.zy(PX, II)
        }), (II => {
          aI.i.zy(bX, II)
        }), (II => {
          aI.i.zy(kX, II)
        })),
        UI = new dX((II => {
          aI.i.zy(pX, II)
        }), hI, mI);
      let sI = null,
        WI = null,
        FI = null,
        lI = null;
      const nI = new oL((II => {
          aI.i.zy(bL, II)
        }), (II => {
          aI.i.zy(kL, II)
        }), hI, (II => {
          uI.sendMessageToServer("greenvilleLumberAction", II)
        })),
        DI = new Ee((II => {
          aI.i.zy(Qe, II)
        }), (II => {
          aI.i.zy(ie, II)
        }), hI, (II => {
          uI.sendMessageToServer("greenvilleFarmAction", II)
        })),
        OI = new ja((II => {
          aI.i.zy(Na, II)
        }), hI, ((II, LI, eI) => {
          uI.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: II,
            smugglerSlot: LI,
            greenvilleSmuggleRequestId: eI
          })
        }), (() => {
          (0, KI.d)(uI, HI)
        }));
      BI.push(pI, zI, dI, nI, DI, OI, UI);
      let MI = null,
        NI = null,
        ZI = null;
      return {
        onCreate: II => {
          uI = II, mI.start(II), sI = new hX(CI), WI = new uX(II, CI), lI = eI ? null : new YK(II, HI, (II => {
            aI.i.zy(EK, II)
          })), FI = new cK(new GI.c(BX, "greenvilleGame:marketDistance"), (II => {
            aI.i.zy(GK, II)
          }), (LI => {
            II.sendMessageToServer("greenvilleTutorialAction", LI)
          }), vI.celebrate, mI), MI = (0, fI.I)((0, XI.createElement)(XI.Fragment, null, (0, XI.createElement)(XK, {
            controller: wI,
            nav: mI
          }), (0, XI.createElement)(PI, {
            controller: cI
          }), (0, XI.createElement)(rA, {
            controller: vI
          }), (0, XI.createElement)(HX, {
            market: CI,
            markers: sI
          }), (0, XI.createElement)(ZK, {
            controller: FI
          }), (0, XI.createElement)(hK, {
            controller: FI
          }), (0, XI.createElement)(IX, {
            controller: CI
          }), (0, XI.createElement)(lK, {
            controller: FI
          }), (0, XI.createElement)(na, {
            controller: wI
          }), (0, XI.createElement)(tK, {
            controller: lI
          }), (0, XI.createElement)(MA, {
            controller: wI
          }, (0, XI.createElement)(FK), (0, XI.createElement)(wa, {
            controller: mI,
            onOpen: UI.open
          }), (0, XI.createElement)(uL, {
            sounds: JI
          }), (0, XI.createElement)(fA, {
            controller: DI
          }), (0, XI.createElement)(eX, {
            controller: CI
          }), (0, XI.createElement)(he, {
            controller: nI
          })), (0, XI.createElement)(Oa, {
            controller: wI
          })), {
            content: (0, XI.createElement)(XI.Fragment, null, (0, XI.createElement)(Ue, {
              controller: pI
            }), (0, XI.createElement)(iL, {
              controller: zI
            }), (0, XI.createElement)(RL, {
              controller: dI
            }), (0, XI.createElement)(Be, {
              controller: nI
            }), (0, XI.createElement)(KA, {
              controller: DI
            }), (0, XI.createElement)(qa, {
              controller: OI
            }), (0, XI.createElement)(za, {
              controller: UI,
              nav: mI
            })),
            onClose: () => {
              for (const II of BI) II.onMenuClosed()
            }
          }), NI = (0, fI.G)(UI.open), ZI = (0, SI.r)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: UI.open
          })
        },
        onClose: () => {
          var II;
          MI(), NI(), ZI(), mI.dispose(), vI.dispose(), cI.dispose(), pI.dropPresses(), zI.dropPresses(), dI.dropPresses(), sI.waypoints.dispose(), WI.dispose(), nI.dropPresses(), DI.dropPresses(), FI.dispose(), OI.dropPresses(), null === (II = lI) || void 0 === II || II.dispose()
        },
        onAfterRender: (II, LI) => {
          var eI;
          const AI = uI.getPositionView(HI);
          sI.frame(LI, AI), WI.frame(), FI.frame(LI, AI), mI.frame(LI, AI, uI.isLocalPlayerInVehicle()), null === (eI = lI) || void 0 === eI || eI.frame(LI.cameraPosition, mI.isInSewers())
        },
        onReceivedMessageFromServer: (II, LI) => {
          "greenvilleBackpack" === II ? cI.Ry(LI) : "greenvilleOreBuyer" === II ? pI.Ry(LI) : "greenvilleLumberMill" === II ? nI.Ry(LI) : "greenvilleDemolition" === II ? zI.Ry(LI) : "greenvilleGarage" === II ? dI.Ry(LI) : "greenvilleFarmBoard" === II ? DI.Ry(LI) : "greenvilleSmuggler" === II ? OI.Ry(LI) : "greenvilleMarket" === II ? CI.Ry(LI) : "greenvilleHud" === II ? wI.Ry(LI) : "greenvilleLevelUp" === II ? vI.Ry(LI) : "greenvillePlots" === II ? mI.Ry(LI) : "greenvilleMapMarkers" === II ? mI.receiveMarkers(LI) : "greenvilleTutorial" === II ? FI.Ry(LI) : "greenvilleWeather" === II && lI.Ry(LI)
        }
      }
    }
  },
  65852: (II, LI, eI) => {
    function AI(II) {
      return document.querySelector(`.HotBar [data-inven-idx="${II}"]`)
    }
    eI.d(LI, {
      b: () => AI
    })
  },
  65562: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => SI,
      l: () => KI
    });
    var AI = eI(1126);
    const XI = "(max-height: 420px), (max-width: 650px)";

    function aI() {
      return (0, AI.e)(XI)
    }

    function KI(II) {
      return (0, AI.h)(XI, II)
    }

    function SI() {
      return (0, AI.f)(XI)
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
  43259: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => KI
    });
    var AI = eI(9539);
    const XI = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      aI = [150, 150, 150],
      KI = -2147483648;
    class SI {
      constructor(II) {
        this.averages = II, this.byId = new Map
      }
      get(II) {
        var LI, eI, KI, SI, fI;
        const GI = this.byId.get(II);
        if (void 0 !== GI) return GI;
        const uI = null !== (LI = null === (eI = AI.j[II]) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : "",
          yI = uI.split("|")[0],
          TI = null !== (KI = this.averages[uI]) && void 0 !== KI ? KI : this.averages[yI],
          HI = null !== (SI = null !== (fI = null === TI || void 0 === TI ? void 0 : TI[0]) && void 0 !== fI ? fI : XI[yI]) && void 0 !== SI ? SI : 0 === (null === TI || void 0 === TI ? void 0 : TI.length) ? null : aI;
        return this.byId.set(II, HI), HI
      }
      getDrawnIds() {
        const II = new Uint8Array(65536);
        for (let LI = 1; LI < 65536; LI++) void 0 !== AI.j[LI] && null !== this.get(LI) && (II[LI] = 1);
        return II
      }
      drawPixel(II, LI, eI, AI, XI, aI) {
        const SI = function(II, LI, eI) {
            const AI = II - LI + (II - eI);
            return Math.max(.65, Math.min(1.2, .97 + .055 * AI))
          }(AI, XI === KI ? AI : XI, aI === KI ? AI : aI),
          fI = this.get(eI);
        II[LI] = fI[0] * SI, II[LI + 1] = fI[1] * SI, II[LI + 2] = fI[2] * SI, II[LI + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);