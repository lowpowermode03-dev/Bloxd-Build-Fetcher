export const id = 22;
export const ids = [22];
export const modules = {
  43388: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      d: () => cU,
      g: () => XU
    });
    var EU = aU(76);

    function cU(UU) {
      return HU(UU, sU)
    }

    function XU(UU) {
      return HU(UU, hU)
    }

    function dU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function HU(UU, pU) {
      const [, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (0 === UU) return;
        const EU = window.setInterval((() => {
          const EU = pU(UU);
          aU((pU => (null === pU || void 0 === pU ? void 0 : pU.endsAt) === UU && pU.value === EU ? pU : {
            endsAt: UU,
            value: EU
          }))
        }), 250);
        return () => {
          window.clearInterval(EU)
        }
      }), [UU, pU]), pU(UU)
    }

    function sU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function hU(UU) {
      return Math.max(0, Math.ceil(sU(UU)))
    }
  },
  43417: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    const EU = [{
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

    function cU(UU, pU, aU) {
      const cU = Math.abs(UU - pU),
        XU = Date.now() - aU;
      for (const dU of EU)
        if (UU < dU.maxDist) return cU >= dU.hardUpdateDist || XU > dU.timeBetweenSoftChecks && cU >= dU.softUpdateDist;
      return !1
    }
  },
  44279: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(44283);
    async function cU() {
      const {
        averageColors: UU
      } = await aU.e(9).then((() => aU(40599)));
      return new EU.c(UU)
    }
  },
  67058: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU
    });
    var EU = aU(43417),
      cU = aU(1609),
      XU = aU(1628),
      dU = aU(66812),
      HU = aU(67066);
    class sU {
      constructor(UU, pU) {
        var aU;
        this.classes = UU, this.distanceKey = pU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.gM = !1, this.mV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mV), null === (aU = window.visualViewport) || void 0 === aU || aU.addEventListener("resize", this.mV)
      }
      bindMarker(UU) {
        const pU = this.refs.get(UU);
        if (pU) return pU;
        const aU = pU => {
          var EU;
          null === (EU = this.markers.get(UU)) || void 0 === EU || EU.stopObserving(), this.markers.delete(UU), pU && !this.gM ? (this.markers.set(UU, this.mount(pU)), this.refs.set(UU, aU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, aU), aU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, pU, aU, EU, cU) {
        const XU = this.markers.get(UU);
        XU && (XU.target ??= [0, 0, 0], XU.target[0] = pU, XU.target[1] = aU, XU.target[2] = EU, this.place(XU), this.ya(XU, cU && Math.hypot(pU - cU[0], aU - cU[1], EU - cU[2])))
      }
      toggleClass(UU, pU, aU) {
        var EU;
        null === (EU = this.markers.get(UU)) || void 0 === EU || EU.root.classList.toggle(pU, aU)
      }
      dispose() {
        var UU;
        this.gM = !0, window.removeEventListener("resize", this.mV), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.mV);
        for (const pU of this.markers.values()) pU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: pU,
          viewport: aU
        } = this;
        if (!pU || !UU.target) return;
        const EU = (50 - pU.screenBandPct.y) / 100 * aU.height,
          cU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + EU
          },
          XU = pU.projectWorldPosToViewport(UU.target),
          sU = null !== XU && void 0 !== XU ? XU : pU.projectWorldPosToScreenPos(UU.target),
          hU = (0, HU.d)({
            x: sU.x,
            y: sU.y,
            text: XU
          }, cU, aU);
        (0, dU.d)(UU.root, Math.round(100 * hU.x) / 100, Math.round(100 * hU.y) / 100)
      }
      ya(UU, pU) {
        if (null === pU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const aU = Date.now();
        (null === UU.metres || (0, EU.b)(pU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(pU), UU.metresShownAt = aU, UU.distance.textContent = (0, cU.G)(XU.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const pU = {
            root: UU,
            distance: UU.querySelector(`.${this.classes.distance}`),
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
          aU = UU.querySelector(`.${this.classes.labels}`),
          EU = new ResizeObserver((() => {
            pU.halfSize = {
              width: Math.max(UU.offsetWidth, aU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, pU.labelsBelow = aU.offsetTop + aU.offsetHeight - UU.offsetHeight, this.place(pU)
          }));
        return EU.observe(UU, {
          box: "border-box"
        }), EU.observe(aU, {
          box: "border-box"
        }), pU.stopObserving = () => {
          EU.disconnect()
        }, pU
      }
    }
  },
  66608: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => dU,
      f: () => HU,
      g: () => hU,
      i: () => vU,
      j: () => AU,
      l: () => DU
    });
    const EU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      cU = [0, 1, 2, 0, 2, 3],
      XU = [4, 5];

    function dU(UU, pU, aU, EU, cU) {
      for (let dU = 0; dU < 6; dU++) XU.includes(dU) === cU && nU(UU, pU, aU, EU, dU)
    }

    function HU(UU, pU, aU, EU) {
      for (let cU = 0; cU < 6; cU++) nU(UU, pU, aU, EU, cU)
    }

    function sU(UU, pU, aU, EU, cU) {
      for (let XU = 0; XU < 3; XU++) {
        const [dU, sU] = [(XU + 1) % 3, (XU + 2) % 3];
        for (const hU of [-1, 1])
          for (const DU of [-1, 1]) {
            const vU = [aU[0], aU[1], aU[2]];
            vU[dU] += hU * EU[dU] / 2, vU[sU] += DU * EU[sU] / 2;
            const AU = [cU, cU, cU];
            AU[XU] = EU[XU] + cU, HU(UU, pU, vU, AU)
          }
      }
    }

    function hU(UU, pU, aU, XU, dU) {
      for (let HU = 0; HU < 6; HU++)
        for (const sU of [0, 1]) {
          const [hU, DU, vU] = [sU + 2, sU + 1, (sU + 3) % 4], AU = UU.length / 3;
          for (const [pU, cU] of [
              [sU, DU],
              [hU, DU],
              [hU, vU],
              [sU, vU]
            ])
            for (let sU = 0; sU < 3; sU++) {
              const hU = EU[3 * (4 * HU + pU) + sU],
                DU = EU[3 * (4 * HU + cU) + sU];
              UU.push((hU + (DU - hU) * dU) * XU / 2 + aU[sU])
            }
          for (const UU of cU) pU.push(AU + UU)
        }
    }

    function DU(UU, pU, aU) {
      const EU = [pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2]],
        cU = [(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2],
        XU = [];
      for (let dU = 0; dU < 3; dU++) {
        const HU = (dU + 1) % 3,
          sU = (dU + 2) % 3;
        for (const hU of [UU[HU], pU[HU]])
          for (const DU of [UU[sU], pU[sU]]) {
            const UU = [0, 0, 0],
              pU = [aU, aU, aU];
            UU[dU] = cU[dU], pU[dU] = EU[dU] + aU, UU[HU] = hU, UU[sU] = DU, XU.push([UU, pU])
          }
      }
      return XU
    }

    function vU(UU, pU, aU) {
      const EU = pU[0][0],
        cU = [],
        XU = [];
      for (const [dU, sU] of pU) HU(cU, XU, [dU[0] - EU[0], dU[1] - EU[1], dU[2] - EU[2]], sU);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function AU(UU, pU, aU, EU) {
      const cU = [],
        XU = [];
      for (const [dU, sU, hU, DU, vU, AU] of pU) HU(cU, XU, [DU + .5, vU + .5, AU + .5], [dU, sU, hU]);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function nU(UU, pU, aU, XU, dU) {
      let [HU, sU, hU] = aU, [DU, vU, AU] = XU;
      const nU = UU.length / 3;
      for (let cU = 4 * dU; cU < 4 * dU + 4; cU++) UU.push(EU[3 * cU] * DU / 2 + HU, EU[3 * cU + 1] * vU / 2 + sU, EU[3 * cU + 2] * AU / 2 + hU);
      for (const EU of cU) pU.push(nU + EU)
    }
  },
  66800: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => HU
    });
    var EU = aU(153),
      cU = aU(40373),
      XU = aU(7096);

    function dU(UU) {
      const pU = (0, XU.e)(UU);
      return (0, EU.Nb)(UU, void 0 === pU ? void 0 : (0, cU.displayNameOf)(pU))
    }

    function HU(UU, pU) {
      return UU(dU(pU))
    }
  },
  67081: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => FH
    });
    const EU = ["market", "demolition", "mining", "woodcutting", "farming"];
    var cU = aU(76),
      XU = aU(31),
      dU = aU(67090),
      HU = aU(5131),
      sU = aU(5128),
      hU = aU(67058),
      DU = aU(3847);
    const vU = "greenvilleBackpackView";
    class AU {
      constructor(UU, pU) {
        this.Ov = UU, this.onCentredBurst = pU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      bA(UU) {
        if ("hide" === UU[0]) this.view = null;
        else if ("show" === UU[0]) {
          var pU, aU;
          const [, EU, cU, XU, dU] = UU;
          this.view = {
            bag: EU,
            capacity: cU,
            shardsPerItem: XU,
            pile: dU.flatMap((UU => {
              let [pU, aU] = UU;
              return Array(aU).fill(pU)
            })),
            total: dU.reduce(((UU, pU) => {
              let [, aU] = pU;
              return UU + aU
            }), 0),
            contents: dU,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (pU = null === (aU = this.view) || void 0 === aU ? void 0 : aU.unload) && void 0 !== pU ? pU : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${UU[0]} with no backpack shown`);
          if ("unload" === UU[0]) {
            const pU = this.view.total >= this.view.capacity && !(0, DU.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: UU[1],
                bursting: pU
              }
            }, pU && this.startBurst()
          } else {
            var EU, cU;
            const pU = UU[1],
              aU = this.view.contents.find((UU => {
                let [aU] = UU;
                return aU === pU
              })),
              XU = this.view.contents.filter((UU => {
                let [aU] = UU;
                return aU !== pU
              })),
              dU = null !== (EU = null === aU || void 0 === aU ? void 0 : aU[1]) && void 0 !== EU ? EU : 0,
              HU = null !== (cU = null === aU || void 0 === aU ? void 0 : aU[2]) && void 0 !== cU ? cU : 0;
            "shard" === UU[0] ? this.view = {
              ...this.view,
              contents: [...XU, [pU, dU, HU + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...XU, [pU, dU + 1, 0]],
              pile: [...this.view.pile, pU],
              arrival: {
                item: pU,
                token: ++this.arrivalToken,
                fromShards: HU > 0
              }
            }
          }
        }
        this.Ov(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var UU;
          this.burstTimer = null;
          const pU = null === (UU = this.view) || void 0 === UU ? void 0 : UU.unload;
          pU && (this.view = {
            ...this.view,
            unload: {
              ...pU,
              bursting: !1
            }
          }, this.Ov(this.view))
        }), 900)
      }
    }
    var nU = aU(1423),
      MU = aU.n(nU),
      KU = aU(43370),
      VU = aU(2926),
      bU = aU(6291),
      CU = aU(2010);
    const rU = aU.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const TU = aU.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var fU = aU(1455);
    const WU = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: rU,
          front: TU
        }
      },
      qU = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      lU = (0, cU.forwardRef)((function(UU, pU) {
        let {
          bag: aU,
          contents: EU,
          pile: cU,
          capacity: XU,
          full: dU,
          children: HU
        } = UU;
        const sU = WU[aU];
        return (0, fU.jsxs)("div", {
          ref: pU,
          className: MU()("GreenvilleBackpackBag", sU.className, {
            Full: dU
          }),
          children: [HU, (0, fU.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: sU.back,
            alt: "",
            draggable: !1
          }), "rucksack" === aU && (0, fU.jsx)(FU, {
            contents: EU,
            capacity: XU
          }), "basket" === aU && (0, fU.jsx)(PU, {
            pile: cU
          }), null !== sU.front && (0, fU.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: sU.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function RU() {
      for (const {
          back: UU,
          front: pU
        }
        of Object.values(WU))
        for (const aU of null === pU ? [UU] : [UU, pU]) {
          const UU = new Image;
          UU.src = aU, UU.decode().catch((UU => {
            console.error("[greenville] bag art failed to load", aU, UU)
          }))
        }
    }

    function FU(UU) {
      let {
        contents: pU,
        capacity: aU
      } = UU;
      const EU = [...pU].sort(((UU, pU) => {
        let [aU] = UU, [EU] = pU;
        return aU.localeCompare(EU)
      }));
      let cU = 0;
      return (0, fU.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: EU.map((UU => {
          let [pU, EU] = UU;
          const XU = Math.min(1 - cU, EU / aU),
            dU = (0, fU.jsx)(IU, {
              item: pU,
              below: cU,
              share: XU
            }, pU);
          return cU += XU, dU
        }))
      })
    }

    function PU(UU) {
      let {
        pile: pU
      } = UU;
      return (0, fU.jsx)(fU.Fragment, {
        children: pU.map(((UU, pU) => {
          const [aU, EU, cU] = qU[pU];
          return (0, fU.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${aU}%`,
              top: `${EU}%`,
              rotate: `${cU}deg`
            },
            children: (0, fU.jsx)(VU.d, {
              itemName: UU,
              amount: 0
            })
          }, pU)
        }))
      })
    }
    const IU = (0, cU.memo)((function(UU) {
      let {
        item: pU,
        below: aU,
        share: EU
      } = UU;
      return (0, fU.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${aU})`,
          height: `calc(var(--rise) * ${EU} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((UU, aU) => (0, fU.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, fU.jsx)(VU.d, {
            itemName: pU,
            amount: 0
          })
        }, aU)))
      })
    }));
    var ZU = aU(89),
      xU = aU(28),
      zU = aU(2724),
      BU = aU(1609),
      uU = aU(2016);
    const YU = [{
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

    function NU(UU, pU) {
      const aU = UU.getBoundingClientRect(),
        EU = pU.left + pU.width / 2 - (aU.left + aU.width / 2);
      return UU.animate([{
        transform: `translate(${EU}px, ${pU.bottom-aU.bottom}px) scale(${pU.width/aU.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function LU(UU) {
      let {
        view: pU,
        bursting: aU,
        leaving: EU,
        bagRef: XU,
        cornerBag: dU,
        leftFrom: HU
      } = UU;
      const {
        t: sU
      } = (0, BU.J)(), {
        isTouchScreen: hU
      } = (0, xU.o)(["isTouchScreen"]), vU = (0, cU.useRef)(null), AU = (0, cU.useRef)(aU).current;
      return (0, cU.useLayoutEffect)((() => {
        const UU = vU.current,
          pU = AU || (0, DU.b)() ? null : NU(UU, dU.current.getBoundingClientRect());
        return () => {
          HU.current = UU.getBoundingClientRect(), null === pU || void 0 === pU || pU.cancel()
        }
      }), [AU, dU, HU]), (0, cU.useLayoutEffect)((() => {
        if (!aU || (0, DU.b)()) return;
        const UU = XU.current.animate(YU, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          UU.cancel()
        }
      }), [aU, XU]), (0, ZU.createPortal)((0, fU.jsxs)("div", {
        className: MU()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === pU.bag,
          Bursting: aU,
          Leaving: EU
        }),
        role: "status",
        children: [(0, fU.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: sU("basket" === pU.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, fU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, fU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, fU.jsx)("div", {
            ref: vU,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, fU.jsx)(lU, {
              ref: XU,
              bag: pU.bag,
              contents: pU.contents,
              pile: pU.pile,
              capacity: pU.capacity,
              full: !aU
            })
          })]
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === pU.bag && sU("greenvilleGame:basketReturnClerk"), "rucksack" === pU.bag && hU && sU("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === pU.bag && !hU && (0, fU.jsxs)(fU.Fragment, {
            children: [(0, fU.jsx)(zU.e, {
              noaAction: "SpecialAction2"
            }), sU("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), (0, uU.d)())
    }
    var GU = aU(2760),
      SU = aU(67097);
    const iU = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let jU = 1;

    function eU(UU) {
      let {
        x: pU,
        y: aU
      } = UU;
      return {
        x: Math.min(Math.max(pU, 32), window.innerWidth - 32),
        y: Math.min(Math.max(aU, 32), window.innerHeight - 32)
      }
    }

    function QU(UU, pU) {
      const aU = Math.max(1, Math.min(4, Math.floor(14 / UU.items.length))),
        EU = [];
      for (const [XU, dU] of UU.items) {
        const UU = Math.min(dU, aU);
        for (let pU = 0; pU < UU; pU++) EU.push({
          item: XU,
          gain: pU === UU - 1 ? dU : null
        })
      }
      const cU = {
        x: pU.left + pU.width / 2,
        y: pU.top + .55 * pU.height
      };
      return EU.map(((UU, aU) => {
        let {
          item: XU,
          gain: dU
        } = UU;
        const HU = (240 * (aU + .5) / EU.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
          sU = pU.height * (.6 + .35 * Math.random());
        return {
          id: jU++,
          item: XU,
          order: aU,
          from: cU,
          burstTo: eU({
            x: cU.x + Math.cos(HU) * sU,
            y: cU.y + Math.sin(HU) * sU
          }),
          spinDeg: 540 * (Math.random() - .5),
          gain: dU
        }
      }))
    }

    function tU(UU) {
      const pU = GU.gameBridge.latest("hotbar").items.findIndex((pU => (null === pU || void 0 === pU ? void 0 : pU.name) === UU)),
        aU = -1 === pU ? null : (0, SU.b)(pU);
      if (null !== aU) return {
        element: aU,
        slot: !0
      };
      const EU = document.querySelector(".HotBar");
      return null === EU ? null : {
        element: EU,
        slot: !1
      }
    }

    function JU(UU) {
      let {
        unload: pU,
        from: aU
      } = UU;
      const EU = (0, bU.b)(),
        [XU, dU] = (0, cU.useState)([]),
        [HU, sU] = (0, cU.useState)([]),
        hU = (0, cU.useRef)(null),
        vU = (0, cU.useRef)(null === pU || void 0 === pU ? void 0 : pU.token);
      (0, cU.useLayoutEffect)((() => {
        if (null !== pU && pU.token !== vU.current && (vU.current = pU.token, !EU && !(0, DU.b)())) {
          const UU = QU(pU, aU.current.getBoundingClientRect());
          dU((pU => [...pU, ...UU]))
        }
      }), [pU]), (0, cU.useEffect)((() => () => {
        var UU;
        null === (UU = hU.current) || void 0 === UU || UU.cancel()
      }), []);
      const AU = (0, cU.useCallback)(((UU, pU) => {
          var aU;
          null !== pU && void 0 !== pU && pU.slot && (null === (aU = hU.current) || void 0 === aU || aU.cancel(), hU.current = pU.element.animate(iU, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== pU && null !== UU.gain) {
            const aU = pU.element.getBoundingClientRect(),
              EU = {
                id: UU.id,
                item: UU.item,
                count: UU.gain,
                at: {
                  x: aU.left + aU.width / 2,
                  y: aU.top
                }
              };
            sU((UU => [...UU, EU]))
          }
          dU((pU => pU.filter((pU => pU.id !== UU.id))))
        }), []),
        nU = (0, cU.useCallback)((UU => {
          sU((pU => pU.filter((pU => pU.id !== UU))))
        }), []);
      return (0, ZU.createPortal)((0, fU.jsxs)(fU.Fragment, {
        children: [XU.map((UU => (0, fU.jsx)(kU, {
          flight: UU,
          onLanded: AU
        }, UU.id))), HU.map((UU => (0, fU.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: UU.at.x,
            top: UU.at.y
          },
          onAnimationEnd: () => {
            nU(UU.id)
          },
          children: ["+", UU.count, (0, fU.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, fU.jsx)(VU.d, {
              itemName: UU.item,
              amount: 0
            })
          })]
        }, UU.id)))]
      }), (0, uU.d)())
    }

    function yU(UU, pU, aU) {
      let {
        x: EU,
        y: cU
      } = UU;
      return `translate(${EU}px, ${cU}px) scale(${pU}) rotate(${aU}deg)`
    }

    function kU(UU) {
      let {
        flight: pU,
        onLanded: aU
      } = UU;
      const EU = (0, cU.useRef)(null);
      return (0, cU.useEffect)((() => {
        const {
          from: UU,
          burstTo: cU,
          spinDeg: XU,
          order: dU
        } = pU, HU = EU.current, sU = HU.animate([{
          transform: yU(UU, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: yU(cU, 1.3, XU),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * dU,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let hU = null;
        return sU.onfinish = () => {
          const UU = tU(pU.item);
          if (null === UU) return void aU(pU, null);
          const EU = UU.element.getBoundingClientRect();
          hU = HU.animate([{
            transform: yU(cU, 1.3, XU),
            easing: "ease-out"
          }, {
            transform: yU({
              x: cU.x,
              y: cU.y - 24
            }, 1.4, 1.1 * XU),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: yU({
              x: EU.left + EU.width / 2,
              y: EU.top + EU.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * dU,
            fill: "both"
          }), hU.onfinish = () => {
            aU(pU, UU)
          }
        }, () => {
          sU.onfinish = null, sU.cancel(), null !== hU && (hU.onfinish = null, hU.cancel())
        }
      }), [pU, aU]), (0, fU.jsx)("div", {
        ref: EU,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, fU.jsx)(VU.d, {
          itemName: pU.item,
          amount: 0
        })
      })
    }
    const oU = [{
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
      gU = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mU = 1;

    function wU(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(vU, null), (0, cU.useEffect)(RU, []);
      const aU = pU.getView();
      return null === aU ? null : (0, fU.jsx)(KU.d, {
        placement: "bottomLeft",
        children: (0, fU.jsx)(OU, {
          view: aU
        })
      })
    }

    function OU(UU) {
      let {
        view: pU
      } = UU;
      const aU = (0, bU.b)(),
        [EU, XU] = (0, cU.useState)([]),
        dU = (0, cU.useRef)(null),
        HU = (0, cU.useRef)(null),
        sU = (0, cU.useRef)(null),
        hU = (0, cU.useRef)(null),
        vU = (0, cU.useRef)([]),
        AU = (0, cU.useRef)({
          arrival: pU.arrival,
          showToken: pU.showToken
        }),
        {
          arrival: nU,
          showToken: KU,
          unload: CU
        } = pU,
        rU = null !== CU && CU.bursting;
      (0, cU.useLayoutEffect)((() => {
        var UU;
        if (KU !== AU.current.showToken) XU([]);
        else if (null !== nU && nU.token !== (null === (UU = AU.current.arrival) || void 0 === UU ? void 0 : UU.token) && !(0, DU.b)()) {
          const UU = {
            id: mU++,
            item: nU.item,
            fromShards: nU.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          XU((pU => pU.length < 6 ? [...pU, UU] : pU))
        }
        AU.current = {
          arrival: nU,
          showToken: KU
        }
      }), [nU, KU]), (0, cU.useEffect)((() => () => {
        for (const UU of vU.current) UU.cancel()
      }), []);
      const TU = (0, cU.useCallback)((() => {
          for (const UU of vU.current) UU.cancel();
          vU.current = [dU.current.animate(oU, {
            duration: 300,
            easing: "ease-out"
          }), hU.current.animate(gU, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        WU = (0, cU.useCallback)((UU => {
          XU((pU => pU.filter((pU => pU.id !== UU)))), TU()
        }), [TU]),
        qU = pU.total - EU.length,
        RU = qU >= pU.capacity,
        FU = Up("basket" === pU.bag && RU),
        PU = !aU && ("basket" === pU.bag ? null !== FU : RU || rU);
      (0, cU.useLayoutEffect)((() => {
        const UU = sU.current;
        if (PU || null === UU) return;
        if (sU.current = null, (0, DU.b)()) return;
        const pU = NU(dU.current, UU);
        return () => {
          pU.cancel()
        }
      }), [PU]);
      const IU = pU.contents.map((UU => {
          let [aU, cU, XU] = UU;
          const dU = EU.filter((UU => UU.item === aU)),
            HU = dU.some((UU => UU.fromShards));
          return [aU, cU - dU.length, HU ? pU.shardsPerItem : XU]
        })),
        ZU = IU.filter((UU => {
          let [, pU, aU] = UU;
          return pU > 0 || aU > 0
        })).reverse().slice(0, 4);
      return (0, fU.jsxs)("div", {
        className: MU()("GreenvilleBackpack", {
          Basket: "basket" === pU.bag,
          Away: PU
        }),
        children: [(0, fU.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, fU.jsx)("span", {
            ref: hU,
            className: MU()("GreenvilleBackpackTotal", {
              Full: RU
            }),
            children: qU
          }), (0, fU.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", pU.capacity]
          })]
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, fU.jsx)(lU, {
            ref: dU,
            bag: pU.bag,
            contents: IU,
            pile: pU.pile.slice(0, pU.pile.length - EU.length),
            capacity: pU.capacity,
            full: RU,
            children: EU.map((UU => (0, fU.jsx)(ap, {
              drop: UU,
              onLanded: WU
            }, UU.id)))
          }), PU && (0, fU.jsx)(LU, {
            view: pU,
            bursting: rU,
            leaving: "leaving" === FU,
            bagRef: HU,
            cornerBag: dU,
            leftFrom: sU
          }), (0, fU.jsx)(JU, {
            unload: CU,
            from: PU ? HU : dU
          }), (0, fU.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: ZU.length > 0 && (0, fU.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: ZU.map((UU => {
                let [aU, EU, cU] = UU;
                return (0, fU.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, fU.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, fU.jsx)(VU.d, {
                      itemName: aU,
                      amount: 0
                    })
                  }), EU > 0 && (0, fU.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", EU]
                  }), cU > 0 && (0, fU.jsx)(pp, {
                    shards: cU,
                    shardsPerItem: pU.shardsPerItem
                  })]
                }, aU)
              }))
            })
          })]
        })]
      })
    }

    function Up(UU) {
      const [pU, aU] = (0, cU.useState)(null);
      return (0, cU.useLayoutEffect)((() => {
        if (!UU) return void aU(null);
        aU("shown");
        const pU = window.setTimeout((() => {
            aU("leaving")
          }), 1800),
          EU = window.setTimeout((() => {
            aU(null)
          }), 2050);
        return () => {
          window.clearTimeout(pU), window.clearTimeout(EU)
        }
      }), [UU]), pU
    }

    function pp(UU) {
      let {
        shards: pU,
        shardsPerItem: aU
      } = UU;
      return (0, fU.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: aU
        }, ((UU, aU) => (0, fU.jsx)("span", {
          className: MU()("GreenvilleBackpackShard", {
            Filled: aU < pU
          })
        }, aU)))
      })
    }

    function ap(UU) {
      let {
        drop: pU,
        onLanded: aU
      } = UU;
      const EU = (0, cU.useRef)(null);
      return (0, cU.useLayoutEffect)((() => {
        const {
          driftEm: UU,
          spinDeg: cU
        } = pU, XU = EU.current.animate([{
          transform: `translate(${UU}em, -3.2em) rotate(${cU}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*UU}em, -2.4em) rotate(${.7*cU}deg) scale(1.1)`,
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
        return XU.onfinish = () => {
          aU(pU.id)
        }, () => {
          XU.onfinish = null, XU.cancel()
        }
      }), [pU, aU]), (0, fU.jsx)("div", {
        ref: EU,
        className: "GreenvilleBackpackFalling",
        children: (0, fU.jsx)(VU.d, {
          itemName: pU.item,
          amount: 0
        })
      })
    }
    var Ep = aU(10837),
      cp = aU(5093),
      Xp = aU(1651),
      dp = aU(5561);
    const Hp = "gold",
      sp = "Gold Coin";

    function hp() {
      var UU, pU;
      return null !== (UU = null === (pU = (0, cp.h)("currencyAmounts")) || void 0 === pU ? void 0 : pU[Hp].amount) && void 0 !== UU ? UU : 0
    }
    const Dp = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      vp = [{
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
    let Ap = 1;

    function np(UU) {
      const pU = Math.max(1, Math.min(8, Math.floor(UU))),
        aU = Math.floor(UU / pU),
        EU = [];
      for (let cU = 0; cU < pU; cU++) {
        const XU = -Math.PI / 2 + (1 === pU ? 0 : 2.4 * (cU / (pU - 1) - .5)) + .3 * (Math.random() - .5),
          dU = 40 + 35 * Math.random();
        EU.push({
          id: Ap++,
          burst: {
            x: Math.cos(XU) * dU,
            y: Math.sin(XU) * dU
          },
          gold: cU === pU - 1 ? UU - aU * (pU - 1) : aU,
          delayMs: 45 * cU,
          step: cU,
          steps: pU
        })
      }
      return EU
    }

    function Mp(UU) {
      var pU;
      let {
        sounds: aU
      } = UU;
      const EU = null === (pU = (0, cp.h)("currencyAmounts")) || void 0 === pU ? void 0 : pU[Hp];
      return !EU || EU.hidden ? null : (0, fU.jsx)(Kp, {
        gold: EU.amount,
        sounds: aU
      })
    }

    function Kp(UU) {
      let {
        gold: pU,
        sounds: aU
      } = UU;
      const EU = (0, bU.b)(),
        [XU, dU] = (0, cU.useState)([]),
        HU = (0, cU.useRef)(null),
        sU = (0, cU.useRef)(null),
        hU = (0, cU.useRef)(null),
        vU = (0, cU.useRef)(null),
        AU = (0, cU.useRef)(pU);
      (0, cU.useLayoutEffect)((() => {
        const UU = pU - AU.current;
        if (AU.current = pU, !(UU <= 0) && (aU.onGain(), !EU && !(0, DU.b)())) {
          const pU = np(UU);
          dU((UU => [...UU, ...pU.slice(0, Math.max(0, 24 - UU.length))]))
        }
      }), [pU]), (0, cU.useEffect)((() => () => {
        var UU;
        null === (UU = hU.current) || void 0 === UU || UU.cancel()
      }), []), (0, cU.useLayoutEffect)((() => () => {
        dp.f.setInFlight(Hp, 0)
      }), []);
      const nU = (0, cU.useCallback)(((UU, pU) => {
          vU.current = pU, aU.onCoinLanded(UU.step, UU.steps), dU((pU => pU.filter((pU => {
            let {
              id: aU
            } = pU;
            return aU !== UU.id
          }))))
        }), [aU]),
        MU = XU.length,
        KU = (0, cU.useRef)(MU);
      (0, cU.useEffect)((() => {
        var UU, pU;
        MU < KU.current && (null === (UU = hU.current) || void 0 === UU || UU.cancel(), hU.current = (null !== (pU = vU.current) && void 0 !== pU ? pU : HU.current).animate(0 === MU ? vp : Dp, {
          duration: 0 === MU ? 380 : 160,
          easing: "ease-out"
        }));
        KU.current = MU
      }), [MU]);
      const CU = XU.reduce(((UU, pU) => UU + pU.gold), 0);
      return (0, cU.useLayoutEffect)((() => {
        dp.f.setInFlight(Hp, CU)
      }), [CU]), (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(Xp.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, fU.jsxs)("div", {
            ref: HU,
            className: "GreenvilleGoldPurseBody",
            children: [(0, fU.jsx)("span", {
              ref: sU,
              className: "GreenvilleGoldPurseIcon",
              children: (0, fU.jsx)(VU.d, {
                itemName: sp,
                amount: 0
              })
            }), (0, fU.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Ep.g)(Math.max(0, pU - CU))
            })]
          })
        }), (0, ZU.createPortal)(XU.map((UU => (0, fU.jsx)(Vp, {
          coin: UU,
          target: sU,
          onLanded: nU
        }, UU.id))), (0, uU.d)())]
      })
    }

    function Vp(UU) {
      let {
        coin: pU,
        target: aU,
        onLanded: EU
      } = UU;
      const XU = (0, cU.useRef)(null),
        [dU] = (0, cU.useState)((() => dp.f.getLanding(Hp))),
        [HU, sU] = (0, cU.useState)(null !== dU);
      return (0, cU.useEffect)((() => {
        const UU = (null !== dU && void 0 !== dU ? dU : aU.current).getBoundingClientRect(),
          {
            burst: cU
          } = pU,
          HU = window.innerWidth / 2,
          hU = window.innerHeight / 2,
          DU = UU.left + UU.width / 2,
          vU = UU.top + UU.height / 2,
          AU = XU.current.animate([{
            transform: `translate(${HU}px, ${hU}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${HU+.7*cU.x}px, ${hU+.7*cU.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${HU+cU.x}px, ${hU+cU.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${HU+cU.x}px, ${hU+cU.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${DU}px, ${vU}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: pU.delayMs,
            fill: "both"
          });
        let nU = AU;
        nU.onfinish = () => {
          EU(pU, dU)
        };
        const MU = dp.f.subscribe((() => {
          var UU;
          if (null === dU || nU !== AU || dp.f.hasLanding(Hp, dU)) return;
          const cU = aU.current.getBoundingClientRect();
          AU.commitStyles(), nU = XU.current.animate([{
            transform: `translate(${cU.left+cU.width/2}px, ${cU.top+cU.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + pU.delayMs - Number(null !== (UU = AU.currentTime) && void 0 !== UU ? UU : 0)),
            easing: "ease-in",
            fill: "both"
          }), nU.onfinish = () => {
            EU(pU, null)
          }, AU.onfinish = null, AU.cancel(), sU(!1)
        }));
        return () => {
          MU(), nU.onfinish = null, nU.cancel()
        }
      }), [pU, aU, dU, EU]), (0, fU.jsx)("div", {
        ref: XU,
        className: MU()("GreenvilleGoldCoin", {
          IntoMenu: HU
        }),
        children: (0, fU.jsx)(VU.d, {
          itemName: sp,
          amount: 0
        })
      })
    }
    var bp = aU(46357);
    class Cp {
      constructor(UU) {
        this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bp.c;
        this.timer ??= setTimeout(this.onTimeout, UU)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class rp {
      constructor(UU, pU) {
        this.send = UU, this.onAnswersTimedOut = pU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const UU = performance.now();
          for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= bp.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Cp(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((UU => {
          let {
            request: pU
          } = UU;
          return pU
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(UU) {
        const pU = this.nextId++;
        this.unanswered.push({
          request: UU,
          id: pU,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(UU, pU)
      }
      takeAnswer(UU) {
        const pU = this.unanswered.findIndex((pU => pU.id === UU));
        if (-1 === pU) return null;
        const {
          request: aU
        } = this.unanswered[pU];
        return this.unanswered.splice(0, pU + 1), this.waitForOldest(), aU
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + bp.c - performance.now()))
      }
    }
    class Tp {
      constructor(UU, pU, aU) {
        this.confirmed = UU, this.send = pU, this.onAnswersTimedOut = aU, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Cp(this.onAnswerTimeout)
      }
      confirm(UU) {
        this.confirmed = UU
      }
      getLastPending() {
        var UU, pU;
        return null !== (UU = this.held) && void 0 !== UU ? UU : null === (pU = this.sent) || void 0 === pU ? void 0 : pU.mM
      }
      getLatest() {
        var UU;
        return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(UU) {
        void 0 === this.sent ? this.sendPick(UU) : this.held = UU
      }
      takeAnswer(UU, pU) {
        var aU;
        this.confirmed = pU, UU === (null === (aU = this.sent) || void 0 === aU ? void 0 : aU.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(UU) {
        this.sent = {
          mM: UU,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(UU, this.sent.id)
      }
      sendHeld() {
        const UU = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
      }
    }
    class fp {
      constructor(UU, pU, aU) {
        this.closed = UU, this.Ov = pU, this.menu = aU, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = UU
      }
      getView() {
        return this.view
      }
      show(UU) {
        this.set(UU), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(UU) {
        this.view = UU, this.Ov(UU)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Wp = "greenvilleDepotView",
      qp = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class lp extends fp {
      constructor(UU, pU, aU) {
        super(qp, UU, pU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.mM = UU => {
          const pU = this.getView();
          UU !== pU.picked && (this.picks.push(UU), this.set({
            ...pU,
            picked: UU,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Tp(0, aU, this.onAnswersTimedOut)
      }
      bA(UU) {
        if ("openDepot" === UU[0]) {
          const pU = UU[4];
          null !== pU && this.picks.takeAnswer(pU, UU[2]);
          const aU = this.getView();
          if (null !== pU && !aU.open) return;
          this.picks.confirm(UU[2]);
          const EU = this.picks.getLatest(),
            cU = !aU.open;
          this.show({
            open: !0,
            explosives: UU[1],
            picked: EU,
            selected: cU ? EU : aU.selected,
            level: UU[3],
            line: cU ? "demolitionDepotIntro" : aU.line
          })
        } else "closeDepot" !== UU[0] && "hide" !== UU[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Rp = aU(1932),
      Fp = aU(2018),
      Pp = aU(40373),
      Ip = aU(7096),
      Zp = aU(2716),
      xp = aU(7812);

    function zp(UU) {
      var pU;
      let {
        item: aU,
        className: EU
      } = UU;
      return (0, fU.jsx)(Zp.c, {
        className: EU,
        text: null !== (pU = (0, Pp.displayNameOf)((0, Ip.e)(aU))) && void 0 !== pU ? pU : aU
      })
    }

    function Bp(UU) {
      let {
        item: pU
      } = UU;
      return (0, fU.jsx)(VU.d, {
        itemName: pU,
        amount: 0
      })
    }

    function Yp(UU) {
      let {
        open: pU,
        onDismiss: aU,
        title: EU,
        className: cU,
        headerExtra: XU,
        tabs: dU,
        status: HU,
        children: sU
      } = UU;
      const hU = `${cU}Title`;
      return (0, fU.jsx)(xp.e, {
        show: pU,
        close: aU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, fU.jsxs)("section", {
          className: MU()("GreenvilleBoard", cU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": hU,
          children: [(0, fU.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, fU.jsx)("h2", {
              id: hU,
              className: "VisuallyHidden",
              children: EU
            }), XU, (0, fU.jsx)(Fp.f, {
              onClick: aU
            })]
          }), dU, (0, fU.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: sU
          }), HU && (0, fU.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: HU.speaker
            }), HU.line]
          })]
        })
      })
    }

    function Np(UU) {
      let {
        tabs: pU,
        selected: aU,
        onSelect: EU
      } = UU;
      return (0, fU.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: pU.map((UU => {
          const pU = UU.id === aU;
          return (0, fU.jsxs)("button", {
            type: "button",
            className: MU()("GreenvilleBoardTab", {
              Selected: pU
            }),
            "aria-pressed": pU,
            "data-pad-tab": !0,
            "data-pad-selected": pU ? "true" : void 0,
            onClick: () => {
              EU(UU.id)
            },
            children: [UU.label, UU.badge]
          }, UU.id)
        }))
      })
    }

    function Lp(UU) {
      let {
        className: pU,
        roomy: aU = !1,
        children: EU
      } = UU;
      return (0, fU.jsx)("div", {
        className: MU()("GreenvilleBoardTiles", pU, {
          Roomy: aU
        }),
        style: aU ? {
          "--tile-columns": (XU = cU.Children.count(EU), XU <= 3 ? XU : Math.min(4, Math.ceil(XU / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: EU
      });
      var XU
    }

    function Gp(UU) {
      let {
        icon: pU,
        name: aU,
        selected: EU,
        locked: cU = !1,
        className: XU,
        onSelect: dU,
        children: HU
      } = UU;
      return (0, fU.jsxs)("button", {
        type: "button",
        className: MU()("GreenvilleBoardTile", XU, {
          Selected: EU,
          Locked: cU
        }),
        "aria-pressed": EU,
        "data-pad-default-focus": EU || void 0,
        onClick: dU,
        children: [(0, fU.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: pU
        }), (0, fU.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: aU
        }), HU]
      })
    }

    function Sp(UU) {
      let {
        icon: pU,
        name: aU,
        badges: EU,
        children: cU
      } = UU;
      return (0, fU.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, fU.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, fU.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: pU
            })
          }), (0, fU.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, fU.jsx)("h3", {
              children: aU
            }), EU && (0, fU.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: EU
            })]
          })]
        }), cU]
      })
    }

    function ip(UU) {
      let {
        level: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return (0, fU.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, fU.jsx)(Rp.d, {
          name: "lock"
        }), aU("greenvilleGame:boardLevelBadge", {
          level: pU
        })]
      })
    }

    function jp() {
      const {
        t: UU
      } = (0, BU.J)();
      return (0, fU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:demolitionDepotPicked")
      })
    }

    function ep(UU) {
      let {
        line: pU,
        picked: aU,
        level: EU
      } = UU;
      const cU = pU[3];
      return (0, fU.jsxs)(fU.Fragment, {
        children: [aU && (0, fU.jsx)(jp, {}), cU > EU && (0, fU.jsx)(ip, {
          level: cU
        })]
      })
    }

    function Qp(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), cU = pU.selected, XU = pU.explosives[cU], [dU, HU, sU, hU, DU] = XU, vU = cU === pU.picked, AU = hU > pU.level;
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(Bp, {
          item: dU
        }),
        name: EU(`greenvilleGame:${HU}`),
        badges: AU && (0, fU.jsx)(ip, {
          level: hU
        }),
        children: [(0, fU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: EU(`greenvilleGame:${sU}`)
        }), (0, fU.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: EU("greenvilleGame:demolitionDepotMaxLive", {
            count: DU
          })
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [vU && (0, fU.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: EU("greenvilleGame:demolitionDepotPicked")
          }), !vU && (0, fU.jsx)(Fp.c, {
            disabled: AU,
            onClick: () => {
              aU.mM(cU)
            },
            children: EU("greenvilleGame:demolitionDepotLoad")
          }), AU && (0, fU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EU("greenvilleGame:demolitionDepotLocked", {
              level: hU
            })
          })]
        })]
      })
    }

    function tp(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, CU.e)(Wp, pU.getView()),
        {
          t: EU
        } = (0, BU.J)();
      return 0 === aU.explosives.length ? null : (0, fU.jsxs)(Yp, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, fU.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: EU("greenvilleGame:demolitionDepotLevel", {
            level: aU.level
          })
        }),
        status: {
          speaker: EU("greenvilleGame:demolitionGrubnikName"),
          line: EU(`greenvilleGame:${aU.line}`)
        },
        children: [(0, fU.jsx)(Lp, {
          roomy: !0,
          children: aU.explosives.map(((UU, cU) => {
            const [XU, dU, HU, sU, hU] = UU;
            return (0, fU.jsxs)(Gp, {
              icon: (0, fU.jsx)(Bp, {
                item: XU
              }),
              name: EU(`greenvilleGame:${dU}`),
              selected: cU === aU.selected,
              locked: sU > aU.level,
              className: MU()("GreenvilleDepotCrate", {
                Picked: cU === aU.picked
              }),
              onSelect: () => {
                pU.select(cU)
              },
              children: [(0, fU.jsx)(ep, {
                line: UU,
                picked: cU === aU.picked,
                level: aU.level
              }), (0, fU.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: EU("greenvilleGame:demolitionDepotMaxLive", {
                  count: hU
                })
              }), (0, fU.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: EU(`greenvilleGame:${HU}`)
              })]
            }, XU)
          }))
        }), (0, fU.jsx)(Qp, {
          view: aU,
          controller: pU
        })]
      })
    }
    const Jp = "greenvilleGarageView",
      yp = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class kp extends fp {
      constructor(UU, pU, aU) {
        super(yp, UU, pU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.mM = UU => {
          UU !== this.picks.getLastPending() && (this.picks.push(UU), this.set({
            ...this.getView(),
            out: UU,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new Tp(null, aU, this.onAnswersTimedOut)
      }
      bA(UU) {
        if ("open" === UU[0]) {
          var pU;
          const aU = UU[3];
          null !== aU && this.picks.takeAnswer(aU, UU[2]);
          const EU = this.getView();
          if (null !== aU && !EU.open) return;
          this.picks.confirm(UU[2]);
          const cU = UU[1],
            XU = this.picks.getLatest(),
            dU = !EU.open;
          this.show({
            open: !0,
            cars: cU,
            out: XU,
            awaiting: !this.picks.isEmpty(),
            selected: dU ? null !== (pU = null !== XU && void 0 !== XU ? XU : cU[0]) && void 0 !== pU ? pU : null : EU.selected,
            line: dU ? "dealershipGarageIntro" : EU.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function op() {
      const {
        t: UU
      } = (0, BU.J)();
      return (0, fU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:dealershipGarageOut")
      })
    }

    function gp(UU) {
      let {
        car: pU,
        out: aU,
        awaiting: EU,
        controller: cU
      } = UU;
      const {
        t: XU
      } = (0, BU.J)();
      return (0, fU.jsx)(Sp, {
        icon: (0, fU.jsx)(Bp, {
          item: pU
        }),
        name: (0, fU.jsx)(zp, {
          item: pU
        }),
        children: (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [aU && (0, fU.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: XU("greenvilleGame:dealershipGarageOut")
          }), (0, fU.jsx)(Fp.c, {
            disabled: aU && EU,
            onClick: () => {
              cU.mM(pU)
            },
            children: XU(aU ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function mp(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, CU.e)(Jp, pU.getView()),
        {
          t: EU
        } = (0, BU.J)(),
        cU = 0 === aU.cars.length;
      return (0, fU.jsxs)(Yp, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: EU("greenvilleGame:dealershipDelName"),
          line: EU(cU ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${aU.line}`)
        },
        children: [!cU && (0, fU.jsx)(Lp, {
          roomy: !0,
          children: aU.cars.map((UU => {
            const EU = UU === aU.out;
            return (0, fU.jsx)(Gp, {
              icon: (0, fU.jsx)(Bp, {
                item: UU
              }),
              name: (0, fU.jsx)(zp, {
                item: UU
              }),
              selected: UU === aU.selected,
              className: MU()("GreenvilleGarageBay", {
                Out: EU
              }),
              onSelect: () => {
                pU.select(UU)
              },
              children: EU && (0, fU.jsx)(op, {})
            }, UU)
          }))
        }), null !== aU.selected && (0, fU.jsx)(gp, {
          car: aU.selected,
          out: aU.selected === aU.out,
          awaiting: aU.awaiting,
          controller: pU
        })]
      })
    }
    const wp = {
        kind: "intro"
      },
      Op = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: wp
      };

    function Ua(UU) {
      let [pU, aU, EU, cU, XU, dU] = UU;
      return {
        slot: pU,
        titleKey: aU,
        items: EU,
        exp: cU,
        gold: XU,
        accepted: dU,
        ready: EU.every((UU => {
          let [, pU, aU] = UU;
          return aU >= pU
        }))
      }
    }

    function pa(UU, pU) {
      return "sell" === UU.action ? {
        lumberAction: "sell",
        lumberSellItem: UU.item,
        greenvilleLumberRequestId: pU
      } : {
        lumberAction: UU.action,
        lumberSlot: UU.slot,
        greenvilleLumberRequestId: pU
      }
    }

    function aa(UU, pU) {
      return "sell" === pU.action ? ca(UU, pU.item) : "accept" === pU.action ? Ea(UU, pU.slot) : "track" === pU.action ? {
        ...UU,
        tracked: pU.slot
      } : {
        ...UU,
        delivering: [...UU.delivering, pU.slot]
      }
    }

    function Ea(UU, pU) {
      var aU;
      const EU = UU.orders[pU];
      return {
        ...UU,
        tracked: null !== (aU = UU.tracked) && void 0 !== aU ? aU : pU,
        orders: UU.orders.map((UU => UU === EU ? {
          ...UU,
          accepted: !0
        } : UU)),
        sellLines: UU.sellLines.map((UU => {
          const [pU, aU, cU] = UU, XU = EU.items.find((UU => {
            let [aU] = UU;
            return aU === pU
          }));
          return void 0 === XU ? UU : [pU, Math.max(0, aU - XU[1]), cU]
        }))
      }
    }

    function ca(UU, pU) {
      const aU = UU.sellLines.map((UU => {
        const [aU, , EU] = UU;
        return null !== pU && pU !== aU ? UU : [aU, 0, EU]
      }));
      return {
        ...UU,
        sellLines: aU
      }
    }

    function Xa(UU, pU, aU) {
      if ("deliver" === UU.action) {
        const [, EU] = pU[1][UU.slot];
        return aU[1][UU.slot][5] ? null : {
          kind: "delivered",
          titleKey: EU
        }
      }
      if ("sell" !== UU.action) return null;
      let EU = 0;
      return pU[3].forEach(((pU, cU) => {
        let [XU, dU] = pU;
        null !== UU.item && UU.item !== XU || (EU += Math.max(0, dU - aU[3][cU][1]))
      })), EU > 0 ? {
        kind: "bought",
        count: EU
      } : null
    }
    const da = "greenvilleLumberMillView",
      Ha = "greenvilleLumberTrackerView";
    class sa extends fp {
      constructor(UU, pU, aU, EU) {
        super(Op, UU, aU), this.publishTracker = pU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = wp, this.selectTab = UU => {
          this.tab = UU, this.set({
            ...this.getView(),
            tab: UU
          })
        }, this.selectOrder = UU => {
          this.selectedSlot = UU, this.set({
            ...this.getView(),
            selectedSlot: UU
          })
        }, this.selectWood = UU => {
          this.selectedWood = UU, this.set({
            ...this.getView(),
            selectedWood: UU
          })
        }, this.accept = UU => {
          this.findOrder(UU).accepted || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          this.getView().tracked !== UU && this.findOrder(UU).accepted && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const pU = this.findOrder(UU);
          pU.accepted && pU.ready && !this.getView().delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = UU => {
          this.getView().sellLines.some((pU => {
            let [aU, EU] = pU;
            return EU > 0 && (null === UU || UU === aU)
          })) && this.queue({
            action: "sell",
            item: UU
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new rp(((UU, pU) => {
          EU(pa(UU, pU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      bA(UU) {
        if ("open" === UU[0]) {
          const aU = UU[5],
            EU = null === aU ? null : this.commands.takeAnswer(aU),
            cU = !this.getView().open;
          if (null !== aU && cU) return;
          if (cU) this.onReopened(UU);
          else if (null !== EU) {
            var pU;
            this.line = null !== (pU = Xa(EU, this.board, UU)) && void 0 !== pU ? pU : this.line
          }
          this.board = UU, this.show(this.getBoardView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : Ua(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(UU) {
        return this.getView().orders.find((pU => pU.slot === UU))
      }
      onReopened(UU) {
        let [, pU, , aU] = UU;
        const EU = pU.map(Ua).find((UU => UU.accepted && UU.ready)),
          cU = aU.findIndex((UU => {
            let [, pU] = UU;
            return pU > 0
          }));
        void 0 === EU && -1 !== cU || (this.tab = "orders"), void 0 !== EU && (this.selectedSlot = EU.slot), -1 === cU || this.selectedWood < aU.length && aU[this.selectedWood][1] > 0 || (this.selectedWood = cU), this.line = wp
      }
      getBoardView() {
        const [, UU, pU, aU, EU] = this.board;
        let cU = {
          open: !0,
          orders: UU.map(Ua),
          tracked: pU,
          sellLines: aU,
          level: EU,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const XU of this.commands.getPending()) cU = aa(cU, XU);
        return cU
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var ha = aU(1906),
      Da = aU(2820);

    function va(UU) {
      let {
        amount: pU,
        fullAmount: aU = pU,
        item: EU = sp,
        held: cU,
        inTile: XU = !1,
        iconRef: dU
      } = UU;
      return (0, fU.jsx)(ha.g, {
        delayShow: 200,
        hoverOnly: XU,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, fU.jsx)(Aa, {
          item: EU,
          amount: pU,
          held: cU
        }),
        children: (0, fU.jsxs)("span", {
          className: MU()("GreenvilleBoardChip", {
            Short: void 0 !== cU && cU < pU
          }),
          children: [(0, fU.jsx)("span", {
            ref: dU,
            className: "GreenvilleBoardChipIcon",
            children: (0, fU.jsx)(Bp, {
              item: EU
            })
          }), aU > pU && (0, fU.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: aU.toLocaleString()
          }), pU.toLocaleString()]
        })
      })
    }

    function Aa(UU) {
      let {
        item: pU,
        amount: aU,
        held: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), XU = (0, Da.j)("itemInfo", (UU => UU[pU]));
      return (0, fU.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, fU.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, fU.jsx)(Bp, {
              item: pU
            })
          }), (0, fU.jsx)(zp, {
            item: pU,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === XU || void 0 === XU ? void 0 : XU.description) && (0, fU.jsx)(Zp.c, {
          text: XU.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== EU && (0, fU.jsxs)("div", {
          className: MU()("GreenvilleChipTooltipHeld", {
            Short: EU < aU
          }),
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: cU("greenvilleGame:boardYouHave")
          }), (0, fU.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: EU.toLocaleString()
            }), ` / ${aU.toLocaleString()}`]
          }), (0, fU.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, fU.jsx)("span", {
              style: {
                width: (aU > 0 ? 100 * Math.min(1, EU / aU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function na(UU) {
      let {
        children: pU
      } = UU;
      const aU = (0, cU.useRef)(null);
      (0, dp.g)(Hp, aU);
      const EU = (0, dp.h)(Hp, hp());
      return (0, fU.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [pU, (0, fU.jsx)(va, {
          amount: EU,
          iconRef: aU
        })]
      })
    }

    function Ma(UU, pU, aU) {
      const EU = (0, cU.useRef)({
          slot: UU,
          accepted: pU
        }),
        XU = (0, cU.useRef)(-1 / 0);
      return (0, cU.useLayoutEffect)((() => {
        EU.current.slot === UU && EU.current.accepted && !pU && (XU.current = performance.now()), EU.current = {
          slot: UU,
          accepted: pU
        }
      }), [UU, pU]), () => {
        performance.now() - XU.current >= 500 && aU(UU)
      }
    }
    const Ka = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Va(UU, pU) {
      return UU.accepted ? UU.ready ? "Ready" : UU.slot === pU ? "Tracking" : "Accepted" : "New"
    }

    function ba(UU) {
      let {
        state: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return (0, fU.jsx)("span", {
        className: MU()("GreenvilleBoardBadge GreenvilleLumberState", pU, {
          Muted: "Accepted" === pU
        }),
        children: aU(`greenvilleGame:${Ka[pU]}`)
      })
    }

    function Ca(UU) {
      let {
        order: pU
      } = UU;
      return (0, fU.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: pU.items.map((UU => {
          let [pU, aU, EU] = UU;
          const cU = EU >= aU;
          return (0, fU.jsxs)("span", {
            className: MU()("GreenvilleLumberNeed", {
              Met: cU
            }),
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, fU.jsx)(Bp, {
                item: pU
              })
            }), (0, fU.jsx)(zp, {
              item: pU,
              className: "GreenvilleLumberNeedName"
            }), (0, fU.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(EU, aU).toLocaleString(), "/", aU.toLocaleString()]
            }), (0, fU.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: cU && "\u2713"
            })]
          }, pU)
        }))
      })
    }

    function ra(UU) {
      let {
        order: pU,
        inTile: aU = !1
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, fU.jsx)(va, {
          amount: pU.gold,
          inTile: aU
        }), (0, fU.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: EU("greenvilleGame:boardExpGain", {
            exp: pU.exp
          })
        })]
      })
    }

    function Ta(UU) {
      let {
        view: pU,
        order: aU,
        controller: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), {
        slot: XU,
        items: dU,
        accepted: HU,
        ready: sU
      } = aU, hU = Ma(XU, HU, EU.accept), DU = dU.reduce(((UU, pU) => {
        let [, aU, EU] = pU;
        return UU + Math.max(0, aU - EU)
      }), 0);
      return (0, fU.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!HU && (0, fU.jsx)(Fp.c, {
          onClick: hU,
          children: cU("greenvilleGame:lumberBoardAccept")
        }), HU && (0, fU.jsx)(Fp.j, {
          disabled: !sU,
          loading: pU.delivering.includes(XU),
          onClick: () => {
            EU.deliver(XU)
          },
          children: cU("greenvilleGame:lumberBoardDeliver")
        }), HU && !sU && (0, fU.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: cU("greenvilleGame:lumberBoardDeliverMissing", {
            count: DU
          })
        }), HU && XU !== pU.tracked && (0, fU.jsx)(Fp.V, {
          onClick: () => {
            EU.track(XU)
          },
          children: cU("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function fa(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), cU = pU.orders[pU.selectedSlot], XU = Va(cU, pU.tracked), dU = cU.accepted && cU.slot === pU.tracked;
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(Bp, {
          item: cU.items[0][0]
        }),
        name: EU(`greenvilleGame:${cU.titleKey}`),
        badges: (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)(ba, {
            state: XU
          }), dU && "Ready" === XU && (0, fU.jsx)(ba, {
            state: "Tracking"
          })]
        }),
        children: [(0, fU.jsx)(Ca, {
          order: cU
        }), (0, fU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:lumberBoardReward")
            }), (0, fU.jsx)("dd", {
              children: (0, fU.jsx)(ra, {
                order: cU
              })
            })]
          })
        }), (0, fU.jsx)(Ta, {
          view: pU,
          order: cU,
          controller: aU
        })]
      })
    }

    function Wa(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(Lp, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: pU.orders.map((UU => {
            const cU = Va(UU, pU.tracked);
            return (0, fU.jsxs)(Gp, {
              icon: (0, fU.jsx)(Bp, {
                item: UU.items[0][0]
              }),
              name: EU(`greenvilleGame:${UU.titleKey}`),
              selected: UU.slot === pU.selectedSlot,
              className: MU()("GreenvilleLumberTicket", cU),
              onSelect: () => {
                aU.selectOrder(UU.slot)
              },
              children: [(0, fU.jsx)(ba, {
                state: cU
              }), (0, fU.jsx)(Ca, {
                order: UU
              }), (0, fU.jsx)(ra, {
                order: UU,
                inTile: !0
              })]
            }, UU.slot)
          }))
        }), (0, fU.jsx)(fa, {
          view: pU,
          controller: aU
        })]
      })
    }

    function qa(UU, pU) {
      let aU = 0,
        EU = 0;
      for (const cU of UU.orders)
        if (cU.accepted)
          for (const [UU, XU, dU] of cU.items) UU === pU && (aU += XU, EU = dU);
      return Math.min(aU, EU)
    }

    function la(UU) {
      let {
        item: pU
      } = UU;
      return (0, fU.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, fU.jsx)(Bp, {
          item: pU
        })
      })
    }

    function Ra(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), [cU, XU, dU] = pU.sellLines[pU.selectedWood], HU = qa(pU, cU), sU = pU.sellLines.some((UU => {
        let [, pU] = UU;
        return pU > 0
      }));
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(la, {
          item: cU
        }),
        name: (0, fU.jsx)(zp, {
          item: cU
        }),
        badges: XU > 0 && (0, fU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: EU("greenvilleGame:lumberBoardSellHeld", {
            count: XU
          })
        }),
        children: [(0, fU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:boardYouHave")
            }), (0, fU.jsx)("dd", {
              children: (HU + XU).toLocaleString()
            })]
          }), (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:lumberBoardSellKept")
            }), (0, fU.jsx)("dd", {
              children: HU.toLocaleString()
            })]
          }), (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:lumberBoardSellSpare")
            }), (0, fU.jsx)("dd", {
              className: MU()("GreenvilleLumberSpare", {
                None: 0 === XU
              }),
              children: XU.toLocaleString()
            })]
          }), (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:lumberBoardSellEach")
            }), (0, fU.jsx)("dd", {
              children: (0, fU.jsx)(va, {
                amount: dU
              })
            })]
          })]
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, fU.jsxs)(Fp.j, {
            disabled: 0 === XU,
            onClick: () => {
              aU.sell(cU)
            },
            children: [XU > 0 && EU("greenvilleGame:lumberBoardSell", {
              count: XU
            }), 0 === XU && EU(HU > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, fU.jsx)(Fp.c, {
            disabled: !sU,
            onClick: () => {
              aU.sell(null)
            },
            children: EU("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Fa(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(Lp, {
          className: "GreenvilleLumberWoodPile",
          children: pU.sellLines.map(((UU, cU) => {
            let [XU, dU, HU] = UU;
            return (0, fU.jsxs)(Gp, {
              icon: (0, fU.jsx)(la, {
                item: XU
              }),
              name: (0, fU.jsx)(zp, {
                item: XU
              }),
              selected: cU === pU.selectedWood,
              className: MU()("GreenvilleLumberWood", {
                Spare: dU > 0
              }),
              onSelect: () => {
                aU.selectWood(cU)
              },
              children: [dU > 0 && (0, fU.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: EU("greenvilleGame:lumberBoardSellHeld", {
                  count: dU
                })
              }), (0, fU.jsx)(va, {
                amount: HU,
                inTile: !0
              })]
            }, XU)
          }))
        }), (0, fU.jsx)(Ra, {
          view: pU,
          controller: aU
        })]
      })
    }

    function Pa(UU) {
      const {
        t: pU
      } = (0, BU.J)();
      return "delivered" === UU.kind ? pU("greenvilleGame:lumberTimbertoothThanks", {
        order: pU(`greenvilleGame:${UU.titleKey}`)
      }) : "bought" === UU.kind ? pU("greenvilleGame:lumberTimbertoothBought", {
        count: UU.count
      }) : pU("greenvilleGame:lumberBoardIntro")
    }

    function Ia(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, CU.e)(da, pU.getView()),
        {
          t: EU
        } = (0, BU.J)(),
        cU = Pa(aU.line);
      if (0 === aU.orders.length) return null;
      const XU = aU.orders.filter((UU => UU.accepted && UU.ready)).length,
        dU = aU.sellLines.reduce(((UU, pU) => {
          let [, aU] = pU;
          return UU + aU
        }), 0);
      return (0, fU.jsxs)(Yp, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, fU.jsx)(na, {
          children: (0, fU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EU("greenvilleGame:lumberBoardLevel", {
              level: aU.level
            })
          })
        }),
        tabs: (0, fU.jsx)(Np, {
          tabs: [{
            id: "orders",
            label: EU("greenvilleGame:lumberBoardOrders"),
            badge: XU > 0 && (0, fU.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: EU("greenvilleGame:lumberBoardReadyCount", {
                count: XU
              })
            })
          }, {
            id: "sell",
            label: EU("greenvilleGame:lumberBoardSellHeading"),
            badge: dU > 0 && (0, fU.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: EU("greenvilleGame:lumberBoardSellHeld", {
                count: dU
              })
            })
          }],
          selected: aU.tab,
          onSelect: pU.selectTab
        }),
        status: {
          speaker: EU("greenvilleGame:lumberTimbertoothName"),
          line: cU
        },
        children: ["orders" === aU.tab && (0, fU.jsx)(Wa, {
          view: aU,
          controller: pU
        }), "sell" === aU.tab && (0, fU.jsx)(Fa, {
          view: aU,
          controller: pU
        })]
      })
    }

    function Za(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(Ha, null);
      const {
        t: aU
      } = (0, BU.J)(), EU = pU.getTracker();
      return null === EU ? null : (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, fU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aU(`greenvilleGame:${EU.titleKey}`)
        }), (0, fU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: EU.items.map((UU => {
            let [pU, aU, EU] = UU;
            return (0, fU.jsxs)("li", {
              className: MU()("GreenvilleTrackerRow", {
                Done: EU >= aU
              }),
              children: [(0, fU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fU.jsx)(VU.d, {
                  itemName: pU,
                  amount: 0
                })
              }), (0, fU.jsx)(zp, {
                item: pU,
                className: "GreenvilleTrackerLabel"
              }), (0, fU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(EU, aU), "/", aU]
              })]
            }, pU)
          }))
        }), EU.ready && (0, fU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aU("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const xa = "greenvilleOreBuyerView",
      za = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Ba extends fp {
      constructor(UU, pU, aU) {
        super(za, UU, pU), this.sales = void 0, this.serverLines = [], this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.sell = UU => {
          this.getView().lines.some((pU => {
            let [aU, , , EU] = pU;
            return EU > 0 && (null === UU || UU === aU)
          })) && (this.sales.push(UU), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            lines: this.getLines()
          })
        }, this.sales = new rp(aU, this.onAnswersTimedOut)
      }
      bA(UU) {
        if ("close" !== UU[0]) {
          const [, pU, aU] = UU, EU = "open" === UU[0] ? UU[3] : null;
          null !== EU && this.sales.takeAnswer(EU);
          const cU = this.getView();
          if ((null !== EU || "refresh" === UU[0]) && !cU.open) return;
          this.serverLines = pU;
          const XU = pU.findIndex((UU => UU[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: cU.open ? cU.selected : Math.max(0, XU),
            level: aU
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const UU = this.sales.getPending();
        return this.serverLines.map((pU => {
          const [aU, EU, cU, , XU] = pU;
          return UU.some((UU => null === UU || UU === aU)) ? [aU, EU, cU, 0, XU] : pU
        }))
      }
    }

    function ua(UU) {
      let {
        line: pU,
        level: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), [, , cU, XU, dU] = pU;
      return (0, fU.jsxs)(fU.Fragment, {
        children: [XU > 0 && (0, fU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: EU("greenvilleGame:oreBuyerHeld", {
            count: XU
          })
        }), cU > aU && (0, fU.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, fU.jsx)(Rp.d, {
            name: "lock"
          }), EU("greenvilleGame:boardLevelBadge", {
            level: cU
          })]
        }), cU <= aU && dU && (0, fU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: EU("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Ya(UU) {
      let {
        line: pU
      } = UU;
      return (0, fU.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, fU.jsx)(Bp, {
          item: pU[0]
        })
      })
    }

    function Na(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), cU = pU.lines[pU.selected], [XU, dU, HU, sU, hU] = cU, DU = HU > pU.level, vU = pU.lines.some((UU => UU[3] > 0));
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(Ya, {
          line: cU
        }),
        name: (0, fU.jsx)(zp, {
          item: XU
        }),
        badges: (0, fU.jsx)(ua, {
          line: cU,
          level: pU.level
        }),
        children: [(0, fU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:boardYouHave")
            }), (0, fU.jsx)("dd", {
              className: MU()("GreenvilleOreHeld", {
                None: 0 === sU
              }),
              children: sU.toLocaleString()
            })]
          }), (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:oreBuyerPriceEach")
            }), (0, fU.jsx)("dd", {
              children: (0, fU.jsx)(va, {
                amount: dU
              })
            })]
          })]
        }), hU && (0, fU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: EU("greenvilleGame:oreBuyerLegendary")
        }), DU && (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: EU("greenvilleGame:oreBuyerLocked", {
              level: HU
            })
          }), (0, fU.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: EU("greenvilleGame:oreBuyerTip")
          })]
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, fU.jsxs)(Fp.j, {
            disabled: 0 === sU,
            onClick: () => {
              aU.sell(XU)
            },
            children: [sU > 0 && EU("greenvilleGame:oreBuyerSell", {
              count: sU
            }), 0 === sU && EU("greenvilleGame:oreBuyerSellNone")]
          }), (0, fU.jsx)(Fp.c, {
            disabled: !vU,
            onClick: () => {
              aU.sell(null)
            },
            children: EU("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function La(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, CU.e)(xa, pU.getView()),
        {
          t: EU
        } = (0, BU.J)();
      return 0 === aU.lines.length ? null : (0, fU.jsxs)(Yp, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, fU.jsx)(na, {
          children: (0, fU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EU("greenvilleGame:oreBuyerLevel", {
              level: aU.level
            })
          })
        }),
        status: {
          speaker: EU("greenvilleGame:oreBuyerName"),
          line: EU("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, fU.jsx)(Lp, {
          roomy: !0,
          children: aU.lines.map(((UU, EU) => {
            const [cU, XU, dU, HU, sU] = UU;
            return (0, fU.jsxs)(Gp, {
              icon: (0, fU.jsx)(Ya, {
                line: UU
              }),
              name: (0, fU.jsx)(zp, {
                item: cU
              }),
              selected: EU === aU.selected,
              locked: dU > aU.level && 0 === HU,
              className: MU()("GreenvilleOreTile", {
                Legendary: sU
              }),
              onSelect: () => {
                pU.select(EU)
              },
              children: [(0, fU.jsx)(ua, {
                line: UU,
                level: aU.level
              }), (0, fU.jsx)(va, {
                amount: XU,
                inTile: !0
              })]
            }, cU)
          }))
        }), (0, fU.jsx)(Na, {
          view: aU,
          controller: pU
        })]
      })
    }
    const Ga = {
      kind: "greet"
    };

    function Sa(UU) {
      return UU.every((UU => {
        let [, , pU, aU] = UU;
        return aU >= pU
      }))
    }

    function ia(UU) {
      let [pU, aU, EU, cU, XU, dU] = UU;
      return {
        slot: pU,
        nameKey: aU,
        needs: EU,
        exp: cU,
        gold: XU,
        accepted: dU,
        ready: Sa(EU)
      }
    }

    function ja(UU, pU) {
      return "sell" !== UU.action ? {
        farmAction: UU.action,
        farmSlot: UU.slot,
        greenvilleFarmRequestId: pU
      } : UU.all ? {
        farmAction: "sellAll",
        greenvilleFarmRequestId: pU
      } : null === UU.kind ? {
        farmAction: "sell",
        farmSellItem: null,
        greenvilleFarmRequestId: pU
      } : {
        farmAction: UU.kind.golden ? "sellGolden" : "sell",
        farmSellItem: UU.kind.item,
        greenvilleFarmRequestId: pU
      }
    }

    function ea(UU, pU) {
      let [, , aU, EU] = UU;
      return pU ? aU : aU - EU
    }

    function Qa(UU, pU) {
      let [aU, EU] = UU;
      return aU === pU.item && null !== EU === pU.golden
    }

    function ta(UU, pU) {
      return (pU.golden ? UU.goldenLines : UU.sellLines).find((UU => Qa(UU, pU)))
    }

    function Ja(UU, pU) {
      return "sell" === pU.action ? wa(ka(UU, pU.kind, pU.all)) : "accept" === pU.action ? ga(UU, pU.slot) : "track" === pU.action ? {
        ...UU,
        tracked: pU.slot
      } : wa(ma(UU, pU.slot))
    }

    function ya(UU) {
      return UU.filter((UU => {
        let [, , pU] = UU;
        return pU > 0
      }))
    }

    function ka(UU, pU, aU) {
      const EU = UU => {
        if (null !== pU && !Qa(UU, pU)) return UU;
        const [EU, cU, XU, dU, HU] = UU;
        return [EU, cU, XU - ea(UU, aU), aU ? 0 : dU, HU]
      };
      return {
        ...UU,
        sellLines: UU.sellLines.map(EU),
        goldenLines: ya(UU.goldenLines.map(EU))
      }
    }

    function oa(UU, pU) {
      let [aU, EU] = pU;
      return UU.find((UU => {
        let [pU, cU] = UU;
        return pU === aU && cU === EU
      }))
    }

    function ga(UU, pU) {
      var aU;
      const {
        needs: EU
      } = UU.orders[pU], cU = UU => {
        const [pU, aU, cU, XU, dU] = UU, HU = oa(EU, UU);
        return HU ? [pU, aU, cU, Math.min(cU, XU + HU[2]), dU] : UU
      };
      return {
        ...UU,
        tracked: null !== (aU = UU.tracked) && void 0 !== aU ? aU : pU,
        orders: UU.orders.map((UU => UU.slot === pU ? {
          ...UU,
          accepted: !0
        } : UU)),
        sellLines: UU.sellLines.map(cU),
        goldenLines: UU.goldenLines.map(cU)
      }
    }

    function ma(UU, pU) {
      const {
        needs: aU
      } = UU.orders[pU], EU = UU => {
        const [pU, EU, cU, XU, dU] = UU, HU = oa(aU, UU);
        return HU ? [pU, EU, cU - HU[2], XU - HU[2], dU] : UU
      };
      return {
        ...UU,
        sellLines: UU.sellLines.map(EU),
        goldenLines: ya(UU.goldenLines.map(EU)),
        delivering: [...UU.delivering, pU]
      }
    }

    function wa(UU) {
      const pU = (pU, aU) => {
          const EU = (null === aU ? UU.sellLines : UU.goldenLines).find((UU => {
            let [aU] = UU;
            return aU === pU
          }));
          return EU ? EU[2] : 0
        },
        aU = UU.orders.map((aU => {
          if (UU.delivering.includes(aU.slot)) return aU;
          const EU = aU.needs.map((UU => {
            let [aU, EU, cU] = UU;
            return [aU, EU, cU, pU(aU, EU)]
          }));
          return {
            ...aU,
            needs: EU,
            ready: Sa(EU)
          }
        }));
      return {
        ...UU,
        orders: aU
      }
    }

    function Oa(UU) {
      let [, , , pU, aU] = UU;
      return [...pU, ...aU].reduce(((UU, pU) => {
        let [, , aU] = pU;
        return UU + aU
      }), 0)
    }

    function UE(UU, pU, aU) {
      const EU = aU[6] - pU[6];
      if (EU <= 0) return null;
      if ("deliver" === UU.action) return {
        kind: "delivered",
        nameKey: pU[1][UU.slot][1],
        gold: EU
      };
      const cU = Oa(pU) - Oa(aU);
      return "sell" === UU.action && cU > 0 ? {
        kind: "sold",
        count: cU,
        gold: EU
      } : null
    }
    const pE = "greenvilleFarmBoardView",
      aE = "greenvilleFarmTrackerView",
      EE = {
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
        line: Ga
      };
    class cE extends fp {
      constructor(UU, pU, aU, EU) {
        super(EE, UU, aU), this.publishTracker = pU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Ga, this.selectTab = UU => {
          this.tab = UU, this.set(this.getBoardView())
        }, this.selectOrder = UU => {
          this.selectedOrder = UU, this.set(this.getBoardView())
        }, this.selectProduce = UU => {
          this.selectedProduce = UU, this.set(this.getBoardView())
        }, this.accept = UU => {
          this.getView().orders[UU].accepted || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          const pU = this.getView();
          pU.tracked !== UU && pU.orders[UU].accepted && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const pU = this.getView(),
            aU = pU.orders[UU];
          aU.accepted && aU.ready && !pU.delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = (UU, pU) => {
          this.queueSale({
            item: UU,
            golden: pU
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new rp(((UU, pU) => {
          EU(ja(UU, pU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      bA(UU) {
        if ("open" === UU[0]) {
          const aU = UU[7],
            EU = null === aU ? null : this.commands.takeAnswer(aU),
            cU = !this.getView().open;
          if (null !== aU && cU) return;
          const XU = this.board;
          if (this.board = UU, cU) this.onReopened();
          else if (null !== EU) {
            var pU;
            this.line = null !== (pU = UE(EU, XU, UU)) && void 0 !== pU ? pU : this.line
          }
          this.show(this.settleView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : ia(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Ga;
        const UU = this.toView(this.board).orders.find((UU => UU.accepted && UU.ready));
        UU && (this.tab = "orders", this.selectedOrder = UU.slot)
      }
      queueSale(UU, pU) {
        const {
          sellLines: aU,
          goldenLines: EU
        } = this.getView();
        [...aU, ...EU].some((aU => ea(aU, pU) > 0 && (null === UU || Qa(aU, UU)))) && this.queue({
          action: "sell",
          kind: UU,
          all: pU
        })
      }
      toView(UU) {
        let [, pU, aU, EU, cU, XU] = UU;
        return {
          open: !0,
          orders: pU.map(ia),
          tracked: aU,
          sellLines: EU,
          goldenLines: cU,
          level: XU,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let UU = this.toView(this.board);
        for (const pU of this.commands.getPending()) UU = Ja(UU, pU);
        return {
          ...UU,
          selectedProduce: this.pickProduce(UU)
        }
      }
      settleView() {
        const UU = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = UU.selectedProduce), UU
      }
      pickProduce(UU) {
        var pU, aU;
        const EU = this.selectedProduce;
        if (EU && ta(UU, EU)) return EU;
        if (EU) return {
          item: EU.item,
          golden: !1
        };
        const [cU, XU] = null !== (pU = null !== (aU = UU.goldenLines[0]) && void 0 !== aU ? aU : UU.sellLines.find((UU => {
          let [, , pU] = UU;
          return pU > 0
        }))) && void 0 !== pU ? pU : UU.sellLines[0];
        return {
          item: cU,
          golden: null !== XU
        }
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var XE = aU(2032);

    function dE() {
      const UU = (0, cU.useRef)(null);
      return (0, XE.c)(UU), (0, fU.jsx)("span", {
        ref: UU,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function HE(UU) {
      let {
        item: pU,
        golden: aU
      } = UU;
      return (0, fU.jsx)("span", {
        className: MU()("GreenvilleFarmProduce", {
          Golden: aU
        }),
        children: (0, fU.jsx)(Bp, {
          item: pU
        })
      })
    }

    function sE(UU) {
      let {
        item: pU,
        goldenNameKey: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return null !== aU ? (0, fU.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: EU(aU)
      }) : (0, fU.jsx)(zp, {
        item: pU
      })
    }
    const hE = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function DE(UU, pU) {
      return UU.accepted ? UU.ready ? "Ready" : pU ? "Tracking" : "Accepted" : "New"
    }

    function vE(UU) {
      return UU.needs.some((UU => {
        let [, pU] = UU;
        return null !== pU
      }))
    }

    function AE(UU) {
      let {
        order: pU
      } = UU;
      const [aU, EU] = pU.needs[0];
      return (0, fU.jsx)(HE, {
        item: aU,
        golden: null !== EU
      })
    }

    function nE(UU) {
      let {
        state: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return (0, fU.jsx)("span", {
        className: MU()("GreenvilleBoardBadge GreenvilleFarmState", pU),
        children: aU(hE[pU])
      })
    }

    function ME(UU) {
      let {
        needs: pU
      } = UU;
      return (0, fU.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: pU.map((UU => {
          let [pU, aU, EU, cU] = UU;
          const XU = cU >= EU;
          return (0, fU.jsxs)("span", {
            className: MU()("GreenvilleFarmNeed", {
              Met: XU,
              Golden: null !== aU
            }),
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, fU.jsx)(HE, {
                item: pU,
                golden: null !== aU
              })
            }), (0, fU.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, fU.jsx)(sE, {
                item: pU,
                goldenNameKey: aU
              })
            }), (0, fU.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [XU && "\u2713 ", Math.min(cU, EU), "/", EU]
            })]
          }, `${pU}|${aU}`)
        }))
      })
    }

    function KE(UU) {
      let {
        order: pU,
        inTile: aU = !1
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, fU.jsx)(va, {
          amount: pU.gold,
          inTile: aU
        }), (0, fU.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: EU("greenvilleGame:boardExpGain", {
            exp: pU.exp
          })
        })]
      })
    }

    function VE(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), cU = pU.orders[pU.selectedOrder], {
        slot: XU,
        nameKey: dU,
        needs: HU,
        accepted: sU,
        ready: hU
      } = cU, DU = XU === pU.tracked, vU = Ma(XU, sU, aU.accept), AU = HU.reduce(((UU, pU) => {
        let [, , aU, EU] = pU;
        return UU + Math.max(0, aU - EU)
      }), 0);
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(AE, {
          order: cU
        }),
        name: EU(dU),
        badges: (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)(nE, {
            state: DE(cU, DU)
          }), vE(cU) && (0, fU.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: EU("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, fU.jsx)(ME, {
          needs: HU
        }), (0, fU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:farmBoardReward")
            }), (0, fU.jsx)("dd", {
              children: (0, fU.jsx)(KE, {
                order: cU
              })
            })]
          })
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!sU && (0, fU.jsx)(Fp.c, {
            onClick: vU,
            children: EU("greenvilleGame:farmOrderAccept")
          }), sU && DU && (0, fU.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, fU.jsx)(Rp.d, {
              name: "crosshairs"
            }), EU("greenvilleGame:farmOrderTracking")]
          }), sU && !DU && (0, fU.jsx)(Fp.V, {
            onClick: () => {
              aU.track(XU)
            },
            children: EU("greenvilleGame:farmOrderTrack")
          }), sU && (0, fU.jsx)(Fp.j, {
            disabled: !hU,
            loading: pU.delivering.includes(XU),
            onClick: () => {
              aU.deliver(XU)
            },
            children: EU("greenvilleGame:farmOrderDeliver")
          }), sU && !hU && (0, fU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EU("greenvilleGame:farmBoardMissing", {
              count: AU
            })
          })]
        })]
      })
    }

    function bE(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(Lp, {
          roomy: !0,
          children: pU.orders.map((UU => (0, fU.jsxs)(Gp, {
            icon: (0, fU.jsx)(AE, {
              order: UU
            }),
            name: EU(UU.nameKey),
            selected: UU.slot === pU.selectedOrder,
            className: MU()("GreenvilleFarmBasket", {
              WantsGolden: vE(UU)
            }),
            onSelect: () => {
              aU.selectOrder(UU.slot)
            },
            children: [(0, fU.jsx)(nE, {
              state: DE(UU, UU.slot === pU.tracked)
            }), (0, fU.jsx)(ME, {
              needs: UU.needs
            }), (0, fU.jsx)(KE, {
              order: UU,
              inTile: !0
            })]
          }, UU.slot)))
        }), (0, fU.jsx)(VE, {
          view: pU,
          controller: aU
        })]
      })
    }

    function CE(UU) {
      let {
        line: pU,
        selected: aU,
        onSelect: EU
      } = UU;
      const [cU, XU, dU, , HU] = pU, sU = null !== XU;
      return (0, fU.jsxs)(Gp, {
        icon: (0, fU.jsx)(HE, {
          item: cU,
          golden: sU
        }),
        name: (0, fU.jsx)(sE, {
          item: cU,
          goldenNameKey: XU
        }),
        selected: aU,
        className: MU()("GreenvilleFarmCrate", {
          Golden: sU,
          Empty: 0 === dU
        }),
        onSelect: EU,
        children: [sU && (0, fU.jsx)(dE, {}), dU > 0 && (0, fU.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", dU]
        }), (0, fU.jsx)(va, {
          amount: HU,
          inTile: !0
        })]
      })
    }

    function rE(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), cU = [...pU.sellLines, ...pU.goldenLines], XU = cU.some((UU => ea(UU, !1) > 0)), dU = cU.some((UU => ea(UU, !0) > 0));
      return (0, fU.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, fU.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: EU("greenvilleGame:farmBoardPrices")
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, fU.jsx)(Fp.c, {
            disabled: !XU,
            onClick: aU.sellSpare,
            children: EU("greenvilleGame:farmStallSellSurplus")
          }), (0, fU.jsx)(Fp.K, {
            disabled: !dU,
            onClick: aU.sellAll,
            children: EU("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function TE(UU) {
      let {
        line: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), [cU, XU, dU, HU, sU] = pU, hU = null !== XU, DU = ea(pU, !1);
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(HE, {
          item: cU,
          golden: hU
        }),
        name: (0, fU.jsx)(sE, {
          item: cU,
          goldenNameKey: XU
        }),
        badges: hU && (0, fU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: EU("greenvilleGame:farmBoardGolden")
        }),
        children: [hU && (0, fU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: EU("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, fU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:boardYouHave")
            }), (0, fU.jsx)("dd", {
              children: dU
            })]
          }), HU > 0 && (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:farmBoardKept")
            }), (0, fU.jsx)("dd", {
              children: HU
            })]
          }), (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:farmBoardSpare")
            }), (0, fU.jsx)("dd", {
              children: DU
            })]
          }), (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: EU("greenvilleGame:farmBoardPriceEach")
            }), (0, fU.jsx)("dd", {
              children: (0, fU.jsx)(va, {
                amount: sU
              })
            })]
          })]
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [DU > 0 && (0, fU.jsx)(Fp.j, {
            onClick: () => {
              aU.sell(cU, hU)
            },
            children: EU("greenvilleGame:farmBoardSell", {
              count: DU
            })
          }), 0 === dU && (0, fU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EU("greenvilleGame:farmStallNothing")
          }), dU > 0 && 0 === DU && (0, fU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: EU("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function fE(UU) {
      let {
        view: pU,
        produce: aU,
        controller: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), XU = UU => {
        const [pU, cU] = UU;
        return (0, fU.jsx)(CE, {
          line: UU,
          selected: Qa(UU, aU),
          onSelect: () => {
            EU.selectProduce({
              item: pU,
              golden: null !== cU
            })
          }
        }, `${pU}|${null!==cU}`)
      };
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsxs)(Lp, {
          children: [(0, fU.jsx)(rE, {
            view: pU,
            controller: EU
          }), pU.goldenLines.length > 0 && (0, fU.jsxs)(fU.Fragment, {
            children: [(0, fU.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: cU("greenvilleGame:farmBoardGoldenCrops")
            }), pU.goldenLines.map(XU), (0, fU.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), pU.sellLines.map(XU)]
        }), (0, fU.jsx)(TE, {
          line: ta(pU, aU),
          controller: EU
        })]
      })
    }

    function WE(UU) {
      const {
        t: pU
      } = (0, BU.J)();
      return "delivered" === UU.kind ? pU("greenvilleGame:tillieDelivered", {
        order: pU(UU.nameKey),
        gold: UU.gold
      }) : "sold" === UU.kind ? pU("greenvilleGame:tillieSold", {
        count: UU.count,
        gold: UU.gold
      }) : pU("greenvilleGame:tillieGreet")
    }

    function qE(UU) {
      return UU.orders.filter((UU => UU.accepted && UU.ready)).length
    }

    function lE(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, CU.e)(pE, pU.getView()),
        {
          t: EU
        } = (0, BU.J)(),
        cU = WE(aU.line),
        XU = aU.selectedProduce;
      if (null === XU) return null;
      const dU = qE(aU);
      return (0, fU.jsxs)(Yp, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, fU.jsx)(na, {
          children: (0, fU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EU("greenvilleGame:farmBoardLevel", {
              level: aU.level
            })
          })
        }),
        tabs: (0, fU.jsx)(Np, {
          tabs: [{
            id: "orders",
            label: EU("greenvilleGame:farmBoardOrdersTab"),
            badge: dU > 0 && (0, fU.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: EU("greenvilleGame:farmBoardReadyCount", {
                count: dU
              })
            })
          }, {
            id: "stall",
            label: EU("greenvilleGame:farmBoardStallTab")
          }],
          selected: aU.tab,
          onSelect: pU.selectTab
        }),
        status: {
          speaker: EU("greenvilleGame:farmTillieName"),
          line: cU
        },
        children: ["orders" === aU.tab && (0, fU.jsx)(bE, {
          view: aU,
          controller: pU
        }), "stall" === aU.tab && (0, fU.jsx)(fE, {
          view: aU,
          produce: XU,
          controller: pU
        })]
      })
    }
    var RE = aU(66800);

    function FE(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(aE, null);
      const {
        t: aU
      } = (0, BU.J)(), EU = pU.getTracker();
      return null === EU ? null : (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, fU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aU(EU.nameKey)
        }), (0, fU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: EU.needs.map((UU => {
            let [pU, EU, cU, XU] = UU;
            return (0, fU.jsxs)("li", {
              className: MU()("GreenvilleTrackerRow", {
                Done: XU >= cU,
                Golden: null !== EU
              }),
              children: [(0, fU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fU.jsx)(VU.d, {
                  itemName: pU,
                  amount: 0
                })
              }), (0, fU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === EU ? (0, RE.h)(aU, pU) : aU(EU)
              }), (0, fU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(XU, cU), "/", cU]
              })]
            }, `${pU}|${EU}`)
          }))
        }), EU.ready && (0, fU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aU("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const PE = "greenvillePlaceView",
      IE = "greenvilleMoodView";
    class ZE {
      constructor(UU, pU) {
        this.publishPlace = UU, this.publishMood = pU, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      bA(UU) {
        const pU = performance.now();
        switch (UU[0]) {
          case "hudMood": {
            const [, aU, EU, cU, XU, dU, HU] = UU;
            return this.mood = {
              energy: aU,
              earningsPercent: EU,
              breakEvenEnergy: cU,
              restedEndsAt: XU > 0 ? pU + XU : 0,
              adBoosted: dU,
              luckPercent: HU
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [pU, aU, EU] = UU;
            this.place = {
              kind: pU,
              place: aU,
              levels: EU
            };
            break
          }
          case "hudJob": {
            const [pU, aU, EU, cU, XU, dU, HU, sU, hU] = UU;
            this.place = {
              kind: pU,
              place: aU,
              job: EU,
              level: cU,
              expInto: XU,
              expNeeded: dU,
              status: null === HU ? null : xE(HU),
              next: null === sU ? null : {
                item: sU[0],
                nameKey: sU[1],
                level: sU[2]
              },
              stats: hU.map((UU => {
                let [pU, aU, EU, cU] = UU;
                return {
                  stat: pU,
                  value: aU,
                  max: EU,
                  boosted: cU
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [aU, EU, cU, XU, dU, HU, sU, hU, DU] = UU;
            this.place = {
              kind: aU,
              houseName: EU,
              ownerName: cU,
              isOwner: XU,
              visitorsAllowed: dU,
              pvp: HU,
              parkour: sU,
              runStartedAt: hU < 0 ? null : this.getRunStart(pU - hU),
              bestTimes: DU.map((UU => {
                let [pU, aU] = UU;
                return {
                  playerName: pU,
                  seconds: aU
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [pU, aU, EU] = UU;
            this.place = {
              kind: pU,
              eliminations: aU,
              wins: EU
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(UU) {
        var pU;
        const aU = "hudHome" === (null === (pU = this.place) || void 0 === pU ? void 0 : pU.kind) ? this.place.runStartedAt : null;
        return null !== aU && Math.abs(aU - UU) < 500 ? aU : UU
      }
    }

    function xE(UU) {
      switch (UU[0]) {
        case "hudTier":
          return {
            kind: UU[0], tierKey: UU[1], locked: UU[2]
          };
        case "hudBay":
          return {
            kind: UU[0], materialKey: UU[1], objectKey: UU[2], percent: UU[3]
          };
        case "hudBayEmpty":
          return {
            kind: UU[0]
          };
        case "hudFarmTier":
          return {
            kind: UU[0], goldenPercent: UU[1]
          }
      }
    }
    var zE = aU(7209),
      BE = aU(1473),
      uE = aU(1199),
      YE = aU(3955),
      NE = aU(1639),
      LE = aU(951);
    const GE = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      SE = LE.f.vA,
      iE = 1e3 * SE,
      jE = SE,
      eE = jE + 2 * SE,
      QE = 4 * eE + jE;

    function tE(UU, pU, aU) {
      return pU >= UU.x0 && pU <= UU.x1 && aU >= UU.z0 && aU <= UU.z1
    }
    const JE = GE.g,
      yE = Object.fromEntries(Object.entries(GE.e).map((UU => {
        let [pU, {
          name: aU
        }] = UU;
        return [pU, aU]
      })));

    function kE(UU, pU) {
      return [iE + jE + UU * eE, iE + jE + pU * eE]
    }

    function oE() {
      const UU = [];
      JE.forEach(((pU, aU) => {
        pU.forEach(((pU, EU) => {
          if ("residential" !== pU.kind) return;
          const [cU, XU] = kE(EU, aU);
          for (const [aU, dU, HU] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) UU.push({
            chunk: [cU / SE + aU, 0, XU / SE + dU],
            facing: HU,
            neighbourhood: pU.name
          })
        }))
      }));
      const pU = iE + QE / 2,
        aU = UU => {
          let {
            chunk: aU
          } = UU;
          return Math.hypot(aU[0] * SE + SE / 2 - pU, aU[2] * SE + SE / 2 - pU)
        };
      return UU.sort(((UU, pU) => aU(UU) - aU(pU)))
    }

    function gE(UU, pU, aU) {
      const EU = UU[0] * SE,
        cU = UU[2] * SE,
        XU = SE / 2 + .5;
      return "north" === pU ? [EU + XU, cU - aU] : [EU + SE - XU, cU + SE + aU]
    }
    const mE = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      wE = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function OE(UU, pU) {
      switch (pU) {
        case "quarry":
          return yE.quarry;
        case "demolitionYard":
          return yE.industry;
        case "marketStreet":
          return yE.market;
        case "farm":
          return yE.farm;
        case "lumberMill":
          return yE.lumberMill;
        case "supermarket":
          return UU("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return UU(`greenvilleGame:${pU}`)
      }
    }

    function Uc(UU, pU, aU, EU, cU) {
      if (EU) return {
        key: "sewers",
        name: UU("greenvilleGame:placeSewers"),
        eyebrow: null
      };
      switch (pU.kind) {
        case "hudTown":
          return "city" !== pU.place ? {
            key: pU.place,
            name: UU(`greenvilleGame:${pU.place}`),
            eyebrow: null
          } : "tile" === aU.kind ? {
            key: `place|${yE[aU.district]}`,
            name: yE[aU.district],
            eyebrow: null
          } : "outside" === aU.kind ? {
            key: "city|outside",
            name: UU("greenvilleGame:placeGreenville"),
            eyebrow: null
          } : null;
        case "hudJob": {
          const aU = OE(UU, pU.place);
          return {
            key: `place|${aU}`,
            name: aU,
            eyebrow: null
          }
        }
        case "hudHome": {
          const aU = pU.isOwner ? UU("greenvilleGame:placeYourHouse") : UU("greenvilleGame:homePlayersHouse", {
              player: (0, NE.d)(pU.ownerName, cU)
            }),
            EU = `home|${pU.ownerName}|${pU.houseName}`;
          return null === pU.houseName ? {
            key: EU,
            name: aU,
            eyebrow: null
          } : {
            key: EU,
            name: pU.houseName,
            eyebrow: aU
          }
        }
        case "hudSpleef":
          return {
            key: "spleef", name: UU("greenvilleGame:placeSpleef"), eyebrow: null
          }
      }
    }

    function pc(UU) {
      let {
        controller: pU,
        children: aU
      } = UU;
      (0, CU.e)(PE, null);
      const [EU, XU] = (0, cU.useState)(null), [dU, HU] = (0, cU.useState)(null);
      (0, zE.u)(dU, ".RightElements"), ac(EU);
      const sU = pU.getPlace(),
        hU = "hudTown" === (null === sU || void 0 === sU ? void 0 : sU.kind) ? sU : null;
      return (0, fU.jsx)(KU.d, {
        placement: "topRight",
        children: (0, fU.jsx)("div", {
          ref: XU,
          className: "GreenvilleHudColumn",
          children: (0, fU.jsxs)("div", {
            ref: HU,
            className: "GreenvilleHudColumnStack",
            children: [aU, hU && (0, fU.jsx)(cc, {
              levels: hU.levels
            }), "hudJob" === (null === sU || void 0 === sU ? void 0 : sU.kind) && (0, fU.jsx)(Xc, {
              job: sU
            }), "hudHome" === (null === sU || void 0 === sU ? void 0 : sU.kind) && sU.bestTimes.length > 0 && (0, fU.jsx)(dc, {
              home: sU
            }), "hudSpleef" === (null === sU || void 0 === sU ? void 0 : sU.kind) && (0, fU.jsx)(Xp.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, fU.jsx)(Ec, {
                rows: [
                  ["greenvilleGame:spleefEliminations", sU.eliminations],
                  ["greenvilleGame:spleefWins", sU.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function ac(UU) {
      const pU = (0, YE.d)(KU.k),
        aU = (0, uE.m)(BE.v);
      (0, cU.useLayoutEffect)((() => {
        if (!UU || null === pU || !aU) return;
        const EU = new ResizeObserver((() => {
          UU.style.setProperty("--greenville-top-bar-below", `${Math.ceil(pU-UU.getBoundingClientRect().top)}px`)
        }));
        return EU.observe(UU, {
          box: "border-box"
        }), () => {
          EU.disconnect(), UU.style.removeProperty("--greenville-top-bar-below")
        }
      }), [UU, pU, aU])
    }

    function Ec(UU) {
      let {
        rows: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return (0, fU.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: pU.map((UU => {
          let [pU, EU] = UU;
          return (0, fU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aU(pU)
            }), (0, fU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Ep.g)(EU)
            })]
          }, pU)
        }))
      })
    }

    function cc(UU) {
      let {
        levels: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, fU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aU("greenvilleGame:jobs")
        }), (0, fU.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: EU.map(((UU, EU) => {
            const cU = pU[EU],
              XU = aU(`greenvilleGame:${UU}`);
            return (0, fU.jsxs)("li", {
              className: MU()("GreenvilleJobsStripJob", {
                Max: cU >= 50
              }),
              "aria-label": aU("greenvilleGame:jobLevel", {
                job: XU,
                level: cU
              }),
              children: [(0, fU.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, fU.jsx)(VU.d, {
                  itemName: mE[UU],
                  amount: 0
                })
              }), (0, fU.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: XU
              }), (0, fU.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: aU("greenvilleGame:levelShort", {
                  level: cU
                })
              })]
            }, UU)
          }))
        })]
      })
    }

    function Xc(UU) {
      let {
        job: {
          stats: pU,
          next: aU
        }
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)(fU.Fragment, {
        children: [pU.length > 0 && (0, fU.jsx)(Xp.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, fU.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: pU.map((UU => {
              let {
                stat: pU,
                value: aU,
                max: cU,
                boosted: XU
              } = UU;
              return (0, fU.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, fU.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: EU(wE[pU])
                }), (0, fU.jsxs)("span", {
                  className: MU()("GreenvilleTrackerValue", {
                    Boosted: XU
                  }),
                  children: [(0, Ep.g)(aU), null !== cU && `/${(0,Ep.g)(cU)}`]
                })]
              }, pU)
            }))
          })
        }), null !== aU && (0, fU.jsxs)(Xp.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: EU("greenvilleGame:nextUnlock")
          }), (0, fU.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, fU.jsx)(VU.d, {
                itemName: aU.item,
                amount: 0
              })
            }), (0, fU.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, fU.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: EU(aU.nameKey)
              }), (0, fU.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: EU("greenvilleGame:unlockAtLevel", {
                  level: aU.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function dc(UU) {
      let {
        home: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, BU.J)(), cU = (0, Da.l)("hiddenPlayerNames");
      return (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, fU.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, fU.jsx)(Rp.d, {
            name: "trophy"
          }), aU("greenvilleGame:parkourBestTimes")]
        }), (0, fU.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: pU.bestTimes.slice(0, 3).map(((UU, pU) => {
            let {
              playerName: XU,
              seconds: dU
            } = UU;
            return (0, fU.jsxs)("li", {
              className: MU()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === pU
              }),
              children: [(0, fU.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: pU + 1
              }), (0, fU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, NE.d)(XU, cU)
              }), (0, fU.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: aU("greenvilleGame:parkourTime", {
                  seconds: dU.toLocaleString(EU.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${pU}|${XU}`)
          }))
        })]
      })
    }
    const Hc = "greenvilleLevelUpsView";
    class sc {
      constructor(UU) {
        this.publishReveals = UU, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = UU => {
          var pU, aU;
          this.dispose(), this.heldAfterToken = null !== (pU = null === (aU = this.reveals[0]) || void 0 === aU ? void 0 : aU.token) && void 0 !== pU ? pU : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), UU)
        }, this.celebrate = (UU, pU) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: UU,
            gold: pU,
            token: ++this.token
          }])
        }, this.revealed = UU => {
          this.setReveals(this.reveals.filter((pU => pU.token !== UU)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((UU => UU.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      bA(UU) {
        const [pU, aU, EU] = UU;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: pU,
          level: aU,
          unlocks: EU.map((UU => {
            let [pU, aU, EU] = UU;
            return {
              item: pU,
              nameKey: aU,
              level: EU
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(UU) {
        this.reveals = UU, this.publishReveals(this.getReveals())
      }
    }
    const hc = [{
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
      Dc = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      vc = Array.from({
        length: 16
      }, ((UU, pU) => ({
        "--angle": 360 * pU / 16 + pU % 3 * 7 + "deg",
        "--distance": 5 + pU % 4 * 1.2 + "rem",
        "--delay": pU % 5 * 30 + "ms"
      })));

    function Ac(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(Hc, null);
      const aU = pU.getReveals();
      return 0 === aU.length ? null : (0, ZU.createPortal)((0, fU.jsx)(nc, {
        reveal: aU[0],
        onDone: pU.revealed
      }, aU[0].token), (0, uU.d)())
    }

    function nc(UU) {
      let {
        reveal: pU,
        onDone: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), XU = (0, cU.useRef)(null), dU = "levelUp" === pU.kind ? pU.unlocks : [], HU = 0 === dU.length ? 2600 : 4200;
      return (0, cU.useLayoutEffect)((() => {
        const UU = document.querySelector(".GreenvilleTopBar");
        UU && XU.current.style.setProperty("--top-bar-bottom", `${UU.getBoundingClientRect().bottom}px`)
      }), []), (0, cU.useEffect)((() => {
        const UU = XU.current.animate(hc, {
          duration: HU,
          fill: "both"
        });
        return UU.onfinish = () => {
          aU(pU.token)
        }, () => {
          UU.onfinish = null, UU.cancel()
        }
      }), [pU, HU, aU]), (0, fU.jsxs)("div", {
        ref: XU,
        className: MU()("GreenvilleLevelUpReveal", {
          Plain: 0 === dU.length
        }),
        style: {
          "--reveal-ms": `${HU}ms`,
          "--unlock-count": dU.length
        },
        role: "status",
        children: [dU.length > 0 && (0, fU.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, fU.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, fU.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, fU.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, fU.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: vc.map(((UU, pU) => (0, fU.jsx)("span", {
                style: UU
              }, pU)))
            }), (0, fU.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: dU.map((UU => (0, fU.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, fU.jsx)(VU.d, {
                  itemName: UU.item,
                  amount: 0
                })
              }, `${UU.level}|${UU.nameKey}`)))
            })]
          })
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === pU.kind && (0, fU.jsx)(Mc, {
            levelUp: pU
          }), "celebration" === pU.kind && (0, fU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: EU(Dc[pU.celebration], {
              gold: (0, Ep.g)(pU.gold)
            })
          })]
        })]
      })
    }

    function Mc(UU) {
      let {
        levelUp: {
          job: pU,
          level: aU,
          unlocks: EU
        }
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), XU = cU(`greenvilleGame:${pU}`);
      return (0, fU.jsxs)(fU.Fragment, {
        children: [EU.length > 0 && (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: cU("greenvilleGame:levelUpUnlockHeading", {
              job: XU,
              level: 1 === EU.length ? EU[0].level : aU
            })
          }), (0, fU.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: EU.map((UU => (0, fU.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: cU(UU.nameKey)
            }, `${UU.level}|${UU.nameKey}`)))
          })]
        }), 0 === EU.length && (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: cU("greenvilleGame:levelUpHeading")
          }), (0, fU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: cU("greenvilleGame:jobLevel", {
              job: XU,
              level: aU
            })
          })]
        })]
      })
    }
    const Kc = "greenvilleMarketView";

    function Vc(UU) {
      return UU.map((UU => {
        let [pU, aU, EU, cU, XU, dU] = UU;
        return {
          key: `${pU}|${aU}|${EU}|${cU}|${XU}`,
          icon: pU,
          target: [aU, EU, cU],
          item: XU,
          label: dU
        }
      }))
    }

    function bc(UU, pU) {
      return pU > 0 ? UU + pU : 0
    }
    class Cc {
      constructor(UU) {
        this.Ov = UU, this.view = null
      }
      getView() {
        return this.view
      }
      bA(UU) {
        const pU = performance.now();
        switch (UU[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [aU, EU, cU, XU, dU, HU] = UU;
            this.view = {
              job: {
                kind: aU,
                goods: EU,
                shelves: XU,
                speedyEndsAt: bc(pU, dU),
                onTimeEndsAt: bc(pU, HU)
              },
              waypoints: Vc(cU)
            };
            break
          }
          case "marketStock": {
            const [aU, EU, cU, XU, dU] = UU;
            this.view = {
              job: {
                kind: aU,
                goods: EU,
                shelves: [],
                speedyEndsAt: bc(pU, XU),
                onTimeEndsAt: bc(pU, dU)
              },
              waypoints: Vc(cU)
            };
            break
          }
          case "marketDeliver": {
            const [aU, EU, cU, XU, dU, HU] = UU;
            this.view = {
              job: {
                kind: aU,
                parcelsLeft: EU,
                delivered: cU,
                gold: XU,
                endsAt: pU + HU
              },
              waypoints: Vc(dU)
            };
            break
          }
        }
        this.Ov(this.view)
      }
    }
    var rc = aU(43388);
    const Tc = [{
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

    function fc(UU) {
      var pU;
      let {
        controller: aU
      } = UU;
      (0, CU.e)(Kc, null);
      const EU = null === (pU = aU.getView()) || void 0 === pU ? void 0 : pU.job;
      return "marketDeliver" !== (null === EU || void 0 === EU ? void 0 : EU.kind) ? null : (0, fU.jsx)(KU.d, {
        placement: "topCentre",
        children: (0, fU.jsx)(Wc, {
          endsAt: EU.endsAt,
          delivered: EU.delivered
        })
      })
    }

    function Wc(UU) {
      let {
        endsAt: pU,
        delivered: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), XU = (0, rc.g)(pU), dU = (0, cU.useRef)(null), HU = (0, cU.useRef)(null), sU = (0, cU.useRef)({
        endsAt: pU,
        delivered: aU
      }), [hU, vU] = (0, cU.useState)(null);
      return (0, cU.useLayoutEffect)((() => {
        const UU = aU > sU.current.delivered ? Math.round((pU - sU.current.endsAt) / 1e3) : 0;
        var EU;
        (sU.current = {
          endsAt: pU,
          delivered: aU
        }, UU <= 0) || (vU((pU => {
          var aU;
          return {
            seconds: UU,
            token: (null !== (aU = null === pU || void 0 === pU ? void 0 : pU.token) && void 0 !== aU ? aU : 0) + 1
          }
        })), (0, DU.b)() || (null === (EU = HU.current) || void 0 === EU || EU.cancel(), HU.current = dU.current.animate(Tc, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [pU, aU]), (0, cU.useEffect)((() => () => {
        var UU;
        null === (UU = HU.current) || void 0 === UU || UU.cancel()
      }), []), (0, fU.jsxs)("div", {
        className: MU()("GreenvilleMarketCountdown Market", {
          Urgent: XU < 10
        }),
        role: "timer",
        children: [(0, fU.jsx)("div", {
          ref: dU,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, rc.c)(XU)
        }), null !== hU && (0, fU.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            vU(null)
          },
          children: EU("greenvilleGame:marketCountdownAdded", {
            seconds: hU.seconds
          })
        }, hU.token)]
      })
    }

    function qc(UU) {
      var pU;
      let {
        controller: aU
      } = UU;
      (0, CU.e)(Kc, null);
      const EU = null === (pU = aU.getView()) || void 0 === pU ? void 0 : pU.job;
      return EU ? (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === EU.kind && (0, fU.jsx)(Fc, {
          shift: EU
        }), "marketDeliver" !== EU.kind && (0, fU.jsx)(lc, {
          task: EU
        })]
      }) : null
    }

    function lc(UU) {
      let {
        task: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)(), EU = "marketPick" === pU.kind && pU.goods.every((UU => {
        let [, pU] = UU;
        return 0 === pU
      }));
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aU("marketPick" === pU.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, fU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pU.goods.map((UU => {
            let [pU, EU, cU] = UU;
            return (0, fU.jsxs)("li", {
              className: MU()("GreenvilleTrackerRow", {
                Done: 0 === EU
              }),
              children: [(0, fU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fU.jsx)(VU.d, {
                  itemName: pU,
                  amount: 0
                })
              }), (0, fU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, RE.h)(aU, pU)
              }), (0, fU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [cU - EU, "/", cU]
              })]
            }, pU)
          }))
        }), EU && (0, fU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aU("greenvilleGame:marketPanelReturn")
        }), (0, fU.jsx)(Rc, {
          speedyEndsAt: pU.speedyEndsAt,
          onTimeEndsAt: pU.onTimeEndsAt
        })]
      })
    }

    function Rc(UU) {
      let {
        speedyEndsAt: pU,
        onTimeEndsAt: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), cU = (0, rc.g)(pU), XU = (0, rc.g)(aU);
      return cU > 0 ? (0, fU.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: EU("greenvilleGame:marketPanelSpeedy", {
          seconds: cU
        })
      }) : XU > 0 ? (0, fU.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: EU("greenvilleGame:marketPanelOnTime", {
          seconds: XU
        })
      }) : null
    }

    function Fc(UU) {
      let {
        shift: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aU("greenvilleGame:marketPanelDeliveries")
        }), (0, fU.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, fU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aU("greenvilleGame:marketPanelParcels")
            }), (0, fU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: pU.parcelsLeft
            })]
          }), (0, fU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aU("greenvilleGame:marketPanelDelivered")
            }), (0, fU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: pU.delivered
            })]
          }), (0, fU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aU("greenvilleGame:marketPanelEarned")
            }), (0, fU.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, fU.jsx)(VU.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, fU.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Ep.g)(pU.gold)
            })]
          })]
        }), 0 === pU.parcelsLeft && (0, fU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aU("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Pc = aU(66608);
    const Ic = [1, .8, .2],
      Zc = .02,
      xc = [];
    class zc {
      constructor(UU, pU) {
        this.api = UU, this.market = pU, this.shelves = xc, this.goods = new Map
      }
      frame() {
        var UU;
        const pU = null === (UU = this.market.getView()) || void 0 === UU ? void 0 : UU.job,
          aU = "marketPick" === (null === pU || void 0 === pU ? void 0 : pU.kind) ? pU.shelves : xc;
        if (aU !== this.shelves) {
          this.shelves = aU;
          for (const [UU, pU] of this.goods) {
            aU.some((pU => {
              let [aU] = pU;
              return aU === UU
            })) || (this.disposeMeshes(pU), this.goods.delete(UU))
          }
          for (const [UU, pU] of aU) this.goods.has(UU) || this.goods.set(UU, [this.buildMesh(pU, !1), this.buildMesh(pU, !0)])
        }
      }
      dispose() {
        for (const UU of this.goods.values()) this.disposeMeshes(UU);
        this.goods.clear(), this.shelves = xc
      }
      buildMesh(UU, pU) {
        const aU = [UU[0], UU[1], UU[2]],
          EU = [],
          cU = [];
        for (let XU = 0; XU < UU.length; XU += 6) {
          const dU = [UU[XU] - aU[0] - Zc, UU[XU + 1] - aU[1] - Zc, UU[XU + 2] - aU[2] - Zc],
            HU = [UU[XU + 3] - aU[0] + Zc, UU[XU + 4] - aU[1] + Zc, UU[XU + 5] - aU[2] + Zc],
            sU = [HU[0] - dU[0], HU[1] - dU[1], HU[2] - dU[2]],
            hU = [(dU[0] + HU[0]) / 2, (dU[1] + HU[1]) / 2, (dU[2] + HU[2]) / 2];
          pU ? (0, Pc.d)(EU, cU, hU, sU, .06) : (0, Pc.f)(EU, cU, hU, sU)
        }
        return this.api.createGameMesh({
          positions: EU,
          indices: cU
        }, {
          rgb: Ic,
          alpha: pU ? .85 : .14
        }, aU)
      }
      disposeMeshes(UU) {
        for (const pU of UU) this.api.disposeGameMesh(pU)
      }
    }
    const Bc = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      uc = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Yc(UU) {
      let {
        market: pU,
        markers: aU
      } = UU;
      (0, CU.e)(Kc, null);
      const EU = pU.getView();
      if (null === EU || void 0 === EU || !EU.waypoints.length) return null;
      const {
        job: cU,
        waypoints: XU
      } = EU, dU = "marketDeliver" === cU.kind ? [] : cU.goods;
      return (0, fU.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: XU.map((UU => {
          var pU, EU;
          return (0, fU.jsx)(Nc, {
            waypoint: UU,
            left: null !== (pU = null === (EU = dU.find((pU => {
              let [aU] = pU;
              return aU === UU.item
            }))) || void 0 === EU ? void 0 : EU[1]) && void 0 !== pU ? pU : null,
            bind: aU.waypoints.bindMarker(UU.key)
          }, UU.key)
        }))
      })
    }

    function Nc(UU) {
      let {
        waypoint: {
          icon: pU,
          item: aU,
          label: EU
        },
        left: cU,
        bind: XU
      } = UU;
      return (0, fU.jsxs)(Lc, {
        bind: XU,
        look: uc[pU],
        label: EU,
        children: [null !== aU && (0, fU.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, fU.jsx)(VU.d, {
            itemName: aU,
            amount: 0
          })
        }), null !== cU && (0, fU.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", cU]
        }), null === aU && (0, fU.jsx)(Rp.d, {
          name: Bc[pU]
        })]
      })
    }

    function Lc(UU) {
      let {
        bind: pU,
        look: aU,
        label: EU,
        extra: cU,
        children: XU
      } = UU;
      return (0, fU.jsxs)("div", {
        ref: pU,
        className: MU()("GreenvilleMarketWaypoint", {
          House: "house" === aU,
          Shelf: "shelf" === aU
        }),
        children: ["house" === aU && (0, fU.jsx)(Gc, {}), (0, fU.jsx)(Xp.e, {
          level: "plain" === aU ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: XU
        }), cU, (0, fU.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== EU && (0, fU.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: EU
          }), (0, fU.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Gc() {
      const UU = (0, cU.useRef)(null);
      return (0, XE.c)(UU), (0, fU.jsx)("span", {
        ref: UU,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Sc = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class ic {
      constructor(UU) {
        this.market = UU, this.waypoints = new hU.e(Sc, "greenvilleGame:marketDistance")
      }
      frame(UU, pU) {
        this.waypoints.setRender(UU);
        const aU = this.market.getView();
        if (aU && this.waypoints.hasMarkers())
          for (const {
              key: EU,
              icon: cU,
              target: XU
            }
            of aU.waypoints) {
            const [UU, dU, HU] = XU;
            if (this.waypoints.update(EU, UU, dU + 1, HU, pU), "marketShelf" === cU && "marketPick" === aU.job.kind) {
              const aU = null !== pU && Math.hypot(UU - pU[0], HU - pU[2]) < 6;
              this.waypoints.toggleClass(EU, "Near", aU)
            }
          }
      }
    }
    const jc = "greenvilleMapView",
      ec = {
        open: !1
      };
    class Qc extends fp {
      constructor(UU, pU, aU) {
        super(ec, UU, pU), this.nav = aU, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(UU) {
        super.set(UU), this.nav.setFullMapOpen(UU.open)
      }
    }
    var tc = aU(67100),
      Jc = aU(67115);
    const yc = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function kc(UU, pU) {
      return pU.map(((pU, aU) => {
        const EU = pU.lastIndexOf(" "),
          cU = pU.slice(EU + 1);
        let XU = yc[cU];
        return void 0 === XU && (console.warn(`Greenville street "${pU}" has no suffix abbreviation`), XU = cU), {
          axis: UU,
          line: aU,
          name: pU,
          shortName: pU.slice(0, EU),
          suffix: XU
        }
      }))
    }
    const oc = {
        eastWest: kc("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: kc("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      gc = {
        kind: "outside"
      };

    function mc(UU, pU) {
      const aU = UU - iE,
        EU = pU - iE;
      if (aU < 0 || EU < 0 || aU >= QE || EU >= QE) return {
        kind: "outside"
      };
      const cU = Math.floor(aU / eE),
        XU = Math.floor(EU / eE),
        dU = aU - cU * eE - jE,
        HU = EU - XU * eE - jE;
      if (dU < 0 && HU < 0) return {
        kind: "junction",
        column: cU,
        row: XU
      };
      if (HU < 0) return {
        kind: "street",
        axis: "eastWest",
        line: XU,
        segment: cU
      };
      if (dU < 0) return {
        kind: "street",
        axis: "northSouth",
        line: cU,
        segment: XU
      };
      const sU = JE[XU][cU];
      return "residential" === sU.kind ? {
        kind: "plot",
        column: cU,
        row: XU,
        dx: Math.floor(dU / jE),
        dz: Math.floor(HU / jE),
        neighbourhood: sU.name
      } : {
        kind: "tile",
        column: cU,
        row: XU,
        district: sU.district
      }
    }

    function wc(UU, pU, aU) {
      return 100 * (UU + 1) + pU + (aU ? 1 : 0)
    }

    function Oc(UU, pU, aU, EU) {
      return {
        x0: iE + UU,
        z0: iE + pU,
        x1: iE + UU + aU - 1,
        z1: iE + pU + EU - 1
      }
    }
    let UX = null;

    function pX(UU, pU, aU) {
      const {
        eastWest: EU,
        northSouth: cU
      } = oc;
      switch (UU.kind) {
        case "outside":
          return gc;
        case "street": {
          const pU = UU.segment * eE + jE,
            aU = UU.line * eE;
          return {
            kind: "street",
            box: "eastWest" === UU.axis ? Oc(pU, aU, eE - jE, jE) : Oc(aU, pU, jE, eE - jE),
            street: oc[UU.axis][UU.line],
            block: 100 * (UU.segment + 1)
          }
        }
        case "junction": {
          const XU = Oc(UU.column * eE, UU.row * eE, jE, jE),
            dU = [EU[UU.row], cU[UU.column]],
            HU = "street" === (null === aU || void 0 === aU ? void 0 : aU.kind) ? aU.street : "junction" === (null === aU || void 0 === aU ? void 0 : aU.kind) ? aU.along : null,
            sU = HU && dU.includes(HU) ? HU : Math.abs(Math.sin(pU)) > Math.abs(Math.cos(pU)) ? dU[0] : dU[1];
          return {
            kind: "junction",
            box: XU,
            along: sU,
            cross: sU === dU[0] ? dU[1] : dU[0]
          }
        }
        case "plot": {
          const pU = UU.column * eE + jE + UU.dx * jE,
            aU = UU.row * eE + jE + UU.dz * jE,
            cU = 0 === UU.dz;
          return {
            kind: "plot",
            box: Oc(pU, aU, jE, jE),
            plotId: (XU = (iE + pU) / jE, dU = (iE + aU) / jE, UX || (UX = new Map(oE().map(((UU, pU) => {
              let {
                chunk: aU
              } = UU;
              return [`${aU[0]},${aU[2]}`, pU + 1]
            })))), UX.get(`${XU},${dU}`)),
            number: wc(UU.column, 0 === UU.dx ? 30 : 70, cU),
            street: EU[cU ? UU.row : UU.row + 1],
            neighbourhood: UU.neighbourhood
          }
        }
        case "tile": {
          const {
            column: pU,
            row: aU,
            district: cU
          } = UU;
          return {
            kind: "tile",
            box: Oc(pU * eE + jE, aU * eE + jE, eE - jE, eE - jE),
            district: cU,
            number: wc(pU, 50, !0),
            street: EU[aU]
          }
        }
      }
      var XU, dU
    }

    function aX(UU, pU, aU, EU) {
      if (EU && "outside" !== EU.kind) {
        const {
          box: aU
        } = EU;
        if (!tE(aU, UU, pU) && tE({
            x0: aU.x0 - 2,
            z0: aU.z0 - 2,
            x1: aU.x1 + 2,
            z1: aU.z1 + 2
          }, UU, pU)) return EU
      }
      return pX(mc(UU, pU), aU, EU)
    }

    function EX(UU) {
      switch (UU.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${UU.along.name}|${UU.cross.name}`;
        case "plot":
        case "tile":
          return `${UU.kind}|${UU.number}|${UU.street.name}`;
        case "street":
          return `street|${UU.block}|${UU.street.name}`
      }
    }
    const cX = LE.f.vA,
      XX = {
        origin: iE,
        size: QE,
        xc: -2 * cX,
        zc: 4 * cX
      },
      dX = new Set(["quarry", "industry"]);
    const HX = {
        origin: 1562 * cX,
        size: 13 * cX,
        xc: 0,
        zc: 5 * cX
      },
      sX = aU.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var hX = aU(67125),
      DX = aU(67108),
      vX = aU(44283),
      AX = aU(44279),
      nX = aU(979);
    const MX = LE.f.vA;
    class KX {
      constructor(UU, pU, aU) {
        this.api = UU, this.map = pU, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(MX, MX), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.gM = !1, this.ids = new Uint16Array(MX * MX), this.tops = new Int32Array(MX * MX), this.edgeIds = new Uint16Array(MX), this.edgeTops = new Int32Array(MX), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = UU => {
          this.cancelIdle = null;
          let pU = !1;
          const aU = performance.now();
          let EU = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const cU of this.order) {
              if (!this.readVersions(cU)) continue;
              const XU = !UU.didTimeout && UU.timeRemaining() < 2;
              if (!EU && (XU || performance.now() - aU > 6)) {
                pU = !0;
                break
              }
              EU = !1, this.versions.set(this.current, cU * this.layers), this.paint(cU % this.columns, Math.floor(cU / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(pU ? 0 : 500)
        };
        const {
          origin: EU,
          size: cU,
          xc: XU,
          zc: dU
        } = pU.area;
        this.columns = cU / MX, this.lowestLayer = XU / MX, this.layers = (dU - XU) / MX, this.plots = new Set(aU.map((UU => {
          let {
            chunkX: pU,
            chunkZ: aU
          } = UU;
          return aU * this.columns + pU
        }))), this.heights = new Int32Array(cU * cU).fill(vX.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = cU, this.canvas.height = cU, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== aU.length ? (this.focusOn(EU + cU / 2, EU + cU / 2), Promise.all([(0, AX.b)(), this.drawBakedMap()]).then((UU => {
          let [pU] = UU;
          this.colours = {
            lookup: pU,
            drawn: pU.getDrawnIds()
          }
        }), (UU => {
          console.error("Greenville map: block colours failed to load", UU)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(UU) {
        this.host = UU, null === UU || void 0 === UU || UU.replaceChildren(this.canvas)
      }
      focusOn(UU, pU) {
        const {
          columns: aU
        } = this, {
          origin: EU
        } = this.map.area, cU = Math.min(aU - 1, Math.max(0, Math.floor((UU - EU) / MX))), XU = Math.min(aU - 1, Math.max(0, Math.floor((pU - EU) / MX)));
        cU === this.focus.column && XU === this.focus.row || (this.focus = {
          column: cU,
          row: XU
        }, this.order = [...this.plots].sort(((UU, pU) => Math.hypot(UU % aU - cU, Math.floor(UU / aU) - XU) - Math.hypot(pU % aU - cU, Math.floor(pU / aU) - XU))))
      }
      forget(UU, pU) {
        const aU = pU * this.columns + UU;
        this.stale[aU] = 1, this.versions.fill(NaN, aU * this.layers, (aU + 1) * this.layers)
      }
      dispose() {
        var UU, pU;
        null !== this.timer && clearTimeout(this.timer), null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.host = null, this.gM = !0, null === (pU = this.baked) || void 0 === pU || pU.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const UU = await fetch(this.map.imageUrl);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          const pU = await createImageBitmap(await UU.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.gM) return void pU.close();
          this.baked = pU, this.context.drawImage(pU, 0, 0)
        } catch (UU) {
          console.error("Greenville map: the baked map failed to load", UU)
        }
      }
      schedule(UU) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, nX.i)(this.pass, {
            timeoutMs: 1e3
          })
        }), UU)
      }
      readVersions(UU) {
        const {
          origin: pU
        } = this.map.area, aU = pU / MX + UU % this.columns, EU = pU / MX + Math.floor(UU / this.columns);
        let cU = !1;
        for (let dU = 0; dU < this.layers; dU++) {
          var XU;
          const pU = null !== (XU = this.api.getChunkVersion(aU, this.lowestLayer + dU, EU)) && void 0 !== XU ? XU : 0;
          this.current[dU] = pU, cU ||= pU !== this.versions[UU * this.layers + dU]
        }
        return cU
      }
      repaintIfPainted(UU, pU) {
        const aU = pU * this.columns + UU;
        UU < this.columns && pU < this.columns && 1 === this.painted[aU] && this.versions.fill(NaN, aU * this.layers, (aU + 1) * this.layers)
      }
      storeHeights(UU, pU) {
        const {
          size: aU
        } = this.map.area;
        let EU = !1,
          cU = !1;
        for (let XU = 0; XU < this.ids.length; XU++) {
          const dU = XU % MX,
            HU = Math.floor(XU / MX),
            sU = (pU * MX + HU) * aU + UU * MX + dU,
            hU = 0 === this.ids[XU] ? vX.g : this.tops[XU];
          this.heights[sU] !== hU && (EU ||= dU === MX - 1, cU ||= HU === MX - 1, this.heights[sU] = hU)
        }
        EU && this.repaintIfPainted(UU + 1, pU), cU && this.repaintIfPainted(UU, pU + 1)
      }
      readEdgeHeights(UU, pU, aU, EU, cU) {
        const {
          origin: XU,
          size: dU,
          xc: HU,
          zc: sU
        } = this.map.area;
        this.api.readColumnTops(UU, pU, aU, EU, HU, sU, cU, this.edgeIds, this.edgeTops);
        const hU = aU - UU;
        for (let DU = 0; DU < MX; DU++) {
          const aU = (pU - XU + Math.floor(DU / hU)) * dU + UU - XU + DU % hU;
          this.heights[aU] = 0 === this.edgeIds[DU] ? vX.g : this.edgeTops[DU]
        }
      }
      paint(UU, pU, aU, EU) {
        const {
          origin: cU,
          size: XU,
          xc: dU,
          zc: HU
        } = this.map.area, sU = pU * this.columns + UU, hU = 1 === this.stale[sU];
        this.stale[sU] = 0;
        const DU = cU + UU * MX,
          vU = cU + pU * MX,
          AU = XU - (UU + 1) * MX,
          {
            ids: nU,
            tops: MU,
            heights: KU
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(hU && (this.context.clearRect(AU, pU * MX, MX, MX), this.baked && this.context.drawImage(this.baked, AU, pU * MX, MX, MX, AU, pU * MX, MX, MX), nU.fill(0), this.storeHeights(UU, pU)));
        this.painted[sU] = 1, this.api.readColumnTops(DU, vU, DU + MX, vU + MX, dU, HU, EU, nU, MU), this.storeHeights(UU, pU), this.plots.has(sU - 1) || this.readEdgeHeights(DU - 1, vU, DU, vU + MX, EU), this.plots.has(sU - this.columns) || this.readEdgeHeights(DU, vU - 1, DU + MX, vU, EU);
        const VU = this.image.data;
        for (let bU = 0; bU < MX; bU++)
          for (let EU = 0; EU < MX; EU++) {
            const cU = 4 * (bU * MX + MX - 1 - EU),
              dU = nU[bU * MX + EU];
            if (0 === dU) {
              VU[cU + 3] = 0;
              continue
            }
            const HU = UU * MX + EU,
              sU = pU * MX + bU;
            aU.drawPixel(VU, cU, dU, MU[bU * MX + EU], KU[(sU - 1) * XU + HU], KU[sU * XU + HU - 1])
          }
        this.context.putImageData(this.image, AU, pU * MX)
      }
    }
    const VX = 5 * Math.PI / 180,
      bX = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class CX {
      constructor(UU) {
        this.onTerrainHost = UU, this.terrainHost = null, this.WA = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...bX
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = UU => {
          this.terrainHost = UU, this.onTerrainHost()
        }, this.mountWorld = UU => {
          var pU;
          this.WA = UU, this.written = {
            ...bX
          }, null === (pU = this.worldResize) || void 0 === pU || pU.disconnect(), this.worldResize = null, UU && (this.worldResize = new ResizeObserver((UU => {
            let [pU] = UU;
            this.worldPx = {
              width: pU.contentRect.width,
              height: pU.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(UU))
        }, this.mountArrow = UU => {
          var pU;
          this.arrowTrack = UU, this.arrow = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".GreenvilleNavArrow")) && void 0 !== pU ? pU : null, this.written = {
            ...bX
          }
        }, this.mountGoal = UU => {
          this.goalTrack = UU, UU && (UU.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(UU) {
        this.goal = UU, this.goalTrack && (this.goalTrack.hidden = null === UU), this.written.left = NaN
      }
      write(UU, pU, aU, EU, cU, XU, dU) {
        const {
          WA: HU,
          arrowTrack: sU,
          arrow: hU,
          written: DU
        } = this;
        if (!HU || !sU || !hU) return;
        const vU = Math.abs(Math.atan2(Math.sin(aU - DU.heading), Math.cos(aU - DU.heading))),
          AU = XU !== DU.scale,
          {
            width: nU,
            height: MU
          } = this.worldPx,
          KU = AU || !(Math.hypot((EU - DU.left) * nU, (cU - DU.top) * MU) < 1),
          VU = AU || !(Math.hypot(UU - DU.u, pU - DU.v) * Math.min(nU, MU) * XU < 1);
        KU && (this.written.left = EU, this.written.top = cU, HU.style.transform = `translate(${100*EU}%, ${100*cU}%) scale(${XU})`, this.writeGoal(EU, cU, XU)), VU && (this.written.u = UU, this.written.v = pU, sU.style.transform = `translate(${100*UU}%, ${100*pU}%)`), (AU || vU >= VX) && (hU.style.transform = `translate(-50%, -50%) scale(${1/XU}) rotate(${180+180*aU/Math.PI}deg)`, this.written.heading = aU), AU && (HU.style.setProperty("--greenville-map-unzoom", String(1 / XU)), HU.style.setProperty("--greenville-map-fade", String(dU)), this.written.scale = XU)
      }
      writeGoal(UU, pU, aU) {
        const {
          goal: EU,
          goalTrack: cU
        } = this;
        if (!EU || !cU) return;
        const XU = UU + EU[0] * aU - .5,
          dU = pU + EU[1] * aU - .5,
          HU = Math.min(1, .4 / Math.max(Math.abs(XU), Math.abs(dU)));
        cU.style.transform = `translate(${100*(.5+XU*HU)}%, ${100*(.5+dU*HU)}%)`
      }
    }
    const rX = "greenvilleNavAddress",
      TX = "greenvilleNavPlots",
      fX = "greenvilleNavMarkers",
      WX = {
        kind: "outside"
      };

    function qX(UU, pU, aU, EU) {
      return !UU || EU || "tile" === pU.kind && "quarry" === pU.district ? 1 : aU || "plot" !== pU.kind && "tile" !== pU.kind ? 0 : 1
    }
    class lX {
      constructor(UU, pU, aU, EU) {
        this.map = UU, this.publishAddress = pU, this.publishPlots = aU, this.publishMarkers = EU, this.address = WX, this.addressKey = EX(WX), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = DX.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new CX(this.placeTerrain), this.fullMap = new CX(this.placeTerrain);
        const {
          origin: cU,
          size: XU
        } = UU.area;
        this.logLocalScale = Math.log(XU / 80), this.plots = {
          plots: (UU.city ? oE() : []).map(((UU, pU) => {
            let {
              chunk: aU,
              facing: EU
            } = UU;
            return {
              plotId: pU + 1,
              chunkX: aU[0] - cU / LE.f.vA,
              chunkZ: aU[2] - cU / LE.f.vA,
              facing: EU,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(UU) {
        this.terrain = new KX(UU, this.map, this.plots.plots)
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
      setGoal(UU) {
        const {
          origin: pU,
          size: aU
        } = this.map.area;
        this.minimap.setGoal(UU && [(pU + aU - UU.x) / aU, (UU.z - pU) / aU])
      }
      bA(UU) {
        const pU = [...this.plots.plots];
        for (const [XU, dU, HU] of "plotsAll" === UU[0] ? UU[1] : [UU[1]]) {
          const UU = pU[XU - 1];
          var aU;
          if (UU.state === dU && UU.mine === HU || (pU[XU - 1] = {
              ...UU,
              state: dU,
              mine: HU
            }), UU.state !== dU) null === (aU = this.terrain) || void 0 === aU || aU.forget(UU.chunkX, UU.chunkZ)
        }
        this.plots = {
          plots: pU,
          animate: "plotsOne" === UU[0]
        };
        const EU = pU.find((UU => UU.mine)),
          cU = this.map.area.origin / LE.f.vA;
        this.homeGate = EU ? gE([EU.chunkX + cU, 0, EU.chunkZ + cU], EU.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(UU) {
        this.markers = UU.map((UU => {
          const [pU, aU] = [this.toMapUnits(UU[2]), this.toMapUnits(UU[3])];
          return "mapPlace" === UU[0] ? {
            kind: "place",
            place: UU[1],
            x: pU,
            z: aU
          } : {
            kind: "npc",
            face: null === UU[1] ? "npc" : `npc_${UU[1]}`,
            x: pU,
            z: aU
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(UU) {
        UU !== this.fullMapOpen && (this.fullMapOpen = UU, this.fullMapZoom = DX.e, this.placeTerrain())
      }
      setFullMapZoom(UU) {
        this.fullMapZoom = UU
      }
      frame(UU, pU, aU) {
        if (!pU) return;
        const EU = Math.floor(pU[0]),
          cU = Math.floor(pU[1]),
          XU = Math.floor(pU[2]),
          {
            origin: dU,
            size: HU
          } = this.map.area;
        if (EU !== this.block.x || cU !== this.block.y || XU !== this.block.z) {
          EU === this.block.x && XU === this.block.z || (this.terrain.focusOn(EU, XU), this.address = aX(EU, XU, UU.cameraHeading, this.address)), this.block = {
            x: EU,
            y: cU,
            z: XU
          };
          const pU = this.map.city && (sU = this.address, hU = cU, DU = this.inSewers, !(hU >= (DU ? -1 : -3)) && ("street" === sU.kind || "junction" === sU.kind || "tile" === sU.kind && !dX.has(sU.district))),
            aU = EX(this.address);
          aU === this.addressKey && pU === this.inSewers || (this.addressKey = aU, this.inSewers = pU, this.publishAddress(this.address))
        }
        var sU, hU, DU;
        const vU = performance.now(),
          AU = qX(this.map.city, this.address, aU, this.inSewers);
        if (this.zoom !== AU) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const UU = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(vU - this.lastFrameMs) / 150);
          this.zoom += (AU - this.zoom) * (Number.isNaN(UU) ? 1 : UU), Math.abs(AU - this.zoom) < .002 && (this.zoom = AU)
        }
        this.lastFrameMs = vU;
        const nU = (dU + HU - pU[0]) / HU,
          MU = (pU[2] - dU) / HU,
          KU = UU.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: UU,
            x: pU,
            y: aU
          } = this.fullMapZoom;
          this.fullMap.write(nU, MU, KU, pU, aU, UU, 0)
        } else if (this.isMapShown()) {
          const UU = Math.exp(this.zoom * this.logLocalScale),
            pU = nU + (.5 - nU) * this.zoom - nU * UU,
            aU = MU + (.5 - MU) * this.zoom - MU * UU;
          this.minimap.write(nU, MU, KU, pU, aU, UU, this.zoom)
        }
      }
      toMapUnits(UU) {
        return (UU - this.map.area.origin) / LE.f.vA
      }
    }
    const RX = QE / LE.f.vA,
      FX = `matrix(-1 0 0 1 ${RX} 0)`,
      PX = .08,
      IX = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      ZX = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      xX = {
        quarry: mE.mining,
        industry: mE.demolition,
        market: mE.market,
        lumberMill: mE.woodcutting,
        farm: mE.farming,
        dealership: "Light Blue Car"
      },
      zX = {
        drillBay: mE.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: mE.demolition,
        farmField: mE.farming,
        woods: mE.woodcutting
      },
      BX = JE.flatMap(((UU, pU) => UU.map(((UU, aU) => ({
        tile: UU,
        x: 1 + 3 * aU,
        z: 1 + 3 * pU
      }))))),
      uX = BX.flatMap((UU => {
        let {
          tile: pU,
          x: aU,
          z: EU
        } = UU;
        return "residential" === pU.kind ? [] : [{
          tile: pU,
          x: aU,
          z: EU
        }]
      })),
      YX = BX.flatMap((UU => {
        let {
          tile: pU,
          x: aU,
          z: EU
        } = UU;
        return "residential" === pU.kind ? [{
          name: pU.name,
          x: aU,
          z: EU
        }] : []
      })),
      NX = [...oc.eastWest, ...oc.northSouth],
      LX = {
        "--greenville-sewers-fog": 32 / (2 * QE) * 100 + "%"
      },
      GX = {
        "--greenville-map-tile": 2 / RX * 100 + "cqw"
      };

    function SX(UU, pU) {
      return {
        left: (RX - UU) / RX * 100 + "%",
        top: pU / RX * 100 + "%"
      }
    }

    function iX(UU) {
      let {
        axis: pU,
        line: aU
      } = UU;
      const EU = .3,
        cU = 3 * aU + EU,
        XU = RX - .6;
      return "eastWest" === pU ? {
        x: EU,
        y: cU,
        width: XU,
        height: .4
      } : {
        x: cU,
        y: EU,
        width: .4,
        height: XU
      }
    }

    function jX(UU) {
      let {
        controller: pU,
        full: aU = !1
      } = UU;
      const EU = aU ? pU.fullMap : pU.minimap;
      (0, CU.e)(TX, null), (0, CU.e)(rX, null);
      const cU = pU.isInSewers(),
        {
          plots: XU,
          animate: dU
        } = pU.getPlots(),
        {
          city: HU
        } = pU.map;
      return (0, fU.jsxs)("div", {
        className: MU()("GreenvilleNavMap", {
          Full: aU,
          Sewers: cU
        }),
        style: aU ? GX : void 0,
        children: [(0, fU.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: EU.mountWorld,
          children: (0, fU.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [HU && (0, fU.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${RX} ${RX}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, fU.jsxs)("g", {
                transform: FX,
                children: [(0, fU.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: RX,
                  height: RX
                }), NX.map((UU => (0, fU.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...iX(UU)
                }, UU.name))), uX.map((UU => {
                  let {
                    tile: pU,
                    x: aU,
                    z: EU
                  } = UU;
                  return (0, fU.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": pU.district,
                    x: aU,
                    y: EU,
                    width: 2,
                    height: 2
                  }, pU.district)
                })), XU.map((UU => (0, fU.jsx)(tX, {
                  plot: UU,
                  animate: dU
                }, UU.plotId)))]
              })
            }), (0, fU.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: EU.mountTerrain
            }), HU && (0, fU.jsxs)(fU.Fragment, {
              children: [(0, fU.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${RX} ${RX}`,
                preserveAspectRatio: "none",
                children: (0, fU.jsx)("g", {
                  transform: FX,
                  children: XU.map((UU => (0, fU.jsx)("rect", {
                    className: MU()("GreenvilleNavLot", {
                      Vacant: "vacant" === UU.state,
                      Loading: "loading" === UU.state,
                      Mine: UU.mine
                    }),
                    x: UU.chunkX + PX,
                    y: UU.chunkZ + PX,
                    width: .84,
                    height: .84
                  }, UU.plotId)))
                })
              }), cU && (0, fU.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: sX,
                alt: "",
                draggable: !1
              }), uX.map((UU => {
                let {
                  tile: pU,
                  x: aU,
                  z: EU
                } = UU;
                const cU = xX[pU.district];
                return cU && (0, fU.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: SX(aU + 1, EU + 1),
                  children: (0, fU.jsx)(VU.d, {
                    itemName: cU,
                    amount: 0
                  })
                }, pU.district)
              })), aU && (0, fU.jsx)(eX, {}), (0, fU.jsx)(QX, {
                controller: pU
              })]
            }), (0, fU.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: EU.mountArrow,
              children: [cU && (0, fU.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: LX
              }), (0, fU.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, fU.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, fU.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), XU.map((UU => UU.mine && (0, fU.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: SX(UU.chunkX + .5, UU.chunkZ + ("north" === UU.facing ? 0 : 1)),
              children: (0, fU.jsx)(Rp.d, {
                name: "house"
              })
            }, UU.plotId)))]
          })
        }), !aU && (0, fU.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: pU.minimap.mountGoal,
          children: (0, fU.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, fU.jsx)(Rp.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function eX() {
      return (0, fU.jsxs)(fU.Fragment, {
        children: [uX.map((UU => {
          let {
            tile: pU,
            x: aU,
            z: EU
          } = UU;
          return (0, fU.jsx)("span", {
            className: MU()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: pU.district in xX
            }),
            style: SX(aU + 1, EU + 1),
            children: yE[pU.district]
          }, pU.district)
        })), YX.map((UU => {
          let {
            name: pU,
            x: aU,
            z: EU
          } = UU;
          return (0, fU.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: SX(aU + 1, EU + 1),
            children: pU
          }, pU)
        }))]
      })
    }

    function QX(UU) {
      let {
        controller: pU
      } = UU;
      return (0, CU.e)(fX, null), (0, fU.jsx)(fU.Fragment, {
        children: pU.getMarkers().map(((UU, pU) => (0, fU.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: SX(UU.x, UU.z),
          children: ["npc" === UU.kind && (0, fU.jsx)(hX.c, {
            icon: UU.face
          }), "place" === UU.kind && (0, fU.jsx)(VU.d, {
            itemName: zX[UU.place],
            amount: 0
          })]
        }, pU)))
      })
    }
    const tX = (0, cU.memo)((function(UU) {
      let {
        plot: pU,
        animate: aU
      } = UU;
      const EU = (0, cU.useRef)(null),
        XU = (0, cU.useRef)(pU.state),
        dU = (0, cU.useRef)(null);
      return (0, cU.useLayoutEffect)((() => {
        var UU;
        const cU = XU.current;
        XU.current = pU.state, cU !== pU.state && (null === (UU = dU.current) || void 0 === UU || UU.cancel(), aU && !(0, DU.b)() && ("built" === pU.state ? dU.current = EU.current.animate(IX, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === pU.state && (dU.current = EU.current.animate(ZX, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [pU.state]), (0, cU.useEffect)((() => () => {
        var UU;
        null === (UU = dU.current) || void 0 === UU || UU.cancel()
      }), []), (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: pU.chunkX + PX,
          y: pU.chunkZ + PX,
          width: .84,
          height: .84
        }), (0, fU.jsx)("rect", {
          ref: EU,
          className: MU()("GreenvilleNavPlotRoof", {
            Loading: "loading" === pU.state,
            Built: "built" === pU.state,
            Mine: pU.mine
          }),
          x: pU.chunkX + PX,
          y: pU.chunkZ + PX,
          width: .84,
          height: .84
        })]
      })
    }));

    function JX(UU) {
      let {
        controller: pU,
        nav: aU
      } = UU;
      const EU = (0, CU.e)(jc, pU.getView()),
        {
          t: XU
        } = (0, BU.J)(),
        dU = (0, cU.useRef)(null);
      return (0, fU.jsx)(Yp, {
        open: EU.open,
        onDismiss: pU.dismiss,
        title: XU("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, fU.jsxs)("div", {
          ref: dU,
          className: "GreenvilleMapFrame",
          children: [(0, fU.jsx)(jX, {
            controller: aU,
            full: !0
          }), (0, fU.jsx)(yX, {
            frame: dU,
            nav: aU
          })]
        })
      })
    }

    function yX(UU) {
      let {
        frame: pU,
        nav: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)(), XU = (0, Jc.d)(pU, !0, "", 1);
      return (0, cU.useEffect)((() => {
        aU.setFullMapZoom(XU.view)
      }), [aU, XU.view]), (0, fU.jsx)(tc.e, {
        zoom: XU,
        zoomInLabel: EU("greenvilleGame:mapZoomIn"),
        zoomOutLabel: EU("greenvilleGame:mapZoomOut")
      })
    }
    var kX = aU(2034);

    function oX(UU) {
      let {
        controller: pU,
        onOpen: aU
      } = UU;
      const [EU, XU] = (0, cU.useState)((() => pU.isMapShown()));
      (0, CU.c)(rX, (() => {
        XU(pU.isMapShown())
      }));
      const dU = (0, bU.b)(),
        {
          isTouchScreen: HU
        } = (0, xU.o)(["isTouchScreen"]),
        {
          t: sU
        } = (0, BU.J)(),
        [hU, DU] = (0, cU.useState)(null);
      return gX(hU), (0, fU.jsx)("div", {
        className: MU()("GreenvilleNavRoom", {
          Hidden: dU || !EU
        }),
        children: (0, fU.jsxs)(Xp.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: DU,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": sU("greenvilleGame:map"),
          ...(0, kX.f)(aU, "pointerup"),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          children: [(0, fU.jsx)(jX, {
            controller: pU
          }), (0, fU.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [HU && (0, fU.jsx)(Rp.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !HU && (0, fU.jsx)(zU.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }

    function gX(UU) {
      (0, cU.useLayoutEffect)((() => {
        if (!UU) return;
        const pU = UU.closest(".GreenvilleHudColumnStack"),
          aU = new ResizeObserver((() => {
            UU.offsetWidth > 0 && pU.style.setProperty("--greenville-map-width", `${UU.offsetWidth}px`)
          }));
        return aU.observe(UU), () => {
          aU.disconnect()
        }
      }), [UU])
    }
    const mX = aU.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      wX = aU.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      OX = {
        area: XX,
        imageUrl: mX,
        city: !0
      },
      Ud = {
        area: HX,
        imageUrl: wX,
        city: !1
      };

    function pd(UU) {
      return "profIsland" === UU ? Ud : OX
    }

    function Ed(UU) {
      return UU >= 75 ? "face-smile" : UU >= 50 ? "face-diagonal-mouth" : UU >= 25 ? "face-worried" : "face-dizzy"
    }

    function cd(UU) {
      const pU = Math.round(UU);
      return `${pU>0?"+":""}${pU}%`
    }

    function Xd(UU) {
      const [, pU] = (0, cU.useState)(0);
      return (0, cU.useEffect)((() => {
        const aU = UU - performance.now();
        if (aU <= 0) return;
        const EU = window.setTimeout((() => {
          pU((UU => UU + 1))
        }), aU);
        return () => {
          window.clearTimeout(EU)
        }
      }), [UU]), UU > performance.now()
    }

    function dd(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(IE, null);
      const aU = pU.getMood();
      return aU ? (0, fU.jsx)(KU.d, {
        placement: "statBars",
        children: (0, fU.jsx)(Hd, {
          mood: aU
        })
      }) : null
    }

    function Hd(UU) {
      let {
        mood: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)(), EU = Xd(pU.restedEndsAt), {
        energy: cU,
        breakEvenEnergy: XU,
        luckPercent: dU
      } = pU, HU = null !== dU && void 0 !== dU ? dU : pU.earningsPercent;
      return (0, fU.jsxs)("div", {
        className: MU()("GreenvilleMoodChip", {
          Exhausted: cU < 25,
          Rested: EU,
          Tired: !EU && cU < XU && cU >= 25,
          Drained: !EU && cU < 25
        }),
        role: "img",
        "aria-label": aU("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(cU)
        }),
        children: [(0, fU.jsx)(Rp.d, {
          name: Ed(cU),
          className: "GreenvilleMoodChipFace"
        }), EU && (0, fU.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: aU("greenvilleGame:moodRestedGlyph")
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${XU}%`
          },
          children: [(0, fU.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, fU.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,cU))/100})`
              }
            })
          }), (0, fU.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === dU && (0, fU.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, fU.jsx)(VU.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, fU.jsxs)("span", {
          className: MU()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(HU) > 0,
            Negative: Math.round(HU) < 0
          }),
          children: [null !== dU && (0, fU.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: aU("greenvilleGame:luck")
          }), cd(HU)]
        }), pU.adBoosted && (0, fU.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, fU.jsx)(Rp.d, {
            name: "bolt"
          })
        })]
      })
    }

    function sd(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(PE, null);
      const aU = pU.getPlace();
      return "hudHome" !== (null === aU || void 0 === aU ? void 0 : aU.kind) || null === aU.runStartedAt ? null : (0, fU.jsx)(KU.d, {
        placement: "topCentre",
        children: (0, fU.jsx)(hd, {
          startedAt: aU.runStartedAt
        })
      })
    }

    function hd(UU) {
      let {
        startedAt: pU
      } = UU;
      const aU = Math.max(0, Math.floor(-(0, rc.d)(pU)));
      return (0, fU.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, fU.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(aU / 60), ":", String(aU % 60).padStart(2, "0")]
        })
      })
    }
    const Dd = "greenvilleSmugglerView",
      vd = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Ad extends fp {
      constructor(UU, pU, aU, EU) {
        super(vd, UU, pU), this.onBought = EU, this.purchases = void 0, this.day = 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.buy = UU => {
          const pU = this.getView();
          pU.open && this.purchases.isEmpty() && !pU.soldOutSlots.includes(UU) && this.purchases.push([this.day, UU])
        }, this.purchases = new rp(((UU, pU) => {
          let [EU, cU] = UU;
          aU(EU, cU, pU)
        }), (() => {}))
      }
      bA(UU) {
        if ("close" === UU[0]) return void this.close();
        const [pU, aU, EU, cU, XU, dU] = UU;
        null !== dU && this.purchases.takeAnswer(dU[0]);
        const HU = this.getView();
        if ("update" === pU && !HU.open) return;
        this.day = aU;
        const sU = EU.findIndex(((UU, pU) => !XU.includes(pU)));
        let hU = "update" === pU ? HU : vd;
        if (null !== dU) {
          const [, UU, pU] = dU;
          hU = {
            statusKey: null === UU ? pU : "greenvilleGame:smugglerBought",
            boughtSlot: UU
          }
        }
        const DU = {
          open: !0,
          deals: EU,
          soldOutSlots: XU,
          selected: HU.open ? HU.selected : Math.max(0, sU),
          rotatesAtMs: Date.now() + cU,
          statusKey: hU.statusKey,
          boughtSlot: hU.boughtSlot
        };
        "open" === pU ? this.show(DU) : this.set(DU), null !== dU && null !== dU[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var nd = aU(67169);
    const Md = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Kd(UU) {
      let {
        deal: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)(), [EU, cU] = pU;
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(zp, {
          item: EU
        }), cU > 1 && ` ${aU("greenvilleGame:smugglerAmount",{amount:cU})}`]
      })
    }

    function Vd(UU, pU) {
      return UU.boughtSlot === pU ? "bought" : UU.soldOutSlots.includes(pU) ? "soldOut" : "forSale"
    }

    function bd(UU) {
      let [, , pU, aU] = UU;
      return pU < aU
    }

    function Cd(UU) {
      let {
        state: pU,
        deal: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)(fU.Fragment, {
        children: ["bought" === pU && (0, fU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: EU("greenvilleGame:smugglerJustBought")
        }), "soldOut" === pU && (0, fU.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: EU("greenvilleGame:smugglerSoldOut")
        }), "forSale" === pU && bd(aU) && (0, fU.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, fU.jsx)(Rp.d, {
            name: "cloud-fog"
          }), EU("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const rd = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Td(UU) {
      let {
        view: pU,
        gold: aU,
        controller: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), XU = pU.selected, dU = pU.deals[XU], [HU, , sU, hU] = dU, DU = Vd(pU, XU), vU = sU > aU;
      return (0, fU.jsxs)(Sp, {
        icon: (0, fU.jsx)(Bp, {
          item: HU
        }),
        name: (0, fU.jsx)(Kd, {
          deal: dU
        }),
        badges: (0, fU.jsx)(Cd, {
          state: DU,
          deal: dU
        }),
        children: [(0, fU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fU.jsxs)("div", {
            children: [(0, fU.jsx)("dt", {
              children: cU("greenvilleGame:smugglerPrice")
            }), (0, fU.jsx)("dd", {
              children: (0, fU.jsx)(va, {
                amount: sU,
                fullAmount: "forSale" === DU ? hU : sU,
                held: "forSale" === DU ? aU : void 0
              })
            })]
          })
        }), (0, fU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === DU && vU && (0, fU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: cU("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, fU.jsx)(Fp.j, {
            disabled: "forSale" !== DU || vU,
            onClick: () => {
              EU.buy(XU)
            },
            children: cU(rd[DU])
          })]
        })]
      })
    }

    function fd(UU) {
      var pU;
      let {
        controller: aU
      } = UU;
      const EU = (0, CU.e)(Dd, aU.getView()),
        cU = hp(),
        {
          t: XU
        } = (0, BU.J)(),
        dU = (0, nd.c)(Md, EU.rotatesAtMs, EU.open);
      return 0 === EU.deals.length ? null : (0, fU.jsxs)(Yp, {
        open: EU.open,
        onDismiss: aU.dismiss,
        title: XU("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, fU.jsx)(na, {
          children: (0, fU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dU
          })
        }),
        status: {
          speaker: XU("greenvilleGame:smugglerName"),
          line: XU(null !== (pU = EU.statusKey) && void 0 !== pU ? pU : "greenvilleGame:smugglerIntro")
        },
        children: [(0, fU.jsx)(Lp, {
          roomy: !0,
          children: EU.deals.map(((UU, pU) => {
            const [XU, , dU] = UU, HU = Vd(EU, pU);
            return (0, fU.jsxs)(Gp, {
              icon: (0, fU.jsx)(Bp, {
                item: XU
              }),
              name: (0, fU.jsx)(Kd, {
                deal: UU
              }),
              selected: pU === EU.selected,
              locked: "soldOut" === HU,
              className: MU()("GreenvilleSmugglerPocket", {
                Bought: "bought" === HU
              }),
              onSelect: () => {
                aU.select(pU)
              },
              children: [(0, fU.jsx)(Cd, {
                state: HU,
                deal: UU
              }), (0, fU.jsx)(va, {
                amount: dU,
                held: "forSale" === HU ? cU : void 0,
                inTile: !0
              })]
            }, pU)
          }))
        }), (0, fU.jsx)(Td, {
          view: EU,
          gold: cU,
          controller: aU
        })]
      })
    }
    var Wd = aU(7462);
    const qd = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      ld = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Rd(UU) {
      switch (UU.kind) {
        case "junction":
          return [{
            street: UU.along,
            number: null
          }, {
            street: UU.cross,
            number: null
          }];
        case "plot":
        case "tile":
          return [{
            street: UU.street,
            number: UU.number
          }, null];
        case "street":
          return [{
            street: UU.street,
            number: UU.block
          }, null]
      }
    }

    function Fd(UU) {
      return UU ? `${UU.number}|${UU.street.name}` : ""
    }

    function Pd(UU) {
      let {
        address: pU,
        large: aU,
        rootRef: EU
      } = UU;
      const XU = Rd(pU),
        dU = aU && "plot" === pU.kind ? pU.neighbourhood : null,
        HU = (0, cU.useRef)(null),
        sU = (0, cU.useRef)(null),
        hU = (0, cU.useRef)(XU),
        vU = (0, cU.useRef)({
          large: aU,
          top: 0,
          height: 0
        }),
        AU = (0, cU.useRef)([]),
        nU = (0, cU.useRef)(null);
      (0, cU.useLayoutEffect)((() => {
        const UU = hU.current;
        if (hU.current = XU, (0, DU.b)()) return;
        const pU = [];
        if (Fd(UU[0]) !== Fd(XU[0]) && pU.push(HU.current.animate(qd, {
            duration: 180,
            easing: "ease-out"
          })), XU[1] && !UU[1] && pU.push(sU.current.animate(ld, {
            duration: 220,
            easing: "ease-out"
          })), pU.length > 0) {
          for (const UU of AU.current) UU.cancel();
          AU.current = pU
        }
      }), [Fd(XU[0]), Fd(XU[1])]), (0, cU.useLayoutEffect)((() => {
        var UU;
        const pU = EU.current,
          cU = vU.current;
        vU.current = {
          large: aU,
          top: pU.offsetTop,
          height: pU.offsetHeight
        }, cU.large === aU || 0 === cU.height || 0 === pU.offsetHeight || (0, DU.b)() || (null === (UU = nU.current) || void 0 === UU || UU.cancel(), nU.current = pU.animate([{
          transform: `translateY(${cU.top-pU.offsetTop}px) scale(${cU.height/pU.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [aU, dU, Fd(XU[0]), Fd(XU[1])]), (0, cU.useEffect)((() => {
        const UU = EU.current,
          pU = new ResizeObserver((() => {
            vU.current = {
              ...vU.current,
              top: UU.offsetTop,
              height: UU.offsetHeight
            }
          }));
        return pU.observe(UU.parentElement), () => {
          var UU;
          pU.disconnect();
          for (const pU of AU.current) pU.cancel();
          null === (UU = nU.current) || void 0 === UU || UU.cancel()
        }
      }), [EU]);
      const [KU, VU] = XU;
      return (0, fU.jsxs)("div", {
        ref: EU,
        className: MU()("GreenvilleNavSign", {
          Large: aU
        }),
        children: [(0, fU.jsxs)(Xp.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== dU && (0, fU.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: dU
          }), (0, fU.jsx)(Id, {
            blade: KU,
            textRef: HU
          })]
        }), VU && (0, fU.jsx)(Xp.e, {
          level: 3,
          ref: sU,
          className: "GreenvilleNavBlade",
          children: (0, fU.jsx)(Id, {
            blade: VU
          })
        })]
      })
    }

    function Id(UU) {
      let {
        blade: pU,
        textRef: aU
      } = UU;
      return (0, fU.jsxs)("span", {
        ref: aU,
        className: "GreenvilleNavBladeText",
        children: [null !== pU.number && (0, fU.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: pU.number
        }), (0, fU.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [pU.street.shortName, " ", (0, fU.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: pU.street.suffix
          })]
        })]
      })
    }
    const Zd = "4rem",
      xd = `translateY(${Zd}) scale(1.4)`,
      zd = [{
        transform: xd,
        opacity: 0
      }, {
        transform: xd,
        opacity: 1,
        offset: .12
      }, {
        transform: xd,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Bd = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function ud(UU) {
      const pU = `0 calc(${Zd} + ${(1.4-1)*UU}px)`;
      return [{
        translate: "0 0",
        easing: "ease-out"
      }, {
        translate: pU,
        offset: .12
      }, {
        translate: pU,
        offset: .7,
        easing: "ease-in-out"
      }, {
        translate: "0 0"
      }]
    }

    function Yd(UU) {
      var pU;
      let {
        controller: aU,
        nav: EU
      } = UU;
      (0, CU.e)(PE, null), (0, CU.e)(rX, null);
      const {
        t: XU
      } = (0, BU.J)(), dU = (0, bU.b)(), HU = (0, cU.useRef)(null), sU = (0, cU.useRef)(null), hU = (0, cU.useRef)(null), vU = (0, cU.useRef)(null), AU = (0, cU.useRef)(null), nU = (0, cU.useRef)(null), MU = (0, Da.l)("hiddenPlayerNames"), [VU, rU] = (0, cU.useState)(null), {
        top: TU,
        bottom: WU,
        belowToasts: qU
      } = (0, Wd.N)(VU, VU, !1, !0), lU = aU.getPlace(), RU = EU.getAddress(), FU = EU.isInSewers(), PU = lU && Uc(XU, lU, RU, FU, MU), IU = PU ? PU.key : null;
      (0, cU.useLayoutEffect)((() => {
        var UU, pU, aU, EU;
        if (null === IU) return null === (aU = vU.current) || void 0 === aU || aU.cancel(), void(null === (EU = AU.current) || void 0 === EU || EU.cancel());
        if (HU.current === IU) return;
        if (HU.current = IU, dU) return;
        const cU = (0, DU.b)();
        null === (UU = vU.current) || void 0 === UU || UU.cancel(), vU.current = sU.current.animate(cU ? Bd : zd, {
          duration: cU ? 400 : 2200
        }), null === (pU = AU.current) || void 0 === pU || pU.cancel(), !cU && hU.current && (AU.current = hU.current.animate(ud(sU.current.offsetHeight), {
          duration: 2200
        }))
      }), [IU]), (0, cU.useLayoutEffect)((() => () => {
        var UU, pU;
        null === (UU = vU.current) || void 0 === UU || UU.cancel(), null === (pU = AU.current) || void 0 === pU || pU.cancel(), KU.k.set(null)
      }), []);
      const ZU = VU && WU;
      if ((0, cU.useLayoutEffect)((() => {
          KU.k.set(ZU)
        }), [ZU]), !lU) return null;
      let xU = "outside" === RU.kind || FU ? null : RU;
      return !PU || "plot" !== RU.kind && "tile" !== RU.kind ? PU && xU && (null === (pU = nU.current) || void 0 === pU ? void 0 : pU.key) === PU.key && (xU = nU.current.address) : nU.current = {
        key: PU.key,
        address: RU
      }, (0, fU.jsxs)("div", {
        ref: rU,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === TU ? void 0 : `${TU}px`,
          "--greenville-toasts-clearance": null === qU ? void 0 : `${qU}px`
        },
        children: [PU && (0, fU.jsx)(Nd, {
          title: PU,
          tagRef: sU,
          job: FU || "hudJob" !== lU.kind ? null : lU,
          home: FU || "hudHome" !== lU.kind ? null : lU,
          sewers: FU
        }), xU && (0, fU.jsx)(Pd, {
          address: xU,
          large: !PU,
          rootRef: hU
        })]
      })
    }

    function Nd(UU) {
      let {
        title: pU,
        tagRef: aU,
        job: EU,
        home: cU,
        sewers: XU
      } = UU;
      return (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        ref: aU,
        className: MU()("GreenvillePlaceTag", {
          Sewers: XU
        }),
        role: "status",
        children: [null !== pU.eyebrow && (0, fU.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: pU.eyebrow
        }), (0, fU.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: pU.name
        }), EU && (0, fU.jsx)(Ld, {
          job: EU
        }), cU && (0, fU.jsx)(Sd, {
          home: cU
        })]
      })
    }

    function Ld(UU) {
      let {
        job: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)(), {
        level: EU,
        expInto: cU,
        expNeeded: XU
      } = pU, dU = 0 === XU;
      return (0, fU.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, fU.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, fU.jsx)(VU.d, {
            itemName: mE[pU.job],
            amount: 0
          })
        }), (0, fU.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: aU("greenvilleGame:levelShort", {
            level: EU
          })
        }), (0, fU.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": dU ? 100 : Math.round(cU / XU * 100),
          children: (0, fU.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${dU?1:Math.min(1,cU/XU)})`
            }
          })
        }), !dU && (0, fU.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Ep.g)(cU), "/", (0, Ep.g)(XU)]
        }), dU && (0, fU.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: aU("greenvilleGame:levelMax")
        }), null !== pU.status && (0, fU.jsx)(Gd, {
          status: pU.status
        })]
      })
    }

    function Gd(UU) {
      let {
        status: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      switch (pU.kind) {
        case "hudTier":
          return (0, fU.jsxs)("span", {
            className: MU()("GreenvillePlaceChip", {
              Locked: pU.locked
            }),
            children: [pU.locked && (0, fU.jsx)(Rp.d, {
              name: "lock"
            }), aU(`greenvilleGame:${pU.tierKey}`)]
          });
        case "hudBay":
          return (0, fU.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [aU("greenvilleGame:demolitionBayObject", {
              material: aU(`greenvilleGame:${pU.materialKey}`),
              object: aU(`greenvilleGame:${pU.objectKey}`)
            }), (0, fU.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, fU.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${pU.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, fU.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: aU("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, fU.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: aU("greenvilleGame:farmGoldenChance", {
              percent: pU.goldenPercent
            })
          })
      }
    }

    function Sd(UU) {
      let {
        home: pU
      } = UU;
      const {
        t: aU
      } = (0, BU.J)();
      return pU.pvp || pU.parkour || !pU.visitorsAllowed ? (0, fU.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [pU.pvp && (0, fU.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: aU("greenvilleGame:houseChipPvp")
        }), pU.parkour && (0, fU.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: aU("greenvilleGame:houseChipParkour")
        }), !pU.visitorsAllowed && (0, fU.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, fU.jsx)(Rp.d, {
            name: "lock"
          }), aU("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const jd = "greenvilleTutorialView",
      ed = "target",
      Qd = "home",
      td = bp.c + 1e4,
      Jd = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function yd(UU) {
      return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
    }
    class kd {
      constructor(UU, pU, aU, EU, cU) {
        this.markers = UU, this.Ov = pU, this.send = aU, this.celebrate = EU, this.nav = cU, this.view = Jd, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = UU => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: UU
          })
        }, this.skip = UU => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: UU
          })
        }, this.mM = UU => {
          const pU = this.view.picker;
          null === pU || pU.movingIn || UU === this.getLatestHouse() || (this.tries.push(UU), this.set({
            ...this.view,
            picker: {
              ...pU,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const UU = this.view.picker;
          null === UU || UU.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, td), this.set({
            ...this.view,
            picker: {
              ...UU,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const UU = this.view.picker;
          null !== UU && this.set({
            ...this.view,
            picker: {
              ...UU,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const UU = this.view.picker;
          null !== UU && void 0 !== UU && UU.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...UU,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new rp(((UU, pU) => {
          aU({
            tutorialAction: "try",
            tutorialHouse: UU,
            greenvilleHouseTryRequestId: pU
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      bA(UU) {
        switch (UU[0]) {
          case "tutCard": {
            const [, pU, aU, EU, cU, XU, dU, HU, sU] = UU;
            this.setCard({
              kind: "step",
              owner: pU,
              lineKey: aU,
              byDevice: EU,
              count: cU,
              goal: XU,
              action: dU,
              target: HU && {
                x: HU[0],
                y: HU[1],
                z: HU[2],
                labelKey: HU[3]
              },
              skippable: sU
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: UU[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var pU;
            const [, aU, EU, cU] = UU, XU = this.view.picker;
            null !== cU && this.tries.takeAnswer(cU), this.confirmedHouse = EU, this.set({
              ...this.view,
              picker: {
                houses: aU.map((UU => {
                  let [pU, aU, EU] = UU;
                  return {
                    schemName: pU,
                    icon: aU,
                    titleKey: EU
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (pU = null === XU || void 0 === XU ? void 0 : XU.movingIn) && void 0 !== pU && pU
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
            this.celebrate(UU[1], UU[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: UU[1]
            })
        }
      }
      getTarget() {
        const UU = this.view.card;
        return "step" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const UU = this.nav.getHomeGate(),
          pU = this.getTarget();
        return null === UU || pU && Math.hypot(pU.x - UU[0], pU.z - UU[1]) < 12 ? null : UU
      }
      frame(UU, pU) {
        if (this.markers.setRender(UU), !this.markers.hasMarkers()) return;
        const aU = this.getTarget();
        aU && this.markers.update(ed, aU.x, aU.y + 1, aU.z, pU);
        const EU = pU && this.getShownHome();
        EU && this.markers.update(Qd, EU[0], 2, EU[1], pU)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(UU) {
        yd(UU) !== yd(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: UU
        });
        const pU = this.getTarget();
        this.nav.setGoal(pU && {
          x: pU.x,
          z: pU.z
        })
      }
      set(UU) {
        this.view = UU, this.Ov(UU)
      }
      press(UU) {
        const pU = JSON.stringify(UU);
        this.pressed.has(pU) || (this.pressed.set(pU, setTimeout((() => {
          this.pressed.delete(pU)
        }), 3e3)), this.send(UU))
      }
      forgetPresses() {
        for (const UU of this.pressed.values()) clearTimeout(UU);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var UU;
        return null !== (UU = this.tries.getPending().at(-1)) && void 0 !== UU ? UU : this.confirmedHouse
      }
    }
    const od = "GreenvilleHousePickerTitle";

    function gd() {}

    function md(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(jd, null);
      const aU = pU.getView().picker;
      return (0, fU.jsx)(xp.e, {
        show: null !== aU,
        forcePointerUnlock: null !== aU,
        close: gd,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== aU && (0, fU.jsx)(wd, {
          picker: aU,
          controller: pU
        })
      })
    }

    function wd(UU) {
      let {
        picker: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, BU.J)();
      return (0, fU.jsxs)(Xp.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": od,
        children: [(0, fU.jsx)("h2", {
          id: od,
          className: "GreenvilleHousePickerTitle",
          children: EU("greenvilleGame:tutPickerTitle")
        }), (0, fU.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: pU.houses.map((UU => {
            let {
              schemName: cU,
              icon: XU,
              titleKey: dU
            } = UU;
            const HU = cU === pU.selected;
            return (0, fU.jsxs)("button", {
              type: "button",
              className: MU()("GreenvilleHousePickerHouse", {
                Selected: HU
              }),
              "aria-pressed": HU,
              disabled: pU.movingIn,
              "data-pad-default-focus": HU || void 0,
              onClick: () => {
                aU.mM(cU)
              },
              children: [(0, fU.jsx)("img", {
                src: `/textures/games/greenville/${XU}`,
                alt: "",
                draggable: !1
              }), (0, fU.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: EU(`greenvilleGame:${dU}`)
              })]
            }, cU)
          }))
        }), (0, fU.jsx)(Fp.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: pU.movingIn,
          onClick: aU.moveIn,
          children: EU("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Od = aU(66804),
      UH = aU(2231),
      pH = aU(3267),
      aH = aU(7414);

    function EH(UU, pU, aU, EU, XU) {
      const dU = XU ? null : EU,
        {
          isTouchScreen: HU
        } = (0, xU.o)(["isTouchScreen"]),
        sU = (0, bU.b)(),
        hU = (0, cU.useRef)(1 / 0),
        DU = pU => () => performance.now() >= hU.current && !(0, UH.s)() && null === UU.getView().picker && (pU(), !0),
        vU = !HU && !sU && (null !== aU || null !== dU),
        AU = (0, aH.h)("hudCard", vU ? {
          yes: aU && DU(aU),
          no: dU && DU(dU)
        } : null);
      return (0, cU.useLayoutEffect)((() => {
        hU.current = AU ? performance.now() + pH.u : 1 / 0
      }), [AU, pU]), AU
    }

    function cH(UU) {
      let {
        keyCode: pU
      } = UU;
      return (0, fU.jsx)(zU.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: pU,
        padHidesKey: !0
      })
    }
    const XH = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      dH = new YE.b;

    function HH() {
      const [UU, pU] = (0, cU.useState)(null);
      return (0, cU.useLayoutEffect)((() => UU ? dH.claim(UU) : void 0), [UU]), (0, fU.jsx)("div", {
        ref: pU,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function sH(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(jd, null);
      const aU = (0, uE.m)(BE.v),
        EU = (0, KU.l)("topCentre"),
        XU = (0, YE.d)(dH),
        dU = aU ? XU : EU,
        [HU] = (0, cU.useState)((() => {
          const UU = document.createElement("div");
          return UU.style.display = "contents", UU
        }));
      (0, cU.useLayoutEffect)((() => {
        if (dU) return dU.append(HU), () => {
          HU.remove()
        }
      }), [dU, HU]);
      const sU = pU.getView().card;
      return dU && (0, ZU.createPortal)((0, fU.jsxs)(fU.Fragment, {
        children: ["step" === (null === sU || void 0 === sU ? void 0 : sU.kind) && (0, fU.jsx)(hH, {
          card: sU,
          controller: pU,
          wide: !aU
        }), "jobs" === (null === sU || void 0 === sU ? void 0 : sU.kind) && (0, fU.jsx)(DH, {
          card: sU,
          controller: pU,
          wide: !aU
        })]
      }), HU)
    }

    function hH(UU) {
      let {
        card: pU,
        controller: aU,
        wide: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), {
        isTouchScreen: XU
      } = (0, xU.o)(["isTouchScreen"]), dU = cU(`greenvilleGame:${pU.lineKey}${pU.byDevice&&XU?"Touch":""}`, {
        count: (0, Ep.g)(pU.count),
        goal: (0, Ep.g)(pU.goal),
        target: pU.target && cU(pU.target.labelKey)
      }), HU = pU.goal > 0, sU = pU.skippable ? () => {
        aU.skip(pU.owner)
      } : null, hU = AH(), DU = EH(aU, yd(pU), "go" === pU.action ? aU.go : null, sU, hU.compact), vU = "go" === pU.action && (0, fU.jsxs)(Fp.j, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: aU.go,
        children: [cU("greenvilleGame:tutGo"), DU && (0, fU.jsx)(cH, {
          keyCode: "KeyY"
        })]
      });
      return (0, fU.jsx)(nH, {
        wide: EU,
        fold: hU,
        heading: (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: dU
          }), HU && (0, fU.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Ep.g)(Math.min(pU.count, pU.goal)), "/", (0, Ep.g)(pU.goal)]
          })]
        }),
        compactAction: vU,
        body: HU && (0, fU.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, fU.jsx)("span", {
            style: {
              width: `${Math.min(100,100*pU.count/pU.goal)}%`
            }
          })
        }),
        actions: (vU || sU) && (0, fU.jsxs)(fU.Fragment, {
          children: [vU, sU && (0, fU.jsx)(vH, {
            owner: pU.owner,
            skip: sU,
            showKey: DU
          })]
        })
      })
    }

    function DH(UU) {
      let {
        card: pU,
        controller: aU,
        wide: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)(), XU = () => {
        aU.skip("guide")
      }, dU = AH(), HU = EH(aU, yd(pU), null, XU, dU.compact);
      return (0, fU.jsx)(nH, {
        wide: EU,
        fold: dU,
        jobs: !0,
        heading: (0, fU.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: cU("greenvilleGame:tutJobsTitle")
        }),
        body: (0, fU.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: pU.places.map((UU => (0, fU.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, fU.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, fU.jsx)(VU.d, {
                itemName: mE[XH[UU]],
                amount: 0
              })
            }), (0, fU.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: OE(cU, UU)
            }), (0, fU.jsx)(Fp.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                aU.goTo(UU)
              },
              children: cU("greenvilleGame:tutGo")
            })]
          }, UU)))
        }),
        actions: (0, fU.jsx)(vH, {
          owner: "guide",
          skip: XU,
          showKey: HU
        })
      })
    }

    function vH(UU) {
      let {
        owner: pU,
        skip: aU,
        showKey: EU
      } = UU;
      const {
        t: cU
      } = (0, BU.J)();
      return (0, fU.jsxs)(Fp.e, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: aU,
        children: [cU("guide" === pU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), EU && (0, fU.jsx)(cH, {
          keyCode: "KeyX"
        })]
      })
    }

    function AH() {
      const UU = (0, Od.i)(),
        [pU, aU] = (0, cU.useState)(!1);
      return {
        phone: UU,
        expanded: pU,
        setExpanded: aU,
        compact: UU && !pU
      }
    }

    function nH(UU) {
      let {
        wide: pU,
        fold: {
          phone: aU,
          expanded: EU,
          setExpanded: cU,
          compact: XU
        },
        jobs: dU = !1,
        heading: HU,
        compactAction: sU,
        body: hU,
        actions: DU
      } = UU;
      return (0, fU.jsxs)(Xp.e, {
        level: 3,
        surface: "hud",
        className: MU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: pU,
          Jobs: dU,
          Compact: XU
        }),
        children: [(0, fU.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, fU.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [aU && (0, fU.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": EU,
              ...(0, kX.f)((() => {
                cU(!EU)
              }), "pointerup"),
              children: [HU, (0, fU.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: EU ? "\u25b4" : "\u25be"
              })]
            }), !aU && HU, XU && sU]
          }), !XU && hU]
        }), !XU && DU && (0, fU.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: DU
        })]
      })
    }

    function MH(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(jd, null), (0, CU.e)(TX, null);
      const {
        isTouchScreen: aU
      } = (0, xU.o)(["isTouchScreen"]), {
        t: EU
      } = (0, BU.J)(), cU = pU.getTarget(), XU = pU.getShownHome();
      return null === cU && null === XU ? null : (0, fU.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== cU && (0, fU.jsx)(Lc, {
          bind: pU.markers.bindMarker(ed),
          look: "house",
          label: EU(cU.labelKey),
          extra: aU && (0, fU.jsx)(Rp.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, fU.jsx)(Rp.d, {
            name: "flag"
          })
        }), null !== XU && (0, fU.jsx)(Lc, {
          bind: pU.markers.bindMarker(Qd),
          look: "house",
          label: EU("greenvilleGame:tutMarkHome"),
          children: (0, fU.jsx)(Rp.d, {
            name: "house"
          })
        })]
      })
    }
    var KH = aU(67172),
      VH = aU(67180);
    class bH {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.muffle = aU, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), UU.preloadSounds(["thunderRain"])
      }
      strike(UU, pU, aU) {
        const EU = this.api.getCameraPosition(),
          cU = Math.hypot(EU[0] - UU, EU[2] - pU);
        if (cU > 160) return;
        if ("underground" !== this.muffle()) {
          var XU;
          const UU = .55 * (1 - .6 * cU / 160) * (aU ? .35 : 1);
          null === (XU = this.flashAnimation) || void 0 === XU || XU.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: UU,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const dU = setTimeout((() => {
          this.thunders.delete(dU), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - cU / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), cU / 60 * 1e3);
        this.thunders.add(dU)
      }
      dispose() {
        var UU;
        null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel(), this.flash.remove();
        for (const pU of this.thunders) clearTimeout(pU);
        this.thunders.clear()
      }
    }
    const CH = {
        rain: {
          style: VH.d,
          rate: .6
        },
        storm: {
          style: VH.d,
          rate: 1
        },
        snow: {
          style: {
            ...VH.f,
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
      rH = "greenvilleWeatherView";
    class TH {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.name = aU, this.sound = null, UU.preloadSounds([aU])
      }
      set(UU, pU) {
        0 === UU ? this.stop() : this.sound ? this.sound.setRelativeVolume(UU).setMuffle(pU) : this.sound = this.api.playSound(this.localPlayerId, this.name, UU, 1, void 0, !0).setMuffle(pU)
      }
      stop() {
        var UU;
        null === (UU = this.sound) || void 0 === UU || UU.stop(), this.sound = null
      }
    }
    class fH {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.publishWeather = aU, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new bH(UU, pU, (() => this.muffle())), this.rain = new TH(UU, pU, "rainLoop"), this.roofPatter = new TH(UU, pU, "rainOnRoofLoop"), UU.prepareSoundMuffle("underground")
      }
      bA(UU) {
        if ("weather" === UU[0]) this.weather = UU[1], this.publishWeather(this.weather);
        else if ("lightning" === UU[0]) {
          var pU, aU;
          this.lightning.strike(UU[1], UU[2], null !== (pU = null === (aU = this.precipitation) || void 0 === aU ? void 0 : aU.isRoofed()) && void 0 !== pU && pU)
        } else this.inCabin = UU[1]
      }
      getWeather() {
        return this.weather
      }
      frame(UU, pU) {
        this.inSewers = pU;
        const aU = performance.now(),
          EU = 0 === this.lastMs ? 0 : Math.min(aU - this.lastMs, 250);
        if (this.lastMs = aU, this.shown !== this.weather && 0 === this.strength) {
          var cU, XU;
          this.shown = this.weather;
          const UU = null === (cU = CH[this.shown]) || void 0 === cU ? void 0 : cU.style;
          var dU;
          if (UU && UU !== (null === (XU = this.precipitation) || void 0 === XU ? void 0 : XU.style)) null === (dU = this.precipitation) || void 0 === dU || dU.dispose(), this.precipitation = new KH.b(this.api, UU)
        }
        const HU = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = HU > this.strength ? Math.min(HU, this.strength + EU / 2e4) : Math.max(HU, this.strength - EU / 2e4);
        const sU = CH[this.shown];
        sU && this.precipitation.onAfterRender(UU, this.strength * sU.rate);
        const hU = (null === sU || void 0 === sU ? void 0 : sU.style) === VH.d ? this.strength * sU.rate : 0;
        this.rain.set(.35 * hU, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * hU : 0, null)
      }
      dispose() {
        var UU;
        null === (UU = this.precipitation) || void 0 === UU || UU.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const WH = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      qH = {
        clear: WH,
        rain: {
          ...WH,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...WH,
          deliveryGold: 1.5
        },
        snow: {
          ...WH,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...WH,
          smugglerPrice: .75
        }
      },
      lH = {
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

    function RH(UU) {
      let {
        controller: pU
      } = UU;
      (0, CU.e)(rH, null);
      const {
        t: aU
      } = (0, BU.J)(), EU = pU ? pU.getWeather() : "clear";
      if ("clear" === EU) return null;
      const {
        modifier: cU,
        icon: XU,
        nameKey: dU,
        perkKey: HU,
        perk: sU
      } = lH[EU], hU = aU(HU, {
        percent: Math.round(100 * Math.abs(qH[EU][sU] - 1))
      });
      return (0, fU.jsx)(KU.d, {
        placement: "statBars",
        children: (0, fU.jsxs)("div", {
          className: MU()("GreenvilleWeatherChip", cU),
          role: "img",
          "aria-label": `${aU(dU)}: ${hU}`,
          children: [(0, fU.jsx)(Rp.d, {
            name: XU,
            className: "GreenvilleWeatherChipIcon"
          }), (0, fU.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: hU
          })]
        })
      })
    }
    const FH = function(UU, pU, aU, EU) {
      let DU, {
        localPlayerId: nU
      } = EU;
      const MU = new sc((UU => {
          XU.n.Ov(Hc, UU)
        })),
        KU = new AU((UU => {
          XU.n.Ov(vU, UU)
        }), MU.holdFor),
        VU = {
          onGain: () => {
            DU.playSound(nU, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (UU, pU) => {
            DU.playSound(nU, "pickUp", .3, 1 + .5 * UU / Math.max(1, pU - 1))
          }
        },
        bU = [],
        CU = {
          open: UU => {
            for (const pU of bU) pU !== UU && pU.onMenuClosed();
            (0, sU.D)()
          },
          close: sU.n,
          dismiss: sU.p
        },
        rU = new Ba((UU => {
          XU.n.Ov(xa, UU)
        }), CU, ((UU, pU) => {
          DU.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: UU,
            greenvilleOreSellRequestId: pU
          })
        })),
        TU = new lp((UU => {
          XU.n.Ov(Wp, UU)
        }), CU, ((UU, pU) => {
          DU.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: UU,
            greenvilleDemolitionPickRequestId: pU
          })
        })),
        fU = new kp((UU => {
          XU.n.Ov(Jp, UU)
        }), CU, ((UU, pU) => {
          DU.sendMessageToServer("greenvilleGaragePick", {
            garageCar: UU,
            greenvilleGaragePickRequestId: pU
          })
        })),
        WU = new Cc((UU => {
          XU.n.Ov(Kc, UU)
        })),
        qU = new ZE((UU => {
          XU.n.Ov(PE, UU)
        }), (UU => {
          XU.n.Ov(IE, UU)
        })),
        lU = new lX(pd(aU), (UU => {
          XU.n.Ov(rX, UU)
        }), (UU => {
          XU.n.Ov(TX, UU)
        }), (UU => {
          XU.n.Ov(fX, UU)
        })),
        RU = new Qc((UU => {
          XU.n.Ov(jc, UU)
        }), CU, lU);
      let FU = null,
        PU = null,
        IU = null,
        ZU = null;
      const xU = new sa((UU => {
          XU.n.Ov(da, UU)
        }), (UU => {
          XU.n.Ov(Ha, UU)
        }), CU, (UU => {
          DU.sendMessageToServer("greenvilleLumberAction", UU)
        })),
        zU = new cE((UU => {
          XU.n.Ov(pE, UU)
        }), (UU => {
          XU.n.Ov(aE, UU)
        }), CU, (UU => {
          DU.sendMessageToServer("greenvilleFarmAction", UU)
        })),
        BU = new Ad((UU => {
          XU.n.Ov(Dd, UU)
        }), CU, ((UU, pU, aU) => {
          DU.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: UU,
            smugglerSlot: pU,
            greenvilleSmuggleRequestId: aU
          })
        }), (() => {
          (0, dU.c)(DU, nU)
        }));
      bU.push(rU, TU, fU, xU, zU, BU, RU);
      let uU = null,
        YU = null,
        NU = null;
      return {
        onCreate: UU => {
          DU = UU, lU.start(UU), FU = new ic(WU), PU = new zc(UU, WU), ZU = aU ? null : new fH(UU, nU, (UU => {
            XU.n.Ov(rH, UU)
          })), IU = new kd(new hU.e(Sc, "greenvilleGame:marketDistance"), (UU => {
            XU.n.Ov(jd, UU)
          }), (pU => {
            UU.sendMessageToServer("greenvilleTutorialAction", pU)
          }), MU.celebrate, lU), uU = (0, sU.R)((0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(Yd, {
            controller: qU,
            nav: lU
          }), (0, cU.createElement)(wU, {
            controller: KU
          }), (0, cU.createElement)(Ac, {
            controller: MU
          }), (0, cU.createElement)(Yc, {
            market: WU,
            markers: FU
          }), (0, cU.createElement)(MH, {
            controller: IU
          }), (0, cU.createElement)(md, {
            controller: IU
          }), (0, cU.createElement)(fc, {
            controller: WU
          }), (0, cU.createElement)(sH, {
            controller: IU
          }), (0, cU.createElement)(dd, {
            controller: qU
          }), (0, cU.createElement)(RH, {
            controller: ZU
          }), (0, cU.createElement)(pc, {
            controller: qU
          }, (0, cU.createElement)(HH), (0, cU.createElement)(oX, {
            controller: lU,
            onOpen: RU.open
          }), (0, cU.createElement)(Mp, {
            sounds: VU
          }), (0, cU.createElement)(FE, {
            controller: zU
          }), (0, cU.createElement)(qc, {
            controller: WU
          }), (0, cU.createElement)(Za, {
            controller: xU
          })), (0, cU.createElement)(sd, {
            controller: qU
          })), {
            content: (0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(La, {
              controller: rU
            }), (0, cU.createElement)(tp, {
              controller: TU
            }), (0, cU.createElement)(mp, {
              controller: fU
            }), (0, cU.createElement)(Ia, {
              controller: xU
            }), (0, cU.createElement)(lE, {
              controller: zU
            }), (0, cU.createElement)(fd, {
              controller: BU
            }), (0, cU.createElement)(JX, {
              controller: RU,
              nav: lU
            })),
            onClose: () => {
              for (const UU of bU) UU.onMenuClosed()
            }
          }), YU = (0, sU.L)(RU.open), NU = (0, HU.s)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: RU.open
          })
        },
        onClose: () => {
          var UU;
          uU(), YU(), NU(), lU.dispose(), MU.dispose(), KU.dispose(), rU.dropPresses(), TU.dropPresses(), fU.dropPresses(), FU.waypoints.dispose(), PU.dispose(), xU.dropPresses(), zU.dropPresses(), IU.dispose(), BU.dropPresses(), null === (UU = ZU) || void 0 === UU || UU.dispose()
        },
        onAfterRender: (UU, pU) => {
          var aU;
          const EU = DU.getPositionView(nU);
          FU.frame(pU, EU), PU.frame(), IU.frame(pU, EU), lU.frame(pU, EU, DU.isLocalPlayerInVehicle()), null === (aU = ZU) || void 0 === aU || aU.frame(pU.cameraPosition, lU.isInSewers())
        },
        onReceivedMessageFromServer: (UU, pU) => {
          "greenvilleBackpack" === UU ? KU.bA(pU) : "greenvilleOreBuyer" === UU ? rU.bA(pU) : "greenvilleLumberMill" === UU ? xU.bA(pU) : "greenvilleDemolition" === UU ? TU.bA(pU) : "greenvilleGarage" === UU ? fU.bA(pU) : "greenvilleFarmBoard" === UU ? zU.bA(pU) : "greenvilleSmuggler" === UU ? BU.bA(pU) : "greenvilleMarket" === UU ? WU.bA(pU) : "greenvilleHud" === UU ? qU.bA(pU) : "greenvilleLevelUp" === UU ? MU.bA(pU) : "greenvillePlots" === UU ? lU.bA(pU) : "greenvilleMapMarkers" === UU ? lU.receiveMarkers(pU) : "greenvilleTutorial" === UU ? IU.bA(pU) : "greenvilleWeather" === UU && ZU.bA(pU)
        }
      }
    }
  },
  66559: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => sU,
      h: () => cU
    });
    const EU = 1 / .6;

    function cU(UU, pU, aU) {
      return {
        at: UU,
        colours: [pU, aU],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const XU = {
      kind: "smokePuff"
    };

    function dU(UU, pU) {
      var aU, cU;
      return {
        texture: null !== (aU = UU.texture) && void 0 !== aU ? aU : UU.soft ? XU : "square_particle",
        capacity: pU,
        minLifeTime: UU.life[0] / EU,
        maxLifeTime: UU.life[1] / EU,
        minEmitPower: UU.power[0] * EU,
        maxEmitPower: UU.power[1] * EU,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * EU * EU, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: UU.ramp ? (cU = UU.ramp, cU.map((UU => {
          let {
            at: pU,
            colours: [
              [aU, EU, cU],
              [XU, dU, HU]
            ],
            alpha: sU
          } = UU;
          return {
            timeFraction: pU,
            minColor: [aU, EU, cU, sU],
            maxColor: [XU, dU, HU, sU]
          }
        }))) : HU(UU),
        blendMode: UU.blendMode,
        shrinkFrom: UU.shrinkFrom
      }
    }

    function HU(UU) {
      const [
        [pU, aU, EU],
        [cU, XU, dU]
      ] = UU.colours, [HU, sU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, hU = {
        minColor: [pU, aU, EU, HU],
        maxColor: [cU, XU, dU, sU]
      }, DU = [{
        timeFraction: 0,
        ...hU
      }];
      return UU.hold && DU.push({
        timeFraction: UU.hold,
        ...hU
      }), DU.push({
        timeFraction: 1,
        minColor: [pU, aU, EU, 0],
        maxColor: [cU, XU, dU, 0]
      }), DU
    }
    class sU {
      constructor(UU, pU, aU) {
        this.style = UU, this.capacity = pU, this.half = aU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, pU, aU) {
        var EU;
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aU === this.lastFrame) return !1;
        if (this.lastFrame = aU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
        return XU && (XU.moveTo(pU, this.half), XU.emit(cU)), !0
      }
      make(UU, pU, aU) {
        if (aU - this.failedFrame < this.retryFrames && aU >= this.failedFrame) return null;
        const EU = UU.createParticles(dU(this.style, this.capacity), {
          pos: pU,
          half: this.half
        });
        return EU.isLive() ? (this.retryFrames = 0, this.particles = EU, EU) : (EU.dispose(), this.failedFrame = aU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  67172: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(106);
    class cU {
      constructor(UU, pU) {
        this.api = UU, this.style = pU, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, EU.isMobile)() ? pU.touch : pU.desktop;
        const {
          half: aU,
          low: cU,
          high: XU
        } = pU.box;
        this.boxHalfExtents = [aU, (XU - cU) / 2, aU]
      }
      onAfterRender(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const aU = performance.now(),
          EU = 0 === this.lastMs ? 0 : Math.min(aU - this.lastMs, 250) / 1e3;
        this.lastMs = aU;
        const {
          half: cU,
          low: XU,
          high: dU
        } = this.style.box, HU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > cU;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], HU && this.dispose(), (HU || aU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = aU + 250, this.roofed = this.hasRoof(UU)), !this.api.particlesEnabled()) return void this.dispose();
        const sU = this.tier.perS * pU;
        if (this.roofed || sU <= 0) return void(this.budget = 0);
        const hU = this.at;
        let DU;
        hU[0] = UU[0], hU[1] = UU[1] + (XU + dU) / 2, hU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + sU * EU, sU / 4), DU = Math.floor(this.budget), this.budget -= DU) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: hU,
          half: this.boxHalfExtents
        }), DU = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), DU > 0 && (this.system.moveTo(hU, this.boxHalfExtents), this.system.emit(DU))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [pU, aU, EU] = UU;
        const cU = Math.floor(pU),
          XU = Math.floor(EU);
        let dU = 0;
        for (let HU = Math.floor(aU) + 1; HU <= Math.floor(aU) + this.style.box.high; HU++)
          if (dU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(cU, HU, XU)) ? dU + 1 : 0, dU >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  67097: (UU, pU, aU) => {
    function EU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    aU.d(pU, {
      b: () => EU
    })
  },
  67180: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      f: () => sU
    });
    var EU = aU(4816),
      cU = aU(66559);

    function XU(UU, pU, aU, EU) {
      let [cU, XU, dU] = UU;
      return [{
        timeFraction: 0,
        minColor: [cU, XU, dU, 0]
      }, {
        timeFraction: aU,
        minColor: [cU, XU, dU, pU]
      }, {
        timeFraction: EU,
        minColor: [cU, XU, dU, pU]
      }, {
        timeFraction: 1,
        minColor: [cU, XU, dU, 0]
      }]
    }
    const dU = [8, 12],
      HU = .3,
      sU = {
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
          minLifeTime: dU[0] / cU.c,
          maxLifeTime: dU[1] / cU.c,
          minEmitPower: 1.1 * cU.c * .8,
          maxEmitPower: 1.1 * cU.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [HU, -1, HU],
          colorGradients: XU([245, 250, 255], .9, .12, .85),
          blendMode: EU.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      hU = [.9, 1.2],
      DU = [.04, .1],
      vU = {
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
          minLifeTime: hU[0] / cU.c,
          maxLifeTime: hU[1] / cU.c,
          minEmitPower: 14 * cU.c * .9,
          maxEmitPower: 14 * cU.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [DU[0], -1, DU[0]],
          dir2: [DU[1], -1, DU[1]],
          colorGradients: XU([190, 210, 235], .6, .08, .9),
          blendMode: EU.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66804: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      i: () => HU,
      l: () => dU
    });
    var EU = aU(1207);
    const cU = "(max-height: 420px), (max-width: 650px)";

    function XU() {
      return (0, EU.e)(cU)
    }

    function dU(UU) {
      return (0, EU.i)(cU, UU)
    }

    function HU() {
      return (0, EU.h)(cU)
    }
  },
  66812: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU) {
      let pU = EU.get(UU);
      return pU || (pU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, EU.set(UU, pU)), pU
    }

    function XU(UU, pU) {
      const aU = cU(UU);
      aU.hidden !== pU && (aU.hidden = pU, UU.hidden = pU)
    }

    function dU(UU, pU, aU) {
      const EU = cU(UU);
      EU.x === pU && EU.y === aU || (EU.x = pU, EU.y = aU, UU.style.translate = `${pU}vw ${aU}vh`)
    }
  },
  44283: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => HU
    });
    var EU = aU(10610);

    function cU(UU, pU, aU) {
      const EU = UU - pU + (UU - aU);
      return Math.max(.65, Math.min(1.2, .97 + .055 * EU))
    }
    const XU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      dU = [150, 150, 150],
      HU = -2147483648;
    class sU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var pU, aU, cU, HU, sU;
        const hU = this.byId.get(UU);
        if (void 0 !== hU) return hU;
        const DU = null !== (pU = null === (aU = EU.l[UU]) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : "",
          vU = DU.split("|")[0],
          AU = null !== (cU = this.averages[DU]) && void 0 !== cU ? cU : this.averages[vU],
          nU = null !== (HU = null !== (sU = null === AU || void 0 === AU ? void 0 : AU[0]) && void 0 !== sU ? sU : XU[vU]) && void 0 !== HU ? HU : 0 === (null === AU || void 0 === AU ? void 0 : AU.length) ? null : dU;
        return this.byId.set(UU, nU), nU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let pU = 1; pU < 65536; pU++) void 0 !== EU.l[pU] && null !== this.get(pU) && (UU[pU] = 1);
        return UU
      }
      drawPixel(UU, pU, aU, EU, XU, dU) {
        const sU = cU(EU, XU === HU ? EU : XU, dU === HU ? EU : dU),
          hU = this.get(aU);
        UU[pU] = hU[0] * sU, UU[pU + 1] = hU[1] * sU, UU[pU + 2] = hU[2] * sU, UU[pU + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);