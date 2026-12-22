export const id = 22;
export const ids = [22];
export const modules = {
  42498: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    const EF = [{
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

    function VF(FF, LF, yF) {
      const VF = Math.abs(FF - LF),
        UF = Date.now() - yF;
      for (const ZF of EF)
        if (FF < ZF.maxDist) return VF >= ZF.hardUpdateDist || UF > ZF.timeBetweenSoftChecks && VF >= ZF.softUpdateDist;
      return !1
    }
  },
  43380: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(43385);
    async function VF() {
      const {
        averageColors: FF
      } = await yF.e(9).then((() => yF(39554)));
      return new EF.c(FF)
    }
  },
  65687: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF
    });
    var EF = yF(42498),
      VF = yF(1469),
      UF = yF(1516),
      ZF = yF(65466),
      pF = yF(65696);
    class uF {
      constructor(FF, LF) {
        var yF;
        this.classes = FF, this.distanceKey = LF, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.yJ = !1, this.YG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.YG), null === (yF = window.visualViewport) || void 0 === yF || yF.addEventListener("resize", this.YG)
      }
      bindMarker(FF) {
        const LF = this.refs.get(FF);
        if (LF) return LF;
        const yF = LF => {
          var EF;
          null === (EF = this.markers.get(FF)) || void 0 === EF || EF.stopObserving(), this.markers.delete(FF), LF && !this.yJ ? (this.markers.set(FF, this.mount(LF)), this.refs.set(FF, yF)) : this.refs.delete(FF)
        };
        return this.refs.set(FF, yF), yF
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(FF) {
        this.render = FF
      }
      update(FF, LF, yF, EF, VF) {
        const UF = this.markers.get(FF);
        UF && (UF.target ??= [0, 0, 0], UF.target[0] = LF, UF.target[1] = yF, UF.target[2] = EF, this.place(UF), this.qE(UF, VF && Math.hypot(LF - VF[0], yF - VF[1], EF - VF[2])))
      }
      toggleClass(FF, LF, yF) {
        var EF;
        null === (EF = this.markers.get(FF)) || void 0 === EF || EF.root.classList.toggle(LF, yF)
      }
      dispose() {
        var FF;
        this.yJ = !0, window.removeEventListener("resize", this.YG), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.YG);
        for (const LF of this.markers.values()) LF.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(FF) {
        const {
          render: LF,
          viewport: yF
        } = this;
        if (!LF || !FF.target) return;
        const EF = (50 - LF.screenBandPct.y) / 100 * yF.height,
          VF = {
            x: FF.halfSize.width + 8,
            top: FF.halfSize.height + 8,
            bottom: FF.halfSize.height + FF.labelsBelow + EF
          },
          UF = LF.projectWorldPosToViewport(FF.target),
          uF = null !== UF && void 0 !== UF ? UF : LF.projectWorldPosToScreenPos(FF.target),
          HF = (0, pF.d)({
            x: uF.x,
            y: uF.y,
            text: UF
          }, VF, yF);
        (0, ZF.b)(FF.root, Math.round(100 * HF.x) / 100, Math.round(100 * HF.y) / 100)
      }
      qE(FF, LF) {
        if (null === LF) return void(null !== FF.metres && (FF.metres = null, FF.distance.textContent = ""));
        const yF = Date.now();
        (null === FF.metres || (0, EF.c)(LF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(LF), FF.metresShownAt = yF, FF.distance.textContent = (0, VF.A)(UF.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(FF.metres)
        }))
      }
      mount(FF) {
        const LF = {
            root: FF,
            distance: FF.querySelector(`.${this.classes.distance}`),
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
          yF = FF.querySelector(`.${this.classes.labels}`),
          EF = new ResizeObserver((() => {
            LF.halfSize = {
              width: Math.max(FF.offsetWidth, yF.offsetWidth) / 2,
              height: FF.offsetHeight / 2
            }, LF.labelsBelow = yF.offsetTop + yF.offsetHeight - FF.offsetHeight, this.place(LF)
          }));
        return EF.observe(FF, {
          box: "border-box"
        }), EF.observe(yF, {
          box: "border-box"
        }), LF.stopObserving = () => {
          EF.disconnect()
        }, LF
      }
    }
  },
  65283: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      f: () => ZF,
      j: () => pF,
      l: () => HF,
      m: () => rF,
      q: () => AF,
      r: () => NF
    });
    const EF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      VF = [0, 1, 2, 0, 2, 3],
      UF = [4, 5];

    function ZF(FF, LF, yF, EF, VF) {
      for (let ZF = 0; ZF < 6; ZF++) UF.includes(ZF) === VF && CF(FF, LF, yF, EF, ZF)
    }

    function pF(FF, LF, yF, EF) {
      for (let VF = 0; VF < 6; VF++) CF(FF, LF, yF, EF, VF)
    }

    function uF(FF, LF, yF, EF, VF) {
      for (let UF = 0; UF < 3; UF++) {
        const [ZF, uF] = [(UF + 1) % 3, (UF + 2) % 3];
        for (const HF of [-1, 1])
          for (const NF of [-1, 1]) {
            const rF = [yF[0], yF[1], yF[2]];
            rF[ZF] += HF * EF[ZF] / 2, rF[uF] += NF * EF[uF] / 2;
            const AF = [VF, VF, VF];
            AF[UF] = EF[UF] + VF, pF(FF, LF, rF, AF)
          }
      }
    }

    function HF(FF, LF, yF, UF, ZF) {
      for (let pF = 0; pF < 6; pF++)
        for (const uF of [0, 1]) {
          const [HF, NF, rF] = [uF + 2, uF + 1, (uF + 3) % 4], AF = FF.length / 3;
          for (const [LF, VF] of [
              [uF, NF],
              [HF, NF],
              [HF, rF],
              [uF, rF]
            ])
            for (let uF = 0; uF < 3; uF++) {
              const HF = EF[3 * (4 * pF + LF) + uF],
                NF = EF[3 * (4 * pF + VF) + uF];
              FF.push((HF + (NF - HF) * ZF) * UF / 2 + yF[uF])
            }
          for (const FF of VF) LF.push(AF + FF)
        }
    }

    function NF(FF, LF, yF) {
      const EF = [LF[0] - FF[0], LF[1] - FF[1], LF[2] - FF[2]],
        VF = [(FF[0] + LF[0]) / 2, (FF[1] + LF[1]) / 2, (FF[2] + LF[2]) / 2],
        UF = [];
      for (let ZF = 0; ZF < 3; ZF++) {
        const pF = (ZF + 1) % 3,
          uF = (ZF + 2) % 3;
        for (const HF of [FF[pF], LF[pF]])
          for (const NF of [FF[uF], LF[uF]]) {
            const FF = [0, 0, 0],
              LF = [yF, yF, yF];
            FF[ZF] = VF[ZF], LF[ZF] = EF[ZF] + yF, FF[pF] = HF, FF[uF] = NF, UF.push([FF, LF])
          }
      }
      return UF
    }

    function rF(FF, LF, yF) {
      const EF = LF[0][0],
        VF = [],
        UF = [];
      for (const [ZF, uF] of LF) pF(VF, UF, [ZF[0] - EF[0], ZF[1] - EF[1], ZF[2] - EF[2]], uF);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function AF(FF, LF, yF, EF) {
      const VF = [],
        UF = [];
      for (const [ZF, uF, HF, NF, rF, AF] of LF) pF(VF, UF, [NF + .5, rF + .5, AF + .5], [ZF, uF, HF]);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function CF(FF, LF, yF, UF, ZF) {
      let [pF, uF, HF] = yF, [NF, rF, AF] = UF;
      const CF = FF.length / 3;
      for (let VF = 4 * ZF; VF < 4 * ZF + 4; VF++) FF.push(EF[3 * VF] * NF / 2 + pF, EF[3 * VF + 1] * rF / 2 + uF, EF[3 * VF + 2] * AF / 2 + HF);
      for (const EF of VF) LF.push(CF + EF)
    }
  },
  65453: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      i: () => pF
    });
    var EF = yF(439),
      VF = yF(39312),
      UF = yF(6283);

    function ZF(FF) {
      const LF = (0, UF.e)(FF);
      return (0, EF.Gb)(FF, void 0 === LF ? void 0 : (0, VF.displayNameOf)(LF))
    }

    function pF(FF, LF) {
      return FF(ZF(LF))
    }
  },
  65709: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => YZ
    });
    const EF = ["market", "demolition", "mining", "woodcutting", "farming"];
    var VF = yF(70),
      UF = yF(22),
      ZF = yF(65712),
      pF = yF(4271),
      uF = yF(4263),
      HF = yF(65687),
      NF = yF(4492);
    const rF = "greenvilleBackpackView";
    class AF {
      constructor(FF, LF) {
        this.Hr = FF, this.onCentredBurst = LF, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Ir(FF) {
        if ("hide" === FF[0]) this.view = null;
        else if ("show" === FF[0]) {
          var LF, yF;
          const [, EF, VF, UF, ZF] = FF;
          this.view = {
            bag: EF,
            capacity: VF,
            shardsPerItem: UF,
            pile: ZF.flatMap((FF => {
              let [LF, yF] = FF;
              return Array(yF).fill(LF)
            })),
            total: ZF.reduce(((FF, LF) => {
              let [, yF] = LF;
              return FF + yF
            }), 0),
            contents: ZF,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (LF = null === (yF = this.view) || void 0 === yF ? void 0 : yF.unload) && void 0 !== LF ? LF : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${FF[0]} with no backpack shown`);
          if ("unload" === FF[0]) {
            const LF = this.view.total >= this.view.capacity && !(0, NF.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: FF[1],
                bursting: LF
              }
            }, LF && this.startBurst()
          } else {
            var EF, VF;
            const LF = FF[1],
              yF = this.view.contents.find((FF => {
                let [yF] = FF;
                return yF === LF
              })),
              UF = this.view.contents.filter((FF => {
                let [yF] = FF;
                return yF !== LF
              })),
              ZF = null !== (EF = null === yF || void 0 === yF ? void 0 : yF[1]) && void 0 !== EF ? EF : 0,
              pF = null !== (VF = null === yF || void 0 === yF ? void 0 : yF[2]) && void 0 !== VF ? VF : 0;
            "shard" === FF[0] ? this.view = {
              ...this.view,
              contents: [...UF, [LF, ZF, pF + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...UF, [LF, ZF + 1, 0]],
              pile: [...this.view.pile, LF],
              arrival: {
                item: LF,
                token: ++this.arrivalToken,
                fromShards: pF > 0
              }
            }
          }
        }
        this.Hr(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var FF;
          this.burstTimer = null;
          const LF = null === (FF = this.view) || void 0 === FF ? void 0 : FF.unload;
          LF && (this.view = {
            ...this.view,
            unload: {
              ...LF,
              bursting: !1
            }
          }, this.Hr(this.view))
        }), 900)
      }
    }
    var CF = yF(1302),
      JF = yF.n(CF),
      GF = yF(42453),
      eF = yF(2783),
      bF = yF(5369),
      vF = yF(1920);
    const QF = yF.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const MF = yF.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var wF = yF(1343);
    const aF = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: QF,
          front: MF
        }
      },
      RF = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      qF = (0, VF.forwardRef)((function(FF, LF) {
        let {
          bag: yF,
          contents: EF,
          pile: VF,
          capacity: UF,
          full: ZF,
          children: pF
        } = FF;
        const uF = aF[yF];
        return (0, wF.jsxs)("div", {
          ref: LF,
          className: JF()("GreenvilleBackpackBag", uF.className, {
            Full: ZF
          }),
          children: [pF, (0, wF.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: uF.back,
            alt: "",
            draggable: !1
          }), "rucksack" === yF && (0, wF.jsx)(fF, {
            contents: EF,
            capacity: UF
          }), "basket" === yF && (0, wF.jsx)(tF, {
            pile: VF
          }), null !== uF.front && (0, wF.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: uF.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function gF() {
      for (const {
          back: FF,
          front: LF
        }
        of Object.values(aF))
        for (const yF of null === LF ? [FF] : [FF, LF]) {
          const FF = new Image;
          FF.src = yF, FF.decode().catch((FF => {
            console.error("[greenville] bag art failed to load", yF, FF)
          }))
        }
    }

    function fF(FF) {
      let {
        contents: LF,
        capacity: yF
      } = FF;
      const EF = [...LF].sort(((FF, LF) => {
        let [yF] = FF, [EF] = LF;
        return yF.localeCompare(EF)
      }));
      let VF = 0;
      return (0, wF.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: EF.map((FF => {
          let [LF, EF] = FF;
          const UF = Math.min(1 - VF, EF / yF),
            ZF = (0, wF.jsx)(XF, {
              item: LF,
              below: VF,
              share: UF
            }, LF);
          return VF += UF, ZF
        }))
      })
    }

    function tF(FF) {
      let {
        pile: LF
      } = FF;
      return (0, wF.jsx)(wF.Fragment, {
        children: LF.map(((FF, LF) => {
          const [yF, EF, VF] = RF[LF];
          return (0, wF.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${yF}%`,
              top: `${EF}%`,
              rotate: `${VF}deg`
            },
            children: (0, wF.jsx)(eF.d, {
              itemName: FF,
              amount: 0
            })
          }, LF)
        }))
      })
    }
    const XF = (0, VF.memo)((function(FF) {
      let {
        item: LF,
        below: yF,
        share: EF
      } = FF;
      return (0, wF.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${yF})`,
          height: `calc(var(--rise) * ${EF} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((FF, yF) => (0, wF.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, wF.jsx)(eF.d, {
            itemName: LF,
            amount: 0
          })
        }, yF)))
      })
    }));
    var kF = yF(87),
      PF = yF(15),
      nF = yF(2605),
      IF = yF(1469);
    const DF = [{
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

    function WF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = LF.left + LF.width / 2 - (yF.left + yF.width / 2);
      return FF.animate([{
        transform: `translate(${EF}px, ${LF.bottom-yF.bottom}px) scale(${LF.width/yF.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function KF(FF) {
      let {
        view: LF,
        bursting: yF,
        leaving: EF,
        bagRef: UF,
        cornerBag: ZF,
        leftFrom: pF
      } = FF;
      const {
        t: uF
      } = (0, IF.H)(), {
        isTouchScreen: HF
      } = (0, PF.k)(["isTouchScreen"]), rF = (0, VF.useRef)(null), AF = (0, VF.useRef)(yF).current;
      return (0, VF.useLayoutEffect)((() => {
        const FF = rF.current,
          LF = AF || (0, NF.b)() ? null : WF(FF, ZF.current.getBoundingClientRect());
        return () => {
          pF.current = FF.getBoundingClientRect(), null === LF || void 0 === LF || LF.cancel()
        }
      }), [AF, ZF, pF]), (0, VF.useLayoutEffect)((() => {
        if (!yF || (0, NF.b)()) return;
        const FF = UF.current.animate(DF, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          FF.cancel()
        }
      }), [yF, UF]), (0, kF.createPortal)((0, wF.jsxs)("div", {
        className: JF()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === LF.bag,
          Bursting: yF,
          Leaving: EF
        }),
        role: "status",
        children: [(0, wF.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: uF("basket" === LF.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, wF.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, wF.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, wF.jsx)("div", {
            ref: rF,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, wF.jsx)(qF, {
              ref: UF,
              bag: LF.bag,
              contents: LF.contents,
              pile: LF.pile,
              capacity: LF.capacity,
              full: !yF
            })
          })]
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === LF.bag && uF("greenvilleGame:basketReturnClerk"), "rucksack" === LF.bag && HF && uF("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === LF.bag && !HF && (0, wF.jsxs)(wF.Fragment, {
            children: [(0, wF.jsx)(nF.c, {
              noaAction: "SpecialAction2"
            }), uF("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var cF = yF(2639),
      mF = yF(65714);
    const hF = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let zF = 1;

    function BF(FF) {
      let {
        x: LF,
        y: yF
      } = FF;
      return {
        x: Math.min(Math.max(LF, 32), window.innerWidth - 32),
        y: Math.min(Math.max(yF, 32), window.innerHeight - 32)
      }
    }

    function oF(FF) {
      let {
        unload: LF,
        from: yF
      } = FF;
      const EF = (0, bF.c)(),
        [UF, ZF] = (0, VF.useState)([]),
        [pF, uF] = (0, VF.useState)([]),
        HF = (0, VF.useRef)(null),
        rF = (0, VF.useRef)(null === LF || void 0 === LF ? void 0 : LF.token);
      (0, VF.useLayoutEffect)((() => {
        if (null !== LF && LF.token !== rF.current && (rF.current = LF.token, !EF && !(0, NF.b)())) {
          const FF = function(FF, LF) {
            const yF = Math.max(1, Math.min(4, Math.floor(14 / FF.items.length))),
              EF = [];
            for (const [UF, ZF] of FF.items) {
              const FF = Math.min(ZF, yF);
              for (let LF = 0; LF < FF; LF++) EF.push({
                item: UF,
                gain: LF === FF - 1 ? ZF : null
              })
            }
            const VF = {
              x: LF.left + LF.width / 2,
              y: LF.top + .55 * LF.height
            };
            return EF.map(((FF, yF) => {
              let {
                item: UF,
                gain: ZF
              } = FF;
              const pF = (240 * (yF + .5) / EF.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                uF = LF.height * (.6 + .35 * Math.random());
              return {
                id: zF++,
                item: UF,
                order: yF,
                from: VF,
                burstTo: BF({
                  x: VF.x + Math.cos(pF) * uF,
                  y: VF.y + Math.sin(pF) * uF
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: ZF
              }
            }))
          }(LF, yF.current.getBoundingClientRect());
          ZF((LF => [...LF, ...FF]))
        }
      }), [LF]), (0, VF.useEffect)((() => () => {
        var FF;
        null === (FF = HF.current) || void 0 === FF || FF.cancel()
      }), []);
      const AF = (0, VF.useCallback)(((FF, LF) => {
          var yF;
          null !== LF && void 0 !== LF && LF.slot && (null === (yF = HF.current) || void 0 === yF || yF.cancel(), HF.current = LF.element.animate(hF, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== LF && null !== FF.gain) {
            const yF = LF.element.getBoundingClientRect(),
              EF = {
                id: FF.id,
                item: FF.item,
                count: FF.gain,
                at: {
                  x: yF.left + yF.width / 2,
                  y: yF.top
                }
              };
            uF((FF => [...FF, EF]))
          }
          ZF((LF => LF.filter((LF => LF.id !== FF.id))))
        }), []),
        CF = (0, VF.useCallback)((FF => {
          uF((LF => LF.filter((LF => LF.id !== FF))))
        }), []);
      return (0, kF.createPortal)((0, wF.jsxs)(wF.Fragment, {
        children: [UF.map((FF => (0, wF.jsx)(SF, {
          flight: FF,
          onLanded: AF
        }, FF.id))), pF.map((FF => (0, wF.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: FF.at.x,
            top: FF.at.y
          },
          onAnimationEnd: () => {
            CF(FF.id)
          },
          children: ["+", FF.count, (0, wF.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, wF.jsx)(eF.d, {
              itemName: FF.item,
              amount: 0
            })
          })]
        }, FF.id)))]
      }), document.body)
    }

    function sF(FF, LF, yF) {
      let {
        x: EF,
        y: VF
      } = FF;
      return `translate(${EF}px, ${VF}px) scale(${LF}) rotate(${yF}deg)`
    }

    function SF(FF) {
      let {
        flight: LF,
        onLanded: yF
      } = FF;
      const EF = (0, VF.useRef)(null);
      return (0, VF.useEffect)((() => {
        const {
          from: FF,
          burstTo: VF,
          spinDeg: UF,
          order: ZF
        } = LF, pF = EF.current, uF = pF.animate([{
          transform: sF(FF, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: sF(VF, 1.3, UF),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * ZF,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let HF = null;
        return uF.onfinish = () => {
          const FF = function(FF) {
            const LF = cF.gameBridge.latest("hotbar").items.findIndex((LF => (null === LF || void 0 === LF ? void 0 : LF.name) === FF)),
              yF = -1 === LF ? null : (0, mF.c)(LF);
            if (null !== yF) return {
              element: yF,
              slot: !0
            };
            const EF = document.querySelector(".HotBar");
            return null === EF ? null : {
              element: EF,
              slot: !1
            }
          }(LF.item);
          if (null === FF) return void yF(LF, null);
          const EF = FF.element.getBoundingClientRect();
          HF = pF.animate([{
            transform: sF(VF, 1.3, UF),
            easing: "ease-out"
          }, {
            transform: sF({
              x: VF.x,
              y: VF.y - 24
            }, 1.4, 1.1 * UF),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: sF({
              x: EF.left + EF.width / 2,
              y: EF.top + EF.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * ZF,
            fill: "both"
          }), HF.onfinish = () => {
            yF(LF, FF)
          }
        }, () => {
          uF.onfinish = null, uF.cancel(), null !== HF && (HF.onfinish = null, HF.cancel())
        }
      }), [LF, yF]), (0, wF.jsx)("div", {
        ref: EF,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, wF.jsx)(eF.d, {
          itemName: LF.item,
          amount: 0
        })
      })
    }
    const lF = 1800,
      OF = [{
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
      jF = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let YF = 1;

    function xF(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(rF, null), (0, VF.useEffect)(gF, []);
      const yF = LF.getView();
      return null === yF ? null : (0, wF.jsx)(GF.f, {
        placement: "bottomLeft",
        children: (0, wF.jsx)(TF, {
          view: yF
        })
      })
    }

    function TF(FF) {
      let {
        view: LF
      } = FF;
      const yF = (0, bF.c)(),
        [EF, UF] = (0, VF.useState)([]),
        ZF = (0, VF.useRef)(null),
        pF = (0, VF.useRef)(null),
        uF = (0, VF.useRef)(null),
        HF = (0, VF.useRef)(null),
        rF = (0, VF.useRef)([]),
        AF = (0, VF.useRef)({
          arrival: LF.arrival,
          showToken: LF.showToken
        }),
        {
          arrival: CF,
          showToken: GF,
          unload: vF
        } = LF,
        QF = null !== vF && vF.bursting;
      (0, VF.useLayoutEffect)((() => {
        var FF;
        if (GF !== AF.current.showToken) UF([]);
        else if (null !== CF && CF.token !== (null === (FF = AF.current.arrival) || void 0 === FF ? void 0 : FF.token) && !(0, NF.b)()) {
          const FF = {
            id: YF++,
            item: CF.item,
            fromShards: CF.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          UF((LF => LF.length < 6 ? [...LF, FF] : LF))
        }
        AF.current = {
          arrival: CF,
          showToken: GF
        }
      }), [CF, GF]), (0, VF.useEffect)((() => () => {
        for (const FF of rF.current) FF.cancel()
      }), []);
      const MF = (0, VF.useCallback)((() => {
          for (const FF of rF.current) FF.cancel();
          rF.current = [ZF.current.animate(OF, {
            duration: 300,
            easing: "ease-out"
          }), HF.current.animate(jF, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        aF = (0, VF.useCallback)((FF => {
          UF((LF => LF.filter((LF => LF.id !== FF)))), MF()
        }), [MF]),
        RF = LF.total - EF.length,
        gF = RF >= LF.capacity,
        fF = function(FF) {
          const [LF, yF] = (0, VF.useState)(null);
          return (0, VF.useLayoutEffect)((() => {
            if (!FF) return void yF(null);
            yF("shown");
            const LF = window.setTimeout((() => {
                yF("leaving")
              }), lF),
              EF = window.setTimeout((() => {
                yF(null)
              }), 2050);
            return () => {
              window.clearTimeout(LF), window.clearTimeout(EF)
            }
          }), [FF]), LF
        }("basket" === LF.bag && gF),
        tF = !yF && ("basket" === LF.bag ? null !== fF : gF || QF);
      (0, VF.useLayoutEffect)((() => {
        const FF = uF.current;
        if (tF || null === FF) return;
        if (uF.current = null, (0, NF.b)()) return;
        const LF = WF(ZF.current, FF);
        return () => {
          LF.cancel()
        }
      }), [tF]);
      const XF = LF.contents.map((FF => {
          let [yF, VF, UF] = FF;
          const ZF = EF.filter((FF => FF.item === yF)),
            pF = ZF.some((FF => FF.fromShards));
          return [yF, VF - ZF.length, pF ? LF.shardsPerItem : UF]
        })),
        kF = XF.filter((FF => {
          let [, LF, yF] = FF;
          return LF > 0 || yF > 0
        })).reverse().slice(0, 4);
      return (0, wF.jsxs)("div", {
        className: JF()("GreenvilleBackpack", {
          Basket: "basket" === LF.bag,
          Away: tF
        }),
        children: [(0, wF.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, wF.jsx)("span", {
            ref: HF,
            className: JF()("GreenvilleBackpackTotal", {
              Full: gF
            }),
            children: RF
          }), (0, wF.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", LF.capacity]
          })]
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, wF.jsx)(qF, {
            ref: ZF,
            bag: LF.bag,
            contents: XF,
            pile: LF.pile.slice(0, LF.pile.length - EF.length),
            capacity: LF.capacity,
            full: gF,
            children: EF.map((FF => (0, wF.jsx)(dF, {
              drop: FF,
              onLanded: aF
            }, FF.id)))
          }), tF && (0, wF.jsx)(KF, {
            view: LF,
            bursting: QF,
            leaving: "leaving" === fF,
            bagRef: pF,
            cornerBag: ZF,
            leftFrom: uF
          }), (0, wF.jsx)(oF, {
            unload: vF,
            from: tF ? pF : ZF
          }), (0, wF.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: kF.length > 0 && (0, wF.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: kF.map((FF => {
                let [yF, EF, VF] = FF;
                return (0, wF.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, wF.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, wF.jsx)(eF.d, {
                      itemName: yF,
                      amount: 0
                    })
                  }), EF > 0 && (0, wF.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", EF]
                  }), VF > 0 && (0, wF.jsx)(iF, {
                    shards: VF,
                    shardsPerItem: LF.shardsPerItem
                  })]
                }, yF)
              }))
            })
          })]
        })]
      })
    }

    function iF(FF) {
      let {
        shards: LF,
        shardsPerItem: yF
      } = FF;
      return (0, wF.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: yF
        }, ((FF, yF) => (0, wF.jsx)("span", {
          className: JF()("GreenvilleBackpackShard", {
            Filled: yF < LF
          })
        }, yF)))
      })
    }

    function dF(FF) {
      let {
        drop: LF,
        onLanded: yF
      } = FF;
      const EF = (0, VF.useRef)(null);
      return (0, VF.useLayoutEffect)((() => {
        const {
          driftEm: FF,
          spinDeg: VF
        } = LF, UF = EF.current.animate([{
          transform: `translate(${FF}em, -3.2em) rotate(${VF}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*FF}em, -2.4em) rotate(${.7*VF}deg) scale(1.1)`,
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
        return UF.onfinish = () => {
          yF(LF.id)
        }, () => {
          UF.onfinish = null, UF.cancel()
        }
      }), [LF, yF]), (0, wF.jsx)("div", {
        ref: EF,
        className: "GreenvilleBackpackFalling",
        children: (0, wF.jsx)(eF.d, {
          itemName: LF.item,
          amount: 0
        })
      })
    }
    var FL = yF(9862),
      LL = yF(4224),
      yL = yF(1546),
      EL = yF(4658);
    const VL = "gold",
      UL = "Gold Coin";

    function ZL() {
      var FF, LF;
      return null !== (FF = null === (LF = (0, LL.j)("currencyAmounts")) || void 0 === LF ? void 0 : LF[VL].amount) && void 0 !== FF ? FF : 0
    }
    const pL = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      uL = [{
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
    let HL = 1;

    function NL(FF) {
      var LF;
      let {
        sounds: yF
      } = FF;
      const EF = null === (LF = (0, LL.j)("currencyAmounts")) || void 0 === LF ? void 0 : LF[VL];
      return !EF || EF.hidden ? null : (0, wF.jsx)(rL, {
        gold: EF.amount,
        sounds: yF
      })
    }

    function rL(FF) {
      let {
        gold: LF,
        sounds: yF
      } = FF;
      const EF = (0, bF.c)(),
        [UF, ZF] = (0, VF.useState)([]),
        pF = (0, VF.useRef)(null),
        uF = (0, VF.useRef)(null),
        HF = (0, VF.useRef)(null),
        rF = (0, VF.useRef)(null),
        AF = (0, VF.useRef)(LF);
      (0, VF.useLayoutEffect)((() => {
        const FF = LF - AF.current;
        if (AF.current = LF, !(FF <= 0) && (yF.onGain(), !EF && !(0, NF.b)())) {
          const LF = function(FF) {
            const LF = Math.max(1, Math.min(8, Math.floor(FF))),
              yF = Math.floor(FF / LF),
              EF = [];
            for (let VF = 0; VF < LF; VF++) {
              const UF = -Math.PI / 2 + (1 === LF ? 0 : 2.4 * (VF / (LF - 1) - .5)) + .3 * (Math.random() - .5),
                ZF = 40 + 35 * Math.random();
              EF.push({
                id: HL++,
                burst: {
                  x: Math.cos(UF) * ZF,
                  y: Math.sin(UF) * ZF
                },
                gold: VF === LF - 1 ? FF - yF * (LF - 1) : yF,
                delayMs: 45 * VF,
                step: VF,
                steps: LF
              })
            }
            return EF
          }(FF);
          ZF((FF => [...FF, ...LF.slice(0, Math.max(0, 24 - FF.length))]))
        }
      }), [LF]), (0, VF.useEffect)((() => () => {
        var FF;
        null === (FF = HF.current) || void 0 === FF || FF.cancel()
      }), []), (0, VF.useLayoutEffect)((() => () => {
        EL.d.setInFlight(VL, 0)
      }), []);
      const CF = (0, VF.useCallback)(((FF, LF) => {
          rF.current = LF, yF.onCoinLanded(FF.step, FF.steps), ZF((LF => LF.filter((LF => {
            let {
              id: yF
            } = LF;
            return yF !== FF.id
          }))))
        }), [yF]),
        JF = UF.length,
        GF = (0, VF.useRef)(JF);
      (0, VF.useEffect)((() => {
        var FF, LF;
        JF < GF.current && (null === (FF = HF.current) || void 0 === FF || FF.cancel(), HF.current = (null !== (LF = rF.current) && void 0 !== LF ? LF : pF.current).animate(0 === JF ? uL : pL, {
          duration: 0 === JF ? 380 : 160,
          easing: "ease-out"
        }));
        GF.current = JF
      }), [JF]);
      const vF = UF.reduce(((FF, LF) => FF + LF.gold), 0);
      return (0, VF.useLayoutEffect)((() => {
        EL.d.setInFlight(VL, vF)
      }), [vF]), (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(yL.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, wF.jsxs)("div", {
            ref: pF,
            className: "GreenvilleGoldPurseBody",
            children: [(0, wF.jsx)("span", {
              ref: uF,
              className: "GreenvilleGoldPurseIcon",
              children: (0, wF.jsx)(eF.d, {
                itemName: UL,
                amount: 0
              })
            }), (0, wF.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, FL.f)(Math.max(0, LF - vF))
            })]
          })
        }), (0, kF.createPortal)(UF.map((FF => (0, wF.jsx)(AL, {
          coin: FF,
          target: uF,
          onLanded: CF
        }, FF.id))), document.body)]
      })
    }

    function AL(FF) {
      let {
        coin: LF,
        target: yF,
        onLanded: EF
      } = FF;
      const UF = (0, VF.useRef)(null),
        [ZF] = (0, VF.useState)((() => EL.d.getLanding(VL))),
        [pF, uF] = (0, VF.useState)(null !== ZF);
      return (0, VF.useEffect)((() => {
        const FF = (null !== ZF && void 0 !== ZF ? ZF : yF.current).getBoundingClientRect(),
          {
            burst: VF
          } = LF,
          pF = window.innerWidth / 2,
          HF = window.innerHeight / 2,
          NF = FF.left + FF.width / 2,
          rF = FF.top + FF.height / 2,
          AF = UF.current.animate([{
            transform: `translate(${pF}px, ${HF}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${pF+.7*VF.x}px, ${HF+.7*VF.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${pF+VF.x}px, ${HF+VF.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${pF+VF.x}px, ${HF+VF.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${NF}px, ${rF}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: LF.delayMs,
            fill: "both"
          });
        let CF = AF;
        CF.onfinish = () => {
          EF(LF, ZF)
        };
        const JF = EL.d.subscribe((() => {
          var FF;
          if (null === ZF || CF !== AF || EL.d.hasLanding(VL, ZF)) return;
          const VF = yF.current.getBoundingClientRect();
          AF.commitStyles(), CF = UF.current.animate([{
            transform: `translate(${VF.left+VF.width/2}px, ${VF.top+VF.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + LF.delayMs - Number(null !== (FF = AF.currentTime) && void 0 !== FF ? FF : 0)),
            easing: "ease-in",
            fill: "both"
          }), CF.onfinish = () => {
            EF(LF, null)
          }, AF.onfinish = null, AF.cancel(), uF(!1)
        }));
        return () => {
          JF(), CF.onfinish = null, CF.cancel()
        }
      }), [LF, yF, ZF, EF]), (0, wF.jsx)("div", {
        ref: UF,
        className: JF()("GreenvilleGoldCoin", {
          IntoMenu: pF
        }),
        children: (0, wF.jsx)(eF.d, {
          itemName: UL,
          amount: 0
        })
      })
    }
    var CL = yF(45394);
    class JL {
      constructor(FF) {
        this.onTimedOut = FF, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CL.c;
        this.timer ??= setTimeout(this.onTimeout, FF)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class GL {
      constructor(FF, LF) {
        this.send = FF, this.onAnswersTimedOut = LF, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const FF = performance.now();
          for (; this.unanswered.length > 0 && FF - this.unanswered[0].sentAtMs >= CL.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new JL(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((FF => {
          let {
            request: LF
          } = FF;
          return LF
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(FF) {
        const LF = this.nextId++;
        this.unanswered.push({
          request: FF,
          id: LF,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(FF, LF)
      }
      takeAnswer(FF) {
        const LF = this.unanswered.findIndex((LF => LF.id === FF));
        if (-1 === LF) return null;
        const {
          request: yF
        } = this.unanswered[LF];
        return this.unanswered.splice(0, LF + 1), this.waitForOldest(), yF
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + CL.c - performance.now()))
      }
    }
    class eL {
      constructor(FF, LF, yF) {
        this.confirmed = FF, this.send = LF, this.onAnswersTimedOut = yF, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new JL(this.onAnswerTimeout)
      }
      confirm(FF) {
        this.confirmed = FF
      }
      getLastPending() {
        var FF, LF;
        return null !== (FF = this.held) && void 0 !== FF ? FF : null === (LF = this.sent) || void 0 === LF ? void 0 : LF.EJ
      }
      getLatest() {
        var FF;
        return null !== (FF = this.getLastPending()) && void 0 !== FF ? FF : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(FF) {
        void 0 === this.sent ? this.sendPick(FF) : this.held = FF
      }
      takeAnswer(FF, LF) {
        var yF;
        this.confirmed = LF, FF === (null === (yF = this.sent) || void 0 === yF ? void 0 : yF.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(FF) {
        this.sent = {
          EJ: FF,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(FF, this.sent.id)
      }
      sendHeld() {
        const FF = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== FF && FF !== this.confirmed && (this.sendPick(FF), !0)
      }
    }
    class bL {
      constructor(FF, LF, yF) {
        this.closed = FF, this.Hr = LF, this.menu = yF, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = FF
      }
      getView() {
        return this.view
      }
      show(FF) {
        this.set(FF), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(FF) {
        this.view = FF, this.Hr(FF)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const vL = "greenvilleDepotView",
      QL = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class ML extends bL {
      constructor(FF, LF, yF) {
        super(QL, FF, LF), this.picks = void 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.EJ = FF => {
          const LF = this.getView();
          FF !== LF.picked && (this.picks.push(FF), this.set({
            ...LF,
            picked: FF,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            picked: this.picks.getLatest()
          })
        }, this.picks = new eL(0, yF, this.onAnswersTimedOut)
      }
      Ir(FF) {
        if ("openDepot" === FF[0]) {
          const LF = FF[4];
          null !== LF && this.picks.takeAnswer(LF, FF[2]);
          const yF = this.getView();
          if (null !== LF && !yF.open) return;
          this.picks.confirm(FF[2]);
          const EF = this.picks.getLatest(),
            VF = !yF.open;
          this.show({
            open: !0,
            explosives: FF[1],
            picked: EF,
            selected: VF ? EF : yF.selected,
            level: FF[3],
            line: VF ? "demolitionDepotIntro" : yF.line
          })
        } else "closeDepot" !== FF[0] && "hide" !== FF[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var wL = yF(1824),
      aL = yF(1936),
      RL = yF(39312),
      qL = yF(6283),
      gL = yF(2597),
      fL = yF(6983);

    function tL(FF) {
      var LF;
      let {
        item: yF,
        className: EF
      } = FF;
      return (0, wF.jsx)(gL.b, {
        className: EF,
        text: null !== (LF = (0, RL.displayNameOf)((0, qL.e)(yF))) && void 0 !== LF ? LF : yF
      })
    }

    function XL(FF) {
      let {
        item: LF
      } = FF;
      return (0, wF.jsx)(eF.d, {
        itemName: LF,
        amount: 0
      })
    }

    function kL(FF) {
      let {
        open: LF,
        onDismiss: yF,
        title: EF,
        className: VF,
        headerExtra: UF,
        tabs: ZF,
        status: pF,
        children: uF
      } = FF;
      const HF = `${VF}Title`;
      return (0, wF.jsx)(fL.c, {
        show: LF,
        close: yF,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, wF.jsxs)("section", {
          className: JF()("GreenvilleBoard", VF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": HF,
          children: [(0, wF.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, wF.jsx)("h2", {
              id: HF,
              className: "VisuallyHidden",
              children: EF
            }), UF, (0, wF.jsx)(aL.h, {
              onClick: yF
            })]
          }), ZF, (0, wF.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: uF
          }), pF && (0, wF.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: pF.speaker
            }), pF.line]
          })]
        })
      })
    }

    function PL(FF) {
      let {
        tabs: LF,
        selected: yF,
        onSelect: EF
      } = FF;
      return (0, wF.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: LF.map((FF => {
          const LF = FF.id === yF;
          return (0, wF.jsxs)("button", {
            type: "button",
            className: JF()("GreenvilleBoardTab", {
              Selected: LF
            }),
            "aria-pressed": LF,
            "data-pad-tab": !0,
            "data-pad-selected": LF ? "true" : void 0,
            onClick: () => {
              EF(FF.id)
            },
            children: [FF.label, FF.badge]
          }, FF.id)
        }))
      })
    }

    function nL(FF) {
      let {
        className: LF,
        roomy: yF = !1,
        children: EF
      } = FF;
      return (0, wF.jsx)("div", {
        className: JF()("GreenvilleBoardTiles", LF, {
          Roomy: yF
        }),
        style: yF ? {
          "--tile-columns": (UF = VF.Children.count(EF), UF <= 3 ? UF : Math.min(4, Math.ceil(UF / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: EF
      });
      var UF
    }

    function IL(FF) {
      let {
        icon: LF,
        name: yF,
        selected: EF,
        locked: VF = !1,
        className: UF,
        onSelect: ZF,
        children: pF
      } = FF;
      return (0, wF.jsxs)("button", {
        type: "button",
        className: JF()("GreenvilleBoardTile", UF, {
          Selected: EF,
          Locked: VF
        }),
        "aria-pressed": EF,
        "data-pad-default-focus": EF || void 0,
        onClick: ZF,
        children: [(0, wF.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: LF
        }), (0, wF.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: yF
        }), pF]
      })
    }

    function DL(FF) {
      let {
        icon: LF,
        name: yF,
        badges: EF,
        children: VF
      } = FF;
      return (0, wF.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, wF.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, wF.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: LF
            })
          }), (0, wF.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, wF.jsx)("h3", {
              children: yF
            }), EF && (0, wF.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: EF
            })]
          })]
        }), VF]
      })
    }

    function WL(FF) {
      let {
        level: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return (0, wF.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, wF.jsx)(wL.b, {
          name: "lock"
        }), yF("greenvilleGame:boardLevelBadge", {
          level: LF
        })]
      })
    }

    function KL() {
      const {
        t: FF
      } = (0, IF.H)();
      return (0, wF.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: FF("greenvilleGame:demolitionDepotPicked")
      })
    }

    function cL(FF) {
      let {
        line: LF,
        picked: yF,
        level: EF
      } = FF;
      const VF = LF[3];
      return (0, wF.jsxs)(wF.Fragment, {
        children: [yF && (0, wF.jsx)(KL, {}), VF > EF && (0, wF.jsx)(WL, {
          level: VF
        })]
      })
    }

    function mL(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), VF = LF.selected, UF = LF.explosives[VF], [ZF, pF, uF, HF, NF] = UF, rF = VF === LF.picked, AF = HF > LF.level;
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(XL, {
          item: ZF
        }),
        name: EF(`greenvilleGame:${pF}`),
        badges: AF && (0, wF.jsx)(WL, {
          level: HF
        }),
        children: [(0, wF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: EF(`greenvilleGame:${uF}`)
        }), (0, wF.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: EF("greenvilleGame:demolitionDepotMaxLive", {
            count: NF
          })
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [rF && (0, wF.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: EF("greenvilleGame:demolitionDepotPicked")
          }), !rF && (0, wF.jsx)(aL.d, {
            disabled: AF,
            onClick: () => {
              yF.EJ(VF)
            },
            children: EF("greenvilleGame:demolitionDepotLoad")
          }), AF && (0, wF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EF("greenvilleGame:demolitionDepotLocked", {
              level: HF
            })
          })]
        })]
      })
    }

    function hL(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, vF.g)(vL, LF.getView()),
        {
          t: EF
        } = (0, IF.H)();
      return 0 === yF.explosives.length ? null : (0, wF.jsxs)(kL, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, wF.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: EF("greenvilleGame:demolitionDepotLevel", {
            level: yF.level
          })
        }),
        status: {
          speaker: EF("greenvilleGame:demolitionGrubnikName"),
          line: EF(`greenvilleGame:${yF.line}`)
        },
        children: [(0, wF.jsx)(nL, {
          roomy: !0,
          children: yF.explosives.map(((FF, VF) => {
            const [UF, ZF, pF, uF, HF] = FF;
            return (0, wF.jsxs)(IL, {
              icon: (0, wF.jsx)(XL, {
                item: UF
              }),
              name: EF(`greenvilleGame:${ZF}`),
              selected: VF === yF.selected,
              locked: uF > yF.level,
              className: JF()("GreenvilleDepotCrate", {
                Picked: VF === yF.picked
              }),
              onSelect: () => {
                LF.select(VF)
              },
              children: [(0, wF.jsx)(cL, {
                line: FF,
                picked: VF === yF.picked,
                level: yF.level
              }), (0, wF.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: EF("greenvilleGame:demolitionDepotMaxLive", {
                  count: HF
                })
              }), (0, wF.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: EF(`greenvilleGame:${pF}`)
              })]
            }, UF)
          }))
        }), (0, wF.jsx)(mL, {
          view: yF,
          controller: LF
        })]
      })
    }
    const zL = "greenvilleGarageView",
      BL = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class oL extends bL {
      constructor(FF, LF, yF) {
        super(BL, FF, LF), this.picks = void 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.EJ = FF => {
          FF !== this.picks.getLastPending() && (this.picks.push(FF), this.set({
            ...this.getView(),
            out: FF,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new eL(null, yF, this.onAnswersTimedOut)
      }
      Ir(FF) {
        if ("open" === FF[0]) {
          var LF;
          const yF = FF[3];
          null !== yF && this.picks.takeAnswer(yF, FF[2]);
          const EF = this.getView();
          if (null !== yF && !EF.open) return;
          this.picks.confirm(FF[2]);
          const VF = FF[1],
            UF = this.picks.getLatest(),
            ZF = !EF.open;
          this.show({
            open: !0,
            cars: VF,
            out: UF,
            awaiting: !this.picks.isEmpty(),
            selected: ZF ? null !== (LF = null !== UF && void 0 !== UF ? UF : VF[0]) && void 0 !== LF ? LF : null : EF.selected,
            line: ZF ? "dealershipGarageIntro" : EF.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function sL() {
      const {
        t: FF
      } = (0, IF.H)();
      return (0, wF.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: FF("greenvilleGame:dealershipGarageOut")
      })
    }

    function SL(FF) {
      let {
        car: LF,
        out: yF,
        awaiting: EF,
        controller: VF
      } = FF;
      const {
        t: UF
      } = (0, IF.H)();
      return (0, wF.jsx)(DL, {
        icon: (0, wF.jsx)(XL, {
          item: LF
        }),
        name: (0, wF.jsx)(tL, {
          item: LF
        }),
        children: (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [yF && (0, wF.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: UF("greenvilleGame:dealershipGarageOut")
          }), (0, wF.jsx)(aL.d, {
            disabled: yF && EF,
            onClick: () => {
              VF.EJ(LF)
            },
            children: UF(yF ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function lL(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, vF.g)(zL, LF.getView()),
        {
          t: EF
        } = (0, IF.H)(),
        VF = 0 === yF.cars.length;
      return (0, wF.jsxs)(kL, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: EF("greenvilleGame:dealershipDelName"),
          line: EF(VF ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${yF.line}`)
        },
        children: [!VF && (0, wF.jsx)(nL, {
          roomy: !0,
          children: yF.cars.map((FF => {
            const EF = FF === yF.out;
            return (0, wF.jsx)(IL, {
              icon: (0, wF.jsx)(XL, {
                item: FF
              }),
              name: (0, wF.jsx)(tL, {
                item: FF
              }),
              selected: FF === yF.selected,
              className: JF()("GreenvilleGarageBay", {
                Out: EF
              }),
              onSelect: () => {
                LF.select(FF)
              },
              children: EF && (0, wF.jsx)(sL, {})
            }, FF)
          }))
        }), null !== yF.selected && (0, wF.jsx)(SL, {
          car: yF.selected,
          out: yF.selected === yF.out,
          awaiting: yF.awaiting,
          controller: LF
        })]
      })
    }
    const OL = {
        kind: "intro"
      },
      jL = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: OL
      };

    function YL(FF) {
      let [LF, yF, EF, VF, UF, ZF] = FF;
      return {
        slot: LF,
        titleKey: yF,
        items: EF,
        exp: VF,
        gold: UF,
        accepted: ZF,
        ready: EF.every((FF => {
          let [, LF, yF] = FF;
          return yF >= LF
        }))
      }
    }

    function xL(FF, LF) {
      return "sell" === LF.action ? function(FF, LF) {
        const yF = FF.sellLines.map((FF => {
          const [yF, , EF] = FF;
          return null !== LF && LF !== yF ? FF : [yF, 0, EF]
        }));
        return {
          ...FF,
          sellLines: yF
        }
      }(FF, LF.item) : "accept" === LF.action ? function(FF, LF) {
        var yF;
        const EF = FF.orders[LF];
        return {
          ...FF,
          tracked: null !== (yF = FF.tracked) && void 0 !== yF ? yF : LF,
          orders: FF.orders.map((FF => FF === EF ? {
            ...FF,
            accepted: !0
          } : FF)),
          sellLines: FF.sellLines.map((FF => {
            const [LF, yF, VF] = FF, UF = EF.items.find((FF => {
              let [yF] = FF;
              return yF === LF
            }));
            return void 0 === UF ? FF : [LF, Math.max(0, yF - UF[1]), VF]
          }))
        }
      }(FF, LF.slot) : "track" === LF.action ? {
        ...FF,
        tracked: LF.slot
      } : {
        ...FF,
        delivering: [...FF.delivering, LF.slot]
      }
    }
    const TL = "greenvilleLumberMillView",
      iL = "greenvilleLumberTrackerView";
    class dL extends bL {
      constructor(FF, LF, yF, EF) {
        super(jL, FF, yF), this.publishTracker = LF, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = OL, this.selectTab = FF => {
          this.tab = FF, this.set({
            ...this.getView(),
            tab: FF
          })
        }, this.selectOrder = FF => {
          this.selectedSlot = FF, this.set({
            ...this.getView(),
            selectedSlot: FF
          })
        }, this.selectWood = FF => {
          this.selectedWood = FF, this.set({
            ...this.getView(),
            selectedWood: FF
          })
        }, this.accept = FF => {
          this.findOrder(FF).accepted || this.queue({
            action: "accept",
            slot: FF
          })
        }, this.track = FF => {
          this.getView().tracked !== FF && this.findOrder(FF).accepted && this.queue({
            action: "track",
            slot: FF
          })
        }, this.deliver = FF => {
          const LF = this.findOrder(FF);
          LF.accepted && LF.ready && !this.getView().delivering.includes(FF) && this.queue({
            action: "deliver",
            slot: FF
          })
        }, this.sell = FF => {
          this.getView().sellLines.some((LF => {
            let [yF, EF] = LF;
            return EF > 0 && (null === FF || FF === yF)
          })) && this.queue({
            action: "sell",
            item: FF
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new GL(((FF, LF) => {
          EF(function(FF, LF) {
            return "sell" === FF.action ? {
              lumberAction: "sell",
              lumberSellItem: FF.item,
              greenvilleLumberRequestId: LF
            } : {
              lumberAction: FF.action,
              lumberSlot: FF.slot,
              greenvilleLumberRequestId: LF
            }
          }(FF, LF))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Ir(FF) {
        if ("open" === FF[0]) {
          const yF = FF[5],
            EF = null === yF ? null : this.commands.takeAnswer(yF),
            VF = !this.getView().open;
          if (null !== yF && VF) return;
          if (VF) this.onReopened(FF);
          else if (null !== EF) {
            var LF;
            this.line = null !== (LF = function(FF, LF, yF) {
              if ("deliver" === FF.action) {
                const [, EF] = LF[1][FF.slot];
                return yF[1][FF.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: EF
                }
              }
              if ("sell" !== FF.action) return null;
              let EF = 0;
              return LF[3].forEach(((LF, VF) => {
                let [UF, ZF] = LF;
                null !== FF.item && FF.item !== UF || (EF += Math.max(0, ZF - yF[3][VF][1]))
              })), EF > 0 ? {
                kind: "bought",
                count: EF
              } : null
            }(EF, this.board, FF)) && void 0 !== LF ? LF : this.line
          }
          this.board = FF, this.show(this.getBoardView())
        } else "close" === FF[0] ? this.close() : (this.tracker = null === FF[1] ? null : YL(FF[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(FF) {
        return this.getView().orders.find((LF => LF.slot === FF))
      }
      onReopened(FF) {
        let [, LF, , yF] = FF;
        const EF = LF.map(YL).find((FF => FF.accepted && FF.ready)),
          VF = yF.findIndex((FF => {
            let [, LF] = FF;
            return LF > 0
          }));
        void 0 === EF && -1 !== VF || (this.tab = "orders"), void 0 !== EF && (this.selectedSlot = EF.slot), -1 === VF || this.selectedWood < yF.length && yF[this.selectedWood][1] > 0 || (this.selectedWood = VF), this.line = OL
      }
      getBoardView() {
        const [, FF, LF, yF, EF] = this.board;
        let VF = {
          open: !0,
          orders: FF.map(YL),
          tracked: LF,
          sellLines: yF,
          level: EF,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const UF of this.commands.getPending()) VF = xL(VF, UF);
        return VF
      }
      queue(FF) {
        this.commands.push(FF), this.set(this.getBoardView())
      }
    }
    var Fy = yF(1803),
      Ly = yF(2687);

    function yy(FF) {
      let {
        amount: LF,
        fullAmount: yF = LF,
        item: EF = UL,
        held: VF,
        inTile: UF = !1,
        iconRef: ZF
      } = FF;
      return (0, wF.jsx)(Fy.e, {
        delayShow: 200,
        hoverOnly: UF,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, wF.jsx)(Ey, {
          item: EF,
          amount: LF,
          held: VF
        }),
        children: (0, wF.jsxs)("span", {
          className: JF()("GreenvilleBoardChip", {
            Short: void 0 !== VF && VF < LF
          }),
          children: [(0, wF.jsx)("span", {
            ref: ZF,
            className: "GreenvilleBoardChipIcon",
            children: (0, wF.jsx)(XL, {
              item: EF
            })
          }), yF > LF && (0, wF.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: yF.toLocaleString()
          }), LF.toLocaleString()]
        })
      })
    }

    function Ey(FF) {
      let {
        item: LF,
        amount: yF,
        held: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), UF = (0, Ly.f)("itemInfo", (FF => FF[LF]));
      return (0, wF.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, wF.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, wF.jsx)(XL, {
              item: LF
            })
          }), (0, wF.jsx)(tL, {
            item: LF,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === UF || void 0 === UF ? void 0 : UF.description) && (0, wF.jsx)(gL.b, {
          text: UF.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== EF && (0, wF.jsxs)("div", {
          className: JF()("GreenvilleChipTooltipHeld", {
            Short: EF < yF
          }),
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: VF("greenvilleGame:boardYouHave")
          }), (0, wF.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: EF.toLocaleString()
            }), ` / ${yF.toLocaleString()}`]
          }), (0, wF.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, wF.jsx)("span", {
              style: {
                width: (yF > 0 ? 100 * Math.min(1, EF / yF) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Vy(FF) {
      let {
        children: LF
      } = FF;
      const yF = (0, VF.useRef)(null);
      (0, EL.f)(VL, yF);
      const EF = (0, EL.h)(VL, ZL());
      return (0, wF.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [LF, (0, wF.jsx)(yy, {
          amount: EF,
          iconRef: yF
        })]
      })
    }

    function Uy(FF, LF, yF) {
      const EF = (0, VF.useRef)({
          slot: FF,
          accepted: LF
        }),
        UF = (0, VF.useRef)(-1 / 0);
      return (0, VF.useLayoutEffect)((() => {
        EF.current.slot === FF && EF.current.accepted && !LF && (UF.current = performance.now()), EF.current = {
          slot: FF,
          accepted: LF
        }
      }), [FF, LF]), () => {
        performance.now() - UF.current >= 500 && yF(FF)
      }
    }
    const Zy = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function py(FF, LF) {
      return FF.accepted ? FF.ready ? "Ready" : FF.slot === LF ? "Tracking" : "Accepted" : "New"
    }

    function uy(FF) {
      let {
        state: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return (0, wF.jsx)("span", {
        className: JF()("GreenvilleBoardBadge GreenvilleLumberState", LF, {
          Muted: "Accepted" === LF
        }),
        children: yF(`greenvilleGame:${Zy[LF]}`)
      })
    }

    function Hy(FF) {
      let {
        order: LF
      } = FF;
      return (0, wF.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: LF.items.map((FF => {
          let [LF, yF, EF] = FF;
          const VF = EF >= yF;
          return (0, wF.jsxs)("span", {
            className: JF()("GreenvilleLumberNeed", {
              Met: VF
            }),
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, wF.jsx)(XL, {
                item: LF
              })
            }), (0, wF.jsx)(tL, {
              item: LF,
              className: "GreenvilleLumberNeedName"
            }), (0, wF.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(EF, yF).toLocaleString(), "/", yF.toLocaleString()]
            }), (0, wF.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: VF && "\u2713"
            })]
          }, LF)
        }))
      })
    }

    function Ny(FF) {
      let {
        order: LF,
        inTile: yF = !1
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, wF.jsx)(yy, {
          amount: LF.gold,
          inTile: yF
        }), (0, wF.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: EF("greenvilleGame:boardExpGain", {
            exp: LF.exp
          })
        })]
      })
    }

    function ry(FF) {
      let {
        view: LF,
        order: yF,
        controller: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), {
        slot: UF,
        items: ZF,
        accepted: pF,
        ready: uF
      } = yF, HF = Uy(UF, pF, EF.accept), NF = ZF.reduce(((FF, LF) => {
        let [, yF, EF] = LF;
        return FF + Math.max(0, yF - EF)
      }), 0);
      return (0, wF.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!pF && (0, wF.jsx)(aL.d, {
          onClick: HF,
          children: VF("greenvilleGame:lumberBoardAccept")
        }), pF && (0, wF.jsx)(aL.i, {
          disabled: !uF,
          loading: LF.delivering.includes(UF),
          onClick: () => {
            EF.deliver(UF)
          },
          children: VF("greenvilleGame:lumberBoardDeliver")
        }), pF && !uF && (0, wF.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: VF("greenvilleGame:lumberBoardDeliverMissing", {
            count: NF
          })
        }), pF && UF !== LF.tracked && (0, wF.jsx)(aL.R, {
          onClick: () => {
            EF.track(UF)
          },
          children: VF("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Ay(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), VF = LF.orders[LF.selectedSlot], UF = py(VF, LF.tracked), ZF = VF.accepted && VF.slot === LF.tracked;
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(XL, {
          item: VF.items[0][0]
        }),
        name: EF(`greenvilleGame:${VF.titleKey}`),
        badges: (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)(uy, {
            state: UF
          }), ZF && "Ready" === UF && (0, wF.jsx)(uy, {
            state: "Tracking"
          })]
        }),
        children: [(0, wF.jsx)(Hy, {
          order: VF
        }), (0, wF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:lumberBoardReward")
            }), (0, wF.jsx)("dd", {
              children: (0, wF.jsx)(Ny, {
                order: VF
              })
            })]
          })
        }), (0, wF.jsx)(ry, {
          view: LF,
          order: VF,
          controller: yF
        })]
      })
    }

    function Cy(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(nL, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: LF.orders.map((FF => {
            const VF = py(FF, LF.tracked);
            return (0, wF.jsxs)(IL, {
              icon: (0, wF.jsx)(XL, {
                item: FF.items[0][0]
              }),
              name: EF(`greenvilleGame:${FF.titleKey}`),
              selected: FF.slot === LF.selectedSlot,
              className: JF()("GreenvilleLumberTicket", VF),
              onSelect: () => {
                yF.selectOrder(FF.slot)
              },
              children: [(0, wF.jsx)(uy, {
                state: VF
              }), (0, wF.jsx)(Hy, {
                order: FF
              }), (0, wF.jsx)(Ny, {
                order: FF,
                inTile: !0
              })]
            }, FF.slot)
          }))
        }), (0, wF.jsx)(Ay, {
          view: LF,
          controller: yF
        })]
      })
    }

    function Jy(FF) {
      let {
        item: LF
      } = FF;
      return (0, wF.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, wF.jsx)(XL, {
          item: LF
        })
      })
    }

    function Gy(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), [VF, UF, ZF] = LF.sellLines[LF.selectedWood], pF = function(FF, LF) {
        let yF = 0,
          EF = 0;
        for (const VF of FF.orders)
          if (VF.accepted)
            for (const [FF, UF, ZF] of VF.items) FF === LF && (yF += UF, EF = ZF);
        return Math.min(yF, EF)
      }(LF, VF), uF = LF.sellLines.some((FF => {
        let [, LF] = FF;
        return LF > 0
      }));
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(Jy, {
          item: VF
        }),
        name: (0, wF.jsx)(tL, {
          item: VF
        }),
        badges: UF > 0 && (0, wF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: EF("greenvilleGame:lumberBoardSellHeld", {
            count: UF
          })
        }),
        children: [(0, wF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:boardYouHave")
            }), (0, wF.jsx)("dd", {
              children: (pF + UF).toLocaleString()
            })]
          }), (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:lumberBoardSellKept")
            }), (0, wF.jsx)("dd", {
              children: pF.toLocaleString()
            })]
          }), (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:lumberBoardSellSpare")
            }), (0, wF.jsx)("dd", {
              className: JF()("GreenvilleLumberSpare", {
                None: 0 === UF
              }),
              children: UF.toLocaleString()
            })]
          }), (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:lumberBoardSellEach")
            }), (0, wF.jsx)("dd", {
              children: (0, wF.jsx)(yy, {
                amount: ZF
              })
            })]
          })]
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, wF.jsxs)(aL.i, {
            disabled: 0 === UF,
            onClick: () => {
              yF.sell(VF)
            },
            children: [UF > 0 && EF("greenvilleGame:lumberBoardSell", {
              count: UF
            }), 0 === UF && EF(pF > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, wF.jsx)(aL.d, {
            disabled: !uF,
            onClick: () => {
              yF.sell(null)
            },
            children: EF("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function ey(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(nL, {
          className: "GreenvilleLumberWoodPile",
          children: LF.sellLines.map(((FF, VF) => {
            let [UF, ZF, pF] = FF;
            return (0, wF.jsxs)(IL, {
              icon: (0, wF.jsx)(Jy, {
                item: UF
              }),
              name: (0, wF.jsx)(tL, {
                item: UF
              }),
              selected: VF === LF.selectedWood,
              className: JF()("GreenvilleLumberWood", {
                Spare: ZF > 0
              }),
              onSelect: () => {
                yF.selectWood(VF)
              },
              children: [ZF > 0 && (0, wF.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: EF("greenvilleGame:lumberBoardSellHeld", {
                  count: ZF
                })
              }), (0, wF.jsx)(yy, {
                amount: pF,
                inTile: !0
              })]
            }, UF)
          }))
        }), (0, wF.jsx)(Gy, {
          view: LF,
          controller: yF
        })]
      })
    }

    function by(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, vF.g)(TL, LF.getView()),
        {
          t: EF
        } = (0, IF.H)(),
        VF = function(FF) {
          const {
            t: LF
          } = (0, IF.H)();
          return "delivered" === FF.kind ? LF("greenvilleGame:lumberTimbertoothThanks", {
            order: LF(`greenvilleGame:${FF.titleKey}`)
          }) : "bought" === FF.kind ? LF("greenvilleGame:lumberTimbertoothBought", {
            count: FF.count
          }) : LF("greenvilleGame:lumberBoardIntro")
        }(yF.line);
      if (0 === yF.orders.length) return null;
      const UF = yF.orders.filter((FF => FF.accepted && FF.ready)).length,
        ZF = yF.sellLines.reduce(((FF, LF) => {
          let [, yF] = LF;
          return FF + yF
        }), 0);
      return (0, wF.jsxs)(kL, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, wF.jsx)(Vy, {
          children: (0, wF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EF("greenvilleGame:lumberBoardLevel", {
              level: yF.level
            })
          })
        }),
        tabs: (0, wF.jsx)(PL, {
          tabs: [{
            id: "orders",
            label: EF("greenvilleGame:lumberBoardOrders"),
            badge: UF > 0 && (0, wF.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: EF("greenvilleGame:lumberBoardReadyCount", {
                count: UF
              })
            })
          }, {
            id: "sell",
            label: EF("greenvilleGame:lumberBoardSellHeading"),
            badge: ZF > 0 && (0, wF.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: EF("greenvilleGame:lumberBoardSellHeld", {
                count: ZF
              })
            })
          }],
          selected: yF.tab,
          onSelect: LF.selectTab
        }),
        status: {
          speaker: EF("greenvilleGame:lumberTimbertoothName"),
          line: VF
        },
        children: ["orders" === yF.tab && (0, wF.jsx)(Cy, {
          view: yF,
          controller: LF
        }), "sell" === yF.tab && (0, wF.jsx)(ey, {
          view: yF,
          controller: LF
        })]
      })
    }

    function vy(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(iL, null);
      const {
        t: yF
      } = (0, IF.H)(), EF = LF.getTracker();
      return null === EF ? null : (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, wF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yF(`greenvilleGame:${EF.titleKey}`)
        }), (0, wF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: EF.items.map((FF => {
            let [LF, yF, EF] = FF;
            return (0, wF.jsxs)("li", {
              className: JF()("GreenvilleTrackerRow", {
                Done: EF >= yF
              }),
              children: [(0, wF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, wF.jsx)(eF.d, {
                  itemName: LF,
                  amount: 0
                })
              }), (0, wF.jsx)(tL, {
                item: LF,
                className: "GreenvilleTrackerLabel"
              }), (0, wF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(EF, yF), "/", yF]
              })]
            }, LF)
          }))
        }), EF.ready && (0, wF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yF("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Qy = "greenvilleOreBuyerView",
      My = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class wy extends bL {
      constructor(FF, LF, yF) {
        super(My, FF, LF), this.sales = void 0, this.serverLines = [], this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.sell = FF => {
          this.getView().lines.some((LF => {
            let [yF, , , EF] = LF;
            return EF > 0 && (null === FF || FF === yF)
          })) && (this.sales.push(FF), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            lines: this.getLines()
          })
        }, this.sales = new GL(yF, this.onAnswersTimedOut)
      }
      Ir(FF) {
        if ("close" !== FF[0]) {
          const [, LF, yF] = FF, EF = "open" === FF[0] ? FF[3] : null;
          null !== EF && this.sales.takeAnswer(EF);
          const VF = this.getView();
          if ((null !== EF || "refresh" === FF[0]) && !VF.open) return;
          this.serverLines = LF;
          const UF = LF.findIndex((FF => FF[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: VF.open ? VF.selected : Math.max(0, UF),
            level: yF
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const FF = this.sales.getPending();
        return this.serverLines.map((LF => {
          const [yF, EF, VF, , UF] = LF;
          return FF.some((FF => null === FF || FF === yF)) ? [yF, EF, VF, 0, UF] : LF
        }))
      }
    }

    function ay(FF) {
      let {
        line: LF,
        level: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), [, , VF, UF, ZF] = LF;
      return (0, wF.jsxs)(wF.Fragment, {
        children: [UF > 0 && (0, wF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: EF("greenvilleGame:oreBuyerHeld", {
            count: UF
          })
        }), VF > yF && (0, wF.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, wF.jsx)(wL.b, {
            name: "lock"
          }), EF("greenvilleGame:boardLevelBadge", {
            level: VF
          })]
        }), VF <= yF && ZF && (0, wF.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: EF("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Ry(FF) {
      let {
        line: LF
      } = FF;
      return (0, wF.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, wF.jsx)(XL, {
          item: LF[0]
        })
      })
    }

    function qy(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), VF = LF.lines[LF.selected], [UF, ZF, pF, uF, HF] = VF, NF = pF > LF.level, rF = LF.lines.some((FF => FF[3] > 0));
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(Ry, {
          line: VF
        }),
        name: (0, wF.jsx)(tL, {
          item: UF
        }),
        badges: (0, wF.jsx)(ay, {
          line: VF,
          level: LF.level
        }),
        children: [(0, wF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:boardYouHave")
            }), (0, wF.jsx)("dd", {
              className: JF()("GreenvilleOreHeld", {
                None: 0 === uF
              }),
              children: uF.toLocaleString()
            })]
          }), (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:oreBuyerPriceEach")
            }), (0, wF.jsx)("dd", {
              children: (0, wF.jsx)(yy, {
                amount: ZF
              })
            })]
          })]
        }), HF && (0, wF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: EF("greenvilleGame:oreBuyerLegendary")
        }), NF && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: EF("greenvilleGame:oreBuyerLocked", {
              level: pF
            })
          }), (0, wF.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: EF("greenvilleGame:oreBuyerTip")
          })]
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, wF.jsxs)(aL.i, {
            disabled: 0 === uF,
            onClick: () => {
              yF.sell(UF)
            },
            children: [uF > 0 && EF("greenvilleGame:oreBuyerSell", {
              count: uF
            }), 0 === uF && EF("greenvilleGame:oreBuyerSellNone")]
          }), (0, wF.jsx)(aL.d, {
            disabled: !rF,
            onClick: () => {
              yF.sell(null)
            },
            children: EF("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function gy(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, vF.g)(Qy, LF.getView()),
        {
          t: EF
        } = (0, IF.H)();
      return 0 === yF.lines.length ? null : (0, wF.jsxs)(kL, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, wF.jsx)(Vy, {
          children: (0, wF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EF("greenvilleGame:oreBuyerLevel", {
              level: yF.level
            })
          })
        }),
        status: {
          speaker: EF("greenvilleGame:oreBuyerName"),
          line: EF("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, wF.jsx)(nL, {
          roomy: !0,
          children: yF.lines.map(((FF, EF) => {
            const [VF, UF, ZF, pF, uF] = FF;
            return (0, wF.jsxs)(IL, {
              icon: (0, wF.jsx)(Ry, {
                line: FF
              }),
              name: (0, wF.jsx)(tL, {
                item: VF
              }),
              selected: EF === yF.selected,
              locked: ZF > yF.level && 0 === pF,
              className: JF()("GreenvilleOreTile", {
                Legendary: uF
              }),
              onSelect: () => {
                LF.select(EF)
              },
              children: [(0, wF.jsx)(ay, {
                line: FF,
                level: yF.level
              }), (0, wF.jsx)(yy, {
                amount: UF,
                inTile: !0
              })]
            }, VF)
          }))
        }), (0, wF.jsx)(qy, {
          view: yF,
          controller: LF
        })]
      })
    }
    const fy = {
      kind: "greet"
    };

    function ty(FF) {
      return FF.every((FF => {
        let [, , LF, yF] = FF;
        return yF >= LF
      }))
    }

    function Xy(FF) {
      let [LF, yF, EF, VF, UF, ZF] = FF;
      return {
        slot: LF,
        nameKey: yF,
        needs: EF,
        exp: VF,
        gold: UF,
        accepted: ZF,
        ready: ty(EF)
      }
    }

    function ky(FF, LF) {
      let [, , yF, EF] = FF;
      return LF ? yF : yF - EF
    }

    function Py(FF, LF) {
      let [yF, EF] = FF;
      return yF === LF.item && null !== EF === LF.golden
    }

    function ny(FF, LF) {
      return (LF.golden ? FF.goldenLines : FF.sellLines).find((FF => Py(FF, LF)))
    }

    function Iy(FF, LF) {
      return "sell" === LF.action ? Ky(function(FF, LF, yF) {
        const EF = FF => {
          if (null !== LF && !Py(FF, LF)) return FF;
          const [EF, VF, UF, ZF, pF] = FF;
          return [EF, VF, UF - ky(FF, yF), yF ? 0 : ZF, pF]
        };
        return {
          ...FF,
          sellLines: FF.sellLines.map(EF),
          goldenLines: Dy(FF.goldenLines.map(EF))
        }
      }(FF, LF.kind, LF.all)) : "accept" === LF.action ? function(FF, LF) {
        var yF;
        const {
          needs: EF
        } = FF.orders[LF], VF = FF => {
          const [LF, yF, VF, UF, ZF] = FF, pF = Wy(EF, FF);
          return pF ? [LF, yF, VF, Math.min(VF, UF + pF[2]), ZF] : FF
        };
        return {
          ...FF,
          tracked: null !== (yF = FF.tracked) && void 0 !== yF ? yF : LF,
          orders: FF.orders.map((FF => FF.slot === LF ? {
            ...FF,
            accepted: !0
          } : FF)),
          sellLines: FF.sellLines.map(VF),
          goldenLines: FF.goldenLines.map(VF)
        }
      }(FF, LF.slot) : "track" === LF.action ? {
        ...FF,
        tracked: LF.slot
      } : Ky(function(FF, LF) {
        const {
          needs: yF
        } = FF.orders[LF], EF = FF => {
          const [LF, EF, VF, UF, ZF] = FF, pF = Wy(yF, FF);
          return pF ? [LF, EF, VF - pF[2], UF - pF[2], ZF] : FF
        };
        return {
          ...FF,
          sellLines: FF.sellLines.map(EF),
          goldenLines: Dy(FF.goldenLines.map(EF)),
          delivering: [...FF.delivering, LF]
        }
      }(FF, LF.slot))
    }

    function Dy(FF) {
      return FF.filter((FF => {
        let [, , LF] = FF;
        return LF > 0
      }))
    }

    function Wy(FF, LF) {
      let [yF, EF] = LF;
      return FF.find((FF => {
        let [LF, VF] = FF;
        return LF === yF && VF === EF
      }))
    }

    function Ky(FF) {
      const LF = (LF, yF) => {
          const EF = (null === yF ? FF.sellLines : FF.goldenLines).find((FF => {
            let [yF] = FF;
            return yF === LF
          }));
          return EF ? EF[2] : 0
        },
        yF = FF.orders.map((yF => {
          if (FF.delivering.includes(yF.slot)) return yF;
          const EF = yF.needs.map((FF => {
            let [yF, EF, VF] = FF;
            return [yF, EF, VF, LF(yF, EF)]
          }));
          return {
            ...yF,
            needs: EF,
            ready: ty(EF)
          }
        }));
      return {
        ...FF,
        orders: yF
      }
    }

    function cy(FF) {
      let [, , , LF, yF] = FF;
      return [...LF, ...yF].reduce(((FF, LF) => {
        let [, , yF] = LF;
        return FF + yF
      }), 0)
    }
    const my = "greenvilleFarmBoardView",
      hy = "greenvilleFarmTrackerView",
      zy = {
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
        line: fy
      };
    class By extends bL {
      constructor(FF, LF, yF, EF) {
        super(zy, FF, yF), this.publishTracker = LF, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = fy, this.selectTab = FF => {
          this.tab = FF, this.set(this.getBoardView())
        }, this.selectOrder = FF => {
          this.selectedOrder = FF, this.set(this.getBoardView())
        }, this.selectProduce = FF => {
          this.selectedProduce = FF, this.set(this.getBoardView())
        }, this.accept = FF => {
          this.getView().orders[FF].accepted || this.queue({
            action: "accept",
            slot: FF
          })
        }, this.track = FF => {
          const LF = this.getView();
          LF.tracked !== FF && LF.orders[FF].accepted && this.queue({
            action: "track",
            slot: FF
          })
        }, this.deliver = FF => {
          const LF = this.getView(),
            yF = LF.orders[FF];
          yF.accepted && yF.ready && !LF.delivering.includes(FF) && this.queue({
            action: "deliver",
            slot: FF
          })
        }, this.sell = (FF, LF) => {
          this.queueSale({
            item: FF,
            golden: LF
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new GL(((FF, LF) => {
          EF(function(FF, LF) {
            return "sell" !== FF.action ? {
              farmAction: FF.action,
              farmSlot: FF.slot,
              greenvilleFarmRequestId: LF
            } : FF.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: LF
            } : null === FF.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: LF
            } : {
              farmAction: FF.kind.golden ? "sellGolden" : "sell",
              farmSellItem: FF.kind.item,
              greenvilleFarmRequestId: LF
            }
          }(FF, LF))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Ir(FF) {
        if ("open" === FF[0]) {
          const yF = FF[7],
            EF = null === yF ? null : this.commands.takeAnswer(yF),
            VF = !this.getView().open;
          if (null !== yF && VF) return;
          const UF = this.board;
          if (this.board = FF, VF) this.onReopened();
          else if (null !== EF) {
            var LF;
            this.line = null !== (LF = function(FF, LF, yF) {
              const EF = yF[6] - LF[6];
              if (EF <= 0) return null;
              if ("deliver" === FF.action) return {
                kind: "delivered",
                nameKey: LF[1][FF.slot][1],
                gold: EF
              };
              const VF = cy(LF) - cy(yF);
              return "sell" === FF.action && VF > 0 ? {
                kind: "sold",
                count: VF,
                gold: EF
              } : null
            }(EF, UF, FF)) && void 0 !== LF ? LF : this.line
          }
          this.show(this.settleView())
        } else "close" === FF[0] ? this.close() : (this.tracker = null === FF[1] ? null : Xy(FF[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = fy;
        const FF = this.toView(this.board).orders.find((FF => FF.accepted && FF.ready));
        FF && (this.tab = "orders", this.selectedOrder = FF.slot)
      }
      queueSale(FF, LF) {
        const {
          sellLines: yF,
          goldenLines: EF
        } = this.getView();
        [...yF, ...EF].some((yF => ky(yF, LF) > 0 && (null === FF || Py(yF, FF)))) && this.queue({
          action: "sell",
          kind: FF,
          all: LF
        })
      }
      toView(FF) {
        let [, LF, yF, EF, VF, UF] = FF;
        return {
          open: !0,
          orders: LF.map(Xy),
          tracked: yF,
          sellLines: EF,
          goldenLines: VF,
          level: UF,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let FF = this.toView(this.board);
        for (const LF of this.commands.getPending()) FF = Iy(FF, LF);
        return {
          ...FF,
          selectedProduce: this.pickProduce(FF)
        }
      }
      settleView() {
        const FF = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = FF.selectedProduce), FF
      }
      pickProduce(FF) {
        var LF, yF;
        const EF = this.selectedProduce;
        if (EF && ny(FF, EF)) return EF;
        if (EF) return {
          item: EF.item,
          golden: !1
        };
        const [VF, UF] = null !== (LF = null !== (yF = FF.goldenLines[0]) && void 0 !== yF ? yF : FF.sellLines.find((FF => {
          let [, , LF] = FF;
          return LF > 0
        }))) && void 0 !== LF ? LF : FF.sellLines[0];
        return {
          item: VF,
          golden: null !== UF
        }
      }
      queue(FF) {
        this.commands.push(FF), this.set(this.getBoardView())
      }
    }
    var oy = yF(1952);

    function sy() {
      const FF = (0, VF.useRef)(null);
      return (0, oy.e)(FF), (0, wF.jsx)("span", {
        ref: FF,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Sy(FF) {
      let {
        item: LF,
        golden: yF
      } = FF;
      return (0, wF.jsx)("span", {
        className: JF()("GreenvilleFarmProduce", {
          Golden: yF
        }),
        children: (0, wF.jsx)(XL, {
          item: LF
        })
      })
    }

    function ly(FF) {
      let {
        item: LF,
        goldenNameKey: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return null !== yF ? (0, wF.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: EF(yF)
      }) : (0, wF.jsx)(tL, {
        item: LF
      })
    }
    const Oy = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function jy(FF, LF) {
      return FF.accepted ? FF.ready ? "Ready" : LF ? "Tracking" : "Accepted" : "New"
    }

    function Yy(FF) {
      return FF.needs.some((FF => {
        let [, LF] = FF;
        return null !== LF
      }))
    }

    function xy(FF) {
      let {
        order: LF
      } = FF;
      const [yF, EF] = LF.needs[0];
      return (0, wF.jsx)(Sy, {
        item: yF,
        golden: null !== EF
      })
    }

    function Ty(FF) {
      let {
        state: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return (0, wF.jsx)("span", {
        className: JF()("GreenvilleBoardBadge GreenvilleFarmState", LF),
        children: yF(Oy[LF])
      })
    }

    function iy(FF) {
      let {
        needs: LF
      } = FF;
      return (0, wF.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: LF.map((FF => {
          let [LF, yF, EF, VF] = FF;
          const UF = VF >= EF;
          return (0, wF.jsxs)("span", {
            className: JF()("GreenvilleFarmNeed", {
              Met: UF,
              Golden: null !== yF
            }),
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, wF.jsx)(Sy, {
                item: LF,
                golden: null !== yF
              })
            }), (0, wF.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, wF.jsx)(ly, {
                item: LF,
                goldenNameKey: yF
              })
            }), (0, wF.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [UF && "\u2713 ", Math.min(VF, EF), "/", EF]
            })]
          }, `${LF}|${yF}`)
        }))
      })
    }

    function dy(FF) {
      let {
        order: LF,
        inTile: yF = !1
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, wF.jsx)(yy, {
          amount: LF.gold,
          inTile: yF
        }), (0, wF.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: EF("greenvilleGame:boardExpGain", {
            exp: LF.exp
          })
        })]
      })
    }

    function FE(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), VF = LF.orders[LF.selectedOrder], {
        slot: UF,
        nameKey: ZF,
        needs: pF,
        accepted: uF,
        ready: HF
      } = VF, NF = UF === LF.tracked, rF = Uy(UF, uF, yF.accept), AF = pF.reduce(((FF, LF) => {
        let [, , yF, EF] = LF;
        return FF + Math.max(0, yF - EF)
      }), 0);
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(xy, {
          order: VF
        }),
        name: EF(ZF),
        badges: (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)(Ty, {
            state: jy(VF, NF)
          }), Yy(VF) && (0, wF.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: EF("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, wF.jsx)(iy, {
          needs: pF
        }), (0, wF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:farmBoardReward")
            }), (0, wF.jsx)("dd", {
              children: (0, wF.jsx)(dy, {
                order: VF
              })
            })]
          })
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!uF && (0, wF.jsx)(aL.d, {
            onClick: rF,
            children: EF("greenvilleGame:farmOrderAccept")
          }), uF && NF && (0, wF.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, wF.jsx)(wL.b, {
              name: "crosshairs"
            }), EF("greenvilleGame:farmOrderTracking")]
          }), uF && !NF && (0, wF.jsx)(aL.R, {
            onClick: () => {
              yF.track(UF)
            },
            children: EF("greenvilleGame:farmOrderTrack")
          }), uF && (0, wF.jsx)(aL.i, {
            disabled: !HF,
            loading: LF.delivering.includes(UF),
            onClick: () => {
              yF.deliver(UF)
            },
            children: EF("greenvilleGame:farmOrderDeliver")
          }), uF && !HF && (0, wF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EF("greenvilleGame:farmBoardMissing", {
              count: AF
            })
          })]
        })]
      })
    }

    function LE(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(nL, {
          roomy: !0,
          children: LF.orders.map((FF => (0, wF.jsxs)(IL, {
            icon: (0, wF.jsx)(xy, {
              order: FF
            }),
            name: EF(FF.nameKey),
            selected: FF.slot === LF.selectedOrder,
            className: JF()("GreenvilleFarmBasket", {
              WantsGolden: Yy(FF)
            }),
            onSelect: () => {
              yF.selectOrder(FF.slot)
            },
            children: [(0, wF.jsx)(Ty, {
              state: jy(FF, FF.slot === LF.tracked)
            }), (0, wF.jsx)(iy, {
              needs: FF.needs
            }), (0, wF.jsx)(dy, {
              order: FF,
              inTile: !0
            })]
          }, FF.slot)))
        }), (0, wF.jsx)(FE, {
          view: LF,
          controller: yF
        })]
      })
    }

    function yE(FF) {
      let {
        line: LF,
        selected: yF,
        onSelect: EF
      } = FF;
      const [VF, UF, ZF, , pF] = LF, uF = null !== UF;
      return (0, wF.jsxs)(IL, {
        icon: (0, wF.jsx)(Sy, {
          item: VF,
          golden: uF
        }),
        name: (0, wF.jsx)(ly, {
          item: VF,
          goldenNameKey: UF
        }),
        selected: yF,
        className: JF()("GreenvilleFarmCrate", {
          Golden: uF,
          Empty: 0 === ZF
        }),
        onSelect: EF,
        children: [uF && (0, wF.jsx)(sy, {}), ZF > 0 && (0, wF.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", ZF]
        }), (0, wF.jsx)(yy, {
          amount: pF,
          inTile: !0
        })]
      })
    }

    function EE(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), VF = [...LF.sellLines, ...LF.goldenLines], UF = VF.some((FF => ky(FF, !1) > 0)), ZF = VF.some((FF => ky(FF, !0) > 0));
      return (0, wF.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, wF.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: EF("greenvilleGame:farmBoardPrices")
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, wF.jsx)(aL.d, {
            disabled: !UF,
            onClick: yF.sellSpare,
            children: EF("greenvilleGame:farmStallSellSurplus")
          }), (0, wF.jsx)(aL.I, {
            disabled: !ZF,
            onClick: yF.sellAll,
            children: EF("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function VE(FF) {
      let {
        line: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), [VF, UF, ZF, pF, uF] = LF, HF = null !== UF, NF = ky(LF, !1);
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(Sy, {
          item: VF,
          golden: HF
        }),
        name: (0, wF.jsx)(ly, {
          item: VF,
          goldenNameKey: UF
        }),
        badges: HF && (0, wF.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: EF("greenvilleGame:farmBoardGolden")
        }),
        children: [HF && (0, wF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: EF("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, wF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:boardYouHave")
            }), (0, wF.jsx)("dd", {
              children: ZF
            })]
          }), pF > 0 && (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:farmBoardKept")
            }), (0, wF.jsx)("dd", {
              children: pF
            })]
          }), (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:farmBoardSpare")
            }), (0, wF.jsx)("dd", {
              children: NF
            })]
          }), (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: EF("greenvilleGame:farmBoardPriceEach")
            }), (0, wF.jsx)("dd", {
              children: (0, wF.jsx)(yy, {
                amount: uF
              })
            })]
          })]
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [NF > 0 && (0, wF.jsx)(aL.i, {
            onClick: () => {
              yF.sell(VF, HF)
            },
            children: EF("greenvilleGame:farmBoardSell", {
              count: NF
            })
          }), 0 === ZF && (0, wF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EF("greenvilleGame:farmStallNothing")
          }), ZF > 0 && 0 === NF && (0, wF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EF("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function UE(FF) {
      let {
        view: LF,
        produce: yF,
        controller: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), UF = FF => {
        const [LF, VF] = FF;
        return (0, wF.jsx)(yE, {
          line: FF,
          selected: Py(FF, yF),
          onSelect: () => {
            EF.selectProduce({
              item: LF,
              golden: null !== VF
            })
          }
        }, `${LF}|${null!==VF}`)
      };
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsxs)(nL, {
          children: [(0, wF.jsx)(EE, {
            view: LF,
            controller: EF
          }), LF.goldenLines.length > 0 && (0, wF.jsxs)(wF.Fragment, {
            children: [(0, wF.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: VF("greenvilleGame:farmBoardGoldenCrops")
            }), LF.goldenLines.map(UF), (0, wF.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), LF.sellLines.map(UF)]
        }), (0, wF.jsx)(VE, {
          line: ny(LF, yF),
          controller: EF
        })]
      })
    }

    function ZE(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, vF.g)(my, LF.getView()),
        {
          t: EF
        } = (0, IF.H)(),
        VF = function(FF) {
          const {
            t: LF
          } = (0, IF.H)();
          return "delivered" === FF.kind ? LF("greenvilleGame:tillieDelivered", {
            order: LF(FF.nameKey),
            gold: FF.gold
          }) : "sold" === FF.kind ? LF("greenvilleGame:tillieSold", {
            count: FF.count,
            gold: FF.gold
          }) : LF("greenvilleGame:tillieGreet")
        }(yF.line),
        UF = yF.selectedProduce;
      if (null === UF) return null;
      const ZF = function(FF) {
        return FF.orders.filter((FF => FF.accepted && FF.ready)).length
      }(yF);
      return (0, wF.jsxs)(kL, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, wF.jsx)(Vy, {
          children: (0, wF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EF("greenvilleGame:farmBoardLevel", {
              level: yF.level
            })
          })
        }),
        tabs: (0, wF.jsx)(PL, {
          tabs: [{
            id: "orders",
            label: EF("greenvilleGame:farmBoardOrdersTab"),
            badge: ZF > 0 && (0, wF.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: EF("greenvilleGame:farmBoardReadyCount", {
                count: ZF
              })
            })
          }, {
            id: "stall",
            label: EF("greenvilleGame:farmBoardStallTab")
          }],
          selected: yF.tab,
          onSelect: LF.selectTab
        }),
        status: {
          speaker: EF("greenvilleGame:farmTillieName"),
          line: VF
        },
        children: ["orders" === yF.tab && (0, wF.jsx)(LE, {
          view: yF,
          controller: LF
        }), "stall" === yF.tab && (0, wF.jsx)(UE, {
          view: yF,
          produce: UF,
          controller: LF
        })]
      })
    }
    var pE = yF(65453);

    function uE(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(hy, null);
      const {
        t: yF
      } = (0, IF.H)(), EF = LF.getTracker();
      return null === EF ? null : (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, wF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yF(EF.nameKey)
        }), (0, wF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: EF.needs.map((FF => {
            let [LF, EF, VF, UF] = FF;
            return (0, wF.jsxs)("li", {
              className: JF()("GreenvilleTrackerRow", {
                Done: UF >= VF,
                Golden: null !== EF
              }),
              children: [(0, wF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, wF.jsx)(eF.d, {
                  itemName: LF,
                  amount: 0
                })
              }), (0, wF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === EF ? (0, pE.i)(yF, LF) : yF(EF)
              }), (0, wF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(UF, VF), "/", VF]
              })]
            }, `${LF}|${EF}`)
          }))
        }), EF.ready && (0, wF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yF("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const HE = "greenvillePlaceView",
      NE = "greenvilleMoodView";
    class rE {
      constructor(FF, LF) {
        this.publishPlace = FF, this.publishMood = LF, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Ir(FF) {
        const LF = performance.now();
        switch (FF[0]) {
          case "hudMood": {
            const [, yF, EF, VF, UF, ZF, pF] = FF;
            return this.mood = {
              energy: yF,
              earningsPercent: EF,
              breakEvenEnergy: VF,
              restedEndsAt: UF > 0 ? LF + UF : 0,
              adBoosted: ZF,
              luckPercent: pF
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [LF, yF, EF] = FF;
            this.place = {
              kind: LF,
              place: yF,
              levels: EF
            };
            break
          }
          case "hudJob": {
            const [LF, yF, EF, VF, UF, ZF, pF, uF, HF] = FF;
            this.place = {
              kind: LF,
              place: yF,
              job: EF,
              level: VF,
              expInto: UF,
              expNeeded: ZF,
              status: null === pF ? null : AE(pF),
              next: null === uF ? null : {
                item: uF[0],
                nameKey: uF[1],
                level: uF[2]
              },
              stats: HF.map((FF => {
                let [LF, yF, EF, VF] = FF;
                return {
                  stat: LF,
                  value: yF,
                  max: EF,
                  boosted: VF
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [yF, EF, VF, UF, ZF, pF, uF, HF, NF] = FF;
            this.place = {
              kind: yF,
              houseName: EF,
              ownerName: VF,
              isOwner: UF,
              visitorsAllowed: ZF,
              pvp: pF,
              parkour: uF,
              runStartedAt: HF < 0 ? null : this.getRunStart(LF - HF),
              bestTimes: NF.map((FF => {
                let [LF, yF] = FF;
                return {
                  playerName: LF,
                  seconds: yF
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [LF, yF, EF] = FF;
            this.place = {
              kind: LF,
              eliminations: yF,
              wins: EF
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(FF) {
        var LF;
        const yF = "hudHome" === (null === (LF = this.place) || void 0 === LF ? void 0 : LF.kind) ? this.place.runStartedAt : null;
        return null !== yF && Math.abs(yF - FF) < 500 ? yF : FF
      }
    }

    function AE(FF) {
      switch (FF[0]) {
        case "hudTier":
          return {
            kind: FF[0], tierKey: FF[1], locked: FF[2]
          };
        case "hudBay":
          return {
            kind: FF[0], materialKey: FF[1], objectKey: FF[2], percent: FF[3]
          };
        case "hudBayEmpty":
          return {
            kind: FF[0]
          };
        case "hudFarmTier":
          return {
            kind: FF[0], goldenPercent: FF[1]
          }
      }
    }
    var CE = yF(6391),
      JE = yF(1368),
      GE = yF(1078),
      eE = yF(6615),
      bE = yF(1527),
      vE = yF(870);
    const QE = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"d":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      ME = vE.g.qr,
      wE = 1e3 * ME,
      aE = ME,
      RE = aE + 2 * ME,
      qE = 4 * RE + aE;

    function gE(FF, LF, yF) {
      return LF >= FF.x0 && LF <= FF.x1 && yF >= FF.z0 && yF <= FF.z1
    }
    const fE = QE.d,
      tE = Object.fromEntries(Object.entries(QE.c).map((FF => {
        let [LF, {
          name: yF
        }] = FF;
        return [LF, yF]
      })));

    function XE(FF, LF) {
      return [wE + aE + FF * RE, wE + aE + LF * RE]
    }

    function kE() {
      const FF = [];
      fE.forEach(((LF, yF) => {
        LF.forEach(((LF, EF) => {
          if ("residential" !== LF.kind) return;
          const [VF, UF] = XE(EF, yF);
          for (const [yF, ZF, pF] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) FF.push({
            chunk: [VF / ME + yF, 0, UF / ME + ZF],
            facing: pF,
            neighbourhood: LF.name
          })
        }))
      }));
      const LF = wE + qE / 2,
        yF = FF => {
          let {
            chunk: yF
          } = FF;
          return Math.hypot(yF[0] * ME + ME / 2 - LF, yF[2] * ME + ME / 2 - LF)
        };
      return FF.sort(((FF, LF) => yF(FF) - yF(LF)))
    }
    const PE = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      nE = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function IE(FF, LF) {
      switch (LF) {
        case "quarry":
          return tE.quarry;
        case "demolitionYard":
          return tE.industry;
        case "marketStreet":
          return tE.market;
        case "farm":
          return tE.farm;
        case "lumberMill":
          return tE.lumberMill;
        case "supermarket":
          return FF("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return FF(`greenvilleGame:${LF}`)
      }
    }

    function DE(FF) {
      let {
        controller: LF,
        children: yF
      } = FF;
      (0, vF.g)(HE, null);
      const [EF, UF] = (0, VF.useState)(null), [ZF, pF] = (0, VF.useState)(null);
      (0, CE.v)(ZF, ".RightElements"),
      function(FF) {
        const LF = (0, eE.e)(GF.q),
          yF = (0, GE.l)(JE.u);
        (0, VF.useLayoutEffect)((() => {
          if (!FF || null === LF || !yF) return;
          const EF = new ResizeObserver((() => {
            FF.style.setProperty("--greenville-top-bar-below", `${Math.ceil(LF-FF.getBoundingClientRect().top)}px`)
          }));
          return EF.observe(FF, {
            box: "border-box"
          }), () => {
            EF.disconnect(), FF.style.removeProperty("--greenville-top-bar-below")
          }
        }), [FF, LF, yF])
      }(EF);
      const uF = LF.getPlace(),
        HF = "hudTown" === (null === uF || void 0 === uF ? void 0 : uF.kind) ? uF : null;
      return (0, wF.jsx)(GF.f, {
        placement: "topRight",
        children: (0, wF.jsx)("div", {
          ref: UF,
          className: "GreenvilleHudColumn",
          children: (0, wF.jsxs)("div", {
            ref: pF,
            className: "GreenvilleHudColumnStack",
            children: [yF, HF && (0, wF.jsx)(KE, {
              levels: HF.levels
            }), "hudJob" === (null === uF || void 0 === uF ? void 0 : uF.kind) && (0, wF.jsx)(cE, {
              job: uF
            }), "hudHome" === (null === uF || void 0 === uF ? void 0 : uF.kind) && uF.bestTimes.length > 0 && (0, wF.jsx)(mE, {
              home: uF
            }), "hudSpleef" === (null === uF || void 0 === uF ? void 0 : uF.kind) && (0, wF.jsx)(yL.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, wF.jsx)(WE, {
                rows: [
                  ["greenvilleGame:spleefEliminations", uF.eliminations],
                  ["greenvilleGame:spleefWins", uF.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function WE(FF) {
      let {
        rows: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return (0, wF.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: LF.map((FF => {
          let [LF, EF] = FF;
          return (0, wF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yF(LF)
            }), (0, wF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, FL.f)(EF)
            })]
          }, LF)
        }))
      })
    }

    function KE(FF) {
      let {
        levels: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, wF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yF("greenvilleGame:jobs")
        }), (0, wF.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: EF.map(((FF, EF) => {
            const VF = LF[EF],
              UF = yF(`greenvilleGame:${FF}`);
            return (0, wF.jsxs)("li", {
              className: JF()("GreenvilleJobsStripJob", {
                Max: VF >= 50
              }),
              "aria-label": yF("greenvilleGame:jobLevel", {
                job: UF,
                level: VF
              }),
              children: [(0, wF.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, wF.jsx)(eF.d, {
                  itemName: PE[FF],
                  amount: 0
                })
              }), (0, wF.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: UF
              }), (0, wF.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: yF("greenvilleGame:levelShort", {
                  level: VF
                })
              })]
            }, FF)
          }))
        })]
      })
    }

    function cE(FF) {
      let {
        job: {
          stats: LF,
          next: yF
        }
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)(wF.Fragment, {
        children: [LF.length > 0 && (0, wF.jsx)(yL.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, wF.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: LF.map((FF => {
              let {
                stat: LF,
                value: yF,
                max: VF,
                boosted: UF
              } = FF;
              return (0, wF.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, wF.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: EF(nE[LF])
                }), (0, wF.jsxs)("span", {
                  className: JF()("GreenvilleTrackerValue", {
                    Boosted: UF
                  }),
                  children: [(0, FL.f)(yF), null !== VF && `/${(0,FL.f)(VF)}`]
                })]
              }, LF)
            }))
          })
        }), null !== yF && (0, wF.jsxs)(yL.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: EF("greenvilleGame:nextUnlock")
          }), (0, wF.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, wF.jsx)(eF.d, {
                itemName: yF.item,
                amount: 0
              })
            }), (0, wF.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, wF.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: EF(yF.nameKey)
              }), (0, wF.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: EF("greenvilleGame:unlockAtLevel", {
                  level: yF.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function mE(FF) {
      let {
        home: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, IF.H)(), VF = (0, Ly.i)("hiddenPlayerNames");
      return (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, wF.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, wF.jsx)(wL.b, {
            name: "trophy"
          }), yF("greenvilleGame:parkourBestTimes")]
        }), (0, wF.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: LF.bestTimes.slice(0, 3).map(((FF, LF) => {
            let {
              playerName: UF,
              seconds: ZF
            } = FF;
            return (0, wF.jsxs)("li", {
              className: JF()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === LF
              }),
              children: [(0, wF.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: LF + 1
              }), (0, wF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, bE.g)(UF, VF)
              }), (0, wF.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: yF("greenvilleGame:parkourTime", {
                  seconds: ZF.toLocaleString(EF.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${LF}|${UF}`)
          }))
        })]
      })
    }
    const hE = "greenvilleLevelUpsView";
    class zE {
      constructor(FF) {
        this.publishReveals = FF, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = FF => {
          var LF, yF;
          this.dispose(), this.heldAfterToken = null !== (LF = null === (yF = this.reveals[0]) || void 0 === yF ? void 0 : yF.token) && void 0 !== LF ? LF : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), FF)
        }, this.celebrate = (FF, LF) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: FF,
            gold: LF,
            token: ++this.token
          }])
        }, this.revealed = FF => {
          this.setReveals(this.reveals.filter((LF => LF.token !== FF)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((FF => FF.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Ir(FF) {
        const [LF, yF, EF] = FF;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: LF,
          level: yF,
          unlocks: EF.map((FF => {
            let [LF, yF, EF] = FF;
            return {
              item: LF,
              nameKey: yF,
              level: EF
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(FF) {
        this.reveals = FF, this.publishReveals(this.getReveals())
      }
    }
    const BE = [{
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
      oE = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      sE = Array.from({
        length: 16
      }, ((FF, LF) => ({
        "--angle": 360 * LF / 16 + LF % 3 * 7 + "deg",
        "--distance": 5 + LF % 4 * 1.2 + "rem",
        "--delay": LF % 5 * 30 + "ms"
      })));

    function SE(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(hE, null);
      const yF = LF.getReveals();
      return 0 === yF.length ? null : (0, kF.createPortal)((0, wF.jsx)(lE, {
        reveal: yF[0],
        onDone: LF.revealed
      }, yF[0].token), document.body)
    }

    function lE(FF) {
      let {
        reveal: LF,
        onDone: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), UF = (0, VF.useRef)(null), ZF = "levelUp" === LF.kind ? LF.unlocks : [], pF = 0 === ZF.length ? 2600 : 4200;
      return (0, VF.useLayoutEffect)((() => {
        const FF = document.querySelector(".GreenvilleTopBar");
        FF && UF.current.style.setProperty("--top-bar-bottom", `${FF.getBoundingClientRect().bottom}px`)
      }), []), (0, VF.useEffect)((() => {
        const FF = UF.current.animate(BE, {
          duration: pF,
          fill: "both"
        });
        return FF.onfinish = () => {
          yF(LF.token)
        }, () => {
          FF.onfinish = null, FF.cancel()
        }
      }), [LF, pF, yF]), (0, wF.jsxs)("div", {
        ref: UF,
        className: JF()("GreenvilleLevelUpReveal", {
          Plain: 0 === ZF.length
        }),
        style: {
          "--reveal-ms": `${pF}ms`,
          "--unlock-count": ZF.length
        },
        role: "status",
        children: [ZF.length > 0 && (0, wF.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, wF.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, wF.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, wF.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, wF.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: sE.map(((FF, LF) => (0, wF.jsx)("span", {
                style: FF
              }, LF)))
            }), (0, wF.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: ZF.map((FF => (0, wF.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, wF.jsx)(eF.d, {
                  itemName: FF.item,
                  amount: 0
                })
              }, `${FF.level}|${FF.nameKey}`)))
            })]
          })
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === LF.kind && (0, wF.jsx)(OE, {
            levelUp: LF
          }), "celebration" === LF.kind && (0, wF.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: EF(oE[LF.celebration], {
              gold: (0, FL.f)(LF.gold)
            })
          })]
        })]
      })
    }

    function OE(FF) {
      let {
        levelUp: {
          job: LF,
          level: yF,
          unlocks: EF
        }
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), UF = VF(`greenvilleGame:${LF}`);
      return (0, wF.jsxs)(wF.Fragment, {
        children: [EF.length > 0 && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: VF("greenvilleGame:levelUpUnlockHeading", {
              job: UF,
              level: 1 === EF.length ? EF[0].level : yF
            })
          }), (0, wF.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: EF.map((FF => (0, wF.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: VF(FF.nameKey)
            }, `${FF.level}|${FF.nameKey}`)))
          })]
        }), 0 === EF.length && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: VF("greenvilleGame:levelUpHeading")
          }), (0, wF.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: VF("greenvilleGame:jobLevel", {
              job: UF,
              level: yF
            })
          })]
        })]
      })
    }
    const jE = "greenvilleMarketView";

    function YE(FF) {
      return FF.map((FF => {
        let [LF, yF, EF, VF, UF, ZF] = FF;
        return {
          key: `${LF}|${yF}|${EF}|${VF}|${UF}`,
          icon: LF,
          target: [yF, EF, VF],
          item: UF,
          label: ZF
        }
      }))
    }

    function xE(FF, LF) {
      return LF > 0 ? FF + LF : 0
    }
    class TE {
      constructor(FF) {
        this.Hr = FF, this.view = null
      }
      getView() {
        return this.view
      }
      Ir(FF) {
        const LF = performance.now();
        switch (FF[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [yF, EF, VF, UF, ZF, pF] = FF;
            this.view = {
              job: {
                kind: yF,
                goods: EF,
                shelves: UF,
                speedyEndsAt: xE(LF, ZF),
                onTimeEndsAt: xE(LF, pF)
              },
              waypoints: YE(VF)
            };
            break
          }
          case "marketStock": {
            const [yF, EF, VF, UF, ZF] = FF;
            this.view = {
              job: {
                kind: yF,
                goods: EF,
                shelves: [],
                speedyEndsAt: xE(LF, UF),
                onTimeEndsAt: xE(LF, ZF)
              },
              waypoints: YE(VF)
            };
            break
          }
          case "marketDeliver": {
            const [yF, EF, VF, UF, ZF, pF] = FF;
            this.view = {
              job: {
                kind: yF,
                parcelsLeft: EF,
                delivered: VF,
                gold: UF,
                endsAt: LF + pF
              },
              waypoints: YE(ZF)
            };
            break
          }
        }
        this.Hr(this.view)
      }
    }
    var iE = yF(42466);
    const dE = [{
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

    function FV(FF) {
      var LF;
      let {
        controller: yF
      } = FF;
      (0, vF.g)(jE, null);
      const EF = null === (LF = yF.getView()) || void 0 === LF ? void 0 : LF.job;
      return "marketDeliver" !== (null === EF || void 0 === EF ? void 0 : EF.kind) ? null : (0, wF.jsx)(GF.f, {
        placement: "topCentre",
        children: (0, wF.jsx)(LV, {
          endsAt: EF.endsAt,
          delivered: EF.delivered
        })
      })
    }

    function LV(FF) {
      let {
        endsAt: LF,
        delivered: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), UF = (0, iE.e)(LF), ZF = (0, VF.useRef)(null), pF = (0, VF.useRef)(null), uF = (0, VF.useRef)({
        endsAt: LF,
        delivered: yF
      }), [HF, rF] = (0, VF.useState)(null);
      return (0, VF.useLayoutEffect)((() => {
        const FF = yF > uF.current.delivered ? Math.round((LF - uF.current.endsAt) / 1e3) : 0;
        var EF;
        (uF.current = {
          endsAt: LF,
          delivered: yF
        }, FF <= 0) || (rF((LF => {
          var yF;
          return {
            seconds: FF,
            token: (null !== (yF = null === LF || void 0 === LF ? void 0 : LF.token) && void 0 !== yF ? yF : 0) + 1
          }
        })), (0, NF.b)() || (null === (EF = pF.current) || void 0 === EF || EF.cancel(), pF.current = ZF.current.animate(dE, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [LF, yF]), (0, VF.useEffect)((() => () => {
        var FF;
        null === (FF = pF.current) || void 0 === FF || FF.cancel()
      }), []), (0, wF.jsxs)("div", {
        className: JF()("GreenvilleMarketCountdown Market", {
          Urgent: UF < 10
        }),
        role: "timer",
        children: [(0, wF.jsx)("div", {
          ref: ZF,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, iE.b)(UF)
        }), null !== HF && (0, wF.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            rF(null)
          },
          children: EF("greenvilleGame:marketCountdownAdded", {
            seconds: HF.seconds
          })
        }, HF.token)]
      })
    }

    function yV(FF) {
      var LF;
      let {
        controller: yF
      } = FF;
      (0, vF.g)(jE, null);
      const EF = null === (LF = yF.getView()) || void 0 === LF ? void 0 : LF.job;
      return EF ? (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === EF.kind && (0, wF.jsx)(UV, {
          shift: EF
        }), "marketDeliver" !== EF.kind && (0, wF.jsx)(EV, {
          task: EF
        })]
      }) : null
    }

    function EV(FF) {
      let {
        task: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)(), EF = "marketPick" === LF.kind && LF.goods.every((FF => {
        let [, LF] = FF;
        return 0 === LF
      }));
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yF("marketPick" === LF.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, wF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: LF.goods.map((FF => {
            let [LF, EF, VF] = FF;
            return (0, wF.jsxs)("li", {
              className: JF()("GreenvilleTrackerRow", {
                Done: 0 === EF
              }),
              children: [(0, wF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, wF.jsx)(eF.d, {
                  itemName: LF,
                  amount: 0
                })
              }), (0, wF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, pE.i)(yF, LF)
              }), (0, wF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [VF - EF, "/", VF]
              })]
            }, LF)
          }))
        }), EF && (0, wF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yF("greenvilleGame:marketPanelReturn")
        }), (0, wF.jsx)(VV, {
          speedyEndsAt: LF.speedyEndsAt,
          onTimeEndsAt: LF.onTimeEndsAt
        })]
      })
    }

    function VV(FF) {
      let {
        speedyEndsAt: LF,
        onTimeEndsAt: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), VF = (0, iE.e)(LF), UF = (0, iE.e)(yF);
      return VF > 0 ? (0, wF.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: EF("greenvilleGame:marketPanelSpeedy", {
          seconds: VF
        })
      }) : UF > 0 ? (0, wF.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: EF("greenvilleGame:marketPanelOnTime", {
          seconds: UF
        })
      }) : null
    }

    function UV(FF) {
      let {
        shift: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yF("greenvilleGame:marketPanelDeliveries")
        }), (0, wF.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, wF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yF("greenvilleGame:marketPanelParcels")
            }), (0, wF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: LF.parcelsLeft
            })]
          }), (0, wF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yF("greenvilleGame:marketPanelDelivered")
            }), (0, wF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: LF.delivered
            })]
          }), (0, wF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yF("greenvilleGame:marketPanelEarned")
            }), (0, wF.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, wF.jsx)(eF.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, wF.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, FL.f)(LF.gold)
            })]
          })]
        }), 0 === LF.parcelsLeft && (0, wF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yF("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var ZV = yF(65283);
    const pV = [1, .8, .2],
      uV = .02,
      HV = [];
    class NV {
      constructor(FF, LF) {
        this.api = FF, this.market = LF, this.shelves = HV, this.goods = new Map
      }
      frame() {
        var FF;
        const LF = null === (FF = this.market.getView()) || void 0 === FF ? void 0 : FF.job,
          yF = "marketPick" === (null === LF || void 0 === LF ? void 0 : LF.kind) ? LF.shelves : HV;
        if (yF !== this.shelves) {
          this.shelves = yF;
          for (const [FF, LF] of this.goods) {
            yF.some((LF => {
              let [yF] = LF;
              return yF === FF
            })) || (this.disposeMeshes(LF), this.goods.delete(FF))
          }
          for (const [FF, LF] of yF) this.goods.has(FF) || this.goods.set(FF, [this.buildMesh(LF, !1), this.buildMesh(LF, !0)])
        }
      }
      dispose() {
        for (const FF of this.goods.values()) this.disposeMeshes(FF);
        this.goods.clear(), this.shelves = HV
      }
      buildMesh(FF, LF) {
        const yF = [FF[0], FF[1], FF[2]],
          EF = [],
          VF = [];
        for (let UF = 0; UF < FF.length; UF += 6) {
          const ZF = [FF[UF] - yF[0] - uV, FF[UF + 1] - yF[1] - uV, FF[UF + 2] - yF[2] - uV],
            pF = [FF[UF + 3] - yF[0] + uV, FF[UF + 4] - yF[1] + uV, FF[UF + 5] - yF[2] + uV],
            uF = [pF[0] - ZF[0], pF[1] - ZF[1], pF[2] - ZF[2]],
            HF = [(ZF[0] + pF[0]) / 2, (ZF[1] + pF[1]) / 2, (ZF[2] + pF[2]) / 2];
          LF ? (0, ZV.d)(EF, VF, HF, uF, .06) : (0, ZV.j)(EF, VF, HF, uF)
        }
        return this.api.createGameMesh({
          positions: EF,
          indices: VF
        }, {
          rgb: pV,
          alpha: LF ? .85 : .14
        }, yF)
      }
      disposeMeshes(FF) {
        for (const LF of FF) this.api.disposeGameMesh(LF)
      }
    }
    const rV = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      AV = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function CV(FF) {
      let {
        market: LF,
        markers: yF
      } = FF;
      (0, vF.g)(jE, null);
      const EF = LF.getView();
      if (null === EF || void 0 === EF || !EF.waypoints.length) return null;
      const {
        job: VF,
        waypoints: UF
      } = EF, ZF = "marketDeliver" === VF.kind ? [] : VF.goods;
      return (0, wF.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: UF.map((FF => {
          var LF, EF;
          return (0, wF.jsx)(JV, {
            waypoint: FF,
            left: null !== (LF = null === (EF = ZF.find((LF => {
              let [yF] = LF;
              return yF === FF.item
            }))) || void 0 === EF ? void 0 : EF[1]) && void 0 !== LF ? LF : null,
            bind: yF.waypoints.bindMarker(FF.key)
          }, FF.key)
        }))
      })
    }

    function JV(FF) {
      let {
        waypoint: {
          icon: LF,
          item: yF,
          label: EF
        },
        left: VF,
        bind: UF
      } = FF;
      return (0, wF.jsxs)(GV, {
        bind: UF,
        look: AV[LF],
        label: EF,
        children: [null !== yF && (0, wF.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, wF.jsx)(eF.d, {
            itemName: yF,
            amount: 0
          })
        }), null !== VF && (0, wF.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", VF]
        }), null === yF && (0, wF.jsx)(wL.b, {
          name: rV[LF]
        })]
      })
    }

    function GV(FF) {
      let {
        bind: LF,
        look: yF,
        label: EF,
        extra: VF,
        children: UF
      } = FF;
      return (0, wF.jsxs)("div", {
        ref: LF,
        className: JF()("GreenvilleMarketWaypoint", {
          House: "house" === yF,
          Shelf: "shelf" === yF
        }),
        children: ["house" === yF && (0, wF.jsx)(eV, {}), (0, wF.jsx)(yL.d, {
          level: "plain" === yF ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: UF
        }), VF, (0, wF.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== EF && (0, wF.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: EF
          }), (0, wF.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function eV() {
      const FF = (0, VF.useRef)(null);
      return (0, oy.e)(FF), (0, wF.jsx)("span", {
        ref: FF,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const bV = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class vV {
      constructor(FF) {
        this.market = FF, this.waypoints = new HF.d(bV, "greenvilleGame:marketDistance")
      }
      frame(FF, LF) {
        this.waypoints.setRender(FF);
        const yF = this.market.getView();
        if (yF && this.waypoints.hasMarkers())
          for (const {
              key: EF,
              icon: VF,
              target: UF
            }
            of yF.waypoints) {
            const [FF, ZF, pF] = UF;
            if (this.waypoints.update(EF, FF, ZF + 1, pF, LF), "marketShelf" === VF && "marketPick" === yF.job.kind) {
              const yF = null !== LF && Math.hypot(FF - LF[0], pF - LF[2]) < 6;
              this.waypoints.toggleClass(EF, "Near", yF)
            }
          }
      }
    }
    const QV = "greenvilleMapView",
      MV = {
        open: !1
      };
    class wV extends bL {
      constructor(FF, LF, yF) {
        super(MV, FF, LF), this.nav = yF, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(FF) {
        super.set(FF), this.nav.setFullMapOpen(FF.open)
      }
    }
    var aV = yF(65722),
      RV = yF(65733);
    const qV = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function gV(FF, LF) {
      return LF.map(((LF, yF) => {
        const EF = LF.lastIndexOf(" "),
          VF = LF.slice(EF + 1);
        let UF = qV[VF];
        return void 0 === UF && (console.warn(`Greenville street "${LF}" has no suffix abbreviation`), UF = VF), {
          axis: FF,
          line: yF,
          name: LF,
          shortName: LF.slice(0, EF),
          suffix: UF
        }
      }))
    }
    const fV = {
        eastWest: gV("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: gV("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      tV = {
        kind: "outside"
      };

    function XV(FF, LF, yF) {
      return 100 * (FF + 1) + LF + (yF ? 1 : 0)
    }

    function kV(FF, LF, yF, EF) {
      return {
        x0: wE + FF,
        z0: wE + LF,
        x1: wE + FF + yF - 1,
        z1: wE + LF + EF - 1
      }
    }
    let PV = null;

    function nV(FF, LF, yF, EF) {
      if (EF && "outside" !== EF.kind) {
        const {
          box: yF
        } = EF;
        if (!gE(yF, FF, LF) && gE({
            x0: yF.x0 - 2,
            z0: yF.z0 - 2,
            x1: yF.x1 + 2,
            z1: yF.z1 + 2
          }, FF, LF)) return EF
      }
      return function(FF, LF, yF) {
        const {
          eastWest: EF,
          northSouth: VF
        } = fV;
        switch (FF.kind) {
          case "outside":
            return tV;
          case "street": {
            const LF = FF.segment * RE + aE,
              yF = FF.line * RE;
            return {
              kind: "street",
              box: "eastWest" === FF.axis ? kV(LF, yF, RE - aE, aE) : kV(yF, LF, aE, RE - aE),
              street: fV[FF.axis][FF.line],
              block: 100 * (FF.segment + 1)
            }
          }
          case "junction": {
            const UF = kV(FF.column * RE, FF.row * RE, aE, aE),
              ZF = [EF[FF.row], VF[FF.column]],
              pF = "street" === (null === yF || void 0 === yF ? void 0 : yF.kind) ? yF.street : "junction" === (null === yF || void 0 === yF ? void 0 : yF.kind) ? yF.along : null,
              uF = pF && ZF.includes(pF) ? pF : Math.abs(Math.sin(LF)) > Math.abs(Math.cos(LF)) ? ZF[0] : ZF[1];
            return {
              kind: "junction",
              box: UF,
              along: uF,
              cross: uF === ZF[0] ? ZF[1] : ZF[0]
            }
          }
          case "plot": {
            const LF = FF.column * RE + aE + FF.dx * aE,
              yF = FF.row * RE + aE + FF.dz * aE,
              VF = 0 === FF.dz;
            return {
              kind: "plot",
              box: kV(LF, yF, aE, aE),
              plotId: (UF = (wE + LF) / aE, ZF = (wE + yF) / aE, PV || (PV = new Map(kE().map(((FF, LF) => {
                let {
                  chunk: yF
                } = FF;
                return [`${yF[0]},${yF[2]}`, LF + 1]
              })))), PV.get(`${UF},${ZF}`)),
              number: XV(FF.column, 0 === FF.dx ? 30 : 70, VF),
              street: EF[VF ? FF.row : FF.row + 1],
              neighbourhood: FF.neighbourhood
            }
          }
          case "tile": {
            const {
              column: LF,
              row: yF,
              district: VF
            } = FF;
            return {
              kind: "tile",
              box: kV(LF * RE + aE, yF * RE + aE, RE - aE, RE - aE),
              district: VF,
              number: XV(LF, 50, !0),
              street: EF[yF]
            }
          }
        }
        var UF, ZF
      }(function(FF, LF) {
        const yF = FF - wE,
          EF = LF - wE;
        if (yF < 0 || EF < 0 || yF >= qE || EF >= qE) return {
          kind: "outside"
        };
        const VF = Math.floor(yF / RE),
          UF = Math.floor(EF / RE),
          ZF = yF - VF * RE - aE,
          pF = EF - UF * RE - aE;
        if (ZF < 0 && pF < 0) return {
          kind: "junction",
          column: VF,
          row: UF
        };
        if (pF < 0) return {
          kind: "street",
          axis: "eastWest",
          line: UF,
          segment: VF
        };
        if (ZF < 0) return {
          kind: "street",
          axis: "northSouth",
          line: VF,
          segment: UF
        };
        const uF = fE[UF][VF];
        return "residential" === uF.kind ? {
          kind: "plot",
          column: VF,
          row: UF,
          dx: Math.floor(ZF / aE),
          dz: Math.floor(pF / aE),
          neighbourhood: uF.name
        } : {
          kind: "tile",
          column: VF,
          row: UF,
          district: uF.district
        }
      }(FF, LF), yF, EF)
    }

    function IV(FF) {
      switch (FF.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${FF.along.name}|${FF.cross.name}`;
        case "plot":
        case "tile":
          return `${FF.kind}|${FF.number}|${FF.street.name}`;
        case "street":
          return `street|${FF.block}|${FF.street.name}`
      }
    }
    const DV = vE.g.qr,
      WV = {
        origin: wE,
        size: qE,
        Ry: -2 * DV,
        qy: 4 * DV
      },
      KV = new Set(["quarry", "industry"]);
    const cV = {
        origin: 1562 * DV,
        size: 13 * DV,
        Ry: 0,
        qy: 5 * DV
      },
      mV = yF.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var hV = yF(65744),
      zV = yF(65724),
      BV = yF(43385),
      oV = yF(43380),
      sV = yF(894);
    const SV = vE.g.qr;
    class lV {
      constructor(FF, LF, yF) {
        this.api = FF, this.map = LF, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(SV, SV), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.yJ = !1, this.ids = new Uint16Array(SV * SV), this.tops = new Int32Array(SV * SV), this.edgeIds = new Uint16Array(SV), this.edgeTops = new Int32Array(SV), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = FF => {
          this.cancelIdle = null;
          let LF = !1;
          const yF = performance.now();
          let EF = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const VF of this.order) {
              if (!this.readVersions(VF)) continue;
              const UF = !FF.didTimeout && FF.timeRemaining() < 2;
              if (!EF && (UF || performance.now() - yF > 6)) {
                LF = !0;
                break
              }
              EF = !1, this.versions.set(this.current, VF * this.layers), this.paint(VF % this.columns, Math.floor(VF / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(LF ? 0 : 500)
        };
        const {
          origin: EF,
          size: VF,
          Ry: UF,
          qy: ZF
        } = LF.area;
        this.columns = VF / SV, this.lowestLayer = UF / SV, this.layers = (ZF - UF) / SV, this.plots = new Set(yF.map((FF => {
          let {
            chunkX: LF,
            chunkZ: yF
          } = FF;
          return yF * this.columns + LF
        }))), this.heights = new Int32Array(VF * VF).fill(BV.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = VF, this.canvas.height = VF, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== yF.length ? (this.focusOn(EF + VF / 2, EF + VF / 2), Promise.all([(0, oV.c)(), this.drawBakedMap()]).then((FF => {
          let [LF] = FF;
          this.colours = {
            lookup: LF,
            drawn: LF.getDrawnIds()
          }
        }), (FF => {
          console.error("Greenville map: block colours failed to load", FF)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(FF) {
        this.host = FF, null === FF || void 0 === FF || FF.replaceChildren(this.canvas)
      }
      focusOn(FF, LF) {
        const {
          columns: yF
        } = this, {
          origin: EF
        } = this.map.area, VF = Math.min(yF - 1, Math.max(0, Math.floor((FF - EF) / SV))), UF = Math.min(yF - 1, Math.max(0, Math.floor((LF - EF) / SV)));
        VF === this.focus.column && UF === this.focus.row || (this.focus = {
          column: VF,
          row: UF
        }, this.order = [...this.plots].sort(((FF, LF) => Math.hypot(FF % yF - VF, Math.floor(FF / yF) - UF) - Math.hypot(LF % yF - VF, Math.floor(LF / yF) - UF))))
      }
      forget(FF, LF) {
        const yF = LF * this.columns + FF;
        this.stale[yF] = 1, this.versions.fill(NaN, yF * this.layers, (yF + 1) * this.layers)
      }
      dispose() {
        var FF, LF;
        null !== this.timer && clearTimeout(this.timer), null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.host = null, this.yJ = !0, null === (LF = this.baked) || void 0 === LF || LF.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const FF = await fetch(this.map.imageUrl);
          if (!FF.ok) throw new Error(`HTTP ${FF.status}`);
          const LF = await createImageBitmap(await FF.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.yJ) return void LF.close();
          this.baked = LF, this.context.drawImage(LF, 0, 0)
        } catch (FF) {
          console.error("Greenville map: the baked map failed to load", FF)
        }
      }
      schedule(FF) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, sV.i)(this.pass, {
            timeoutMs: 1e3
          })
        }), FF)
      }
      readVersions(FF) {
        const {
          origin: LF
        } = this.map.area, yF = LF / SV + FF % this.columns, EF = LF / SV + Math.floor(FF / this.columns);
        let VF = !1;
        for (let ZF = 0; ZF < this.layers; ZF++) {
          var UF;
          const LF = null !== (UF = this.api.getChunkVersion(yF, this.lowestLayer + ZF, EF)) && void 0 !== UF ? UF : 0;
          this.current[ZF] = LF, VF ||= LF !== this.versions[FF * this.layers + ZF]
        }
        return VF
      }
      repaintIfPainted(FF, LF) {
        const yF = LF * this.columns + FF;
        FF < this.columns && LF < this.columns && 1 === this.painted[yF] && this.versions.fill(NaN, yF * this.layers, (yF + 1) * this.layers)
      }
      storeHeights(FF, LF) {
        const {
          size: yF
        } = this.map.area;
        let EF = !1,
          VF = !1;
        for (let UF = 0; UF < this.ids.length; UF++) {
          const ZF = UF % SV,
            pF = Math.floor(UF / SV),
            uF = (LF * SV + pF) * yF + FF * SV + ZF,
            HF = 0 === this.ids[UF] ? BV.f : this.tops[UF];
          this.heights[uF] !== HF && (EF ||= ZF === SV - 1, VF ||= pF === SV - 1, this.heights[uF] = HF)
        }
        EF && this.repaintIfPainted(FF + 1, LF), VF && this.repaintIfPainted(FF, LF + 1)
      }
      readEdgeHeights(FF, LF, yF, EF, VF) {
        const {
          origin: UF,
          size: ZF,
          Ry: pF,
          qy: uF
        } = this.map.area;
        this.api.readColumnTops(FF, LF, yF, EF, pF, uF, VF, this.edgeIds, this.edgeTops);
        const HF = yF - FF;
        for (let NF = 0; NF < SV; NF++) {
          const yF = (LF - UF + Math.floor(NF / HF)) * ZF + FF - UF + NF % HF;
          this.heights[yF] = 0 === this.edgeIds[NF] ? BV.f : this.edgeTops[NF]
        }
      }
      paint(FF, LF, yF, EF) {
        const {
          origin: VF,
          size: UF,
          Ry: ZF,
          qy: pF
        } = this.map.area, uF = LF * this.columns + FF, HF = 1 === this.stale[uF];
        this.stale[uF] = 0;
        const NF = VF + FF * SV,
          rF = VF + LF * SV,
          AF = UF - (FF + 1) * SV,
          {
            ids: CF,
            tops: JF,
            heights: GF
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(HF && (this.context.clearRect(AF, LF * SV, SV, SV), this.baked && this.context.drawImage(this.baked, AF, LF * SV, SV, SV, AF, LF * SV, SV, SV), CF.fill(0), this.storeHeights(FF, LF)));
        this.painted[uF] = 1, this.api.readColumnTops(NF, rF, NF + SV, rF + SV, ZF, pF, EF, CF, JF), this.storeHeights(FF, LF), this.plots.has(uF - 1) || this.readEdgeHeights(NF - 1, rF, NF, rF + SV, EF), this.plots.has(uF - this.columns) || this.readEdgeHeights(NF, rF - 1, NF + SV, rF, EF);
        const eF = this.image.data;
        for (let bF = 0; bF < SV; bF++)
          for (let EF = 0; EF < SV; EF++) {
            const VF = 4 * (bF * SV + SV - 1 - EF),
              ZF = CF[bF * SV + EF];
            if (0 === ZF) {
              eF[VF + 3] = 0;
              continue
            }
            const pF = FF * SV + EF,
              uF = LF * SV + bF;
            yF.drawPixel(eF, VF, ZF, JF[bF * SV + EF], GF[(uF - 1) * UF + pF], GF[uF * UF + pF - 1])
          }
        this.context.putImageData(this.image, AF, LF * SV)
      }
    }
    const OV = 5 * Math.PI / 180,
      jV = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class YV {
      constructor(FF) {
        this.onTerrainHost = FF, this.terrainHost = null, this.zr = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...jV
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = FF => {
          this.terrainHost = FF, this.onTerrainHost()
        }, this.mountWorld = FF => {
          var LF;
          this.zr = FF, this.written = {
            ...jV
          }, null === (LF = this.worldResize) || void 0 === LF || LF.disconnect(), this.worldResize = null, FF && (this.worldResize = new ResizeObserver((FF => {
            let [LF] = FF;
            this.worldPx = {
              width: LF.contentRect.width,
              height: LF.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(FF))
        }, this.mountArrow = FF => {
          var LF;
          this.arrowTrack = FF, this.arrow = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".GreenvilleNavArrow")) && void 0 !== LF ? LF : null, this.written = {
            ...jV
          }
        }, this.mountGoal = FF => {
          this.goalTrack = FF, FF && (FF.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(FF) {
        this.goal = FF, this.goalTrack && (this.goalTrack.hidden = null === FF), this.written.left = NaN
      }
      write(FF, LF, yF, EF, VF, UF, ZF) {
        const {
          zr: pF,
          arrowTrack: uF,
          arrow: HF,
          written: NF
        } = this;
        if (!pF || !uF || !HF) return;
        const rF = Math.abs(Math.atan2(Math.sin(yF - NF.heading), Math.cos(yF - NF.heading))),
          AF = UF !== NF.scale,
          {
            width: CF,
            height: JF
          } = this.worldPx,
          GF = AF || !(Math.hypot((EF - NF.left) * CF, (VF - NF.top) * JF) < 1),
          eF = AF || !(Math.hypot(FF - NF.u, LF - NF.v) * Math.min(CF, JF) * UF < 1);
        GF && (this.written.left = EF, this.written.top = VF, pF.style.transform = `translate(${100*EF}%, ${100*VF}%) scale(${UF})`, this.writeGoal(EF, VF, UF)), eF && (this.written.u = FF, this.written.v = LF, uF.style.transform = `translate(${100*FF}%, ${100*LF}%)`), (AF || rF >= OV) && (HF.style.transform = `translate(-50%, -50%) scale(${1/UF}) rotate(${180+180*yF/Math.PI}deg)`, this.written.heading = yF), AF && (pF.style.setProperty("--greenville-map-unzoom", String(1 / UF)), pF.style.setProperty("--greenville-map-fade", String(ZF)), this.written.scale = UF)
      }
      writeGoal(FF, LF, yF) {
        const {
          goal: EF,
          goalTrack: VF
        } = this;
        if (!EF || !VF) return;
        const UF = FF + EF[0] * yF - .5,
          ZF = LF + EF[1] * yF - .5,
          pF = Math.min(1, .4 / Math.max(Math.abs(UF), Math.abs(ZF)));
        VF.style.transform = `translate(${100*(.5+UF*pF)}%, ${100*(.5+ZF*pF)}%)`
      }
    }
    const xV = "greenvilleNavAddress",
      TV = "greenvilleNavPlots",
      iV = "greenvilleNavMarkers",
      dV = {
        kind: "outside"
      };
    class FU {
      constructor(FF, LF, yF, EF) {
        this.map = FF, this.publishAddress = LF, this.publishPlots = yF, this.publishMarkers = EF, this.address = dV, this.addressKey = IV(dV), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = zV.h, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new YV(this.placeTerrain), this.fullMap = new YV(this.placeTerrain);
        const {
          origin: VF,
          size: UF
        } = FF.area;
        this.logLocalScale = Math.log(UF / 80), this.plots = {
          plots: (FF.city ? kE() : []).map(((FF, LF) => {
            let {
              chunk: yF,
              facing: EF
            } = FF;
            return {
              plotId: LF + 1,
              chunkX: yF[0] - VF / vE.g.qr,
              chunkZ: yF[2] - VF / vE.g.qr,
              facing: EF,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(FF) {
        this.terrain = new lV(FF, this.map, this.plots.plots)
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
      setGoal(FF) {
        const {
          origin: LF,
          size: yF
        } = this.map.area;
        this.minimap.setGoal(FF && [(LF + yF - FF.x) / yF, (FF.z - LF) / yF])
      }
      Ir(FF) {
        const LF = [...this.plots.plots];
        for (const [UF, ZF, pF] of "plotsAll" === FF[0] ? FF[1] : [FF[1]]) {
          const FF = LF[UF - 1];
          var yF;
          if (FF.state === ZF && FF.mine === pF || (LF[UF - 1] = {
              ...FF,
              state: ZF,
              mine: pF
            }), FF.state !== ZF) null === (yF = this.terrain) || void 0 === yF || yF.forget(FF.chunkX, FF.chunkZ)
        }
        this.plots = {
          plots: LF,
          animate: "plotsOne" === FF[0]
        };
        const EF = LF.find((FF => FF.mine)),
          VF = this.map.area.origin / vE.g.qr;
        this.homeGate = EF ? function(FF, LF, yF) {
          const EF = FF[0] * ME,
            VF = FF[2] * ME,
            UF = ME / 2 + .5;
          return "north" === LF ? [EF + UF, VF - yF] : [EF + ME - UF, VF + ME + yF]
        }([EF.chunkX + VF, 0, EF.chunkZ + VF], EF.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(FF) {
        this.markers = FF.map((FF => {
          const [LF, yF] = [this.toMapUnits(FF[2]), this.toMapUnits(FF[3])];
          return "mapPlace" === FF[0] ? {
            kind: "place",
            place: FF[1],
            x: LF,
            z: yF
          } : {
            kind: "npc",
            face: null === FF[1] ? "npc" : `npc_${FF[1]}`,
            x: LF,
            z: yF
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(FF) {
        FF !== this.fullMapOpen && (this.fullMapOpen = FF, this.fullMapZoom = zV.h, this.placeTerrain())
      }
      setFullMapZoom(FF) {
        this.fullMapZoom = FF
      }
      frame(FF, LF, yF) {
        if (!LF) return;
        const EF = Math.floor(LF[0]),
          VF = Math.floor(LF[1]),
          UF = Math.floor(LF[2]),
          {
            origin: ZF,
            size: pF
          } = this.map.area;
        if (EF !== this.block.x || VF !== this.block.y || UF !== this.block.z) {
          EF === this.block.x && UF === this.block.z || (this.terrain.focusOn(EF, UF), this.address = nV(EF, UF, FF.cameraHeading, this.address)), this.block = {
            x: EF,
            y: VF,
            z: UF
          };
          const LF = this.map.city && (uF = this.address, HF = VF, NF = this.inSewers, !(HF >= (NF ? -1 : -3)) && ("street" === uF.kind || "junction" === uF.kind || "tile" === uF.kind && !KV.has(uF.district))),
            yF = IV(this.address);
          yF === this.addressKey && LF === this.inSewers || (this.addressKey = yF, this.inSewers = LF, this.publishAddress(this.address))
        }
        var uF, HF, NF;
        const rF = performance.now(),
          AF = function(FF, LF, yF, EF) {
            return !FF || EF || "tile" === LF.kind && "quarry" === LF.district ? 1 : yF || "plot" !== LF.kind && "tile" !== LF.kind ? 0 : 1
          }(this.map.city, this.address, yF, this.inSewers);
        if (this.zoom !== AF) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const FF = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(rF - this.lastFrameMs) / 150);
          this.zoom += (AF - this.zoom) * (Number.isNaN(FF) ? 1 : FF), Math.abs(AF - this.zoom) < .002 && (this.zoom = AF)
        }
        this.lastFrameMs = rF;
        const CF = (ZF + pF - LF[0]) / pF,
          JF = (LF[2] - ZF) / pF,
          GF = FF.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: FF,
            x: LF,
            y: yF
          } = this.fullMapZoom;
          this.fullMap.write(CF, JF, GF, LF, yF, FF, 0)
        } else if (this.isMapShown()) {
          const FF = Math.exp(this.zoom * this.logLocalScale),
            LF = CF + (.5 - CF) * this.zoom - CF * FF,
            yF = JF + (.5 - JF) * this.zoom - JF * FF;
          this.minimap.write(CF, JF, GF, LF, yF, FF, this.zoom)
        }
      }
      toMapUnits(FF) {
        return (FF - this.map.area.origin) / vE.g.qr
      }
    }
    const LU = qE / vE.g.qr,
      yU = `matrix(-1 0 0 1 ${LU} 0)`,
      EU = .08,
      VU = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      UU = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      ZU = {
        quarry: PE.mining,
        industry: PE.demolition,
        market: PE.market,
        lumberMill: PE.woodcutting,
        farm: PE.farming,
        dealership: "Light Blue Car"
      },
      pU = {
        drillBay: PE.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: PE.demolition,
        farmField: PE.farming,
        woods: PE.woodcutting
      },
      uU = fE.flatMap(((FF, LF) => FF.map(((FF, yF) => ({
        tile: FF,
        x: 1 + 3 * yF,
        z: 1 + 3 * LF
      }))))),
      HU = uU.flatMap((FF => {
        let {
          tile: LF,
          x: yF,
          z: EF
        } = FF;
        return "residential" === LF.kind ? [] : [{
          tile: LF,
          x: yF,
          z: EF
        }]
      })),
      NU = uU.flatMap((FF => {
        let {
          tile: LF,
          x: yF,
          z: EF
        } = FF;
        return "residential" === LF.kind ? [{
          name: LF.name,
          x: yF,
          z: EF
        }] : []
      })),
      rU = [...fV.eastWest, ...fV.northSouth],
      AU = {
        "--greenville-sewers-fog": 32 / (2 * qE) * 100 + "%"
      },
      CU = {
        "--greenville-map-tile": 2 / LU * 100 + "cqw"
      };

    function JU(FF, LF) {
      return {
        left: (LU - FF) / LU * 100 + "%",
        top: LF / LU * 100 + "%"
      }
    }

    function GU(FF) {
      let {
        axis: LF,
        line: yF
      } = FF;
      const EF = .3,
        VF = 3 * yF + EF,
        UF = LU - .6;
      return "eastWest" === LF ? {
        x: EF,
        y: VF,
        width: UF,
        height: .4
      } : {
        x: VF,
        y: EF,
        width: .4,
        height: UF
      }
    }

    function eU(FF) {
      let {
        controller: LF,
        full: yF = !1
      } = FF;
      const EF = yF ? LF.fullMap : LF.minimap;
      (0, vF.g)(TV, null), (0, vF.g)(xV, null);
      const VF = LF.isInSewers(),
        {
          plots: UF,
          animate: ZF
        } = LF.getPlots(),
        {
          city: pF
        } = LF.map;
      return (0, wF.jsxs)("div", {
        className: JF()("GreenvilleNavMap", {
          Full: yF,
          Sewers: VF
        }),
        style: yF ? CU : void 0,
        children: [(0, wF.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: EF.mountWorld,
          children: (0, wF.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [pF && (0, wF.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${LU} ${LU}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, wF.jsxs)("g", {
                transform: yU,
                children: [(0, wF.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: LU,
                  height: LU
                }), rU.map((FF => (0, wF.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...GU(FF)
                }, FF.name))), HU.map((FF => {
                  let {
                    tile: LF,
                    x: yF,
                    z: EF
                  } = FF;
                  return (0, wF.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": LF.district,
                    x: yF,
                    y: EF,
                    width: 2,
                    height: 2
                  }, LF.district)
                })), UF.map((FF => (0, wF.jsx)(QU, {
                  plot: FF,
                  animate: ZF
                }, FF.plotId)))]
              })
            }), (0, wF.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: EF.mountTerrain
            }), pF && (0, wF.jsxs)(wF.Fragment, {
              children: [(0, wF.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${LU} ${LU}`,
                preserveAspectRatio: "none",
                children: (0, wF.jsx)("g", {
                  transform: yU,
                  children: UF.map((FF => (0, wF.jsx)("rect", {
                    className: JF()("GreenvilleNavLot", {
                      Vacant: "vacant" === FF.state,
                      Loading: "loading" === FF.state,
                      Mine: FF.mine
                    }),
                    x: FF.chunkX + EU,
                    y: FF.chunkZ + EU,
                    width: .84,
                    height: .84
                  }, FF.plotId)))
                })
              }), VF && (0, wF.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: mV,
                alt: "",
                draggable: !1
              }), HU.map((FF => {
                let {
                  tile: LF,
                  x: yF,
                  z: EF
                } = FF;
                const VF = ZU[LF.district];
                return VF && (0, wF.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: JU(yF + 1, EF + 1),
                  children: (0, wF.jsx)(eF.d, {
                    itemName: VF,
                    amount: 0
                  })
                }, LF.district)
              })), yF && (0, wF.jsx)(bU, {}), (0, wF.jsx)(vU, {
                controller: LF
              })]
            }), (0, wF.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: EF.mountArrow,
              children: [VF && (0, wF.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: AU
              }), (0, wF.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, wF.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, wF.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), UF.map((FF => FF.mine && (0, wF.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: JU(FF.chunkX + .5, FF.chunkZ + ("north" === FF.facing ? 0 : 1)),
              children: (0, wF.jsx)(wL.b, {
                name: "house"
              })
            }, FF.plotId)))]
          })
        }), !yF && (0, wF.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: LF.minimap.mountGoal,
          children: (0, wF.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, wF.jsx)(wL.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function bU() {
      return (0, wF.jsxs)(wF.Fragment, {
        children: [HU.map((FF => {
          let {
            tile: LF,
            x: yF,
            z: EF
          } = FF;
          return (0, wF.jsx)("span", {
            className: JF()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: LF.district in ZU
            }),
            style: JU(yF + 1, EF + 1),
            children: tE[LF.district]
          }, LF.district)
        })), NU.map((FF => {
          let {
            name: LF,
            x: yF,
            z: EF
          } = FF;
          return (0, wF.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: JU(yF + 1, EF + 1),
            children: LF
          }, LF)
        }))]
      })
    }

    function vU(FF) {
      let {
        controller: LF
      } = FF;
      return (0, vF.g)(iV, null), (0, wF.jsx)(wF.Fragment, {
        children: LF.getMarkers().map(((FF, LF) => (0, wF.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: JU(FF.x, FF.z),
          children: ["npc" === FF.kind && (0, wF.jsx)(hV.b, {
            icon: FF.face
          }), "place" === FF.kind && (0, wF.jsx)(eF.d, {
            itemName: pU[FF.place],
            amount: 0
          })]
        }, LF)))
      })
    }
    const QU = (0, VF.memo)((function(FF) {
      let {
        plot: LF,
        animate: yF
      } = FF;
      const EF = (0, VF.useRef)(null),
        UF = (0, VF.useRef)(LF.state),
        ZF = (0, VF.useRef)(null);
      return (0, VF.useLayoutEffect)((() => {
        var FF;
        const VF = UF.current;
        UF.current = LF.state, VF !== LF.state && (null === (FF = ZF.current) || void 0 === FF || FF.cancel(), yF && !(0, NF.b)() && ("built" === LF.state ? ZF.current = EF.current.animate(VU, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === LF.state && (ZF.current = EF.current.animate(UU, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [LF.state]), (0, VF.useEffect)((() => () => {
        var FF;
        null === (FF = ZF.current) || void 0 === FF || FF.cancel()
      }), []), (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: LF.chunkX + EU,
          y: LF.chunkZ + EU,
          width: .84,
          height: .84
        }), (0, wF.jsx)("rect", {
          ref: EF,
          className: JF()("GreenvilleNavPlotRoof", {
            Loading: "loading" === LF.state,
            Built: "built" === LF.state,
            Mine: LF.mine
          }),
          x: LF.chunkX + EU,
          y: LF.chunkZ + EU,
          width: .84,
          height: .84
        })]
      })
    }));

    function MU(FF) {
      let {
        controller: LF,
        nav: yF
      } = FF;
      const EF = (0, vF.g)(QV, LF.getView()),
        {
          t: UF
        } = (0, IF.H)(),
        ZF = (0, VF.useRef)(null);
      return (0, wF.jsx)(kL, {
        open: EF.open,
        onDismiss: LF.dismiss,
        title: UF("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, wF.jsxs)("div", {
          ref: ZF,
          className: "GreenvilleMapFrame",
          children: [(0, wF.jsx)(eU, {
            controller: yF,
            full: !0
          }), (0, wF.jsx)(wU, {
            frame: ZF,
            nav: yF
          })]
        })
      })
    }

    function wU(FF) {
      let {
        frame: LF,
        nav: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)(), UF = (0, RV.e)(LF, !0, "", 1);
      return (0, VF.useEffect)((() => {
        yF.setFullMapZoom(UF.view)
      }), [yF, UF.view]), (0, wF.jsx)(aV.e, {
        zoom: UF,
        zoomInLabel: EF("greenvilleGame:mapZoomIn"),
        zoomOutLabel: EF("greenvilleGame:mapZoomOut")
      })
    }
    var aU = yF(1958);

    function RU(FF) {
      let {
        controller: LF,
        onOpen: yF
      } = FF;
      const [EF, UF] = (0, VF.useState)((() => LF.isMapShown()));
      (0, vF.f)(xV, (() => {
        UF(LF.isMapShown())
      }));
      const ZF = (0, bF.c)(),
        {
          isTouchScreen: pF
        } = (0, PF.k)(["isTouchScreen"]),
        {
          t: uF
        } = (0, IF.H)(),
        [HF, NF] = (0, VF.useState)(null);
      return function(FF) {
        (0, VF.useLayoutEffect)((() => {
          if (!FF) return;
          const LF = FF.closest(".GreenvilleHudColumnStack"),
            yF = new ResizeObserver((() => {
              FF.offsetWidth > 0 && LF.style.setProperty("--greenville-map-width", `${FF.offsetWidth}px`)
            }));
          return yF.observe(FF), () => {
            yF.disconnect()
          }
        }), [FF])
      }(HF), (0, wF.jsx)("div", {
        className: JF()("GreenvilleNavRoom", {
          Hidden: ZF || !EF
        }),
        children: (0, wF.jsxs)(yL.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: NF,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": uF("greenvilleGame:map"),
          ...(0, aU.f)(yF, "pointerup"),
          onMouseDown: FF => {
            FF.preventDefault()
          },
          children: [(0, wF.jsx)(eU, {
            controller: LF
          }), (0, wF.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [pF && (0, wF.jsx)(wL.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !pF && (0, wF.jsx)(nF.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const qU = yF.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      gU = yF.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      fU = {
        area: WV,
        imageUrl: qU,
        city: !0
      },
      tU = {
        area: cV,
        imageUrl: gU,
        city: !1
      };

    function XU(FF) {
      return FF >= 75 ? "face-smile" : FF >= 50 ? "face-diagonal-mouth" : FF >= 25 ? "face-worried" : "face-dizzy"
    }

    function kU(FF) {
      const LF = Math.round(FF);
      return `${LF>0?"+":""}${LF}%`
    }

    function PU(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(NE, null);
      const yF = LF.getMood();
      return yF ? (0, wF.jsx)(GF.f, {
        placement: "statBars",
        children: (0, wF.jsx)(nU, {
          mood: yF
        })
      }) : null
    }

    function nU(FF) {
      let {
        mood: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)(), EF = function(FF) {
        const [, LF] = (0, VF.useState)(0);
        return (0, VF.useEffect)((() => {
          const yF = FF - performance.now();
          if (yF <= 0) return;
          const EF = window.setTimeout((() => {
            LF((FF => FF + 1))
          }), yF);
          return () => {
            window.clearTimeout(EF)
          }
        }), [FF]), FF > performance.now()
      }(LF.restedEndsAt), {
        energy: UF,
        breakEvenEnergy: ZF,
        luckPercent: pF
      } = LF, uF = null !== pF && void 0 !== pF ? pF : LF.earningsPercent;
      return (0, wF.jsxs)("div", {
        className: JF()("GreenvilleMoodChip", {
          Exhausted: UF < 25,
          Rested: EF,
          Tired: !EF && UF < ZF && UF >= 25,
          Drained: !EF && UF < 25
        }),
        role: "img",
        "aria-label": yF("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(UF)
        }),
        children: [(0, wF.jsx)(wL.b, {
          name: XU(UF),
          className: "GreenvilleMoodChipFace"
        }), EF && (0, wF.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: yF("greenvilleGame:moodRestedGlyph")
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${ZF}%`
          },
          children: [(0, wF.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, wF.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,UF))/100})`
              }
            })
          }), (0, wF.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === pF && (0, wF.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, wF.jsx)(eF.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, wF.jsxs)("span", {
          className: JF()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(uF) > 0,
            Negative: Math.round(uF) < 0
          }),
          children: [null !== pF && (0, wF.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: yF("greenvilleGame:luck")
          }), kU(uF)]
        }), LF.adBoosted && (0, wF.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, wF.jsx)(wL.b, {
            name: "bolt"
          })
        })]
      })
    }

    function IU(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(HE, null);
      const yF = LF.getPlace();
      return "hudHome" !== (null === yF || void 0 === yF ? void 0 : yF.kind) || null === yF.runStartedAt ? null : (0, wF.jsx)(GF.f, {
        placement: "topCentre",
        children: (0, wF.jsx)(DU, {
          startedAt: yF.runStartedAt
        })
      })
    }

    function DU(FF) {
      let {
        startedAt: LF
      } = FF;
      const yF = Math.max(0, Math.floor(-(0, iE.d)(LF)));
      return (0, wF.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, wF.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(yF / 60), ":", String(yF % 60).padStart(2, "0")]
        })
      })
    }
    const WU = "greenvilleSmugglerView",
      KU = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class cU extends bL {
      constructor(FF, LF, yF, EF) {
        super(KU, FF, LF), this.onBought = EF, this.purchases = void 0, this.day = 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.buy = FF => {
          const LF = this.getView();
          LF.open && this.purchases.isEmpty() && !LF.soldOutSlots.includes(FF) && this.purchases.push([this.day, FF])
        }, this.purchases = new GL(((FF, LF) => {
          let [EF, VF] = FF;
          yF(EF, VF, LF)
        }), (() => {}))
      }
      Ir(FF) {
        if ("close" === FF[0]) return void this.close();
        const [LF, yF, EF, VF, UF, ZF] = FF;
        null !== ZF && this.purchases.takeAnswer(ZF[0]);
        const pF = this.getView();
        if ("update" === LF && !pF.open) return;
        this.day = yF;
        const uF = EF.findIndex(((FF, LF) => !UF.includes(LF)));
        let HF = "update" === LF ? pF : KU;
        if (null !== ZF) {
          const [, FF, LF] = ZF;
          HF = {
            statusKey: null === FF ? LF : "greenvilleGame:smugglerBought",
            boughtSlot: FF
          }
        }
        const NF = {
          open: !0,
          deals: EF,
          soldOutSlots: UF,
          selected: pF.open ? pF.selected : Math.max(0, uF),
          rotatesAtMs: Date.now() + VF,
          statusKey: HF.statusKey,
          boughtSlot: HF.boughtSlot
        };
        "open" === LF ? this.show(NF) : this.set(NF), null !== ZF && null !== ZF[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var mU = yF(65792);
    const hU = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function zU(FF) {
      let {
        deal: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)(), [EF, VF] = LF;
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(tL, {
          item: EF
        }), VF > 1 && ` ${yF("greenvilleGame:smugglerAmount",{amount:VF})}`]
      })
    }

    function BU(FF, LF) {
      return FF.boughtSlot === LF ? "bought" : FF.soldOutSlots.includes(LF) ? "soldOut" : "forSale"
    }

    function oU(FF) {
      let [, , LF, yF] = FF;
      return LF < yF
    }

    function sU(FF) {
      let {
        state: LF,
        deal: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)(wF.Fragment, {
        children: ["bought" === LF && (0, wF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: EF("greenvilleGame:smugglerJustBought")
        }), "soldOut" === LF && (0, wF.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: EF("greenvilleGame:smugglerSoldOut")
        }), "forSale" === LF && oU(yF) && (0, wF.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, wF.jsx)(wL.b, {
            name: "cloud-fog"
          }), EF("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const SU = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function lU(FF) {
      let {
        view: LF,
        gold: yF,
        controller: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), UF = LF.selected, ZF = LF.deals[UF], [pF, , uF, HF] = ZF, NF = BU(LF, UF), rF = uF > yF;
      return (0, wF.jsxs)(DL, {
        icon: (0, wF.jsx)(XL, {
          item: pF
        }),
        name: (0, wF.jsx)(zU, {
          deal: ZF
        }),
        badges: (0, wF.jsx)(sU, {
          state: NF,
          deal: ZF
        }),
        children: [(0, wF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, wF.jsxs)("div", {
            children: [(0, wF.jsx)("dt", {
              children: VF("greenvilleGame:smugglerPrice")
            }), (0, wF.jsx)("dd", {
              children: (0, wF.jsx)(yy, {
                amount: uF,
                fullAmount: "forSale" === NF ? HF : uF,
                held: "forSale" === NF ? yF : void 0
              })
            })]
          })
        }), (0, wF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === NF && rF && (0, wF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: VF("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, wF.jsx)(aL.i, {
            disabled: "forSale" !== NF || rF,
            onClick: () => {
              EF.buy(UF)
            },
            children: VF(SU[NF])
          })]
        })]
      })
    }

    function OU(FF) {
      var LF;
      let {
        controller: yF
      } = FF;
      const EF = (0, vF.g)(WU, yF.getView()),
        VF = ZL(),
        {
          t: UF
        } = (0, IF.H)(),
        ZF = (0, mU.c)(hU, EF.rotatesAtMs, EF.open);
      return 0 === EF.deals.length ? null : (0, wF.jsxs)(kL, {
        open: EF.open,
        onDismiss: yF.dismiss,
        title: UF("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, wF.jsx)(Vy, {
          children: (0, wF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ZF
          })
        }),
        status: {
          speaker: UF("greenvilleGame:smugglerName"),
          line: UF(null !== (LF = EF.statusKey) && void 0 !== LF ? LF : "greenvilleGame:smugglerIntro")
        },
        children: [(0, wF.jsx)(nL, {
          roomy: !0,
          children: EF.deals.map(((FF, LF) => {
            const [UF, , ZF] = FF, pF = BU(EF, LF);
            return (0, wF.jsxs)(IL, {
              icon: (0, wF.jsx)(XL, {
                item: UF
              }),
              name: (0, wF.jsx)(zU, {
                deal: FF
              }),
              selected: LF === EF.selected,
              locked: "soldOut" === pF,
              className: JF()("GreenvilleSmugglerPocket", {
                Bought: "bought" === pF
              }),
              onSelect: () => {
                yF.select(LF)
              },
              children: [(0, wF.jsx)(sU, {
                state: pF,
                deal: FF
              }), (0, wF.jsx)(yy, {
                amount: ZF,
                held: "forSale" === pF ? VF : void 0,
                inTile: !0
              })]
            }, LF)
          }))
        }), (0, wF.jsx)(lU, {
          view: EF,
          gold: VF,
          controller: yF
        })]
      })
    }
    var jU = yF(13025);
    const YU = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      xU = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function TU(FF) {
      return FF ? `${FF.number}|${FF.street.name}` : ""
    }

    function iU(FF) {
      let {
        address: LF,
        large: yF,
        rootRef: EF
      } = FF;
      const UF = function(FF) {
          switch (FF.kind) {
            case "junction":
              return [{
                street: FF.along,
                number: null
              }, {
                street: FF.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: FF.street,
                number: FF.number
              }, null];
            case "street":
              return [{
                street: FF.street,
                number: FF.block
              }, null]
          }
        }(LF),
        ZF = yF && "plot" === LF.kind ? LF.neighbourhood : null,
        pF = (0, VF.useRef)(null),
        uF = (0, VF.useRef)(null),
        HF = (0, VF.useRef)(UF),
        rF = (0, VF.useRef)({
          large: yF,
          top: 0,
          height: 0
        }),
        AF = (0, VF.useRef)([]),
        CF = (0, VF.useRef)(null);
      (0, VF.useLayoutEffect)((() => {
        const FF = HF.current;
        if (HF.current = UF, (0, NF.b)()) return;
        const LF = [];
        if (TU(FF[0]) !== TU(UF[0]) && LF.push(pF.current.animate(YU, {
            duration: 180,
            easing: "ease-out"
          })), UF[1] && !FF[1] && LF.push(uF.current.animate(xU, {
            duration: 220,
            easing: "ease-out"
          })), LF.length > 0) {
          for (const FF of AF.current) FF.cancel();
          AF.current = LF
        }
      }), [TU(UF[0]), TU(UF[1])]), (0, VF.useLayoutEffect)((() => {
        var FF;
        const LF = EF.current,
          VF = rF.current;
        rF.current = {
          large: yF,
          top: LF.offsetTop,
          height: LF.offsetHeight
        }, VF.large === yF || 0 === VF.height || 0 === LF.offsetHeight || (0, NF.b)() || (null === (FF = CF.current) || void 0 === FF || FF.cancel(), CF.current = LF.animate([{
          transform: `translateY(${VF.top-LF.offsetTop}px) scale(${VF.height/LF.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [yF, ZF, TU(UF[0]), TU(UF[1])]), (0, VF.useEffect)((() => {
        const FF = EF.current,
          LF = new ResizeObserver((() => {
            rF.current = {
              ...rF.current,
              top: FF.offsetTop,
              height: FF.offsetHeight
            }
          }));
        return LF.observe(FF.parentElement), () => {
          var FF;
          LF.disconnect();
          for (const LF of AF.current) LF.cancel();
          null === (FF = CF.current) || void 0 === FF || FF.cancel()
        }
      }), [EF]);
      const [GF, eF] = UF;
      return (0, wF.jsxs)("div", {
        ref: EF,
        className: JF()("GreenvilleNavSign", {
          Large: yF
        }),
        children: [(0, wF.jsxs)(yL.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== ZF && (0, wF.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: ZF
          }), (0, wF.jsx)(dU, {
            blade: GF,
            textRef: pF
          })]
        }), eF && (0, wF.jsx)(yL.d, {
          level: 3,
          ref: uF,
          className: "GreenvilleNavBlade",
          children: (0, wF.jsx)(dU, {
            blade: eF
          })
        })]
      })
    }

    function dU(FF) {
      let {
        blade: LF,
        textRef: yF
      } = FF;
      return (0, wF.jsxs)("span", {
        ref: yF,
        className: "GreenvilleNavBladeText",
        children: [null !== LF.number && (0, wF.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: LF.number
        }), (0, wF.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [LF.street.shortName, " ", (0, wF.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: LF.street.suffix
          })]
        })]
      })
    }
    const FZ = "4rem",
      LZ = `translateY(${FZ}) scale(1.4)`,
      yZ = [{
        transform: LZ,
        opacity: 0
      }, {
        transform: LZ,
        opacity: 1,
        offset: .12
      }, {
        transform: LZ,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      EZ = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function VZ(FF) {
      var LF;
      let {
        controller: yF,
        nav: EF
      } = FF;
      (0, vF.g)(HE, null), (0, vF.g)(xV, null);
      const {
        t: UF
      } = (0, IF.H)(), ZF = (0, bF.c)(), pF = (0, VF.useRef)(null), uF = (0, VF.useRef)(null), HF = (0, VF.useRef)(null), rF = (0, VF.useRef)(null), AF = (0, VF.useRef)(null), CF = (0, VF.useRef)(null), JF = (0, Ly.i)("hiddenPlayerNames"), [eF, QF] = (0, VF.useState)(null), {
        top: MF,
        bottom: aF,
        belowToasts: RF
      } = (0, jU.O)(eF, eF, !1, !0), qF = yF.getPlace(), gF = EF.getAddress(), fF = EF.isInSewers(), tF = qF && function(FF, LF, yF, EF, VF) {
        if (EF) return {
          key: "sewers",
          name: FF("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (LF.kind) {
          case "hudTown":
            return "city" !== LF.place ? {
              key: LF.place,
              name: FF(`greenvilleGame:${LF.place}`),
              eyebrow: null
            } : "tile" === yF.kind ? {
              key: `place|${tE[yF.district]}`,
              name: tE[yF.district],
              eyebrow: null
            } : "outside" === yF.kind ? {
              key: "city|outside",
              name: FF("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const yF = IE(FF, LF.place);
            return {
              key: `place|${yF}`,
              name: yF,
              eyebrow: null
            }
          }
          case "hudHome": {
            const yF = LF.isOwner ? FF("greenvilleGame:placeYourHouse") : FF("greenvilleGame:homePlayersHouse", {
                player: (0, bE.g)(LF.ownerName, VF)
              }),
              EF = `home|${LF.ownerName}|${LF.houseName}`;
            return null === LF.houseName ? {
              key: EF,
              name: yF,
              eyebrow: null
            } : {
              key: EF,
              name: LF.houseName,
              eyebrow: yF
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: FF("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(UF, qF, gF, fF, JF), XF = tF ? tF.key : null;
      (0, VF.useLayoutEffect)((() => {
        var FF, LF, yF, EF;
        if (null === XF) return null === (yF = rF.current) || void 0 === yF || yF.cancel(), void(null === (EF = AF.current) || void 0 === EF || EF.cancel());
        if (pF.current === XF) return;
        if (pF.current = XF, ZF) return;
        const VF = (0, NF.b)();
        null === (FF = rF.current) || void 0 === FF || FF.cancel(), rF.current = uF.current.animate(VF ? EZ : yZ, {
          duration: VF ? 400 : 2200
        }), null === (LF = AF.current) || void 0 === LF || LF.cancel(), !VF && HF.current && (AF.current = HF.current.animate(function(FF) {
          const LF = `0 calc(${FZ} + ${(1.4-1)*FF}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: LF,
            offset: .12
          }, {
            translate: LF,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(uF.current.offsetHeight), {
          duration: 2200
        }))
      }), [XF]), (0, VF.useLayoutEffect)((() => () => {
        var FF, LF;
        null === (FF = rF.current) || void 0 === FF || FF.cancel(), null === (LF = AF.current) || void 0 === LF || LF.cancel(), GF.q.set(null)
      }), []);
      const kF = eF && aF;
      if ((0, VF.useLayoutEffect)((() => {
          GF.q.set(kF)
        }), [kF]), !qF) return null;
      let PF = "outside" === gF.kind || fF ? null : gF;
      return !tF || "plot" !== gF.kind && "tile" !== gF.kind ? tF && PF && (null === (LF = CF.current) || void 0 === LF ? void 0 : LF.key) === tF.key && (PF = CF.current.address) : CF.current = {
        key: tF.key,
        address: gF
      }, (0, wF.jsxs)("div", {
        ref: QF,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === MF ? void 0 : `${MF}px`,
          "--greenville-toasts-clearance": null === RF ? void 0 : `${RF}px`
        },
        children: [tF && (0, wF.jsx)(UZ, {
          title: tF,
          tagRef: uF,
          job: fF || "hudJob" !== qF.kind ? null : qF,
          home: fF || "hudHome" !== qF.kind ? null : qF,
          sewers: fF
        }), PF && (0, wF.jsx)(iU, {
          address: PF,
          large: !tF,
          rootRef: HF
        })]
      })
    }

    function UZ(FF) {
      let {
        title: LF,
        tagRef: yF,
        job: EF,
        home: VF,
        sewers: UF
      } = FF;
      return (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        ref: yF,
        className: JF()("GreenvillePlaceTag", {
          Sewers: UF
        }),
        role: "status",
        children: [null !== LF.eyebrow && (0, wF.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: LF.eyebrow
        }), (0, wF.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: LF.name
        }), EF && (0, wF.jsx)(ZZ, {
          job: EF
        }), VF && (0, wF.jsx)(uZ, {
          home: VF
        })]
      })
    }

    function ZZ(FF) {
      let {
        job: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)(), {
        level: EF,
        expInto: VF,
        expNeeded: UF
      } = LF, ZF = 0 === UF;
      return (0, wF.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, wF.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, wF.jsx)(eF.d, {
            itemName: PE[LF.job],
            amount: 0
          })
        }), (0, wF.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: yF("greenvilleGame:levelShort", {
            level: EF
          })
        }), (0, wF.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": ZF ? 100 : Math.round(VF / UF * 100),
          children: (0, wF.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${ZF?1:Math.min(1,VF/UF)})`
            }
          })
        }), !ZF && (0, wF.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, FL.f)(VF), "/", (0, FL.f)(UF)]
        }), ZF && (0, wF.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: yF("greenvilleGame:levelMax")
        }), null !== LF.status && (0, wF.jsx)(pZ, {
          status: LF.status
        })]
      })
    }

    function pZ(FF) {
      let {
        status: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      switch (LF.kind) {
        case "hudTier":
          return (0, wF.jsxs)("span", {
            className: JF()("GreenvillePlaceChip", {
              Locked: LF.locked
            }),
            children: [LF.locked && (0, wF.jsx)(wL.b, {
              name: "lock"
            }), yF(`greenvilleGame:${LF.tierKey}`)]
          });
        case "hudBay":
          return (0, wF.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [yF("greenvilleGame:demolitionBayObject", {
              material: yF(`greenvilleGame:${LF.materialKey}`),
              object: yF(`greenvilleGame:${LF.objectKey}`)
            }), (0, wF.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, wF.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${LF.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, wF.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: yF("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, wF.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: yF("greenvilleGame:farmGoldenChance", {
              percent: LF.goldenPercent
            })
          })
      }
    }

    function uZ(FF) {
      let {
        home: LF
      } = FF;
      const {
        t: yF
      } = (0, IF.H)();
      return LF.pvp || LF.parkour || !LF.visitorsAllowed ? (0, wF.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [LF.pvp && (0, wF.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: yF("greenvilleGame:houseChipPvp")
        }), LF.parkour && (0, wF.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: yF("greenvilleGame:houseChipParkour")
        }), !LF.visitorsAllowed && (0, wF.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, wF.jsx)(wL.b, {
            name: "lock"
          }), yF("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const HZ = "greenvilleTutorialView",
      NZ = "target",
      rZ = "home",
      AZ = CL.c + 1e4,
      CZ = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function JZ(FF) {
      return null === FF ? "" : "jobs" === FF.kind ? FF.kind : `${FF.owner}|${FF.lineKey}|${FF.action}`
    }
    class GZ {
      constructor(FF, LF, yF, EF, VF) {
        this.markers = FF, this.Hr = LF, this.send = yF, this.celebrate = EF, this.nav = VF, this.view = CZ, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = FF => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: FF
          })
        }, this.skip = FF => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: FF
          })
        }, this.EJ = FF => {
          const LF = this.view.picker;
          null === LF || LF.movingIn || FF === this.getLatestHouse() || (this.tries.push(FF), this.set({
            ...this.view,
            picker: {
              ...LF,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const FF = this.view.picker;
          null === FF || FF.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, AZ), this.set({
            ...this.view,
            picker: {
              ...FF,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const FF = this.view.picker;
          null !== FF && this.set({
            ...this.view,
            picker: {
              ...FF,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const FF = this.view.picker;
          null !== FF && void 0 !== FF && FF.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...FF,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new GL(((FF, LF) => {
          yF({
            tutorialAction: "try",
            tutorialHouse: FF,
            greenvilleHouseTryRequestId: LF
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Ir(FF) {
        switch (FF[0]) {
          case "tutCard": {
            const [, LF, yF, EF, VF, UF, ZF, pF, uF] = FF;
            this.setCard({
              kind: "step",
              owner: LF,
              lineKey: yF,
              byDevice: EF,
              count: VF,
              goal: UF,
              action: ZF,
              target: pF && {
                x: pF[0],
                y: pF[1],
                z: pF[2],
                labelKey: pF[3]
              },
              skippable: uF
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: FF[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var LF;
            const [, yF, EF, VF] = FF, UF = this.view.picker;
            null !== VF && this.tries.takeAnswer(VF), this.confirmedHouse = EF, this.set({
              ...this.view,
              picker: {
                houses: yF.map((FF => {
                  let [LF, yF, EF] = FF;
                  return {
                    schemName: LF,
                    icon: yF,
                    titleKey: EF
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (LF = null === UF || void 0 === UF ? void 0 : UF.movingIn) && void 0 !== LF && LF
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
            this.celebrate(FF[1], FF[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: FF[1]
            })
        }
      }
      getTarget() {
        const FF = this.view.card;
        return "step" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const FF = this.nav.getHomeGate(),
          LF = this.getTarget();
        return null === FF || LF && Math.hypot(LF.x - FF[0], LF.z - FF[1]) < 12 ? null : FF
      }
      frame(FF, LF) {
        if (this.markers.setRender(FF), !this.markers.hasMarkers()) return;
        const yF = this.getTarget();
        yF && this.markers.update(NZ, yF.x, yF.y + 1, yF.z, LF);
        const EF = LF && this.getShownHome();
        EF && this.markers.update(rZ, EF[0], 2, EF[1], LF)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(FF) {
        JZ(FF) !== JZ(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: FF
        });
        const LF = this.getTarget();
        this.nav.setGoal(LF && {
          x: LF.x,
          z: LF.z
        })
      }
      set(FF) {
        this.view = FF, this.Hr(FF)
      }
      press(FF) {
        const LF = JSON.stringify(FF);
        this.pressed.has(LF) || (this.pressed.set(LF, setTimeout((() => {
          this.pressed.delete(LF)
        }), 3e3)), this.send(FF))
      }
      forgetPresses() {
        for (const FF of this.pressed.values()) clearTimeout(FF);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var FF;
        return null !== (FF = this.tries.getPending().at(-1)) && void 0 !== FF ? FF : this.confirmedHouse
      }
    }
    const eZ = "GreenvilleHousePickerTitle";

    function bZ() {}

    function vZ(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(HZ, null);
      const yF = LF.getView().picker;
      return (0, wF.jsx)(fL.c, {
        show: null !== yF,
        forcePointerUnlock: null !== yF,
        close: bZ,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== yF && (0, wF.jsx)(QZ, {
          picker: yF,
          controller: LF
        })
      })
    }

    function QZ(FF) {
      let {
        picker: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, IF.H)();
      return (0, wF.jsxs)(yL.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": eZ,
        children: [(0, wF.jsx)("h2", {
          id: eZ,
          className: "GreenvilleHousePickerTitle",
          children: EF("greenvilleGame:tutPickerTitle")
        }), (0, wF.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: LF.houses.map((FF => {
            let {
              schemName: VF,
              icon: UF,
              titleKey: ZF
            } = FF;
            const pF = VF === LF.selected;
            return (0, wF.jsxs)("button", {
              type: "button",
              className: JF()("GreenvilleHousePickerHouse", {
                Selected: pF
              }),
              "aria-pressed": pF,
              disabled: LF.movingIn,
              "data-pad-default-focus": pF || void 0,
              onClick: () => {
                yF.EJ(VF)
              },
              children: [(0, wF.jsx)("img", {
                src: `/textures/games/greenville/${UF}`,
                alt: "",
                draggable: !1
              }), (0, wF.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: EF(`greenvilleGame:${ZF}`)
              })]
            }, VF)
          }))
        }), (0, wF.jsx)(aL.i, {
          className: "GreenvilleHousePickerMoveIn",
          loading: LF.movingIn,
          onClick: yF.moveIn,
          children: EF("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var MZ = yF(65455),
      wZ = yF(2172),
      aZ = yF(3043),
      RZ = yF(6575);

    function qZ(FF, LF, yF, EF, UF) {
      const ZF = UF ? null : EF,
        {
          isTouchScreen: pF
        } = (0, PF.k)(["isTouchScreen"]),
        uF = (0, bF.c)(),
        HF = (0, VF.useRef)(1 / 0),
        NF = LF => () => performance.now() >= HF.current && !(0, wZ.p)() && null === FF.getView().picker && (LF(), !0),
        rF = !pF && !uF && (null !== yF || null !== ZF),
        AF = (0, RZ.f)("hudCard", rF ? {
          yes: yF && NF(yF),
          no: ZF && NF(ZF)
        } : null);
      return (0, VF.useLayoutEffect)((() => {
        HF.current = AF ? performance.now() + aZ.A : 1 / 0
      }), [AF, LF]), AF
    }

    function gZ(FF) {
      let {
        keyCode: LF
      } = FF;
      return (0, wF.jsx)(nF.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: LF,
        padHidesKey: !0
      })
    }
    const fZ = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      tZ = new eE.c;

    function XZ() {
      const [FF, LF] = (0, VF.useState)(null);
      return (0, VF.useLayoutEffect)((() => FF ? tZ.claim(FF) : void 0), [FF]), (0, wF.jsx)("div", {
        ref: LF,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function kZ(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(HZ, null);
      const yF = (0, GE.l)(JE.u),
        EF = (0, GF.u)("topCentre"),
        UF = (0, eE.e)(tZ),
        ZF = yF ? UF : EF,
        [pF] = (0, VF.useState)((() => {
          const FF = document.createElement("div");
          return FF.style.display = "contents", FF
        }));
      (0, VF.useLayoutEffect)((() => {
        if (ZF) return ZF.append(pF), () => {
          pF.remove()
        }
      }), [ZF, pF]);
      const uF = LF.getView().card;
      return ZF && (0, kF.createPortal)((0, wF.jsxs)(wF.Fragment, {
        children: ["step" === (null === uF || void 0 === uF ? void 0 : uF.kind) && (0, wF.jsx)(PZ, {
          card: uF,
          controller: LF,
          wide: !yF
        }), "jobs" === (null === uF || void 0 === uF ? void 0 : uF.kind) && (0, wF.jsx)(nZ, {
          card: uF,
          controller: LF,
          wide: !yF
        })]
      }), pF)
    }

    function PZ(FF) {
      let {
        card: LF,
        controller: yF,
        wide: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), {
        isTouchScreen: UF
      } = (0, PF.k)(["isTouchScreen"]), ZF = VF(`greenvilleGame:${LF.lineKey}${LF.byDevice&&UF?"Touch":""}`, {
        count: (0, FL.f)(LF.count),
        goal: (0, FL.f)(LF.goal),
        target: LF.target && VF(LF.target.labelKey)
      }), pF = LF.goal > 0, uF = LF.skippable ? () => {
        yF.skip(LF.owner)
      } : null, HF = DZ(), NF = qZ(yF, JZ(LF), "go" === LF.action ? yF.go : null, uF, HF.compact), rF = "go" === LF.action && (0, wF.jsxs)(aL.i, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: yF.go,
        children: [VF("greenvilleGame:tutGo"), NF && (0, wF.jsx)(gZ, {
          keyCode: "KeyY"
        })]
      });
      return (0, wF.jsx)(WZ, {
        wide: EF,
        fold: HF,
        heading: (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: ZF
          }), pF && (0, wF.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, FL.f)(Math.min(LF.count, LF.goal)), "/", (0, FL.f)(LF.goal)]
          })]
        }),
        compactAction: rF,
        body: pF && (0, wF.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, wF.jsx)("span", {
            style: {
              width: `${Math.min(100,100*LF.count/LF.goal)}%`
            }
          })
        }),
        actions: (rF || uF) && (0, wF.jsxs)(wF.Fragment, {
          children: [rF, uF && (0, wF.jsx)(IZ, {
            owner: LF.owner,
            skip: uF,
            showKey: NF
          })]
        })
      })
    }

    function nZ(FF) {
      let {
        card: LF,
        controller: yF,
        wide: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)(), UF = () => {
        yF.skip("guide")
      }, ZF = DZ(), pF = qZ(yF, JZ(LF), null, UF, ZF.compact);
      return (0, wF.jsx)(WZ, {
        wide: EF,
        fold: ZF,
        jobs: !0,
        heading: (0, wF.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: VF("greenvilleGame:tutJobsTitle")
        }),
        body: (0, wF.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: LF.places.map((FF => (0, wF.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, wF.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, wF.jsx)(eF.d, {
                itemName: PE[fZ[FF]],
                amount: 0
              })
            }), (0, wF.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: IE(VF, FF)
            }), (0, wF.jsx)(aL.i, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                yF.goTo(FF)
              },
              children: VF("greenvilleGame:tutGo")
            })]
          }, FF)))
        }),
        actions: (0, wF.jsx)(IZ, {
          owner: "guide",
          skip: UF,
          showKey: pF
        })
      })
    }

    function IZ(FF) {
      let {
        owner: LF,
        skip: yF,
        showKey: EF
      } = FF;
      const {
        t: VF
      } = (0, IF.H)();
      return (0, wF.jsxs)(aL.e, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: yF,
        children: [VF("guide" === LF ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), EF && (0, wF.jsx)(gZ, {
          keyCode: "KeyX"
        })]
      })
    }

    function DZ() {
      const FF = (0, MZ.h)(),
        [LF, yF] = (0, VF.useState)(!1);
      return {
        phone: FF,
        expanded: LF,
        setExpanded: yF,
        compact: FF && !LF
      }
    }

    function WZ(FF) {
      let {
        wide: LF,
        fold: {
          phone: yF,
          expanded: EF,
          setExpanded: VF,
          compact: UF
        },
        jobs: ZF = !1,
        heading: pF,
        compactAction: uF,
        body: HF,
        actions: NF
      } = FF;
      return (0, wF.jsxs)(yL.d, {
        level: 3,
        surface: "hud",
        className: JF()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: LF,
          Jobs: ZF,
          Compact: UF
        }),
        children: [(0, wF.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, wF.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [yF && (0, wF.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": EF,
              ...(0, aU.f)((() => {
                VF(!EF)
              }), "pointerup"),
              children: [pF, (0, wF.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: EF ? "\u25b4" : "\u25be"
              })]
            }), !yF && pF, UF && uF]
          }), !UF && HF]
        }), !UF && NF && (0, wF.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: NF
        })]
      })
    }

    function KZ(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(HZ, null), (0, vF.g)(TV, null);
      const {
        isTouchScreen: yF
      } = (0, PF.k)(["isTouchScreen"]), {
        t: EF
      } = (0, IF.H)(), VF = LF.getTarget(), UF = LF.getShownHome();
      return null === VF && null === UF ? null : (0, wF.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== VF && (0, wF.jsx)(GV, {
          bind: LF.markers.bindMarker(NZ),
          look: "house",
          label: EF(VF.labelKey),
          extra: yF && (0, wF.jsx)(wL.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, wF.jsx)(wL.b, {
            name: "flag"
          })
        }), null !== UF && (0, wF.jsx)(GV, {
          bind: LF.markers.bindMarker(rZ),
          look: "house",
          label: EF("greenvilleGame:tutMarkHome"),
          children: (0, wF.jsx)(wL.b, {
            name: "house"
          })
        })]
      })
    }
    var cZ = yF(65801),
      mZ = yF(65808);
    class hZ {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.muffle = yF, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), FF.preloadSounds(["thunderRain"])
      }
      strike(FF, LF, yF) {
        const EF = this.api.getCameraPosition(),
          VF = Math.hypot(EF[0] - FF, EF[2] - LF);
        if (VF > 160) return;
        if ("underground" !== this.muffle()) {
          var UF;
          const FF = .55 * (1 - .6 * VF / 160) * (yF ? .35 : 1);
          null === (UF = this.flashAnimation) || void 0 === UF || UF.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: FF,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const ZF = setTimeout((() => {
          this.thunders.delete(ZF), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - VF / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), VF / 60 * 1e3);
        this.thunders.add(ZF)
      }
      dispose() {
        var FF;
        null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel(), this.flash.remove();
        for (const LF of this.thunders) clearTimeout(LF);
        this.thunders.clear()
      }
    }
    const zZ = {
        rain: {
          style: mZ.e,
          rate: .6
        },
        storm: {
          style: mZ.e,
          rate: 1
        },
        snow: {
          style: {
            ...mZ.i,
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
      BZ = "greenvilleWeatherView";
    class oZ {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.name = yF, this.sound = null, FF.preloadSounds([yF])
      }
      set(FF, LF) {
        0 === FF ? this.stop() : this.sound ? this.sound.setRelativeVolume(FF).setMuffle(LF) : this.sound = this.api.playSound(this.localPlayerId, this.name, FF, 1, void 0, !0).setMuffle(LF)
      }
      stop() {
        var FF;
        null === (FF = this.sound) || void 0 === FF || FF.stop(), this.sound = null
      }
    }
    class sZ {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.publishWeather = yF, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new hZ(FF, LF, (() => this.muffle())), this.rain = new oZ(FF, LF, "rainLoop"), this.roofPatter = new oZ(FF, LF, "rainOnRoofLoop"), FF.prepareSoundMuffle("underground")
      }
      Ir(FF) {
        if ("weather" === FF[0]) this.weather = FF[1], this.publishWeather(this.weather);
        else if ("lightning" === FF[0]) {
          var LF, yF;
          this.lightning.strike(FF[1], FF[2], null !== (LF = null === (yF = this.precipitation) || void 0 === yF ? void 0 : yF.isRoofed()) && void 0 !== LF && LF)
        } else this.inCabin = FF[1]
      }
      getWeather() {
        return this.weather
      }
      frame(FF, LF) {
        this.inSewers = LF;
        const yF = performance.now(),
          EF = 0 === this.lastMs ? 0 : Math.min(yF - this.lastMs, 250);
        if (this.lastMs = yF, this.shown !== this.weather && 0 === this.strength) {
          var VF, UF;
          this.shown = this.weather;
          const FF = null === (VF = zZ[this.shown]) || void 0 === VF ? void 0 : VF.style;
          var ZF;
          if (FF && FF !== (null === (UF = this.precipitation) || void 0 === UF ? void 0 : UF.style)) null === (ZF = this.precipitation) || void 0 === ZF || ZF.dispose(), this.precipitation = new cZ.c(this.api, FF)
        }
        const pF = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = pF > this.strength ? Math.min(pF, this.strength + EF / 2e4) : Math.max(pF, this.strength - EF / 2e4);
        const uF = zZ[this.shown];
        uF && this.precipitation.onAfterRender(FF, this.strength * uF.rate);
        const HF = (null === uF || void 0 === uF ? void 0 : uF.style) === mZ.e ? this.strength * uF.rate : 0;
        this.rain.set(.35 * HF, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * HF : 0, null)
      }
      dispose() {
        var FF;
        null === (FF = this.precipitation) || void 0 === FF || FF.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const SZ = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      lZ = {
        clear: SZ,
        rain: {
          ...SZ,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...SZ,
          deliveryGold: 1.5
        },
        snow: {
          ...SZ,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...SZ,
          smugglerPrice: .75
        }
      },
      OZ = {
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

    function jZ(FF) {
      let {
        controller: LF
      } = FF;
      (0, vF.g)(BZ, null);
      const {
        t: yF
      } = (0, IF.H)(), EF = LF ? LF.getWeather() : "clear";
      if ("clear" === EF) return null;
      const {
        modifier: VF,
        icon: UF,
        nameKey: ZF,
        perkKey: pF,
        perk: uF
      } = OZ[EF], HF = yF(pF, {
        percent: Math.round(100 * Math.abs(lZ[EF][uF] - 1))
      });
      return (0, wF.jsx)(GF.f, {
        placement: "statBars",
        children: (0, wF.jsxs)("div", {
          className: JF()("GreenvilleWeatherChip", VF),
          role: "img",
          "aria-label": `${yF(ZF)}: ${HF}`,
          children: [(0, wF.jsx)(wL.b, {
            name: UF,
            className: "GreenvilleWeatherChipIcon"
          }), (0, wF.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: HF
          })]
        })
      })
    }
    const YZ = function(FF, LF, yF, EF) {
      let NF, {
        localPlayerId: CF
      } = EF;
      const JF = new zE((FF => {
          UF.j.Hr(hE, FF)
        })),
        GF = new AF((FF => {
          UF.j.Hr(rF, FF)
        }), JF.holdFor),
        eF = {
          onGain: () => {
            NF.playSound(CF, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (FF, LF) => {
            NF.playSound(CF, "pickUp", .3, 1 + .5 * FF / Math.max(1, LF - 1))
          }
        },
        bF = [],
        vF = {
          open: FF => {
            for (const LF of bF) LF !== FF && LF.onMenuClosed();
            (0, uF.C)()
          },
          close: uF.k,
          dismiss: uF.m
        },
        QF = new wy((FF => {
          UF.j.Hr(Qy, FF)
        }), vF, ((FF, LF) => {
          NF.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: FF,
            greenvilleOreSellRequestId: LF
          })
        })),
        MF = new ML((FF => {
          UF.j.Hr(vL, FF)
        }), vF, ((FF, LF) => {
          NF.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: FF,
            greenvilleDemolitionPickRequestId: LF
          })
        })),
        wF = new oL((FF => {
          UF.j.Hr(zL, FF)
        }), vF, ((FF, LF) => {
          NF.sendMessageToServer("greenvilleGaragePick", {
            garageCar: FF,
            greenvilleGaragePickRequestId: LF
          })
        })),
        aF = new TE((FF => {
          UF.j.Hr(jE, FF)
        })),
        RF = new rE((FF => {
          UF.j.Hr(HE, FF)
        }), (FF => {
          UF.j.Hr(NE, FF)
        })),
        qF = new FU(function(FF) {
          return "profIsland" === FF ? tU : fU
        }(yF), (FF => {
          UF.j.Hr(xV, FF)
        }), (FF => {
          UF.j.Hr(TV, FF)
        }), (FF => {
          UF.j.Hr(iV, FF)
        })),
        gF = new wV((FF => {
          UF.j.Hr(QV, FF)
        }), vF, qF);
      let fF = null,
        tF = null,
        XF = null,
        kF = null;
      const PF = new dL((FF => {
          UF.j.Hr(TL, FF)
        }), (FF => {
          UF.j.Hr(iL, FF)
        }), vF, (FF => {
          NF.sendMessageToServer("greenvilleLumberAction", FF)
        })),
        nF = new By((FF => {
          UF.j.Hr(my, FF)
        }), (FF => {
          UF.j.Hr(hy, FF)
        }), vF, (FF => {
          NF.sendMessageToServer("greenvilleFarmAction", FF)
        })),
        IF = new cU((FF => {
          UF.j.Hr(WU, FF)
        }), vF, ((FF, LF, yF) => {
          NF.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: FF,
            smugglerSlot: LF,
            greenvilleSmuggleRequestId: yF
          })
        }), (() => {
          (0, ZF.b)(NF, CF)
        }));
      bF.push(QF, MF, wF, PF, nF, IF, gF);
      let DF = null,
        WF = null,
        KF = null;
      return {
        onCreate: FF => {
          NF = FF, qF.start(FF), fF = new vV(aF), tF = new NV(FF, aF), kF = yF ? null : new sZ(FF, CF, (FF => {
            UF.j.Hr(BZ, FF)
          })), XF = new GZ(new HF.d(bV, "greenvilleGame:marketDistance"), (FF => {
            UF.j.Hr(HZ, FF)
          }), (LF => {
            FF.sendMessageToServer("greenvilleTutorialAction", LF)
          }), JF.celebrate, qF), DF = (0, uF.N)((0, VF.createElement)(VF.Fragment, null, (0, VF.createElement)(VZ, {
            controller: RF,
            nav: qF
          }), (0, VF.createElement)(xF, {
            controller: GF
          }), (0, VF.createElement)(SE, {
            controller: JF
          }), (0, VF.createElement)(CV, {
            market: aF,
            markers: fF
          }), (0, VF.createElement)(KZ, {
            controller: XF
          }), (0, VF.createElement)(vZ, {
            controller: XF
          }), (0, VF.createElement)(FV, {
            controller: aF
          }), (0, VF.createElement)(kZ, {
            controller: XF
          }), (0, VF.createElement)(PU, {
            controller: RF
          }), (0, VF.createElement)(jZ, {
            controller: kF
          }), (0, VF.createElement)(DE, {
            controller: RF
          }, (0, VF.createElement)(XZ), (0, VF.createElement)(RU, {
            controller: qF,
            onOpen: gF.open
          }), (0, VF.createElement)(NL, {
            sounds: eF
          }), (0, VF.createElement)(uE, {
            controller: nF
          }), (0, VF.createElement)(yV, {
            controller: aF
          }), (0, VF.createElement)(vy, {
            controller: PF
          })), (0, VF.createElement)(IU, {
            controller: RF
          })), {
            content: (0, VF.createElement)(VF.Fragment, null, (0, VF.createElement)(gy, {
              controller: QF
            }), (0, VF.createElement)(hL, {
              controller: MF
            }), (0, VF.createElement)(lL, {
              controller: wF
            }), (0, VF.createElement)(by, {
              controller: PF
            }), (0, VF.createElement)(ZE, {
              controller: nF
            }), (0, VF.createElement)(OU, {
              controller: IF
            }), (0, VF.createElement)(MU, {
              controller: gF,
              nav: qF
            })),
            onClose: () => {
              for (const FF of bF) FF.onMenuClosed()
            }
          }), WF = (0, uF.H)(gF.open), KF = (0, pF.q)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: gF.open
          })
        },
        onClose: () => {
          var FF;
          DF(), WF(), KF(), qF.dispose(), JF.dispose(), GF.dispose(), QF.dropPresses(), MF.dropPresses(), wF.dropPresses(), fF.waypoints.dispose(), tF.dispose(), PF.dropPresses(), nF.dropPresses(), XF.dispose(), IF.dropPresses(), null === (FF = kF) || void 0 === FF || FF.dispose()
        },
        onAfterRender: (FF, LF) => {
          var yF;
          const EF = NF.getPositionView(CF);
          fF.frame(LF, EF), tF.frame(), XF.frame(LF, EF), qF.frame(LF, EF, NF.isLocalPlayerInVehicle()), null === (yF = kF) || void 0 === yF || yF.frame(LF.cameraPosition, qF.isInSewers())
        },
        onReceivedMessageFromServer: (FF, LF) => {
          "greenvilleBackpack" === FF ? GF.Ir(LF) : "greenvilleOreBuyer" === FF ? QF.Ir(LF) : "greenvilleLumberMill" === FF ? PF.Ir(LF) : "greenvilleDemolition" === FF ? MF.Ir(LF) : "greenvilleGarage" === FF ? wF.Ir(LF) : "greenvilleFarmBoard" === FF ? nF.Ir(LF) : "greenvilleSmuggler" === FF ? IF.Ir(LF) : "greenvilleMarket" === FF ? aF.Ir(LF) : "greenvilleHud" === FF ? RF.Ir(LF) : "greenvilleLevelUp" === FF ? JF.Ir(LF) : "greenvillePlots" === FF ? qF.Ir(LF) : "greenvilleMapMarkers" === FF ? qF.receiveMarkers(LF) : "greenvilleTutorial" === FF ? XF.Ir(LF) : "greenvilleWeather" === FF && kF.Ir(LF)
        }
      }
    }
  },
  65714: (FF, LF, yF) => {
    function EF(FF) {
      return document.querySelector(`.HotBar [data-inven-idx="${FF}"]`)
    }
    yF.d(LF, {
      c: () => EF
    })
  },
  65455: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      h: () => pF,
      i: () => ZF
    });
    var EF = yF(1087);
    const VF = "(max-height: 420px), (max-width: 650px)";

    function UF() {
      return (0, EF.e)(VF)
    }

    function ZF(FF) {
      return (0, EF.i)(VF, FF)
    }

    function pF() {
      return (0, EF.f)(VF)
    }
  },
  65466: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => UF
    });
    const EF = new WeakMap;

    function VF(FF) {
      let LF = EF.get(FF);
      return LF || (LF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, EF.set(FF, LF)), LF
    }

    function UF(FF, LF) {
      const yF = VF(FF);
      yF.hidden !== LF && (yF.hidden = LF, FF.hidden = LF)
    }

    function ZF(FF, LF, yF) {
      const EF = VF(FF);
      EF.x === LF && EF.y === yF || (EF.x = LF, EF.y = yF, FF.style.translate = `${LF}vw ${yF}vh`)
    }
  },
  43385: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      f: () => ZF
    });
    var EF = yF(9693);
    const VF = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      UF = [150, 150, 150],
      ZF = -2147483648;
    class pF {
      constructor(FF) {
        this.averages = FF, this.byId = new Map
      }
      get(FF) {
        var LF, yF, ZF, pF, uF;
        const HF = this.byId.get(FF);
        if (void 0 !== HF) return HF;
        const NF = null !== (LF = null === (yF = EF.f[FF]) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : "",
          rF = NF.split("|")[0],
          AF = null !== (ZF = this.averages[NF]) && void 0 !== ZF ? ZF : this.averages[rF],
          CF = null !== (pF = null !== (uF = null === AF || void 0 === AF ? void 0 : AF[0]) && void 0 !== uF ? uF : VF[rF]) && void 0 !== pF ? pF : 0 === (null === AF || void 0 === AF ? void 0 : AF.length) ? null : UF;
        return this.byId.set(FF, CF), CF
      }
      getDrawnIds() {
        const FF = new Uint8Array(65536);
        for (let LF = 1; LF < 65536; LF++) void 0 !== EF.f[LF] && null !== this.get(LF) && (FF[LF] = 1);
        return FF
      }
      drawPixel(FF, LF, yF, EF, VF, UF) {
        const pF = function(FF, LF, yF) {
            const EF = FF - LF + (FF - yF);
            return Math.max(.65, Math.min(1.2, .97 + .055 * EF))
          }(EF, VF === ZF ? EF : VF, UF === ZF ? EF : UF),
          uF = this.get(yF);
        FF[LF] = uF[0] * pF, FF[LF + 1] = uF[1] * pF, FF[LF + 2] = uF[2] * pF, FF[LF + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);