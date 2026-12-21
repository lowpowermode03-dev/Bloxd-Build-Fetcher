export const id = 22;
export const ids = [22];
export const modules = {
  41962: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      e: () => OE,
      f: () => pE
    });
    var uE = XE(86);

    function OE(EE) {
      return UE(EE, DE)
    }

    function pE(EE) {
      return UE(EE, qE)
    }

    function lE(EE) {
      return `${Math.floor(EE/60)}:${String(EE%60).padStart(2,"0")}`
    }

    function UE(EE, mE) {
      const [, XE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        if (0 === EE) return;
        const uE = window.setInterval((() => {
          const uE = mE(EE);
          XE((mE => (null === mE || void 0 === mE ? void 0 : mE.endsAt) === EE && mE.value === uE ? mE : {
            endsAt: EE,
            value: uE
          }))
        }), 250);
        return () => {
          window.clearInterval(uE)
        }
      }), [EE, mE]), mE(EE)
    }

    function DE(EE) {
      return (EE - performance.now()) / 1e3
    }

    function qE(EE) {
      return Math.max(0, Math.ceil(DE(EE)))
    }
  },
  41992: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = [{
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

    function OE(EE, mE, XE) {
      const OE = Math.abs(EE - mE),
        pE = Date.now() - XE;
      for (const lE of uE)
        if (EE < lE.maxDist) return OE >= lE.hardUpdateDist || pE > lE.timeBetweenSoftChecks && OE >= lE.softUpdateDist;
      return !1
    }
  },
  42851: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(42857);
    async function OE() {
      const {
        averageColors: EE
      } = await XE.e(9).then((() => XE(39106)));
      return new uE.b(EE)
    }
  },
  64852: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(41992),
      OE = XE(1530),
      pE = XE(1580),
      lE = XE(64599),
      UE = XE(64854);
    class DE {
      constructor(EE, mE) {
        var XE;
        this.classes = EE, this.distanceKey = mE, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.KL = !1, this.aT = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.aT), null === (XE = window.visualViewport) || void 0 === XE || XE.addEventListener("resize", this.aT)
      }
      bindMarker(EE) {
        const mE = this.refs.get(EE);
        if (mE) return mE;
        const XE = mE => {
          var uE;
          null === (uE = this.markers.get(EE)) || void 0 === uE || uE.stopObserving(), this.markers.delete(EE), mE && !this.KL ? (this.markers.set(EE, this.mount(mE)), this.refs.set(EE, XE)) : this.refs.delete(EE)
        };
        return this.refs.set(EE, XE), XE
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(EE) {
        this.render = EE
      }
      update(EE, mE, XE, uE, OE) {
        const pE = this.markers.get(EE);
        pE && (pE.target ??= [0, 0, 0], pE.target[0] = mE, pE.target[1] = XE, pE.target[2] = uE, this.place(pE), this.Yp(pE, OE && Math.hypot(mE - OE[0], XE - OE[1], uE - OE[2])))
      }
      toggleClass(EE, mE, XE) {
        var uE;
        null === (uE = this.markers.get(EE)) || void 0 === uE || uE.root.classList.toggle(mE, XE)
      }
      dispose() {
        var EE;
        this.KL = !0, window.removeEventListener("resize", this.aT), null === (EE = window.visualViewport) || void 0 === EE || EE.removeEventListener("resize", this.aT);
        for (const mE of this.markers.values()) mE.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(EE) {
        const {
          render: mE,
          viewport: XE
        } = this;
        if (!mE || !EE.target) return;
        const uE = (50 - mE.screenBandPct.y) / 100 * XE.height,
          OE = {
            x: EE.halfSize.width + 8,
            top: EE.halfSize.height + 8,
            bottom: EE.halfSize.height + EE.labelsBelow + uE
          },
          pE = mE.projectWorldPosToViewport(EE.target),
          DE = null !== pE && void 0 !== pE ? pE : mE.projectWorldPosToScreenPos(EE.target),
          qE = (0, UE.d)({
            x: DE.x,
            y: DE.y,
            text: pE
          }, OE, XE);
        (0, lE.e)(EE.root, Math.round(100 * qE.x) / 100, Math.round(100 * qE.y) / 100)
      }
      Yp(EE, mE) {
        if (null === mE) return void(null !== EE.metres && (EE.metres = null, EE.distance.textContent = ""));
        const XE = Date.now();
        (null === EE.metres || (0, uE.c)(mE, EE.metres, EE.metresShownAt)) && (EE.metres = Math.round(mE), EE.metresShownAt = XE, EE.distance.textContent = (0, OE.A)(pE.c.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(EE.metres)
        }))
      }
      mount(EE) {
        const mE = {
            root: EE,
            distance: EE.querySelector(`.${this.classes.distance}`),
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
          XE = EE.querySelector(`.${this.classes.labels}`),
          uE = new ResizeObserver((() => {
            mE.halfSize = {
              width: Math.max(EE.offsetWidth, XE.offsetWidth) / 2,
              height: EE.offsetHeight / 2
            }, mE.labelsBelow = XE.offsetTop + XE.offsetHeight - EE.offsetHeight, this.place(mE)
          }));
        return uE.observe(EE, {
          box: "border-box"
        }), uE.observe(XE, {
          box: "border-box"
        }), mE.stopObserving = () => {
          uE.disconnect()
        }, mE
      }
    }
  },
  64422: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      d: () => lE,
      h: () => UE,
      i: () => qE,
      l: () => IE,
      p: () => cE,
      s: () => CE
    });
    const uE = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      OE = [0, 1, 2, 0, 2, 3],
      pE = [4, 5];

    function lE(EE, mE, XE, uE, OE) {
      for (let lE = 0; lE < 6; lE++) pE.includes(lE) === OE && LE(EE, mE, XE, uE, lE)
    }

    function UE(EE, mE, XE, uE) {
      for (let OE = 0; OE < 6; OE++) LE(EE, mE, XE, uE, OE)
    }

    function DE(EE, mE, XE, uE, OE) {
      for (let pE = 0; pE < 3; pE++) {
        const [lE, DE] = [(pE + 1) % 3, (pE + 2) % 3];
        for (const qE of [-1, 1])
          for (const CE of [-1, 1]) {
            const IE = [XE[0], XE[1], XE[2]];
            IE[lE] += qE * uE[lE] / 2, IE[DE] += CE * uE[DE] / 2;
            const cE = [OE, OE, OE];
            cE[pE] = uE[pE] + OE, UE(EE, mE, IE, cE)
          }
      }
    }

    function qE(EE, mE, XE, pE, lE) {
      for (let UE = 0; UE < 6; UE++)
        for (const DE of [0, 1]) {
          const [qE, CE, IE] = [DE + 2, DE + 1, (DE + 3) % 4], cE = EE.length / 3;
          for (const [mE, OE] of [
              [DE, CE],
              [qE, CE],
              [qE, IE],
              [DE, IE]
            ])
            for (let DE = 0; DE < 3; DE++) {
              const qE = uE[3 * (4 * UE + mE) + DE],
                CE = uE[3 * (4 * UE + OE) + DE];
              EE.push((qE + (CE - qE) * lE) * pE / 2 + XE[DE])
            }
          for (const EE of OE) mE.push(cE + EE)
        }
    }

    function CE(EE, mE, XE) {
      const uE = [mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2]],
        OE = [(EE[0] + mE[0]) / 2, (EE[1] + mE[1]) / 2, (EE[2] + mE[2]) / 2],
        pE = [];
      for (let lE = 0; lE < 3; lE++) {
        const UE = (lE + 1) % 3,
          DE = (lE + 2) % 3;
        for (const qE of [EE[UE], mE[UE]])
          for (const CE of [EE[DE], mE[DE]]) {
            const EE = [0, 0, 0],
              mE = [XE, XE, XE];
            EE[lE] = OE[lE], mE[lE] = uE[lE] + XE, EE[UE] = qE, EE[DE] = CE, pE.push([EE, mE])
          }
      }
      return pE
    }

    function IE(EE, mE, XE) {
      const uE = mE[0][0],
        OE = [],
        pE = [];
      for (const [lE, DE] of mE) UE(OE, pE, [lE[0] - uE[0], lE[1] - uE[1], lE[2] - uE[2]], DE);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function cE(EE, mE, XE, uE) {
      const OE = [],
        pE = [];
      for (const [lE, DE, qE, CE, IE, cE] of mE) UE(OE, pE, [CE + .5, IE + .5, cE + .5], [lE, DE, qE]);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function LE(EE, mE, XE, pE, lE) {
      let [UE, DE, qE] = XE, [CE, IE, cE] = pE;
      const LE = EE.length / 3;
      for (let OE = 4 * lE; OE < 4 * lE + 4; OE++) EE.push(uE[3 * OE] * CE / 2 + UE, uE[3 * OE + 1] * IE / 2 + DE, uE[3 * OE + 2] * cE / 2 + qE);
      for (const uE of OE) mE.push(LE + uE)
    }
  },
  64587: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => UE
    });
    var uE = XE(460),
      OE = XE(38848),
      pE = XE(6334);

    function lE(EE) {
      const mE = (0, pE.c)(EE);
      return (0, uE.Bb)(EE, void 0 === mE ? void 0 : (0, OE.displayNameOf)(mE))
    }

    function UE(EE, mE) {
      return EE(lE(mE))
    }
  },
  64864: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => dl
    });
    const uE = ["market", "demolition", "mining", "woodcutting", "farming"];
    var OE = XE(86),
      pE = XE(33),
      lE = XE(64869),
      UE = XE(4277),
      DE = XE(4274),
      qE = XE(64852),
      CE = XE(4506);
    const IE = "greenvilleBackpackView";
    class cE {
      constructor(EE, mE) {
        this.DI = EE, this.onCentredBurst = mE, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      RI(EE) {
        if ("hide" === EE[0]) this.view = null;
        else if ("show" === EE[0]) {
          var mE, XE;
          const [, uE, OE, pE, lE] = EE;
          this.view = {
            bag: uE,
            capacity: OE,
            shardsPerItem: pE,
            pile: lE.flatMap((EE => {
              let [mE, XE] = EE;
              return Array(XE).fill(mE)
            })),
            total: lE.reduce(((EE, mE) => {
              let [, XE] = mE;
              return EE + XE
            }), 0),
            contents: lE,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (mE = null === (XE = this.view) || void 0 === XE ? void 0 : XE.unload) && void 0 !== mE ? mE : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${EE[0]} with no backpack shown`);
          if ("unload" === EE[0]) {
            const mE = this.view.total >= this.view.capacity && !(0, CE.c)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: EE[1],
                bursting: mE
              }
            }, mE && this.startBurst()
          } else {
            var uE, OE;
            const mE = EE[1],
              XE = this.view.contents.find((EE => {
                let [XE] = EE;
                return XE === mE
              })),
              pE = this.view.contents.filter((EE => {
                let [XE] = EE;
                return XE !== mE
              })),
              lE = null !== (uE = null === XE || void 0 === XE ? void 0 : XE[1]) && void 0 !== uE ? uE : 0,
              UE = null !== (OE = null === XE || void 0 === XE ? void 0 : XE[2]) && void 0 !== OE ? OE : 0;
            "shard" === EE[0] ? this.view = {
              ...this.view,
              contents: [...pE, [mE, lE, UE + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...pE, [mE, lE + 1, 0]],
              pile: [...this.view.pile, mE],
              arrival: {
                item: mE,
                token: ++this.arrivalToken,
                fromShards: UE > 0
              }
            }
          }
        }
        this.DI(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var EE;
          this.burstTimer = null;
          const mE = null === (EE = this.view) || void 0 === EE ? void 0 : EE.unload;
          mE && (this.view = {
            ...this.view,
            unload: {
              ...mE,
              bursting: !1
            }
          }, this.DI(this.view))
        }), 900)
      }
    }
    var LE = XE(1392),
      ME = XE.n(LE),
      eE = XE(41932),
      AE = XE(2778),
      PE = XE(5356),
      oE = XE(1979);
    const JE = XE.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const TE = XE.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var yE = XE(1412);
    const bE = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: JE,
          front: TE
        }
      },
      HE = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      hE = (0, OE.forwardRef)((function(EE, mE) {
        let {
          bag: XE,
          contents: uE,
          pile: OE,
          capacity: pE,
          full: lE,
          children: UE
        } = EE;
        const DE = bE[XE];
        return (0, yE.jsxs)("div", {
          ref: mE,
          className: ME()("GreenvilleBackpackBag", DE.className, {
            Full: lE
          }),
          children: [UE, (0, yE.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: DE.back,
            alt: "",
            draggable: !1
          }), "rucksack" === XE && (0, yE.jsx)(zE, {
            contents: uE,
            capacity: pE
          }), "basket" === XE && (0, yE.jsx)(QE, {
            pile: OE
          }), null !== DE.front && (0, yE.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: DE.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function jE() {
      for (const {
          back: EE,
          front: mE
        }
        of Object.values(bE))
        for (const XE of null === mE ? [EE] : [EE, mE]) {
          const EE = new Image;
          EE.src = XE, EE.decode().catch((EE => {
            console.error("[greenville] bag art failed to load", XE, EE)
          }))
        }
    }

    function zE(EE) {
      let {
        contents: mE,
        capacity: XE
      } = EE;
      const uE = [...mE].sort(((EE, mE) => {
        let [XE] = EE, [uE] = mE;
        return XE.localeCompare(uE)
      }));
      let OE = 0;
      return (0, yE.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: uE.map((EE => {
          let [mE, uE] = EE;
          const pE = Math.min(1 - OE, uE / XE),
            lE = (0, yE.jsx)(SE, {
              item: mE,
              below: OE,
              share: pE
            }, mE);
          return OE += pE, lE
        }))
      })
    }

    function QE(EE) {
      let {
        pile: mE
      } = EE;
      return (0, yE.jsx)(yE.Fragment, {
        children: mE.map(((EE, mE) => {
          const [XE, uE, OE] = HE[mE];
          return (0, yE.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${XE}%`,
              top: `${uE}%`,
              rotate: `${OE}deg`
            },
            children: (0, yE.jsx)(AE.e, {
              itemName: EE,
              amount: 0
            })
          }, mE)
        }))
      })
    }
    const SE = (0, OE.memo)((function(EE) {
      let {
        item: mE,
        below: XE,
        share: uE
      } = EE;
      return (0, yE.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${XE})`,
          height: `calc(var(--rise) * ${uE} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((EE, XE) => (0, yE.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, yE.jsx)(AE.e, {
            itemName: mE,
            amount: 0
          })
        }, XE)))
      })
    }));
    var iE = XE(105),
      sE = XE(25),
      RE = XE(2603),
      BE = XE(1530);
    const fE = [{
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

    function KE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = mE.left + mE.width / 2 - (XE.left + XE.width / 2);
      return EE.animate([{
        transform: `translate(${uE}px, ${mE.bottom-XE.bottom}px) scale(${mE.width/XE.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function gE(EE) {
      let {
        view: mE,
        bursting: XE,
        leaving: uE,
        bagRef: pE,
        cornerBag: lE,
        leftFrom: UE
      } = EE;
      const {
        t: DE
      } = (0, BE.F)(), {
        isTouchScreen: qE
      } = (0, sE.m)(["isTouchScreen"]), IE = (0, OE.useRef)(null), cE = (0, OE.useRef)(XE).current;
      return (0, OE.useLayoutEffect)((() => {
        const EE = IE.current,
          mE = cE || (0, CE.c)() ? null : KE(EE, lE.current.getBoundingClientRect());
        return () => {
          UE.current = EE.getBoundingClientRect(), null === mE || void 0 === mE || mE.cancel()
        }
      }), [cE, lE, UE]), (0, OE.useLayoutEffect)((() => {
        if (!XE || (0, CE.c)()) return;
        const EE = pE.current.animate(fE, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          EE.cancel()
        }
      }), [XE, pE]), (0, iE.createPortal)((0, yE.jsxs)("div", {
        className: ME()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === mE.bag,
          Bursting: XE,
          Leaving: uE
        }),
        role: "status",
        children: [(0, yE.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: DE("basket" === mE.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, yE.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, yE.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, yE.jsx)("div", {
            ref: IE,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, yE.jsx)(hE, {
              ref: pE,
              bag: mE.bag,
              contents: mE.contents,
              pile: mE.pile,
              capacity: mE.capacity,
              full: !XE
            })
          })]
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === mE.bag && DE("greenvilleGame:basketReturnClerk"), "rucksack" === mE.bag && qE && DE("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === mE.bag && !qE && (0, yE.jsxs)(yE.Fragment, {
            children: [(0, yE.jsx)(RE.c, {
              noaAction: "SpecialAction2"
            }), DE("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var WE = XE(2630),
      xE = XE(64873);
    const NE = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let FE = 1;

    function wE(EE) {
      let {
        x: mE,
        y: XE
      } = EE;
      return {
        x: Math.min(Math.max(mE, 32), window.innerWidth - 32),
        y: Math.min(Math.max(XE, 32), window.innerHeight - 32)
      }
    }

    function GE(EE) {
      let {
        unload: mE,
        from: XE
      } = EE;
      const uE = (0, PE.c)(),
        [pE, lE] = (0, OE.useState)([]),
        [UE, DE] = (0, OE.useState)([]),
        qE = (0, OE.useRef)(null),
        IE = (0, OE.useRef)(null === mE || void 0 === mE ? void 0 : mE.token);
      (0, OE.useLayoutEffect)((() => {
        if (null !== mE && mE.token !== IE.current && (IE.current = mE.token, !uE && !(0, CE.c)())) {
          const EE = function(EE, mE) {
            const XE = Math.max(1, Math.min(4, Math.floor(14 / EE.items.length))),
              uE = [];
            for (const [pE, lE] of EE.items) {
              const EE = Math.min(lE, XE);
              for (let mE = 0; mE < EE; mE++) uE.push({
                item: pE,
                gain: mE === EE - 1 ? lE : null
              })
            }
            const OE = {
              x: mE.left + mE.width / 2,
              y: mE.top + .55 * mE.height
            };
            return uE.map(((EE, XE) => {
              let {
                item: pE,
                gain: lE
              } = EE;
              const UE = (240 * (XE + .5) / uE.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                DE = mE.height * (.6 + .35 * Math.random());
              return {
                id: FE++,
                item: pE,
                order: XE,
                from: OE,
                burstTo: wE({
                  x: OE.x + Math.cos(UE) * DE,
                  y: OE.y + Math.sin(UE) * DE
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: lE
              }
            }))
          }(mE, XE.current.getBoundingClientRect());
          lE((mE => [...mE, ...EE]))
        }
      }), [mE]), (0, OE.useEffect)((() => () => {
        var EE;
        null === (EE = qE.current) || void 0 === EE || EE.cancel()
      }), []);
      const cE = (0, OE.useCallback)(((EE, mE) => {
          var XE;
          null !== mE && void 0 !== mE && mE.slot && (null === (XE = qE.current) || void 0 === XE || XE.cancel(), qE.current = mE.element.animate(NE, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== mE && null !== EE.gain) {
            const XE = mE.element.getBoundingClientRect(),
              uE = {
                id: EE.id,
                item: EE.item,
                count: EE.gain,
                at: {
                  x: XE.left + XE.width / 2,
                  y: XE.top
                }
              };
            DE((EE => [...EE, uE]))
          }
          lE((mE => mE.filter((mE => mE.id !== EE.id))))
        }), []),
        LE = (0, OE.useCallback)((EE => {
          DE((mE => mE.filter((mE => mE.id !== EE))))
        }), []);
      return (0, iE.createPortal)((0, yE.jsxs)(yE.Fragment, {
        children: [pE.map((EE => (0, yE.jsx)(nE, {
          flight: EE,
          onLanded: cE
        }, EE.id))), UE.map((EE => (0, yE.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: EE.at.x,
            top: EE.at.y
          },
          onAnimationEnd: () => {
            LE(EE.id)
          },
          children: ["+", EE.count, (0, yE.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, yE.jsx)(AE.e, {
              itemName: EE.item,
              amount: 0
            })
          })]
        }, EE.id)))]
      }), document.body)
    }

    function vE(EE, mE, XE) {
      let {
        x: uE,
        y: OE
      } = EE;
      return `translate(${uE}px, ${OE}px) scale(${mE}) rotate(${XE}deg)`
    }

    function nE(EE) {
      let {
        flight: mE,
        onLanded: XE
      } = EE;
      const uE = (0, OE.useRef)(null);
      return (0, OE.useEffect)((() => {
        const {
          from: EE,
          burstTo: OE,
          spinDeg: pE,
          order: lE
        } = mE, UE = uE.current, DE = UE.animate([{
          transform: vE(EE, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: vE(OE, 1.3, pE),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * lE,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let qE = null;
        return DE.onfinish = () => {
          const EE = function(EE) {
            const mE = WE.gameBridge.latest("hotbar").items.findIndex((mE => (null === mE || void 0 === mE ? void 0 : mE.name) === EE)),
              XE = -1 === mE ? null : (0, xE.e)(mE);
            if (null !== XE) return {
              element: XE,
              slot: !0
            };
            const uE = document.querySelector(".HotBar");
            return null === uE ? null : {
              element: uE,
              slot: !1
            }
          }(mE.item);
          if (null === EE) return void XE(mE, null);
          const uE = EE.element.getBoundingClientRect();
          qE = UE.animate([{
            transform: vE(OE, 1.3, pE),
            easing: "ease-out"
          }, {
            transform: vE({
              x: OE.x,
              y: OE.y - 24
            }, 1.4, 1.1 * pE),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: vE({
              x: uE.left + uE.width / 2,
              y: uE.top + uE.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * lE,
            fill: "both"
          }), qE.onfinish = () => {
            XE(mE, EE)
          }
        }, () => {
          DE.onfinish = null, DE.cancel(), null !== qE && (qE.onfinish = null, qE.cancel())
        }
      }), [mE, XE]), (0, yE.jsx)("div", {
        ref: uE,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, yE.jsx)(AE.e, {
          itemName: mE.item,
          amount: 0
        })
      })
    }
    const VE = 1800,
      YE = [{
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
      kE = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let rE = 1;

    function ZE(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(IE, null), (0, OE.useEffect)(jE, []);
      const XE = mE.getView();
      return null === XE ? null : (0, yE.jsx)(eE.g, {
        placement: "bottomLeft",
        children: (0, yE.jsx)(dE, {
          view: XE
        })
      })
    }

    function dE(EE) {
      let {
        view: mE
      } = EE;
      const XE = (0, PE.c)(),
        [uE, pE] = (0, OE.useState)([]),
        lE = (0, OE.useRef)(null),
        UE = (0, OE.useRef)(null),
        DE = (0, OE.useRef)(null),
        qE = (0, OE.useRef)(null),
        IE = (0, OE.useRef)([]),
        cE = (0, OE.useRef)({
          arrival: mE.arrival,
          showToken: mE.showToken
        }),
        {
          arrival: LE,
          showToken: eE,
          unload: oE
        } = mE,
        JE = null !== oE && oE.bursting;
      (0, OE.useLayoutEffect)((() => {
        var EE;
        if (eE !== cE.current.showToken) pE([]);
        else if (null !== LE && LE.token !== (null === (EE = cE.current.arrival) || void 0 === EE ? void 0 : EE.token) && !(0, CE.c)()) {
          const EE = {
            id: rE++,
            item: LE.item,
            fromShards: LE.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          pE((mE => mE.length < 6 ? [...mE, EE] : mE))
        }
        cE.current = {
          arrival: LE,
          showToken: eE
        }
      }), [LE, eE]), (0, OE.useEffect)((() => () => {
        for (const EE of IE.current) EE.cancel()
      }), []);
      const TE = (0, OE.useCallback)((() => {
          for (const EE of IE.current) EE.cancel();
          IE.current = [lE.current.animate(YE, {
            duration: 300,
            easing: "ease-out"
          }), qE.current.animate(kE, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        bE = (0, OE.useCallback)((EE => {
          pE((mE => mE.filter((mE => mE.id !== EE)))), TE()
        }), [TE]),
        HE = mE.total - uE.length,
        jE = HE >= mE.capacity,
        zE = function(EE) {
          const [mE, XE] = (0, OE.useState)(null);
          return (0, OE.useLayoutEffect)((() => {
            if (!EE) return void XE(null);
            XE("shown");
            const mE = window.setTimeout((() => {
                XE("leaving")
              }), VE),
              uE = window.setTimeout((() => {
                XE(null)
              }), 2050);
            return () => {
              window.clearTimeout(mE), window.clearTimeout(uE)
            }
          }), [EE]), mE
        }("basket" === mE.bag && jE),
        QE = !XE && ("basket" === mE.bag ? null !== zE : jE || JE);
      (0, OE.useLayoutEffect)((() => {
        const EE = DE.current;
        if (QE || null === EE) return;
        if (DE.current = null, (0, CE.c)()) return;
        const mE = KE(lE.current, EE);
        return () => {
          mE.cancel()
        }
      }), [QE]);
      const SE = mE.contents.map((EE => {
          let [XE, OE, pE] = EE;
          const lE = uE.filter((EE => EE.item === XE)),
            UE = lE.some((EE => EE.fromShards));
          return [XE, OE - lE.length, UE ? mE.shardsPerItem : pE]
        })),
        iE = SE.filter((EE => {
          let [, mE, XE] = EE;
          return mE > 0 || XE > 0
        })).reverse().slice(0, 4);
      return (0, yE.jsxs)("div", {
        className: ME()("GreenvilleBackpack", {
          Basket: "basket" === mE.bag,
          Away: QE
        }),
        children: [(0, yE.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, yE.jsx)("span", {
            ref: qE,
            className: ME()("GreenvilleBackpackTotal", {
              Full: jE
            }),
            children: HE
          }), (0, yE.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", mE.capacity]
          })]
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, yE.jsx)(hE, {
            ref: lE,
            bag: mE.bag,
            contents: SE,
            pile: mE.pile.slice(0, mE.pile.length - uE.length),
            capacity: mE.capacity,
            full: jE,
            children: uE.map((EE => (0, yE.jsx)(tE, {
              drop: EE,
              onLanded: bE
            }, EE.id)))
          }), QE && (0, yE.jsx)(gE, {
            view: mE,
            bursting: JE,
            leaving: "leaving" === zE,
            bagRef: UE,
            cornerBag: lE,
            leftFrom: DE
          }), (0, yE.jsx)(GE, {
            unload: oE,
            from: QE ? UE : lE
          }), (0, yE.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: iE.length > 0 && (0, yE.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: iE.map((EE => {
                let [XE, uE, OE] = EE;
                return (0, yE.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, yE.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, yE.jsx)(AE.e, {
                      itemName: XE,
                      amount: 0
                    })
                  }), uE > 0 && (0, yE.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", uE]
                  }), OE > 0 && (0, yE.jsx)(aE, {
                    shards: OE,
                    shardsPerItem: mE.shardsPerItem
                  })]
                }, XE)
              }))
            })
          })]
        })]
      })
    }

    function aE(EE) {
      let {
        shards: mE,
        shardsPerItem: XE
      } = EE;
      return (0, yE.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: XE
        }, ((EE, XE) => (0, yE.jsx)("span", {
          className: ME()("GreenvilleBackpackShard", {
            Filled: XE < mE
          })
        }, XE)))
      })
    }

    function tE(EE) {
      let {
        drop: mE,
        onLanded: XE
      } = EE;
      const uE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        const {
          driftEm: EE,
          spinDeg: OE
        } = mE, pE = uE.current.animate([{
          transform: `translate(${EE}em, -3.2em) rotate(${OE}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*EE}em, -2.4em) rotate(${.7*OE}deg) scale(1.1)`,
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
        return pE.onfinish = () => {
          XE(mE.id)
        }, () => {
          pE.onfinish = null, pE.cancel()
        }
      }), [mE, XE]), (0, yE.jsx)("div", {
        ref: uE,
        className: "GreenvilleBackpackFalling",
        children: (0, yE.jsx)(AE.e, {
          itemName: mE.item,
          amount: 0
        })
      })
    }
    var Em = XE(38871),
      mm = XE(4247),
      Xm = XE(1607),
      um = XE(4650);
    const Om = "gold",
      pm = "Gold Coin";

    function lm() {
      var EE, mE;
      return null !== (EE = null === (mE = (0, mm.l)("currencyAmounts")) || void 0 === mE ? void 0 : mE[Om].amount) && void 0 !== EE ? EE : 0
    }
    const Um = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Dm = [{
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
    let qm = 1;

    function Cm(EE) {
      var mE;
      let {
        sounds: XE
      } = EE;
      const uE = null === (mE = (0, mm.l)("currencyAmounts")) || void 0 === mE ? void 0 : mE[Om];
      return !uE || uE.hidden ? null : (0, yE.jsx)(Im, {
        gold: uE.amount,
        sounds: XE
      })
    }

    function Im(EE) {
      let {
        gold: mE,
        sounds: XE
      } = EE;
      const uE = (0, PE.c)(),
        [pE, lE] = (0, OE.useState)([]),
        UE = (0, OE.useRef)(null),
        DE = (0, OE.useRef)(null),
        qE = (0, OE.useRef)(null),
        IE = (0, OE.useRef)(null),
        cE = (0, OE.useRef)(mE);
      (0, OE.useLayoutEffect)((() => {
        const EE = mE - cE.current;
        if (cE.current = mE, !(EE <= 0) && (XE.onGain(), !uE && !(0, CE.c)())) {
          const mE = function(EE) {
            const mE = Math.max(1, Math.min(8, Math.floor(EE))),
              XE = Math.floor(EE / mE),
              uE = [];
            for (let OE = 0; OE < mE; OE++) {
              const pE = -Math.PI / 2 + (1 === mE ? 0 : 2.4 * (OE / (mE - 1) - .5)) + .3 * (Math.random() - .5),
                lE = 40 + 35 * Math.random();
              uE.push({
                id: qm++,
                burst: {
                  x: Math.cos(pE) * lE,
                  y: Math.sin(pE) * lE
                },
                gold: OE === mE - 1 ? EE - XE * (mE - 1) : XE,
                delayMs: 45 * OE,
                step: OE,
                steps: mE
              })
            }
            return uE
          }(EE);
          lE((EE => [...EE, ...mE.slice(0, Math.max(0, 24 - EE.length))]))
        }
      }), [mE]), (0, OE.useEffect)((() => () => {
        var EE;
        null === (EE = qE.current) || void 0 === EE || EE.cancel()
      }), []), (0, OE.useLayoutEffect)((() => () => {
        um.g.setInFlight(Om, 0)
      }), []);
      const LE = (0, OE.useCallback)(((EE, mE) => {
          IE.current = mE, XE.onCoinLanded(EE.step, EE.steps), lE((mE => mE.filter((mE => {
            let {
              id: XE
            } = mE;
            return XE !== EE.id
          }))))
        }), [XE]),
        ME = pE.length,
        eE = (0, OE.useRef)(ME);
      (0, OE.useEffect)((() => {
        var EE, mE;
        ME < eE.current && (null === (EE = qE.current) || void 0 === EE || EE.cancel(), qE.current = (null !== (mE = IE.current) && void 0 !== mE ? mE : UE.current).animate(0 === ME ? Dm : Um, {
          duration: 0 === ME ? 380 : 160,
          easing: "ease-out"
        }));
        eE.current = ME
      }), [ME]);
      const oE = pE.reduce(((EE, mE) => EE + mE.gold), 0);
      return (0, OE.useLayoutEffect)((() => {
        um.g.setInFlight(Om, oE)
      }), [oE]), (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(Xm.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, yE.jsxs)("div", {
            ref: UE,
            className: "GreenvilleGoldPurseBody",
            children: [(0, yE.jsx)("span", {
              ref: DE,
              className: "GreenvilleGoldPurseIcon",
              children: (0, yE.jsx)(AE.e, {
                itemName: pm,
                amount: 0
              })
            }), (0, yE.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Em.e)(Math.max(0, mE - oE))
            })]
          })
        }), (0, iE.createPortal)(pE.map((EE => (0, yE.jsx)(cm, {
          coin: EE,
          target: DE,
          onLanded: LE
        }, EE.id))), document.body)]
      })
    }

    function cm(EE) {
      let {
        coin: mE,
        target: XE,
        onLanded: uE
      } = EE;
      const pE = (0, OE.useRef)(null),
        [lE] = (0, OE.useState)((() => um.g.getLanding(Om))),
        [UE, DE] = (0, OE.useState)(null !== lE);
      return (0, OE.useEffect)((() => {
        const EE = (null !== lE && void 0 !== lE ? lE : XE.current).getBoundingClientRect(),
          {
            burst: OE
          } = mE,
          UE = window.innerWidth / 2,
          qE = window.innerHeight / 2,
          CE = EE.left + EE.width / 2,
          IE = EE.top + EE.height / 2,
          cE = pE.current.animate([{
            transform: `translate(${UE}px, ${qE}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${UE+.7*OE.x}px, ${qE+.7*OE.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${UE+OE.x}px, ${qE+OE.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${UE+OE.x}px, ${qE+OE.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${CE}px, ${IE}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: mE.delayMs,
            fill: "both"
          });
        let LE = cE;
        LE.onfinish = () => {
          uE(mE, lE)
        };
        const ME = um.g.subscribe((() => {
          var EE;
          if (null === lE || LE !== cE || um.g.hasLanding(Om, lE)) return;
          const OE = XE.current.getBoundingClientRect();
          cE.commitStyles(), LE = pE.current.animate([{
            transform: `translate(${OE.left+OE.width/2}px, ${OE.top+OE.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + mE.delayMs - Number(null !== (EE = cE.currentTime) && void 0 !== EE ? EE : 0)),
            easing: "ease-in",
            fill: "both"
          }), LE.onfinish = () => {
            uE(mE, null)
          }, cE.onfinish = null, cE.cancel(), DE(!1)
        }));
        return () => {
          ME(), LE.onfinish = null, LE.cancel()
        }
      }), [mE, XE, lE, uE]), (0, yE.jsx)("div", {
        ref: pE,
        className: ME()("GreenvilleGoldCoin", {
          IntoMenu: UE
        }),
        children: (0, yE.jsx)(AE.e, {
          itemName: pm,
          amount: 0
        })
      })
    }
    var Lm = XE(44831);
    class Mm {
      constructor(EE) {
        this.onTimedOut = EE, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lm.d;
        this.timer ??= setTimeout(this.onTimeout, EE)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class em {
      constructor(EE, mE) {
        this.send = EE, this.onAnswersTimedOut = mE, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const EE = performance.now();
          for (; this.unanswered.length > 0 && EE - this.unanswered[0].sentAtMs >= Lm.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Mm(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((EE => {
          let {
            request: mE
          } = EE;
          return mE
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(EE) {
        const mE = this.nextId++;
        this.unanswered.push({
          request: EE,
          id: mE,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(EE, mE)
      }
      takeAnswer(EE) {
        const mE = this.unanswered.findIndex((mE => mE.id === EE));
        if (-1 === mE) return null;
        const {
          request: XE
        } = this.unanswered[mE];
        return this.unanswered.splice(0, mE + 1), this.waitForOldest(), XE
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Lm.d - performance.now()))
      }
    }
    class Am {
      constructor(EE, mE, XE) {
        this.confirmed = EE, this.send = mE, this.onAnswersTimedOut = XE, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Mm(this.onAnswerTimeout)
      }
      confirm(EE) {
        this.confirmed = EE
      }
      getLastPending() {
        var EE, mE;
        return null !== (EE = this.held) && void 0 !== EE ? EE : null === (mE = this.sent) || void 0 === mE ? void 0 : mE.gL
      }
      getLatest() {
        var EE;
        return null !== (EE = this.getLastPending()) && void 0 !== EE ? EE : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(EE) {
        void 0 === this.sent ? this.sendPick(EE) : this.held = EE
      }
      takeAnswer(EE, mE) {
        var XE;
        this.confirmed = mE, EE === (null === (XE = this.sent) || void 0 === XE ? void 0 : XE.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(EE) {
        this.sent = {
          gL: EE,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(EE, this.sent.id)
      }
      sendHeld() {
        const EE = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== EE && EE !== this.confirmed && (this.sendPick(EE), !0)
      }
    }
    class Pm {
      constructor(EE, mE, XE) {
        this.closed = EE, this.DI = mE, this.menu = XE, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = EE
      }
      getView() {
        return this.view
      }
      show(EE) {
        this.set(EE), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(EE) {
        this.view = EE, this.DI(EE)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const om = "greenvilleDepotView",
      Jm = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Tm extends Pm {
      constructor(EE, mE, XE) {
        super(Jm, EE, mE), this.picks = void 0, this.select = EE => {
          this.set({
            ...this.getView(),
            selected: EE
          })
        }, this.gL = EE => {
          const mE = this.getView();
          EE !== mE.picked && (this.picks.push(EE), this.set({
            ...mE,
            picked: EE,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const EE = this.getView();
          EE.open && this.set({
            ...EE,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Am(0, XE, this.onAnswersTimedOut)
      }
      RI(EE) {
        if ("openDepot" === EE[0]) {
          const mE = EE[4];
          null !== mE && this.picks.takeAnswer(mE, EE[2]);
          const XE = this.getView();
          if (null !== mE && !XE.open) return;
          this.picks.confirm(EE[2]);
          const uE = this.picks.getLatest(),
            OE = !XE.open;
          this.show({
            open: !0,
            explosives: EE[1],
            picked: uE,
            selected: OE ? uE : XE.selected,
            level: EE[3],
            line: OE ? "demolitionDepotIntro" : XE.line
          })
        } else "closeDepot" !== EE[0] && "hide" !== EE[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var ym = XE(1897),
      bm = XE(1991),
      Hm = XE(38848),
      hm = XE(6334),
      jm = XE(2599),
      zm = XE(7006);

    function Qm(EE) {
      var mE;
      let {
        item: XE,
        className: uE
      } = EE;
      return (0, yE.jsx)(jm.c, {
        className: uE,
        text: null !== (mE = (0, Hm.displayNameOf)((0, hm.c)(XE))) && void 0 !== mE ? mE : XE
      })
    }

    function Sm(EE) {
      let {
        item: mE
      } = EE;
      return (0, yE.jsx)(AE.e, {
        itemName: mE,
        amount: 0
      })
    }

    function im(EE) {
      let {
        open: mE,
        onDismiss: XE,
        title: uE,
        className: OE,
        headerExtra: pE,
        tabs: lE,
        status: UE,
        children: DE
      } = EE;
      const qE = `${OE}Title`;
      return (0, yE.jsx)(zm.b, {
        show: mE,
        close: XE,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, yE.jsxs)("section", {
          className: ME()("GreenvilleBoard", OE),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": qE,
          children: [(0, yE.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, yE.jsx)("h2", {
              id: qE,
              className: "VisuallyHidden",
              children: uE
            }), pE, (0, yE.jsx)(bm.l, {
              onClick: XE
            })]
          }), lE, (0, yE.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: DE
          }), UE && (0, yE.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: UE.speaker
            }), UE.line]
          })]
        })
      })
    }

    function sm(EE) {
      let {
        tabs: mE,
        selected: XE,
        onSelect: uE
      } = EE;
      return (0, yE.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: mE.map((EE => {
          const mE = EE.id === XE;
          return (0, yE.jsxs)("button", {
            type: "button",
            className: ME()("GreenvilleBoardTab", {
              Selected: mE
            }),
            "aria-pressed": mE,
            "data-pad-tab": !0,
            "data-pad-selected": mE ? "true" : void 0,
            onClick: () => {
              uE(EE.id)
            },
            children: [EE.label, EE.badge]
          }, EE.id)
        }))
      })
    }

    function Rm(EE) {
      let {
        className: mE,
        roomy: XE = !1,
        children: uE
      } = EE;
      return (0, yE.jsx)("div", {
        className: ME()("GreenvilleBoardTiles", mE, {
          Roomy: XE
        }),
        style: XE ? {
          "--tile-columns": (pE = OE.Children.count(uE), pE <= 3 ? pE : Math.min(4, Math.ceil(pE / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: uE
      });
      var pE
    }

    function Bm(EE) {
      let {
        icon: mE,
        name: XE,
        selected: uE,
        locked: OE = !1,
        className: pE,
        onSelect: lE,
        children: UE
      } = EE;
      return (0, yE.jsxs)("button", {
        type: "button",
        className: ME()("GreenvilleBoardTile", pE, {
          Selected: uE,
          Locked: OE
        }),
        "aria-pressed": uE,
        "data-pad-default-focus": uE || void 0,
        onClick: lE,
        children: [(0, yE.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: mE
        }), (0, yE.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: XE
        }), UE]
      })
    }

    function fm(EE) {
      let {
        icon: mE,
        name: XE,
        badges: uE,
        children: OE
      } = EE;
      return (0, yE.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, yE.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, yE.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: mE
            })
          }), (0, yE.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, yE.jsx)("h3", {
              children: XE
            }), uE && (0, yE.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: uE
            })]
          })]
        }), OE]
      })
    }

    function Km(EE) {
      let {
        level: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return (0, yE.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, yE.jsx)(ym.d, {
          name: "lock"
        }), XE("greenvilleGame:boardLevelBadge", {
          level: mE
        })]
      })
    }

    function gm() {
      const {
        t: EE
      } = (0, BE.F)();
      return (0, yE.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: EE("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Wm(EE) {
      let {
        line: mE,
        picked: XE,
        level: uE
      } = EE;
      const OE = mE[3];
      return (0, yE.jsxs)(yE.Fragment, {
        children: [XE && (0, yE.jsx)(gm, {}), OE > uE && (0, yE.jsx)(Km, {
          level: OE
        })]
      })
    }

    function xm(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), OE = mE.selected, pE = mE.explosives[OE], [lE, UE, DE, qE, CE] = pE, IE = OE === mE.picked, cE = qE > mE.level;
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(Sm, {
          item: lE
        }),
        name: uE(`greenvilleGame:${UE}`),
        badges: cE && (0, yE.jsx)(Km, {
          level: qE
        }),
        children: [(0, yE.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: uE(`greenvilleGame:${DE}`)
        }), (0, yE.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: uE("greenvilleGame:demolitionDepotMaxLive", {
            count: CE
          })
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [IE && (0, yE.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: uE("greenvilleGame:demolitionDepotPicked")
          }), !IE && (0, yE.jsx)(bm.f, {
            disabled: cE,
            onClick: () => {
              XE.gL(OE)
            },
            children: uE("greenvilleGame:demolitionDepotLoad")
          }), cE && (0, yE.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: uE("greenvilleGame:demolitionDepotLocked", {
              level: qE
            })
          })]
        })]
      })
    }

    function Nm(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, oE.f)(om, mE.getView()),
        {
          t: uE
        } = (0, BE.F)();
      return 0 === XE.explosives.length ? null : (0, yE.jsxs)(im, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, yE.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: uE("greenvilleGame:demolitionDepotLevel", {
            level: XE.level
          })
        }),
        status: {
          speaker: uE("greenvilleGame:demolitionGrubnikName"),
          line: uE(`greenvilleGame:${XE.line}`)
        },
        children: [(0, yE.jsx)(Rm, {
          roomy: !0,
          children: XE.explosives.map(((EE, OE) => {
            const [pE, lE, UE, DE, qE] = EE;
            return (0, yE.jsxs)(Bm, {
              icon: (0, yE.jsx)(Sm, {
                item: pE
              }),
              name: uE(`greenvilleGame:${lE}`),
              selected: OE === XE.selected,
              locked: DE > XE.level,
              className: ME()("GreenvilleDepotCrate", {
                Picked: OE === XE.picked
              }),
              onSelect: () => {
                mE.select(OE)
              },
              children: [(0, yE.jsx)(Wm, {
                line: EE,
                picked: OE === XE.picked,
                level: XE.level
              }), (0, yE.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: uE("greenvilleGame:demolitionDepotMaxLive", {
                  count: qE
                })
              }), (0, yE.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: uE(`greenvilleGame:${UE}`)
              })]
            }, pE)
          }))
        }), (0, yE.jsx)(xm, {
          view: XE,
          controller: mE
        })]
      })
    }
    const Fm = "greenvilleGarageView",
      wm = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Gm extends Pm {
      constructor(EE, mE, XE) {
        super(wm, EE, mE), this.picks = void 0, this.select = EE => {
          this.set({
            ...this.getView(),
            selected: EE
          })
        }, this.gL = EE => {
          EE !== this.picks.getLastPending() && (this.picks.push(EE), this.set({
            ...this.getView(),
            out: EE,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const EE = this.getView();
          EE.open && this.set({
            ...EE,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new Am(null, XE, this.onAnswersTimedOut)
      }
      RI(EE) {
        if ("open" === EE[0]) {
          var mE;
          const XE = EE[3];
          null !== XE && this.picks.takeAnswer(XE, EE[2]);
          const uE = this.getView();
          if (null !== XE && !uE.open) return;
          this.picks.confirm(EE[2]);
          const OE = EE[1],
            pE = this.picks.getLatest(),
            lE = !uE.open;
          this.show({
            open: !0,
            cars: OE,
            out: pE,
            awaiting: !this.picks.isEmpty(),
            selected: lE ? null !== (mE = null !== pE && void 0 !== pE ? pE : OE[0]) && void 0 !== mE ? mE : null : uE.selected,
            line: lE ? "dealershipGarageIntro" : uE.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function nm() {
      const {
        t: EE
      } = (0, BE.F)();
      return (0, yE.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: EE("greenvilleGame:dealershipGarageOut")
      })
    }

    function Vm(EE) {
      let {
        car: mE,
        out: XE,
        awaiting: uE,
        controller: OE
      } = EE;
      const {
        t: pE
      } = (0, BE.F)();
      return (0, yE.jsx)(fm, {
        icon: (0, yE.jsx)(Sm, {
          item: mE
        }),
        name: (0, yE.jsx)(Qm, {
          item: mE
        }),
        children: (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [XE && (0, yE.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: pE("greenvilleGame:dealershipGarageOut")
          }), (0, yE.jsx)(bm.f, {
            disabled: XE && uE,
            onClick: () => {
              OE.gL(mE)
            },
            children: pE(XE ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Ym(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, oE.f)(Fm, mE.getView()),
        {
          t: uE
        } = (0, BE.F)(),
        OE = 0 === XE.cars.length;
      return (0, yE.jsxs)(im, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: uE("greenvilleGame:dealershipDelName"),
          line: uE(OE ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${XE.line}`)
        },
        children: [!OE && (0, yE.jsx)(Rm, {
          roomy: !0,
          children: XE.cars.map((EE => {
            const uE = EE === XE.out;
            return (0, yE.jsx)(Bm, {
              icon: (0, yE.jsx)(Sm, {
                item: EE
              }),
              name: (0, yE.jsx)(Qm, {
                item: EE
              }),
              selected: EE === XE.selected,
              className: ME()("GreenvilleGarageBay", {
                Out: uE
              }),
              onSelect: () => {
                mE.select(EE)
              },
              children: uE && (0, yE.jsx)(nm, {})
            }, EE)
          }))
        }), null !== XE.selected && (0, yE.jsx)(Vm, {
          car: XE.selected,
          out: XE.selected === XE.out,
          awaiting: XE.awaiting,
          controller: mE
        })]
      })
    }
    const km = {
        kind: "intro"
      },
      rm = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: km
      };

    function Zm(EE) {
      let [mE, XE, uE, OE, pE, lE] = EE;
      return {
        slot: mE,
        titleKey: XE,
        items: uE,
        exp: OE,
        gold: pE,
        accepted: lE,
        ready: uE.every((EE => {
          let [, mE, XE] = EE;
          return XE >= mE
        }))
      }
    }

    function dm(EE, mE) {
      return "sell" === mE.action ? function(EE, mE) {
        const XE = EE.sellLines.map((EE => {
          const [XE, , uE] = EE;
          return null !== mE && mE !== XE ? EE : [XE, 0, uE]
        }));
        return {
          ...EE,
          sellLines: XE
        }
      }(EE, mE.item) : "accept" === mE.action ? function(EE, mE) {
        var XE;
        const uE = EE.orders[mE];
        return {
          ...EE,
          tracked: null !== (XE = EE.tracked) && void 0 !== XE ? XE : mE,
          orders: EE.orders.map((EE => EE === uE ? {
            ...EE,
            accepted: !0
          } : EE)),
          sellLines: EE.sellLines.map((EE => {
            const [mE, XE, OE] = EE, pE = uE.items.find((EE => {
              let [XE] = EE;
              return XE === mE
            }));
            return void 0 === pE ? EE : [mE, Math.max(0, XE - pE[1]), OE]
          }))
        }
      }(EE, mE.slot) : "track" === mE.action ? {
        ...EE,
        tracked: mE.slot
      } : {
        ...EE,
        delivering: [...EE.delivering, mE.slot]
      }
    }
    const am = "greenvilleLumberMillView",
      tm = "greenvilleLumberTrackerView";
    class EX extends Pm {
      constructor(EE, mE, XE, uE) {
        super(rm, EE, XE), this.publishTracker = mE, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = km, this.selectTab = EE => {
          this.tab = EE, this.set({
            ...this.getView(),
            tab: EE
          })
        }, this.selectOrder = EE => {
          this.selectedSlot = EE, this.set({
            ...this.getView(),
            selectedSlot: EE
          })
        }, this.selectWood = EE => {
          this.selectedWood = EE, this.set({
            ...this.getView(),
            selectedWood: EE
          })
        }, this.accept = EE => {
          this.findOrder(EE).accepted || this.queue({
            action: "accept",
            slot: EE
          })
        }, this.track = EE => {
          this.getView().tracked !== EE && this.findOrder(EE).accepted && this.queue({
            action: "track",
            slot: EE
          })
        }, this.deliver = EE => {
          const mE = this.findOrder(EE);
          mE.accepted && mE.ready && !this.getView().delivering.includes(EE) && this.queue({
            action: "deliver",
            slot: EE
          })
        }, this.sell = EE => {
          this.getView().sellLines.some((mE => {
            let [XE, uE] = mE;
            return uE > 0 && (null === EE || EE === XE)
          })) && this.queue({
            action: "sell",
            item: EE
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new em(((EE, mE) => {
          uE(function(EE, mE) {
            return "sell" === EE.action ? {
              lumberAction: "sell",
              lumberSellItem: EE.item,
              greenvilleLumberRequestId: mE
            } : {
              lumberAction: EE.action,
              lumberSlot: EE.slot,
              greenvilleLumberRequestId: mE
            }
          }(EE, mE))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      RI(EE) {
        if ("open" === EE[0]) {
          const XE = EE[5],
            uE = null === XE ? null : this.commands.takeAnswer(XE),
            OE = !this.getView().open;
          if (null !== XE && OE) return;
          if (OE) this.onReopened(EE);
          else if (null !== uE) {
            var mE;
            this.line = null !== (mE = function(EE, mE, XE) {
              if ("deliver" === EE.action) {
                const [, uE] = mE[1][EE.slot];
                return XE[1][EE.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: uE
                }
              }
              if ("sell" !== EE.action) return null;
              let uE = 0;
              return mE[3].forEach(((mE, OE) => {
                let [pE, lE] = mE;
                null !== EE.item && EE.item !== pE || (uE += Math.max(0, lE - XE[3][OE][1]))
              })), uE > 0 ? {
                kind: "bought",
                count: uE
              } : null
            }(uE, this.board, EE)) && void 0 !== mE ? mE : this.line
          }
          this.board = EE, this.show(this.getBoardView())
        } else "close" === EE[0] ? this.close() : (this.tracker = null === EE[1] ? null : Zm(EE[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(EE) {
        return this.getView().orders.find((mE => mE.slot === EE))
      }
      onReopened(EE) {
        let [, mE, , XE] = EE;
        const uE = mE.map(Zm).find((EE => EE.accepted && EE.ready)),
          OE = XE.findIndex((EE => {
            let [, mE] = EE;
            return mE > 0
          }));
        void 0 === uE && -1 !== OE || (this.tab = "orders"), void 0 !== uE && (this.selectedSlot = uE.slot), -1 === OE || this.selectedWood < XE.length && XE[this.selectedWood][1] > 0 || (this.selectedWood = OE), this.line = km
      }
      getBoardView() {
        const [, EE, mE, XE, uE] = this.board;
        let OE = {
          open: !0,
          orders: EE.map(Zm),
          tracked: mE,
          sellLines: XE,
          level: uE,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const pE of this.commands.getPending()) OE = dm(OE, pE);
        return OE
      }
      queue(EE) {
        this.commands.push(EE), this.set(this.getBoardView())
      }
    }
    var mX = XE(1865),
      XX = XE(2682);

    function uX(EE) {
      let {
        amount: mE,
        fullAmount: XE = mE,
        item: uE = pm,
        held: OE,
        inTile: pE = !1,
        iconRef: lE
      } = EE;
      return (0, yE.jsx)(mX.g, {
        delayShow: 200,
        hoverOnly: pE,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, yE.jsx)(OX, {
          item: uE,
          amount: mE,
          held: OE
        }),
        children: (0, yE.jsxs)("span", {
          className: ME()("GreenvilleBoardChip", {
            Short: void 0 !== OE && OE < mE
          }),
          children: [(0, yE.jsx)("span", {
            ref: lE,
            className: "GreenvilleBoardChipIcon",
            children: (0, yE.jsx)(Sm, {
              item: uE
            })
          }), XE > mE && (0, yE.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: XE.toLocaleString()
          }), mE.toLocaleString()]
        })
      })
    }

    function OX(EE) {
      let {
        item: mE,
        amount: XE,
        held: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), pE = (0, XX.j)("itemInfo", (EE => EE[mE]));
      return (0, yE.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, yE.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, yE.jsx)(Sm, {
              item: mE
            })
          }), (0, yE.jsx)(Qm, {
            item: mE,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === pE || void 0 === pE ? void 0 : pE.description) && (0, yE.jsx)(jm.c, {
          text: pE.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== uE && (0, yE.jsxs)("div", {
          className: ME()("GreenvilleChipTooltipHeld", {
            Short: uE < XE
          }),
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: OE("greenvilleGame:boardYouHave")
          }), (0, yE.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: uE.toLocaleString()
            }), ` / ${XE.toLocaleString()}`]
          }), (0, yE.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, yE.jsx)("span", {
              style: {
                width: (XE > 0 ? 100 * Math.min(1, uE / XE) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function pX(EE) {
      let {
        children: mE
      } = EE;
      const XE = (0, OE.useRef)(null);
      (0, um.i)(Om, XE);
      const uE = (0, um.m)(Om, lm());
      return (0, yE.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [mE, (0, yE.jsx)(uX, {
          amount: uE,
          iconRef: XE
        })]
      })
    }

    function lX(EE, mE, XE) {
      const uE = (0, OE.useRef)({
          slot: EE,
          accepted: mE
        }),
        pE = (0, OE.useRef)(-1 / 0);
      return (0, OE.useLayoutEffect)((() => {
        uE.current.slot === EE && uE.current.accepted && !mE && (pE.current = performance.now()), uE.current = {
          slot: EE,
          accepted: mE
        }
      }), [EE, mE]), () => {
        performance.now() - pE.current >= 500 && XE(EE)
      }
    }
    const UX = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function DX(EE, mE) {
      return EE.accepted ? EE.ready ? "Ready" : EE.slot === mE ? "Tracking" : "Accepted" : "New"
    }

    function qX(EE) {
      let {
        state: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return (0, yE.jsx)("span", {
        className: ME()("GreenvilleBoardBadge GreenvilleLumberState", mE, {
          Muted: "Accepted" === mE
        }),
        children: XE(`greenvilleGame:${UX[mE]}`)
      })
    }

    function CX(EE) {
      let {
        order: mE
      } = EE;
      return (0, yE.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: mE.items.map((EE => {
          let [mE, XE, uE] = EE;
          const OE = uE >= XE;
          return (0, yE.jsxs)("span", {
            className: ME()("GreenvilleLumberNeed", {
              Met: OE
            }),
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, yE.jsx)(Sm, {
                item: mE
              })
            }), (0, yE.jsx)(Qm, {
              item: mE,
              className: "GreenvilleLumberNeedName"
            }), (0, yE.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(uE, XE).toLocaleString(), "/", XE.toLocaleString()]
            }), (0, yE.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: OE && "\u2713"
            })]
          }, mE)
        }))
      })
    }

    function IX(EE) {
      let {
        order: mE,
        inTile: XE = !1
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, yE.jsx)(uX, {
          amount: mE.gold,
          inTile: XE
        }), (0, yE.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: uE("greenvilleGame:boardExpGain", {
            exp: mE.exp
          })
        })]
      })
    }

    function cX(EE) {
      let {
        view: mE,
        order: XE,
        controller: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), {
        slot: pE,
        items: lE,
        accepted: UE,
        ready: DE
      } = XE, qE = lX(pE, UE, uE.accept), CE = lE.reduce(((EE, mE) => {
        let [, XE, uE] = mE;
        return EE + Math.max(0, XE - uE)
      }), 0);
      return (0, yE.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!UE && (0, yE.jsx)(bm.f, {
          onClick: qE,
          children: OE("greenvilleGame:lumberBoardAccept")
        }), UE && (0, yE.jsx)(bm.o, {
          disabled: !DE,
          loading: mE.delivering.includes(pE),
          onClick: () => {
            uE.deliver(pE)
          },
          children: OE("greenvilleGame:lumberBoardDeliver")
        }), UE && !DE && (0, yE.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: OE("greenvilleGame:lumberBoardDeliverMissing", {
            count: CE
          })
        }), UE && pE !== mE.tracked && (0, yE.jsx)(bm.V, {
          onClick: () => {
            uE.track(pE)
          },
          children: OE("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function LX(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), OE = mE.orders[mE.selectedSlot], pE = DX(OE, mE.tracked), lE = OE.accepted && OE.slot === mE.tracked;
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(Sm, {
          item: OE.items[0][0]
        }),
        name: uE(`greenvilleGame:${OE.titleKey}`),
        badges: (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)(qX, {
            state: pE
          }), lE && "Ready" === pE && (0, yE.jsx)(qX, {
            state: "Tracking"
          })]
        }),
        children: [(0, yE.jsx)(CX, {
          order: OE
        }), (0, yE.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:lumberBoardReward")
            }), (0, yE.jsx)("dd", {
              children: (0, yE.jsx)(IX, {
                order: OE
              })
            })]
          })
        }), (0, yE.jsx)(cX, {
          view: mE,
          order: OE,
          controller: XE
        })]
      })
    }

    function MX(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(Rm, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: mE.orders.map((EE => {
            const OE = DX(EE, mE.tracked);
            return (0, yE.jsxs)(Bm, {
              icon: (0, yE.jsx)(Sm, {
                item: EE.items[0][0]
              }),
              name: uE(`greenvilleGame:${EE.titleKey}`),
              selected: EE.slot === mE.selectedSlot,
              className: ME()("GreenvilleLumberTicket", OE),
              onSelect: () => {
                XE.selectOrder(EE.slot)
              },
              children: [(0, yE.jsx)(qX, {
                state: OE
              }), (0, yE.jsx)(CX, {
                order: EE
              }), (0, yE.jsx)(IX, {
                order: EE,
                inTile: !0
              })]
            }, EE.slot)
          }))
        }), (0, yE.jsx)(LX, {
          view: mE,
          controller: XE
        })]
      })
    }

    function eX(EE) {
      let {
        item: mE
      } = EE;
      return (0, yE.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, yE.jsx)(Sm, {
          item: mE
        })
      })
    }

    function AX(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), [OE, pE, lE] = mE.sellLines[mE.selectedWood], UE = function(EE, mE) {
        let XE = 0,
          uE = 0;
        for (const OE of EE.orders)
          if (OE.accepted)
            for (const [EE, pE, lE] of OE.items) EE === mE && (XE += pE, uE = lE);
        return Math.min(XE, uE)
      }(mE, OE), DE = mE.sellLines.some((EE => {
        let [, mE] = EE;
        return mE > 0
      }));
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(eX, {
          item: OE
        }),
        name: (0, yE.jsx)(Qm, {
          item: OE
        }),
        badges: pE > 0 && (0, yE.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: uE("greenvilleGame:lumberBoardSellHeld", {
            count: pE
          })
        }),
        children: [(0, yE.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:boardYouHave")
            }), (0, yE.jsx)("dd", {
              children: (UE + pE).toLocaleString()
            })]
          }), (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:lumberBoardSellKept")
            }), (0, yE.jsx)("dd", {
              children: UE.toLocaleString()
            })]
          }), (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:lumberBoardSellSpare")
            }), (0, yE.jsx)("dd", {
              className: ME()("GreenvilleLumberSpare", {
                None: 0 === pE
              }),
              children: pE.toLocaleString()
            })]
          }), (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:lumberBoardSellEach")
            }), (0, yE.jsx)("dd", {
              children: (0, yE.jsx)(uX, {
                amount: lE
              })
            })]
          })]
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, yE.jsxs)(bm.o, {
            disabled: 0 === pE,
            onClick: () => {
              XE.sell(OE)
            },
            children: [pE > 0 && uE("greenvilleGame:lumberBoardSell", {
              count: pE
            }), 0 === pE && uE(UE > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, yE.jsx)(bm.f, {
            disabled: !DE,
            onClick: () => {
              XE.sell(null)
            },
            children: uE("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function PX(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(Rm, {
          className: "GreenvilleLumberWoodPile",
          children: mE.sellLines.map(((EE, OE) => {
            let [pE, lE, UE] = EE;
            return (0, yE.jsxs)(Bm, {
              icon: (0, yE.jsx)(eX, {
                item: pE
              }),
              name: (0, yE.jsx)(Qm, {
                item: pE
              }),
              selected: OE === mE.selectedWood,
              className: ME()("GreenvilleLumberWood", {
                Spare: lE > 0
              }),
              onSelect: () => {
                XE.selectWood(OE)
              },
              children: [lE > 0 && (0, yE.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: uE("greenvilleGame:lumberBoardSellHeld", {
                  count: lE
                })
              }), (0, yE.jsx)(uX, {
                amount: UE,
                inTile: !0
              })]
            }, pE)
          }))
        }), (0, yE.jsx)(AX, {
          view: mE,
          controller: XE
        })]
      })
    }

    function oX(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, oE.f)(am, mE.getView()),
        {
          t: uE
        } = (0, BE.F)(),
        OE = function(EE) {
          const {
            t: mE
          } = (0, BE.F)();
          return "delivered" === EE.kind ? mE("greenvilleGame:lumberTimbertoothThanks", {
            order: mE(`greenvilleGame:${EE.titleKey}`)
          }) : "bought" === EE.kind ? mE("greenvilleGame:lumberTimbertoothBought", {
            count: EE.count
          }) : mE("greenvilleGame:lumberBoardIntro")
        }(XE.line);
      if (0 === XE.orders.length) return null;
      const pE = XE.orders.filter((EE => EE.accepted && EE.ready)).length,
        lE = XE.sellLines.reduce(((EE, mE) => {
          let [, XE] = mE;
          return EE + XE
        }), 0);
      return (0, yE.jsxs)(im, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, yE.jsx)(pX, {
          children: (0, yE.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: uE("greenvilleGame:lumberBoardLevel", {
              level: XE.level
            })
          })
        }),
        tabs: (0, yE.jsx)(sm, {
          tabs: [{
            id: "orders",
            label: uE("greenvilleGame:lumberBoardOrders"),
            badge: pE > 0 && (0, yE.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: uE("greenvilleGame:lumberBoardReadyCount", {
                count: pE
              })
            })
          }, {
            id: "sell",
            label: uE("greenvilleGame:lumberBoardSellHeading"),
            badge: lE > 0 && (0, yE.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: uE("greenvilleGame:lumberBoardSellHeld", {
                count: lE
              })
            })
          }],
          selected: XE.tab,
          onSelect: mE.selectTab
        }),
        status: {
          speaker: uE("greenvilleGame:lumberTimbertoothName"),
          line: OE
        },
        children: ["orders" === XE.tab && (0, yE.jsx)(MX, {
          view: XE,
          controller: mE
        }), "sell" === XE.tab && (0, yE.jsx)(PX, {
          view: XE,
          controller: mE
        })]
      })
    }

    function JX(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(tm, null);
      const {
        t: XE
      } = (0, BE.F)(), uE = mE.getTracker();
      return null === uE ? null : (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, yE.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: XE(`greenvilleGame:${uE.titleKey}`)
        }), (0, yE.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: uE.items.map((EE => {
            let [mE, XE, uE] = EE;
            return (0, yE.jsxs)("li", {
              className: ME()("GreenvilleTrackerRow", {
                Done: uE >= XE
              }),
              children: [(0, yE.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, yE.jsx)(AE.e, {
                  itemName: mE,
                  amount: 0
                })
              }), (0, yE.jsx)(Qm, {
                item: mE,
                className: "GreenvilleTrackerLabel"
              }), (0, yE.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(uE, XE), "/", XE]
              })]
            }, mE)
          }))
        }), uE.ready && (0, yE.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: XE("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const TX = "greenvilleOreBuyerView",
      yX = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class bX extends Pm {
      constructor(EE, mE, XE) {
        super(yX, EE, mE), this.sales = void 0, this.serverLines = [], this.select = EE => {
          this.set({
            ...this.getView(),
            selected: EE
          })
        }, this.sell = EE => {
          this.getView().lines.some((mE => {
            let [XE, , , uE] = mE;
            return uE > 0 && (null === EE || EE === XE)
          })) && (this.sales.push(EE), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const EE = this.getView();
          EE.open && this.set({
            ...EE,
            lines: this.getLines()
          })
        }, this.sales = new em(XE, this.onAnswersTimedOut)
      }
      RI(EE) {
        if ("close" !== EE[0]) {
          const [, mE, XE] = EE, uE = "open" === EE[0] ? EE[3] : null;
          null !== uE && this.sales.takeAnswer(uE);
          const OE = this.getView();
          if ((null !== uE || "refresh" === EE[0]) && !OE.open) return;
          this.serverLines = mE;
          const pE = mE.findIndex((EE => EE[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: OE.open ? OE.selected : Math.max(0, pE),
            level: XE
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const EE = this.sales.getPending();
        return this.serverLines.map((mE => {
          const [XE, uE, OE, , pE] = mE;
          return EE.some((EE => null === EE || EE === XE)) ? [XE, uE, OE, 0, pE] : mE
        }))
      }
    }

    function HX(EE) {
      let {
        line: mE,
        level: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), [, , OE, pE, lE] = mE;
      return (0, yE.jsxs)(yE.Fragment, {
        children: [pE > 0 && (0, yE.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: uE("greenvilleGame:oreBuyerHeld", {
            count: pE
          })
        }), OE > XE && (0, yE.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, yE.jsx)(ym.d, {
            name: "lock"
          }), uE("greenvilleGame:boardLevelBadge", {
            level: OE
          })]
        }), OE <= XE && lE && (0, yE.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: uE("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function hX(EE) {
      let {
        line: mE
      } = EE;
      return (0, yE.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, yE.jsx)(Sm, {
          item: mE[0]
        })
      })
    }

    function jX(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), OE = mE.lines[mE.selected], [pE, lE, UE, DE, qE] = OE, CE = UE > mE.level, IE = mE.lines.some((EE => EE[3] > 0));
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(hX, {
          line: OE
        }),
        name: (0, yE.jsx)(Qm, {
          item: pE
        }),
        badges: (0, yE.jsx)(HX, {
          line: OE,
          level: mE.level
        }),
        children: [(0, yE.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:boardYouHave")
            }), (0, yE.jsx)("dd", {
              className: ME()("GreenvilleOreHeld", {
                None: 0 === DE
              }),
              children: DE.toLocaleString()
            })]
          }), (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:oreBuyerPriceEach")
            }), (0, yE.jsx)("dd", {
              children: (0, yE.jsx)(uX, {
                amount: lE
              })
            })]
          })]
        }), qE && (0, yE.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: uE("greenvilleGame:oreBuyerLegendary")
        }), CE && (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: uE("greenvilleGame:oreBuyerLocked", {
              level: UE
            })
          }), (0, yE.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: uE("greenvilleGame:oreBuyerTip")
          })]
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, yE.jsxs)(bm.o, {
            disabled: 0 === DE,
            onClick: () => {
              XE.sell(pE)
            },
            children: [DE > 0 && uE("greenvilleGame:oreBuyerSell", {
              count: DE
            }), 0 === DE && uE("greenvilleGame:oreBuyerSellNone")]
          }), (0, yE.jsx)(bm.f, {
            disabled: !IE,
            onClick: () => {
              XE.sell(null)
            },
            children: uE("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function zX(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, oE.f)(TX, mE.getView()),
        {
          t: uE
        } = (0, BE.F)();
      return 0 === XE.lines.length ? null : (0, yE.jsxs)(im, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, yE.jsx)(pX, {
          children: (0, yE.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: uE("greenvilleGame:oreBuyerLevel", {
              level: XE.level
            })
          })
        }),
        status: {
          speaker: uE("greenvilleGame:oreBuyerName"),
          line: uE("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, yE.jsx)(Rm, {
          roomy: !0,
          children: XE.lines.map(((EE, uE) => {
            const [OE, pE, lE, UE, DE] = EE;
            return (0, yE.jsxs)(Bm, {
              icon: (0, yE.jsx)(hX, {
                line: EE
              }),
              name: (0, yE.jsx)(Qm, {
                item: OE
              }),
              selected: uE === XE.selected,
              locked: lE > XE.level && 0 === UE,
              className: ME()("GreenvilleOreTile", {
                Legendary: DE
              }),
              onSelect: () => {
                mE.select(uE)
              },
              children: [(0, yE.jsx)(HX, {
                line: EE,
                level: XE.level
              }), (0, yE.jsx)(uX, {
                amount: pE,
                inTile: !0
              })]
            }, OE)
          }))
        }), (0, yE.jsx)(jX, {
          view: XE,
          controller: mE
        })]
      })
    }
    const QX = {
      kind: "greet"
    };

    function SX(EE) {
      return EE.every((EE => {
        let [, , mE, XE] = EE;
        return XE >= mE
      }))
    }

    function iX(EE) {
      let [mE, XE, uE, OE, pE, lE] = EE;
      return {
        slot: mE,
        nameKey: XE,
        needs: uE,
        exp: OE,
        gold: pE,
        accepted: lE,
        ready: SX(uE)
      }
    }

    function sX(EE, mE) {
      let [, , XE, uE] = EE;
      return mE ? XE : XE - uE
    }

    function RX(EE, mE) {
      let [XE, uE] = EE;
      return XE === mE.item && null !== uE === mE.golden
    }

    function BX(EE, mE) {
      return (mE.golden ? EE.goldenLines : EE.sellLines).find((EE => RX(EE, mE)))
    }

    function fX(EE, mE) {
      return "sell" === mE.action ? WX(function(EE, mE, XE) {
        const uE = EE => {
          if (null !== mE && !RX(EE, mE)) return EE;
          const [uE, OE, pE, lE, UE] = EE;
          return [uE, OE, pE - sX(EE, XE), XE ? 0 : lE, UE]
        };
        return {
          ...EE,
          sellLines: EE.sellLines.map(uE),
          goldenLines: KX(EE.goldenLines.map(uE))
        }
      }(EE, mE.kind, mE.all)) : "accept" === mE.action ? function(EE, mE) {
        var XE;
        const {
          needs: uE
        } = EE.orders[mE], OE = EE => {
          const [mE, XE, OE, pE, lE] = EE, UE = gX(uE, EE);
          return UE ? [mE, XE, OE, Math.min(OE, pE + UE[2]), lE] : EE
        };
        return {
          ...EE,
          tracked: null !== (XE = EE.tracked) && void 0 !== XE ? XE : mE,
          orders: EE.orders.map((EE => EE.slot === mE ? {
            ...EE,
            accepted: !0
          } : EE)),
          sellLines: EE.sellLines.map(OE),
          goldenLines: EE.goldenLines.map(OE)
        }
      }(EE, mE.slot) : "track" === mE.action ? {
        ...EE,
        tracked: mE.slot
      } : WX(function(EE, mE) {
        const {
          needs: XE
        } = EE.orders[mE], uE = EE => {
          const [mE, uE, OE, pE, lE] = EE, UE = gX(XE, EE);
          return UE ? [mE, uE, OE - UE[2], pE - UE[2], lE] : EE
        };
        return {
          ...EE,
          sellLines: EE.sellLines.map(uE),
          goldenLines: KX(EE.goldenLines.map(uE)),
          delivering: [...EE.delivering, mE]
        }
      }(EE, mE.slot))
    }

    function KX(EE) {
      return EE.filter((EE => {
        let [, , mE] = EE;
        return mE > 0
      }))
    }

    function gX(EE, mE) {
      let [XE, uE] = mE;
      return EE.find((EE => {
        let [mE, OE] = EE;
        return mE === XE && OE === uE
      }))
    }

    function WX(EE) {
      const mE = (mE, XE) => {
          const uE = (null === XE ? EE.sellLines : EE.goldenLines).find((EE => {
            let [XE] = EE;
            return XE === mE
          }));
          return uE ? uE[2] : 0
        },
        XE = EE.orders.map((XE => {
          if (EE.delivering.includes(XE.slot)) return XE;
          const uE = XE.needs.map((EE => {
            let [XE, uE, OE] = EE;
            return [XE, uE, OE, mE(XE, uE)]
          }));
          return {
            ...XE,
            needs: uE,
            ready: SX(uE)
          }
        }));
      return {
        ...EE,
        orders: XE
      }
    }

    function xX(EE) {
      let [, , , mE, XE] = EE;
      return [...mE, ...XE].reduce(((EE, mE) => {
        let [, , XE] = mE;
        return EE + XE
      }), 0)
    }
    const NX = "greenvilleFarmBoardView",
      FX = "greenvilleFarmTrackerView",
      wX = {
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
        line: QX
      };
    class GX extends Pm {
      constructor(EE, mE, XE, uE) {
        super(wX, EE, XE), this.publishTracker = mE, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = QX, this.selectTab = EE => {
          this.tab = EE, this.set(this.getBoardView())
        }, this.selectOrder = EE => {
          this.selectedOrder = EE, this.set(this.getBoardView())
        }, this.selectProduce = EE => {
          this.selectedProduce = EE, this.set(this.getBoardView())
        }, this.accept = EE => {
          this.getView().orders[EE].accepted || this.queue({
            action: "accept",
            slot: EE
          })
        }, this.track = EE => {
          const mE = this.getView();
          mE.tracked !== EE && mE.orders[EE].accepted && this.queue({
            action: "track",
            slot: EE
          })
        }, this.deliver = EE => {
          const mE = this.getView(),
            XE = mE.orders[EE];
          XE.accepted && XE.ready && !mE.delivering.includes(EE) && this.queue({
            action: "deliver",
            slot: EE
          })
        }, this.sell = (EE, mE) => {
          this.queueSale({
            item: EE,
            golden: mE
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new em(((EE, mE) => {
          uE(function(EE, mE) {
            return "sell" !== EE.action ? {
              farmAction: EE.action,
              farmSlot: EE.slot,
              greenvilleFarmRequestId: mE
            } : EE.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: mE
            } : null === EE.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: mE
            } : {
              farmAction: EE.kind.golden ? "sellGolden" : "sell",
              farmSellItem: EE.kind.item,
              greenvilleFarmRequestId: mE
            }
          }(EE, mE))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      RI(EE) {
        if ("open" === EE[0]) {
          const XE = EE[7],
            uE = null === XE ? null : this.commands.takeAnswer(XE),
            OE = !this.getView().open;
          if (null !== XE && OE) return;
          const pE = this.board;
          if (this.board = EE, OE) this.onReopened();
          else if (null !== uE) {
            var mE;
            this.line = null !== (mE = function(EE, mE, XE) {
              const uE = XE[6] - mE[6];
              if (uE <= 0) return null;
              if ("deliver" === EE.action) return {
                kind: "delivered",
                nameKey: mE[1][EE.slot][1],
                gold: uE
              };
              const OE = xX(mE) - xX(XE);
              return "sell" === EE.action && OE > 0 ? {
                kind: "sold",
                count: OE,
                gold: uE
              } : null
            }(uE, pE, EE)) && void 0 !== mE ? mE : this.line
          }
          this.show(this.settleView())
        } else "close" === EE[0] ? this.close() : (this.tracker = null === EE[1] ? null : iX(EE[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = QX;
        const EE = this.toView(this.board).orders.find((EE => EE.accepted && EE.ready));
        EE && (this.tab = "orders", this.selectedOrder = EE.slot)
      }
      queueSale(EE, mE) {
        const {
          sellLines: XE,
          goldenLines: uE
        } = this.getView();
        [...XE, ...uE].some((XE => sX(XE, mE) > 0 && (null === EE || RX(XE, EE)))) && this.queue({
          action: "sell",
          kind: EE,
          all: mE
        })
      }
      toView(EE) {
        let [, mE, XE, uE, OE, pE] = EE;
        return {
          open: !0,
          orders: mE.map(iX),
          tracked: XE,
          sellLines: uE,
          goldenLines: OE,
          level: pE,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let EE = this.toView(this.board);
        for (const mE of this.commands.getPending()) EE = fX(EE, mE);
        return {
          ...EE,
          selectedProduce: this.pickProduce(EE)
        }
      }
      settleView() {
        const EE = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = EE.selectedProduce), EE
      }
      pickProduce(EE) {
        var mE, XE;
        const uE = this.selectedProduce;
        if (uE && BX(EE, uE)) return uE;
        if (uE) return {
          item: uE.item,
          golden: !1
        };
        const [OE, pE] = null !== (mE = null !== (XE = EE.goldenLines[0]) && void 0 !== XE ? XE : EE.sellLines.find((EE => {
          let [, , mE] = EE;
          return mE > 0
        }))) && void 0 !== mE ? mE : EE.sellLines[0];
        return {
          item: OE,
          golden: null !== pE
        }
      }
      queue(EE) {
        this.commands.push(EE), this.set(this.getBoardView())
      }
    }
    var vX = XE(2007);

    function nX() {
      const EE = (0, OE.useRef)(null);
      return (0, vX.d)(EE), (0, yE.jsx)("span", {
        ref: EE,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function VX(EE) {
      let {
        item: mE,
        golden: XE
      } = EE;
      return (0, yE.jsx)("span", {
        className: ME()("GreenvilleFarmProduce", {
          Golden: XE
        }),
        children: (0, yE.jsx)(Sm, {
          item: mE
        })
      })
    }

    function YX(EE) {
      let {
        item: mE,
        goldenNameKey: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return null !== XE ? (0, yE.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: uE(XE)
      }) : (0, yE.jsx)(Qm, {
        item: mE
      })
    }
    const kX = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function rX(EE, mE) {
      return EE.accepted ? EE.ready ? "Ready" : mE ? "Tracking" : "Accepted" : "New"
    }

    function ZX(EE) {
      return EE.needs.some((EE => {
        let [, mE] = EE;
        return null !== mE
      }))
    }

    function dX(EE) {
      let {
        order: mE
      } = EE;
      const [XE, uE] = mE.needs[0];
      return (0, yE.jsx)(VX, {
        item: XE,
        golden: null !== uE
      })
    }

    function aX(EE) {
      let {
        state: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return (0, yE.jsx)("span", {
        className: ME()("GreenvilleBoardBadge GreenvilleFarmState", mE),
        children: XE(kX[mE])
      })
    }

    function tX(EE) {
      let {
        needs: mE
      } = EE;
      return (0, yE.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: mE.map((EE => {
          let [mE, XE, uE, OE] = EE;
          const pE = OE >= uE;
          return (0, yE.jsxs)("span", {
            className: ME()("GreenvilleFarmNeed", {
              Met: pE,
              Golden: null !== XE
            }),
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, yE.jsx)(VX, {
                item: mE,
                golden: null !== XE
              })
            }), (0, yE.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, yE.jsx)(YX, {
                item: mE,
                goldenNameKey: XE
              })
            }), (0, yE.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [pE && "\u2713 ", Math.min(OE, uE), "/", uE]
            })]
          }, `${mE}|${XE}`)
        }))
      })
    }

    function Eu(EE) {
      let {
        order: mE,
        inTile: XE = !1
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, yE.jsx)(uX, {
          amount: mE.gold,
          inTile: XE
        }), (0, yE.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: uE("greenvilleGame:boardExpGain", {
            exp: mE.exp
          })
        })]
      })
    }

    function mu(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), OE = mE.orders[mE.selectedOrder], {
        slot: pE,
        nameKey: lE,
        needs: UE,
        accepted: DE,
        ready: qE
      } = OE, CE = pE === mE.tracked, IE = lX(pE, DE, XE.accept), cE = UE.reduce(((EE, mE) => {
        let [, , XE, uE] = mE;
        return EE + Math.max(0, XE - uE)
      }), 0);
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(dX, {
          order: OE
        }),
        name: uE(lE),
        badges: (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)(aX, {
            state: rX(OE, CE)
          }), ZX(OE) && (0, yE.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: uE("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, yE.jsx)(tX, {
          needs: UE
        }), (0, yE.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:farmBoardReward")
            }), (0, yE.jsx)("dd", {
              children: (0, yE.jsx)(Eu, {
                order: OE
              })
            })]
          })
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!DE && (0, yE.jsx)(bm.f, {
            onClick: IE,
            children: uE("greenvilleGame:farmOrderAccept")
          }), DE && CE && (0, yE.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, yE.jsx)(ym.d, {
              name: "crosshairs"
            }), uE("greenvilleGame:farmOrderTracking")]
          }), DE && !CE && (0, yE.jsx)(bm.V, {
            onClick: () => {
              XE.track(pE)
            },
            children: uE("greenvilleGame:farmOrderTrack")
          }), DE && (0, yE.jsx)(bm.o, {
            disabled: !qE,
            loading: mE.delivering.includes(pE),
            onClick: () => {
              XE.deliver(pE)
            },
            children: uE("greenvilleGame:farmOrderDeliver")
          }), DE && !qE && (0, yE.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: uE("greenvilleGame:farmBoardMissing", {
              count: cE
            })
          })]
        })]
      })
    }

    function Xu(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(Rm, {
          roomy: !0,
          children: mE.orders.map((EE => (0, yE.jsxs)(Bm, {
            icon: (0, yE.jsx)(dX, {
              order: EE
            }),
            name: uE(EE.nameKey),
            selected: EE.slot === mE.selectedOrder,
            className: ME()("GreenvilleFarmBasket", {
              WantsGolden: ZX(EE)
            }),
            onSelect: () => {
              XE.selectOrder(EE.slot)
            },
            children: [(0, yE.jsx)(aX, {
              state: rX(EE, EE.slot === mE.tracked)
            }), (0, yE.jsx)(tX, {
              needs: EE.needs
            }), (0, yE.jsx)(Eu, {
              order: EE,
              inTile: !0
            })]
          }, EE.slot)))
        }), (0, yE.jsx)(mu, {
          view: mE,
          controller: XE
        })]
      })
    }

    function uu(EE) {
      let {
        line: mE,
        selected: XE,
        onSelect: uE
      } = EE;
      const [OE, pE, lE, , UE] = mE, DE = null !== pE;
      return (0, yE.jsxs)(Bm, {
        icon: (0, yE.jsx)(VX, {
          item: OE,
          golden: DE
        }),
        name: (0, yE.jsx)(YX, {
          item: OE,
          goldenNameKey: pE
        }),
        selected: XE,
        className: ME()("GreenvilleFarmCrate", {
          Golden: DE,
          Empty: 0 === lE
        }),
        onSelect: uE,
        children: [DE && (0, yE.jsx)(nX, {}), lE > 0 && (0, yE.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", lE]
        }), (0, yE.jsx)(uX, {
          amount: UE,
          inTile: !0
        })]
      })
    }

    function Ou(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), OE = [...mE.sellLines, ...mE.goldenLines], pE = OE.some((EE => sX(EE, !1) > 0)), lE = OE.some((EE => sX(EE, !0) > 0));
      return (0, yE.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, yE.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: uE("greenvilleGame:farmBoardPrices")
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, yE.jsx)(bm.f, {
            disabled: !pE,
            onClick: XE.sellSpare,
            children: uE("greenvilleGame:farmStallSellSurplus")
          }), (0, yE.jsx)(bm.P, {
            disabled: !lE,
            onClick: XE.sellAll,
            children: uE("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function pu(EE) {
      let {
        line: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), [OE, pE, lE, UE, DE] = mE, qE = null !== pE, CE = sX(mE, !1);
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(VX, {
          item: OE,
          golden: qE
        }),
        name: (0, yE.jsx)(YX, {
          item: OE,
          goldenNameKey: pE
        }),
        badges: qE && (0, yE.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: uE("greenvilleGame:farmBoardGolden")
        }),
        children: [qE && (0, yE.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: uE("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, yE.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:boardYouHave")
            }), (0, yE.jsx)("dd", {
              children: lE
            })]
          }), UE > 0 && (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:farmBoardKept")
            }), (0, yE.jsx)("dd", {
              children: UE
            })]
          }), (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:farmBoardSpare")
            }), (0, yE.jsx)("dd", {
              children: CE
            })]
          }), (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: uE("greenvilleGame:farmBoardPriceEach")
            }), (0, yE.jsx)("dd", {
              children: (0, yE.jsx)(uX, {
                amount: DE
              })
            })]
          })]
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [CE > 0 && (0, yE.jsx)(bm.o, {
            onClick: () => {
              XE.sell(OE, qE)
            },
            children: uE("greenvilleGame:farmBoardSell", {
              count: CE
            })
          }), 0 === lE && (0, yE.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: uE("greenvilleGame:farmStallNothing")
          }), lE > 0 && 0 === CE && (0, yE.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: uE("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function lu(EE) {
      let {
        view: mE,
        produce: XE,
        controller: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), pE = EE => {
        const [mE, OE] = EE;
        return (0, yE.jsx)(uu, {
          line: EE,
          selected: RX(EE, XE),
          onSelect: () => {
            uE.selectProduce({
              item: mE,
              golden: null !== OE
            })
          }
        }, `${mE}|${null!==OE}`)
      };
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsxs)(Rm, {
          children: [(0, yE.jsx)(Ou, {
            view: mE,
            controller: uE
          }), mE.goldenLines.length > 0 && (0, yE.jsxs)(yE.Fragment, {
            children: [(0, yE.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: OE("greenvilleGame:farmBoardGoldenCrops")
            }), mE.goldenLines.map(pE), (0, yE.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), mE.sellLines.map(pE)]
        }), (0, yE.jsx)(pu, {
          line: BX(mE, XE),
          controller: uE
        })]
      })
    }

    function Uu(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, oE.f)(NX, mE.getView()),
        {
          t: uE
        } = (0, BE.F)(),
        OE = function(EE) {
          const {
            t: mE
          } = (0, BE.F)();
          return "delivered" === EE.kind ? mE("greenvilleGame:tillieDelivered", {
            order: mE(EE.nameKey),
            gold: EE.gold
          }) : "sold" === EE.kind ? mE("greenvilleGame:tillieSold", {
            count: EE.count,
            gold: EE.gold
          }) : mE("greenvilleGame:tillieGreet")
        }(XE.line),
        pE = XE.selectedProduce;
      if (null === pE) return null;
      const lE = function(EE) {
        return EE.orders.filter((EE => EE.accepted && EE.ready)).length
      }(XE);
      return (0, yE.jsxs)(im, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, yE.jsx)(pX, {
          children: (0, yE.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: uE("greenvilleGame:farmBoardLevel", {
              level: XE.level
            })
          })
        }),
        tabs: (0, yE.jsx)(sm, {
          tabs: [{
            id: "orders",
            label: uE("greenvilleGame:farmBoardOrdersTab"),
            badge: lE > 0 && (0, yE.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: uE("greenvilleGame:farmBoardReadyCount", {
                count: lE
              })
            })
          }, {
            id: "stall",
            label: uE("greenvilleGame:farmBoardStallTab")
          }],
          selected: XE.tab,
          onSelect: mE.selectTab
        }),
        status: {
          speaker: uE("greenvilleGame:farmTillieName"),
          line: OE
        },
        children: ["orders" === XE.tab && (0, yE.jsx)(Xu, {
          view: XE,
          controller: mE
        }), "stall" === XE.tab && (0, yE.jsx)(lu, {
          view: XE,
          produce: pE,
          controller: mE
        })]
      })
    }
    var Du = XE(64587);

    function qu(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(FX, null);
      const {
        t: XE
      } = (0, BE.F)(), uE = mE.getTracker();
      return null === uE ? null : (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, yE.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: XE(uE.nameKey)
        }), (0, yE.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: uE.needs.map((EE => {
            let [mE, uE, OE, pE] = EE;
            return (0, yE.jsxs)("li", {
              className: ME()("GreenvilleTrackerRow", {
                Done: pE >= OE,
                Golden: null !== uE
              }),
              children: [(0, yE.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, yE.jsx)(AE.e, {
                  itemName: mE,
                  amount: 0
                })
              }), (0, yE.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === uE ? (0, Du.h)(XE, mE) : XE(uE)
              }), (0, yE.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(pE, OE), "/", OE]
              })]
            }, `${mE}|${uE}`)
          }))
        }), uE.ready && (0, yE.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: XE("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Cu = "greenvillePlaceView",
      Iu = "greenvilleMoodView";
    class cu {
      constructor(EE, mE) {
        this.publishPlace = EE, this.publishMood = mE, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      RI(EE) {
        const mE = performance.now();
        switch (EE[0]) {
          case "hudMood": {
            const [, XE, uE, OE, pE, lE, UE] = EE;
            return this.mood = {
              energy: XE,
              earningsPercent: uE,
              breakEvenEnergy: OE,
              restedEndsAt: pE > 0 ? mE + pE : 0,
              adBoosted: lE,
              luckPercent: UE
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [mE, XE, uE] = EE;
            this.place = {
              kind: mE,
              place: XE,
              levels: uE
            };
            break
          }
          case "hudJob": {
            const [mE, XE, uE, OE, pE, lE, UE, DE, qE] = EE;
            this.place = {
              kind: mE,
              place: XE,
              job: uE,
              level: OE,
              expInto: pE,
              expNeeded: lE,
              status: null === UE ? null : Lu(UE),
              next: null === DE ? null : {
                item: DE[0],
                nameKey: DE[1],
                level: DE[2]
              },
              stats: qE.map((EE => {
                let [mE, XE, uE, OE] = EE;
                return {
                  stat: mE,
                  value: XE,
                  max: uE,
                  boosted: OE
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [XE, uE, OE, pE, lE, UE, DE, qE, CE] = EE;
            this.place = {
              kind: XE,
              houseName: uE,
              ownerName: OE,
              isOwner: pE,
              visitorsAllowed: lE,
              pvp: UE,
              parkour: DE,
              runStartedAt: qE < 0 ? null : this.getRunStart(mE - qE),
              bestTimes: CE.map((EE => {
                let [mE, XE] = EE;
                return {
                  playerName: mE,
                  seconds: XE
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [mE, XE, uE] = EE;
            this.place = {
              kind: mE,
              eliminations: XE,
              wins: uE
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(EE) {
        var mE;
        const XE = "hudHome" === (null === (mE = this.place) || void 0 === mE ? void 0 : mE.kind) ? this.place.runStartedAt : null;
        return null !== XE && Math.abs(XE - EE) < 500 ? XE : EE
      }
    }

    function Lu(EE) {
      switch (EE[0]) {
        case "hudTier":
          return {
            kind: EE[0], tierKey: EE[1], locked: EE[2]
          };
        case "hudBay":
          return {
            kind: EE[0], materialKey: EE[1], objectKey: EE[2], percent: EE[3]
          };
        case "hudBayEmpty":
          return {
            kind: EE[0]
          };
        case "hudFarmTier":
          return {
            kind: EE[0], goldenPercent: EE[1]
          }
      }
    }
    var Mu = XE(6448),
      eu = XE(1433),
      Au = XE(1184),
      Pu = XE(6676),
      ou = XE(1593),
      Ju = XE(939);
    const Tu = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      yu = Ju.f.hI,
      bu = 1e3 * yu,
      Hu = yu,
      hu = Hu + 2 * yu,
      ju = 4 * hu + Hu;

    function zu(EE, mE, XE) {
      return mE >= EE.x0 && mE <= EE.x1 && XE >= EE.z0 && XE <= EE.z1
    }
    const Qu = Tu.g,
      Su = Object.fromEntries(Object.entries(Tu.e).map((EE => {
        let [mE, {
          name: XE
        }] = EE;
        return [mE, XE]
      })));

    function iu(EE, mE) {
      return [bu + Hu + EE * hu, bu + Hu + mE * hu]
    }

    function su() {
      const EE = [];
      Qu.forEach(((mE, XE) => {
        mE.forEach(((mE, uE) => {
          if ("residential" !== mE.kind) return;
          const [OE, pE] = iu(uE, XE);
          for (const [XE, lE, UE] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) EE.push({
            chunk: [OE / yu + XE, 0, pE / yu + lE],
            facing: UE,
            neighbourhood: mE.name
          })
        }))
      }));
      const mE = bu + ju / 2,
        XE = EE => {
          let {
            chunk: XE
          } = EE;
          return Math.hypot(XE[0] * yu + yu / 2 - mE, XE[2] * yu + yu / 2 - mE)
        };
      return EE.sort(((EE, mE) => XE(EE) - XE(mE)))
    }
    const Ru = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Bu = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function fu(EE, mE) {
      switch (mE) {
        case "quarry":
          return Su.quarry;
        case "demolitionYard":
          return Su.industry;
        case "marketStreet":
          return Su.market;
        case "farm":
          return Su.farm;
        case "lumberMill":
          return Su.lumberMill;
        case "supermarket":
          return EE("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return EE(`greenvilleGame:${mE}`)
      }
    }

    function Ku(EE) {
      let {
        controller: mE,
        children: XE
      } = EE;
      (0, oE.f)(Cu, null);
      const [uE, pE] = (0, OE.useState)(null), [lE, UE] = (0, OE.useState)(null);
      (0, Mu.u)(lE, ".RightElements"),
      function(EE) {
        const mE = (0, Pu.d)(eE.q),
          XE = (0, Au.q)(eu.r);
        (0, OE.useLayoutEffect)((() => {
          if (!EE || null === mE || !XE) return;
          const uE = new ResizeObserver((() => {
            EE.style.setProperty("--greenville-top-bar-below", `${Math.ceil(mE-EE.getBoundingClientRect().top)}px`)
          }));
          return uE.observe(EE, {
            box: "border-box"
          }), () => {
            uE.disconnect(), EE.style.removeProperty("--greenville-top-bar-below")
          }
        }), [EE, mE, XE])
      }(uE);
      const DE = mE.getPlace(),
        qE = "hudTown" === (null === DE || void 0 === DE ? void 0 : DE.kind) ? DE : null;
      return (0, yE.jsx)(eE.g, {
        placement: "topRight",
        children: (0, yE.jsx)("div", {
          ref: pE,
          className: "GreenvilleHudColumn",
          children: (0, yE.jsxs)("div", {
            ref: UE,
            className: "GreenvilleHudColumnStack",
            children: [XE, qE && (0, yE.jsx)(Wu, {
              levels: qE.levels
            }), "hudJob" === (null === DE || void 0 === DE ? void 0 : DE.kind) && (0, yE.jsx)(xu, {
              job: DE
            }), "hudHome" === (null === DE || void 0 === DE ? void 0 : DE.kind) && DE.bestTimes.length > 0 && (0, yE.jsx)(Nu, {
              home: DE
            }), "hudSpleef" === (null === DE || void 0 === DE ? void 0 : DE.kind) && (0, yE.jsx)(Xm.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, yE.jsx)(gu, {
                rows: [
                  ["greenvilleGame:spleefEliminations", DE.eliminations],
                  ["greenvilleGame:spleefWins", DE.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function gu(EE) {
      let {
        rows: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return (0, yE.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: mE.map((EE => {
          let [mE, uE] = EE;
          return (0, yE.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: XE(mE)
            }), (0, yE.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Em.e)(uE)
            })]
          }, mE)
        }))
      })
    }

    function Wu(EE) {
      let {
        levels: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, yE.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: XE("greenvilleGame:jobs")
        }), (0, yE.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: uE.map(((EE, uE) => {
            const OE = mE[uE],
              pE = XE(`greenvilleGame:${EE}`);
            return (0, yE.jsxs)("li", {
              className: ME()("GreenvilleJobsStripJob", {
                Max: OE >= 50
              }),
              "aria-label": XE("greenvilleGame:jobLevel", {
                job: pE,
                level: OE
              }),
              children: [(0, yE.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, yE.jsx)(AE.e, {
                  itemName: Ru[EE],
                  amount: 0
                })
              }), (0, yE.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: pE
              }), (0, yE.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: XE("greenvilleGame:levelShort", {
                  level: OE
                })
              })]
            }, EE)
          }))
        })]
      })
    }

    function xu(EE) {
      let {
        job: {
          stats: mE,
          next: XE
        }
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)(yE.Fragment, {
        children: [mE.length > 0 && (0, yE.jsx)(Xm.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, yE.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: mE.map((EE => {
              let {
                stat: mE,
                value: XE,
                max: OE,
                boosted: pE
              } = EE;
              return (0, yE.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, yE.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: uE(Bu[mE])
                }), (0, yE.jsxs)("span", {
                  className: ME()("GreenvilleTrackerValue", {
                    Boosted: pE
                  }),
                  children: [(0, Em.e)(XE), null !== OE && `/${(0,Em.e)(OE)}`]
                })]
              }, mE)
            }))
          })
        }), null !== XE && (0, yE.jsxs)(Xm.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: uE("greenvilleGame:nextUnlock")
          }), (0, yE.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, yE.jsx)(AE.e, {
                itemName: XE.item,
                amount: 0
              })
            }), (0, yE.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, yE.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: uE(XE.nameKey)
              }), (0, yE.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: uE("greenvilleGame:unlockAtLevel", {
                  level: XE.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Nu(EE) {
      let {
        home: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, BE.F)(), OE = (0, XX.k)("hiddenPlayerNames");
      return (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, yE.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, yE.jsx)(ym.d, {
            name: "trophy"
          }), XE("greenvilleGame:parkourBestTimes")]
        }), (0, yE.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: mE.bestTimes.slice(0, 3).map(((EE, mE) => {
            let {
              playerName: pE,
              seconds: lE
            } = EE;
            return (0, yE.jsxs)("li", {
              className: ME()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === mE
              }),
              children: [(0, yE.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: mE + 1
              }), (0, yE.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, ou.f)(pE, OE)
              }), (0, yE.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: XE("greenvilleGame:parkourTime", {
                  seconds: lE.toLocaleString(uE.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${mE}|${pE}`)
          }))
        })]
      })
    }
    const Fu = "greenvilleLevelUpsView";
    class wu {
      constructor(EE) {
        this.publishReveals = EE, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = EE => {
          var mE, XE;
          this.dispose(), this.heldAfterToken = null !== (mE = null === (XE = this.reveals[0]) || void 0 === XE ? void 0 : XE.token) && void 0 !== mE ? mE : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), EE)
        }, this.celebrate = (EE, mE) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: EE,
            gold: mE,
            token: ++this.token
          }])
        }, this.revealed = EE => {
          this.setReveals(this.reveals.filter((mE => mE.token !== EE)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((EE => EE.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      RI(EE) {
        const [mE, XE, uE] = EE;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: mE,
          level: XE,
          unlocks: uE.map((EE => {
            let [mE, XE, uE] = EE;
            return {
              item: mE,
              nameKey: XE,
              level: uE
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(EE) {
        this.reveals = EE, this.publishReveals(this.getReveals())
      }
    }
    const Gu = [{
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
      vu = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      nu = Array.from({
        length: 16
      }, ((EE, mE) => ({
        "--angle": 360 * mE / 16 + mE % 3 * 7 + "deg",
        "--distance": 5 + mE % 4 * 1.2 + "rem",
        "--delay": mE % 5 * 30 + "ms"
      })));

    function Vu(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(Fu, null);
      const XE = mE.getReveals();
      return 0 === XE.length ? null : (0, iE.createPortal)((0, yE.jsx)(Yu, {
        reveal: XE[0],
        onDone: mE.revealed
      }, XE[0].token), document.body)
    }

    function Yu(EE) {
      let {
        reveal: mE,
        onDone: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), pE = (0, OE.useRef)(null), lE = "levelUp" === mE.kind ? mE.unlocks : [], UE = 0 === lE.length ? 2600 : 4200;
      return (0, OE.useLayoutEffect)((() => {
        const EE = document.querySelector(".GreenvilleTopBar");
        EE && pE.current.style.setProperty("--top-bar-bottom", `${EE.getBoundingClientRect().bottom}px`)
      }), []), (0, OE.useEffect)((() => {
        const EE = pE.current.animate(Gu, {
          duration: UE,
          fill: "both"
        });
        return EE.onfinish = () => {
          XE(mE.token)
        }, () => {
          EE.onfinish = null, EE.cancel()
        }
      }), [mE, UE, XE]), (0, yE.jsxs)("div", {
        ref: pE,
        className: ME()("GreenvilleLevelUpReveal", {
          Plain: 0 === lE.length
        }),
        style: {
          "--reveal-ms": `${UE}ms`,
          "--unlock-count": lE.length
        },
        role: "status",
        children: [lE.length > 0 && (0, yE.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, yE.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, yE.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, yE.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, yE.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: nu.map(((EE, mE) => (0, yE.jsx)("span", {
                style: EE
              }, mE)))
            }), (0, yE.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: lE.map((EE => (0, yE.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, yE.jsx)(AE.e, {
                  itemName: EE.item,
                  amount: 0
                })
              }, `${EE.level}|${EE.nameKey}`)))
            })]
          })
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === mE.kind && (0, yE.jsx)(ku, {
            levelUp: mE
          }), "celebration" === mE.kind && (0, yE.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: uE(vu[mE.celebration], {
              gold: (0, Em.e)(mE.gold)
            })
          })]
        })]
      })
    }

    function ku(EE) {
      let {
        levelUp: {
          job: mE,
          level: XE,
          unlocks: uE
        }
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), pE = OE(`greenvilleGame:${mE}`);
      return (0, yE.jsxs)(yE.Fragment, {
        children: [uE.length > 0 && (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: OE("greenvilleGame:levelUpUnlockHeading", {
              job: pE,
              level: 1 === uE.length ? uE[0].level : XE
            })
          }), (0, yE.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: uE.map((EE => (0, yE.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: OE(EE.nameKey)
            }, `${EE.level}|${EE.nameKey}`)))
          })]
        }), 0 === uE.length && (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: OE("greenvilleGame:levelUpHeading")
          }), (0, yE.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: OE("greenvilleGame:jobLevel", {
              job: pE,
              level: XE
            })
          })]
        })]
      })
    }
    const ru = "greenvilleMarketView";

    function Zu(EE) {
      return EE.map((EE => {
        let [mE, XE, uE, OE, pE, lE] = EE;
        return {
          key: `${mE}|${XE}|${uE}|${OE}|${pE}`,
          icon: mE,
          target: [XE, uE, OE],
          item: pE,
          label: lE
        }
      }))
    }

    function du(EE, mE) {
      return mE > 0 ? EE + mE : 0
    }
    class au {
      constructor(EE) {
        this.DI = EE, this.view = null
      }
      getView() {
        return this.view
      }
      RI(EE) {
        const mE = performance.now();
        switch (EE[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [XE, uE, OE, pE, lE, UE] = EE;
            this.view = {
              job: {
                kind: XE,
                goods: uE,
                shelves: pE,
                speedyEndsAt: du(mE, lE),
                onTimeEndsAt: du(mE, UE)
              },
              waypoints: Zu(OE)
            };
            break
          }
          case "marketStock": {
            const [XE, uE, OE, pE, lE] = EE;
            this.view = {
              job: {
                kind: XE,
                goods: uE,
                shelves: [],
                speedyEndsAt: du(mE, pE),
                onTimeEndsAt: du(mE, lE)
              },
              waypoints: Zu(OE)
            };
            break
          }
          case "marketDeliver": {
            const [XE, uE, OE, pE, lE, UE] = EE;
            this.view = {
              job: {
                kind: XE,
                parcelsLeft: uE,
                delivered: OE,
                gold: pE,
                endsAt: mE + UE
              },
              waypoints: Zu(lE)
            };
            break
          }
        }
        this.DI(this.view)
      }
    }
    var tu = XE(41962);
    const EO = [{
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

    function mO(EE) {
      var mE;
      let {
        controller: XE
      } = EE;
      (0, oE.f)(ru, null);
      const uE = null === (mE = XE.getView()) || void 0 === mE ? void 0 : mE.job;
      return "marketDeliver" !== (null === uE || void 0 === uE ? void 0 : uE.kind) ? null : (0, yE.jsx)(eE.g, {
        placement: "topCentre",
        children: (0, yE.jsx)(XO, {
          endsAt: uE.endsAt,
          delivered: uE.delivered
        })
      })
    }

    function XO(EE) {
      let {
        endsAt: mE,
        delivered: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), pE = (0, tu.f)(mE), lE = (0, OE.useRef)(null), UE = (0, OE.useRef)(null), DE = (0, OE.useRef)({
        endsAt: mE,
        delivered: XE
      }), [qE, IE] = (0, OE.useState)(null);
      return (0, OE.useLayoutEffect)((() => {
        const EE = XE > DE.current.delivered ? Math.round((mE - DE.current.endsAt) / 1e3) : 0;
        var uE;
        (DE.current = {
          endsAt: mE,
          delivered: XE
        }, EE <= 0) || (IE((mE => {
          var XE;
          return {
            seconds: EE,
            token: (null !== (XE = null === mE || void 0 === mE ? void 0 : mE.token) && void 0 !== XE ? XE : 0) + 1
          }
        })), (0, CE.c)() || (null === (uE = UE.current) || void 0 === uE || uE.cancel(), UE.current = lE.current.animate(EO, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [mE, XE]), (0, OE.useEffect)((() => () => {
        var EE;
        null === (EE = UE.current) || void 0 === EE || EE.cancel()
      }), []), (0, yE.jsxs)("div", {
        className: ME()("GreenvilleMarketCountdown Market", {
          Urgent: pE < 10
        }),
        role: "timer",
        children: [(0, yE.jsx)("div", {
          ref: lE,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, tu.c)(pE)
        }), null !== qE && (0, yE.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            IE(null)
          },
          children: uE("greenvilleGame:marketCountdownAdded", {
            seconds: qE.seconds
          })
        }, qE.token)]
      })
    }

    function uO(EE) {
      var mE;
      let {
        controller: XE
      } = EE;
      (0, oE.f)(ru, null);
      const uE = null === (mE = XE.getView()) || void 0 === mE ? void 0 : mE.job;
      return uE ? (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === uE.kind && (0, yE.jsx)(lO, {
          shift: uE
        }), "marketDeliver" !== uE.kind && (0, yE.jsx)(OO, {
          task: uE
        })]
      }) : null
    }

    function OO(EE) {
      let {
        task: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)(), uE = "marketPick" === mE.kind && mE.goods.every((EE => {
        let [, mE] = EE;
        return 0 === mE
      }));
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: XE("marketPick" === mE.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, yE.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: mE.goods.map((EE => {
            let [mE, uE, OE] = EE;
            return (0, yE.jsxs)("li", {
              className: ME()("GreenvilleTrackerRow", {
                Done: 0 === uE
              }),
              children: [(0, yE.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, yE.jsx)(AE.e, {
                  itemName: mE,
                  amount: 0
                })
              }), (0, yE.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Du.h)(XE, mE)
              }), (0, yE.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [OE - uE, "/", OE]
              })]
            }, mE)
          }))
        }), uE && (0, yE.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: XE("greenvilleGame:marketPanelReturn")
        }), (0, yE.jsx)(pO, {
          speedyEndsAt: mE.speedyEndsAt,
          onTimeEndsAt: mE.onTimeEndsAt
        })]
      })
    }

    function pO(EE) {
      let {
        speedyEndsAt: mE,
        onTimeEndsAt: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), OE = (0, tu.f)(mE), pE = (0, tu.f)(XE);
      return OE > 0 ? (0, yE.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: uE("greenvilleGame:marketPanelSpeedy", {
          seconds: OE
        })
      }) : pE > 0 ? (0, yE.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: uE("greenvilleGame:marketPanelOnTime", {
          seconds: pE
        })
      }) : null
    }

    function lO(EE) {
      let {
        shift: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: XE("greenvilleGame:marketPanelDeliveries")
        }), (0, yE.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, yE.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: XE("greenvilleGame:marketPanelParcels")
            }), (0, yE.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: mE.parcelsLeft
            })]
          }), (0, yE.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: XE("greenvilleGame:marketPanelDelivered")
            }), (0, yE.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: mE.delivered
            })]
          }), (0, yE.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: XE("greenvilleGame:marketPanelEarned")
            }), (0, yE.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, yE.jsx)(AE.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, yE.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Em.e)(mE.gold)
            })]
          })]
        }), 0 === mE.parcelsLeft && (0, yE.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: XE("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var UO = XE(64422);
    const DO = [1, .8, .2],
      qO = .02,
      CO = [];
    class IO {
      constructor(EE, mE) {
        this.api = EE, this.market = mE, this.shelves = CO, this.goods = new Map
      }
      frame() {
        var EE;
        const mE = null === (EE = this.market.getView()) || void 0 === EE ? void 0 : EE.job,
          XE = "marketPick" === (null === mE || void 0 === mE ? void 0 : mE.kind) ? mE.shelves : CO;
        if (XE !== this.shelves) {
          this.shelves = XE;
          for (const [EE, mE] of this.goods) {
            XE.some((mE => {
              let [XE] = mE;
              return XE === EE
            })) || (this.disposeMeshes(mE), this.goods.delete(EE))
          }
          for (const [EE, mE] of XE) this.goods.has(EE) || this.goods.set(EE, [this.buildMesh(mE, !1), this.buildMesh(mE, !0)])
        }
      }
      dispose() {
        for (const EE of this.goods.values()) this.disposeMeshes(EE);
        this.goods.clear(), this.shelves = CO
      }
      buildMesh(EE, mE) {
        const XE = [EE[0], EE[1], EE[2]],
          uE = [],
          OE = [];
        for (let pE = 0; pE < EE.length; pE += 6) {
          const lE = [EE[pE] - XE[0] - qO, EE[pE + 1] - XE[1] - qO, EE[pE + 2] - XE[2] - qO],
            UE = [EE[pE + 3] - XE[0] + qO, EE[pE + 4] - XE[1] + qO, EE[pE + 5] - XE[2] + qO],
            DE = [UE[0] - lE[0], UE[1] - lE[1], UE[2] - lE[2]],
            qE = [(lE[0] + UE[0]) / 2, (lE[1] + UE[1]) / 2, (lE[2] + UE[2]) / 2];
          mE ? (0, UO.c)(uE, OE, qE, DE, .06) : (0, UO.h)(uE, OE, qE, DE)
        }
        return this.api.createGameMesh({
          positions: uE,
          indices: OE
        }, {
          rgb: DO,
          alpha: mE ? .85 : .14
        }, XE)
      }
      disposeMeshes(EE) {
        for (const mE of EE) this.api.disposeGameMesh(mE)
      }
    }
    const cO = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      LO = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function MO(EE) {
      let {
        market: mE,
        markers: XE
      } = EE;
      (0, oE.f)(ru, null);
      const uE = mE.getView();
      if (null === uE || void 0 === uE || !uE.waypoints.length) return null;
      const {
        job: OE,
        waypoints: pE
      } = uE, lE = "marketDeliver" === OE.kind ? [] : OE.goods;
      return (0, yE.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: pE.map((EE => {
          var mE, uE;
          return (0, yE.jsx)(eO, {
            waypoint: EE,
            left: null !== (mE = null === (uE = lE.find((mE => {
              let [XE] = mE;
              return XE === EE.item
            }))) || void 0 === uE ? void 0 : uE[1]) && void 0 !== mE ? mE : null,
            bind: XE.waypoints.bindMarker(EE.key)
          }, EE.key)
        }))
      })
    }

    function eO(EE) {
      let {
        waypoint: {
          icon: mE,
          item: XE,
          label: uE
        },
        left: OE,
        bind: pE
      } = EE;
      return (0, yE.jsxs)(AO, {
        bind: pE,
        look: LO[mE],
        label: uE,
        children: [null !== XE && (0, yE.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, yE.jsx)(AE.e, {
            itemName: XE,
            amount: 0
          })
        }), null !== OE && (0, yE.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", OE]
        }), null === XE && (0, yE.jsx)(ym.d, {
          name: cO[mE]
        })]
      })
    }

    function AO(EE) {
      let {
        bind: mE,
        look: XE,
        label: uE,
        extra: OE,
        children: pE
      } = EE;
      return (0, yE.jsxs)("div", {
        ref: mE,
        className: ME()("GreenvilleMarketWaypoint", {
          House: "house" === XE,
          Shelf: "shelf" === XE
        }),
        children: ["house" === XE && (0, yE.jsx)(PO, {}), (0, yE.jsx)(Xm.e, {
          level: "plain" === XE ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: pE
        }), OE, (0, yE.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== uE && (0, yE.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: uE
          }), (0, yE.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function PO() {
      const EE = (0, OE.useRef)(null);
      return (0, vX.d)(EE), (0, yE.jsx)("span", {
        ref: EE,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const oO = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class JO {
      constructor(EE) {
        this.market = EE, this.waypoints = new qE.c(oO, "greenvilleGame:marketDistance")
      }
      frame(EE, mE) {
        this.waypoints.setRender(EE);
        const XE = this.market.getView();
        if (XE && this.waypoints.hasMarkers())
          for (const {
              key: uE,
              icon: OE,
              target: pE
            }
            of XE.waypoints) {
            const [EE, lE, UE] = pE;
            if (this.waypoints.update(uE, EE, lE + 1, UE, mE), "marketShelf" === OE && "marketPick" === XE.job.kind) {
              const XE = null !== mE && Math.hypot(EE - mE[0], UE - mE[2]) < 6;
              this.waypoints.toggleClass(uE, "Near", XE)
            }
          }
      }
    }
    const TO = "greenvilleMapView",
      yO = {
        open: !1
      };
    class bO extends Pm {
      constructor(EE, mE, XE) {
        super(yO, EE, mE), this.nav = XE, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(EE) {
        super.set(EE), this.nav.setFullMapOpen(EE.open)
      }
    }
    var HO = XE(64882),
      hO = XE(64895);
    const jO = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function zO(EE, mE) {
      return mE.map(((mE, XE) => {
        const uE = mE.lastIndexOf(" "),
          OE = mE.slice(uE + 1);
        let pE = jO[OE];
        return void 0 === pE && (console.warn(`Greenville street "${mE}" has no suffix abbreviation`), pE = OE), {
          axis: EE,
          line: XE,
          name: mE,
          shortName: mE.slice(0, uE),
          suffix: pE
        }
      }))
    }
    const QO = {
        eastWest: zO("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: zO("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      SO = {
        kind: "outside"
      };

    function iO(EE, mE, XE) {
      return 100 * (EE + 1) + mE + (XE ? 1 : 0)
    }

    function sO(EE, mE, XE, uE) {
      return {
        x0: bu + EE,
        z0: bu + mE,
        x1: bu + EE + XE - 1,
        z1: bu + mE + uE - 1
      }
    }
    let RO = null;

    function BO(EE, mE, XE, uE) {
      if (uE && "outside" !== uE.kind) {
        const {
          box: XE
        } = uE;
        if (!zu(XE, EE, mE) && zu({
            x0: XE.x0 - 2,
            z0: XE.z0 - 2,
            x1: XE.x1 + 2,
            z1: XE.z1 + 2
          }, EE, mE)) return uE
      }
      return function(EE, mE, XE) {
        const {
          eastWest: uE,
          northSouth: OE
        } = QO;
        switch (EE.kind) {
          case "outside":
            return SO;
          case "street": {
            const mE = EE.segment * hu + Hu,
              XE = EE.line * hu;
            return {
              kind: "street",
              box: "eastWest" === EE.axis ? sO(mE, XE, hu - Hu, Hu) : sO(XE, mE, Hu, hu - Hu),
              street: QO[EE.axis][EE.line],
              block: 100 * (EE.segment + 1)
            }
          }
          case "junction": {
            const pE = sO(EE.column * hu, EE.row * hu, Hu, Hu),
              lE = [uE[EE.row], OE[EE.column]],
              UE = "street" === (null === XE || void 0 === XE ? void 0 : XE.kind) ? XE.street : "junction" === (null === XE || void 0 === XE ? void 0 : XE.kind) ? XE.along : null,
              DE = UE && lE.includes(UE) ? UE : Math.abs(Math.sin(mE)) > Math.abs(Math.cos(mE)) ? lE[0] : lE[1];
            return {
              kind: "junction",
              box: pE,
              along: DE,
              cross: DE === lE[0] ? lE[1] : lE[0]
            }
          }
          case "plot": {
            const mE = EE.column * hu + Hu + EE.dx * Hu,
              XE = EE.row * hu + Hu + EE.dz * Hu,
              OE = 0 === EE.dz;
            return {
              kind: "plot",
              box: sO(mE, XE, Hu, Hu),
              plotId: (pE = (bu + mE) / Hu, lE = (bu + XE) / Hu, RO || (RO = new Map(su().map(((EE, mE) => {
                let {
                  chunk: XE
                } = EE;
                return [`${XE[0]},${XE[2]}`, mE + 1]
              })))), RO.get(`${pE},${lE}`)),
              number: iO(EE.column, 0 === EE.dx ? 30 : 70, OE),
              street: uE[OE ? EE.row : EE.row + 1],
              neighbourhood: EE.neighbourhood
            }
          }
          case "tile": {
            const {
              column: mE,
              row: XE,
              district: OE
            } = EE;
            return {
              kind: "tile",
              box: sO(mE * hu + Hu, XE * hu + Hu, hu - Hu, hu - Hu),
              district: OE,
              number: iO(mE, 50, !0),
              street: uE[XE]
            }
          }
        }
        var pE, lE
      }(function(EE, mE) {
        const XE = EE - bu,
          uE = mE - bu;
        if (XE < 0 || uE < 0 || XE >= ju || uE >= ju) return {
          kind: "outside"
        };
        const OE = Math.floor(XE / hu),
          pE = Math.floor(uE / hu),
          lE = XE - OE * hu - Hu,
          UE = uE - pE * hu - Hu;
        if (lE < 0 && UE < 0) return {
          kind: "junction",
          column: OE,
          row: pE
        };
        if (UE < 0) return {
          kind: "street",
          axis: "eastWest",
          line: pE,
          segment: OE
        };
        if (lE < 0) return {
          kind: "street",
          axis: "northSouth",
          line: OE,
          segment: pE
        };
        const DE = Qu[pE][OE];
        return "residential" === DE.kind ? {
          kind: "plot",
          column: OE,
          row: pE,
          dx: Math.floor(lE / Hu),
          dz: Math.floor(UE / Hu),
          neighbourhood: DE.name
        } : {
          kind: "tile",
          column: OE,
          row: pE,
          district: DE.district
        }
      }(EE, mE), XE, uE)
    }

    function fO(EE) {
      switch (EE.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${EE.along.name}|${EE.cross.name}`;
        case "plot":
        case "tile":
          return `${EE.kind}|${EE.number}|${EE.street.name}`;
        case "street":
          return `street|${EE.block}|${EE.street.name}`
      }
    }
    const KO = Ju.f.hI,
      gO = {
        origin: bu,
        size: ju,
        mX: -2 * KO,
        XX: 4 * KO
      },
      WO = new Set(["quarry", "industry"]);
    const xO = {
        origin: 1562 * KO,
        size: 13 * KO,
        mX: 0,
        XX: 5 * KO
      },
      NO = XE.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var FO = XE(64909),
      wO = XE(64889),
      GO = XE(42857),
      vO = XE(42851),
      nO = XE(962);
    const VO = Ju.f.hI;
    class YO {
      constructor(EE, mE, XE) {
        this.api = EE, this.map = mE, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(VO, VO), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.KL = !1, this.ids = new Uint16Array(VO * VO), this.tops = new Int32Array(VO * VO), this.edgeIds = new Uint16Array(VO), this.edgeTops = new Int32Array(VO), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = EE => {
          this.cancelIdle = null;
          let mE = !1;
          const XE = performance.now();
          let uE = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const OE of this.order) {
              if (!this.readVersions(OE)) continue;
              const pE = !EE.didTimeout && EE.timeRemaining() < 2;
              if (!uE && (pE || performance.now() - XE > 6)) {
                mE = !0;
                break
              }
              uE = !1, this.versions.set(this.current, OE * this.layers), this.paint(OE % this.columns, Math.floor(OE / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(mE ? 0 : 500)
        };
        const {
          origin: uE,
          size: OE,
          mX: pE,
          XX: lE
        } = mE.area;
        this.columns = OE / VO, this.lowestLayer = pE / VO, this.layers = (lE - pE) / VO, this.plots = new Set(XE.map((EE => {
          let {
            chunkX: mE,
            chunkZ: XE
          } = EE;
          return XE * this.columns + mE
        }))), this.heights = new Int32Array(OE * OE).fill(GO.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = OE, this.canvas.height = OE, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== XE.length ? (this.focusOn(uE + OE / 2, uE + OE / 2), Promise.all([(0, vO.d)(), this.drawBakedMap()]).then((EE => {
          let [mE] = EE;
          this.colours = {
            lookup: mE,
            drawn: mE.getDrawnIds()
          }
        }), (EE => {
          console.error("Greenville map: block colours failed to load", EE)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(EE) {
        this.host = EE, null === EE || void 0 === EE || EE.replaceChildren(this.canvas)
      }
      focusOn(EE, mE) {
        const {
          columns: XE
        } = this, {
          origin: uE
        } = this.map.area, OE = Math.min(XE - 1, Math.max(0, Math.floor((EE - uE) / VO))), pE = Math.min(XE - 1, Math.max(0, Math.floor((mE - uE) / VO)));
        OE === this.focus.column && pE === this.focus.row || (this.focus = {
          column: OE,
          row: pE
        }, this.order = [...this.plots].sort(((EE, mE) => Math.hypot(EE % XE - OE, Math.floor(EE / XE) - pE) - Math.hypot(mE % XE - OE, Math.floor(mE / XE) - pE))))
      }
      forget(EE, mE) {
        const XE = mE * this.columns + EE;
        this.stale[XE] = 1, this.versions.fill(NaN, XE * this.layers, (XE + 1) * this.layers)
      }
      dispose() {
        var EE, mE;
        null !== this.timer && clearTimeout(this.timer), null === (EE = this.cancelIdle) || void 0 === EE || EE.call(this), this.host = null, this.KL = !0, null === (mE = this.baked) || void 0 === mE || mE.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const EE = await fetch(this.map.imageUrl);
          if (!EE.ok) throw new Error(`HTTP ${EE.status}`);
          const mE = await createImageBitmap(await EE.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.KL) return void mE.close();
          this.baked = mE, this.context.drawImage(mE, 0, 0)
        } catch (EE) {
          console.error("Greenville map: the baked map failed to load", EE)
        }
      }
      schedule(EE) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, nO.g)(this.pass, {
            timeoutMs: 1e3
          })
        }), EE)
      }
      readVersions(EE) {
        const {
          origin: mE
        } = this.map.area, XE = mE / VO + EE % this.columns, uE = mE / VO + Math.floor(EE / this.columns);
        let OE = !1;
        for (let lE = 0; lE < this.layers; lE++) {
          var pE;
          const mE = null !== (pE = this.api.getChunkVersion(XE, this.lowestLayer + lE, uE)) && void 0 !== pE ? pE : 0;
          this.current[lE] = mE, OE ||= mE !== this.versions[EE * this.layers + lE]
        }
        return OE
      }
      repaintIfPainted(EE, mE) {
        const XE = mE * this.columns + EE;
        EE < this.columns && mE < this.columns && 1 === this.painted[XE] && this.versions.fill(NaN, XE * this.layers, (XE + 1) * this.layers)
      }
      storeHeights(EE, mE) {
        const {
          size: XE
        } = this.map.area;
        let uE = !1,
          OE = !1;
        for (let pE = 0; pE < this.ids.length; pE++) {
          const lE = pE % VO,
            UE = Math.floor(pE / VO),
            DE = (mE * VO + UE) * XE + EE * VO + lE,
            qE = 0 === this.ids[pE] ? GO.f : this.tops[pE];
          this.heights[DE] !== qE && (uE ||= lE === VO - 1, OE ||= UE === VO - 1, this.heights[DE] = qE)
        }
        uE && this.repaintIfPainted(EE + 1, mE), OE && this.repaintIfPainted(EE, mE + 1)
      }
      readEdgeHeights(EE, mE, XE, uE, OE) {
        const {
          origin: pE,
          size: lE,
          mX: UE,
          XX: DE
        } = this.map.area;
        this.api.readColumnTops(EE, mE, XE, uE, UE, DE, OE, this.edgeIds, this.edgeTops);
        const qE = XE - EE;
        for (let CE = 0; CE < VO; CE++) {
          const XE = (mE - pE + Math.floor(CE / qE)) * lE + EE - pE + CE % qE;
          this.heights[XE] = 0 === this.edgeIds[CE] ? GO.f : this.edgeTops[CE]
        }
      }
      paint(EE, mE, XE, uE) {
        const {
          origin: OE,
          size: pE,
          mX: lE,
          XX: UE
        } = this.map.area, DE = mE * this.columns + EE, qE = 1 === this.stale[DE];
        this.stale[DE] = 0;
        const CE = OE + EE * VO,
          IE = OE + mE * VO,
          cE = pE - (EE + 1) * VO,
          {
            ids: LE,
            tops: ME,
            heights: eE
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(qE && (this.context.clearRect(cE, mE * VO, VO, VO), this.baked && this.context.drawImage(this.baked, cE, mE * VO, VO, VO, cE, mE * VO, VO, VO), LE.fill(0), this.storeHeights(EE, mE)));
        this.painted[DE] = 1, this.api.readColumnTops(CE, IE, CE + VO, IE + VO, lE, UE, uE, LE, ME), this.storeHeights(EE, mE), this.plots.has(DE - 1) || this.readEdgeHeights(CE - 1, IE, CE, IE + VO, uE), this.plots.has(DE - this.columns) || this.readEdgeHeights(CE, IE - 1, CE + VO, IE, uE);
        const AE = this.image.data;
        for (let PE = 0; PE < VO; PE++)
          for (let uE = 0; uE < VO; uE++) {
            const OE = 4 * (PE * VO + VO - 1 - uE),
              lE = LE[PE * VO + uE];
            if (0 === lE) {
              AE[OE + 3] = 0;
              continue
            }
            const UE = EE * VO + uE,
              DE = mE * VO + PE;
            XE.drawPixel(AE, OE, lE, ME[PE * VO + uE], eE[(DE - 1) * pE + UE], eE[DE * pE + UE - 1])
          }
        this.context.putImageData(this.image, cE, mE * VO)
      }
    }
    const kO = 5 * Math.PI / 180,
      rO = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class ZO {
      constructor(EE) {
        this.onTerrainHost = EE, this.terrainHost = null, this.NI = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...rO
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = EE => {
          this.terrainHost = EE, this.onTerrainHost()
        }, this.mountWorld = EE => {
          var mE;
          this.NI = EE, this.written = {
            ...rO
          }, null === (mE = this.worldResize) || void 0 === mE || mE.disconnect(), this.worldResize = null, EE && (this.worldResize = new ResizeObserver((EE => {
            let [mE] = EE;
            this.worldPx = {
              width: mE.contentRect.width,
              height: mE.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(EE))
        }, this.mountArrow = EE => {
          var mE;
          this.arrowTrack = EE, this.arrow = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".GreenvilleNavArrow")) && void 0 !== mE ? mE : null, this.written = {
            ...rO
          }
        }, this.mountGoal = EE => {
          this.goalTrack = EE, EE && (EE.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(EE) {
        this.goal = EE, this.goalTrack && (this.goalTrack.hidden = null === EE), this.written.left = NaN
      }
      write(EE, mE, XE, uE, OE, pE, lE) {
        const {
          NI: UE,
          arrowTrack: DE,
          arrow: qE,
          written: CE
        } = this;
        if (!UE || !DE || !qE) return;
        const IE = Math.abs(Math.atan2(Math.sin(XE - CE.heading), Math.cos(XE - CE.heading))),
          cE = pE !== CE.scale,
          {
            width: LE,
            height: ME
          } = this.worldPx,
          eE = cE || !(Math.hypot((uE - CE.left) * LE, (OE - CE.top) * ME) < 1),
          AE = cE || !(Math.hypot(EE - CE.u, mE - CE.v) * Math.min(LE, ME) * pE < 1);
        eE && (this.written.left = uE, this.written.top = OE, UE.style.transform = `translate(${100*uE}%, ${100*OE}%) scale(${pE})`, this.writeGoal(uE, OE, pE)), AE && (this.written.u = EE, this.written.v = mE, DE.style.transform = `translate(${100*EE}%, ${100*mE}%)`), (cE || IE >= kO) && (qE.style.transform = `translate(-50%, -50%) scale(${1/pE}) rotate(${180+180*XE/Math.PI}deg)`, this.written.heading = XE), cE && (UE.style.setProperty("--greenville-map-unzoom", String(1 / pE)), UE.style.setProperty("--greenville-map-fade", String(lE)), this.written.scale = pE)
      }
      writeGoal(EE, mE, XE) {
        const {
          goal: uE,
          goalTrack: OE
        } = this;
        if (!uE || !OE) return;
        const pE = EE + uE[0] * XE - .5,
          lE = mE + uE[1] * XE - .5,
          UE = Math.min(1, .4 / Math.max(Math.abs(pE), Math.abs(lE)));
        OE.style.transform = `translate(${100*(.5+pE*UE)}%, ${100*(.5+lE*UE)}%)`
      }
    }
    const dO = "greenvilleNavAddress",
      aO = "greenvilleNavPlots",
      tO = "greenvilleNavMarkers",
      Ep = {
        kind: "outside"
      };
    class mp {
      constructor(EE, mE, XE, uE) {
        this.map = EE, this.publishAddress = mE, this.publishPlots = XE, this.publishMarkers = uE, this.address = Ep, this.addressKey = fO(Ep), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = wO.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new ZO(this.placeTerrain), this.fullMap = new ZO(this.placeTerrain);
        const {
          origin: OE,
          size: pE
        } = EE.area;
        this.logLocalScale = Math.log(pE / 80), this.plots = {
          plots: (EE.city ? su() : []).map(((EE, mE) => {
            let {
              chunk: XE,
              facing: uE
            } = EE;
            return {
              plotId: mE + 1,
              chunkX: XE[0] - OE / Ju.f.hI,
              chunkZ: XE[2] - OE / Ju.f.hI,
              facing: uE,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(EE) {
        this.terrain = new YO(EE, this.map, this.plots.plots)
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
      setGoal(EE) {
        const {
          origin: mE,
          size: XE
        } = this.map.area;
        this.minimap.setGoal(EE && [(mE + XE - EE.x) / XE, (EE.z - mE) / XE])
      }
      RI(EE) {
        const mE = [...this.plots.plots];
        for (const [pE, lE, UE] of "plotsAll" === EE[0] ? EE[1] : [EE[1]]) {
          const EE = mE[pE - 1];
          var XE;
          if (EE.state === lE && EE.mine === UE || (mE[pE - 1] = {
              ...EE,
              state: lE,
              mine: UE
            }), EE.state !== lE) null === (XE = this.terrain) || void 0 === XE || XE.forget(EE.chunkX, EE.chunkZ)
        }
        this.plots = {
          plots: mE,
          animate: "plotsOne" === EE[0]
        };
        const uE = mE.find((EE => EE.mine)),
          OE = this.map.area.origin / Ju.f.hI;
        this.homeGate = uE ? function(EE, mE, XE) {
          const uE = EE[0] * yu,
            OE = EE[2] * yu,
            pE = yu / 2 + .5;
          return "north" === mE ? [uE + pE, OE - XE] : [uE + yu - pE, OE + yu + XE]
        }([uE.chunkX + OE, 0, uE.chunkZ + OE], uE.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(EE) {
        this.markers = EE.map((EE => {
          const [mE, XE] = [this.toMapUnits(EE[2]), this.toMapUnits(EE[3])];
          return "mapPlace" === EE[0] ? {
            kind: "place",
            place: EE[1],
            x: mE,
            z: XE
          } : {
            kind: "npc",
            face: null === EE[1] ? "npc" : `npc_${EE[1]}`,
            x: mE,
            z: XE
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(EE) {
        EE !== this.fullMapOpen && (this.fullMapOpen = EE, this.fullMapZoom = wO.e, this.placeTerrain())
      }
      setFullMapZoom(EE) {
        this.fullMapZoom = EE
      }
      frame(EE, mE, XE) {
        if (!mE) return;
        const uE = Math.floor(mE[0]),
          OE = Math.floor(mE[1]),
          pE = Math.floor(mE[2]),
          {
            origin: lE,
            size: UE
          } = this.map.area;
        if (uE !== this.block.x || OE !== this.block.y || pE !== this.block.z) {
          uE === this.block.x && pE === this.block.z || (this.terrain.focusOn(uE, pE), this.address = BO(uE, pE, EE.cameraHeading, this.address)), this.block = {
            x: uE,
            y: OE,
            z: pE
          };
          const mE = this.map.city && (DE = this.address, qE = OE, CE = this.inSewers, !(qE >= (CE ? -1 : -3)) && ("street" === DE.kind || "junction" === DE.kind || "tile" === DE.kind && !WO.has(DE.district))),
            XE = fO(this.address);
          XE === this.addressKey && mE === this.inSewers || (this.addressKey = XE, this.inSewers = mE, this.publishAddress(this.address))
        }
        var DE, qE, CE;
        const IE = performance.now(),
          cE = function(EE, mE, XE, uE) {
            return !EE || uE || "tile" === mE.kind && "quarry" === mE.district ? 1 : XE || "plot" !== mE.kind && "tile" !== mE.kind ? 0 : 1
          }(this.map.city, this.address, XE, this.inSewers);
        if (this.zoom !== cE) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const EE = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(IE - this.lastFrameMs) / 150);
          this.zoom += (cE - this.zoom) * (Number.isNaN(EE) ? 1 : EE), Math.abs(cE - this.zoom) < .002 && (this.zoom = cE)
        }
        this.lastFrameMs = IE;
        const LE = (lE + UE - mE[0]) / UE,
          ME = (mE[2] - lE) / UE,
          eE = EE.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: EE,
            x: mE,
            y: XE
          } = this.fullMapZoom;
          this.fullMap.write(LE, ME, eE, mE, XE, EE, 0)
        } else if (this.isMapShown()) {
          const EE = Math.exp(this.zoom * this.logLocalScale),
            mE = LE + (.5 - LE) * this.zoom - LE * EE,
            XE = ME + (.5 - ME) * this.zoom - ME * EE;
          this.minimap.write(LE, ME, eE, mE, XE, EE, this.zoom)
        }
      }
      toMapUnits(EE) {
        return (EE - this.map.area.origin) / Ju.f.hI
      }
    }
    const Xp = ju / Ju.f.hI,
      Op = `matrix(-1 0 0 1 ${Xp} 0)`,
      pp = .08,
      lp = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Up = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Dp = {
        quarry: Ru.mining,
        industry: Ru.demolition,
        market: Ru.market,
        lumberMill: Ru.woodcutting,
        farm: Ru.farming,
        dealership: "Light Blue Car"
      },
      qp = {
        drillBay: Ru.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Ru.demolition,
        farmField: Ru.farming,
        woods: Ru.woodcutting
      },
      Cp = Qu.flatMap(((EE, mE) => EE.map(((EE, XE) => ({
        tile: EE,
        x: 1 + 3 * XE,
        z: 1 + 3 * mE
      }))))),
      Ip = Cp.flatMap((EE => {
        let {
          tile: mE,
          x: XE,
          z: uE
        } = EE;
        return "residential" === mE.kind ? [] : [{
          tile: mE,
          x: XE,
          z: uE
        }]
      })),
      cp = Cp.flatMap((EE => {
        let {
          tile: mE,
          x: XE,
          z: uE
        } = EE;
        return "residential" === mE.kind ? [{
          name: mE.name,
          x: XE,
          z: uE
        }] : []
      })),
      Lp = [...QO.eastWest, ...QO.northSouth],
      Mp = {
        "--greenville-sewers-fog": 32 / (2 * ju) * 100 + "%"
      },
      ep = {
        "--greenville-map-tile": 2 / Xp * 100 + "cqw"
      };

    function Ap(EE, mE) {
      return {
        left: (Xp - EE) / Xp * 100 + "%",
        top: mE / Xp * 100 + "%"
      }
    }

    function Pp(EE) {
      let {
        axis: mE,
        line: XE
      } = EE;
      const uE = .3,
        OE = 3 * XE + uE,
        pE = Xp - .6;
      return "eastWest" === mE ? {
        x: uE,
        y: OE,
        width: pE,
        height: .4
      } : {
        x: OE,
        y: uE,
        width: .4,
        height: pE
      }
    }

    function op(EE) {
      let {
        controller: mE,
        full: XE = !1
      } = EE;
      const uE = XE ? mE.fullMap : mE.minimap;
      (0, oE.f)(aO, null), (0, oE.f)(dO, null);
      const OE = mE.isInSewers(),
        {
          plots: pE,
          animate: lE
        } = mE.getPlots(),
        {
          city: UE
        } = mE.map;
      return (0, yE.jsxs)("div", {
        className: ME()("GreenvilleNavMap", {
          Full: XE,
          Sewers: OE
        }),
        style: XE ? ep : void 0,
        children: [(0, yE.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: uE.mountWorld,
          children: (0, yE.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [UE && (0, yE.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Xp} ${Xp}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, yE.jsxs)("g", {
                transform: Op,
                children: [(0, yE.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Xp,
                  height: Xp
                }), Lp.map((EE => (0, yE.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Pp(EE)
                }, EE.name))), Ip.map((EE => {
                  let {
                    tile: mE,
                    x: XE,
                    z: uE
                  } = EE;
                  return (0, yE.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": mE.district,
                    x: XE,
                    y: uE,
                    width: 2,
                    height: 2
                  }, mE.district)
                })), pE.map((EE => (0, yE.jsx)(yp, {
                  plot: EE,
                  animate: lE
                }, EE.plotId)))]
              })
            }), (0, yE.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: uE.mountTerrain
            }), UE && (0, yE.jsxs)(yE.Fragment, {
              children: [(0, yE.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Xp} ${Xp}`,
                preserveAspectRatio: "none",
                children: (0, yE.jsx)("g", {
                  transform: Op,
                  children: pE.map((EE => (0, yE.jsx)("rect", {
                    className: ME()("GreenvilleNavLot", {
                      Vacant: "vacant" === EE.state,
                      Loading: "loading" === EE.state,
                      Mine: EE.mine
                    }),
                    x: EE.chunkX + pp,
                    y: EE.chunkZ + pp,
                    width: .84,
                    height: .84
                  }, EE.plotId)))
                })
              }), OE && (0, yE.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: NO,
                alt: "",
                draggable: !1
              }), Ip.map((EE => {
                let {
                  tile: mE,
                  x: XE,
                  z: uE
                } = EE;
                const OE = Dp[mE.district];
                return OE && (0, yE.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Ap(XE + 1, uE + 1),
                  children: (0, yE.jsx)(AE.e, {
                    itemName: OE,
                    amount: 0
                  })
                }, mE.district)
              })), XE && (0, yE.jsx)(Jp, {}), (0, yE.jsx)(Tp, {
                controller: mE
              })]
            }), (0, yE.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: uE.mountArrow,
              children: [OE && (0, yE.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Mp
              }), (0, yE.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, yE.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, yE.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), pE.map((EE => EE.mine && (0, yE.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Ap(EE.chunkX + .5, EE.chunkZ + ("north" === EE.facing ? 0 : 1)),
              children: (0, yE.jsx)(ym.d, {
                name: "house"
              })
            }, EE.plotId)))]
          })
        }), !XE && (0, yE.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: mE.minimap.mountGoal,
          children: (0, yE.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, yE.jsx)(ym.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Jp() {
      return (0, yE.jsxs)(yE.Fragment, {
        children: [Ip.map((EE => {
          let {
            tile: mE,
            x: XE,
            z: uE
          } = EE;
          return (0, yE.jsx)("span", {
            className: ME()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: mE.district in Dp
            }),
            style: Ap(XE + 1, uE + 1),
            children: Su[mE.district]
          }, mE.district)
        })), cp.map((EE => {
          let {
            name: mE,
            x: XE,
            z: uE
          } = EE;
          return (0, yE.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Ap(XE + 1, uE + 1),
            children: mE
          }, mE)
        }))]
      })
    }

    function Tp(EE) {
      let {
        controller: mE
      } = EE;
      return (0, oE.f)(tO, null), (0, yE.jsx)(yE.Fragment, {
        children: mE.getMarkers().map(((EE, mE) => (0, yE.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Ap(EE.x, EE.z),
          children: ["npc" === EE.kind && (0, yE.jsx)(FO.d, {
            icon: EE.face
          }), "place" === EE.kind && (0, yE.jsx)(AE.e, {
            itemName: qp[EE.place],
            amount: 0
          })]
        }, mE)))
      })
    }
    const yp = (0, OE.memo)((function(EE) {
      let {
        plot: mE,
        animate: XE
      } = EE;
      const uE = (0, OE.useRef)(null),
        pE = (0, OE.useRef)(mE.state),
        lE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        var EE;
        const OE = pE.current;
        pE.current = mE.state, OE !== mE.state && (null === (EE = lE.current) || void 0 === EE || EE.cancel(), XE && !(0, CE.c)() && ("built" === mE.state ? lE.current = uE.current.animate(lp, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === mE.state && (lE.current = uE.current.animate(Up, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [mE.state]), (0, OE.useEffect)((() => () => {
        var EE;
        null === (EE = lE.current) || void 0 === EE || EE.cancel()
      }), []), (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: mE.chunkX + pp,
          y: mE.chunkZ + pp,
          width: .84,
          height: .84
        }), (0, yE.jsx)("rect", {
          ref: uE,
          className: ME()("GreenvilleNavPlotRoof", {
            Loading: "loading" === mE.state,
            Built: "built" === mE.state,
            Mine: mE.mine
          }),
          x: mE.chunkX + pp,
          y: mE.chunkZ + pp,
          width: .84,
          height: .84
        })]
      })
    }));

    function bp(EE) {
      let {
        controller: mE,
        nav: XE
      } = EE;
      const uE = (0, oE.f)(TO, mE.getView()),
        {
          t: pE
        } = (0, BE.F)(),
        lE = (0, OE.useRef)(null);
      return (0, yE.jsx)(im, {
        open: uE.open,
        onDismiss: mE.dismiss,
        title: pE("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, yE.jsxs)("div", {
          ref: lE,
          className: "GreenvilleMapFrame",
          children: [(0, yE.jsx)(op, {
            controller: XE,
            full: !0
          }), (0, yE.jsx)(Hp, {
            frame: lE,
            nav: XE
          })]
        })
      })
    }

    function Hp(EE) {
      let {
        frame: mE,
        nav: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)(), pE = (0, hO.e)(mE, !0, "", 1);
      return (0, OE.useEffect)((() => {
        XE.setFullMapZoom(pE.view)
      }), [XE, pE.view]), (0, yE.jsx)(HO.d, {
        zoom: pE,
        zoomInLabel: uE("greenvilleGame:mapZoomIn"),
        zoomOutLabel: uE("greenvilleGame:mapZoomOut")
      })
    }
    var hp = XE(2015);

    function jp(EE) {
      let {
        controller: mE,
        onOpen: XE
      } = EE;
      const [uE, pE] = (0, OE.useState)((() => mE.isMapShown()));
      (0, oE.c)(dO, (() => {
        pE(mE.isMapShown())
      }));
      const lE = (0, PE.c)(),
        {
          isTouchScreen: UE
        } = (0, sE.m)(["isTouchScreen"]),
        {
          t: DE
        } = (0, BE.F)(),
        [qE, CE] = (0, OE.useState)(null);
      return function(EE) {
        (0, OE.useLayoutEffect)((() => {
          if (!EE) return;
          const mE = EE.closest(".GreenvilleHudColumnStack"),
            XE = new ResizeObserver((() => {
              EE.offsetWidth > 0 && mE.style.setProperty("--greenville-map-width", `${EE.offsetWidth}px`)
            }));
          return XE.observe(EE), () => {
            XE.disconnect()
          }
        }), [EE])
      }(qE), (0, yE.jsx)("div", {
        className: ME()("GreenvilleNavRoom", {
          Hidden: lE || !uE
        }),
        children: (0, yE.jsxs)(Xm.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: CE,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": DE("greenvilleGame:map"),
          ...(0, hp.c)(XE, "pointerup"),
          onMouseDown: EE => {
            EE.preventDefault()
          },
          children: [(0, yE.jsx)(op, {
            controller: mE
          }), (0, yE.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [UE && (0, yE.jsx)(ym.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !UE && (0, yE.jsx)(RE.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const zp = XE.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Qp = XE.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Sp = {
        area: gO,
        imageUrl: zp,
        city: !0
      },
      ip = {
        area: xO,
        imageUrl: Qp,
        city: !1
      };

    function sp(EE) {
      return EE >= 75 ? "face-smile" : EE >= 50 ? "face-diagonal-mouth" : EE >= 25 ? "face-worried" : "face-dizzy"
    }

    function Rp(EE) {
      const mE = Math.round(EE);
      return `${mE>0?"+":""}${mE}%`
    }

    function Bp(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(Iu, null);
      const XE = mE.getMood();
      return XE ? (0, yE.jsx)(eE.g, {
        placement: "statBars",
        children: (0, yE.jsx)(fp, {
          mood: XE
        })
      }) : null
    }

    function fp(EE) {
      let {
        mood: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)(), uE = function(EE) {
        const [, mE] = (0, OE.useState)(0);
        return (0, OE.useEffect)((() => {
          const XE = EE - performance.now();
          if (XE <= 0) return;
          const uE = window.setTimeout((() => {
            mE((EE => EE + 1))
          }), XE);
          return () => {
            window.clearTimeout(uE)
          }
        }), [EE]), EE > performance.now()
      }(mE.restedEndsAt), {
        energy: pE,
        breakEvenEnergy: lE,
        luckPercent: UE
      } = mE, DE = null !== UE && void 0 !== UE ? UE : mE.earningsPercent;
      return (0, yE.jsxs)("div", {
        className: ME()("GreenvilleMoodChip", {
          Exhausted: pE < 25,
          Rested: uE,
          Tired: !uE && pE < lE && pE >= 25,
          Drained: !uE && pE < 25
        }),
        role: "img",
        "aria-label": XE("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(pE)
        }),
        children: [(0, yE.jsx)(ym.d, {
          name: sp(pE),
          className: "GreenvilleMoodChipFace"
        }), uE && (0, yE.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: XE("greenvilleGame:moodRestedGlyph")
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${lE}%`
          },
          children: [(0, yE.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, yE.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,pE))/100})`
              }
            })
          }), (0, yE.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === UE && (0, yE.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, yE.jsx)(AE.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, yE.jsxs)("span", {
          className: ME()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(DE) > 0,
            Negative: Math.round(DE) < 0
          }),
          children: [null !== UE && (0, yE.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: XE("greenvilleGame:luck")
          }), Rp(DE)]
        }), mE.adBoosted && (0, yE.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, yE.jsx)(ym.d, {
            name: "bolt"
          })
        })]
      })
    }

    function Kp(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(Cu, null);
      const XE = mE.getPlace();
      return "hudHome" !== (null === XE || void 0 === XE ? void 0 : XE.kind) || null === XE.runStartedAt ? null : (0, yE.jsx)(eE.g, {
        placement: "topCentre",
        children: (0, yE.jsx)(gp, {
          startedAt: XE.runStartedAt
        })
      })
    }

    function gp(EE) {
      let {
        startedAt: mE
      } = EE;
      const XE = Math.max(0, Math.floor(-(0, tu.e)(mE)));
      return (0, yE.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, yE.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(XE / 60), ":", String(XE % 60).padStart(2, "0")]
        })
      })
    }
    const Wp = "greenvilleSmugglerView",
      xp = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Np extends Pm {
      constructor(EE, mE, XE, uE) {
        super(xp, EE, mE), this.onBought = uE, this.purchases = void 0, this.day = 0, this.select = EE => {
          this.set({
            ...this.getView(),
            selected: EE
          })
        }, this.buy = EE => {
          const mE = this.getView();
          mE.open && this.purchases.isEmpty() && !mE.soldOutSlots.includes(EE) && this.purchases.push([this.day, EE])
        }, this.purchases = new em(((EE, mE) => {
          let [uE, OE] = EE;
          XE(uE, OE, mE)
        }), (() => {}))
      }
      RI(EE) {
        if ("close" === EE[0]) return void this.close();
        const [mE, XE, uE, OE, pE, lE] = EE;
        null !== lE && this.purchases.takeAnswer(lE[0]);
        const UE = this.getView();
        if ("update" === mE && !UE.open) return;
        this.day = XE;
        const DE = uE.findIndex(((EE, mE) => !pE.includes(mE)));
        let qE = "update" === mE ? UE : xp;
        if (null !== lE) {
          const [, EE, mE] = lE;
          qE = {
            statusKey: null === EE ? mE : "greenvilleGame:smugglerBought",
            boughtSlot: EE
          }
        }
        const CE = {
          open: !0,
          deals: uE,
          soldOutSlots: pE,
          selected: UE.open ? UE.selected : Math.max(0, DE),
          rotatesAtMs: Date.now() + OE,
          statusKey: qE.statusKey,
          boughtSlot: qE.boughtSlot
        };
        "open" === mE ? this.show(CE) : this.set(CE), null !== lE && null !== lE[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Fp = XE(64943);
    const wp = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Gp(EE) {
      let {
        deal: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)(), [uE, OE] = mE;
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(Qm, {
          item: uE
        }), OE > 1 && ` ${XE("greenvilleGame:smugglerAmount",{amount:OE})}`]
      })
    }

    function vp(EE, mE) {
      return EE.boughtSlot === mE ? "bought" : EE.soldOutSlots.includes(mE) ? "soldOut" : "forSale"
    }

    function np(EE) {
      let [, , mE, XE] = EE;
      return mE < XE
    }

    function Vp(EE) {
      let {
        state: mE,
        deal: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)(yE.Fragment, {
        children: ["bought" === mE && (0, yE.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: uE("greenvilleGame:smugglerJustBought")
        }), "soldOut" === mE && (0, yE.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: uE("greenvilleGame:smugglerSoldOut")
        }), "forSale" === mE && np(XE) && (0, yE.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, yE.jsx)(ym.d, {
            name: "cloud-fog"
          }), uE("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Yp = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function kp(EE) {
      let {
        view: mE,
        gold: XE,
        controller: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), pE = mE.selected, lE = mE.deals[pE], [UE, , DE, qE] = lE, CE = vp(mE, pE), IE = DE > XE;
      return (0, yE.jsxs)(fm, {
        icon: (0, yE.jsx)(Sm, {
          item: UE
        }),
        name: (0, yE.jsx)(Gp, {
          deal: lE
        }),
        badges: (0, yE.jsx)(Vp, {
          state: CE,
          deal: lE
        }),
        children: [(0, yE.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, yE.jsxs)("div", {
            children: [(0, yE.jsx)("dt", {
              children: OE("greenvilleGame:smugglerPrice")
            }), (0, yE.jsx)("dd", {
              children: (0, yE.jsx)(uX, {
                amount: DE,
                fullAmount: "forSale" === CE ? qE : DE,
                held: "forSale" === CE ? XE : void 0
              })
            })]
          })
        }), (0, yE.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === CE && IE && (0, yE.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: OE("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, yE.jsx)(bm.o, {
            disabled: "forSale" !== CE || IE,
            onClick: () => {
              uE.buy(pE)
            },
            children: OE(Yp[CE])
          })]
        })]
      })
    }

    function rp(EE) {
      var mE;
      let {
        controller: XE
      } = EE;
      const uE = (0, oE.f)(Wp, XE.getView()),
        OE = lm(),
        {
          t: pE
        } = (0, BE.F)(),
        lE = (0, Fp.c)(wp, uE.rotatesAtMs, uE.open);
      return 0 === uE.deals.length ? null : (0, yE.jsxs)(im, {
        open: uE.open,
        onDismiss: XE.dismiss,
        title: pE("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, yE.jsx)(pX, {
          children: (0, yE.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: lE
          })
        }),
        status: {
          speaker: pE("greenvilleGame:smugglerName"),
          line: pE(null !== (mE = uE.statusKey) && void 0 !== mE ? mE : "greenvilleGame:smugglerIntro")
        },
        children: [(0, yE.jsx)(Rm, {
          roomy: !0,
          children: uE.deals.map(((EE, mE) => {
            const [pE, , lE] = EE, UE = vp(uE, mE);
            return (0, yE.jsxs)(Bm, {
              icon: (0, yE.jsx)(Sm, {
                item: pE
              }),
              name: (0, yE.jsx)(Gp, {
                deal: EE
              }),
              selected: mE === uE.selected,
              locked: "soldOut" === UE,
              className: ME()("GreenvilleSmugglerPocket", {
                Bought: "bought" === UE
              }),
              onSelect: () => {
                XE.select(mE)
              },
              children: [(0, yE.jsx)(Vp, {
                state: UE,
                deal: EE
              }), (0, yE.jsx)(uX, {
                amount: lE,
                held: "forSale" === UE ? OE : void 0,
                inTile: !0
              })]
            }, mE)
          }))
        }), (0, yE.jsx)(kp, {
          view: uE,
          gold: OE,
          controller: XE
        })]
      })
    }
    var Zp = XE(12805);
    const dp = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      ap = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function tp(EE) {
      return EE ? `${EE.number}|${EE.street.name}` : ""
    }

    function El(EE) {
      let {
        address: mE,
        large: XE,
        rootRef: uE
      } = EE;
      const pE = function(EE) {
          switch (EE.kind) {
            case "junction":
              return [{
                street: EE.along,
                number: null
              }, {
                street: EE.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: EE.street,
                number: EE.number
              }, null];
            case "street":
              return [{
                street: EE.street,
                number: EE.block
              }, null]
          }
        }(mE),
        lE = XE && "plot" === mE.kind ? mE.neighbourhood : null,
        UE = (0, OE.useRef)(null),
        DE = (0, OE.useRef)(null),
        qE = (0, OE.useRef)(pE),
        IE = (0, OE.useRef)({
          large: XE,
          top: 0,
          height: 0
        }),
        cE = (0, OE.useRef)([]),
        LE = (0, OE.useRef)(null);
      (0, OE.useLayoutEffect)((() => {
        const EE = qE.current;
        if (qE.current = pE, (0, CE.c)()) return;
        const mE = [];
        if (tp(EE[0]) !== tp(pE[0]) && mE.push(UE.current.animate(dp, {
            duration: 180,
            easing: "ease-out"
          })), pE[1] && !EE[1] && mE.push(DE.current.animate(ap, {
            duration: 220,
            easing: "ease-out"
          })), mE.length > 0) {
          for (const EE of cE.current) EE.cancel();
          cE.current = mE
        }
      }), [tp(pE[0]), tp(pE[1])]), (0, OE.useLayoutEffect)((() => {
        var EE;
        const mE = uE.current,
          OE = IE.current;
        IE.current = {
          large: XE,
          top: mE.offsetTop,
          height: mE.offsetHeight
        }, OE.large === XE || 0 === OE.height || 0 === mE.offsetHeight || (0, CE.c)() || (null === (EE = LE.current) || void 0 === EE || EE.cancel(), LE.current = mE.animate([{
          transform: `translateY(${OE.top-mE.offsetTop}px) scale(${OE.height/mE.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [XE, lE, tp(pE[0]), tp(pE[1])]), (0, OE.useEffect)((() => {
        const EE = uE.current,
          mE = new ResizeObserver((() => {
            IE.current = {
              ...IE.current,
              top: EE.offsetTop,
              height: EE.offsetHeight
            }
          }));
        return mE.observe(EE.parentElement), () => {
          var EE;
          mE.disconnect();
          for (const mE of cE.current) mE.cancel();
          null === (EE = LE.current) || void 0 === EE || EE.cancel()
        }
      }), [uE]);
      const [eE, AE] = pE;
      return (0, yE.jsxs)("div", {
        ref: uE,
        className: ME()("GreenvilleNavSign", {
          Large: XE
        }),
        children: [(0, yE.jsxs)(Xm.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== lE && (0, yE.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: lE
          }), (0, yE.jsx)(ml, {
            blade: eE,
            textRef: UE
          })]
        }), AE && (0, yE.jsx)(Xm.e, {
          level: 3,
          ref: DE,
          className: "GreenvilleNavBlade",
          children: (0, yE.jsx)(ml, {
            blade: AE
          })
        })]
      })
    }

    function ml(EE) {
      let {
        blade: mE,
        textRef: XE
      } = EE;
      return (0, yE.jsxs)("span", {
        ref: XE,
        className: "GreenvilleNavBladeText",
        children: [null !== mE.number && (0, yE.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: mE.number
        }), (0, yE.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [mE.street.shortName, " ", (0, yE.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: mE.street.suffix
          })]
        })]
      })
    }
    const Xl = "4rem",
      ul = `translateY(${Xl}) scale(1.4)`,
      Ol = [{
        transform: ul,
        opacity: 0
      }, {
        transform: ul,
        opacity: 1,
        offset: .12
      }, {
        transform: ul,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      pl = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function ll(EE) {
      var mE;
      let {
        controller: XE,
        nav: uE
      } = EE;
      (0, oE.f)(Cu, null), (0, oE.f)(dO, null);
      const {
        t: pE
      } = (0, BE.F)(), lE = (0, PE.c)(), UE = (0, OE.useRef)(null), DE = (0, OE.useRef)(null), qE = (0, OE.useRef)(null), IE = (0, OE.useRef)(null), cE = (0, OE.useRef)(null), LE = (0, OE.useRef)(null), ME = (0, XX.k)("hiddenPlayerNames"), [AE, JE] = (0, OE.useState)(null), {
        top: TE,
        bottom: bE,
        belowToasts: HE
      } = (0, Zp.M)(AE, AE, !1, !0), hE = XE.getPlace(), jE = uE.getAddress(), zE = uE.isInSewers(), QE = hE && function(EE, mE, XE, uE, OE) {
        if (uE) return {
          key: "sewers",
          name: EE("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (mE.kind) {
          case "hudTown":
            return "city" !== mE.place ? {
              key: mE.place,
              name: EE(`greenvilleGame:${mE.place}`),
              eyebrow: null
            } : "tile" === XE.kind ? {
              key: `place|${Su[XE.district]}`,
              name: Su[XE.district],
              eyebrow: null
            } : "outside" === XE.kind ? {
              key: "city|outside",
              name: EE("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const XE = fu(EE, mE.place);
            return {
              key: `place|${XE}`,
              name: XE,
              eyebrow: null
            }
          }
          case "hudHome": {
            const XE = mE.isOwner ? EE("greenvilleGame:placeYourHouse") : EE("greenvilleGame:homePlayersHouse", {
                player: (0, ou.f)(mE.ownerName, OE)
              }),
              uE = `home|${mE.ownerName}|${mE.houseName}`;
            return null === mE.houseName ? {
              key: uE,
              name: XE,
              eyebrow: null
            } : {
              key: uE,
              name: mE.houseName,
              eyebrow: XE
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: EE("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(pE, hE, jE, zE, ME), SE = QE ? QE.key : null;
      (0, OE.useLayoutEffect)((() => {
        var EE, mE, XE, uE;
        if (null === SE) return null === (XE = IE.current) || void 0 === XE || XE.cancel(), void(null === (uE = cE.current) || void 0 === uE || uE.cancel());
        if (UE.current === SE) return;
        if (UE.current = SE, lE) return;
        const OE = (0, CE.c)();
        null === (EE = IE.current) || void 0 === EE || EE.cancel(), IE.current = DE.current.animate(OE ? pl : Ol, {
          duration: OE ? 400 : 2200
        }), null === (mE = cE.current) || void 0 === mE || mE.cancel(), !OE && qE.current && (cE.current = qE.current.animate(function(EE) {
          const mE = `0 calc(${Xl} + ${(1.4-1)*EE}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: mE,
            offset: .12
          }, {
            translate: mE,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(DE.current.offsetHeight), {
          duration: 2200
        }))
      }), [SE]), (0, OE.useLayoutEffect)((() => () => {
        var EE, mE;
        null === (EE = IE.current) || void 0 === EE || EE.cancel(), null === (mE = cE.current) || void 0 === mE || mE.cancel(), eE.q.set(null)
      }), []);
      const iE = AE && bE;
      if ((0, OE.useLayoutEffect)((() => {
          eE.q.set(iE)
        }), [iE]), !hE) return null;
      let sE = "outside" === jE.kind || zE ? null : jE;
      return !QE || "plot" !== jE.kind && "tile" !== jE.kind ? QE && sE && (null === (mE = LE.current) || void 0 === mE ? void 0 : mE.key) === QE.key && (sE = LE.current.address) : LE.current = {
        key: QE.key,
        address: jE
      }, (0, yE.jsxs)("div", {
        ref: JE,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === TE ? void 0 : `${TE}px`,
          "--greenville-toasts-clearance": null === HE ? void 0 : `${HE}px`
        },
        children: [QE && (0, yE.jsx)(Ul, {
          title: QE,
          tagRef: DE,
          job: zE || "hudJob" !== hE.kind ? null : hE,
          home: zE || "hudHome" !== hE.kind ? null : hE,
          sewers: zE
        }), sE && (0, yE.jsx)(El, {
          address: sE,
          large: !QE,
          rootRef: qE
        })]
      })
    }

    function Ul(EE) {
      let {
        title: mE,
        tagRef: XE,
        job: uE,
        home: OE,
        sewers: pE
      } = EE;
      return (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        ref: XE,
        className: ME()("GreenvillePlaceTag", {
          Sewers: pE
        }),
        role: "status",
        children: [null !== mE.eyebrow && (0, yE.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: mE.eyebrow
        }), (0, yE.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: mE.name
        }), uE && (0, yE.jsx)(Dl, {
          job: uE
        }), OE && (0, yE.jsx)(Cl, {
          home: OE
        })]
      })
    }

    function Dl(EE) {
      let {
        job: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)(), {
        level: uE,
        expInto: OE,
        expNeeded: pE
      } = mE, lE = 0 === pE;
      return (0, yE.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, yE.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, yE.jsx)(AE.e, {
            itemName: Ru[mE.job],
            amount: 0
          })
        }), (0, yE.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: XE("greenvilleGame:levelShort", {
            level: uE
          })
        }), (0, yE.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": lE ? 100 : Math.round(OE / pE * 100),
          children: (0, yE.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${lE?1:Math.min(1,OE/pE)})`
            }
          })
        }), !lE && (0, yE.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Em.e)(OE), "/", (0, Em.e)(pE)]
        }), lE && (0, yE.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: XE("greenvilleGame:levelMax")
        }), null !== mE.status && (0, yE.jsx)(ql, {
          status: mE.status
        })]
      })
    }

    function ql(EE) {
      let {
        status: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      switch (mE.kind) {
        case "hudTier":
          return (0, yE.jsxs)("span", {
            className: ME()("GreenvillePlaceChip", {
              Locked: mE.locked
            }),
            children: [mE.locked && (0, yE.jsx)(ym.d, {
              name: "lock"
            }), XE(`greenvilleGame:${mE.tierKey}`)]
          });
        case "hudBay":
          return (0, yE.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [XE("greenvilleGame:demolitionBayObject", {
              material: XE(`greenvilleGame:${mE.materialKey}`),
              object: XE(`greenvilleGame:${mE.objectKey}`)
            }), (0, yE.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, yE.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${mE.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, yE.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: XE("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, yE.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: XE("greenvilleGame:farmGoldenChance", {
              percent: mE.goldenPercent
            })
          })
      }
    }

    function Cl(EE) {
      let {
        home: mE
      } = EE;
      const {
        t: XE
      } = (0, BE.F)();
      return mE.pvp || mE.parkour || !mE.visitorsAllowed ? (0, yE.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [mE.pvp && (0, yE.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: XE("greenvilleGame:houseChipPvp")
        }), mE.parkour && (0, yE.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: XE("greenvilleGame:houseChipParkour")
        }), !mE.visitorsAllowed && (0, yE.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, yE.jsx)(ym.d, {
            name: "lock"
          }), XE("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Il = "greenvilleTutorialView",
      cl = "target",
      Ll = "home",
      Ml = Lm.d + 1e4,
      el = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Al(EE) {
      return null === EE ? "" : "jobs" === EE.kind ? EE.kind : `${EE.owner}|${EE.lineKey}|${EE.action}`
    }
    class Pl {
      constructor(EE, mE, XE, uE, OE) {
        this.markers = EE, this.DI = mE, this.send = XE, this.celebrate = uE, this.nav = OE, this.view = el, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = EE => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: EE
          })
        }, this.skip = EE => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: EE
          })
        }, this.gL = EE => {
          const mE = this.view.picker;
          null === mE || mE.movingIn || EE === this.getLatestHouse() || (this.tries.push(EE), this.set({
            ...this.view,
            picker: {
              ...mE,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const EE = this.view.picker;
          null === EE || EE.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Ml), this.set({
            ...this.view,
            picker: {
              ...EE,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const EE = this.view.picker;
          null !== EE && this.set({
            ...this.view,
            picker: {
              ...EE,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const EE = this.view.picker;
          null !== EE && void 0 !== EE && EE.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...EE,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new em(((EE, mE) => {
          XE({
            tutorialAction: "try",
            tutorialHouse: EE,
            greenvilleHouseTryRequestId: mE
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      RI(EE) {
        switch (EE[0]) {
          case "tutCard": {
            const [, mE, XE, uE, OE, pE, lE, UE, DE] = EE;
            this.setCard({
              kind: "step",
              owner: mE,
              lineKey: XE,
              byDevice: uE,
              count: OE,
              goal: pE,
              action: lE,
              target: UE && {
                x: UE[0],
                y: UE[1],
                z: UE[2],
                labelKey: UE[3]
              },
              skippable: DE
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: EE[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var mE;
            const [, XE, uE, OE] = EE, pE = this.view.picker;
            null !== OE && this.tries.takeAnswer(OE), this.confirmedHouse = uE, this.set({
              ...this.view,
              picker: {
                houses: XE.map((EE => {
                  let [mE, XE, uE] = EE;
                  return {
                    schemName: mE,
                    icon: XE,
                    titleKey: uE
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (mE = null === pE || void 0 === pE ? void 0 : pE.movingIn) && void 0 !== mE && mE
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
            this.celebrate(EE[1], EE[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: EE[1]
            })
        }
      }
      getTarget() {
        const EE = this.view.card;
        return "step" === (null === EE || void 0 === EE ? void 0 : EE.kind) ? EE.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const EE = this.nav.getHomeGate(),
          mE = this.getTarget();
        return null === EE || mE && Math.hypot(mE.x - EE[0], mE.z - EE[1]) < 12 ? null : EE
      }
      frame(EE, mE) {
        if (this.markers.setRender(EE), !this.markers.hasMarkers()) return;
        const XE = this.getTarget();
        XE && this.markers.update(cl, XE.x, XE.y + 1, XE.z, mE);
        const uE = mE && this.getShownHome();
        uE && this.markers.update(Ll, uE[0], 2, uE[1], mE)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(EE) {
        Al(EE) !== Al(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: EE
        });
        const mE = this.getTarget();
        this.nav.setGoal(mE && {
          x: mE.x,
          z: mE.z
        })
      }
      set(EE) {
        this.view = EE, this.DI(EE)
      }
      press(EE) {
        const mE = JSON.stringify(EE);
        this.pressed.has(mE) || (this.pressed.set(mE, setTimeout((() => {
          this.pressed.delete(mE)
        }), 3e3)), this.send(EE))
      }
      forgetPresses() {
        for (const EE of this.pressed.values()) clearTimeout(EE);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var EE;
        return null !== (EE = this.tries.getPending().at(-1)) && void 0 !== EE ? EE : this.confirmedHouse
      }
    }
    const ol = "GreenvilleHousePickerTitle";

    function Jl() {}

    function Tl(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(Il, null);
      const XE = mE.getView().picker;
      return (0, yE.jsx)(zm.b, {
        show: null !== XE,
        forcePointerUnlock: null !== XE,
        close: Jl,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== XE && (0, yE.jsx)(yl, {
          picker: XE,
          controller: mE
        })
      })
    }

    function yl(EE) {
      let {
        picker: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, BE.F)();
      return (0, yE.jsxs)(Xm.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": ol,
        children: [(0, yE.jsx)("h2", {
          id: ol,
          className: "GreenvilleHousePickerTitle",
          children: uE("greenvilleGame:tutPickerTitle")
        }), (0, yE.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: mE.houses.map((EE => {
            let {
              schemName: OE,
              icon: pE,
              titleKey: lE
            } = EE;
            const UE = OE === mE.selected;
            return (0, yE.jsxs)("button", {
              type: "button",
              className: ME()("GreenvilleHousePickerHouse", {
                Selected: UE
              }),
              "aria-pressed": UE,
              disabled: mE.movingIn,
              "data-pad-default-focus": UE || void 0,
              onClick: () => {
                XE.gL(OE)
              },
              children: [(0, yE.jsx)("img", {
                src: `/textures/games/greenville/${pE}`,
                alt: "",
                draggable: !1
              }), (0, yE.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: uE(`greenvilleGame:${lE}`)
              })]
            }, OE)
          }))
        }), (0, yE.jsx)(bm.o, {
          className: "GreenvilleHousePickerMoveIn",
          loading: mE.movingIn,
          onClick: XE.moveIn,
          children: uE("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var bl = XE(64591),
      Hl = XE(2200),
      hl = XE(3026),
      jl = XE(6644);

    function zl(EE, mE, XE, uE, pE) {
      const lE = pE ? null : uE,
        {
          isTouchScreen: UE
        } = (0, sE.m)(["isTouchScreen"]),
        DE = (0, PE.c)(),
        qE = (0, OE.useRef)(1 / 0),
        CE = mE => () => performance.now() >= qE.current && !(0, Hl.v)() && null === EE.getView().picker && (mE(), !0),
        IE = !UE && !DE && (null !== XE || null !== lE),
        cE = (0, jl.e)("hudCard", IE ? {
          yes: XE && CE(XE),
          no: lE && CE(lE)
        } : null);
      return (0, OE.useLayoutEffect)((() => {
        qE.current = cE ? performance.now() + hl.w : 1 / 0
      }), [cE, mE]), cE
    }

    function Ql(EE) {
      let {
        keyCode: mE
      } = EE;
      return (0, yE.jsx)(RE.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: mE,
        padHidesKey: !0
      })
    }
    const Sl = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      il = new Pu.b;

    function sl() {
      const [EE, mE] = (0, OE.useState)(null);
      return (0, OE.useLayoutEffect)((() => EE ? il.claim(EE) : void 0), [EE]), (0, yE.jsx)("div", {
        ref: mE,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Rl(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(Il, null);
      const XE = (0, Au.q)(eu.r),
        uE = (0, eE.t)("topCentre"),
        pE = (0, Pu.d)(il),
        lE = XE ? pE : uE,
        [UE] = (0, OE.useState)((() => {
          const EE = document.createElement("div");
          return EE.style.display = "contents", EE
        }));
      (0, OE.useLayoutEffect)((() => {
        if (lE) return lE.append(UE), () => {
          UE.remove()
        }
      }), [lE, UE]);
      const DE = mE.getView().card;
      return lE && (0, iE.createPortal)((0, yE.jsxs)(yE.Fragment, {
        children: ["step" === (null === DE || void 0 === DE ? void 0 : DE.kind) && (0, yE.jsx)(Bl, {
          card: DE,
          controller: mE,
          wide: !XE
        }), "jobs" === (null === DE || void 0 === DE ? void 0 : DE.kind) && (0, yE.jsx)(fl, {
          card: DE,
          controller: mE,
          wide: !XE
        })]
      }), UE)
    }

    function Bl(EE) {
      let {
        card: mE,
        controller: XE,
        wide: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), {
        isTouchScreen: pE
      } = (0, sE.m)(["isTouchScreen"]), lE = OE(`greenvilleGame:${mE.lineKey}${mE.byDevice&&pE?"Touch":""}`, {
        count: (0, Em.e)(mE.count),
        goal: (0, Em.e)(mE.goal),
        target: mE.target && OE(mE.target.labelKey)
      }), UE = mE.goal > 0, DE = mE.skippable ? () => {
        XE.skip(mE.owner)
      } : null, qE = gl(), CE = zl(XE, Al(mE), "go" === mE.action ? XE.go : null, DE, qE.compact), IE = "go" === mE.action && (0, yE.jsxs)(bm.o, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: XE.go,
        children: [OE("greenvilleGame:tutGo"), CE && (0, yE.jsx)(Ql, {
          keyCode: "KeyY"
        })]
      });
      return (0, yE.jsx)(Wl, {
        wide: uE,
        fold: qE,
        heading: (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: lE
          }), UE && (0, yE.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Em.e)(Math.min(mE.count, mE.goal)), "/", (0, Em.e)(mE.goal)]
          })]
        }),
        compactAction: IE,
        body: UE && (0, yE.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, yE.jsx)("span", {
            style: {
              width: `${Math.min(100,100*mE.count/mE.goal)}%`
            }
          })
        }),
        actions: (IE || DE) && (0, yE.jsxs)(yE.Fragment, {
          children: [IE, DE && (0, yE.jsx)(Kl, {
            owner: mE.owner,
            skip: DE,
            showKey: CE
          })]
        })
      })
    }

    function fl(EE) {
      let {
        card: mE,
        controller: XE,
        wide: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)(), pE = () => {
        XE.skip("guide")
      }, lE = gl(), UE = zl(XE, Al(mE), null, pE, lE.compact);
      return (0, yE.jsx)(Wl, {
        wide: uE,
        fold: lE,
        jobs: !0,
        heading: (0, yE.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: OE("greenvilleGame:tutJobsTitle")
        }),
        body: (0, yE.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: mE.places.map((EE => (0, yE.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, yE.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, yE.jsx)(AE.e, {
                itemName: Ru[Sl[EE]],
                amount: 0
              })
            }), (0, yE.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: fu(OE, EE)
            }), (0, yE.jsx)(bm.o, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                XE.goTo(EE)
              },
              children: OE("greenvilleGame:tutGo")
            })]
          }, EE)))
        }),
        actions: (0, yE.jsx)(Kl, {
          owner: "guide",
          skip: pE,
          showKey: UE
        })
      })
    }

    function Kl(EE) {
      let {
        owner: mE,
        skip: XE,
        showKey: uE
      } = EE;
      const {
        t: OE
      } = (0, BE.F)();
      return (0, yE.jsxs)(bm.j, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: XE,
        children: [OE("guide" === mE ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), uE && (0, yE.jsx)(Ql, {
          keyCode: "KeyX"
        })]
      })
    }

    function gl() {
      const EE = (0, bl.e)(),
        [mE, XE] = (0, OE.useState)(!1);
      return {
        phone: EE,
        expanded: mE,
        setExpanded: XE,
        compact: EE && !mE
      }
    }

    function Wl(EE) {
      let {
        wide: mE,
        fold: {
          phone: XE,
          expanded: uE,
          setExpanded: OE,
          compact: pE
        },
        jobs: lE = !1,
        heading: UE,
        compactAction: DE,
        body: qE,
        actions: CE
      } = EE;
      return (0, yE.jsxs)(Xm.e, {
        level: 3,
        surface: "hud",
        className: ME()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: mE,
          Jobs: lE,
          Compact: pE
        }),
        children: [(0, yE.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, yE.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [XE && (0, yE.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": uE,
              ...(0, hp.c)((() => {
                OE(!uE)
              }), "pointerup"),
              children: [UE, (0, yE.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: uE ? "\u25b4" : "\u25be"
              })]
            }), !XE && UE, pE && DE]
          }), !pE && qE]
        }), !pE && CE && (0, yE.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: CE
        })]
      })
    }

    function xl(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(Il, null), (0, oE.f)(aO, null);
      const {
        isTouchScreen: XE
      } = (0, sE.m)(["isTouchScreen"]), {
        t: uE
      } = (0, BE.F)(), OE = mE.getTarget(), pE = mE.getShownHome();
      return null === OE && null === pE ? null : (0, yE.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== OE && (0, yE.jsx)(AO, {
          bind: mE.markers.bindMarker(cl),
          look: "house",
          label: uE(OE.labelKey),
          extra: XE && (0, yE.jsx)(ym.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, yE.jsx)(ym.d, {
            name: "flag"
          })
        }), null !== pE && (0, yE.jsx)(AO, {
          bind: mE.markers.bindMarker(Ll),
          look: "house",
          label: uE("greenvilleGame:tutMarkHome"),
          children: (0, yE.jsx)(ym.d, {
            name: "house"
          })
        })]
      })
    }
    var Nl = XE(64945),
      Fl = XE(64951);
    class wl {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.muffle = XE, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), EE.preloadSounds(["thunderRain"])
      }
      strike(EE, mE, XE) {
        const uE = this.api.getCameraPosition(),
          OE = Math.hypot(uE[0] - EE, uE[2] - mE);
        if (OE > 160) return;
        if ("underground" !== this.muffle()) {
          var pE;
          const EE = .55 * (1 - .6 * OE / 160) * (XE ? .35 : 1);
          null === (pE = this.flashAnimation) || void 0 === pE || pE.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: EE,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const lE = setTimeout((() => {
          this.thunders.delete(lE), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - OE / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), OE / 60 * 1e3);
        this.thunders.add(lE)
      }
      dispose() {
        var EE;
        null === (EE = this.flashAnimation) || void 0 === EE || EE.cancel(), this.flash.remove();
        for (const mE of this.thunders) clearTimeout(mE);
        this.thunders.clear()
      }
    }
    const Gl = {
        rain: {
          style: Fl.d,
          rate: .6
        },
        storm: {
          style: Fl.d,
          rate: 1
        },
        snow: {
          style: {
            ...Fl.h,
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
      vl = "greenvilleWeatherView";
    class nl {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.name = XE, this.sound = null, EE.preloadSounds([XE])
      }
      set(EE, mE) {
        0 === EE ? this.stop() : this.sound ? this.sound.setRelativeVolume(EE).setMuffle(mE) : this.sound = this.api.playSound(this.localPlayerId, this.name, EE, 1, void 0, !0).setMuffle(mE)
      }
      stop() {
        var EE;
        null === (EE = this.sound) || void 0 === EE || EE.stop(), this.sound = null
      }
    }
    class Vl {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.publishWeather = XE, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new wl(EE, mE, (() => this.muffle())), this.rain = new nl(EE, mE, "rainLoop"), this.roofPatter = new nl(EE, mE, "rainOnRoofLoop"), EE.prepareSoundMuffle("underground")
      }
      RI(EE) {
        if ("weather" === EE[0]) this.weather = EE[1], this.publishWeather(this.weather);
        else if ("lightning" === EE[0]) {
          var mE, XE;
          this.lightning.strike(EE[1], EE[2], null !== (mE = null === (XE = this.precipitation) || void 0 === XE ? void 0 : XE.isRoofed()) && void 0 !== mE && mE)
        } else this.inCabin = EE[1]
      }
      getWeather() {
        return this.weather
      }
      frame(EE, mE) {
        this.inSewers = mE;
        const XE = performance.now(),
          uE = 0 === this.lastMs ? 0 : Math.min(XE - this.lastMs, 250);
        if (this.lastMs = XE, this.shown !== this.weather && 0 === this.strength) {
          var OE, pE;
          this.shown = this.weather;
          const EE = null === (OE = Gl[this.shown]) || void 0 === OE ? void 0 : OE.style;
          var lE;
          if (EE && EE !== (null === (pE = this.precipitation) || void 0 === pE ? void 0 : pE.style)) null === (lE = this.precipitation) || void 0 === lE || lE.dispose(), this.precipitation = new Nl.c(this.api, EE)
        }
        const UE = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = UE > this.strength ? Math.min(UE, this.strength + uE / 2e4) : Math.max(UE, this.strength - uE / 2e4);
        const DE = Gl[this.shown];
        DE && this.precipitation.onAfterRender(EE, this.strength * DE.rate);
        const qE = (null === DE || void 0 === DE ? void 0 : DE.style) === Fl.d ? this.strength * DE.rate : 0;
        this.rain.set(.35 * qE, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * qE : 0, null)
      }
      dispose() {
        var EE;
        null === (EE = this.precipitation) || void 0 === EE || EE.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Yl = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      kl = {
        clear: Yl,
        rain: {
          ...Yl,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Yl,
          deliveryGold: 1.5
        },
        snow: {
          ...Yl,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Yl,
          smugglerPrice: .75
        }
      },
      rl = {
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

    function Zl(EE) {
      let {
        controller: mE
      } = EE;
      (0, oE.f)(vl, null);
      const {
        t: XE
      } = (0, BE.F)(), uE = mE ? mE.getWeather() : "clear";
      if ("clear" === uE) return null;
      const {
        modifier: OE,
        icon: pE,
        nameKey: lE,
        perkKey: UE,
        perk: DE
      } = rl[uE], qE = XE(UE, {
        percent: Math.round(100 * Math.abs(kl[uE][DE] - 1))
      });
      return (0, yE.jsx)(eE.g, {
        placement: "statBars",
        children: (0, yE.jsxs)("div", {
          className: ME()("GreenvilleWeatherChip", OE),
          role: "img",
          "aria-label": `${XE(lE)}: ${qE}`,
          children: [(0, yE.jsx)(ym.d, {
            name: pE,
            className: "GreenvilleWeatherChipIcon"
          }), (0, yE.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: qE
          })]
        })
      })
    }
    const dl = function(EE, mE, XE, uE) {
      let CE, {
        localPlayerId: LE
      } = uE;
      const ME = new wu((EE => {
          pE.n.DI(Fu, EE)
        })),
        eE = new cE((EE => {
          pE.n.DI(IE, EE)
        }), ME.holdFor),
        AE = {
          onGain: () => {
            CE.playSound(LE, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (EE, mE) => {
            CE.playSound(LE, "pickUp", .3, 1 + .5 * EE / Math.max(1, mE - 1))
          }
        },
        PE = [],
        oE = {
          open: EE => {
            for (const mE of PE) mE !== EE && mE.onMenuClosed();
            (0, DE.E)()
          },
          close: DE.q,
          dismiss: DE.r
        },
        JE = new bX((EE => {
          pE.n.DI(TX, EE)
        }), oE, ((EE, mE) => {
          CE.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: EE,
            greenvilleOreSellRequestId: mE
          })
        })),
        TE = new Tm((EE => {
          pE.n.DI(om, EE)
        }), oE, ((EE, mE) => {
          CE.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: EE,
            greenvilleDemolitionPickRequestId: mE
          })
        })),
        yE = new Gm((EE => {
          pE.n.DI(Fm, EE)
        }), oE, ((EE, mE) => {
          CE.sendMessageToServer("greenvilleGaragePick", {
            garageCar: EE,
            greenvilleGaragePickRequestId: mE
          })
        })),
        bE = new au((EE => {
          pE.n.DI(ru, EE)
        })),
        HE = new cu((EE => {
          pE.n.DI(Cu, EE)
        }), (EE => {
          pE.n.DI(Iu, EE)
        })),
        hE = new mp(function(EE) {
          return "profIsland" === EE ? ip : Sp
        }(XE), (EE => {
          pE.n.DI(dO, EE)
        }), (EE => {
          pE.n.DI(aO, EE)
        }), (EE => {
          pE.n.DI(tO, EE)
        })),
        jE = new bO((EE => {
          pE.n.DI(TO, EE)
        }), oE, hE);
      let zE = null,
        QE = null,
        SE = null,
        iE = null;
      const sE = new EX((EE => {
          pE.n.DI(am, EE)
        }), (EE => {
          pE.n.DI(tm, EE)
        }), oE, (EE => {
          CE.sendMessageToServer("greenvilleLumberAction", EE)
        })),
        RE = new GX((EE => {
          pE.n.DI(NX, EE)
        }), (EE => {
          pE.n.DI(FX, EE)
        }), oE, (EE => {
          CE.sendMessageToServer("greenvilleFarmAction", EE)
        })),
        BE = new Np((EE => {
          pE.n.DI(Wp, EE)
        }), oE, ((EE, mE, XE) => {
          CE.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: EE,
            smugglerSlot: mE,
            greenvilleSmuggleRequestId: XE
          })
        }), (() => {
          (0, lE.c)(CE, LE)
        }));
      PE.push(JE, TE, yE, sE, RE, BE, jE);
      let fE = null,
        KE = null,
        gE = null;
      return {
        onCreate: EE => {
          CE = EE, hE.start(EE), zE = new JO(bE), QE = new IO(EE, bE), iE = XE ? null : new Vl(EE, LE, (EE => {
            pE.n.DI(vl, EE)
          })), SE = new Pl(new qE.c(oO, "greenvilleGame:marketDistance"), (EE => {
            pE.n.DI(Il, EE)
          }), (mE => {
            EE.sendMessageToServer("greenvilleTutorialAction", mE)
          }), ME.celebrate, hE), fE = (0, DE.P)((0, OE.createElement)(OE.Fragment, null, (0, OE.createElement)(ll, {
            controller: HE,
            nav: hE
          }), (0, OE.createElement)(ZE, {
            controller: eE
          }), (0, OE.createElement)(Vu, {
            controller: ME
          }), (0, OE.createElement)(MO, {
            market: bE,
            markers: zE
          }), (0, OE.createElement)(xl, {
            controller: SE
          }), (0, OE.createElement)(Tl, {
            controller: SE
          }), (0, OE.createElement)(mO, {
            controller: bE
          }), (0, OE.createElement)(Rl, {
            controller: SE
          }), (0, OE.createElement)(Bp, {
            controller: HE
          }), (0, OE.createElement)(Zl, {
            controller: iE
          }), (0, OE.createElement)(Ku, {
            controller: HE
          }, (0, OE.createElement)(sl), (0, OE.createElement)(jp, {
            controller: hE,
            onOpen: jE.open
          }), (0, OE.createElement)(Cm, {
            sounds: AE
          }), (0, OE.createElement)(qu, {
            controller: RE
          }), (0, OE.createElement)(uO, {
            controller: bE
          }), (0, OE.createElement)(JX, {
            controller: sE
          })), (0, OE.createElement)(Kp, {
            controller: HE
          })), {
            content: (0, OE.createElement)(OE.Fragment, null, (0, OE.createElement)(zX, {
              controller: JE
            }), (0, OE.createElement)(Nm, {
              controller: TE
            }), (0, OE.createElement)(Ym, {
              controller: yE
            }), (0, OE.createElement)(oX, {
              controller: sE
            }), (0, OE.createElement)(Uu, {
              controller: RE
            }), (0, OE.createElement)(rp, {
              controller: BE
            }), (0, OE.createElement)(bp, {
              controller: jE,
              nav: hE
            })),
            onClose: () => {
              for (const EE of PE) EE.onMenuClosed()
            }
          }), KE = (0, DE.L)(jE.open), gE = (0, UE.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: jE.open
          })
        },
        onClose: () => {
          var EE;
          fE(), KE(), gE(), hE.dispose(), ME.dispose(), eE.dispose(), JE.dropPresses(), TE.dropPresses(), yE.dropPresses(), zE.waypoints.dispose(), QE.dispose(), sE.dropPresses(), RE.dropPresses(), SE.dispose(), BE.dropPresses(), null === (EE = iE) || void 0 === EE || EE.dispose()
        },
        onAfterRender: (EE, mE) => {
          var XE;
          const uE = CE.getPositionView(LE);
          zE.frame(mE, uE), QE.frame(), SE.frame(mE, uE), hE.frame(mE, uE, CE.isLocalPlayerInVehicle()), null === (XE = iE) || void 0 === XE || XE.frame(mE.cameraPosition, hE.isInSewers())
        },
        onReceivedMessageFromServer: (EE, mE) => {
          "greenvilleBackpack" === EE ? eE.RI(mE) : "greenvilleOreBuyer" === EE ? JE.RI(mE) : "greenvilleLumberMill" === EE ? sE.RI(mE) : "greenvilleDemolition" === EE ? TE.RI(mE) : "greenvilleGarage" === EE ? yE.RI(mE) : "greenvilleFarmBoard" === EE ? RE.RI(mE) : "greenvilleSmuggler" === EE ? BE.RI(mE) : "greenvilleMarket" === EE ? bE.RI(mE) : "greenvilleHud" === EE ? HE.RI(mE) : "greenvilleLevelUp" === EE ? ME.RI(mE) : "greenvillePlots" === EE ? hE.RI(mE) : "greenvilleMapMarkers" === EE ? hE.receiveMarkers(mE) : "greenvilleTutorial" === EE ? SE.RI(mE) : "greenvilleWeather" === EE && iE.RI(mE)
        }
      }
    }
  },
  64873: (EE, mE, XE) => {
    function uE(EE) {
      return document.querySelector(`.HotBar [data-inven-idx="${EE}"]`)
    }
    XE.d(mE, {
      e: () => uE
    })
  },
  64591: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      e: () => UE,
      h: () => lE
    });
    var uE = XE(1194);
    const OE = "(max-height: 420px), (max-width: 650px)";

    function pE() {
      return (0, uE.b)(OE)
    }

    function lE(EE) {
      return (0, uE.i)(OE, EE)
    }

    function UE() {
      return (0, uE.f)(OE)
    }
  },
  64599: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE
    });
    const uE = new WeakMap;

    function OE(EE) {
      let mE = uE.get(EE);
      return mE || (mE = {
        hidden: EE.hidden,
        x: NaN,
        y: NaN
      }, uE.set(EE, mE)), mE
    }

    function pE(EE, mE) {
      const XE = OE(EE);
      XE.hidden !== mE && (XE.hidden = mE, EE.hidden = mE)
    }

    function lE(EE, mE, XE) {
      const uE = OE(EE);
      uE.x === mE && uE.y === XE || (uE.x = mE, uE.y = XE, EE.style.translate = `${mE}vw ${XE}vh`)
    }
  },
  42857: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => lE
    });
    var uE = XE(9704);
    const OE = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      pE = [150, 150, 150],
      lE = -2147483648;
    class UE {
      constructor(EE) {
        this.averages = EE, this.byId = new Map
      }
      get(EE) {
        var mE, XE, lE, UE, DE;
        const qE = this.byId.get(EE);
        if (void 0 !== qE) return qE;
        const CE = null !== (mE = null === (XE = uE.f[EE]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : "",
          IE = CE.split("|")[0],
          cE = null !== (lE = this.averages[CE]) && void 0 !== lE ? lE : this.averages[IE],
          LE = null !== (UE = null !== (DE = null === cE || void 0 === cE ? void 0 : cE[0]) && void 0 !== DE ? DE : OE[IE]) && void 0 !== UE ? UE : 0 === (null === cE || void 0 === cE ? void 0 : cE.length) ? null : pE;
        return this.byId.set(EE, LE), LE
      }
      getDrawnIds() {
        const EE = new Uint8Array(65536);
        for (let mE = 1; mE < 65536; mE++) void 0 !== uE.f[mE] && null !== this.get(mE) && (EE[mE] = 1);
        return EE
      }
      drawPixel(EE, mE, XE, uE, OE, pE) {
        const UE = function(EE, mE, XE) {
            const uE = EE - mE + (EE - XE);
            return Math.max(.65, Math.min(1.2, .97 + .055 * uE))
          }(uE, OE === lE ? uE : OE, pE === lE ? uE : pE),
          DE = this.get(XE);
        EE[mE] = DE[0] * UE, EE[mE + 1] = DE[1] * UE, EE[mE + 2] = DE[2] * UE, EE[mE + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);