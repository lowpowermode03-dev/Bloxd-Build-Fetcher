export const id = 22;
export const ids = [22];
export const modules = {
  42374: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => iV,
      j: () => lV
    });
    var kV = FV(76);

    function iV(VV) {
      return KV(VV, yV)
    }

    function lV(VV) {
      return KV(VV, IV)
    }

    function fV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function KV(VV, GV) {
      const [, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        if (0 === VV) return;
        const kV = window.setInterval((() => {
          const kV = GV(VV);
          FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
            endsAt: VV,
            value: kV
          }))
        }), 250);
        return () => {
          window.clearInterval(kV)
        }
      }), [VV, GV]), GV(VV)
    }

    function yV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function IV(VV) {
      return Math.max(0, Math.ceil(yV(VV)))
    }
  },
  42394: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = [{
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

    function iV(VV, GV, FV) {
      const iV = Math.abs(VV - GV),
        lV = Date.now() - FV;
      for (const fV of kV)
        if (VV < fV.maxDist) return iV >= fV.hardUpdateDist || lV > fV.timeBetweenSoftChecks && iV >= fV.softUpdateDist;
      return !1
    }
  },
  43285: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(43292);
    async function iV() {
      const {
        averageColors: VV
      } = await FV.e(9).then((() => FV(39539)));
      return new kV.d(VV)
    }
  },
  65625: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(42394),
      iV = FV(1565),
      lV = FV(1623),
      fV = FV(65374),
      KV = FV(65628);
    class yV {
      constructor(VV, GV) {
        var FV;
        this.classes = VV, this.distanceKey = GV, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.jj = !1, this.vY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.vY), null === (FV = window.visualViewport) || void 0 === FV || FV.addEventListener("resize", this.vY)
      }
      bindMarker(VV) {
        const GV = this.refs.get(VV);
        if (GV) return GV;
        const FV = GV => {
          var kV;
          null === (kV = this.markers.get(VV)) || void 0 === kV || kV.stopObserving(), this.markers.delete(VV), GV && !this.jj ? (this.markers.set(VV, this.mount(GV)), this.refs.set(VV, FV)) : this.refs.delete(VV)
        };
        return this.refs.set(VV, FV), FV
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(VV) {
        this.render = VV
      }
      update(VV, GV, FV, kV, iV) {
        const lV = this.markers.get(VV);
        lV && (lV.target ??= [0, 0, 0], lV.target[0] = GV, lV.target[1] = FV, lV.target[2] = kV, this.place(lV), this.Gf(lV, iV && Math.hypot(GV - iV[0], FV - iV[1], kV - iV[2])))
      }
      toggleClass(VV, GV, FV) {
        var kV;
        null === (kV = this.markers.get(VV)) || void 0 === kV || kV.root.classList.toggle(GV, FV)
      }
      dispose() {
        var VV;
        this.jj = !0, window.removeEventListener("resize", this.vY), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", this.vY);
        for (const GV of this.markers.values()) GV.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(VV) {
        const {
          render: GV,
          viewport: FV
        } = this;
        if (!GV || !VV.target) return;
        const kV = (50 - GV.screenBandPct.y) / 100 * FV.height,
          iV = {
            x: VV.halfSize.width + 8,
            top: VV.halfSize.height + 8,
            bottom: VV.halfSize.height + VV.labelsBelow + kV
          },
          lV = GV.projectWorldPosToViewport(VV.target),
          yV = null !== lV && void 0 !== lV ? lV : GV.projectWorldPosToScreenPos(VV.target),
          IV = (0, KV.c)({
            x: yV.x,
            y: yV.y,
            text: lV
          }, iV, FV);
        (0, fV.e)(VV.root, Math.round(100 * IV.x) / 100, Math.round(100 * IV.y) / 100)
      }
      Gf(VV, GV) {
        if (null === GV) return void(null !== VV.metres && (VV.metres = null, VV.distance.textContent = ""));
        const FV = Date.now();
        (null === VV.metres || (0, kV.d)(GV, VV.metres, VV.metresShownAt)) && (VV.metres = Math.round(GV), VV.metresShownAt = FV, VV.distance.textContent = (0, iV.A)(lV.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(VV.metres)
        }))
      }
      mount(VV) {
        const GV = {
            root: VV,
            distance: VV.querySelector(`.${this.classes.distance}`),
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
          FV = VV.querySelector(`.${this.classes.labels}`),
          kV = new ResizeObserver((() => {
            GV.halfSize = {
              width: Math.max(VV.offsetWidth, FV.offsetWidth) / 2,
              height: VV.offsetHeight / 2
            }, GV.labelsBelow = FV.offsetTop + FV.offsetHeight - VV.offsetHeight, this.place(GV)
          }));
        return kV.observe(VV, {
          box: "border-box"
        }), kV.observe(FV, {
          box: "border-box"
        }), GV.stopObserving = () => {
          kV.disconnect()
        }, GV
      }
    }
  },
  65217: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      g: () => fV,
      j: () => KV,
      l: () => IV,
      m: () => XV,
      p: () => MV,
      r: () => dV
    });
    const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      iV = [0, 1, 2, 0, 2, 3],
      lV = [4, 5];

    function fV(VV, GV, FV, kV, iV) {
      for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
    }

    function KV(VV, GV, FV, kV) {
      for (let iV = 0; iV < 6; iV++) LV(VV, GV, FV, kV, iV)
    }

    function yV(VV, GV, FV, kV, iV) {
      for (let lV = 0; lV < 3; lV++) {
        const [fV, yV] = [(lV + 1) % 3, (lV + 2) % 3];
        for (const IV of [-1, 1])
          for (const dV of [-1, 1]) {
            const XV = [FV[0], FV[1], FV[2]];
            XV[fV] += IV * kV[fV] / 2, XV[yV] += dV * kV[yV] / 2;
            const MV = [iV, iV, iV];
            MV[lV] = kV[lV] + iV, KV(VV, GV, XV, MV)
          }
      }
    }

    function IV(VV, GV, FV, lV, fV) {
      for (let KV = 0; KV < 6; KV++)
        for (const yV of [0, 1]) {
          const [IV, dV, XV] = [yV + 2, yV + 1, (yV + 3) % 4], MV = VV.length / 3;
          for (const [GV, iV] of [
              [yV, dV],
              [IV, dV],
              [IV, XV],
              [yV, XV]
            ])
            for (let yV = 0; yV < 3; yV++) {
              const IV = kV[3 * (4 * KV + GV) + yV],
                dV = kV[3 * (4 * KV + iV) + yV];
              VV.push((IV + (dV - IV) * fV) * lV / 2 + FV[yV])
            }
          for (const VV of iV) GV.push(MV + VV)
        }
    }

    function dV(VV, GV, FV) {
      const kV = [GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2]],
        iV = [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2],
        lV = [];
      for (let fV = 0; fV < 3; fV++) {
        const KV = (fV + 1) % 3,
          yV = (fV + 2) % 3;
        for (const IV of [VV[KV], GV[KV]])
          for (const dV of [VV[yV], GV[yV]]) {
            const VV = [0, 0, 0],
              GV = [FV, FV, FV];
            VV[fV] = iV[fV], GV[fV] = kV[fV] + FV, VV[KV] = IV, VV[yV] = dV, lV.push([VV, GV])
          }
      }
      return lV
    }

    function XV(VV, GV, FV) {
      const kV = GV[0][0],
        iV = [],
        lV = [];
      for (const [fV, yV] of GV) KV(iV, lV, [fV[0] - kV[0], fV[1] - kV[1], fV[2] - kV[2]], yV);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function MV(VV, GV, FV, kV) {
      const iV = [],
        lV = [];
      for (const [fV, yV, IV, dV, XV, MV] of GV) KV(iV, lV, [dV + .5, XV + .5, MV + .5], [fV, yV, IV]);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function LV(VV, GV, FV, lV, fV) {
      let [KV, yV, IV] = FV, [dV, XV, MV] = lV;
      const LV = VV.length / 3;
      for (let iV = 4 * fV; iV < 4 * fV + 4; iV++) VV.push(kV[3 * iV] * dV / 2 + KV, kV[3 * iV + 1] * XV / 2 + yV, kV[3 * iV + 2] * MV / 2 + IV);
      for (const kV of iV) GV.push(LV + kV)
    }
  },
  65355: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      f: () => KV
    });
    var kV = FV(169),
      iV = FV(39271),
      lV = FV(6317);

    function fV(VV) {
      const GV = (0, lV.b)(VV);
      return (0, kV.Db)(VV, void 0 === GV ? void 0 : (0, iV.displayNameOf)(GV))
    }

    function KV(VV, GV) {
      return VV(fV(GV))
    }
  },
  65641: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => VK
    });
    const kV = ["market", "demolition", "mining", "woodcutting", "farming"];
    var iV = FV(76),
      lV = FV(27),
      fV = FV(65648),
      KV = FV(4334),
      yV = FV(4327),
      IV = FV(65625),
      dV = FV(4576);
    const XV = "greenvilleBackpackView";
    class MV {
      constructor(VV, GV) {
        this.wX = VV, this.onCentredBurst = GV, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      WX(VV) {
        if ("hide" === VV[0]) this.view = null;
        else if ("show" === VV[0]) {
          var GV, FV;
          const [, kV, iV, lV, fV] = VV;
          this.view = {
            bag: kV,
            capacity: iV,
            shardsPerItem: lV,
            pile: fV.flatMap((VV => {
              let [GV, FV] = VV;
              return Array(FV).fill(GV)
            })),
            total: fV.reduce(((VV, GV) => {
              let [, FV] = GV;
              return VV + FV
            }), 0),
            contents: fV,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (GV = null === (FV = this.view) || void 0 === FV ? void 0 : FV.unload) && void 0 !== GV ? GV : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${VV[0]} with no backpack shown`);
          if ("unload" === VV[0]) {
            const GV = this.view.total >= this.view.capacity && !(0, dV.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: VV[1],
                bursting: GV
              }
            }, GV && this.startBurst()
          } else {
            var kV, iV;
            const GV = VV[1],
              FV = this.view.contents.find((VV => {
                let [FV] = VV;
                return FV === GV
              })),
              lV = this.view.contents.filter((VV => {
                let [FV] = VV;
                return FV !== GV
              })),
              fV = null !== (kV = null === FV || void 0 === FV ? void 0 : FV[1]) && void 0 !== kV ? kV : 0,
              KV = null !== (iV = null === FV || void 0 === FV ? void 0 : FV[2]) && void 0 !== iV ? iV : 0;
            "shard" === VV[0] ? this.view = {
              ...this.view,
              contents: [...lV, [GV, fV, KV + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...lV, [GV, fV + 1, 0]],
              pile: [...this.view.pile, GV],
              arrival: {
                item: GV,
                token: ++this.arrivalToken,
                fromShards: KV > 0
              }
            }
          }
        }
        this.wX(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var VV;
          this.burstTimer = null;
          const GV = null === (VV = this.view) || void 0 === VV ? void 0 : VV.unload;
          GV && (this.view = {
            ...this.view,
            unload: {
              ...GV,
              bursting: !1
            }
          }, this.wX(this.view))
        }), 900)
      }
    }
    var LV = FV(1414),
      jV = FV.n(LV),
      RV = FV(42367),
      eV = FV(2812),
      gV = FV(5400),
      YV = FV(1966);
    const wV = FV.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const oV = FV.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var OV = FV(1444);
    const tV = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: wV,
          front: oV
        }
      },
      qV = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      AV = (0, iV.forwardRef)((function(VV, GV) {
        let {
          bag: FV,
          contents: kV,
          pile: iV,
          capacity: lV,
          full: fV,
          children: KV
        } = VV;
        const yV = tV[FV];
        return (0, OV.jsxs)("div", {
          ref: GV,
          className: jV()("GreenvilleBackpackBag", yV.className, {
            Full: fV
          }),
          children: [KV, (0, OV.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: yV.back,
            alt: "",
            draggable: !1
          }), "rucksack" === FV && (0, OV.jsx)(cV, {
            contents: kV,
            capacity: lV
          }), "basket" === FV && (0, OV.jsx)(pV, {
            pile: iV
          }), null !== yV.front && (0, OV.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: yV.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function TV() {
      for (const {
          back: VV,
          front: GV
        }
        of Object.values(tV))
        for (const FV of null === GV ? [VV] : [VV, GV]) {
          const VV = new Image;
          VV.src = FV, VV.decode().catch((VV => {
            console.error("[greenville] bag art failed to load", FV, VV)
          }))
        }
    }

    function cV(VV) {
      let {
        contents: GV,
        capacity: FV
      } = VV;
      const kV = [...GV].sort(((VV, GV) => {
        let [FV] = VV, [kV] = GV;
        return FV.localeCompare(kV)
      }));
      let iV = 0;
      return (0, OV.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: kV.map((VV => {
          let [GV, kV] = VV;
          const lV = Math.min(1 - iV, kV / FV),
            fV = (0, OV.jsx)(aV, {
              item: GV,
              below: iV,
              share: lV
            }, GV);
          return iV += lV, fV
        }))
      })
    }

    function pV(VV) {
      let {
        pile: GV
      } = VV;
      return (0, OV.jsx)(OV.Fragment, {
        children: GV.map(((VV, GV) => {
          const [FV, kV, iV] = qV[GV];
          return (0, OV.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${FV}%`,
              top: `${kV}%`,
              rotate: `${iV}deg`
            },
            children: (0, OV.jsx)(eV.e, {
              itemName: VV,
              amount: 0
            })
          }, GV)
        }))
      })
    }
    const aV = (0, iV.memo)((function(VV) {
      let {
        item: GV,
        below: FV,
        share: kV
      } = VV;
      return (0, OV.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${FV})`,
          height: `calc(var(--rise) * ${kV} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((VV, FV) => (0, OV.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, OV.jsx)(eV.e, {
            itemName: GV,
            amount: 0
          })
        }, FV)))
      })
    }));
    var BV = FV(89),
      mV = FV(21),
      DV = FV(2612),
      CV = FV(1565);
    const UV = [{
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

    function JV(VV, GV) {
      const FV = VV.getBoundingClientRect(),
        kV = GV.left + GV.width / 2 - (FV.left + FV.width / 2);
      return VV.animate([{
        transform: `translate(${kV}px, ${GV.bottom-FV.bottom}px) scale(${GV.width/FV.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function EV(VV) {
      let {
        view: GV,
        bursting: FV,
        leaving: kV,
        bagRef: lV,
        cornerBag: fV,
        leftFrom: KV
      } = VV;
      const {
        t: yV
      } = (0, CV.D)(), {
        isTouchScreen: IV
      } = (0, mV.l)(["isTouchScreen"]), XV = (0, iV.useRef)(null), MV = (0, iV.useRef)(FV).current;
      return (0, iV.useLayoutEffect)((() => {
        const VV = XV.current,
          GV = MV || (0, dV.e)() ? null : JV(VV, fV.current.getBoundingClientRect());
        return () => {
          KV.current = VV.getBoundingClientRect(), null === GV || void 0 === GV || GV.cancel()
        }
      }), [MV, fV, KV]), (0, iV.useLayoutEffect)((() => {
        if (!FV || (0, dV.e)()) return;
        const VV = lV.current.animate(UV, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          VV.cancel()
        }
      }), [FV, lV]), (0, BV.createPortal)((0, OV.jsxs)("div", {
        className: jV()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === GV.bag,
          Bursting: FV,
          Leaving: kV
        }),
        role: "status",
        children: [(0, OV.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: yV("basket" === GV.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, OV.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, OV.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, OV.jsx)("div", {
            ref: XV,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, OV.jsx)(AV, {
              ref: lV,
              bag: GV.bag,
              contents: GV.contents,
              pile: GV.pile,
              capacity: GV.capacity,
              full: !FV
            })
          })]
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === GV.bag && yV("greenvilleGame:basketReturnClerk"), "rucksack" === GV.bag && IV && yV("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === GV.bag && !IV && (0, OV.jsxs)(OV.Fragment, {
            children: [(0, OV.jsx)(DV.e, {
              noaAction: "SpecialAction2"
            }), yV("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var uV = FV(2645),
      rV = FV(65657);
    const ZV = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let WV = 1;

    function vV(VV) {
      let {
        x: GV,
        y: FV
      } = VV;
      return {
        x: Math.min(Math.max(GV, 32), window.innerWidth - 32),
        y: Math.min(Math.max(FV, 32), window.innerHeight - 32)
      }
    }

    function SV(VV) {
      let {
        unload: GV,
        from: FV
      } = VV;
      const kV = (0, gV.d)(),
        [lV, fV] = (0, iV.useState)([]),
        [KV, yV] = (0, iV.useState)([]),
        IV = (0, iV.useRef)(null),
        XV = (0, iV.useRef)(null === GV || void 0 === GV ? void 0 : GV.token);
      (0, iV.useLayoutEffect)((() => {
        if (null !== GV && GV.token !== XV.current && (XV.current = GV.token, !kV && !(0, dV.e)())) {
          const VV = function(VV, GV) {
            const FV = Math.max(1, Math.min(4, Math.floor(14 / VV.items.length))),
              kV = [];
            for (const [lV, fV] of VV.items) {
              const VV = Math.min(fV, FV);
              for (let GV = 0; GV < VV; GV++) kV.push({
                item: lV,
                gain: GV === VV - 1 ? fV : null
              })
            }
            const iV = {
              x: GV.left + GV.width / 2,
              y: GV.top + .55 * GV.height
            };
            return kV.map(((VV, FV) => {
              let {
                item: lV,
                gain: fV
              } = VV;
              const KV = (240 * (FV + .5) / kV.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                yV = GV.height * (.6 + .35 * Math.random());
              return {
                id: WV++,
                item: lV,
                order: FV,
                from: iV,
                burstTo: vV({
                  x: iV.x + Math.cos(KV) * yV,
                  y: iV.y + Math.sin(KV) * yV
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: fV
              }
            }))
          }(GV, FV.current.getBoundingClientRect());
          fV((GV => [...GV, ...VV]))
        }
      }), [GV]), (0, iV.useEffect)((() => () => {
        var VV;
        null === (VV = IV.current) || void 0 === VV || VV.cancel()
      }), []);
      const MV = (0, iV.useCallback)(((VV, GV) => {
          var FV;
          null !== GV && void 0 !== GV && GV.slot && (null === (FV = IV.current) || void 0 === FV || FV.cancel(), IV.current = GV.element.animate(ZV, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== GV && null !== VV.gain) {
            const FV = GV.element.getBoundingClientRect(),
              kV = {
                id: VV.id,
                item: VV.item,
                count: VV.gain,
                at: {
                  x: FV.left + FV.width / 2,
                  y: FV.top
                }
              };
            yV((VV => [...VV, kV]))
          }
          fV((GV => GV.filter((GV => GV.id !== VV.id))))
        }), []),
        LV = (0, iV.useCallback)((VV => {
          yV((GV => GV.filter((GV => GV.id !== VV))))
        }), []);
      return (0, BV.createPortal)((0, OV.jsxs)(OV.Fragment, {
        children: [lV.map((VV => (0, OV.jsx)(HV, {
          flight: VV,
          onLanded: MV
        }, VV.id))), KV.map((VV => (0, OV.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: VV.at.x,
            top: VV.at.y
          },
          onAnimationEnd: () => {
            LV(VV.id)
          },
          children: ["+", VV.count, (0, OV.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, OV.jsx)(eV.e, {
              itemName: VV.item,
              amount: 0
            })
          })]
        }, VV.id)))]
      }), document.body)
    }

    function PV(VV, GV, FV) {
      let {
        x: kV,
        y: iV
      } = VV;
      return `translate(${kV}px, ${iV}px) scale(${GV}) rotate(${FV}deg)`
    }

    function HV(VV) {
      let {
        flight: GV,
        onLanded: FV
      } = VV;
      const kV = (0, iV.useRef)(null);
      return (0, iV.useEffect)((() => {
        const {
          from: VV,
          burstTo: iV,
          spinDeg: lV,
          order: fV
        } = GV, KV = kV.current, yV = KV.animate([{
          transform: PV(VV, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: PV(iV, 1.3, lV),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * fV,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let IV = null;
        return yV.onfinish = () => {
          const VV = function(VV) {
            const GV = uV.gameBridge.latest("hotbar").items.findIndex((GV => (null === GV || void 0 === GV ? void 0 : GV.name) === VV)),
              FV = -1 === GV ? null : (0, rV.e)(GV);
            if (null !== FV) return {
              element: FV,
              slot: !0
            };
            const kV = document.querySelector(".HotBar");
            return null === kV ? null : {
              element: kV,
              slot: !1
            }
          }(GV.item);
          if (null === VV) return void FV(GV, null);
          const kV = VV.element.getBoundingClientRect();
          IV = KV.animate([{
            transform: PV(iV, 1.3, lV),
            easing: "ease-out"
          }, {
            transform: PV({
              x: iV.x,
              y: iV.y - 24
            }, 1.4, 1.1 * lV),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: PV({
              x: kV.left + kV.width / 2,
              y: kV.top + kV.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * fV,
            fill: "both"
          }), IV.onfinish = () => {
            FV(GV, VV)
          }
        }, () => {
          yV.onfinish = null, yV.cancel(), null !== IV && (IV.onfinish = null, IV.cancel())
        }
      }), [GV, FV]), (0, OV.jsx)("div", {
        ref: kV,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, OV.jsx)(eV.e, {
          itemName: GV.item,
          amount: 0
        })
      })
    }
    const nV = 1800,
      xV = [{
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
      sV = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let NV = 1;

    function zV(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(XV, null), (0, iV.useEffect)(TV, []);
      const FV = GV.getView();
      return null === FV ? null : (0, OV.jsx)(RV.f, {
        placement: "bottomLeft",
        children: (0, OV.jsx)(bV, {
          view: FV
        })
      })
    }

    function bV(VV) {
      let {
        view: GV
      } = VV;
      const FV = (0, gV.d)(),
        [kV, lV] = (0, iV.useState)([]),
        fV = (0, iV.useRef)(null),
        KV = (0, iV.useRef)(null),
        yV = (0, iV.useRef)(null),
        IV = (0, iV.useRef)(null),
        XV = (0, iV.useRef)([]),
        MV = (0, iV.useRef)({
          arrival: GV.arrival,
          showToken: GV.showToken
        }),
        {
          arrival: LV,
          showToken: RV,
          unload: YV
        } = GV,
        wV = null !== YV && YV.bursting;
      (0, iV.useLayoutEffect)((() => {
        var VV;
        if (RV !== MV.current.showToken) lV([]);
        else if (null !== LV && LV.token !== (null === (VV = MV.current.arrival) || void 0 === VV ? void 0 : VV.token) && !(0, dV.e)()) {
          const VV = {
            id: NV++,
            item: LV.item,
            fromShards: LV.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          lV((GV => GV.length < 6 ? [...GV, VV] : GV))
        }
        MV.current = {
          arrival: LV,
          showToken: RV
        }
      }), [LV, RV]), (0, iV.useEffect)((() => () => {
        for (const VV of XV.current) VV.cancel()
      }), []);
      const oV = (0, iV.useCallback)((() => {
          for (const VV of XV.current) VV.cancel();
          XV.current = [fV.current.animate(xV, {
            duration: 300,
            easing: "ease-out"
          }), IV.current.animate(sV, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        tV = (0, iV.useCallback)((VV => {
          lV((GV => GV.filter((GV => GV.id !== VV)))), oV()
        }), [oV]),
        qV = GV.total - kV.length,
        TV = qV >= GV.capacity,
        cV = function(VV) {
          const [GV, FV] = (0, iV.useState)(null);
          return (0, iV.useLayoutEffect)((() => {
            if (!VV) return void FV(null);
            FV("shown");
            const GV = window.setTimeout((() => {
                FV("leaving")
              }), nV),
              kV = window.setTimeout((() => {
                FV(null)
              }), 2050);
            return () => {
              window.clearTimeout(GV), window.clearTimeout(kV)
            }
          }), [VV]), GV
        }("basket" === GV.bag && TV),
        pV = !FV && ("basket" === GV.bag ? null !== cV : TV || wV);
      (0, iV.useLayoutEffect)((() => {
        const VV = yV.current;
        if (pV || null === VV) return;
        if (yV.current = null, (0, dV.e)()) return;
        const GV = JV(fV.current, VV);
        return () => {
          GV.cancel()
        }
      }), [pV]);
      const aV = GV.contents.map((VV => {
          let [FV, iV, lV] = VV;
          const fV = kV.filter((VV => VV.item === FV)),
            KV = fV.some((VV => VV.fromShards));
          return [FV, iV - fV.length, KV ? GV.shardsPerItem : lV]
        })),
        BV = aV.filter((VV => {
          let [, GV, FV] = VV;
          return GV > 0 || FV > 0
        })).reverse().slice(0, 4);
      return (0, OV.jsxs)("div", {
        className: jV()("GreenvilleBackpack", {
          Basket: "basket" === GV.bag,
          Away: pV
        }),
        children: [(0, OV.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, OV.jsx)("span", {
            ref: IV,
            className: jV()("GreenvilleBackpackTotal", {
              Full: TV
            }),
            children: qV
          }), (0, OV.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", GV.capacity]
          })]
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, OV.jsx)(AV, {
            ref: fV,
            bag: GV.bag,
            contents: aV,
            pile: GV.pile.slice(0, GV.pile.length - kV.length),
            capacity: GV.capacity,
            full: TV,
            children: kV.map((VV => (0, OV.jsx)(QV, {
              drop: VV,
              onLanded: tV
            }, VV.id)))
          }), pV && (0, OV.jsx)(EV, {
            view: GV,
            bursting: wV,
            leaving: "leaving" === cV,
            bagRef: KV,
            cornerBag: fV,
            leftFrom: yV
          }), (0, OV.jsx)(SV, {
            unload: YV,
            from: pV ? KV : fV
          }), (0, OV.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: BV.length > 0 && (0, OV.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: BV.map((VV => {
                let [FV, kV, iV] = VV;
                return (0, OV.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, OV.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, OV.jsx)(eV.e, {
                      itemName: FV,
                      amount: 0
                    })
                  }), kV > 0 && (0, OV.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", kV]
                  }), iV > 0 && (0, OV.jsx)(hV, {
                    shards: iV,
                    shardsPerItem: GV.shardsPerItem
                  })]
                }, FV)
              }))
            })
          })]
        })]
      })
    }

    function hV(VV) {
      let {
        shards: GV,
        shardsPerItem: FV
      } = VV;
      return (0, OV.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: FV
        }, ((VV, FV) => (0, OV.jsx)("span", {
          className: jV()("GreenvilleBackpackShard", {
            Filled: FV < GV
          })
        }, FV)))
      })
    }

    function QV(VV) {
      let {
        drop: GV,
        onLanded: FV
      } = VV;
      const kV = (0, iV.useRef)(null);
      return (0, iV.useLayoutEffect)((() => {
        const {
          driftEm: VV,
          spinDeg: iV
        } = GV, lV = kV.current.animate([{
          transform: `translate(${VV}em, -3.2em) rotate(${iV}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*VV}em, -2.4em) rotate(${.7*iV}deg) scale(1.1)`,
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
        return lV.onfinish = () => {
          FV(GV.id)
        }, () => {
          lV.onfinish = null, lV.cancel()
        }
      }), [GV, FV]), (0, OV.jsx)("div", {
        ref: kV,
        className: "GreenvilleBackpackFalling",
        children: (0, OV.jsx)(eV.e, {
          itemName: GV.item,
          amount: 0
        })
      })
    }
    var VG = FV(9974),
      GG = FV(4304),
      FG = FV(1649),
      kG = FV(4725);
    const iG = "gold",
      lG = "Gold Coin";

    function fG() {
      var VV, GV;
      return null !== (VV = null === (GV = (0, GG.l)("currencyAmounts")) || void 0 === GV ? void 0 : GV[iG].amount) && void 0 !== VV ? VV : 0
    }
    const KG = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      yG = [{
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
    let IG = 1;

    function dG(VV) {
      var GV;
      let {
        sounds: FV
      } = VV;
      const kV = null === (GV = (0, GG.l)("currencyAmounts")) || void 0 === GV ? void 0 : GV[iG];
      return !kV || kV.hidden ? null : (0, OV.jsx)(XG, {
        gold: kV.amount,
        sounds: FV
      })
    }

    function XG(VV) {
      let {
        gold: GV,
        sounds: FV
      } = VV;
      const kV = (0, gV.d)(),
        [lV, fV] = (0, iV.useState)([]),
        KV = (0, iV.useRef)(null),
        yV = (0, iV.useRef)(null),
        IV = (0, iV.useRef)(null),
        XV = (0, iV.useRef)(null),
        MV = (0, iV.useRef)(GV);
      (0, iV.useLayoutEffect)((() => {
        const VV = GV - MV.current;
        if (MV.current = GV, !(VV <= 0) && (FV.onGain(), !kV && !(0, dV.e)())) {
          const GV = function(VV) {
            const GV = Math.max(1, Math.min(8, Math.floor(VV))),
              FV = Math.floor(VV / GV),
              kV = [];
            for (let iV = 0; iV < GV; iV++) {
              const lV = -Math.PI / 2 + (1 === GV ? 0 : 2.4 * (iV / (GV - 1) - .5)) + .3 * (Math.random() - .5),
                fV = 40 + 35 * Math.random();
              kV.push({
                id: IG++,
                burst: {
                  x: Math.cos(lV) * fV,
                  y: Math.sin(lV) * fV
                },
                gold: iV === GV - 1 ? VV - FV * (GV - 1) : FV,
                delayMs: 45 * iV,
                step: iV,
                steps: GV
              })
            }
            return kV
          }(VV);
          fV((VV => [...VV, ...GV.slice(0, Math.max(0, 24 - VV.length))]))
        }
      }), [GV]), (0, iV.useEffect)((() => () => {
        var VV;
        null === (VV = IV.current) || void 0 === VV || VV.cancel()
      }), []), (0, iV.useLayoutEffect)((() => () => {
        kG.f.setInFlight(iG, 0)
      }), []);
      const LV = (0, iV.useCallback)(((VV, GV) => {
          XV.current = GV, FV.onCoinLanded(VV.step, VV.steps), fV((GV => GV.filter((GV => {
            let {
              id: FV
            } = GV;
            return FV !== VV.id
          }))))
        }), [FV]),
        jV = lV.length,
        RV = (0, iV.useRef)(jV);
      (0, iV.useEffect)((() => {
        var VV, GV;
        jV < RV.current && (null === (VV = IV.current) || void 0 === VV || VV.cancel(), IV.current = (null !== (GV = XV.current) && void 0 !== GV ? GV : KV.current).animate(0 === jV ? yG : KG, {
          duration: 0 === jV ? 380 : 160,
          easing: "ease-out"
        }));
        RV.current = jV
      }), [jV]);
      const YV = lV.reduce(((VV, GV) => VV + GV.gold), 0);
      return (0, iV.useLayoutEffect)((() => {
        kG.f.setInFlight(iG, YV)
      }), [YV]), (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(FG.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, OV.jsxs)("div", {
            ref: KV,
            className: "GreenvilleGoldPurseBody",
            children: [(0, OV.jsx)("span", {
              ref: yV,
              className: "GreenvilleGoldPurseIcon",
              children: (0, OV.jsx)(eV.e, {
                itemName: lG,
                amount: 0
              })
            }), (0, OV.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, VG.f)(Math.max(0, GV - YV))
            })]
          })
        }), (0, BV.createPortal)(lV.map((VV => (0, OV.jsx)(MG, {
          coin: VV,
          target: yV,
          onLanded: LV
        }, VV.id))), document.body)]
      })
    }

    function MG(VV) {
      let {
        coin: GV,
        target: FV,
        onLanded: kV
      } = VV;
      const lV = (0, iV.useRef)(null),
        [fV] = (0, iV.useState)((() => kG.f.getLanding(iG))),
        [KV, yV] = (0, iV.useState)(null !== fV);
      return (0, iV.useEffect)((() => {
        const VV = (null !== fV && void 0 !== fV ? fV : FV.current).getBoundingClientRect(),
          {
            burst: iV
          } = GV,
          KV = window.innerWidth / 2,
          IV = window.innerHeight / 2,
          dV = VV.left + VV.width / 2,
          XV = VV.top + VV.height / 2,
          MV = lV.current.animate([{
            transform: `translate(${KV}px, ${IV}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${KV+.7*iV.x}px, ${IV+.7*iV.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${KV+iV.x}px, ${IV+iV.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${KV+iV.x}px, ${IV+iV.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${dV}px, ${XV}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: GV.delayMs,
            fill: "both"
          });
        let LV = MV;
        LV.onfinish = () => {
          kV(GV, fV)
        };
        const jV = kG.f.subscribe((() => {
          var VV;
          if (null === fV || LV !== MV || kG.f.hasLanding(iG, fV)) return;
          const iV = FV.current.getBoundingClientRect();
          MV.commitStyles(), LV = lV.current.animate([{
            transform: `translate(${iV.left+iV.width/2}px, ${iV.top+iV.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + GV.delayMs - Number(null !== (VV = MV.currentTime) && void 0 !== VV ? VV : 0)),
            easing: "ease-in",
            fill: "both"
          }), LV.onfinish = () => {
            kV(GV, null)
          }, MV.onfinish = null, MV.cancel(), yV(!1)
        }));
        return () => {
          jV(), LV.onfinish = null, LV.cancel()
        }
      }), [GV, FV, fV, kV]), (0, OV.jsx)("div", {
        ref: lV,
        className: jV()("GreenvilleGoldCoin", {
          IntoMenu: KV
        }),
        children: (0, OV.jsx)(eV.e, {
          itemName: lG,
          amount: 0
        })
      })
    }
    var LG = FV(45286);
    class jG {
      constructor(VV) {
        this.onTimedOut = VV, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LG.b;
        this.timer ??= setTimeout(this.onTimeout, VV)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class RG {
      constructor(VV, GV) {
        this.send = VV, this.onAnswersTimedOut = GV, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const VV = performance.now();
          for (; this.unanswered.length > 0 && VV - this.unanswered[0].sentAtMs >= LG.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new jG(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((VV => {
          let {
            request: GV
          } = VV;
          return GV
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(VV) {
        const GV = this.nextId++;
        this.unanswered.push({
          request: VV,
          id: GV,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(VV, GV)
      }
      takeAnswer(VV) {
        const GV = this.unanswered.findIndex((GV => GV.id === VV));
        if (-1 === GV) return null;
        const {
          request: FV
        } = this.unanswered[GV];
        return this.unanswered.splice(0, GV + 1), this.waitForOldest(), FV
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + LG.b - performance.now()))
      }
    }
    class eG {
      constructor(VV, GV, FV) {
        this.confirmed = VV, this.send = GV, this.onAnswersTimedOut = FV, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new jG(this.onAnswerTimeout)
      }
      confirm(VV) {
        this.confirmed = VV
      }
      getLastPending() {
        var VV, GV;
        return null !== (VV = this.held) && void 0 !== VV ? VV : null === (GV = this.sent) || void 0 === GV ? void 0 : GV.Rj
      }
      getLatest() {
        var VV;
        return null !== (VV = this.getLastPending()) && void 0 !== VV ? VV : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(VV) {
        void 0 === this.sent ? this.sendPick(VV) : this.held = VV
      }
      takeAnswer(VV, GV) {
        var FV;
        this.confirmed = GV, VV === (null === (FV = this.sent) || void 0 === FV ? void 0 : FV.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(VV) {
        this.sent = {
          Rj: VV,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(VV, this.sent.id)
      }
      sendHeld() {
        const VV = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== VV && VV !== this.confirmed && (this.sendPick(VV), !0)
      }
    }
    class gG {
      constructor(VV, GV, FV) {
        this.closed = VV, this.wX = GV, this.menu = FV, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = VV
      }
      getView() {
        return this.view
      }
      show(VV) {
        this.set(VV), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(VV) {
        this.view = VV, this.wX(VV)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const YG = "greenvilleDepotView",
      wG = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class oG extends gG {
      constructor(VV, GV, FV) {
        super(wG, VV, GV), this.picks = void 0, this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.Rj = VV => {
          const GV = this.getView();
          VV !== GV.picked && (this.picks.push(VV), this.set({
            ...GV,
            picked: VV,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const VV = this.getView();
          VV.open && this.set({
            ...VV,
            picked: this.picks.getLatest()
          })
        }, this.picks = new eG(0, FV, this.onAnswersTimedOut)
      }
      WX(VV) {
        if ("openDepot" === VV[0]) {
          const GV = VV[4];
          null !== GV && this.picks.takeAnswer(GV, VV[2]);
          const FV = this.getView();
          if (null !== GV && !FV.open) return;
          this.picks.confirm(VV[2]);
          const kV = this.picks.getLatest(),
            iV = !FV.open;
          this.show({
            open: !0,
            explosives: VV[1],
            picked: kV,
            selected: iV ? kV : FV.selected,
            level: VV[3],
            line: iV ? "demolitionDepotIntro" : FV.line
          })
        } else "closeDepot" !== VV[0] && "hide" !== VV[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var OG = FV(1897),
      tG = FV(1979),
      qG = FV(39271),
      AG = FV(6317),
      TG = FV(2605),
      cG = FV(7017);

    function pG(VV) {
      var GV;
      let {
        item: FV,
        className: kV
      } = VV;
      return (0, OV.jsx)(TG.c, {
        className: kV,
        text: null !== (GV = (0, qG.displayNameOf)((0, AG.b)(FV))) && void 0 !== GV ? GV : FV
      })
    }

    function aG(VV) {
      let {
        item: GV
      } = VV;
      return (0, OV.jsx)(eV.e, {
        itemName: GV,
        amount: 0
      })
    }

    function BG(VV) {
      let {
        open: GV,
        onDismiss: FV,
        title: kV,
        className: iV,
        headerExtra: lV,
        tabs: fV,
        status: KV,
        children: yV
      } = VV;
      const IV = `${iV}Title`;
      return (0, OV.jsx)(cG.d, {
        show: GV,
        close: FV,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, OV.jsxs)("section", {
          className: jV()("GreenvilleBoard", iV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": IV,
          children: [(0, OV.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, OV.jsx)("h2", {
              id: IV,
              className: "VisuallyHidden",
              children: kV
            }), lV, (0, OV.jsx)(tG.g, {
              onClick: FV
            })]
          }), fV, (0, OV.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: yV
          }), KV && (0, OV.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: KV.speaker
            }), KV.line]
          })]
        })
      })
    }

    function mG(VV) {
      let {
        tabs: GV,
        selected: FV,
        onSelect: kV
      } = VV;
      return (0, OV.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: GV.map((VV => {
          const GV = VV.id === FV;
          return (0, OV.jsxs)("button", {
            type: "button",
            className: jV()("GreenvilleBoardTab", {
              Selected: GV
            }),
            "aria-pressed": GV,
            "data-pad-tab": !0,
            "data-pad-selected": GV ? "true" : void 0,
            onClick: () => {
              kV(VV.id)
            },
            children: [VV.label, VV.badge]
          }, VV.id)
        }))
      })
    }

    function DG(VV) {
      let {
        className: GV,
        roomy: FV = !1,
        children: kV
      } = VV;
      return (0, OV.jsx)("div", {
        className: jV()("GreenvilleBoardTiles", GV, {
          Roomy: FV
        }),
        style: FV ? {
          "--tile-columns": (lV = iV.Children.count(kV), lV <= 3 ? lV : Math.min(4, Math.ceil(lV / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: kV
      });
      var lV
    }

    function CG(VV) {
      let {
        icon: GV,
        name: FV,
        selected: kV,
        locked: iV = !1,
        className: lV,
        onSelect: fV,
        children: KV
      } = VV;
      return (0, OV.jsxs)("button", {
        type: "button",
        className: jV()("GreenvilleBoardTile", lV, {
          Selected: kV,
          Locked: iV
        }),
        "aria-pressed": kV,
        "data-pad-default-focus": kV || void 0,
        onClick: fV,
        children: [(0, OV.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: GV
        }), (0, OV.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: FV
        }), KV]
      })
    }

    function UG(VV) {
      let {
        icon: GV,
        name: FV,
        badges: kV,
        children: iV
      } = VV;
      return (0, OV.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, OV.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, OV.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: GV
            })
          }), (0, OV.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, OV.jsx)("h3", {
              children: FV
            }), kV && (0, OV.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: kV
            })]
          })]
        }), iV]
      })
    }

    function JG(VV) {
      let {
        level: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return (0, OV.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, OV.jsx)(OG.e, {
          name: "lock"
        }), FV("greenvilleGame:boardLevelBadge", {
          level: GV
        })]
      })
    }

    function EG() {
      const {
        t: VV
      } = (0, CV.D)();
      return (0, OV.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: VV("greenvilleGame:demolitionDepotPicked")
      })
    }

    function uG(VV) {
      let {
        line: GV,
        picked: FV,
        level: kV
      } = VV;
      const iV = GV[3];
      return (0, OV.jsxs)(OV.Fragment, {
        children: [FV && (0, OV.jsx)(EG, {}), iV > kV && (0, OV.jsx)(JG, {
          level: iV
        })]
      })
    }

    function rG(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), iV = GV.selected, lV = GV.explosives[iV], [fV, KV, yV, IV, dV] = lV, XV = iV === GV.picked, MV = IV > GV.level;
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(aG, {
          item: fV
        }),
        name: kV(`greenvilleGame:${KV}`),
        badges: MV && (0, OV.jsx)(JG, {
          level: IV
        }),
        children: [(0, OV.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kV(`greenvilleGame:${yV}`)
        }), (0, OV.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: kV("greenvilleGame:demolitionDepotMaxLive", {
            count: dV
          })
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [XV && (0, OV.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: kV("greenvilleGame:demolitionDepotPicked")
          }), !XV && (0, OV.jsx)(tG.d, {
            disabled: MV,
            onClick: () => {
              FV.Rj(iV)
            },
            children: kV("greenvilleGame:demolitionDepotLoad")
          }), MV && (0, OV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kV("greenvilleGame:demolitionDepotLocked", {
              level: IV
            })
          })]
        })]
      })
    }

    function ZG(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, YV.f)(YG, GV.getView()),
        {
          t: kV
        } = (0, CV.D)();
      return 0 === FV.explosives.length ? null : (0, OV.jsxs)(BG, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, OV.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: kV("greenvilleGame:demolitionDepotLevel", {
            level: FV.level
          })
        }),
        status: {
          speaker: kV("greenvilleGame:demolitionGrubnikName"),
          line: kV(`greenvilleGame:${FV.line}`)
        },
        children: [(0, OV.jsx)(DG, {
          roomy: !0,
          children: FV.explosives.map(((VV, iV) => {
            const [lV, fV, KV, yV, IV] = VV;
            return (0, OV.jsxs)(CG, {
              icon: (0, OV.jsx)(aG, {
                item: lV
              }),
              name: kV(`greenvilleGame:${fV}`),
              selected: iV === FV.selected,
              locked: yV > FV.level,
              className: jV()("GreenvilleDepotCrate", {
                Picked: iV === FV.picked
              }),
              onSelect: () => {
                GV.select(iV)
              },
              children: [(0, OV.jsx)(uG, {
                line: VV,
                picked: iV === FV.picked,
                level: FV.level
              }), (0, OV.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: kV("greenvilleGame:demolitionDepotMaxLive", {
                  count: IV
                })
              }), (0, OV.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: kV(`greenvilleGame:${KV}`)
              })]
            }, lV)
          }))
        }), (0, OV.jsx)(rG, {
          view: FV,
          controller: GV
        })]
      })
    }
    const WG = "greenvilleGarageView",
      vG = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class SG extends gG {
      constructor(VV, GV, FV) {
        super(vG, VV, GV), this.picks = void 0, this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.Rj = VV => {
          VV !== this.picks.getLastPending() && (this.picks.push(VV), this.set({
            ...this.getView(),
            out: VV,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const VV = this.getView();
          VV.open && this.set({
            ...VV,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new eG(null, FV, this.onAnswersTimedOut)
      }
      WX(VV) {
        if ("open" === VV[0]) {
          var GV;
          const FV = VV[3];
          null !== FV && this.picks.takeAnswer(FV, VV[2]);
          const kV = this.getView();
          if (null !== FV && !kV.open) return;
          this.picks.confirm(VV[2]);
          const iV = VV[1],
            lV = this.picks.getLatest(),
            fV = !kV.open;
          this.show({
            open: !0,
            cars: iV,
            out: lV,
            awaiting: !this.picks.isEmpty(),
            selected: fV ? null !== (GV = null !== lV && void 0 !== lV ? lV : iV[0]) && void 0 !== GV ? GV : null : kV.selected,
            line: fV ? "dealershipGarageIntro" : kV.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function PG() {
      const {
        t: VV
      } = (0, CV.D)();
      return (0, OV.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: VV("greenvilleGame:dealershipGarageOut")
      })
    }

    function HG(VV) {
      let {
        car: GV,
        out: FV,
        awaiting: kV,
        controller: iV
      } = VV;
      const {
        t: lV
      } = (0, CV.D)();
      return (0, OV.jsx)(UG, {
        icon: (0, OV.jsx)(aG, {
          item: GV
        }),
        name: (0, OV.jsx)(pG, {
          item: GV
        }),
        children: (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [FV && (0, OV.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: lV("greenvilleGame:dealershipGarageOut")
          }), (0, OV.jsx)(tG.d, {
            disabled: FV && kV,
            onClick: () => {
              iV.Rj(GV)
            },
            children: lV(FV ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function nG(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, YV.f)(WG, GV.getView()),
        {
          t: kV
        } = (0, CV.D)(),
        iV = 0 === FV.cars.length;
      return (0, OV.jsxs)(BG, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: kV("greenvilleGame:dealershipDelName"),
          line: kV(iV ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${FV.line}`)
        },
        children: [!iV && (0, OV.jsx)(DG, {
          roomy: !0,
          children: FV.cars.map((VV => {
            const kV = VV === FV.out;
            return (0, OV.jsx)(CG, {
              icon: (0, OV.jsx)(aG, {
                item: VV
              }),
              name: (0, OV.jsx)(pG, {
                item: VV
              }),
              selected: VV === FV.selected,
              className: jV()("GreenvilleGarageBay", {
                Out: kV
              }),
              onSelect: () => {
                GV.select(VV)
              },
              children: kV && (0, OV.jsx)(PG, {})
            }, VV)
          }))
        }), null !== FV.selected && (0, OV.jsx)(HG, {
          car: FV.selected,
          out: FV.selected === FV.out,
          awaiting: FV.awaiting,
          controller: GV
        })]
      })
    }
    const xG = {
        kind: "intro"
      },
      sG = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: xG
      };

    function NG(VV) {
      let [GV, FV, kV, iV, lV, fV] = VV;
      return {
        slot: GV,
        titleKey: FV,
        items: kV,
        exp: iV,
        gold: lV,
        accepted: fV,
        ready: kV.every((VV => {
          let [, GV, FV] = VV;
          return FV >= GV
        }))
      }
    }

    function zG(VV, GV) {
      return "sell" === GV.action ? function(VV, GV) {
        const FV = VV.sellLines.map((VV => {
          const [FV, , kV] = VV;
          return null !== GV && GV !== FV ? VV : [FV, 0, kV]
        }));
        return {
          ...VV,
          sellLines: FV
        }
      }(VV, GV.item) : "accept" === GV.action ? function(VV, GV) {
        var FV;
        const kV = VV.orders[GV];
        return {
          ...VV,
          tracked: null !== (FV = VV.tracked) && void 0 !== FV ? FV : GV,
          orders: VV.orders.map((VV => VV === kV ? {
            ...VV,
            accepted: !0
          } : VV)),
          sellLines: VV.sellLines.map((VV => {
            const [GV, FV, iV] = VV, lV = kV.items.find((VV => {
              let [FV] = VV;
              return FV === GV
            }));
            return void 0 === lV ? VV : [GV, Math.max(0, FV - lV[1]), iV]
          }))
        }
      }(VV, GV.slot) : "track" === GV.action ? {
        ...VV,
        tracked: GV.slot
      } : {
        ...VV,
        delivering: [...VV.delivering, GV.slot]
      }
    }
    const bG = "greenvilleLumberMillView",
      hG = "greenvilleLumberTrackerView";
    class QG extends gG {
      constructor(VV, GV, FV, kV) {
        super(sG, VV, FV), this.publishTracker = GV, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = xG, this.selectTab = VV => {
          this.tab = VV, this.set({
            ...this.getView(),
            tab: VV
          })
        }, this.selectOrder = VV => {
          this.selectedSlot = VV, this.set({
            ...this.getView(),
            selectedSlot: VV
          })
        }, this.selectWood = VV => {
          this.selectedWood = VV, this.set({
            ...this.getView(),
            selectedWood: VV
          })
        }, this.accept = VV => {
          this.findOrder(VV).accepted || this.queue({
            action: "accept",
            slot: VV
          })
        }, this.track = VV => {
          this.getView().tracked !== VV && this.findOrder(VV).accepted && this.queue({
            action: "track",
            slot: VV
          })
        }, this.deliver = VV => {
          const GV = this.findOrder(VV);
          GV.accepted && GV.ready && !this.getView().delivering.includes(VV) && this.queue({
            action: "deliver",
            slot: VV
          })
        }, this.sell = VV => {
          this.getView().sellLines.some((GV => {
            let [FV, kV] = GV;
            return kV > 0 && (null === VV || VV === FV)
          })) && this.queue({
            action: "sell",
            item: VV
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new RG(((VV, GV) => {
          kV(function(VV, GV) {
            return "sell" === VV.action ? {
              lumberAction: "sell",
              lumberSellItem: VV.item,
              greenvilleLumberRequestId: GV
            } : {
              lumberAction: VV.action,
              lumberSlot: VV.slot,
              greenvilleLumberRequestId: GV
            }
          }(VV, GV))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      WX(VV) {
        if ("open" === VV[0]) {
          const FV = VV[5],
            kV = null === FV ? null : this.commands.takeAnswer(FV),
            iV = !this.getView().open;
          if (null !== FV && iV) return;
          if (iV) this.onReopened(VV);
          else if (null !== kV) {
            var GV;
            this.line = null !== (GV = function(VV, GV, FV) {
              if ("deliver" === VV.action) {
                const [, kV] = GV[1][VV.slot];
                return FV[1][VV.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: kV
                }
              }
              if ("sell" !== VV.action) return null;
              let kV = 0;
              return GV[3].forEach(((GV, iV) => {
                let [lV, fV] = GV;
                null !== VV.item && VV.item !== lV || (kV += Math.max(0, fV - FV[3][iV][1]))
              })), kV > 0 ? {
                kind: "bought",
                count: kV
              } : null
            }(kV, this.board, VV)) && void 0 !== GV ? GV : this.line
          }
          this.board = VV, this.show(this.getBoardView())
        } else "close" === VV[0] ? this.close() : (this.tracker = null === VV[1] ? null : NG(VV[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(VV) {
        return this.getView().orders.find((GV => GV.slot === VV))
      }
      onReopened(VV) {
        let [, GV, , FV] = VV;
        const kV = GV.map(NG).find((VV => VV.accepted && VV.ready)),
          iV = FV.findIndex((VV => {
            let [, GV] = VV;
            return GV > 0
          }));
        void 0 === kV && -1 !== iV || (this.tab = "orders"), void 0 !== kV && (this.selectedSlot = kV.slot), -1 === iV || this.selectedWood < FV.length && FV[this.selectedWood][1] > 0 || (this.selectedWood = iV), this.line = xG
      }
      getBoardView() {
        const [, VV, GV, FV, kV] = this.board;
        let iV = {
          open: !0,
          orders: VV.map(NG),
          tracked: GV,
          sellLines: FV,
          level: kV,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const lV of this.commands.getPending()) iV = zG(iV, lV);
        return iV
      }
      queue(VV) {
        this.commands.push(VV), this.set(this.getBoardView())
      }
    }
    var VF = FV(1878),
      GF = FV(2696);

    function FF(VV) {
      let {
        amount: GV,
        fullAmount: FV = GV,
        item: kV = lG,
        held: iV,
        inTile: lV = !1,
        iconRef: fV
      } = VV;
      return (0, OV.jsx)(VF.i, {
        delayShow: 200,
        hoverOnly: lV,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, OV.jsx)(kF, {
          item: kV,
          amount: GV,
          held: iV
        }),
        children: (0, OV.jsxs)("span", {
          className: jV()("GreenvilleBoardChip", {
            Short: void 0 !== iV && iV < GV
          }),
          children: [(0, OV.jsx)("span", {
            ref: fV,
            className: "GreenvilleBoardChipIcon",
            children: (0, OV.jsx)(aG, {
              item: kV
            })
          }), FV > GV && (0, OV.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: FV.toLocaleString()
          }), GV.toLocaleString()]
        })
      })
    }

    function kF(VV) {
      let {
        item: GV,
        amount: FV,
        held: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), lV = (0, GF.g)("itemInfo", (VV => VV[GV]));
      return (0, OV.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, OV.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, OV.jsx)(aG, {
              item: GV
            })
          }), (0, OV.jsx)(pG, {
            item: GV,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === lV || void 0 === lV ? void 0 : lV.description) && (0, OV.jsx)(TG.c, {
          text: lV.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== kV && (0, OV.jsxs)("div", {
          className: jV()("GreenvilleChipTooltipHeld", {
            Short: kV < FV
          }),
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: iV("greenvilleGame:boardYouHave")
          }), (0, OV.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: kV.toLocaleString()
            }), ` / ${FV.toLocaleString()}`]
          }), (0, OV.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, OV.jsx)("span", {
              style: {
                width: (FV > 0 ? 100 * Math.min(1, kV / FV) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function iF(VV) {
      let {
        children: GV
      } = VV;
      const FV = (0, iV.useRef)(null);
      (0, kG.g)(iG, FV);
      const kV = (0, kG.h)(iG, fG());
      return (0, OV.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [GV, (0, OV.jsx)(FF, {
          amount: kV,
          iconRef: FV
        })]
      })
    }

    function lF(VV, GV, FV) {
      const kV = (0, iV.useRef)({
          slot: VV,
          accepted: GV
        }),
        lV = (0, iV.useRef)(-1 / 0);
      return (0, iV.useLayoutEffect)((() => {
        kV.current.slot === VV && kV.current.accepted && !GV && (lV.current = performance.now()), kV.current = {
          slot: VV,
          accepted: GV
        }
      }), [VV, GV]), () => {
        performance.now() - lV.current >= 500 && FV(VV)
      }
    }
    const fF = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function KF(VV, GV) {
      return VV.accepted ? VV.ready ? "Ready" : VV.slot === GV ? "Tracking" : "Accepted" : "New"
    }

    function yF(VV) {
      let {
        state: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return (0, OV.jsx)("span", {
        className: jV()("GreenvilleBoardBadge GreenvilleLumberState", GV, {
          Muted: "Accepted" === GV
        }),
        children: FV(`greenvilleGame:${fF[GV]}`)
      })
    }

    function IF(VV) {
      let {
        order: GV
      } = VV;
      return (0, OV.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: GV.items.map((VV => {
          let [GV, FV, kV] = VV;
          const iV = kV >= FV;
          return (0, OV.jsxs)("span", {
            className: jV()("GreenvilleLumberNeed", {
              Met: iV
            }),
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, OV.jsx)(aG, {
                item: GV
              })
            }), (0, OV.jsx)(pG, {
              item: GV,
              className: "GreenvilleLumberNeedName"
            }), (0, OV.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(kV, FV).toLocaleString(), "/", FV.toLocaleString()]
            }), (0, OV.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: iV && "\u2713"
            })]
          }, GV)
        }))
      })
    }

    function dF(VV) {
      let {
        order: GV,
        inTile: FV = !1
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, OV.jsx)(FF, {
          amount: GV.gold,
          inTile: FV
        }), (0, OV.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: kV("greenvilleGame:boardExpGain", {
            exp: GV.exp
          })
        })]
      })
    }

    function XF(VV) {
      let {
        view: GV,
        order: FV,
        controller: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), {
        slot: lV,
        items: fV,
        accepted: KV,
        ready: yV
      } = FV, IV = lF(lV, KV, kV.accept), dV = fV.reduce(((VV, GV) => {
        let [, FV, kV] = GV;
        return VV + Math.max(0, FV - kV)
      }), 0);
      return (0, OV.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!KV && (0, OV.jsx)(tG.d, {
          onClick: IV,
          children: iV("greenvilleGame:lumberBoardAccept")
        }), KV && (0, OV.jsx)(tG.h, {
          disabled: !yV,
          loading: GV.delivering.includes(lV),
          onClick: () => {
            kV.deliver(lV)
          },
          children: iV("greenvilleGame:lumberBoardDeliver")
        }), KV && !yV && (0, OV.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: iV("greenvilleGame:lumberBoardDeliverMissing", {
            count: dV
          })
        }), KV && lV !== GV.tracked && (0, OV.jsx)(tG.W, {
          onClick: () => {
            kV.track(lV)
          },
          children: iV("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function MF(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), iV = GV.orders[GV.selectedSlot], lV = KF(iV, GV.tracked), fV = iV.accepted && iV.slot === GV.tracked;
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(aG, {
          item: iV.items[0][0]
        }),
        name: kV(`greenvilleGame:${iV.titleKey}`),
        badges: (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)(yF, {
            state: lV
          }), fV && "Ready" === lV && (0, OV.jsx)(yF, {
            state: "Tracking"
          })]
        }),
        children: [(0, OV.jsx)(IF, {
          order: iV
        }), (0, OV.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:lumberBoardReward")
            }), (0, OV.jsx)("dd", {
              children: (0, OV.jsx)(dF, {
                order: iV
              })
            })]
          })
        }), (0, OV.jsx)(XF, {
          view: GV,
          order: iV,
          controller: FV
        })]
      })
    }

    function LF(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(DG, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: GV.orders.map((VV => {
            const iV = KF(VV, GV.tracked);
            return (0, OV.jsxs)(CG, {
              icon: (0, OV.jsx)(aG, {
                item: VV.items[0][0]
              }),
              name: kV(`greenvilleGame:${VV.titleKey}`),
              selected: VV.slot === GV.selectedSlot,
              className: jV()("GreenvilleLumberTicket", iV),
              onSelect: () => {
                FV.selectOrder(VV.slot)
              },
              children: [(0, OV.jsx)(yF, {
                state: iV
              }), (0, OV.jsx)(IF, {
                order: VV
              }), (0, OV.jsx)(dF, {
                order: VV,
                inTile: !0
              })]
            }, VV.slot)
          }))
        }), (0, OV.jsx)(MF, {
          view: GV,
          controller: FV
        })]
      })
    }

    function jF(VV) {
      let {
        item: GV
      } = VV;
      return (0, OV.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, OV.jsx)(aG, {
          item: GV
        })
      })
    }

    function RF(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), [iV, lV, fV] = GV.sellLines[GV.selectedWood], KV = function(VV, GV) {
        let FV = 0,
          kV = 0;
        for (const iV of VV.orders)
          if (iV.accepted)
            for (const [VV, lV, fV] of iV.items) VV === GV && (FV += lV, kV = fV);
        return Math.min(FV, kV)
      }(GV, iV), yV = GV.sellLines.some((VV => {
        let [, GV] = VV;
        return GV > 0
      }));
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(jF, {
          item: iV
        }),
        name: (0, OV.jsx)(pG, {
          item: iV
        }),
        badges: lV > 0 && (0, OV.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kV("greenvilleGame:lumberBoardSellHeld", {
            count: lV
          })
        }),
        children: [(0, OV.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:boardYouHave")
            }), (0, OV.jsx)("dd", {
              children: (KV + lV).toLocaleString()
            })]
          }), (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:lumberBoardSellKept")
            }), (0, OV.jsx)("dd", {
              children: KV.toLocaleString()
            })]
          }), (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:lumberBoardSellSpare")
            }), (0, OV.jsx)("dd", {
              className: jV()("GreenvilleLumberSpare", {
                None: 0 === lV
              }),
              children: lV.toLocaleString()
            })]
          }), (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:lumberBoardSellEach")
            }), (0, OV.jsx)("dd", {
              children: (0, OV.jsx)(FF, {
                amount: fV
              })
            })]
          })]
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, OV.jsxs)(tG.h, {
            disabled: 0 === lV,
            onClick: () => {
              FV.sell(iV)
            },
            children: [lV > 0 && kV("greenvilleGame:lumberBoardSell", {
              count: lV
            }), 0 === lV && kV(KV > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, OV.jsx)(tG.d, {
            disabled: !yV,
            onClick: () => {
              FV.sell(null)
            },
            children: kV("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function eF(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(DG, {
          className: "GreenvilleLumberWoodPile",
          children: GV.sellLines.map(((VV, iV) => {
            let [lV, fV, KV] = VV;
            return (0, OV.jsxs)(CG, {
              icon: (0, OV.jsx)(jF, {
                item: lV
              }),
              name: (0, OV.jsx)(pG, {
                item: lV
              }),
              selected: iV === GV.selectedWood,
              className: jV()("GreenvilleLumberWood", {
                Spare: fV > 0
              }),
              onSelect: () => {
                FV.selectWood(iV)
              },
              children: [fV > 0 && (0, OV.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: kV("greenvilleGame:lumberBoardSellHeld", {
                  count: fV
                })
              }), (0, OV.jsx)(FF, {
                amount: KV,
                inTile: !0
              })]
            }, lV)
          }))
        }), (0, OV.jsx)(RF, {
          view: GV,
          controller: FV
        })]
      })
    }

    function gF(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, YV.f)(bG, GV.getView()),
        {
          t: kV
        } = (0, CV.D)(),
        iV = function(VV) {
          const {
            t: GV
          } = (0, CV.D)();
          return "delivered" === VV.kind ? GV("greenvilleGame:lumberTimbertoothThanks", {
            order: GV(`greenvilleGame:${VV.titleKey}`)
          }) : "bought" === VV.kind ? GV("greenvilleGame:lumberTimbertoothBought", {
            count: VV.count
          }) : GV("greenvilleGame:lumberBoardIntro")
        }(FV.line);
      if (0 === FV.orders.length) return null;
      const lV = FV.orders.filter((VV => VV.accepted && VV.ready)).length,
        fV = FV.sellLines.reduce(((VV, GV) => {
          let [, FV] = GV;
          return VV + FV
        }), 0);
      return (0, OV.jsxs)(BG, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, OV.jsx)(iF, {
          children: (0, OV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kV("greenvilleGame:lumberBoardLevel", {
              level: FV.level
            })
          })
        }),
        tabs: (0, OV.jsx)(mG, {
          tabs: [{
            id: "orders",
            label: kV("greenvilleGame:lumberBoardOrders"),
            badge: lV > 0 && (0, OV.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: kV("greenvilleGame:lumberBoardReadyCount", {
                count: lV
              })
            })
          }, {
            id: "sell",
            label: kV("greenvilleGame:lumberBoardSellHeading"),
            badge: fV > 0 && (0, OV.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: kV("greenvilleGame:lumberBoardSellHeld", {
                count: fV
              })
            })
          }],
          selected: FV.tab,
          onSelect: GV.selectTab
        }),
        status: {
          speaker: kV("greenvilleGame:lumberTimbertoothName"),
          line: iV
        },
        children: ["orders" === FV.tab && (0, OV.jsx)(LF, {
          view: FV,
          controller: GV
        }), "sell" === FV.tab && (0, OV.jsx)(eF, {
          view: FV,
          controller: GV
        })]
      })
    }

    function YF(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(hG, null);
      const {
        t: FV
      } = (0, CV.D)(), kV = GV.getTracker();
      return null === kV ? null : (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, OV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FV(`greenvilleGame:${kV.titleKey}`)
        }), (0, OV.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kV.items.map((VV => {
            let [GV, FV, kV] = VV;
            return (0, OV.jsxs)("li", {
              className: jV()("GreenvilleTrackerRow", {
                Done: kV >= FV
              }),
              children: [(0, OV.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, OV.jsx)(eV.e, {
                  itemName: GV,
                  amount: 0
                })
              }), (0, OV.jsx)(pG, {
                item: GV,
                className: "GreenvilleTrackerLabel"
              }), (0, OV.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(kV, FV), "/", FV]
              })]
            }, GV)
          }))
        }), kV.ready && (0, OV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FV("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const wF = "greenvilleOreBuyerView",
      oF = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class OF extends gG {
      constructor(VV, GV, FV) {
        super(oF, VV, GV), this.sales = void 0, this.serverLines = [], this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.sell = VV => {
          this.getView().lines.some((GV => {
            let [FV, , , kV] = GV;
            return kV > 0 && (null === VV || VV === FV)
          })) && (this.sales.push(VV), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const VV = this.getView();
          VV.open && this.set({
            ...VV,
            lines: this.getLines()
          })
        }, this.sales = new RG(FV, this.onAnswersTimedOut)
      }
      WX(VV) {
        if ("close" !== VV[0]) {
          const [, GV, FV] = VV, kV = "open" === VV[0] ? VV[3] : null;
          null !== kV && this.sales.takeAnswer(kV);
          const iV = this.getView();
          if ((null !== kV || "refresh" === VV[0]) && !iV.open) return;
          this.serverLines = GV;
          const lV = GV.findIndex((VV => VV[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: iV.open ? iV.selected : Math.max(0, lV),
            level: FV
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const VV = this.sales.getPending();
        return this.serverLines.map((GV => {
          const [FV, kV, iV, , lV] = GV;
          return VV.some((VV => null === VV || VV === FV)) ? [FV, kV, iV, 0, lV] : GV
        }))
      }
    }

    function tF(VV) {
      let {
        line: GV,
        level: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), [, , iV, lV, fV] = GV;
      return (0, OV.jsxs)(OV.Fragment, {
        children: [lV > 0 && (0, OV.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kV("greenvilleGame:oreBuyerHeld", {
            count: lV
          })
        }), iV > FV && (0, OV.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, OV.jsx)(OG.e, {
            name: "lock"
          }), kV("greenvilleGame:boardLevelBadge", {
            level: iV
          })]
        }), iV <= FV && fV && (0, OV.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: kV("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function qF(VV) {
      let {
        line: GV
      } = VV;
      return (0, OV.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, OV.jsx)(aG, {
          item: GV[0]
        })
      })
    }

    function AF(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), iV = GV.lines[GV.selected], [lV, fV, KV, yV, IV] = iV, dV = KV > GV.level, XV = GV.lines.some((VV => VV[3] > 0));
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(qF, {
          line: iV
        }),
        name: (0, OV.jsx)(pG, {
          item: lV
        }),
        badges: (0, OV.jsx)(tF, {
          line: iV,
          level: GV.level
        }),
        children: [(0, OV.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:boardYouHave")
            }), (0, OV.jsx)("dd", {
              className: jV()("GreenvilleOreHeld", {
                None: 0 === yV
              }),
              children: yV.toLocaleString()
            })]
          }), (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:oreBuyerPriceEach")
            }), (0, OV.jsx)("dd", {
              children: (0, OV.jsx)(FF, {
                amount: fV
              })
            })]
          })]
        }), IV && (0, OV.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kV("greenvilleGame:oreBuyerLegendary")
        }), dV && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: kV("greenvilleGame:oreBuyerLocked", {
              level: KV
            })
          }), (0, OV.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: kV("greenvilleGame:oreBuyerTip")
          })]
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, OV.jsxs)(tG.h, {
            disabled: 0 === yV,
            onClick: () => {
              FV.sell(lV)
            },
            children: [yV > 0 && kV("greenvilleGame:oreBuyerSell", {
              count: yV
            }), 0 === yV && kV("greenvilleGame:oreBuyerSellNone")]
          }), (0, OV.jsx)(tG.d, {
            disabled: !XV,
            onClick: () => {
              FV.sell(null)
            },
            children: kV("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function TF(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, YV.f)(wF, GV.getView()),
        {
          t: kV
        } = (0, CV.D)();
      return 0 === FV.lines.length ? null : (0, OV.jsxs)(BG, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, OV.jsx)(iF, {
          children: (0, OV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kV("greenvilleGame:oreBuyerLevel", {
              level: FV.level
            })
          })
        }),
        status: {
          speaker: kV("greenvilleGame:oreBuyerName"),
          line: kV("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, OV.jsx)(DG, {
          roomy: !0,
          children: FV.lines.map(((VV, kV) => {
            const [iV, lV, fV, KV, yV] = VV;
            return (0, OV.jsxs)(CG, {
              icon: (0, OV.jsx)(qF, {
                line: VV
              }),
              name: (0, OV.jsx)(pG, {
                item: iV
              }),
              selected: kV === FV.selected,
              locked: fV > FV.level && 0 === KV,
              className: jV()("GreenvilleOreTile", {
                Legendary: yV
              }),
              onSelect: () => {
                GV.select(kV)
              },
              children: [(0, OV.jsx)(tF, {
                line: VV,
                level: FV.level
              }), (0, OV.jsx)(FF, {
                amount: lV,
                inTile: !0
              })]
            }, iV)
          }))
        }), (0, OV.jsx)(AF, {
          view: FV,
          controller: GV
        })]
      })
    }
    const cF = {
      kind: "greet"
    };

    function pF(VV) {
      return VV.every((VV => {
        let [, , GV, FV] = VV;
        return FV >= GV
      }))
    }

    function aF(VV) {
      let [GV, FV, kV, iV, lV, fV] = VV;
      return {
        slot: GV,
        nameKey: FV,
        needs: kV,
        exp: iV,
        gold: lV,
        accepted: fV,
        ready: pF(kV)
      }
    }

    function BF(VV, GV) {
      let [, , FV, kV] = VV;
      return GV ? FV : FV - kV
    }

    function mF(VV, GV) {
      let [FV, kV] = VV;
      return FV === GV.item && null !== kV === GV.golden
    }

    function DF(VV, GV) {
      return (GV.golden ? VV.goldenLines : VV.sellLines).find((VV => mF(VV, GV)))
    }

    function CF(VV, GV) {
      return "sell" === GV.action ? EF(function(VV, GV, FV) {
        const kV = VV => {
          if (null !== GV && !mF(VV, GV)) return VV;
          const [kV, iV, lV, fV, KV] = VV;
          return [kV, iV, lV - BF(VV, FV), FV ? 0 : fV, KV]
        };
        return {
          ...VV,
          sellLines: VV.sellLines.map(kV),
          goldenLines: UF(VV.goldenLines.map(kV))
        }
      }(VV, GV.kind, GV.all)) : "accept" === GV.action ? function(VV, GV) {
        var FV;
        const {
          needs: kV
        } = VV.orders[GV], iV = VV => {
          const [GV, FV, iV, lV, fV] = VV, KV = JF(kV, VV);
          return KV ? [GV, FV, iV, Math.min(iV, lV + KV[2]), fV] : VV
        };
        return {
          ...VV,
          tracked: null !== (FV = VV.tracked) && void 0 !== FV ? FV : GV,
          orders: VV.orders.map((VV => VV.slot === GV ? {
            ...VV,
            accepted: !0
          } : VV)),
          sellLines: VV.sellLines.map(iV),
          goldenLines: VV.goldenLines.map(iV)
        }
      }(VV, GV.slot) : "track" === GV.action ? {
        ...VV,
        tracked: GV.slot
      } : EF(function(VV, GV) {
        const {
          needs: FV
        } = VV.orders[GV], kV = VV => {
          const [GV, kV, iV, lV, fV] = VV, KV = JF(FV, VV);
          return KV ? [GV, kV, iV - KV[2], lV - KV[2], fV] : VV
        };
        return {
          ...VV,
          sellLines: VV.sellLines.map(kV),
          goldenLines: UF(VV.goldenLines.map(kV)),
          delivering: [...VV.delivering, GV]
        }
      }(VV, GV.slot))
    }

    function UF(VV) {
      return VV.filter((VV => {
        let [, , GV] = VV;
        return GV > 0
      }))
    }

    function JF(VV, GV) {
      let [FV, kV] = GV;
      return VV.find((VV => {
        let [GV, iV] = VV;
        return GV === FV && iV === kV
      }))
    }

    function EF(VV) {
      const GV = (GV, FV) => {
          const kV = (null === FV ? VV.sellLines : VV.goldenLines).find((VV => {
            let [FV] = VV;
            return FV === GV
          }));
          return kV ? kV[2] : 0
        },
        FV = VV.orders.map((FV => {
          if (VV.delivering.includes(FV.slot)) return FV;
          const kV = FV.needs.map((VV => {
            let [FV, kV, iV] = VV;
            return [FV, kV, iV, GV(FV, kV)]
          }));
          return {
            ...FV,
            needs: kV,
            ready: pF(kV)
          }
        }));
      return {
        ...VV,
        orders: FV
      }
    }

    function uF(VV) {
      let [, , , GV, FV] = VV;
      return [...GV, ...FV].reduce(((VV, GV) => {
        let [, , FV] = GV;
        return VV + FV
      }), 0)
    }
    const rF = "greenvilleFarmBoardView",
      ZF = "greenvilleFarmTrackerView",
      WF = {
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
        line: cF
      };
    class vF extends gG {
      constructor(VV, GV, FV, kV) {
        super(WF, VV, FV), this.publishTracker = GV, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = cF, this.selectTab = VV => {
          this.tab = VV, this.set(this.getBoardView())
        }, this.selectOrder = VV => {
          this.selectedOrder = VV, this.set(this.getBoardView())
        }, this.selectProduce = VV => {
          this.selectedProduce = VV, this.set(this.getBoardView())
        }, this.accept = VV => {
          this.getView().orders[VV].accepted || this.queue({
            action: "accept",
            slot: VV
          })
        }, this.track = VV => {
          const GV = this.getView();
          GV.tracked !== VV && GV.orders[VV].accepted && this.queue({
            action: "track",
            slot: VV
          })
        }, this.deliver = VV => {
          const GV = this.getView(),
            FV = GV.orders[VV];
          FV.accepted && FV.ready && !GV.delivering.includes(VV) && this.queue({
            action: "deliver",
            slot: VV
          })
        }, this.sell = (VV, GV) => {
          this.queueSale({
            item: VV,
            golden: GV
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new RG(((VV, GV) => {
          kV(function(VV, GV) {
            return "sell" !== VV.action ? {
              farmAction: VV.action,
              farmSlot: VV.slot,
              greenvilleFarmRequestId: GV
            } : VV.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: GV
            } : null === VV.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: GV
            } : {
              farmAction: VV.kind.golden ? "sellGolden" : "sell",
              farmSellItem: VV.kind.item,
              greenvilleFarmRequestId: GV
            }
          }(VV, GV))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      WX(VV) {
        if ("open" === VV[0]) {
          const FV = VV[7],
            kV = null === FV ? null : this.commands.takeAnswer(FV),
            iV = !this.getView().open;
          if (null !== FV && iV) return;
          const lV = this.board;
          if (this.board = VV, iV) this.onReopened();
          else if (null !== kV) {
            var GV;
            this.line = null !== (GV = function(VV, GV, FV) {
              const kV = FV[6] - GV[6];
              if (kV <= 0) return null;
              if ("deliver" === VV.action) return {
                kind: "delivered",
                nameKey: GV[1][VV.slot][1],
                gold: kV
              };
              const iV = uF(GV) - uF(FV);
              return "sell" === VV.action && iV > 0 ? {
                kind: "sold",
                count: iV,
                gold: kV
              } : null
            }(kV, lV, VV)) && void 0 !== GV ? GV : this.line
          }
          this.show(this.settleView())
        } else "close" === VV[0] ? this.close() : (this.tracker = null === VV[1] ? null : aF(VV[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = cF;
        const VV = this.toView(this.board).orders.find((VV => VV.accepted && VV.ready));
        VV && (this.tab = "orders", this.selectedOrder = VV.slot)
      }
      queueSale(VV, GV) {
        const {
          sellLines: FV,
          goldenLines: kV
        } = this.getView();
        [...FV, ...kV].some((FV => BF(FV, GV) > 0 && (null === VV || mF(FV, VV)))) && this.queue({
          action: "sell",
          kind: VV,
          all: GV
        })
      }
      toView(VV) {
        let [, GV, FV, kV, iV, lV] = VV;
        return {
          open: !0,
          orders: GV.map(aF),
          tracked: FV,
          sellLines: kV,
          goldenLines: iV,
          level: lV,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let VV = this.toView(this.board);
        for (const GV of this.commands.getPending()) VV = CF(VV, GV);
        return {
          ...VV,
          selectedProduce: this.pickProduce(VV)
        }
      }
      settleView() {
        const VV = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = VV.selectedProduce), VV
      }
      pickProduce(VV) {
        var GV, FV;
        const kV = this.selectedProduce;
        if (kV && DF(VV, kV)) return kV;
        if (kV) return {
          item: kV.item,
          golden: !1
        };
        const [iV, lV] = null !== (GV = null !== (FV = VV.goldenLines[0]) && void 0 !== FV ? FV : VV.sellLines.find((VV => {
          let [, , GV] = VV;
          return GV > 0
        }))) && void 0 !== GV ? GV : VV.sellLines[0];
        return {
          item: iV,
          golden: null !== lV
        }
      }
      queue(VV) {
        this.commands.push(VV), this.set(this.getBoardView())
      }
    }
    var SF = FV(1990);

    function PF() {
      const VV = (0, iV.useRef)(null);
      return (0, SF.d)(VV), (0, OV.jsx)("span", {
        ref: VV,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function HF(VV) {
      let {
        item: GV,
        golden: FV
      } = VV;
      return (0, OV.jsx)("span", {
        className: jV()("GreenvilleFarmProduce", {
          Golden: FV
        }),
        children: (0, OV.jsx)(aG, {
          item: GV
        })
      })
    }

    function nF(VV) {
      let {
        item: GV,
        goldenNameKey: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return null !== FV ? (0, OV.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: kV(FV)
      }) : (0, OV.jsx)(pG, {
        item: GV
      })
    }
    const xF = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function sF(VV, GV) {
      return VV.accepted ? VV.ready ? "Ready" : GV ? "Tracking" : "Accepted" : "New"
    }

    function NF(VV) {
      return VV.needs.some((VV => {
        let [, GV] = VV;
        return null !== GV
      }))
    }

    function zF(VV) {
      let {
        order: GV
      } = VV;
      const [FV, kV] = GV.needs[0];
      return (0, OV.jsx)(HF, {
        item: FV,
        golden: null !== kV
      })
    }

    function bF(VV) {
      let {
        state: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return (0, OV.jsx)("span", {
        className: jV()("GreenvilleBoardBadge GreenvilleFarmState", GV),
        children: FV(xF[GV])
      })
    }

    function hF(VV) {
      let {
        needs: GV
      } = VV;
      return (0, OV.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: GV.map((VV => {
          let [GV, FV, kV, iV] = VV;
          const lV = iV >= kV;
          return (0, OV.jsxs)("span", {
            className: jV()("GreenvilleFarmNeed", {
              Met: lV,
              Golden: null !== FV
            }),
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, OV.jsx)(HF, {
                item: GV,
                golden: null !== FV
              })
            }), (0, OV.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, OV.jsx)(nF, {
                item: GV,
                goldenNameKey: FV
              })
            }), (0, OV.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [lV && "\u2713 ", Math.min(iV, kV), "/", kV]
            })]
          }, `${GV}|${FV}`)
        }))
      })
    }

    function QF(VV) {
      let {
        order: GV,
        inTile: FV = !1
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, OV.jsx)(FF, {
          amount: GV.gold,
          inTile: FV
        }), (0, OV.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: kV("greenvilleGame:boardExpGain", {
            exp: GV.exp
          })
        })]
      })
    }

    function Vk(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), iV = GV.orders[GV.selectedOrder], {
        slot: lV,
        nameKey: fV,
        needs: KV,
        accepted: yV,
        ready: IV
      } = iV, dV = lV === GV.tracked, XV = lF(lV, yV, FV.accept), MV = KV.reduce(((VV, GV) => {
        let [, , FV, kV] = GV;
        return VV + Math.max(0, FV - kV)
      }), 0);
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(zF, {
          order: iV
        }),
        name: kV(fV),
        badges: (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)(bF, {
            state: sF(iV, dV)
          }), NF(iV) && (0, OV.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: kV("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, OV.jsx)(hF, {
          needs: KV
        }), (0, OV.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:farmBoardReward")
            }), (0, OV.jsx)("dd", {
              children: (0, OV.jsx)(QF, {
                order: iV
              })
            })]
          })
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!yV && (0, OV.jsx)(tG.d, {
            onClick: XV,
            children: kV("greenvilleGame:farmOrderAccept")
          }), yV && dV && (0, OV.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, OV.jsx)(OG.e, {
              name: "crosshairs"
            }), kV("greenvilleGame:farmOrderTracking")]
          }), yV && !dV && (0, OV.jsx)(tG.W, {
            onClick: () => {
              FV.track(lV)
            },
            children: kV("greenvilleGame:farmOrderTrack")
          }), yV && (0, OV.jsx)(tG.h, {
            disabled: !IV,
            loading: GV.delivering.includes(lV),
            onClick: () => {
              FV.deliver(lV)
            },
            children: kV("greenvilleGame:farmOrderDeliver")
          }), yV && !IV && (0, OV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kV("greenvilleGame:farmBoardMissing", {
              count: MV
            })
          })]
        })]
      })
    }

    function Gk(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(DG, {
          roomy: !0,
          children: GV.orders.map((VV => (0, OV.jsxs)(CG, {
            icon: (0, OV.jsx)(zF, {
              order: VV
            }),
            name: kV(VV.nameKey),
            selected: VV.slot === GV.selectedOrder,
            className: jV()("GreenvilleFarmBasket", {
              WantsGolden: NF(VV)
            }),
            onSelect: () => {
              FV.selectOrder(VV.slot)
            },
            children: [(0, OV.jsx)(bF, {
              state: sF(VV, VV.slot === GV.tracked)
            }), (0, OV.jsx)(hF, {
              needs: VV.needs
            }), (0, OV.jsx)(QF, {
              order: VV,
              inTile: !0
            })]
          }, VV.slot)))
        }), (0, OV.jsx)(Vk, {
          view: GV,
          controller: FV
        })]
      })
    }

    function Fk(VV) {
      let {
        line: GV,
        selected: FV,
        onSelect: kV
      } = VV;
      const [iV, lV, fV, , KV] = GV, yV = null !== lV;
      return (0, OV.jsxs)(CG, {
        icon: (0, OV.jsx)(HF, {
          item: iV,
          golden: yV
        }),
        name: (0, OV.jsx)(nF, {
          item: iV,
          goldenNameKey: lV
        }),
        selected: FV,
        className: jV()("GreenvilleFarmCrate", {
          Golden: yV,
          Empty: 0 === fV
        }),
        onSelect: kV,
        children: [yV && (0, OV.jsx)(PF, {}), fV > 0 && (0, OV.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", fV]
        }), (0, OV.jsx)(FF, {
          amount: KV,
          inTile: !0
        })]
      })
    }

    function kk(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), iV = [...GV.sellLines, ...GV.goldenLines], lV = iV.some((VV => BF(VV, !1) > 0)), fV = iV.some((VV => BF(VV, !0) > 0));
      return (0, OV.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, OV.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: kV("greenvilleGame:farmBoardPrices")
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, OV.jsx)(tG.d, {
            disabled: !lV,
            onClick: FV.sellSpare,
            children: kV("greenvilleGame:farmStallSellSurplus")
          }), (0, OV.jsx)(tG.N, {
            disabled: !fV,
            onClick: FV.sellAll,
            children: kV("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function ik(VV) {
      let {
        line: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), [iV, lV, fV, KV, yV] = GV, IV = null !== lV, dV = BF(GV, !1);
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(HF, {
          item: iV,
          golden: IV
        }),
        name: (0, OV.jsx)(nF, {
          item: iV,
          goldenNameKey: lV
        }),
        badges: IV && (0, OV.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: kV("greenvilleGame:farmBoardGolden")
        }),
        children: [IV && (0, OV.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kV("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, OV.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:boardYouHave")
            }), (0, OV.jsx)("dd", {
              children: fV
            })]
          }), KV > 0 && (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:farmBoardKept")
            }), (0, OV.jsx)("dd", {
              children: KV
            })]
          }), (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:farmBoardSpare")
            }), (0, OV.jsx)("dd", {
              children: dV
            })]
          }), (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: kV("greenvilleGame:farmBoardPriceEach")
            }), (0, OV.jsx)("dd", {
              children: (0, OV.jsx)(FF, {
                amount: yV
              })
            })]
          })]
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [dV > 0 && (0, OV.jsx)(tG.h, {
            onClick: () => {
              FV.sell(iV, IV)
            },
            children: kV("greenvilleGame:farmBoardSell", {
              count: dV
            })
          }), 0 === fV && (0, OV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kV("greenvilleGame:farmStallNothing")
          }), fV > 0 && 0 === dV && (0, OV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kV("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function lk(VV) {
      let {
        view: GV,
        produce: FV,
        controller: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), lV = VV => {
        const [GV, iV] = VV;
        return (0, OV.jsx)(Fk, {
          line: VV,
          selected: mF(VV, FV),
          onSelect: () => {
            kV.selectProduce({
              item: GV,
              golden: null !== iV
            })
          }
        }, `${GV}|${null!==iV}`)
      };
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsxs)(DG, {
          children: [(0, OV.jsx)(kk, {
            view: GV,
            controller: kV
          }), GV.goldenLines.length > 0 && (0, OV.jsxs)(OV.Fragment, {
            children: [(0, OV.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: iV("greenvilleGame:farmBoardGoldenCrops")
            }), GV.goldenLines.map(lV), (0, OV.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), GV.sellLines.map(lV)]
        }), (0, OV.jsx)(ik, {
          line: DF(GV, FV),
          controller: kV
        })]
      })
    }

    function fk(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, YV.f)(rF, GV.getView()),
        {
          t: kV
        } = (0, CV.D)(),
        iV = function(VV) {
          const {
            t: GV
          } = (0, CV.D)();
          return "delivered" === VV.kind ? GV("greenvilleGame:tillieDelivered", {
            order: GV(VV.nameKey),
            gold: VV.gold
          }) : "sold" === VV.kind ? GV("greenvilleGame:tillieSold", {
            count: VV.count,
            gold: VV.gold
          }) : GV("greenvilleGame:tillieGreet")
        }(FV.line),
        lV = FV.selectedProduce;
      if (null === lV) return null;
      const fV = function(VV) {
        return VV.orders.filter((VV => VV.accepted && VV.ready)).length
      }(FV);
      return (0, OV.jsxs)(BG, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, OV.jsx)(iF, {
          children: (0, OV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kV("greenvilleGame:farmBoardLevel", {
              level: FV.level
            })
          })
        }),
        tabs: (0, OV.jsx)(mG, {
          tabs: [{
            id: "orders",
            label: kV("greenvilleGame:farmBoardOrdersTab"),
            badge: fV > 0 && (0, OV.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: kV("greenvilleGame:farmBoardReadyCount", {
                count: fV
              })
            })
          }, {
            id: "stall",
            label: kV("greenvilleGame:farmBoardStallTab")
          }],
          selected: FV.tab,
          onSelect: GV.selectTab
        }),
        status: {
          speaker: kV("greenvilleGame:farmTillieName"),
          line: iV
        },
        children: ["orders" === FV.tab && (0, OV.jsx)(Gk, {
          view: FV,
          controller: GV
        }), "stall" === FV.tab && (0, OV.jsx)(lk, {
          view: FV,
          produce: lV,
          controller: GV
        })]
      })
    }
    var Kk = FV(65355);

    function yk(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(ZF, null);
      const {
        t: FV
      } = (0, CV.D)(), kV = GV.getTracker();
      return null === kV ? null : (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, OV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FV(kV.nameKey)
        }), (0, OV.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kV.needs.map((VV => {
            let [GV, kV, iV, lV] = VV;
            return (0, OV.jsxs)("li", {
              className: jV()("GreenvilleTrackerRow", {
                Done: lV >= iV,
                Golden: null !== kV
              }),
              children: [(0, OV.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, OV.jsx)(eV.e, {
                  itemName: GV,
                  amount: 0
                })
              }), (0, OV.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === kV ? (0, Kk.f)(FV, GV) : FV(kV)
              }), (0, OV.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(lV, iV), "/", iV]
              })]
            }, `${GV}|${kV}`)
          }))
        }), kV.ready && (0, OV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FV("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Ik = "greenvillePlaceView",
      dk = "greenvilleMoodView";
    class Xk {
      constructor(VV, GV) {
        this.publishPlace = VV, this.publishMood = GV, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      WX(VV) {
        const GV = performance.now();
        switch (VV[0]) {
          case "hudMood": {
            const [, FV, kV, iV, lV, fV, KV] = VV;
            return this.mood = {
              energy: FV,
              earningsPercent: kV,
              breakEvenEnergy: iV,
              restedEndsAt: lV > 0 ? GV + lV : 0,
              adBoosted: fV,
              luckPercent: KV
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [GV, FV, kV] = VV;
            this.place = {
              kind: GV,
              place: FV,
              levels: kV
            };
            break
          }
          case "hudJob": {
            const [GV, FV, kV, iV, lV, fV, KV, yV, IV] = VV;
            this.place = {
              kind: GV,
              place: FV,
              job: kV,
              level: iV,
              expInto: lV,
              expNeeded: fV,
              status: null === KV ? null : Mk(KV),
              next: null === yV ? null : {
                item: yV[0],
                nameKey: yV[1],
                level: yV[2]
              },
              stats: IV.map((VV => {
                let [GV, FV, kV, iV] = VV;
                return {
                  stat: GV,
                  value: FV,
                  max: kV,
                  boosted: iV
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [FV, kV, iV, lV, fV, KV, yV, IV, dV] = VV;
            this.place = {
              kind: FV,
              houseName: kV,
              ownerName: iV,
              isOwner: lV,
              visitorsAllowed: fV,
              pvp: KV,
              parkour: yV,
              runStartedAt: IV < 0 ? null : this.getRunStart(GV - IV),
              bestTimes: dV.map((VV => {
                let [GV, FV] = VV;
                return {
                  playerName: GV,
                  seconds: FV
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [GV, FV, kV] = VV;
            this.place = {
              kind: GV,
              eliminations: FV,
              wins: kV
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(VV) {
        var GV;
        const FV = "hudHome" === (null === (GV = this.place) || void 0 === GV ? void 0 : GV.kind) ? this.place.runStartedAt : null;
        return null !== FV && Math.abs(FV - VV) < 500 ? FV : VV
      }
    }

    function Mk(VV) {
      switch (VV[0]) {
        case "hudTier":
          return {
            kind: VV[0], tierKey: VV[1], locked: VV[2]
          };
        case "hudBay":
          return {
            kind: VV[0], materialKey: VV[1], objectKey: VV[2], percent: VV[3]
          };
        case "hudBayEmpty":
          return {
            kind: VV[0]
          };
        case "hudFarmTier":
          return {
            kind: VV[0], goldenPercent: VV[1]
          }
      }
    }
    var Lk = FV(6425),
      jk = FV(1463),
      Rk = FV(1186),
      ek = FV(6679),
      gk = FV(1628),
      Yk = FV(948);
    const wk = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Ok = Yk.h.UX,
      tk = 1e3 * Ok,
      qk = Ok,
      Ak = qk + 2 * Ok,
      Tk = 4 * Ak + qk;

    function ck(VV, GV, FV) {
      return GV >= VV.x0 && GV <= VV.x1 && FV >= VV.z0 && FV <= VV.z1
    }
    const pk = wk.f,
      ak = Object.fromEntries(Object.entries(wk.c).map((VV => {
        let [GV, {
          name: FV
        }] = VV;
        return [GV, FV]
      })));

    function Bk(VV, GV) {
      return [tk + qk + VV * Ak, tk + qk + GV * Ak]
    }

    function mk() {
      const VV = [];
      pk.forEach(((GV, FV) => {
        GV.forEach(((GV, kV) => {
          if ("residential" !== GV.kind) return;
          const [iV, lV] = Bk(kV, FV);
          for (const [FV, fV, KV] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) VV.push({
            chunk: [iV / Ok + FV, 0, lV / Ok + fV],
            facing: KV,
            neighbourhood: GV.name
          })
        }))
      }));
      const GV = tk + Tk / 2,
        FV = VV => {
          let {
            chunk: FV
          } = VV;
          return Math.hypot(FV[0] * Ok + Ok / 2 - GV, FV[2] * Ok + Ok / 2 - GV)
        };
      return VV.sort(((VV, GV) => FV(VV) - FV(GV)))
    }
    const Dk = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Ck = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Uk(VV, GV) {
      switch (GV) {
        case "quarry":
          return ak.quarry;
        case "demolitionYard":
          return ak.industry;
        case "marketStreet":
          return ak.market;
        case "farm":
          return ak.farm;
        case "lumberMill":
          return ak.lumberMill;
        case "supermarket":
          return VV("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return VV(`greenvilleGame:${GV}`)
      }
    }

    function Jk(VV) {
      let {
        controller: GV,
        children: FV
      } = VV;
      (0, YV.f)(Ik, null);
      const [kV, lV] = (0, iV.useState)(null), [fV, KV] = (0, iV.useState)(null);
      (0, Lk.o)(fV, ".RightElements"),
      function(VV) {
        const GV = (0, ek.f)(RV.q),
          FV = (0, Rk.g)(jk.v);
        (0, iV.useLayoutEffect)((() => {
          if (!VV || null === GV || !FV) return;
          const kV = new ResizeObserver((() => {
            VV.style.setProperty("--greenville-top-bar-below", `${Math.ceil(GV-VV.getBoundingClientRect().top)}px`)
          }));
          return kV.observe(VV, {
            box: "border-box"
          }), () => {
            kV.disconnect(), VV.style.removeProperty("--greenville-top-bar-below")
          }
        }), [VV, GV, FV])
      }(kV);
      const yV = GV.getPlace(),
        IV = "hudTown" === (null === yV || void 0 === yV ? void 0 : yV.kind) ? yV : null;
      return (0, OV.jsx)(RV.f, {
        placement: "topRight",
        children: (0, OV.jsx)("div", {
          ref: lV,
          className: "GreenvilleHudColumn",
          children: (0, OV.jsxs)("div", {
            ref: KV,
            className: "GreenvilleHudColumnStack",
            children: [FV, IV && (0, OV.jsx)(uk, {
              levels: IV.levels
            }), "hudJob" === (null === yV || void 0 === yV ? void 0 : yV.kind) && (0, OV.jsx)(rk, {
              job: yV
            }), "hudHome" === (null === yV || void 0 === yV ? void 0 : yV.kind) && yV.bestTimes.length > 0 && (0, OV.jsx)(Zk, {
              home: yV
            }), "hudSpleef" === (null === yV || void 0 === yV ? void 0 : yV.kind) && (0, OV.jsx)(FG.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, OV.jsx)(Ek, {
                rows: [
                  ["greenvilleGame:spleefEliminations", yV.eliminations],
                  ["greenvilleGame:spleefWins", yV.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Ek(VV) {
      let {
        rows: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return (0, OV.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: GV.map((VV => {
          let [GV, kV] = VV;
          return (0, OV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FV(GV)
            }), (0, OV.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, VG.f)(kV)
            })]
          }, GV)
        }))
      })
    }

    function uk(VV) {
      let {
        levels: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, OV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FV("greenvilleGame:jobs")
        }), (0, OV.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: kV.map(((VV, kV) => {
            const iV = GV[kV],
              lV = FV(`greenvilleGame:${VV}`);
            return (0, OV.jsxs)("li", {
              className: jV()("GreenvilleJobsStripJob", {
                Max: iV >= 50
              }),
              "aria-label": FV("greenvilleGame:jobLevel", {
                job: lV,
                level: iV
              }),
              children: [(0, OV.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, OV.jsx)(eV.e, {
                  itemName: Dk[VV],
                  amount: 0
                })
              }), (0, OV.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: lV
              }), (0, OV.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: FV("greenvilleGame:levelShort", {
                  level: iV
                })
              })]
            }, VV)
          }))
        })]
      })
    }

    function rk(VV) {
      let {
        job: {
          stats: GV,
          next: FV
        }
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)(OV.Fragment, {
        children: [GV.length > 0 && (0, OV.jsx)(FG.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, OV.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: GV.map((VV => {
              let {
                stat: GV,
                value: FV,
                max: iV,
                boosted: lV
              } = VV;
              return (0, OV.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, OV.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: kV(Ck[GV])
                }), (0, OV.jsxs)("span", {
                  className: jV()("GreenvilleTrackerValue", {
                    Boosted: lV
                  }),
                  children: [(0, VG.f)(FV), null !== iV && `/${(0,VG.f)(iV)}`]
                })]
              }, GV)
            }))
          })
        }), null !== FV && (0, OV.jsxs)(FG.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: kV("greenvilleGame:nextUnlock")
          }), (0, OV.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, OV.jsx)(eV.e, {
                itemName: FV.item,
                amount: 0
              })
            }), (0, OV.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, OV.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: kV(FV.nameKey)
              }), (0, OV.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: kV("greenvilleGame:unlockAtLevel", {
                  level: FV.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Zk(VV) {
      let {
        home: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, CV.D)(), iV = (0, GF.i)("hiddenPlayerNames");
      return (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, OV.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, OV.jsx)(OG.e, {
            name: "trophy"
          }), FV("greenvilleGame:parkourBestTimes")]
        }), (0, OV.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: GV.bestTimes.slice(0, 3).map(((VV, GV) => {
            let {
              playerName: lV,
              seconds: fV
            } = VV;
            return (0, OV.jsxs)("li", {
              className: jV()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === GV
              }),
              children: [(0, OV.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: GV + 1
              }), (0, OV.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, gk.g)(lV, iV)
              }), (0, OV.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: FV("greenvilleGame:parkourTime", {
                  seconds: fV.toLocaleString(kV.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${GV}|${lV}`)
          }))
        })]
      })
    }
    const Wk = "greenvilleLevelUpsView";
    class vk {
      constructor(VV) {
        this.publishReveals = VV, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = VV => {
          var GV, FV;
          this.dispose(), this.heldAfterToken = null !== (GV = null === (FV = this.reveals[0]) || void 0 === FV ? void 0 : FV.token) && void 0 !== GV ? GV : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), VV)
        }, this.celebrate = (VV, GV) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: VV,
            gold: GV,
            token: ++this.token
          }])
        }, this.revealed = VV => {
          this.setReveals(this.reveals.filter((GV => GV.token !== VV)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((VV => VV.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      WX(VV) {
        const [GV, FV, kV] = VV;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: GV,
          level: FV,
          unlocks: kV.map((VV => {
            let [GV, FV, kV] = VV;
            return {
              item: GV,
              nameKey: FV,
              level: kV
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(VV) {
        this.reveals = VV, this.publishReveals(this.getReveals())
      }
    }
    const Sk = [{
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
      Pk = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Hk = Array.from({
        length: 16
      }, ((VV, GV) => ({
        "--angle": 360 * GV / 16 + GV % 3 * 7 + "deg",
        "--distance": 5 + GV % 4 * 1.2 + "rem",
        "--delay": GV % 5 * 30 + "ms"
      })));

    function nk(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(Wk, null);
      const FV = GV.getReveals();
      return 0 === FV.length ? null : (0, BV.createPortal)((0, OV.jsx)(xk, {
        reveal: FV[0],
        onDone: GV.revealed
      }, FV[0].token), document.body)
    }

    function xk(VV) {
      let {
        reveal: GV,
        onDone: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), lV = (0, iV.useRef)(null), fV = "levelUp" === GV.kind ? GV.unlocks : [], KV = 0 === fV.length ? 2600 : 4200;
      return (0, iV.useLayoutEffect)((() => {
        const VV = document.querySelector(".GreenvilleTopBar");
        VV && lV.current.style.setProperty("--top-bar-bottom", `${VV.getBoundingClientRect().bottom}px`)
      }), []), (0, iV.useEffect)((() => {
        const VV = lV.current.animate(Sk, {
          duration: KV,
          fill: "both"
        });
        return VV.onfinish = () => {
          FV(GV.token)
        }, () => {
          VV.onfinish = null, VV.cancel()
        }
      }), [GV, KV, FV]), (0, OV.jsxs)("div", {
        ref: lV,
        className: jV()("GreenvilleLevelUpReveal", {
          Plain: 0 === fV.length
        }),
        style: {
          "--reveal-ms": `${KV}ms`,
          "--unlock-count": fV.length
        },
        role: "status",
        children: [fV.length > 0 && (0, OV.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, OV.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, OV.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, OV.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, OV.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Hk.map(((VV, GV) => (0, OV.jsx)("span", {
                style: VV
              }, GV)))
            }), (0, OV.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: fV.map((VV => (0, OV.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, OV.jsx)(eV.e, {
                  itemName: VV.item,
                  amount: 0
                })
              }, `${VV.level}|${VV.nameKey}`)))
            })]
          })
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === GV.kind && (0, OV.jsx)(sk, {
            levelUp: GV
          }), "celebration" === GV.kind && (0, OV.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: kV(Pk[GV.celebration], {
              gold: (0, VG.f)(GV.gold)
            })
          })]
        })]
      })
    }

    function sk(VV) {
      let {
        levelUp: {
          job: GV,
          level: FV,
          unlocks: kV
        }
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), lV = iV(`greenvilleGame:${GV}`);
      return (0, OV.jsxs)(OV.Fragment, {
        children: [kV.length > 0 && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: iV("greenvilleGame:levelUpUnlockHeading", {
              job: lV,
              level: 1 === kV.length ? kV[0].level : FV
            })
          }), (0, OV.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: kV.map((VV => (0, OV.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: iV(VV.nameKey)
            }, `${VV.level}|${VV.nameKey}`)))
          })]
        }), 0 === kV.length && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: iV("greenvilleGame:levelUpHeading")
          }), (0, OV.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: iV("greenvilleGame:jobLevel", {
              job: lV,
              level: FV
            })
          })]
        })]
      })
    }
    const Nk = "greenvilleMarketView";

    function zk(VV) {
      return VV.map((VV => {
        let [GV, FV, kV, iV, lV, fV] = VV;
        return {
          key: `${GV}|${FV}|${kV}|${iV}|${lV}`,
          icon: GV,
          target: [FV, kV, iV],
          item: lV,
          label: fV
        }
      }))
    }

    function bk(VV, GV) {
      return GV > 0 ? VV + GV : 0
    }
    class hk {
      constructor(VV) {
        this.wX = VV, this.view = null
      }
      getView() {
        return this.view
      }
      WX(VV) {
        const GV = performance.now();
        switch (VV[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [FV, kV, iV, lV, fV, KV] = VV;
            this.view = {
              job: {
                kind: FV,
                goods: kV,
                shelves: lV,
                speedyEndsAt: bk(GV, fV),
                onTimeEndsAt: bk(GV, KV)
              },
              waypoints: zk(iV)
            };
            break
          }
          case "marketStock": {
            const [FV, kV, iV, lV, fV] = VV;
            this.view = {
              job: {
                kind: FV,
                goods: kV,
                shelves: [],
                speedyEndsAt: bk(GV, lV),
                onTimeEndsAt: bk(GV, fV)
              },
              waypoints: zk(iV)
            };
            break
          }
          case "marketDeliver": {
            const [FV, kV, iV, lV, fV, KV] = VV;
            this.view = {
              job: {
                kind: FV,
                parcelsLeft: kV,
                delivered: iV,
                gold: lV,
                endsAt: GV + KV
              },
              waypoints: zk(fV)
            };
            break
          }
        }
        this.wX(this.view)
      }
    }
    var Qk = FV(42374);
    const Vi = [{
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

    function Gi(VV) {
      var GV;
      let {
        controller: FV
      } = VV;
      (0, YV.f)(Nk, null);
      const kV = null === (GV = FV.getView()) || void 0 === GV ? void 0 : GV.job;
      return "marketDeliver" !== (null === kV || void 0 === kV ? void 0 : kV.kind) ? null : (0, OV.jsx)(RV.f, {
        placement: "topCentre",
        children: (0, OV.jsx)(Fi, {
          endsAt: kV.endsAt,
          delivered: kV.delivered
        })
      })
    }

    function Fi(VV) {
      let {
        endsAt: GV,
        delivered: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), lV = (0, Qk.j)(GV), fV = (0, iV.useRef)(null), KV = (0, iV.useRef)(null), yV = (0, iV.useRef)({
        endsAt: GV,
        delivered: FV
      }), [IV, XV] = (0, iV.useState)(null);
      return (0, iV.useLayoutEffect)((() => {
        const VV = FV > yV.current.delivered ? Math.round((GV - yV.current.endsAt) / 1e3) : 0;
        var kV;
        (yV.current = {
          endsAt: GV,
          delivered: FV
        }, VV <= 0) || (XV((GV => {
          var FV;
          return {
            seconds: VV,
            token: (null !== (FV = null === GV || void 0 === GV ? void 0 : GV.token) && void 0 !== FV ? FV : 0) + 1
          }
        })), (0, dV.e)() || (null === (kV = KV.current) || void 0 === kV || kV.cancel(), KV.current = fV.current.animate(Vi, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [GV, FV]), (0, iV.useEffect)((() => () => {
        var VV;
        null === (VV = KV.current) || void 0 === VV || VV.cancel()
      }), []), (0, OV.jsxs)("div", {
        className: jV()("GreenvilleMarketCountdown Market", {
          Urgent: lV < 10
        }),
        role: "timer",
        children: [(0, OV.jsx)("div", {
          ref: fV,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Qk.d)(lV)
        }), null !== IV && (0, OV.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            XV(null)
          },
          children: kV("greenvilleGame:marketCountdownAdded", {
            seconds: IV.seconds
          })
        }, IV.token)]
      })
    }

    function ki(VV) {
      var GV;
      let {
        controller: FV
      } = VV;
      (0, YV.f)(Nk, null);
      const kV = null === (GV = FV.getView()) || void 0 === GV ? void 0 : GV.job;
      return kV ? (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === kV.kind && (0, OV.jsx)(fi, {
          shift: kV
        }), "marketDeliver" !== kV.kind && (0, OV.jsx)(ii, {
          task: kV
        })]
      }) : null
    }

    function ii(VV) {
      let {
        task: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)(), kV = "marketPick" === GV.kind && GV.goods.every((VV => {
        let [, GV] = VV;
        return 0 === GV
      }));
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FV("marketPick" === GV.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, OV.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: GV.goods.map((VV => {
            let [GV, kV, iV] = VV;
            return (0, OV.jsxs)("li", {
              className: jV()("GreenvilleTrackerRow", {
                Done: 0 === kV
              }),
              children: [(0, OV.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, OV.jsx)(eV.e, {
                  itemName: GV,
                  amount: 0
                })
              }), (0, OV.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Kk.f)(FV, GV)
              }), (0, OV.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [iV - kV, "/", iV]
              })]
            }, GV)
          }))
        }), kV && (0, OV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FV("greenvilleGame:marketPanelReturn")
        }), (0, OV.jsx)(li, {
          speedyEndsAt: GV.speedyEndsAt,
          onTimeEndsAt: GV.onTimeEndsAt
        })]
      })
    }

    function li(VV) {
      let {
        speedyEndsAt: GV,
        onTimeEndsAt: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), iV = (0, Qk.j)(GV), lV = (0, Qk.j)(FV);
      return iV > 0 ? (0, OV.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: kV("greenvilleGame:marketPanelSpeedy", {
          seconds: iV
        })
      }) : lV > 0 ? (0, OV.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: kV("greenvilleGame:marketPanelOnTime", {
          seconds: lV
        })
      }) : null
    }

    function fi(VV) {
      let {
        shift: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FV("greenvilleGame:marketPanelDeliveries")
        }), (0, OV.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, OV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FV("greenvilleGame:marketPanelParcels")
            }), (0, OV.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: GV.parcelsLeft
            })]
          }), (0, OV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FV("greenvilleGame:marketPanelDelivered")
            }), (0, OV.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: GV.delivered
            })]
          }), (0, OV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FV("greenvilleGame:marketPanelEarned")
            }), (0, OV.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, OV.jsx)(eV.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, OV.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, VG.f)(GV.gold)
            })]
          })]
        }), 0 === GV.parcelsLeft && (0, OV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FV("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Ki = FV(65217);
    const yi = [1, .8, .2],
      Ii = .02,
      di = [];
    class Xi {
      constructor(VV, GV) {
        this.api = VV, this.market = GV, this.shelves = di, this.goods = new Map
      }
      frame() {
        var VV;
        const GV = null === (VV = this.market.getView()) || void 0 === VV ? void 0 : VV.job,
          FV = "marketPick" === (null === GV || void 0 === GV ? void 0 : GV.kind) ? GV.shelves : di;
        if (FV !== this.shelves) {
          this.shelves = FV;
          for (const [VV, GV] of this.goods) {
            FV.some((GV => {
              let [FV] = GV;
              return FV === VV
            })) || (this.disposeMeshes(GV), this.goods.delete(VV))
          }
          for (const [VV, GV] of FV) this.goods.has(VV) || this.goods.set(VV, [this.buildMesh(GV, !1), this.buildMesh(GV, !0)])
        }
      }
      dispose() {
        for (const VV of this.goods.values()) this.disposeMeshes(VV);
        this.goods.clear(), this.shelves = di
      }
      buildMesh(VV, GV) {
        const FV = [VV[0], VV[1], VV[2]],
          kV = [],
          iV = [];
        for (let lV = 0; lV < VV.length; lV += 6) {
          const fV = [VV[lV] - FV[0] - Ii, VV[lV + 1] - FV[1] - Ii, VV[lV + 2] - FV[2] - Ii],
            KV = [VV[lV + 3] - FV[0] + Ii, VV[lV + 4] - FV[1] + Ii, VV[lV + 5] - FV[2] + Ii],
            yV = [KV[0] - fV[0], KV[1] - fV[1], KV[2] - fV[2]],
            IV = [(fV[0] + KV[0]) / 2, (fV[1] + KV[1]) / 2, (fV[2] + KV[2]) / 2];
          GV ? (0, Ki.c)(kV, iV, IV, yV, .06) : (0, Ki.j)(kV, iV, IV, yV)
        }
        return this.api.createGameMesh({
          positions: kV,
          indices: iV
        }, {
          rgb: yi,
          alpha: GV ? .85 : .14
        }, FV)
      }
      disposeMeshes(VV) {
        for (const GV of VV) this.api.disposeGameMesh(GV)
      }
    }
    const Mi = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Li = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function ji(VV) {
      let {
        market: GV,
        markers: FV
      } = VV;
      (0, YV.f)(Nk, null);
      const kV = GV.getView();
      if (null === kV || void 0 === kV || !kV.waypoints.length) return null;
      const {
        job: iV,
        waypoints: lV
      } = kV, fV = "marketDeliver" === iV.kind ? [] : iV.goods;
      return (0, OV.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: lV.map((VV => {
          var GV, kV;
          return (0, OV.jsx)(Ri, {
            waypoint: VV,
            left: null !== (GV = null === (kV = fV.find((GV => {
              let [FV] = GV;
              return FV === VV.item
            }))) || void 0 === kV ? void 0 : kV[1]) && void 0 !== GV ? GV : null,
            bind: FV.waypoints.bindMarker(VV.key)
          }, VV.key)
        }))
      })
    }

    function Ri(VV) {
      let {
        waypoint: {
          icon: GV,
          item: FV,
          label: kV
        },
        left: iV,
        bind: lV
      } = VV;
      return (0, OV.jsxs)(ei, {
        bind: lV,
        look: Li[GV],
        label: kV,
        children: [null !== FV && (0, OV.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, OV.jsx)(eV.e, {
            itemName: FV,
            amount: 0
          })
        }), null !== iV && (0, OV.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", iV]
        }), null === FV && (0, OV.jsx)(OG.e, {
          name: Mi[GV]
        })]
      })
    }

    function ei(VV) {
      let {
        bind: GV,
        look: FV,
        label: kV,
        extra: iV,
        children: lV
      } = VV;
      return (0, OV.jsxs)("div", {
        ref: GV,
        className: jV()("GreenvilleMarketWaypoint", {
          House: "house" === FV,
          Shelf: "shelf" === FV
        }),
        children: ["house" === FV && (0, OV.jsx)(gi, {}), (0, OV.jsx)(FG.e, {
          level: "plain" === FV ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: lV
        }), iV, (0, OV.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== kV && (0, OV.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: kV
          }), (0, OV.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function gi() {
      const VV = (0, iV.useRef)(null);
      return (0, SF.d)(VV), (0, OV.jsx)("span", {
        ref: VV,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Yi = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class wi {
      constructor(VV) {
        this.market = VV, this.waypoints = new IV.b(Yi, "greenvilleGame:marketDistance")
      }
      frame(VV, GV) {
        this.waypoints.setRender(VV);
        const FV = this.market.getView();
        if (FV && this.waypoints.hasMarkers())
          for (const {
              key: kV,
              icon: iV,
              target: lV
            }
            of FV.waypoints) {
            const [VV, fV, KV] = lV;
            if (this.waypoints.update(kV, VV, fV + 1, KV, GV), "marketShelf" === iV && "marketPick" === FV.job.kind) {
              const FV = null !== GV && Math.hypot(VV - GV[0], KV - GV[2]) < 6;
              this.waypoints.toggleClass(kV, "Near", FV)
            }
          }
      }
    }
    const oi = "greenvilleMapView",
      Oi = {
        open: !1
      };
    class ti extends gG {
      constructor(VV, GV, FV) {
        super(Oi, VV, GV), this.nav = FV, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(VV) {
        super.set(VV), this.nav.setFullMapOpen(VV.open)
      }
    }
    var qi = FV(65662),
      Ai = FV(65673);
    const Ti = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function ci(VV, GV) {
      return GV.map(((GV, FV) => {
        const kV = GV.lastIndexOf(" "),
          iV = GV.slice(kV + 1);
        let lV = Ti[iV];
        return void 0 === lV && (console.warn(`Greenville street "${GV}" has no suffix abbreviation`), lV = iV), {
          axis: VV,
          line: FV,
          name: GV,
          shortName: GV.slice(0, kV),
          suffix: lV
        }
      }))
    }
    const ai = {
        eastWest: ci("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: ci("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Bi = {
        kind: "outside"
      };

    function mi(VV, GV, FV) {
      return 100 * (VV + 1) + GV + (FV ? 1 : 0)
    }

    function Di(VV, GV, FV, kV) {
      return {
        x0: tk + VV,
        z0: tk + GV,
        x1: tk + VV + FV - 1,
        z1: tk + GV + kV - 1
      }
    }
    let Ci = null;

    function Ui(VV, GV, FV, kV) {
      if (kV && "outside" !== kV.kind) {
        const {
          box: FV
        } = kV;
        if (!ck(FV, VV, GV) && ck({
            x0: FV.x0 - 2,
            z0: FV.z0 - 2,
            x1: FV.x1 + 2,
            z1: FV.z1 + 2
          }, VV, GV)) return kV
      }
      return function(VV, GV, FV) {
        const {
          eastWest: kV,
          northSouth: iV
        } = ai;
        switch (VV.kind) {
          case "outside":
            return Bi;
          case "street": {
            const GV = VV.segment * Ak + qk,
              FV = VV.line * Ak;
            return {
              kind: "street",
              box: "eastWest" === VV.axis ? Di(GV, FV, Ak - qk, qk) : Di(FV, GV, qk, Ak - qk),
              street: ai[VV.axis][VV.line],
              block: 100 * (VV.segment + 1)
            }
          }
          case "junction": {
            const lV = Di(VV.column * Ak, VV.row * Ak, qk, qk),
              fV = [kV[VV.row], iV[VV.column]],
              KV = "street" === (null === FV || void 0 === FV ? void 0 : FV.kind) ? FV.street : "junction" === (null === FV || void 0 === FV ? void 0 : FV.kind) ? FV.along : null,
              yV = KV && fV.includes(KV) ? KV : Math.abs(Math.sin(GV)) > Math.abs(Math.cos(GV)) ? fV[0] : fV[1];
            return {
              kind: "junction",
              box: lV,
              along: yV,
              cross: yV === fV[0] ? fV[1] : fV[0]
            }
          }
          case "plot": {
            const GV = VV.column * Ak + qk + VV.dx * qk,
              FV = VV.row * Ak + qk + VV.dz * qk,
              iV = 0 === VV.dz;
            return {
              kind: "plot",
              box: Di(GV, FV, qk, qk),
              plotId: (lV = (tk + GV) / qk, fV = (tk + FV) / qk, Ci || (Ci = new Map(mk().map(((VV, GV) => {
                let {
                  chunk: FV
                } = VV;
                return [`${FV[0]},${FV[2]}`, GV + 1]
              })))), Ci.get(`${lV},${fV}`)),
              number: mi(VV.column, 0 === VV.dx ? 30 : 70, iV),
              street: kV[iV ? VV.row : VV.row + 1],
              neighbourhood: VV.neighbourhood
            }
          }
          case "tile": {
            const {
              column: GV,
              row: FV,
              district: iV
            } = VV;
            return {
              kind: "tile",
              box: Di(GV * Ak + qk, FV * Ak + qk, Ak - qk, Ak - qk),
              district: iV,
              number: mi(GV, 50, !0),
              street: kV[FV]
            }
          }
        }
        var lV, fV
      }(function(VV, GV) {
        const FV = VV - tk,
          kV = GV - tk;
        if (FV < 0 || kV < 0 || FV >= Tk || kV >= Tk) return {
          kind: "outside"
        };
        const iV = Math.floor(FV / Ak),
          lV = Math.floor(kV / Ak),
          fV = FV - iV * Ak - qk,
          KV = kV - lV * Ak - qk;
        if (fV < 0 && KV < 0) return {
          kind: "junction",
          column: iV,
          row: lV
        };
        if (KV < 0) return {
          kind: "street",
          axis: "eastWest",
          line: lV,
          segment: iV
        };
        if (fV < 0) return {
          kind: "street",
          axis: "northSouth",
          line: iV,
          segment: lV
        };
        const yV = pk[lV][iV];
        return "residential" === yV.kind ? {
          kind: "plot",
          column: iV,
          row: lV,
          dx: Math.floor(fV / qk),
          dz: Math.floor(KV / qk),
          neighbourhood: yV.name
        } : {
          kind: "tile",
          column: iV,
          row: lV,
          district: yV.district
        }
      }(VV, GV), FV, kV)
    }

    function Ji(VV) {
      switch (VV.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${VV.along.name}|${VV.cross.name}`;
        case "plot":
        case "tile":
          return `${VV.kind}|${VV.number}|${VV.street.name}`;
        case "street":
          return `street|${VV.block}|${VV.street.name}`
      }
    }
    const Ei = Yk.h.UX,
      ui = {
        origin: tk,
        size: Tk,
        DF: -2 * Ei,
        CF: 4 * Ei
      },
      ri = new Set(["quarry", "industry"]);
    const Zi = {
        origin: 1562 * Ei,
        size: 13 * Ei,
        DF: 0,
        CF: 5 * Ei
      },
      Wi = FV.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var vi = FV(65681),
      Si = FV(65667),
      Pi = FV(43292),
      Hi = FV(43285),
      ni = FV(971);
    const xi = Yk.h.UX;
    class si {
      constructor(VV, GV, FV) {
        this.api = VV, this.map = GV, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(xi, xi), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.jj = !1, this.ids = new Uint16Array(xi * xi), this.tops = new Int32Array(xi * xi), this.edgeIds = new Uint16Array(xi), this.edgeTops = new Int32Array(xi), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = VV => {
          this.cancelIdle = null;
          let GV = !1;
          const FV = performance.now();
          let kV = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const iV of this.order) {
              if (!this.readVersions(iV)) continue;
              const lV = !VV.didTimeout && VV.timeRemaining() < 2;
              if (!kV && (lV || performance.now() - FV > 6)) {
                GV = !0;
                break
              }
              kV = !1, this.versions.set(this.current, iV * this.layers), this.paint(iV % this.columns, Math.floor(iV / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(GV ? 0 : 500)
        };
        const {
          origin: kV,
          size: iV,
          DF: lV,
          CF: fV
        } = GV.area;
        this.columns = iV / xi, this.lowestLayer = lV / xi, this.layers = (fV - lV) / xi, this.plots = new Set(FV.map((VV => {
          let {
            chunkX: GV,
            chunkZ: FV
          } = VV;
          return FV * this.columns + GV
        }))), this.heights = new Int32Array(iV * iV).fill(Pi.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = iV, this.canvas.height = iV, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== FV.length ? (this.focusOn(kV + iV / 2, kV + iV / 2), Promise.all([(0, Hi.e)(), this.drawBakedMap()]).then((VV => {
          let [GV] = VV;
          this.colours = {
            lookup: GV,
            drawn: GV.getDrawnIds()
          }
        }), (VV => {
          console.error("Greenville map: block colours failed to load", VV)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(VV) {
        this.host = VV, null === VV || void 0 === VV || VV.replaceChildren(this.canvas)
      }
      focusOn(VV, GV) {
        const {
          columns: FV
        } = this, {
          origin: kV
        } = this.map.area, iV = Math.min(FV - 1, Math.max(0, Math.floor((VV - kV) / xi))), lV = Math.min(FV - 1, Math.max(0, Math.floor((GV - kV) / xi)));
        iV === this.focus.column && lV === this.focus.row || (this.focus = {
          column: iV,
          row: lV
        }, this.order = [...this.plots].sort(((VV, GV) => Math.hypot(VV % FV - iV, Math.floor(VV / FV) - lV) - Math.hypot(GV % FV - iV, Math.floor(GV / FV) - lV))))
      }
      forget(VV, GV) {
        const FV = GV * this.columns + VV;
        this.stale[FV] = 1, this.versions.fill(NaN, FV * this.layers, (FV + 1) * this.layers)
      }
      dispose() {
        var VV, GV;
        null !== this.timer && clearTimeout(this.timer), null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.host = null, this.jj = !0, null === (GV = this.baked) || void 0 === GV || GV.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const VV = await fetch(this.map.imageUrl);
          if (!VV.ok) throw new Error(`HTTP ${VV.status}`);
          const GV = await createImageBitmap(await VV.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.jj) return void GV.close();
          this.baked = GV, this.context.drawImage(GV, 0, 0)
        } catch (VV) {
          console.error("Greenville map: the baked map failed to load", VV)
        }
      }
      schedule(VV) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ni.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), VV)
      }
      readVersions(VV) {
        const {
          origin: GV
        } = this.map.area, FV = GV / xi + VV % this.columns, kV = GV / xi + Math.floor(VV / this.columns);
        let iV = !1;
        for (let fV = 0; fV < this.layers; fV++) {
          var lV;
          const GV = null !== (lV = this.api.getChunkVersion(FV, this.lowestLayer + fV, kV)) && void 0 !== lV ? lV : 0;
          this.current[fV] = GV, iV ||= GV !== this.versions[VV * this.layers + fV]
        }
        return iV
      }
      repaintIfPainted(VV, GV) {
        const FV = GV * this.columns + VV;
        VV < this.columns && GV < this.columns && 1 === this.painted[FV] && this.versions.fill(NaN, FV * this.layers, (FV + 1) * this.layers)
      }
      storeHeights(VV, GV) {
        const {
          size: FV
        } = this.map.area;
        let kV = !1,
          iV = !1;
        for (let lV = 0; lV < this.ids.length; lV++) {
          const fV = lV % xi,
            KV = Math.floor(lV / xi),
            yV = (GV * xi + KV) * FV + VV * xi + fV,
            IV = 0 === this.ids[lV] ? Pi.f : this.tops[lV];
          this.heights[yV] !== IV && (kV ||= fV === xi - 1, iV ||= KV === xi - 1, this.heights[yV] = IV)
        }
        kV && this.repaintIfPainted(VV + 1, GV), iV && this.repaintIfPainted(VV, GV + 1)
      }
      readEdgeHeights(VV, GV, FV, kV, iV) {
        const {
          origin: lV,
          size: fV,
          DF: KV,
          CF: yV
        } = this.map.area;
        this.api.readColumnTops(VV, GV, FV, kV, KV, yV, iV, this.edgeIds, this.edgeTops);
        const IV = FV - VV;
        for (let dV = 0; dV < xi; dV++) {
          const FV = (GV - lV + Math.floor(dV / IV)) * fV + VV - lV + dV % IV;
          this.heights[FV] = 0 === this.edgeIds[dV] ? Pi.f : this.edgeTops[dV]
        }
      }
      paint(VV, GV, FV, kV) {
        const {
          origin: iV,
          size: lV,
          DF: fV,
          CF: KV
        } = this.map.area, yV = GV * this.columns + VV, IV = 1 === this.stale[yV];
        this.stale[yV] = 0;
        const dV = iV + VV * xi,
          XV = iV + GV * xi,
          MV = lV - (VV + 1) * xi,
          {
            ids: LV,
            tops: jV,
            heights: RV
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(IV && (this.context.clearRect(MV, GV * xi, xi, xi), this.baked && this.context.drawImage(this.baked, MV, GV * xi, xi, xi, MV, GV * xi, xi, xi), LV.fill(0), this.storeHeights(VV, GV)));
        this.painted[yV] = 1, this.api.readColumnTops(dV, XV, dV + xi, XV + xi, fV, KV, kV, LV, jV), this.storeHeights(VV, GV), this.plots.has(yV - 1) || this.readEdgeHeights(dV - 1, XV, dV, XV + xi, kV), this.plots.has(yV - this.columns) || this.readEdgeHeights(dV, XV - 1, dV + xi, XV, kV);
        const eV = this.image.data;
        for (let gV = 0; gV < xi; gV++)
          for (let kV = 0; kV < xi; kV++) {
            const iV = 4 * (gV * xi + xi - 1 - kV),
              fV = LV[gV * xi + kV];
            if (0 === fV) {
              eV[iV + 3] = 0;
              continue
            }
            const KV = VV * xi + kV,
              yV = GV * xi + gV;
            FV.drawPixel(eV, iV, fV, jV[gV * xi + kV], RV[(yV - 1) * lV + KV], RV[yV * lV + KV - 1])
          }
        this.context.putImageData(this.image, MV, GV * xi)
      }
    }
    const Ni = 5 * Math.PI / 180,
      zi = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class bi {
      constructor(VV) {
        this.onTerrainHost = VV, this.terrainHost = null, this.sX = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...zi
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = VV => {
          this.terrainHost = VV, this.onTerrainHost()
        }, this.mountWorld = VV => {
          var GV;
          this.sX = VV, this.written = {
            ...zi
          }, null === (GV = this.worldResize) || void 0 === GV || GV.disconnect(), this.worldResize = null, VV && (this.worldResize = new ResizeObserver((VV => {
            let [GV] = VV;
            this.worldPx = {
              width: GV.contentRect.width,
              height: GV.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(VV))
        }, this.mountArrow = VV => {
          var GV;
          this.arrowTrack = VV, this.arrow = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".GreenvilleNavArrow")) && void 0 !== GV ? GV : null, this.written = {
            ...zi
          }
        }, this.mountGoal = VV => {
          this.goalTrack = VV, VV && (VV.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(VV) {
        this.goal = VV, this.goalTrack && (this.goalTrack.hidden = null === VV), this.written.left = NaN
      }
      write(VV, GV, FV, kV, iV, lV, fV) {
        const {
          sX: KV,
          arrowTrack: yV,
          arrow: IV,
          written: dV
        } = this;
        if (!KV || !yV || !IV) return;
        const XV = Math.abs(Math.atan2(Math.sin(FV - dV.heading), Math.cos(FV - dV.heading))),
          MV = lV !== dV.scale,
          {
            width: LV,
            height: jV
          } = this.worldPx,
          RV = MV || !(Math.hypot((kV - dV.left) * LV, (iV - dV.top) * jV) < 1),
          eV = MV || !(Math.hypot(VV - dV.u, GV - dV.v) * Math.min(LV, jV) * lV < 1);
        RV && (this.written.left = kV, this.written.top = iV, KV.style.transform = `translate(${100*kV}%, ${100*iV}%) scale(${lV})`, this.writeGoal(kV, iV, lV)), eV && (this.written.u = VV, this.written.v = GV, yV.style.transform = `translate(${100*VV}%, ${100*GV}%)`), (MV || XV >= Ni) && (IV.style.transform = `translate(-50%, -50%) scale(${1/lV}) rotate(${180+180*FV/Math.PI}deg)`, this.written.heading = FV), MV && (KV.style.setProperty("--greenville-map-unzoom", String(1 / lV)), KV.style.setProperty("--greenville-map-fade", String(fV)), this.written.scale = lV)
      }
      writeGoal(VV, GV, FV) {
        const {
          goal: kV,
          goalTrack: iV
        } = this;
        if (!kV || !iV) return;
        const lV = VV + kV[0] * FV - .5,
          fV = GV + kV[1] * FV - .5,
          KV = Math.min(1, .4 / Math.max(Math.abs(lV), Math.abs(fV)));
        iV.style.transform = `translate(${100*(.5+lV*KV)}%, ${100*(.5+fV*KV)}%)`
      }
    }
    const Qi = "greenvilleNavAddress",
      Vl = "greenvilleNavPlots",
      Gl = "greenvilleNavMarkers",
      Fl = {
        kind: "outside"
      };
    class kl {
      constructor(VV, GV, FV, kV) {
        this.map = VV, this.publishAddress = GV, this.publishPlots = FV, this.publishMarkers = kV, this.address = Fl, this.addressKey = Ji(Fl), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Si.c, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new bi(this.placeTerrain), this.fullMap = new bi(this.placeTerrain);
        const {
          origin: iV,
          size: lV
        } = VV.area;
        this.logLocalScale = Math.log(lV / 80), this.plots = {
          plots: (VV.city ? mk() : []).map(((VV, GV) => {
            let {
              chunk: FV,
              facing: kV
            } = VV;
            return {
              plotId: GV + 1,
              chunkX: FV[0] - iV / Yk.h.UX,
              chunkZ: FV[2] - iV / Yk.h.UX,
              facing: kV,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(VV) {
        this.terrain = new si(VV, this.map, this.plots.plots)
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
      setGoal(VV) {
        const {
          origin: GV,
          size: FV
        } = this.map.area;
        this.minimap.setGoal(VV && [(GV + FV - VV.x) / FV, (VV.z - GV) / FV])
      }
      WX(VV) {
        const GV = [...this.plots.plots];
        for (const [lV, fV, KV] of "plotsAll" === VV[0] ? VV[1] : [VV[1]]) {
          const VV = GV[lV - 1];
          var FV;
          if (VV.state === fV && VV.mine === KV || (GV[lV - 1] = {
              ...VV,
              state: fV,
              mine: KV
            }), VV.state !== fV) null === (FV = this.terrain) || void 0 === FV || FV.forget(VV.chunkX, VV.chunkZ)
        }
        this.plots = {
          plots: GV,
          animate: "plotsOne" === VV[0]
        };
        const kV = GV.find((VV => VV.mine)),
          iV = this.map.area.origin / Yk.h.UX;
        this.homeGate = kV ? function(VV, GV, FV) {
          const kV = VV[0] * Ok,
            iV = VV[2] * Ok,
            lV = Ok / 2 + .5;
          return "north" === GV ? [kV + lV, iV - FV] : [kV + Ok - lV, iV + Ok + FV]
        }([kV.chunkX + iV, 0, kV.chunkZ + iV], kV.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(VV) {
        this.markers = VV.map((VV => {
          const [GV, FV] = [this.toMapUnits(VV[2]), this.toMapUnits(VV[3])];
          return "mapPlace" === VV[0] ? {
            kind: "place",
            place: VV[1],
            x: GV,
            z: FV
          } : {
            kind: "npc",
            face: null === VV[1] ? "npc" : `npc_${VV[1]}`,
            x: GV,
            z: FV
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(VV) {
        VV !== this.fullMapOpen && (this.fullMapOpen = VV, this.fullMapZoom = Si.c, this.placeTerrain())
      }
      setFullMapZoom(VV) {
        this.fullMapZoom = VV
      }
      frame(VV, GV, FV) {
        if (!GV) return;
        const kV = Math.floor(GV[0]),
          iV = Math.floor(GV[1]),
          lV = Math.floor(GV[2]),
          {
            origin: fV,
            size: KV
          } = this.map.area;
        if (kV !== this.block.x || iV !== this.block.y || lV !== this.block.z) {
          kV === this.block.x && lV === this.block.z || (this.terrain.focusOn(kV, lV), this.address = Ui(kV, lV, VV.cameraHeading, this.address)), this.block = {
            x: kV,
            y: iV,
            z: lV
          };
          const GV = this.map.city && (yV = this.address, IV = iV, dV = this.inSewers, !(IV >= (dV ? -1 : -3)) && ("street" === yV.kind || "junction" === yV.kind || "tile" === yV.kind && !ri.has(yV.district))),
            FV = Ji(this.address);
          FV === this.addressKey && GV === this.inSewers || (this.addressKey = FV, this.inSewers = GV, this.publishAddress(this.address))
        }
        var yV, IV, dV;
        const XV = performance.now(),
          MV = function(VV, GV, FV, kV) {
            return !VV || kV || "tile" === GV.kind && "quarry" === GV.district ? 1 : FV || "plot" !== GV.kind && "tile" !== GV.kind ? 0 : 1
          }(this.map.city, this.address, FV, this.inSewers);
        if (this.zoom !== MV) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const VV = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(XV - this.lastFrameMs) / 150);
          this.zoom += (MV - this.zoom) * (Number.isNaN(VV) ? 1 : VV), Math.abs(MV - this.zoom) < .002 && (this.zoom = MV)
        }
        this.lastFrameMs = XV;
        const LV = (fV + KV - GV[0]) / KV,
          jV = (GV[2] - fV) / KV,
          RV = VV.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: VV,
            x: GV,
            y: FV
          } = this.fullMapZoom;
          this.fullMap.write(LV, jV, RV, GV, FV, VV, 0)
        } else if (this.isMapShown()) {
          const VV = Math.exp(this.zoom * this.logLocalScale),
            GV = LV + (.5 - LV) * this.zoom - LV * VV,
            FV = jV + (.5 - jV) * this.zoom - jV * VV;
          this.minimap.write(LV, jV, RV, GV, FV, VV, this.zoom)
        }
      }
      toMapUnits(VV) {
        return (VV - this.map.area.origin) / Yk.h.UX
      }
    }
    const il = Tk / Yk.h.UX,
      ll = `matrix(-1 0 0 1 ${il} 0)`,
      fl = .08,
      Kl = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      yl = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Il = {
        quarry: Dk.mining,
        industry: Dk.demolition,
        market: Dk.market,
        lumberMill: Dk.woodcutting,
        farm: Dk.farming,
        dealership: "Light Blue Car"
      },
      dl = {
        drillBay: Dk.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Dk.demolition,
        farmField: Dk.farming,
        woods: Dk.woodcutting
      },
      Xl = pk.flatMap(((VV, GV) => VV.map(((VV, FV) => ({
        tile: VV,
        x: 1 + 3 * FV,
        z: 1 + 3 * GV
      }))))),
      Ml = Xl.flatMap((VV => {
        let {
          tile: GV,
          x: FV,
          z: kV
        } = VV;
        return "residential" === GV.kind ? [] : [{
          tile: GV,
          x: FV,
          z: kV
        }]
      })),
      Ll = Xl.flatMap((VV => {
        let {
          tile: GV,
          x: FV,
          z: kV
        } = VV;
        return "residential" === GV.kind ? [{
          name: GV.name,
          x: FV,
          z: kV
        }] : []
      })),
      jl = [...ai.eastWest, ...ai.northSouth],
      Rl = {
        "--greenville-sewers-fog": 32 / (2 * Tk) * 100 + "%"
      },
      el = {
        "--greenville-map-tile": 2 / il * 100 + "cqw"
      };

    function gl(VV, GV) {
      return {
        left: (il - VV) / il * 100 + "%",
        top: GV / il * 100 + "%"
      }
    }

    function Yl(VV) {
      let {
        axis: GV,
        line: FV
      } = VV;
      const kV = .3,
        iV = 3 * FV + kV,
        lV = il - .6;
      return "eastWest" === GV ? {
        x: kV,
        y: iV,
        width: lV,
        height: .4
      } : {
        x: iV,
        y: kV,
        width: .4,
        height: lV
      }
    }

    function wl(VV) {
      let {
        controller: GV,
        full: FV = !1
      } = VV;
      const kV = FV ? GV.fullMap : GV.minimap;
      (0, YV.f)(Vl, null), (0, YV.f)(Qi, null);
      const iV = GV.isInSewers(),
        {
          plots: lV,
          animate: fV
        } = GV.getPlots(),
        {
          city: KV
        } = GV.map;
      return (0, OV.jsxs)("div", {
        className: jV()("GreenvilleNavMap", {
          Full: FV,
          Sewers: iV
        }),
        style: FV ? el : void 0,
        children: [(0, OV.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: kV.mountWorld,
          children: (0, OV.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [KV && (0, OV.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${il} ${il}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, OV.jsxs)("g", {
                transform: ll,
                children: [(0, OV.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: il,
                  height: il
                }), jl.map((VV => (0, OV.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Yl(VV)
                }, VV.name))), Ml.map((VV => {
                  let {
                    tile: GV,
                    x: FV,
                    z: kV
                  } = VV;
                  return (0, OV.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": GV.district,
                    x: FV,
                    y: kV,
                    width: 2,
                    height: 2
                  }, GV.district)
                })), lV.map((VV => (0, OV.jsx)(tl, {
                  plot: VV,
                  animate: fV
                }, VV.plotId)))]
              })
            }), (0, OV.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: kV.mountTerrain
            }), KV && (0, OV.jsxs)(OV.Fragment, {
              children: [(0, OV.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${il} ${il}`,
                preserveAspectRatio: "none",
                children: (0, OV.jsx)("g", {
                  transform: ll,
                  children: lV.map((VV => (0, OV.jsx)("rect", {
                    className: jV()("GreenvilleNavLot", {
                      Vacant: "vacant" === VV.state,
                      Loading: "loading" === VV.state,
                      Mine: VV.mine
                    }),
                    x: VV.chunkX + fl,
                    y: VV.chunkZ + fl,
                    width: .84,
                    height: .84
                  }, VV.plotId)))
                })
              }), iV && (0, OV.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Wi,
                alt: "",
                draggable: !1
              }), Ml.map((VV => {
                let {
                  tile: GV,
                  x: FV,
                  z: kV
                } = VV;
                const iV = Il[GV.district];
                return iV && (0, OV.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: gl(FV + 1, kV + 1),
                  children: (0, OV.jsx)(eV.e, {
                    itemName: iV,
                    amount: 0
                  })
                }, GV.district)
              })), FV && (0, OV.jsx)(ol, {}), (0, OV.jsx)(Ol, {
                controller: GV
              })]
            }), (0, OV.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: kV.mountArrow,
              children: [iV && (0, OV.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Rl
              }), (0, OV.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, OV.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, OV.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), lV.map((VV => VV.mine && (0, OV.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: gl(VV.chunkX + .5, VV.chunkZ + ("north" === VV.facing ? 0 : 1)),
              children: (0, OV.jsx)(OG.e, {
                name: "house"
              })
            }, VV.plotId)))]
          })
        }), !FV && (0, OV.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: GV.minimap.mountGoal,
          children: (0, OV.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, OV.jsx)(OG.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function ol() {
      return (0, OV.jsxs)(OV.Fragment, {
        children: [Ml.map((VV => {
          let {
            tile: GV,
            x: FV,
            z: kV
          } = VV;
          return (0, OV.jsx)("span", {
            className: jV()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: GV.district in Il
            }),
            style: gl(FV + 1, kV + 1),
            children: ak[GV.district]
          }, GV.district)
        })), Ll.map((VV => {
          let {
            name: GV,
            x: FV,
            z: kV
          } = VV;
          return (0, OV.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: gl(FV + 1, kV + 1),
            children: GV
          }, GV)
        }))]
      })
    }

    function Ol(VV) {
      let {
        controller: GV
      } = VV;
      return (0, YV.f)(Gl, null), (0, OV.jsx)(OV.Fragment, {
        children: GV.getMarkers().map(((VV, GV) => (0, OV.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: gl(VV.x, VV.z),
          children: ["npc" === VV.kind && (0, OV.jsx)(vi.c, {
            icon: VV.face
          }), "place" === VV.kind && (0, OV.jsx)(eV.e, {
            itemName: dl[VV.place],
            amount: 0
          })]
        }, GV)))
      })
    }
    const tl = (0, iV.memo)((function(VV) {
      let {
        plot: GV,
        animate: FV
      } = VV;
      const kV = (0, iV.useRef)(null),
        lV = (0, iV.useRef)(GV.state),
        fV = (0, iV.useRef)(null);
      return (0, iV.useLayoutEffect)((() => {
        var VV;
        const iV = lV.current;
        lV.current = GV.state, iV !== GV.state && (null === (VV = fV.current) || void 0 === VV || VV.cancel(), FV && !(0, dV.e)() && ("built" === GV.state ? fV.current = kV.current.animate(Kl, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === GV.state && (fV.current = kV.current.animate(yl, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [GV.state]), (0, iV.useEffect)((() => () => {
        var VV;
        null === (VV = fV.current) || void 0 === VV || VV.cancel()
      }), []), (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: GV.chunkX + fl,
          y: GV.chunkZ + fl,
          width: .84,
          height: .84
        }), (0, OV.jsx)("rect", {
          ref: kV,
          className: jV()("GreenvilleNavPlotRoof", {
            Loading: "loading" === GV.state,
            Built: "built" === GV.state,
            Mine: GV.mine
          }),
          x: GV.chunkX + fl,
          y: GV.chunkZ + fl,
          width: .84,
          height: .84
        })]
      })
    }));

    function ql(VV) {
      let {
        controller: GV,
        nav: FV
      } = VV;
      const kV = (0, YV.f)(oi, GV.getView()),
        {
          t: lV
        } = (0, CV.D)(),
        fV = (0, iV.useRef)(null);
      return (0, OV.jsx)(BG, {
        open: kV.open,
        onDismiss: GV.dismiss,
        title: lV("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, OV.jsxs)("div", {
          ref: fV,
          className: "GreenvilleMapFrame",
          children: [(0, OV.jsx)(wl, {
            controller: FV,
            full: !0
          }), (0, OV.jsx)(Al, {
            frame: fV,
            nav: FV
          })]
        })
      })
    }

    function Al(VV) {
      let {
        frame: GV,
        nav: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)(), lV = (0, Ai.c)(GV, !0, "", 1);
      return (0, iV.useEffect)((() => {
        FV.setFullMapZoom(lV.view)
      }), [FV, lV.view]), (0, OV.jsx)(qi.b, {
        zoom: lV,
        zoomInLabel: kV("greenvilleGame:mapZoomIn"),
        zoomOutLabel: kV("greenvilleGame:mapZoomOut")
      })
    }
    var Tl = FV(1992);

    function cl(VV) {
      let {
        controller: GV,
        onOpen: FV
      } = VV;
      const [kV, lV] = (0, iV.useState)((() => GV.isMapShown()));
      (0, YV.d)(Qi, (() => {
        lV(GV.isMapShown())
      }));
      const fV = (0, gV.d)(),
        {
          isTouchScreen: KV
        } = (0, mV.l)(["isTouchScreen"]),
        {
          t: yV
        } = (0, CV.D)(),
        [IV, dV] = (0, iV.useState)(null);
      return function(VV) {
        (0, iV.useLayoutEffect)((() => {
          if (!VV) return;
          const GV = VV.closest(".GreenvilleHudColumnStack"),
            FV = new ResizeObserver((() => {
              VV.offsetWidth > 0 && GV.style.setProperty("--greenville-map-width", `${VV.offsetWidth}px`)
            }));
          return FV.observe(VV), () => {
            FV.disconnect()
          }
        }), [VV])
      }(IV), (0, OV.jsx)("div", {
        className: jV()("GreenvilleNavRoom", {
          Hidden: fV || !kV
        }),
        children: (0, OV.jsxs)(FG.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: dV,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": yV("greenvilleGame:map"),
          ...(0, Tl.i)(FV, "pointerup"),
          onMouseDown: VV => {
            VV.preventDefault()
          },
          children: [(0, OV.jsx)(wl, {
            controller: GV
          }), (0, OV.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [KV && (0, OV.jsx)(OG.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !KV && (0, OV.jsx)(DV.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const pl = FV.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      al = FV.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Bl = {
        area: ui,
        imageUrl: pl,
        city: !0
      },
      ml = {
        area: Zi,
        imageUrl: al,
        city: !1
      };

    function Dl(VV) {
      return VV >= 75 ? "face-smile" : VV >= 50 ? "face-diagonal-mouth" : VV >= 25 ? "face-worried" : "face-dizzy"
    }

    function Cl(VV) {
      const GV = Math.round(VV);
      return `${GV>0?"+":""}${GV}%`
    }

    function Ul(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(dk, null);
      const FV = GV.getMood();
      return FV ? (0, OV.jsx)(RV.f, {
        placement: "statBars",
        children: (0, OV.jsx)(Jl, {
          mood: FV
        })
      }) : null
    }

    function Jl(VV) {
      let {
        mood: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)(), kV = function(VV) {
        const [, GV] = (0, iV.useState)(0);
        return (0, iV.useEffect)((() => {
          const FV = VV - performance.now();
          if (FV <= 0) return;
          const kV = window.setTimeout((() => {
            GV((VV => VV + 1))
          }), FV);
          return () => {
            window.clearTimeout(kV)
          }
        }), [VV]), VV > performance.now()
      }(GV.restedEndsAt), {
        energy: lV,
        breakEvenEnergy: fV,
        luckPercent: KV
      } = GV, yV = null !== KV && void 0 !== KV ? KV : GV.earningsPercent;
      return (0, OV.jsxs)("div", {
        className: jV()("GreenvilleMoodChip", {
          Exhausted: lV < 25,
          Rested: kV,
          Tired: !kV && lV < fV && lV >= 25,
          Drained: !kV && lV < 25
        }),
        role: "img",
        "aria-label": FV("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(lV)
        }),
        children: [(0, OV.jsx)(OG.e, {
          name: Dl(lV),
          className: "GreenvilleMoodChipFace"
        }), kV && (0, OV.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: FV("greenvilleGame:moodRestedGlyph")
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${fV}%`
          },
          children: [(0, OV.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, OV.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,lV))/100})`
              }
            })
          }), (0, OV.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === KV && (0, OV.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, OV.jsx)(eV.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, OV.jsxs)("span", {
          className: jV()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(yV) > 0,
            Negative: Math.round(yV) < 0
          }),
          children: [null !== KV && (0, OV.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: FV("greenvilleGame:luck")
          }), Cl(yV)]
        }), GV.adBoosted && (0, OV.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, OV.jsx)(OG.e, {
            name: "bolt"
          })
        })]
      })
    }

    function El(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(Ik, null);
      const FV = GV.getPlace();
      return "hudHome" !== (null === FV || void 0 === FV ? void 0 : FV.kind) || null === FV.runStartedAt ? null : (0, OV.jsx)(RV.f, {
        placement: "topCentre",
        children: (0, OV.jsx)(ul, {
          startedAt: FV.runStartedAt
        })
      })
    }

    function ul(VV) {
      let {
        startedAt: GV
      } = VV;
      const FV = Math.max(0, Math.floor(-(0, Qk.f)(GV)));
      return (0, OV.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, OV.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(FV / 60), ":", String(FV % 60).padStart(2, "0")]
        })
      })
    }
    const rl = "greenvilleSmugglerView",
      Zl = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Wl extends gG {
      constructor(VV, GV, FV, kV) {
        super(Zl, VV, GV), this.onBought = kV, this.purchases = void 0, this.day = 0, this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.buy = VV => {
          const GV = this.getView();
          GV.open && this.purchases.isEmpty() && !GV.soldOutSlots.includes(VV) && this.purchases.push([this.day, VV])
        }, this.purchases = new RG(((VV, GV) => {
          let [kV, iV] = VV;
          FV(kV, iV, GV)
        }), (() => {}))
      }
      WX(VV) {
        if ("close" === VV[0]) return void this.close();
        const [GV, FV, kV, iV, lV, fV] = VV;
        null !== fV && this.purchases.takeAnswer(fV[0]);
        const KV = this.getView();
        if ("update" === GV && !KV.open) return;
        this.day = FV;
        const yV = kV.findIndex(((VV, GV) => !lV.includes(GV)));
        let IV = "update" === GV ? KV : Zl;
        if (null !== fV) {
          const [, VV, GV] = fV;
          IV = {
            statusKey: null === VV ? GV : "greenvilleGame:smugglerBought",
            boughtSlot: VV
          }
        }
        const dV = {
          open: !0,
          deals: kV,
          soldOutSlots: lV,
          selected: KV.open ? KV.selected : Math.max(0, yV),
          rotatesAtMs: Date.now() + iV,
          statusKey: IV.statusKey,
          boughtSlot: IV.boughtSlot
        };
        "open" === GV ? this.show(dV) : this.set(dV), null !== fV && null !== fV[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vl = FV(65719);
    const Sl = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Pl(VV) {
      let {
        deal: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)(), [kV, iV] = GV;
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(pG, {
          item: kV
        }), iV > 1 && ` ${FV("greenvilleGame:smugglerAmount",{amount:iV})}`]
      })
    }

    function Hl(VV, GV) {
      return VV.boughtSlot === GV ? "bought" : VV.soldOutSlots.includes(GV) ? "soldOut" : "forSale"
    }

    function nl(VV) {
      let [, , GV, FV] = VV;
      return GV < FV
    }

    function xl(VV) {
      let {
        state: GV,
        deal: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)(OV.Fragment, {
        children: ["bought" === GV && (0, OV.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kV("greenvilleGame:smugglerJustBought")
        }), "soldOut" === GV && (0, OV.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: kV("greenvilleGame:smugglerSoldOut")
        }), "forSale" === GV && nl(FV) && (0, OV.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, OV.jsx)(OG.e, {
            name: "cloud-fog"
          }), kV("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const sl = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Nl(VV) {
      let {
        view: GV,
        gold: FV,
        controller: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), lV = GV.selected, fV = GV.deals[lV], [KV, , yV, IV] = fV, dV = Hl(GV, lV), XV = yV > FV;
      return (0, OV.jsxs)(UG, {
        icon: (0, OV.jsx)(aG, {
          item: KV
        }),
        name: (0, OV.jsx)(Pl, {
          deal: fV
        }),
        badges: (0, OV.jsx)(xl, {
          state: dV,
          deal: fV
        }),
        children: [(0, OV.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, OV.jsxs)("div", {
            children: [(0, OV.jsx)("dt", {
              children: iV("greenvilleGame:smugglerPrice")
            }), (0, OV.jsx)("dd", {
              children: (0, OV.jsx)(FF, {
                amount: yV,
                fullAmount: "forSale" === dV ? IV : yV,
                held: "forSale" === dV ? FV : void 0
              })
            })]
          })
        }), (0, OV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === dV && XV && (0, OV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: iV("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, OV.jsx)(tG.h, {
            disabled: "forSale" !== dV || XV,
            onClick: () => {
              kV.buy(lV)
            },
            children: iV(sl[dV])
          })]
        })]
      })
    }

    function zl(VV) {
      var GV;
      let {
        controller: FV
      } = VV;
      const kV = (0, YV.f)(rl, FV.getView()),
        iV = fG(),
        {
          t: lV
        } = (0, CV.D)(),
        fV = (0, vl.e)(Sl, kV.rotatesAtMs, kV.open);
      return 0 === kV.deals.length ? null : (0, OV.jsxs)(BG, {
        open: kV.open,
        onDismiss: FV.dismiss,
        title: lV("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, OV.jsx)(iF, {
          children: (0, OV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fV
          })
        }),
        status: {
          speaker: lV("greenvilleGame:smugglerName"),
          line: lV(null !== (GV = kV.statusKey) && void 0 !== GV ? GV : "greenvilleGame:smugglerIntro")
        },
        children: [(0, OV.jsx)(DG, {
          roomy: !0,
          children: kV.deals.map(((VV, GV) => {
            const [lV, , fV] = VV, KV = Hl(kV, GV);
            return (0, OV.jsxs)(CG, {
              icon: (0, OV.jsx)(aG, {
                item: lV
              }),
              name: (0, OV.jsx)(Pl, {
                deal: VV
              }),
              selected: GV === kV.selected,
              locked: "soldOut" === KV,
              className: jV()("GreenvilleSmugglerPocket", {
                Bought: "bought" === KV
              }),
              onSelect: () => {
                FV.select(GV)
              },
              children: [(0, OV.jsx)(xl, {
                state: KV,
                deal: VV
              }), (0, OV.jsx)(FF, {
                amount: fV,
                held: "forSale" === KV ? iV : void 0,
                inTile: !0
              })]
            }, GV)
          }))
        }), (0, OV.jsx)(Nl, {
          view: kV,
          gold: iV,
          controller: FV
        })]
      })
    }
    var bl = FV(6669);
    const hl = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Ql = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Vf(VV) {
      return VV ? `${VV.number}|${VV.street.name}` : ""
    }

    function Gf(VV) {
      let {
        address: GV,
        large: FV,
        rootRef: kV
      } = VV;
      const lV = function(VV) {
          switch (VV.kind) {
            case "junction":
              return [{
                street: VV.along,
                number: null
              }, {
                street: VV.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: VV.street,
                number: VV.number
              }, null];
            case "street":
              return [{
                street: VV.street,
                number: VV.block
              }, null]
          }
        }(GV),
        fV = FV && "plot" === GV.kind ? GV.neighbourhood : null,
        KV = (0, iV.useRef)(null),
        yV = (0, iV.useRef)(null),
        IV = (0, iV.useRef)(lV),
        XV = (0, iV.useRef)({
          large: FV,
          top: 0,
          height: 0
        }),
        MV = (0, iV.useRef)([]),
        LV = (0, iV.useRef)(null);
      (0, iV.useLayoutEffect)((() => {
        const VV = IV.current;
        if (IV.current = lV, (0, dV.e)()) return;
        const GV = [];
        if (Vf(VV[0]) !== Vf(lV[0]) && GV.push(KV.current.animate(hl, {
            duration: 180,
            easing: "ease-out"
          })), lV[1] && !VV[1] && GV.push(yV.current.animate(Ql, {
            duration: 220,
            easing: "ease-out"
          })), GV.length > 0) {
          for (const VV of MV.current) VV.cancel();
          MV.current = GV
        }
      }), [Vf(lV[0]), Vf(lV[1])]), (0, iV.useLayoutEffect)((() => {
        var VV;
        const GV = kV.current,
          iV = XV.current;
        XV.current = {
          large: FV,
          top: GV.offsetTop,
          height: GV.offsetHeight
        }, iV.large === FV || 0 === iV.height || 0 === GV.offsetHeight || (0, dV.e)() || (null === (VV = LV.current) || void 0 === VV || VV.cancel(), LV.current = GV.animate([{
          transform: `translateY(${iV.top-GV.offsetTop}px) scale(${iV.height/GV.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [FV, fV, Vf(lV[0]), Vf(lV[1])]), (0, iV.useEffect)((() => {
        const VV = kV.current,
          GV = new ResizeObserver((() => {
            XV.current = {
              ...XV.current,
              top: VV.offsetTop,
              height: VV.offsetHeight
            }
          }));
        return GV.observe(VV.parentElement), () => {
          var VV;
          GV.disconnect();
          for (const GV of MV.current) GV.cancel();
          null === (VV = LV.current) || void 0 === VV || VV.cancel()
        }
      }), [kV]);
      const [RV, eV] = lV;
      return (0, OV.jsxs)("div", {
        ref: kV,
        className: jV()("GreenvilleNavSign", {
          Large: FV
        }),
        children: [(0, OV.jsxs)(FG.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== fV && (0, OV.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: fV
          }), (0, OV.jsx)(Ff, {
            blade: RV,
            textRef: KV
          })]
        }), eV && (0, OV.jsx)(FG.e, {
          level: 3,
          ref: yV,
          className: "GreenvilleNavBlade",
          children: (0, OV.jsx)(Ff, {
            blade: eV
          })
        })]
      })
    }

    function Ff(VV) {
      let {
        blade: GV,
        textRef: FV
      } = VV;
      return (0, OV.jsxs)("span", {
        ref: FV,
        className: "GreenvilleNavBladeText",
        children: [null !== GV.number && (0, OV.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: GV.number
        }), (0, OV.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [GV.street.shortName, " ", (0, OV.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: GV.street.suffix
          })]
        })]
      })
    }
    const kf = "4rem",
      lf = `translateY(${kf}) scale(1.4)`,
      ff = [{
        transform: lf,
        opacity: 0
      }, {
        transform: lf,
        opacity: 1,
        offset: .12
      }, {
        transform: lf,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Kf = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function yf(VV) {
      var GV;
      let {
        controller: FV,
        nav: kV
      } = VV;
      (0, YV.f)(Ik, null), (0, YV.f)(Qi, null);
      const {
        t: lV
      } = (0, CV.D)(), fV = (0, gV.d)(), KV = (0, iV.useRef)(null), yV = (0, iV.useRef)(null), IV = (0, iV.useRef)(null), XV = (0, iV.useRef)(null), MV = (0, iV.useRef)(null), LV = (0, iV.useRef)(null), jV = (0, GF.i)("hiddenPlayerNames"), [eV, wV] = (0, iV.useState)(null), {
        top: oV,
        bottom: tV,
        belowToasts: qV
      } = (0, bl.J)(eV, eV, !1, !0), AV = FV.getPlace(), TV = kV.getAddress(), cV = kV.isInSewers(), pV = AV && function(VV, GV, FV, kV, iV) {
        if (kV) return {
          key: "sewers",
          name: VV("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (GV.kind) {
          case "hudTown":
            return "city" !== GV.place ? {
              key: GV.place,
              name: VV(`greenvilleGame:${GV.place}`),
              eyebrow: null
            } : "tile" === FV.kind ? {
              key: `place|${ak[FV.district]}`,
              name: ak[FV.district],
              eyebrow: null
            } : "outside" === FV.kind ? {
              key: "city|outside",
              name: VV("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const FV = Uk(VV, GV.place);
            return {
              key: `place|${FV}`,
              name: FV,
              eyebrow: null
            }
          }
          case "hudHome": {
            const FV = GV.isOwner ? VV("greenvilleGame:placeYourHouse") : VV("greenvilleGame:homePlayersHouse", {
                player: (0, gk.g)(GV.ownerName, iV)
              }),
              kV = `home|${GV.ownerName}|${GV.houseName}`;
            return null === GV.houseName ? {
              key: kV,
              name: FV,
              eyebrow: null
            } : {
              key: kV,
              name: GV.houseName,
              eyebrow: FV
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: VV("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(lV, AV, TV, cV, jV), aV = pV ? pV.key : null;
      (0, iV.useLayoutEffect)((() => {
        var VV, GV, FV, kV;
        if (null === aV) return null === (FV = XV.current) || void 0 === FV || FV.cancel(), void(null === (kV = MV.current) || void 0 === kV || kV.cancel());
        if (KV.current === aV) return;
        if (KV.current = aV, fV) return;
        const iV = (0, dV.e)();
        null === (VV = XV.current) || void 0 === VV || VV.cancel(), XV.current = yV.current.animate(iV ? Kf : ff, {
          duration: iV ? 400 : 2200
        }), null === (GV = MV.current) || void 0 === GV || GV.cancel(), !iV && IV.current && (MV.current = IV.current.animate(function(VV) {
          const GV = `0 calc(${kf} + ${(1.4-1)*VV}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: GV,
            offset: .12
          }, {
            translate: GV,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(yV.current.offsetHeight), {
          duration: 2200
        }))
      }), [aV]), (0, iV.useLayoutEffect)((() => () => {
        var VV, GV;
        null === (VV = XV.current) || void 0 === VV || VV.cancel(), null === (GV = MV.current) || void 0 === GV || GV.cancel(), RV.q.set(null)
      }), []);
      const BV = eV && tV;
      if ((0, iV.useLayoutEffect)((() => {
          RV.q.set(BV)
        }), [BV]), !AV) return null;
      let mV = "outside" === TV.kind || cV ? null : TV;
      return !pV || "plot" !== TV.kind && "tile" !== TV.kind ? pV && mV && (null === (GV = LV.current) || void 0 === GV ? void 0 : GV.key) === pV.key && (mV = LV.current.address) : LV.current = {
        key: pV.key,
        address: TV
      }, (0, OV.jsxs)("div", {
        ref: wV,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === oV ? void 0 : `${oV}px`,
          "--greenville-toasts-clearance": null === qV ? void 0 : `${qV}px`
        },
        children: [pV && (0, OV.jsx)(If, {
          title: pV,
          tagRef: yV,
          job: cV || "hudJob" !== AV.kind ? null : AV,
          home: cV || "hudHome" !== AV.kind ? null : AV,
          sewers: cV
        }), mV && (0, OV.jsx)(Gf, {
          address: mV,
          large: !pV,
          rootRef: IV
        })]
      })
    }

    function If(VV) {
      let {
        title: GV,
        tagRef: FV,
        job: kV,
        home: iV,
        sewers: lV
      } = VV;
      return (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        ref: FV,
        className: jV()("GreenvillePlaceTag", {
          Sewers: lV
        }),
        role: "status",
        children: [null !== GV.eyebrow && (0, OV.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: GV.eyebrow
        }), (0, OV.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: GV.name
        }), kV && (0, OV.jsx)(df, {
          job: kV
        }), iV && (0, OV.jsx)(Mf, {
          home: iV
        })]
      })
    }

    function df(VV) {
      let {
        job: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)(), {
        level: kV,
        expInto: iV,
        expNeeded: lV
      } = GV, fV = 0 === lV;
      return (0, OV.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, OV.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, OV.jsx)(eV.e, {
            itemName: Dk[GV.job],
            amount: 0
          })
        }), (0, OV.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: FV("greenvilleGame:levelShort", {
            level: kV
          })
        }), (0, OV.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": fV ? 100 : Math.round(iV / lV * 100),
          children: (0, OV.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${fV?1:Math.min(1,iV/lV)})`
            }
          })
        }), !fV && (0, OV.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, VG.f)(iV), "/", (0, VG.f)(lV)]
        }), fV && (0, OV.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: FV("greenvilleGame:levelMax")
        }), null !== GV.status && (0, OV.jsx)(Xf, {
          status: GV.status
        })]
      })
    }

    function Xf(VV) {
      let {
        status: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      switch (GV.kind) {
        case "hudTier":
          return (0, OV.jsxs)("span", {
            className: jV()("GreenvillePlaceChip", {
              Locked: GV.locked
            }),
            children: [GV.locked && (0, OV.jsx)(OG.e, {
              name: "lock"
            }), FV(`greenvilleGame:${GV.tierKey}`)]
          });
        case "hudBay":
          return (0, OV.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [FV("greenvilleGame:demolitionBayObject", {
              material: FV(`greenvilleGame:${GV.materialKey}`),
              object: FV(`greenvilleGame:${GV.objectKey}`)
            }), (0, OV.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, OV.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${GV.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, OV.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: FV("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, OV.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: FV("greenvilleGame:farmGoldenChance", {
              percent: GV.goldenPercent
            })
          })
      }
    }

    function Mf(VV) {
      let {
        home: GV
      } = VV;
      const {
        t: FV
      } = (0, CV.D)();
      return GV.pvp || GV.parkour || !GV.visitorsAllowed ? (0, OV.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [GV.pvp && (0, OV.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: FV("greenvilleGame:houseChipPvp")
        }), GV.parkour && (0, OV.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: FV("greenvilleGame:houseChipParkour")
        }), !GV.visitorsAllowed && (0, OV.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, OV.jsx)(OG.e, {
            name: "lock"
          }), FV("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Lf = "greenvilleTutorialView",
      jf = "target",
      Rf = "home",
      ef = LG.b + 1e4,
      gf = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Yf(VV) {
      return null === VV ? "" : "jobs" === VV.kind ? VV.kind : `${VV.owner}|${VV.lineKey}|${VV.action}`
    }
    class wf {
      constructor(VV, GV, FV, kV, iV) {
        this.markers = VV, this.wX = GV, this.send = FV, this.celebrate = kV, this.nav = iV, this.view = gf, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = VV => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: VV
          })
        }, this.skip = VV => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: VV
          })
        }, this.Rj = VV => {
          const GV = this.view.picker;
          null === GV || GV.movingIn || VV === this.getLatestHouse() || (this.tries.push(VV), this.set({
            ...this.view,
            picker: {
              ...GV,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const VV = this.view.picker;
          null === VV || VV.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ef), this.set({
            ...this.view,
            picker: {
              ...VV,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const VV = this.view.picker;
          null !== VV && this.set({
            ...this.view,
            picker: {
              ...VV,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const VV = this.view.picker;
          null !== VV && void 0 !== VV && VV.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...VV,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new RG(((VV, GV) => {
          FV({
            tutorialAction: "try",
            tutorialHouse: VV,
            greenvilleHouseTryRequestId: GV
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      WX(VV) {
        switch (VV[0]) {
          case "tutCard": {
            const [, GV, FV, kV, iV, lV, fV, KV, yV] = VV;
            this.setCard({
              kind: "step",
              owner: GV,
              lineKey: FV,
              byDevice: kV,
              count: iV,
              goal: lV,
              action: fV,
              target: KV && {
                x: KV[0],
                y: KV[1],
                z: KV[2],
                labelKey: KV[3]
              },
              skippable: yV
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: VV[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var GV;
            const [, FV, kV, iV] = VV, lV = this.view.picker;
            null !== iV && this.tries.takeAnswer(iV), this.confirmedHouse = kV, this.set({
              ...this.view,
              picker: {
                houses: FV.map((VV => {
                  let [GV, FV, kV] = VV;
                  return {
                    schemName: GV,
                    icon: FV,
                    titleKey: kV
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (GV = null === lV || void 0 === lV ? void 0 : lV.movingIn) && void 0 !== GV && GV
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
            this.celebrate(VV[1], VV[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: VV[1]
            })
        }
      }
      getTarget() {
        const VV = this.view.card;
        return "step" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const VV = this.nav.getHomeGate(),
          GV = this.getTarget();
        return null === VV || GV && Math.hypot(GV.x - VV[0], GV.z - VV[1]) < 12 ? null : VV
      }
      frame(VV, GV) {
        if (this.markers.setRender(VV), !this.markers.hasMarkers()) return;
        const FV = this.getTarget();
        FV && this.markers.update(jf, FV.x, FV.y + 1, FV.z, GV);
        const kV = GV && this.getShownHome();
        kV && this.markers.update(Rf, kV[0], 2, kV[1], GV)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(VV) {
        Yf(VV) !== Yf(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: VV
        });
        const GV = this.getTarget();
        this.nav.setGoal(GV && {
          x: GV.x,
          z: GV.z
        })
      }
      set(VV) {
        this.view = VV, this.wX(VV)
      }
      press(VV) {
        const GV = JSON.stringify(VV);
        this.pressed.has(GV) || (this.pressed.set(GV, setTimeout((() => {
          this.pressed.delete(GV)
        }), 3e3)), this.send(VV))
      }
      forgetPresses() {
        for (const VV of this.pressed.values()) clearTimeout(VV);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var VV;
        return null !== (VV = this.tries.getPending().at(-1)) && void 0 !== VV ? VV : this.confirmedHouse
      }
    }
    const of = "GreenvilleHousePickerTitle";

    function Of() {}

    function tf(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(Lf, null);
      const FV = GV.getView().picker;
      return (0, OV.jsx)(cG.d, {
        show: null !== FV,
        forcePointerUnlock: null !== FV,
        close: Of,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== FV && (0, OV.jsx)(qf, {
          picker: FV,
          controller: GV
        })
      })
    }

    function qf(VV) {
      let {
        picker: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, CV.D)();
      return (0, OV.jsxs)(FG.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": of,
        children: [(0, OV.jsx)("h2", {
          id: of,
          className: "GreenvilleHousePickerTitle",
          children: kV("greenvilleGame:tutPickerTitle")
        }), (0, OV.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: GV.houses.map((VV => {
            let {
              schemName: iV,
              icon: lV,
              titleKey: fV
            } = VV;
            const KV = iV === GV.selected;
            return (0, OV.jsxs)("button", {
              type: "button",
              className: jV()("GreenvilleHousePickerHouse", {
                Selected: KV
              }),
              "aria-pressed": KV,
              disabled: GV.movingIn,
              "data-pad-default-focus": KV || void 0,
              onClick: () => {
                FV.Rj(iV)
              },
              children: [(0, OV.jsx)("img", {
                src: `/textures/games/greenville/${lV}`,
                alt: "",
                draggable: !1
              }), (0, OV.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: kV(`greenvilleGame:${fV}`)
              })]
            }, iV)
          }))
        }), (0, OV.jsx)(tG.h, {
          className: "GreenvilleHousePickerMoveIn",
          loading: GV.movingIn,
          onClick: FV.moveIn,
          children: kV("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Af = FV(65357),
      Tf = FV(2208),
      pf = FV(3075),
      af = FV(6646);

    function Bf(VV, GV, FV, kV, lV) {
      const fV = lV ? null : kV,
        {
          isTouchScreen: KV
        } = (0, mV.l)(["isTouchScreen"]),
        yV = (0, gV.d)(),
        IV = (0, iV.useRef)(1 / 0),
        dV = GV => () => performance.now() >= IV.current && !(0, Tf.n)() && null === VV.getView().picker && (GV(), !0),
        XV = !KV && !yV && (null !== FV || null !== fV),
        MV = (0, af.c)("hudCard", XV ? {
          yes: FV && dV(FV),
          no: fV && dV(fV)
        } : null);
      return (0, iV.useLayoutEffect)((() => {
        IV.current = MV ? performance.now() + pf.q : 1 / 0
      }), [MV, GV]), MV
    }

    function mf(VV) {
      let {
        keyCode: GV
      } = VV;
      return (0, OV.jsx)(DV.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: GV,
        padHidesKey: !0
      })
    }
    const Df = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Cf = new ek.b;

    function Uf() {
      const [VV, GV] = (0, iV.useState)(null);
      return (0, iV.useLayoutEffect)((() => VV ? Cf.claim(VV) : void 0), [VV]), (0, OV.jsx)("div", {
        ref: GV,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Jf(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(Lf, null);
      const FV = (0, Rk.g)(jk.v),
        kV = (0, RV.t)("topCentre"),
        lV = (0, ek.f)(Cf),
        fV = FV ? lV : kV,
        [KV] = (0, iV.useState)((() => {
          const VV = document.createElement("div");
          return VV.style.display = "contents", VV
        }));
      (0, iV.useLayoutEffect)((() => {
        if (fV) return fV.append(KV), () => {
          KV.remove()
        }
      }), [fV, KV]);
      const yV = GV.getView().card;
      return fV && (0, BV.createPortal)((0, OV.jsxs)(OV.Fragment, {
        children: ["step" === (null === yV || void 0 === yV ? void 0 : yV.kind) && (0, OV.jsx)(Ef, {
          card: yV,
          controller: GV,
          wide: !FV
        }), "jobs" === (null === yV || void 0 === yV ? void 0 : yV.kind) && (0, OV.jsx)(uf, {
          card: yV,
          controller: GV,
          wide: !FV
        })]
      }), KV)
    }

    function Ef(VV) {
      let {
        card: GV,
        controller: FV,
        wide: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), {
        isTouchScreen: lV
      } = (0, mV.l)(["isTouchScreen"]), fV = iV(`greenvilleGame:${GV.lineKey}${GV.byDevice&&lV?"Touch":""}`, {
        count: (0, VG.f)(GV.count),
        goal: (0, VG.f)(GV.goal),
        target: GV.target && iV(GV.target.labelKey)
      }), KV = GV.goal > 0, yV = GV.skippable ? () => {
        FV.skip(GV.owner)
      } : null, IV = Zf(), dV = Bf(FV, Yf(GV), "go" === GV.action ? FV.go : null, yV, IV.compact), XV = "go" === GV.action && (0, OV.jsxs)(tG.h, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: FV.go,
        children: [iV("greenvilleGame:tutGo"), dV && (0, OV.jsx)(mf, {
          keyCode: "KeyY"
        })]
      });
      return (0, OV.jsx)(Wf, {
        wide: kV,
        fold: IV,
        heading: (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: fV
          }), KV && (0, OV.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, VG.f)(Math.min(GV.count, GV.goal)), "/", (0, VG.f)(GV.goal)]
          })]
        }),
        compactAction: XV,
        body: KV && (0, OV.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, OV.jsx)("span", {
            style: {
              width: `${Math.min(100,100*GV.count/GV.goal)}%`
            }
          })
        }),
        actions: (XV || yV) && (0, OV.jsxs)(OV.Fragment, {
          children: [XV, yV && (0, OV.jsx)(rf, {
            owner: GV.owner,
            skip: yV,
            showKey: dV
          })]
        })
      })
    }

    function uf(VV) {
      let {
        card: GV,
        controller: FV,
        wide: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)(), lV = () => {
        FV.skip("guide")
      }, fV = Zf(), KV = Bf(FV, Yf(GV), null, lV, fV.compact);
      return (0, OV.jsx)(Wf, {
        wide: kV,
        fold: fV,
        jobs: !0,
        heading: (0, OV.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: iV("greenvilleGame:tutJobsTitle")
        }),
        body: (0, OV.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: GV.places.map((VV => (0, OV.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, OV.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, OV.jsx)(eV.e, {
                itemName: Dk[Df[VV]],
                amount: 0
              })
            }), (0, OV.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Uk(iV, VV)
            }), (0, OV.jsx)(tG.h, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                FV.goTo(VV)
              },
              children: iV("greenvilleGame:tutGo")
            })]
          }, VV)))
        }),
        actions: (0, OV.jsx)(rf, {
          owner: "guide",
          skip: lV,
          showKey: KV
        })
      })
    }

    function rf(VV) {
      let {
        owner: GV,
        skip: FV,
        showKey: kV
      } = VV;
      const {
        t: iV
      } = (0, CV.D)();
      return (0, OV.jsxs)(tG.e, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: FV,
        children: [iV("guide" === GV ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), kV && (0, OV.jsx)(mf, {
          keyCode: "KeyX"
        })]
      })
    }

    function Zf() {
      const VV = (0, Af.f)(),
        [GV, FV] = (0, iV.useState)(!1);
      return {
        phone: VV,
        expanded: GV,
        setExpanded: FV,
        compact: VV && !GV
      }
    }

    function Wf(VV) {
      let {
        wide: GV,
        fold: {
          phone: FV,
          expanded: kV,
          setExpanded: iV,
          compact: lV
        },
        jobs: fV = !1,
        heading: KV,
        compactAction: yV,
        body: IV,
        actions: dV
      } = VV;
      return (0, OV.jsxs)(FG.e, {
        level: 3,
        surface: "hud",
        className: jV()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: GV,
          Jobs: fV,
          Compact: lV
        }),
        children: [(0, OV.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, OV.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [FV && (0, OV.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": kV,
              ...(0, Tl.i)((() => {
                iV(!kV)
              }), "pointerup"),
              children: [KV, (0, OV.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: kV ? "\u25b4" : "\u25be"
              })]
            }), !FV && KV, lV && yV]
          }), !lV && IV]
        }), !lV && dV && (0, OV.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: dV
        })]
      })
    }

    function vf(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(Lf, null), (0, YV.f)(Vl, null);
      const {
        isTouchScreen: FV
      } = (0, mV.l)(["isTouchScreen"]), {
        t: kV
      } = (0, CV.D)(), iV = GV.getTarget(), lV = GV.getShownHome();
      return null === iV && null === lV ? null : (0, OV.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== iV && (0, OV.jsx)(ei, {
          bind: GV.markers.bindMarker(jf),
          look: "house",
          label: kV(iV.labelKey),
          extra: FV && (0, OV.jsx)(OG.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, OV.jsx)(OG.e, {
            name: "flag"
          })
        }), null !== lV && (0, OV.jsx)(ei, {
          bind: GV.markers.bindMarker(Rf),
          look: "house",
          label: kV("greenvilleGame:tutMarkHome"),
          children: (0, OV.jsx)(OG.e, {
            name: "house"
          })
        })]
      })
    }
    var Sf = FV(65721),
      Pf = FV(65727);
    class Hf {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.muffle = FV, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), VV.preloadSounds(["thunderRain"])
      }
      strike(VV, GV, FV) {
        const kV = this.api.getCameraPosition(),
          iV = Math.hypot(kV[0] - VV, kV[2] - GV);
        if (iV > 160) return;
        if ("underground" !== this.muffle()) {
          var lV;
          const VV = .55 * (1 - .6 * iV / 160) * (FV ? .35 : 1);
          null === (lV = this.flashAnimation) || void 0 === lV || lV.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: VV,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const fV = setTimeout((() => {
          this.thunders.delete(fV), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - iV / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), iV / 60 * 1e3);
        this.thunders.add(fV)
      }
      dispose() {
        var VV;
        null === (VV = this.flashAnimation) || void 0 === VV || VV.cancel(), this.flash.remove();
        for (const GV of this.thunders) clearTimeout(GV);
        this.thunders.clear()
      }
    }
    const nf = {
        rain: {
          style: Pf.d,
          rate: .6
        },
        storm: {
          style: Pf.d,
          rate: 1
        },
        snow: {
          style: {
            ...Pf.f,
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
      xf = "greenvilleWeatherView";
    class sf {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.name = FV, this.sound = null, VV.preloadSounds([FV])
      }
      set(VV, GV) {
        0 === VV ? this.stop() : this.sound ? this.sound.setRelativeVolume(VV).setMuffle(GV) : this.sound = this.api.playSound(this.localPlayerId, this.name, VV, 1, void 0, !0).setMuffle(GV)
      }
      stop() {
        var VV;
        null === (VV = this.sound) || void 0 === VV || VV.stop(), this.sound = null
      }
    }
    class Nf {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.publishWeather = FV, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Hf(VV, GV, (() => this.muffle())), this.rain = new sf(VV, GV, "rainLoop"), this.roofPatter = new sf(VV, GV, "rainOnRoofLoop"), VV.prepareSoundMuffle("underground")
      }
      WX(VV) {
        if ("weather" === VV[0]) this.weather = VV[1], this.publishWeather(this.weather);
        else if ("lightning" === VV[0]) {
          var GV, FV;
          this.lightning.strike(VV[1], VV[2], null !== (GV = null === (FV = this.precipitation) || void 0 === FV ? void 0 : FV.isRoofed()) && void 0 !== GV && GV)
        } else this.inCabin = VV[1]
      }
      getWeather() {
        return this.weather
      }
      frame(VV, GV) {
        this.inSewers = GV;
        const FV = performance.now(),
          kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250);
        if (this.lastMs = FV, this.shown !== this.weather && 0 === this.strength) {
          var iV, lV;
          this.shown = this.weather;
          const VV = null === (iV = nf[this.shown]) || void 0 === iV ? void 0 : iV.style;
          var fV;
          if (VV && VV !== (null === (lV = this.precipitation) || void 0 === lV ? void 0 : lV.style)) null === (fV = this.precipitation) || void 0 === fV || fV.dispose(), this.precipitation = new Sf.c(this.api, VV)
        }
        const KV = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = KV > this.strength ? Math.min(KV, this.strength + kV / 2e4) : Math.max(KV, this.strength - kV / 2e4);
        const yV = nf[this.shown];
        yV && this.precipitation.onAfterRender(VV, this.strength * yV.rate);
        const IV = (null === yV || void 0 === yV ? void 0 : yV.style) === Pf.d ? this.strength * yV.rate : 0;
        this.rain.set(.35 * IV, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * IV : 0, null)
      }
      dispose() {
        var VV;
        null === (VV = this.precipitation) || void 0 === VV || VV.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const zf = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      bf = {
        clear: zf,
        rain: {
          ...zf,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...zf,
          deliveryGold: 1.5
        },
        snow: {
          ...zf,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...zf,
          smugglerPrice: .75
        }
      },
      hf = {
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

    function Qf(VV) {
      let {
        controller: GV
      } = VV;
      (0, YV.f)(xf, null);
      const {
        t: FV
      } = (0, CV.D)(), kV = GV ? GV.getWeather() : "clear";
      if ("clear" === kV) return null;
      const {
        modifier: iV,
        icon: lV,
        nameKey: fV,
        perkKey: KV,
        perk: yV
      } = hf[kV], IV = FV(KV, {
        percent: Math.round(100 * Math.abs(bf[kV][yV] - 1))
      });
      return (0, OV.jsx)(RV.f, {
        placement: "statBars",
        children: (0, OV.jsxs)("div", {
          className: jV()("GreenvilleWeatherChip", iV),
          role: "img",
          "aria-label": `${FV(fV)}: ${IV}`,
          children: [(0, OV.jsx)(OG.e, {
            name: lV,
            className: "GreenvilleWeatherChipIcon"
          }), (0, OV.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: IV
          })]
        })
      })
    }
    const VK = function(VV, GV, FV, kV) {
      let dV, {
        localPlayerId: LV
      } = kV;
      const jV = new vk((VV => {
          lV.i.wX(Wk, VV)
        })),
        RV = new MV((VV => {
          lV.i.wX(XV, VV)
        }), jV.holdFor),
        eV = {
          onGain: () => {
            dV.playSound(LV, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (VV, GV) => {
            dV.playSound(LV, "pickUp", .3, 1 + .5 * VV / Math.max(1, GV - 1))
          }
        },
        gV = [],
        YV = {
          open: VV => {
            for (const GV of gV) GV !== VV && GV.onMenuClosed();
            (0, yV.C)()
          },
          close: yV.m,
          dismiss: yV.o
        },
        wV = new OF((VV => {
          lV.i.wX(wF, VV)
        }), YV, ((VV, GV) => {
          dV.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: VV,
            greenvilleOreSellRequestId: GV
          })
        })),
        oV = new oG((VV => {
          lV.i.wX(YG, VV)
        }), YV, ((VV, GV) => {
          dV.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: VV,
            greenvilleDemolitionPickRequestId: GV
          })
        })),
        OV = new SG((VV => {
          lV.i.wX(WG, VV)
        }), YV, ((VV, GV) => {
          dV.sendMessageToServer("greenvilleGaragePick", {
            garageCar: VV,
            greenvilleGaragePickRequestId: GV
          })
        })),
        tV = new hk((VV => {
          lV.i.wX(Nk, VV)
        })),
        qV = new Xk((VV => {
          lV.i.wX(Ik, VV)
        }), (VV => {
          lV.i.wX(dk, VV)
        })),
        AV = new kl(function(VV) {
          return "profIsland" === VV ? ml : Bl
        }(FV), (VV => {
          lV.i.wX(Qi, VV)
        }), (VV => {
          lV.i.wX(Vl, VV)
        }), (VV => {
          lV.i.wX(Gl, VV)
        })),
        TV = new ti((VV => {
          lV.i.wX(oi, VV)
        }), YV, AV);
      let cV = null,
        pV = null,
        aV = null,
        BV = null;
      const mV = new QG((VV => {
          lV.i.wX(bG, VV)
        }), (VV => {
          lV.i.wX(hG, VV)
        }), YV, (VV => {
          dV.sendMessageToServer("greenvilleLumberAction", VV)
        })),
        DV = new vF((VV => {
          lV.i.wX(rF, VV)
        }), (VV => {
          lV.i.wX(ZF, VV)
        }), YV, (VV => {
          dV.sendMessageToServer("greenvilleFarmAction", VV)
        })),
        CV = new Wl((VV => {
          lV.i.wX(rl, VV)
        }), YV, ((VV, GV, FV) => {
          dV.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: VV,
            smugglerSlot: GV,
            greenvilleSmuggleRequestId: FV
          })
        }), (() => {
          (0, fV.d)(dV, LV)
        }));
      gV.push(wV, oV, OV, mV, DV, CV, TV);
      let UV = null,
        JV = null,
        EV = null;
      return {
        onCreate: VV => {
          dV = VV, AV.start(VV), cV = new wi(tV), pV = new Xi(VV, tV), BV = FV ? null : new Nf(VV, LV, (VV => {
            lV.i.wX(xf, VV)
          })), aV = new wf(new IV.b(Yi, "greenvilleGame:marketDistance"), (VV => {
            lV.i.wX(Lf, VV)
          }), (GV => {
            VV.sendMessageToServer("greenvilleTutorialAction", GV)
          }), jV.celebrate, AV), UV = (0, yV.Q)((0, iV.createElement)(iV.Fragment, null, (0, iV.createElement)(yf, {
            controller: qV,
            nav: AV
          }), (0, iV.createElement)(zV, {
            controller: RV
          }), (0, iV.createElement)(nk, {
            controller: jV
          }), (0, iV.createElement)(ji, {
            market: tV,
            markers: cV
          }), (0, iV.createElement)(vf, {
            controller: aV
          }), (0, iV.createElement)(tf, {
            controller: aV
          }), (0, iV.createElement)(Gi, {
            controller: tV
          }), (0, iV.createElement)(Jf, {
            controller: aV
          }), (0, iV.createElement)(Ul, {
            controller: qV
          }), (0, iV.createElement)(Qf, {
            controller: BV
          }), (0, iV.createElement)(Jk, {
            controller: qV
          }, (0, iV.createElement)(Uf), (0, iV.createElement)(cl, {
            controller: AV,
            onOpen: TV.open
          }), (0, iV.createElement)(dG, {
            sounds: eV
          }), (0, iV.createElement)(yk, {
            controller: DV
          }), (0, iV.createElement)(ki, {
            controller: tV
          }), (0, iV.createElement)(YF, {
            controller: mV
          })), (0, iV.createElement)(El, {
            controller: qV
          })), {
            content: (0, iV.createElement)(iV.Fragment, null, (0, iV.createElement)(TF, {
              controller: wV
            }), (0, iV.createElement)(ZG, {
              controller: oV
            }), (0, iV.createElement)(nG, {
              controller: OV
            }), (0, iV.createElement)(gF, {
              controller: mV
            }), (0, iV.createElement)(fk, {
              controller: DV
            }), (0, iV.createElement)(zl, {
              controller: CV
            }), (0, iV.createElement)(ql, {
              controller: TV,
              nav: AV
            })),
            onClose: () => {
              for (const VV of gV) VV.onMenuClosed()
            }
          }), JV = (0, yV.M)(TV.open), EV = (0, KV.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: TV.open
          })
        },
        onClose: () => {
          var VV;
          UV(), JV(), EV(), AV.dispose(), jV.dispose(), RV.dispose(), wV.dropPresses(), oV.dropPresses(), OV.dropPresses(), cV.waypoints.dispose(), pV.dispose(), mV.dropPresses(), DV.dropPresses(), aV.dispose(), CV.dropPresses(), null === (VV = BV) || void 0 === VV || VV.dispose()
        },
        onAfterRender: (VV, GV) => {
          var FV;
          const kV = dV.getPositionView(LV);
          cV.frame(GV, kV), pV.frame(), aV.frame(GV, kV), AV.frame(GV, kV, dV.isLocalPlayerInVehicle()), null === (FV = BV) || void 0 === FV || FV.frame(GV.cameraPosition, AV.isInSewers())
        },
        onReceivedMessageFromServer: (VV, GV) => {
          "greenvilleBackpack" === VV ? RV.WX(GV) : "greenvilleOreBuyer" === VV ? wV.WX(GV) : "greenvilleLumberMill" === VV ? mV.WX(GV) : "greenvilleDemolition" === VV ? oV.WX(GV) : "greenvilleGarage" === VV ? OV.WX(GV) : "greenvilleFarmBoard" === VV ? DV.WX(GV) : "greenvilleSmuggler" === VV ? CV.WX(GV) : "greenvilleMarket" === VV ? tV.WX(GV) : "greenvilleHud" === VV ? qV.WX(GV) : "greenvilleLevelUp" === VV ? jV.WX(GV) : "greenvillePlots" === VV ? AV.WX(GV) : "greenvilleMapMarkers" === VV ? AV.receiveMarkers(GV) : "greenvilleTutorial" === VV ? aV.WX(GV) : "greenvilleWeather" === VV && BV.WX(GV)
        }
      }
    }
  },
  65188: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => KV,
      j: () => iV
    });
    const kV = 1 / .6;

    function iV(VV, GV, FV) {
      return {
        at: VV,
        colours: [GV, FV],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const lV = {
      kind: "smokePuff"
    };

    function fV(VV) {
      const [
        [GV, FV, kV],
        [iV, lV, fV]
      ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
        minColor: [GV, FV, kV, KV],
        maxColor: [iV, lV, fV, yV]
      }, dV = [{
        timeFraction: 0,
        ...IV
      }];
      return VV.hold && dV.push({
        timeFraction: VV.hold,
        ...IV
      }), dV.push({
        timeFraction: 1,
        minColor: [GV, FV, kV, 0],
        maxColor: [iV, lV, fV, 0]
      }), dV
    }
    class KV {
      constructor(VV, GV, FV) {
        this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(VV, GV, FV) {
        var kV;
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FV === this.lastFrame) return !1;
        if (this.lastFrame = FV, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
        return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
      }
      make(VV, GV, FV) {
        if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
        const iV = VV.createParticles(function(VV, GV) {
          var FV, iV;
          return {
            texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
            capacity: GV,
            minLifeTime: VV.life[0] / kV,
            maxLifeTime: VV.life[1] / kV,
            minEmitPower: VV.power[0] * kV,
            maxEmitPower: VV.power[1] * kV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * kV * kV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
              let {
                at: GV,
                colours: [
                  [FV, kV, iV],
                  [lV, fV, KV]
                ],
                alpha: yV
              } = VV;
              return {
                timeFraction: GV,
                minColor: [FV, kV, iV, yV],
                maxColor: [lV, fV, KV, yV]
              }
            }))) : fV(VV),
            blendMode: VV.blendMode,
            shrinkFrom: VV.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: GV,
          half: this.half
        });
        return iV.isLive() ? (this.retryFrames = 0, this.particles = iV, iV) : (iV.dispose(), this.failedFrame = FV, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65721: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(116);
    class iV {
      constructor(VV, GV) {
        this.api = VV, this.style = GV, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kV.isMobile)() ? GV.touch : GV.desktop;
        const {
          half: FV,
          low: iV,
          high: lV
        } = GV.box;
        this.boxHalfExtents = [FV, (lV - iV) / 2, FV]
      }
      onAfterRender(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FV = performance.now(),
          kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250) / 1e3;
        this.lastMs = FV;
        const {
          half: iV,
          low: lV,
          high: fV
        } = this.style.box, KV = Math.hypot(VV[0] - this.last[0], VV[1] - this.last[1], VV[2] - this.last[2]) > iV;
        if (this.last[0] = VV[0], this.last[1] = VV[1], this.last[2] = VV[2], KV && this.dispose(), (KV || FV >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = FV + 250, this.roofed = this.hasRoof(VV)), !this.api.particlesEnabled()) return void this.dispose();
        const yV = this.tier.perS * GV;
        if (this.roofed || yV <= 0) return void(this.budget = 0);
        const IV = this.at;
        let dV;
        IV[0] = VV[0], IV[1] = VV[1] + (lV + fV) / 2, IV[2] = VV[2], this.system ? (this.budget = Math.min(this.budget + yV * kV, yV / 4), dV = Math.floor(this.budget), this.budget -= dV) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: IV,
          half: this.boxHalfExtents
        }), dV = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), dV > 0 && (this.system.moveTo(IV, this.boxHalfExtents), this.system.emit(dV))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var VV;
        null === (VV = this.system) || void 0 === VV || VV.dispose(), this.system = null
      }
      hasRoof(VV) {
        let [GV, FV, kV] = VV;
        const iV = Math.floor(GV),
          lV = Math.floor(kV);
        let fV = 0;
        for (let KV = Math.floor(FV) + 1; KV <= Math.floor(FV) + this.style.box.high; KV++)
          if (fV = this.api.isSolidToPlayerBlockId(this.api.getBlockId(iV, KV, lV)) ? fV + 1 : 0, fV >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65657: (VV, GV, FV) => {
    function kV(VV) {
      return document.querySelector(`.HotBar [data-inven-idx="${VV}"]`)
    }
    FV.d(GV, {
      e: () => kV
    })
  },
  65727: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      f: () => yV
    });
    var kV = FV(3972),
      iV = FV(65188);

    function lV(VV, GV, FV, kV) {
      let [iV, lV, fV] = VV;
      return [{
        timeFraction: 0,
        minColor: [iV, lV, fV, 0]
      }, {
        timeFraction: FV,
        minColor: [iV, lV, fV, GV]
      }, {
        timeFraction: kV,
        minColor: [iV, lV, fV, GV]
      }, {
        timeFraction: 1,
        minColor: [iV, lV, fV, 0]
      }]
    }
    const fV = [8, 12],
      KV = .3,
      yV = {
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
          minLifeTime: fV[0] / iV.d,
          maxLifeTime: fV[1] / iV.d,
          minEmitPower: 1.1 * iV.d * .8,
          maxEmitPower: 1.1 * iV.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KV, -1, KV],
          colorGradients: lV([245, 250, 255], .9, .12, .85),
          blendMode: kV.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      IV = [.9, 1.2],
      dV = [.04, .1],
      XV = {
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
          minLifeTime: IV[0] / iV.d,
          maxLifeTime: IV[1] / iV.d,
          minEmitPower: 14 * iV.d * .9,
          maxEmitPower: 14 * iV.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [dV[0], -1, dV[0]],
          dir2: [dV[1], -1, dV[1]],
          colorGradients: lV([190, 210, 235], .6, .08, .9),
          blendMode: kV.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65357: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      f: () => KV,
      i: () => fV
    });
    var kV = FV(1199);
    const iV = "(max-height: 420px), (max-width: 650px)";

    function lV() {
      return (0, kV.c)(iV)
    }

    function fV(VV) {
      return (0, kV.j)(iV, VV)
    }

    function KV() {
      return (0, kV.f)(iV)
    }
  },
  65374: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => lV
    });
    const kV = new WeakMap;

    function iV(VV) {
      let GV = kV.get(VV);
      return GV || (GV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, kV.set(VV, GV)), GV
    }

    function lV(VV, GV) {
      const FV = iV(VV);
      FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
    }

    function fV(VV, GV, FV) {
      const kV = iV(VV);
      kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
    }
  },
  43292: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => fV
    });
    var kV = FV(9799);
    const iV = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      lV = [150, 150, 150],
      fV = -2147483648;
    class KV {
      constructor(VV) {
        this.averages = VV, this.byId = new Map
      }
      get(VV) {
        var GV, FV, fV, KV, yV;
        const IV = this.byId.get(VV);
        if (void 0 !== IV) return IV;
        const dV = null !== (GV = null === (FV = kV.l[VV]) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : "",
          XV = dV.split("|")[0],
          MV = null !== (fV = this.averages[dV]) && void 0 !== fV ? fV : this.averages[XV],
          LV = null !== (KV = null !== (yV = null === MV || void 0 === MV ? void 0 : MV[0]) && void 0 !== yV ? yV : iV[XV]) && void 0 !== KV ? KV : 0 === (null === MV || void 0 === MV ? void 0 : MV.length) ? null : lV;
        return this.byId.set(VV, LV), LV
      }
      getDrawnIds() {
        const VV = new Uint8Array(65536);
        for (let GV = 1; GV < 65536; GV++) void 0 !== kV.l[GV] && null !== this.get(GV) && (VV[GV] = 1);
        return VV
      }
      drawPixel(VV, GV, FV, kV, iV, lV) {
        const KV = function(VV, GV, FV) {
            const kV = VV - GV + (VV - FV);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kV))
          }(kV, iV === fV ? kV : iV, lV === fV ? kV : lV),
          yV = this.get(FV);
        VV[GV] = yV[0] * KV, VV[GV + 1] = yV[1] * KV, VV[GV + 2] = yV[2] * KV, VV[GV + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);