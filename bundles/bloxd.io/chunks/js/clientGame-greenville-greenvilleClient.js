export const id = 22;
export const ids = [22];
export const modules = {
  43139: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => mD,
      i: () => kD
    });
    var cD = aD(70);

    function mD(DD) {
      return vD(DD, nD)
    }

    function kD(DD) {
      return vD(DD, sD)
    }

    function TD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function vD(DD, ED) {
      const [, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if (0 === DD) return;
        const cD = window.setInterval((() => {
          const cD = ED(DD);
          aD((ED => (null === ED || void 0 === ED ? void 0 : ED.endsAt) === DD && ED.value === cD ? ED : {
            endsAt: DD,
            value: cD
          }))
        }), 250);
        return () => {
          window.clearInterval(cD)
        }
      }), [DD, ED]), ED(DD)
    }

    function nD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function sD(DD) {
      return Math.max(0, Math.ceil(nD(DD)))
    }
  },
  43161: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    const cD = [{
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

    function mD(DD, ED, aD) {
      const mD = Math.abs(DD - ED),
        kD = Date.now() - aD;
      for (const TD of cD)
        if (DD < TD.maxDist) return mD >= TD.hardUpdateDist || kD > TD.timeBetweenSoftChecks && mD >= TD.softUpdateDist;
      return !1
    }
  },
  44046: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(44052);
    async function mD() {
      const {
        averageColors: DD
      } = await aD.e(9).then((() => aD(40331)));
      return new cD.b(DD)
    }
  },
  66614: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    var cD = aD(43161),
      mD = aD(1522),
      kD = aD(1559),
      TD = aD(66401),
      vD = aD(66619);
    class nD {
      constructor(DD, ED) {
        var aD;
        this.classes = DD, this.distanceKey = ED, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.ZC = !1, this.cW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.cW), null === (aD = window.visualViewport) || void 0 === aD || aD.addEventListener("resize", this.cW)
      }
      bindMarker(DD) {
        const ED = this.refs.get(DD);
        if (ED) return ED;
        const aD = ED => {
          var cD;
          null === (cD = this.markers.get(DD)) || void 0 === cD || cD.stopObserving(), this.markers.delete(DD), ED && !this.ZC ? (this.markers.set(DD, this.mount(ED)), this.refs.set(DD, aD)) : this.refs.delete(DD)
        };
        return this.refs.set(DD, aD), aD
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(DD) {
        this.render = DD
      }
      update(DD, ED, aD, cD, mD) {
        const kD = this.markers.get(DD);
        kD && (kD.target ??= [0, 0, 0], kD.target[0] = ED, kD.target[1] = aD, kD.target[2] = cD, this.place(kD), this.PD(kD, mD && Math.hypot(ED - mD[0], aD - mD[1], cD - mD[2])))
      }
      toggleClass(DD, ED, aD) {
        var cD;
        null === (cD = this.markers.get(DD)) || void 0 === cD || cD.root.classList.toggle(ED, aD)
      }
      dispose() {
        var DD;
        this.ZC = !0, window.removeEventListener("resize", this.cW), null === (DD = window.visualViewport) || void 0 === DD || DD.removeEventListener("resize", this.cW);
        for (const ED of this.markers.values()) ED.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(DD) {
        const {
          render: ED,
          viewport: aD
        } = this;
        if (!ED || !DD.target) return;
        const cD = (50 - ED.screenBandPct.y) / 100 * aD.height,
          mD = {
            x: DD.halfSize.width + 8,
            top: DD.halfSize.height + 8,
            bottom: DD.halfSize.height + DD.labelsBelow + cD
          },
          kD = ED.projectWorldPosToViewport(DD.target),
          nD = null !== kD && void 0 !== kD ? kD : ED.projectWorldPosToScreenPos(DD.target),
          sD = (0, vD.c)({
            x: nD.x,
            y: nD.y,
            text: kD
          }, mD, aD);
        (0, TD.c)(DD.root, Math.round(100 * sD.x) / 100, Math.round(100 * sD.y) / 100)
      }
      PD(DD, ED) {
        if (null === ED) return void(null !== DD.metres && (DD.metres = null, DD.distance.textContent = ""));
        const aD = Date.now();
        (null === DD.metres || (0, cD.c)(ED, DD.metres, DD.metresShownAt)) && (DD.metres = Math.round(ED), DD.metresShownAt = aD, DD.distance.textContent = (0, mD.z)(kD.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(DD.metres)
        }))
      }
      mount(DD) {
        const ED = {
            root: DD,
            distance: DD.querySelector(`.${this.classes.distance}`),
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
          aD = DD.querySelector(`.${this.classes.labels}`),
          cD = new ResizeObserver((() => {
            ED.halfSize = {
              width: Math.max(DD.offsetWidth, aD.offsetWidth) / 2,
              height: DD.offsetHeight / 2
            }, ED.labelsBelow = aD.offsetTop + aD.offsetHeight - DD.offsetHeight, this.place(ED)
          }));
        return cD.observe(DD, {
          box: "border-box"
        }), cD.observe(aD, {
          box: "border-box"
        }), ED.stopObserving = () => {
          cD.disconnect()
        }, ED
      }
    }
  },
  66229: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      g: () => TD,
      h: () => vD,
      j: () => sD,
      m: () => uD,
      q: () => yD,
      s: () => ID
    });
    const cD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      mD = [0, 1, 2, 0, 2, 3],
      kD = [4, 5];

    function TD(DD, ED, aD, cD, mD) {
      for (let TD = 0; TD < 6; TD++) kD.includes(TD) === mD && SD(DD, ED, aD, cD, TD)
    }

    function vD(DD, ED, aD, cD) {
      for (let mD = 0; mD < 6; mD++) SD(DD, ED, aD, cD, mD)
    }

    function nD(DD, ED, aD, cD, mD) {
      for (let kD = 0; kD < 3; kD++) {
        const [TD, nD] = [(kD + 1) % 3, (kD + 2) % 3];
        for (const sD of [-1, 1])
          for (const ID of [-1, 1]) {
            const uD = [aD[0], aD[1], aD[2]];
            uD[TD] += sD * cD[TD] / 2, uD[nD] += ID * cD[nD] / 2;
            const yD = [mD, mD, mD];
            yD[kD] = cD[kD] + mD, vD(DD, ED, uD, yD)
          }
      }
    }

    function sD(DD, ED, aD, kD, TD) {
      for (let vD = 0; vD < 6; vD++)
        for (const nD of [0, 1]) {
          const [sD, ID, uD] = [nD + 2, nD + 1, (nD + 3) % 4], yD = DD.length / 3;
          for (const [ED, mD] of [
              [nD, ID],
              [sD, ID],
              [sD, uD],
              [nD, uD]
            ])
            for (let nD = 0; nD < 3; nD++) {
              const sD = cD[3 * (4 * vD + ED) + nD],
                ID = cD[3 * (4 * vD + mD) + nD];
              DD.push((sD + (ID - sD) * TD) * kD / 2 + aD[nD])
            }
          for (const DD of mD) ED.push(yD + DD)
        }
    }

    function ID(DD, ED, aD) {
      const cD = [ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2]],
        mD = [(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2],
        kD = [];
      for (let TD = 0; TD < 3; TD++) {
        const vD = (TD + 1) % 3,
          nD = (TD + 2) % 3;
        for (const sD of [DD[vD], ED[vD]])
          for (const ID of [DD[nD], ED[nD]]) {
            const DD = [0, 0, 0],
              ED = [aD, aD, aD];
            DD[TD] = mD[TD], ED[TD] = cD[TD] + aD, DD[vD] = sD, DD[nD] = ID, kD.push([DD, ED])
          }
      }
      return kD
    }

    function uD(DD, ED, aD) {
      const cD = ED[0][0],
        mD = [],
        kD = [];
      for (const [TD, nD] of ED) vD(mD, kD, [TD[0] - cD[0], TD[1] - cD[1], TD[2] - cD[2]], nD);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function yD(DD, ED, aD, cD) {
      const mD = [],
        kD = [];
      for (const [TD, nD, sD, ID, uD, yD] of ED) vD(mD, kD, [ID + .5, uD + .5, yD + .5], [TD, nD, sD]);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function SD(DD, ED, aD, kD, TD) {
      let [vD, nD, sD] = aD, [ID, uD, yD] = kD;
      const SD = DD.length / 3;
      for (let mD = 4 * TD; mD < 4 * TD + 4; mD++) DD.push(cD[3 * mD] * ID / 2 + vD, cD[3 * mD + 1] * uD / 2 + nD, cD[3 * mD + 2] * yD / 2 + sD);
      for (const cD of mD) ED.push(SD + cD)
    }
  },
  66380: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => vD
    });
    var cD = aD(148),
      mD = aD(40103),
      kD = aD(6974);

    function TD(DD) {
      const ED = (0, kD.d)(DD);
      return (0, cD.Jb)(DD, void 0 === ED ? void 0 : (0, mD.displayNameOf)(ED))
    }

    function vD(DD, ED) {
      return DD(TD(ED))
    }
  },
  66636: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => OT
    });
    const cD = ["market", "demolition", "mining", "woodcutting", "farming"];
    var mD = aD(70),
      kD = aD(28),
      TD = aD(66643),
      vD = aD(5e3),
      nD = aD(4997),
      sD = aD(66614),
      ID = aD(3836);
    const uD = "greenvilleBackpackView";
    class yD {
      constructor(DD, ED) {
        this.Ou = DD, this.onCentredBurst = ED, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Wy(DD) {
        if ("hide" === DD[0]) this.view = null;
        else if ("show" === DD[0]) {
          var ED, aD;
          const [, cD, mD, kD, TD] = DD;
          this.view = {
            bag: cD,
            capacity: mD,
            shardsPerItem: kD,
            pile: TD.flatMap((DD => {
              let [ED, aD] = DD;
              return Array(aD).fill(ED)
            })),
            total: TD.reduce(((DD, ED) => {
              let [, aD] = ED;
              return DD + aD
            }), 0),
            contents: TD,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (ED = null === (aD = this.view) || void 0 === aD ? void 0 : aD.unload) && void 0 !== ED ? ED : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${DD[0]} with no backpack shown`);
          if ("unload" === DD[0]) {
            const ED = this.view.total >= this.view.capacity && !(0, ID.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: DD[1],
                bursting: ED
              }
            }, ED && this.startBurst()
          } else {
            var cD, mD;
            const ED = DD[1],
              aD = this.view.contents.find((DD => {
                let [aD] = DD;
                return aD === ED
              })),
              kD = this.view.contents.filter((DD => {
                let [aD] = DD;
                return aD !== ED
              })),
              TD = null !== (cD = null === aD || void 0 === aD ? void 0 : aD[1]) && void 0 !== cD ? cD : 0,
              vD = null !== (mD = null === aD || void 0 === aD ? void 0 : aD[2]) && void 0 !== mD ? mD : 0;
            "shard" === DD[0] ? this.view = {
              ...this.view,
              contents: [...kD, [ED, TD, vD + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...kD, [ED, TD + 1, 0]],
              pile: [...this.view.pile, ED],
              arrival: {
                item: ED,
                token: ++this.arrivalToken,
                fromShards: vD > 0
              }
            }
          }
        }
        this.Ou(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var DD;
          this.burstTimer = null;
          const ED = null === (DD = this.view) || void 0 === DD ? void 0 : DD.unload;
          ED && (this.view = {
            ...this.view,
            unload: {
              ...ED,
              bursting: !1
            }
          }, this.Ou(this.view))
        }), 900)
      }
    }
    var SD = aD(1399),
      CD = aD.n(SD),
      FD = aD(43128),
      jD = aD(2915),
      VD = aD(6175),
      eD = aD(2e3);
    const bD = aD.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const WD = aD.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var wD = aD(1435);
    const MD = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: bD,
          front: WD
        }
      },
      AD = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      PD = (0, mD.forwardRef)((function(DD, ED) {
        let {
          bag: aD,
          contents: cD,
          pile: mD,
          capacity: kD,
          full: TD,
          children: vD
        } = DD;
        const nD = MD[aD];
        return (0, wD.jsxs)("div", {
          ref: ED,
          className: CD()("GreenvilleBackpackBag", nD.className, {
            Full: TD
          }),
          children: [vD, (0, wD.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: nD.back,
            alt: "",
            draggable: !1
          }), "rucksack" === aD && (0, wD.jsx)(GD, {
            contents: cD,
            capacity: kD
          }), "basket" === aD && (0, wD.jsx)(tD, {
            pile: mD
          }), null !== nD.front && (0, wD.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: nD.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function ND() {
      for (const {
          back: DD,
          front: ED
        }
        of Object.values(MD))
        for (const aD of null === ED ? [DD] : [DD, ED]) {
          const DD = new Image;
          DD.src = aD, DD.decode().catch((DD => {
            console.error("[greenville] bag art failed to load", aD, DD)
          }))
        }
    }

    function GD(DD) {
      let {
        contents: ED,
        capacity: aD
      } = DD;
      const cD = [...ED].sort(((DD, ED) => {
        let [aD] = DD, [cD] = ED;
        return aD.localeCompare(cD)
      }));
      let mD = 0;
      return (0, wD.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: cD.map((DD => {
          let [ED, cD] = DD;
          const kD = Math.min(1 - mD, cD / aD),
            TD = (0, wD.jsx)(KD, {
              item: ED,
              below: mD,
              share: kD
            }, ED);
          return mD += kD, TD
        }))
      })
    }

    function tD(DD) {
      let {
        pile: ED
      } = DD;
      return (0, wD.jsx)(wD.Fragment, {
        children: ED.map(((DD, ED) => {
          const [aD, cD, mD] = AD[ED];
          return (0, wD.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${aD}%`,
              top: `${cD}%`,
              rotate: `${mD}deg`
            },
            children: (0, wD.jsx)(jD.e, {
              itemName: DD,
              amount: 0
            })
          }, ED)
        }))
      })
    }
    const KD = (0, mD.memo)((function(DD) {
      let {
        item: ED,
        below: aD,
        share: cD
      } = DD;
      return (0, wD.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${aD})`,
          height: `calc(var(--rise) * ${cD} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((DD, aD) => (0, wD.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, wD.jsx)(jD.e, {
            itemName: ED,
            amount: 0
          })
        }, aD)))
      })
    }));
    var HD = aD(85),
      QD = aD(25),
      rD = aD(2734),
      qD = aD(1522),
      BD = aD(2007);
    const JD = [{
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

    function RD(DD, ED) {
      const aD = DD.getBoundingClientRect(),
        cD = ED.left + ED.width / 2 - (aD.left + aD.width / 2);
      return DD.animate([{
        transform: `translate(${cD}px, ${ED.bottom-aD.bottom}px) scale(${ED.width/aD.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function XD(DD) {
      let {
        view: ED,
        bursting: aD,
        leaving: cD,
        bagRef: kD,
        cornerBag: TD,
        leftFrom: vD
      } = DD;
      const {
        t: nD
      } = (0, qD.H)(), {
        isTouchScreen: sD
      } = (0, QD.n)(["isTouchScreen"]), uD = (0, mD.useRef)(null), yD = (0, mD.useRef)(aD).current;
      return (0, mD.useLayoutEffect)((() => {
        const DD = uD.current,
          ED = yD || (0, ID.e)() ? null : RD(DD, TD.current.getBoundingClientRect());
        return () => {
          vD.current = DD.getBoundingClientRect(), null === ED || void 0 === ED || ED.cancel()
        }
      }), [yD, TD, vD]), (0, mD.useLayoutEffect)((() => {
        if (!aD || (0, ID.e)()) return;
        const DD = kD.current.animate(JD, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          DD.cancel()
        }
      }), [aD, kD]), (0, HD.createPortal)((0, wD.jsxs)("div", {
        className: CD()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === ED.bag,
          Bursting: aD,
          Leaving: cD
        }),
        role: "status",
        children: [(0, wD.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: nD("basket" === ED.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, wD.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, wD.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, wD.jsx)("div", {
            ref: uD,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, wD.jsx)(PD, {
              ref: kD,
              bag: ED.bag,
              contents: ED.contents,
              pile: ED.pile,
              capacity: ED.capacity,
              full: !aD
            })
          })]
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === ED.bag && nD("greenvilleGame:basketReturnClerk"), "rucksack" === ED.bag && sD && nD("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === ED.bag && !sD && (0, wD.jsxs)(wD.Fragment, {
            children: [(0, wD.jsx)(rD.e, {
              noaAction: "SpecialAction2"
            }), nD("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), (0, BD.d)())
    }
    var oD = aD(2772),
      LD = aD(66652);
    const xD = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let iD = 1;

    function zD(DD) {
      let {
        x: ED,
        y: aD
      } = DD;
      return {
        x: Math.min(Math.max(ED, 32), window.innerWidth - 32),
        y: Math.min(Math.max(aD, 32), window.innerHeight - 32)
      }
    }

    function fD(DD) {
      let {
        unload: ED,
        from: aD
      } = DD;
      const cD = (0, VD.b)(),
        [kD, TD] = (0, mD.useState)([]),
        [vD, nD] = (0, mD.useState)([]),
        sD = (0, mD.useRef)(null),
        uD = (0, mD.useRef)(null === ED || void 0 === ED ? void 0 : ED.token);
      (0, mD.useLayoutEffect)((() => {
        if (null !== ED && ED.token !== uD.current && (uD.current = ED.token, !cD && !(0, ID.e)())) {
          const DD = function(DD, ED) {
            const aD = Math.max(1, Math.min(4, Math.floor(14 / DD.items.length))),
              cD = [];
            for (const [kD, TD] of DD.items) {
              const DD = Math.min(TD, aD);
              for (let ED = 0; ED < DD; ED++) cD.push({
                item: kD,
                gain: ED === DD - 1 ? TD : null
              })
            }
            const mD = {
              x: ED.left + ED.width / 2,
              y: ED.top + .55 * ED.height
            };
            return cD.map(((DD, aD) => {
              let {
                item: kD,
                gain: TD
              } = DD;
              const vD = (240 * (aD + .5) / cD.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                nD = ED.height * (.6 + .35 * Math.random());
              return {
                id: iD++,
                item: kD,
                order: aD,
                from: mD,
                burstTo: zD({
                  x: mD.x + Math.cos(vD) * nD,
                  y: mD.y + Math.sin(vD) * nD
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: TD
              }
            }))
          }(ED, aD.current.getBoundingClientRect());
          TD((ED => [...ED, ...DD]))
        }
      }), [ED]), (0, mD.useEffect)((() => () => {
        var DD;
        null === (DD = sD.current) || void 0 === DD || DD.cancel()
      }), []);
      const yD = (0, mD.useCallback)(((DD, ED) => {
          var aD;
          null !== ED && void 0 !== ED && ED.slot && (null === (aD = sD.current) || void 0 === aD || aD.cancel(), sD.current = ED.element.animate(xD, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== ED && null !== DD.gain) {
            const aD = ED.element.getBoundingClientRect(),
              cD = {
                id: DD.id,
                item: DD.item,
                count: DD.gain,
                at: {
                  x: aD.left + aD.width / 2,
                  y: aD.top
                }
              };
            nD((DD => [...DD, cD]))
          }
          TD((ED => ED.filter((ED => ED.id !== DD.id))))
        }), []),
        SD = (0, mD.useCallback)((DD => {
          nD((ED => ED.filter((ED => ED.id !== DD))))
        }), []);
      return (0, HD.createPortal)((0, wD.jsxs)(wD.Fragment, {
        children: [kD.map((DD => (0, wD.jsx)(hD, {
          flight: DD,
          onLanded: yD
        }, DD.id))), vD.map((DD => (0, wD.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: DD.at.x,
            top: DD.at.y
          },
          onAnimationEnd: () => {
            SD(DD.id)
          },
          children: ["+", DD.count, (0, wD.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, wD.jsx)(jD.e, {
              itemName: DD.item,
              amount: 0
            })
          })]
        }, DD.id)))]
      }), (0, BD.d)())
    }

    function lD(DD, ED, aD) {
      let {
        x: cD,
        y: mD
      } = DD;
      return `translate(${cD}px, ${mD}px) scale(${ED}) rotate(${aD}deg)`
    }

    function hD(DD) {
      let {
        flight: ED,
        onLanded: aD
      } = DD;
      const cD = (0, mD.useRef)(null);
      return (0, mD.useEffect)((() => {
        const {
          from: DD,
          burstTo: mD,
          spinDeg: kD,
          order: TD
        } = ED, vD = cD.current, nD = vD.animate([{
          transform: lD(DD, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: lD(mD, 1.3, kD),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * TD,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let sD = null;
        return nD.onfinish = () => {
          const DD = function(DD) {
            const ED = oD.gameBridge.latest("hotbar").items.findIndex((ED => (null === ED || void 0 === ED ? void 0 : ED.name) === DD)),
              aD = -1 === ED ? null : (0, LD.e)(ED);
            if (null !== aD) return {
              element: aD,
              slot: !0
            };
            const cD = document.querySelector(".HotBar");
            return null === cD ? null : {
              element: cD,
              slot: !1
            }
          }(ED.item);
          if (null === DD) return void aD(ED, null);
          const cD = DD.element.getBoundingClientRect();
          sD = vD.animate([{
            transform: lD(mD, 1.3, kD),
            easing: "ease-out"
          }, {
            transform: lD({
              x: mD.x,
              y: mD.y - 24
            }, 1.4, 1.1 * kD),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: lD({
              x: cD.left + cD.width / 2,
              y: cD.top + cD.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * TD,
            fill: "both"
          }), sD.onfinish = () => {
            aD(ED, DD)
          }
        }, () => {
          nD.onfinish = null, nD.cancel(), null !== sD && (sD.onfinish = null, sD.cancel())
        }
      }), [ED, aD]), (0, wD.jsx)("div", {
        ref: cD,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, wD.jsx)(jD.e, {
          itemName: ED.item,
          amount: 0
        })
      })
    }
    const YD = 1800,
      UD = [{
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
      pD = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let gD = 1;

    function ZD(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(uD, null), (0, mD.useEffect)(ND, []);
      const aD = ED.getView();
      return null === aD ? null : (0, wD.jsx)(FD.e, {
        placement: "bottomLeft",
        children: (0, wD.jsx)(OD, {
          view: aD
        })
      })
    }

    function OD(DD) {
      let {
        view: ED
      } = DD;
      const aD = (0, VD.b)(),
        [cD, kD] = (0, mD.useState)([]),
        TD = (0, mD.useRef)(null),
        vD = (0, mD.useRef)(null),
        nD = (0, mD.useRef)(null),
        sD = (0, mD.useRef)(null),
        uD = (0, mD.useRef)([]),
        yD = (0, mD.useRef)({
          arrival: ED.arrival,
          showToken: ED.showToken
        }),
        {
          arrival: SD,
          showToken: FD,
          unload: eD
        } = ED,
        bD = null !== eD && eD.bursting;
      (0, mD.useLayoutEffect)((() => {
        var DD;
        if (FD !== yD.current.showToken) kD([]);
        else if (null !== SD && SD.token !== (null === (DD = yD.current.arrival) || void 0 === DD ? void 0 : DD.token) && !(0, ID.e)()) {
          const DD = {
            id: gD++,
            item: SD.item,
            fromShards: SD.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          kD((ED => ED.length < 6 ? [...ED, DD] : ED))
        }
        yD.current = {
          arrival: SD,
          showToken: FD
        }
      }), [SD, FD]), (0, mD.useEffect)((() => () => {
        for (const DD of uD.current) DD.cancel()
      }), []);
      const WD = (0, mD.useCallback)((() => {
          for (const DD of uD.current) DD.cancel();
          uD.current = [TD.current.animate(UD, {
            duration: 300,
            easing: "ease-out"
          }), sD.current.animate(pD, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        MD = (0, mD.useCallback)((DD => {
          kD((ED => ED.filter((ED => ED.id !== DD)))), WD()
        }), [WD]),
        AD = ED.total - cD.length,
        ND = AD >= ED.capacity,
        GD = function(DD) {
          const [ED, aD] = (0, mD.useState)(null);
          return (0, mD.useLayoutEffect)((() => {
            if (!DD) return void aD(null);
            aD("shown");
            const ED = window.setTimeout((() => {
                aD("leaving")
              }), YD),
              cD = window.setTimeout((() => {
                aD(null)
              }), 2050);
            return () => {
              window.clearTimeout(ED), window.clearTimeout(cD)
            }
          }), [DD]), ED
        }("basket" === ED.bag && ND),
        tD = !aD && ("basket" === ED.bag ? null !== GD : ND || bD);
      (0, mD.useLayoutEffect)((() => {
        const DD = nD.current;
        if (tD || null === DD) return;
        if (nD.current = null, (0, ID.e)()) return;
        const ED = RD(TD.current, DD);
        return () => {
          ED.cancel()
        }
      }), [tD]);
      const KD = ED.contents.map((DD => {
          let [aD, mD, kD] = DD;
          const TD = cD.filter((DD => DD.item === aD)),
            vD = TD.some((DD => DD.fromShards));
          return [aD, mD - TD.length, vD ? ED.shardsPerItem : kD]
        })),
        HD = KD.filter((DD => {
          let [, ED, aD] = DD;
          return ED > 0 || aD > 0
        })).reverse().slice(0, 4);
      return (0, wD.jsxs)("div", {
        className: CD()("GreenvilleBackpack", {
          Basket: "basket" === ED.bag,
          Away: tD
        }),
        children: [(0, wD.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, wD.jsx)("span", {
            ref: sD,
            className: CD()("GreenvilleBackpackTotal", {
              Full: ND
            }),
            children: AD
          }), (0, wD.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", ED.capacity]
          })]
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, wD.jsx)(PD, {
            ref: TD,
            bag: ED.bag,
            contents: KD,
            pile: ED.pile.slice(0, ED.pile.length - cD.length),
            capacity: ED.capacity,
            full: ND,
            children: cD.map((DD => (0, wD.jsx)(DE, {
              drop: DD,
              onLanded: MD
            }, DD.id)))
          }), tD && (0, wD.jsx)(XD, {
            view: ED,
            bursting: bD,
            leaving: "leaving" === GD,
            bagRef: vD,
            cornerBag: TD,
            leftFrom: nD
          }), (0, wD.jsx)(fD, {
            unload: eD,
            from: tD ? vD : TD
          }), (0, wD.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: HD.length > 0 && (0, wD.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: HD.map((DD => {
                let [aD, cD, mD] = DD;
                return (0, wD.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, wD.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, wD.jsx)(jD.e, {
                      itemName: aD,
                      amount: 0
                    })
                  }), cD > 0 && (0, wD.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", cD]
                  }), mD > 0 && (0, wD.jsx)(dD, {
                    shards: mD,
                    shardsPerItem: ED.shardsPerItem
                  })]
                }, aD)
              }))
            })
          })]
        })]
      })
    }

    function dD(DD) {
      let {
        shards: ED,
        shardsPerItem: aD
      } = DD;
      return (0, wD.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: aD
        }, ((DD, aD) => (0, wD.jsx)("span", {
          className: CD()("GreenvilleBackpackShard", {
            Filled: aD < ED
          })
        }, aD)))
      })
    }

    function DE(DD) {
      let {
        drop: ED,
        onLanded: aD
      } = DD;
      const cD = (0, mD.useRef)(null);
      return (0, mD.useLayoutEffect)((() => {
        const {
          driftEm: DD,
          spinDeg: mD
        } = ED, kD = cD.current.animate([{
          transform: `translate(${DD}em, -3.2em) rotate(${mD}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*DD}em, -2.4em) rotate(${.7*mD}deg) scale(1.1)`,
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
        return kD.onfinish = () => {
          aD(ED.id)
        }, () => {
          kD.onfinish = null, kD.cancel()
        }
      }), [ED, aD]), (0, wD.jsx)("div", {
        ref: cD,
        className: "GreenvilleBackpackFalling",
        children: (0, wD.jsx)(jD.e, {
          itemName: ED.item,
          amount: 0
        })
      })
    }
    var EE = aD(10724),
      aE = aD(4967),
      cE = aD(1583),
      mE = aD(5441);
    const kE = "gold",
      TE = "Gold Coin";

    function vE() {
      var DD, ED;
      return null !== (DD = null === (ED = (0, aE.l)("currencyAmounts")) || void 0 === ED ? void 0 : ED[kE].amount) && void 0 !== DD ? DD : 0
    }
    const nE = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      sE = [{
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
    let IE = 1;

    function uE(DD) {
      var ED;
      let {
        sounds: aD
      } = DD;
      const cD = null === (ED = (0, aE.l)("currencyAmounts")) || void 0 === ED ? void 0 : ED[kE];
      return !cD || cD.hidden ? null : (0, wD.jsx)(yE, {
        gold: cD.amount,
        sounds: aD
      })
    }

    function yE(DD) {
      let {
        gold: ED,
        sounds: aD
      } = DD;
      const cD = (0, VD.b)(),
        [kD, TD] = (0, mD.useState)([]),
        vD = (0, mD.useRef)(null),
        nD = (0, mD.useRef)(null),
        sD = (0, mD.useRef)(null),
        uD = (0, mD.useRef)(null),
        yD = (0, mD.useRef)(ED);
      (0, mD.useLayoutEffect)((() => {
        const DD = ED - yD.current;
        if (yD.current = ED, !(DD <= 0) && (aD.onGain(), !cD && !(0, ID.e)())) {
          const ED = function(DD) {
            const ED = Math.max(1, Math.min(8, Math.floor(DD))),
              aD = Math.floor(DD / ED),
              cD = [];
            for (let mD = 0; mD < ED; mD++) {
              const kD = -Math.PI / 2 + (1 === ED ? 0 : 2.4 * (mD / (ED - 1) - .5)) + .3 * (Math.random() - .5),
                TD = 40 + 35 * Math.random();
              cD.push({
                id: IE++,
                burst: {
                  x: Math.cos(kD) * TD,
                  y: Math.sin(kD) * TD
                },
                gold: mD === ED - 1 ? DD - aD * (ED - 1) : aD,
                delayMs: 45 * mD,
                step: mD,
                steps: ED
              })
            }
            return cD
          }(DD);
          TD((DD => [...DD, ...ED.slice(0, Math.max(0, 24 - DD.length))]))
        }
      }), [ED]), (0, mD.useEffect)((() => () => {
        var DD;
        null === (DD = sD.current) || void 0 === DD || DD.cancel()
      }), []), (0, mD.useLayoutEffect)((() => () => {
        mE.e.setInFlight(kE, 0)
      }), []);
      const SD = (0, mD.useCallback)(((DD, ED) => {
          uD.current = ED, aD.onCoinLanded(DD.step, DD.steps), TD((ED => ED.filter((ED => {
            let {
              id: aD
            } = ED;
            return aD !== DD.id
          }))))
        }), [aD]),
        CD = kD.length,
        FD = (0, mD.useRef)(CD);
      (0, mD.useEffect)((() => {
        var DD, ED;
        CD < FD.current && (null === (DD = sD.current) || void 0 === DD || DD.cancel(), sD.current = (null !== (ED = uD.current) && void 0 !== ED ? ED : vD.current).animate(0 === CD ? sE : nE, {
          duration: 0 === CD ? 380 : 160,
          easing: "ease-out"
        }));
        FD.current = CD
      }), [CD]);
      const eD = kD.reduce(((DD, ED) => DD + ED.gold), 0);
      return (0, mD.useLayoutEffect)((() => {
        mE.e.setInFlight(kE, eD)
      }), [eD]), (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(cE.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, wD.jsxs)("div", {
            ref: vD,
            className: "GreenvilleGoldPurseBody",
            children: [(0, wD.jsx)("span", {
              ref: nD,
              className: "GreenvilleGoldPurseIcon",
              children: (0, wD.jsx)(jD.e, {
                itemName: TE,
                amount: 0
              })
            }), (0, wD.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, EE.f)(Math.max(0, ED - eD))
            })]
          })
        }), (0, HD.createPortal)(kD.map((DD => (0, wD.jsx)(SE, {
          coin: DD,
          target: nD,
          onLanded: SD
        }, DD.id))), (0, BD.d)())]
      })
    }

    function SE(DD) {
      let {
        coin: ED,
        target: aD,
        onLanded: cD
      } = DD;
      const kD = (0, mD.useRef)(null),
        [TD] = (0, mD.useState)((() => mE.e.getLanding(kE))),
        [vD, nD] = (0, mD.useState)(null !== TD);
      return (0, mD.useEffect)((() => {
        const DD = (null !== TD && void 0 !== TD ? TD : aD.current).getBoundingClientRect(),
          {
            burst: mD
          } = ED,
          vD = window.innerWidth / 2,
          sD = window.innerHeight / 2,
          ID = DD.left + DD.width / 2,
          uD = DD.top + DD.height / 2,
          yD = kD.current.animate([{
            transform: `translate(${vD}px, ${sD}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${vD+.7*mD.x}px, ${sD+.7*mD.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${vD+mD.x}px, ${sD+mD.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${vD+mD.x}px, ${sD+mD.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${ID}px, ${uD}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: ED.delayMs,
            fill: "both"
          });
        let SD = yD;
        SD.onfinish = () => {
          cD(ED, TD)
        };
        const CD = mE.e.subscribe((() => {
          var DD;
          if (null === TD || SD !== yD || mE.e.hasLanding(kE, TD)) return;
          const mD = aD.current.getBoundingClientRect();
          yD.commitStyles(), SD = kD.current.animate([{
            transform: `translate(${mD.left+mD.width/2}px, ${mD.top+mD.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + ED.delayMs - Number(null !== (DD = yD.currentTime) && void 0 !== DD ? DD : 0)),
            easing: "ease-in",
            fill: "both"
          }), SD.onfinish = () => {
            cD(ED, null)
          }, yD.onfinish = null, yD.cancel(), nD(!1)
        }));
        return () => {
          CD(), SD.onfinish = null, SD.cancel()
        }
      }), [ED, aD, TD, cD]), (0, wD.jsx)("div", {
        ref: kD,
        className: CD()("GreenvilleGoldCoin", {
          IntoMenu: vD
        }),
        children: (0, wD.jsx)(jD.e, {
          itemName: TE,
          amount: 0
        })
      })
    }
    var CE = aD(46164);
    class FE {
      constructor(DD) {
        this.onTimedOut = DD, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CE.b;
        this.timer ??= setTimeout(this.onTimeout, DD)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class jE {
      constructor(DD, ED) {
        this.send = DD, this.onAnswersTimedOut = ED, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const DD = performance.now();
          for (; this.unanswered.length > 0 && DD - this.unanswered[0].sentAtMs >= CE.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new FE(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((DD => {
          let {
            request: ED
          } = DD;
          return ED
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(DD) {
        const ED = this.nextId++;
        this.unanswered.push({
          request: DD,
          id: ED,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(DD, ED)
      }
      takeAnswer(DD) {
        const ED = this.unanswered.findIndex((ED => ED.id === DD));
        if (-1 === ED) return null;
        const {
          request: aD
        } = this.unanswered[ED];
        return this.unanswered.splice(0, ED + 1), this.waitForOldest(), aD
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + CE.b - performance.now()))
      }
    }
    class VE {
      constructor(DD, ED, aD) {
        this.confirmed = DD, this.send = ED, this.onAnswersTimedOut = aD, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new FE(this.onAnswerTimeout)
      }
      confirm(DD) {
        this.confirmed = DD
      }
      getLastPending() {
        var DD, ED;
        return null !== (DD = this.held) && void 0 !== DD ? DD : null === (ED = this.sent) || void 0 === ED ? void 0 : ED.OC
      }
      getLatest() {
        var DD;
        return null !== (DD = this.getLastPending()) && void 0 !== DD ? DD : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(DD) {
        void 0 === this.sent ? this.sendPick(DD) : this.held = DD
      }
      takeAnswer(DD, ED) {
        var aD;
        this.confirmed = ED, DD === (null === (aD = this.sent) || void 0 === aD ? void 0 : aD.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(DD) {
        this.sent = {
          OC: DD,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(DD, this.sent.id)
      }
      sendHeld() {
        const DD = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== DD && DD !== this.confirmed && (this.sendPick(DD), !0)
      }
    }
    class eE {
      constructor(DD, ED, aD) {
        this.closed = DD, this.Ou = ED, this.menu = aD, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = DD
      }
      getView() {
        return this.view
      }
      show(DD) {
        this.set(DD), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(DD) {
        this.view = DD, this.Ou(DD)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const bE = "greenvilleDepotView",
      WE = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class wE extends eE {
      constructor(DD, ED, aD) {
        super(WE, DD, ED), this.picks = void 0, this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.OC = DD => {
          const ED = this.getView();
          DD !== ED.picked && (this.picks.push(DD), this.set({
            ...ED,
            picked: DD,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const DD = this.getView();
          DD.open && this.set({
            ...DD,
            picked: this.picks.getLatest()
          })
        }, this.picks = new VE(0, aD, this.onAnswersTimedOut)
      }
      Wy(DD) {
        if ("openDepot" === DD[0]) {
          const ED = DD[4];
          null !== ED && this.picks.takeAnswer(ED, DD[2]);
          const aD = this.getView();
          if (null !== ED && !aD.open) return;
          this.picks.confirm(DD[2]);
          const cD = this.picks.getLatest(),
            mD = !aD.open;
          this.show({
            open: !0,
            explosives: DD[1],
            picked: cD,
            selected: mD ? cD : aD.selected,
            level: DD[3],
            line: mD ? "demolitionDepotIntro" : aD.line
          })
        } else "closeDepot" !== DD[0] && "hide" !== DD[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var ME = aD(1911),
      AE = aD(2012),
      PE = aD(40103),
      NE = aD(6974),
      GE = aD(2729),
      tE = aD(7696);

    function KE(DD) {
      var ED;
      let {
        item: aD,
        className: cD
      } = DD;
      return (0, wD.jsx)(GE.c, {
        className: cD,
        text: null !== (ED = (0, PE.displayNameOf)((0, NE.d)(aD))) && void 0 !== ED ? ED : aD
      })
    }

    function HE(DD) {
      let {
        item: ED
      } = DD;
      return (0, wD.jsx)(jD.e, {
        itemName: ED,
        amount: 0
      })
    }

    function QE(DD) {
      let {
        open: ED,
        onDismiss: aD,
        title: cD,
        className: mD,
        headerExtra: kD,
        tabs: TD,
        status: vD,
        children: nD
      } = DD;
      const sD = `${mD}Title`;
      return (0, wD.jsx)(tE.c, {
        show: ED,
        close: aD,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, wD.jsxs)("section", {
          className: CD()("GreenvilleBoard", mD),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": sD,
          children: [(0, wD.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, wD.jsx)("h2", {
              id: sD,
              className: "VisuallyHidden",
              children: cD
            }), kD, (0, wD.jsx)(AE.l, {
              onClick: aD
            })]
          }), TD, (0, wD.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: nD
          }), vD && (0, wD.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: vD.speaker
            }), vD.line]
          })]
        })
      })
    }

    function rE(DD) {
      let {
        tabs: ED,
        selected: aD,
        onSelect: cD
      } = DD;
      return (0, wD.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: ED.map((DD => {
          const ED = DD.id === aD;
          return (0, wD.jsxs)("button", {
            type: "button",
            className: CD()("GreenvilleBoardTab", {
              Selected: ED
            }),
            "aria-pressed": ED,
            "data-pad-tab": !0,
            "data-pad-selected": ED ? "true" : void 0,
            onClick: () => {
              cD(DD.id)
            },
            children: [DD.label, DD.badge]
          }, DD.id)
        }))
      })
    }

    function qE(DD) {
      let {
        className: ED,
        roomy: aD = !1,
        children: cD
      } = DD;
      return (0, wD.jsx)("div", {
        className: CD()("GreenvilleBoardTiles", ED, {
          Roomy: aD
        }),
        style: aD ? {
          "--tile-columns": (kD = mD.Children.count(cD), kD <= 3 ? kD : Math.min(4, Math.ceil(kD / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: cD
      });
      var kD
    }

    function BE(DD) {
      let {
        icon: ED,
        name: aD,
        selected: cD,
        locked: mD = !1,
        className: kD,
        onSelect: TD,
        children: vD
      } = DD;
      return (0, wD.jsxs)("button", {
        type: "button",
        className: CD()("GreenvilleBoardTile", kD, {
          Selected: cD,
          Locked: mD
        }),
        "aria-pressed": cD,
        "data-pad-default-focus": cD || void 0,
        onClick: TD,
        children: [(0, wD.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: ED
        }), (0, wD.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: aD
        }), vD]
      })
    }

    function JE(DD) {
      let {
        icon: ED,
        name: aD,
        badges: cD,
        children: mD
      } = DD;
      return (0, wD.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, wD.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, wD.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: ED
            })
          }), (0, wD.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, wD.jsx)("h3", {
              children: aD
            }), cD && (0, wD.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: cD
            })]
          })]
        }), mD]
      })
    }

    function RE(DD) {
      let {
        level: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return (0, wD.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, wD.jsx)(ME.e, {
          name: "lock"
        }), aD("greenvilleGame:boardLevelBadge", {
          level: ED
        })]
      })
    }

    function XE() {
      const {
        t: DD
      } = (0, qD.H)();
      return (0, wD.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: DD("greenvilleGame:demolitionDepotPicked")
      })
    }

    function oE(DD) {
      let {
        line: ED,
        picked: aD,
        level: cD
      } = DD;
      const mD = ED[3];
      return (0, wD.jsxs)(wD.Fragment, {
        children: [aD && (0, wD.jsx)(XE, {}), mD > cD && (0, wD.jsx)(RE, {
          level: mD
        })]
      })
    }

    function LE(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), mD = ED.selected, kD = ED.explosives[mD], [TD, vD, nD, sD, ID] = kD, uD = mD === ED.picked, yD = sD > ED.level;
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(HE, {
          item: TD
        }),
        name: cD(`greenvilleGame:${vD}`),
        badges: yD && (0, wD.jsx)(RE, {
          level: sD
        }),
        children: [(0, wD.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: cD(`greenvilleGame:${nD}`)
        }), (0, wD.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: cD("greenvilleGame:demolitionDepotMaxLive", {
            count: ID
          })
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [uD && (0, wD.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: cD("greenvilleGame:demolitionDepotPicked")
          }), !uD && (0, wD.jsx)(AE.h, {
            disabled: yD,
            onClick: () => {
              aD.OC(mD)
            },
            children: cD("greenvilleGame:demolitionDepotLoad")
          }), yD && (0, wD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: cD("greenvilleGame:demolitionDepotLocked", {
              level: sD
            })
          })]
        })]
      })
    }

    function xE(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, eD.i)(bE, ED.getView()),
        {
          t: cD
        } = (0, qD.H)();
      return 0 === aD.explosives.length ? null : (0, wD.jsxs)(QE, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, wD.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: cD("greenvilleGame:demolitionDepotLevel", {
            level: aD.level
          })
        }),
        status: {
          speaker: cD("greenvilleGame:demolitionGrubnikName"),
          line: cD(`greenvilleGame:${aD.line}`)
        },
        children: [(0, wD.jsx)(qE, {
          roomy: !0,
          children: aD.explosives.map(((DD, mD) => {
            const [kD, TD, vD, nD, sD] = DD;
            return (0, wD.jsxs)(BE, {
              icon: (0, wD.jsx)(HE, {
                item: kD
              }),
              name: cD(`greenvilleGame:${TD}`),
              selected: mD === aD.selected,
              locked: nD > aD.level,
              className: CD()("GreenvilleDepotCrate", {
                Picked: mD === aD.picked
              }),
              onSelect: () => {
                ED.select(mD)
              },
              children: [(0, wD.jsx)(oE, {
                line: DD,
                picked: mD === aD.picked,
                level: aD.level
              }), (0, wD.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: cD("greenvilleGame:demolitionDepotMaxLive", {
                  count: sD
                })
              }), (0, wD.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: cD(`greenvilleGame:${vD}`)
              })]
            }, kD)
          }))
        }), (0, wD.jsx)(LE, {
          view: aD,
          controller: ED
        })]
      })
    }
    const iE = "greenvilleGarageView",
      zE = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class fE extends eE {
      constructor(DD, ED, aD) {
        super(zE, DD, ED), this.picks = void 0, this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.OC = DD => {
          DD !== this.picks.getLastPending() && (this.picks.push(DD), this.set({
            ...this.getView(),
            out: DD,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const DD = this.getView();
          DD.open && this.set({
            ...DD,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new VE(null, aD, this.onAnswersTimedOut)
      }
      Wy(DD) {
        if ("open" === DD[0]) {
          var ED;
          const aD = DD[3];
          null !== aD && this.picks.takeAnswer(aD, DD[2]);
          const cD = this.getView();
          if (null !== aD && !cD.open) return;
          this.picks.confirm(DD[2]);
          const mD = DD[1],
            kD = this.picks.getLatest(),
            TD = !cD.open;
          this.show({
            open: !0,
            cars: mD,
            out: kD,
            awaiting: !this.picks.isEmpty(),
            selected: TD ? null !== (ED = null !== kD && void 0 !== kD ? kD : mD[0]) && void 0 !== ED ? ED : null : cD.selected,
            line: TD ? "dealershipGarageIntro" : cD.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function lE() {
      const {
        t: DD
      } = (0, qD.H)();
      return (0, wD.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: DD("greenvilleGame:dealershipGarageOut")
      })
    }

    function hE(DD) {
      let {
        car: ED,
        out: aD,
        awaiting: cD,
        controller: mD
      } = DD;
      const {
        t: kD
      } = (0, qD.H)();
      return (0, wD.jsx)(JE, {
        icon: (0, wD.jsx)(HE, {
          item: ED
        }),
        name: (0, wD.jsx)(KE, {
          item: ED
        }),
        children: (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [aD && (0, wD.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: kD("greenvilleGame:dealershipGarageOut")
          }), (0, wD.jsx)(AE.h, {
            disabled: aD && cD,
            onClick: () => {
              mD.OC(ED)
            },
            children: kD(aD ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function YE(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, eD.i)(iE, ED.getView()),
        {
          t: cD
        } = (0, qD.H)(),
        mD = 0 === aD.cars.length;
      return (0, wD.jsxs)(QE, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: cD("greenvilleGame:dealershipDelName"),
          line: cD(mD ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${aD.line}`)
        },
        children: [!mD && (0, wD.jsx)(qE, {
          roomy: !0,
          children: aD.cars.map((DD => {
            const cD = DD === aD.out;
            return (0, wD.jsx)(BE, {
              icon: (0, wD.jsx)(HE, {
                item: DD
              }),
              name: (0, wD.jsx)(KE, {
                item: DD
              }),
              selected: DD === aD.selected,
              className: CD()("GreenvilleGarageBay", {
                Out: cD
              }),
              onSelect: () => {
                ED.select(DD)
              },
              children: cD && (0, wD.jsx)(lE, {})
            }, DD)
          }))
        }), null !== aD.selected && (0, wD.jsx)(hE, {
          car: aD.selected,
          out: aD.selected === aD.out,
          awaiting: aD.awaiting,
          controller: ED
        })]
      })
    }
    const UE = {
        kind: "intro"
      },
      pE = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: UE
      };

    function gE(DD) {
      let [ED, aD, cD, mD, kD, TD] = DD;
      return {
        slot: ED,
        titleKey: aD,
        items: cD,
        exp: mD,
        gold: kD,
        accepted: TD,
        ready: cD.every((DD => {
          let [, ED, aD] = DD;
          return aD >= ED
        }))
      }
    }

    function ZE(DD, ED) {
      return "sell" === ED.action ? function(DD, ED) {
        const aD = DD.sellLines.map((DD => {
          const [aD, , cD] = DD;
          return null !== ED && ED !== aD ? DD : [aD, 0, cD]
        }));
        return {
          ...DD,
          sellLines: aD
        }
      }(DD, ED.item) : "accept" === ED.action ? function(DD, ED) {
        var aD;
        const cD = DD.orders[ED];
        return {
          ...DD,
          tracked: null !== (aD = DD.tracked) && void 0 !== aD ? aD : ED,
          orders: DD.orders.map((DD => DD === cD ? {
            ...DD,
            accepted: !0
          } : DD)),
          sellLines: DD.sellLines.map((DD => {
            const [ED, aD, mD] = DD, kD = cD.items.find((DD => {
              let [aD] = DD;
              return aD === ED
            }));
            return void 0 === kD ? DD : [ED, Math.max(0, aD - kD[1]), mD]
          }))
        }
      }(DD, ED.slot) : "track" === ED.action ? {
        ...DD,
        tracked: ED.slot
      } : {
        ...DD,
        delivering: [...DD.delivering, ED.slot]
      }
    }
    const OE = "greenvilleLumberMillView",
      dE = "greenvilleLumberTrackerView";
    class Da extends eE {
      constructor(DD, ED, aD, cD) {
        super(pE, DD, aD), this.publishTracker = ED, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = UE, this.selectTab = DD => {
          this.tab = DD, this.set({
            ...this.getView(),
            tab: DD
          })
        }, this.selectOrder = DD => {
          this.selectedSlot = DD, this.set({
            ...this.getView(),
            selectedSlot: DD
          })
        }, this.selectWood = DD => {
          this.selectedWood = DD, this.set({
            ...this.getView(),
            selectedWood: DD
          })
        }, this.accept = DD => {
          this.findOrder(DD).accepted || this.queue({
            action: "accept",
            slot: DD
          })
        }, this.track = DD => {
          this.getView().tracked !== DD && this.findOrder(DD).accepted && this.queue({
            action: "track",
            slot: DD
          })
        }, this.deliver = DD => {
          const ED = this.findOrder(DD);
          ED.accepted && ED.ready && !this.getView().delivering.includes(DD) && this.queue({
            action: "deliver",
            slot: DD
          })
        }, this.sell = DD => {
          this.getView().sellLines.some((ED => {
            let [aD, cD] = ED;
            return cD > 0 && (null === DD || DD === aD)
          })) && this.queue({
            action: "sell",
            item: DD
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new jE(((DD, ED) => {
          cD(function(DD, ED) {
            return "sell" === DD.action ? {
              lumberAction: "sell",
              lumberSellItem: DD.item,
              greenvilleLumberRequestId: ED
            } : {
              lumberAction: DD.action,
              lumberSlot: DD.slot,
              greenvilleLumberRequestId: ED
            }
          }(DD, ED))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Wy(DD) {
        if ("open" === DD[0]) {
          const aD = DD[5],
            cD = null === aD ? null : this.commands.takeAnswer(aD),
            mD = !this.getView().open;
          if (null !== aD && mD) return;
          if (mD) this.onReopened(DD);
          else if (null !== cD) {
            var ED;
            this.line = null !== (ED = function(DD, ED, aD) {
              if ("deliver" === DD.action) {
                const [, cD] = ED[1][DD.slot];
                return aD[1][DD.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: cD
                }
              }
              if ("sell" !== DD.action) return null;
              let cD = 0;
              return ED[3].forEach(((ED, mD) => {
                let [kD, TD] = ED;
                null !== DD.item && DD.item !== kD || (cD += Math.max(0, TD - aD[3][mD][1]))
              })), cD > 0 ? {
                kind: "bought",
                count: cD
              } : null
            }(cD, this.board, DD)) && void 0 !== ED ? ED : this.line
          }
          this.board = DD, this.show(this.getBoardView())
        } else "close" === DD[0] ? this.close() : (this.tracker = null === DD[1] ? null : gE(DD[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(DD) {
        return this.getView().orders.find((ED => ED.slot === DD))
      }
      onReopened(DD) {
        let [, ED, , aD] = DD;
        const cD = ED.map(gE).find((DD => DD.accepted && DD.ready)),
          mD = aD.findIndex((DD => {
            let [, ED] = DD;
            return ED > 0
          }));
        void 0 === cD && -1 !== mD || (this.tab = "orders"), void 0 !== cD && (this.selectedSlot = cD.slot), -1 === mD || this.selectedWood < aD.length && aD[this.selectedWood][1] > 0 || (this.selectedWood = mD), this.line = UE
      }
      getBoardView() {
        const [, DD, ED, aD, cD] = this.board;
        let mD = {
          open: !0,
          orders: DD.map(gE),
          tracked: ED,
          sellLines: aD,
          level: cD,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const kD of this.commands.getPending()) mD = ZE(mD, kD);
        return mD
      }
      queue(DD) {
        this.commands.push(DD), this.set(this.getBoardView())
      }
    }
    var Ea = aD(1883),
      aa = aD(2820);

    function ca(DD) {
      let {
        amount: ED,
        fullAmount: aD = ED,
        item: cD = TE,
        held: mD,
        inTile: kD = !1,
        iconRef: TD
      } = DD;
      return (0, wD.jsx)(Ea.d, {
        delayShow: 200,
        hoverOnly: kD,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, wD.jsx)(ma, {
          item: cD,
          amount: ED,
          held: mD
        }),
        children: (0, wD.jsxs)("span", {
          className: CD()("GreenvilleBoardChip", {
            Short: void 0 !== mD && mD < ED
          }),
          children: [(0, wD.jsx)("span", {
            ref: TD,
            className: "GreenvilleBoardChipIcon",
            children: (0, wD.jsx)(HE, {
              item: cD
            })
          }), aD > ED && (0, wD.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: aD.toLocaleString()
          }), ED.toLocaleString()]
        })
      })
    }

    function ma(DD) {
      let {
        item: ED,
        amount: aD,
        held: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), kD = (0, aa.h)("itemInfo", (DD => DD[ED]));
      return (0, wD.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, wD.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, wD.jsx)(HE, {
              item: ED
            })
          }), (0, wD.jsx)(KE, {
            item: ED,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === kD || void 0 === kD ? void 0 : kD.description) && (0, wD.jsx)(GE.c, {
          text: kD.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== cD && (0, wD.jsxs)("div", {
          className: CD()("GreenvilleChipTooltipHeld", {
            Short: cD < aD
          }),
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: mD("greenvilleGame:boardYouHave")
          }), (0, wD.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: cD.toLocaleString()
            }), ` / ${aD.toLocaleString()}`]
          }), (0, wD.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, wD.jsx)("span", {
              style: {
                width: (aD > 0 ? 100 * Math.min(1, cD / aD) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function ka(DD) {
      let {
        children: ED
      } = DD;
      const aD = (0, mD.useRef)(null);
      (0, mE.g)(kE, aD);
      const cD = (0, mE.i)(kE, vE());
      return (0, wD.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [ED, (0, wD.jsx)(ca, {
          amount: cD,
          iconRef: aD
        })]
      })
    }

    function Ta(DD, ED, aD) {
      const cD = (0, mD.useRef)({
          slot: DD,
          accepted: ED
        }),
        kD = (0, mD.useRef)(-1 / 0);
      return (0, mD.useLayoutEffect)((() => {
        cD.current.slot === DD && cD.current.accepted && !ED && (kD.current = performance.now()), cD.current = {
          slot: DD,
          accepted: ED
        }
      }), [DD, ED]), () => {
        performance.now() - kD.current >= 500 && aD(DD)
      }
    }
    const va = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function na(DD, ED) {
      return DD.accepted ? DD.ready ? "Ready" : DD.slot === ED ? "Tracking" : "Accepted" : "New"
    }

    function sa(DD) {
      let {
        state: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return (0, wD.jsx)("span", {
        className: CD()("GreenvilleBoardBadge GreenvilleLumberState", ED, {
          Muted: "Accepted" === ED
        }),
        children: aD(`greenvilleGame:${va[ED]}`)
      })
    }

    function Ia(DD) {
      let {
        order: ED
      } = DD;
      return (0, wD.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: ED.items.map((DD => {
          let [ED, aD, cD] = DD;
          const mD = cD >= aD;
          return (0, wD.jsxs)("span", {
            className: CD()("GreenvilleLumberNeed", {
              Met: mD
            }),
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, wD.jsx)(HE, {
                item: ED
              })
            }), (0, wD.jsx)(KE, {
              item: ED,
              className: "GreenvilleLumberNeedName"
            }), (0, wD.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(cD, aD).toLocaleString(), "/", aD.toLocaleString()]
            }), (0, wD.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: mD && "\u2713"
            })]
          }, ED)
        }))
      })
    }

    function ua(DD) {
      let {
        order: ED,
        inTile: aD = !1
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, wD.jsx)(ca, {
          amount: ED.gold,
          inTile: aD
        }), (0, wD.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: cD("greenvilleGame:boardExpGain", {
            exp: ED.exp
          })
        })]
      })
    }

    function ya(DD) {
      let {
        view: ED,
        order: aD,
        controller: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), {
        slot: kD,
        items: TD,
        accepted: vD,
        ready: nD
      } = aD, sD = Ta(kD, vD, cD.accept), ID = TD.reduce(((DD, ED) => {
        let [, aD, cD] = ED;
        return DD + Math.max(0, aD - cD)
      }), 0);
      return (0, wD.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!vD && (0, wD.jsx)(AE.h, {
          onClick: sD,
          children: mD("greenvilleGame:lumberBoardAccept")
        }), vD && (0, wD.jsx)(AE.m, {
          disabled: !nD,
          loading: ED.delivering.includes(kD),
          onClick: () => {
            cD.deliver(kD)
          },
          children: mD("greenvilleGame:lumberBoardDeliver")
        }), vD && !nD && (0, wD.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: mD("greenvilleGame:lumberBoardDeliverMissing", {
            count: ID
          })
        }), vD && kD !== ED.tracked && (0, wD.jsx)(AE.Y, {
          onClick: () => {
            cD.track(kD)
          },
          children: mD("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Sa(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), mD = ED.orders[ED.selectedSlot], kD = na(mD, ED.tracked), TD = mD.accepted && mD.slot === ED.tracked;
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(HE, {
          item: mD.items[0][0]
        }),
        name: cD(`greenvilleGame:${mD.titleKey}`),
        badges: (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsx)(sa, {
            state: kD
          }), TD && "Ready" === kD && (0, wD.jsx)(sa, {
            state: "Tracking"
          })]
        }),
        children: [(0, wD.jsx)(Ia, {
          order: mD
        }), (0, wD.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:lumberBoardReward")
            }), (0, wD.jsx)("dd", {
              children: (0, wD.jsx)(ua, {
                order: mD
              })
            })]
          })
        }), (0, wD.jsx)(ya, {
          view: ED,
          order: mD,
          controller: aD
        })]
      })
    }

    function Ca(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(qE, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: ED.orders.map((DD => {
            const mD = na(DD, ED.tracked);
            return (0, wD.jsxs)(BE, {
              icon: (0, wD.jsx)(HE, {
                item: DD.items[0][0]
              }),
              name: cD(`greenvilleGame:${DD.titleKey}`),
              selected: DD.slot === ED.selectedSlot,
              className: CD()("GreenvilleLumberTicket", mD),
              onSelect: () => {
                aD.selectOrder(DD.slot)
              },
              children: [(0, wD.jsx)(sa, {
                state: mD
              }), (0, wD.jsx)(Ia, {
                order: DD
              }), (0, wD.jsx)(ua, {
                order: DD,
                inTile: !0
              })]
            }, DD.slot)
          }))
        }), (0, wD.jsx)(Sa, {
          view: ED,
          controller: aD
        })]
      })
    }

    function Fa(DD) {
      let {
        item: ED
      } = DD;
      return (0, wD.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, wD.jsx)(HE, {
          item: ED
        })
      })
    }

    function ja(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), [mD, kD, TD] = ED.sellLines[ED.selectedWood], vD = function(DD, ED) {
        let aD = 0,
          cD = 0;
        for (const mD of DD.orders)
          if (mD.accepted)
            for (const [DD, kD, TD] of mD.items) DD === ED && (aD += kD, cD = TD);
        return Math.min(aD, cD)
      }(ED, mD), nD = ED.sellLines.some((DD => {
        let [, ED] = DD;
        return ED > 0
      }));
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(Fa, {
          item: mD
        }),
        name: (0, wD.jsx)(KE, {
          item: mD
        }),
        badges: kD > 0 && (0, wD.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: cD("greenvilleGame:lumberBoardSellHeld", {
            count: kD
          })
        }),
        children: [(0, wD.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:boardYouHave")
            }), (0, wD.jsx)("dd", {
              children: (vD + kD).toLocaleString()
            })]
          }), (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:lumberBoardSellKept")
            }), (0, wD.jsx)("dd", {
              children: vD.toLocaleString()
            })]
          }), (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:lumberBoardSellSpare")
            }), (0, wD.jsx)("dd", {
              className: CD()("GreenvilleLumberSpare", {
                None: 0 === kD
              }),
              children: kD.toLocaleString()
            })]
          }), (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:lumberBoardSellEach")
            }), (0, wD.jsx)("dd", {
              children: (0, wD.jsx)(ca, {
                amount: TD
              })
            })]
          })]
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, wD.jsxs)(AE.m, {
            disabled: 0 === kD,
            onClick: () => {
              aD.sell(mD)
            },
            children: [kD > 0 && cD("greenvilleGame:lumberBoardSell", {
              count: kD
            }), 0 === kD && cD(vD > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, wD.jsx)(AE.h, {
            disabled: !nD,
            onClick: () => {
              aD.sell(null)
            },
            children: cD("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Va(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(qE, {
          className: "GreenvilleLumberWoodPile",
          children: ED.sellLines.map(((DD, mD) => {
            let [kD, TD, vD] = DD;
            return (0, wD.jsxs)(BE, {
              icon: (0, wD.jsx)(Fa, {
                item: kD
              }),
              name: (0, wD.jsx)(KE, {
                item: kD
              }),
              selected: mD === ED.selectedWood,
              className: CD()("GreenvilleLumberWood", {
                Spare: TD > 0
              }),
              onSelect: () => {
                aD.selectWood(mD)
              },
              children: [TD > 0 && (0, wD.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: cD("greenvilleGame:lumberBoardSellHeld", {
                  count: TD
                })
              }), (0, wD.jsx)(ca, {
                amount: vD,
                inTile: !0
              })]
            }, kD)
          }))
        }), (0, wD.jsx)(ja, {
          view: ED,
          controller: aD
        })]
      })
    }

    function ea(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, eD.i)(OE, ED.getView()),
        {
          t: cD
        } = (0, qD.H)(),
        mD = function(DD) {
          const {
            t: ED
          } = (0, qD.H)();
          return "delivered" === DD.kind ? ED("greenvilleGame:lumberTimbertoothThanks", {
            order: ED(`greenvilleGame:${DD.titleKey}`)
          }) : "bought" === DD.kind ? ED("greenvilleGame:lumberTimbertoothBought", {
            count: DD.count
          }) : ED("greenvilleGame:lumberBoardIntro")
        }(aD.line);
      if (0 === aD.orders.length) return null;
      const kD = aD.orders.filter((DD => DD.accepted && DD.ready)).length,
        TD = aD.sellLines.reduce(((DD, ED) => {
          let [, aD] = ED;
          return DD + aD
        }), 0);
      return (0, wD.jsxs)(QE, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, wD.jsx)(ka, {
          children: (0, wD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: cD("greenvilleGame:lumberBoardLevel", {
              level: aD.level
            })
          })
        }),
        tabs: (0, wD.jsx)(rE, {
          tabs: [{
            id: "orders",
            label: cD("greenvilleGame:lumberBoardOrders"),
            badge: kD > 0 && (0, wD.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: cD("greenvilleGame:lumberBoardReadyCount", {
                count: kD
              })
            })
          }, {
            id: "sell",
            label: cD("greenvilleGame:lumberBoardSellHeading"),
            badge: TD > 0 && (0, wD.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: cD("greenvilleGame:lumberBoardSellHeld", {
                count: TD
              })
            })
          }],
          selected: aD.tab,
          onSelect: ED.selectTab
        }),
        status: {
          speaker: cD("greenvilleGame:lumberTimbertoothName"),
          line: mD
        },
        children: ["orders" === aD.tab && (0, wD.jsx)(Ca, {
          view: aD,
          controller: ED
        }), "sell" === aD.tab && (0, wD.jsx)(Va, {
          view: aD,
          controller: ED
        })]
      })
    }

    function ba(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(dE, null);
      const {
        t: aD
      } = (0, qD.H)(), cD = ED.getTracker();
      return null === cD ? null : (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, wD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aD(`greenvilleGame:${cD.titleKey}`)
        }), (0, wD.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: cD.items.map((DD => {
            let [ED, aD, cD] = DD;
            return (0, wD.jsxs)("li", {
              className: CD()("GreenvilleTrackerRow", {
                Done: cD >= aD
              }),
              children: [(0, wD.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, wD.jsx)(jD.e, {
                  itemName: ED,
                  amount: 0
                })
              }), (0, wD.jsx)(KE, {
                item: ED,
                className: "GreenvilleTrackerLabel"
              }), (0, wD.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(cD, aD), "/", aD]
              })]
            }, ED)
          }))
        }), cD.ready && (0, wD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aD("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Wa = "greenvilleOreBuyerView",
      wa = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Ma extends eE {
      constructor(DD, ED, aD) {
        super(wa, DD, ED), this.sales = void 0, this.serverLines = [], this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.sell = DD => {
          this.getView().lines.some((ED => {
            let [aD, , , cD] = ED;
            return cD > 0 && (null === DD || DD === aD)
          })) && (this.sales.push(DD), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const DD = this.getView();
          DD.open && this.set({
            ...DD,
            lines: this.getLines()
          })
        }, this.sales = new jE(aD, this.onAnswersTimedOut)
      }
      Wy(DD) {
        if ("close" !== DD[0]) {
          const [, ED, aD] = DD, cD = "open" === DD[0] ? DD[3] : null;
          null !== cD && this.sales.takeAnswer(cD);
          const mD = this.getView();
          if ((null !== cD || "refresh" === DD[0]) && !mD.open) return;
          this.serverLines = ED;
          const kD = ED.findIndex((DD => DD[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: mD.open ? mD.selected : Math.max(0, kD),
            level: aD
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const DD = this.sales.getPending();
        return this.serverLines.map((ED => {
          const [aD, cD, mD, , kD] = ED;
          return DD.some((DD => null === DD || DD === aD)) ? [aD, cD, mD, 0, kD] : ED
        }))
      }
    }

    function Aa(DD) {
      let {
        line: ED,
        level: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), [, , mD, kD, TD] = ED;
      return (0, wD.jsxs)(wD.Fragment, {
        children: [kD > 0 && (0, wD.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: cD("greenvilleGame:oreBuyerHeld", {
            count: kD
          })
        }), mD > aD && (0, wD.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, wD.jsx)(ME.e, {
            name: "lock"
          }), cD("greenvilleGame:boardLevelBadge", {
            level: mD
          })]
        }), mD <= aD && TD && (0, wD.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: cD("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Pa(DD) {
      let {
        line: ED
      } = DD;
      return (0, wD.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, wD.jsx)(HE, {
          item: ED[0]
        })
      })
    }

    function Na(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), mD = ED.lines[ED.selected], [kD, TD, vD, nD, sD] = mD, ID = vD > ED.level, uD = ED.lines.some((DD => DD[3] > 0));
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(Pa, {
          line: mD
        }),
        name: (0, wD.jsx)(KE, {
          item: kD
        }),
        badges: (0, wD.jsx)(Aa, {
          line: mD,
          level: ED.level
        }),
        children: [(0, wD.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:boardYouHave")
            }), (0, wD.jsx)("dd", {
              className: CD()("GreenvilleOreHeld", {
                None: 0 === nD
              }),
              children: nD.toLocaleString()
            })]
          }), (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:oreBuyerPriceEach")
            }), (0, wD.jsx)("dd", {
              children: (0, wD.jsx)(ca, {
                amount: TD
              })
            })]
          })]
        }), sD && (0, wD.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: cD("greenvilleGame:oreBuyerLegendary")
        }), ID && (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: cD("greenvilleGame:oreBuyerLocked", {
              level: vD
            })
          }), (0, wD.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: cD("greenvilleGame:oreBuyerTip")
          })]
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, wD.jsxs)(AE.m, {
            disabled: 0 === nD,
            onClick: () => {
              aD.sell(kD)
            },
            children: [nD > 0 && cD("greenvilleGame:oreBuyerSell", {
              count: nD
            }), 0 === nD && cD("greenvilleGame:oreBuyerSellNone")]
          }), (0, wD.jsx)(AE.h, {
            disabled: !uD,
            onClick: () => {
              aD.sell(null)
            },
            children: cD("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Ga(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, eD.i)(Wa, ED.getView()),
        {
          t: cD
        } = (0, qD.H)();
      return 0 === aD.lines.length ? null : (0, wD.jsxs)(QE, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, wD.jsx)(ka, {
          children: (0, wD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: cD("greenvilleGame:oreBuyerLevel", {
              level: aD.level
            })
          })
        }),
        status: {
          speaker: cD("greenvilleGame:oreBuyerName"),
          line: cD("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, wD.jsx)(qE, {
          roomy: !0,
          children: aD.lines.map(((DD, cD) => {
            const [mD, kD, TD, vD, nD] = DD;
            return (0, wD.jsxs)(BE, {
              icon: (0, wD.jsx)(Pa, {
                line: DD
              }),
              name: (0, wD.jsx)(KE, {
                item: mD
              }),
              selected: cD === aD.selected,
              locked: TD > aD.level && 0 === vD,
              className: CD()("GreenvilleOreTile", {
                Legendary: nD
              }),
              onSelect: () => {
                ED.select(cD)
              },
              children: [(0, wD.jsx)(Aa, {
                line: DD,
                level: aD.level
              }), (0, wD.jsx)(ca, {
                amount: kD,
                inTile: !0
              })]
            }, mD)
          }))
        }), (0, wD.jsx)(Na, {
          view: aD,
          controller: ED
        })]
      })
    }
    const ta = {
      kind: "greet"
    };

    function Ka(DD) {
      return DD.every((DD => {
        let [, , ED, aD] = DD;
        return aD >= ED
      }))
    }

    function Ha(DD) {
      let [ED, aD, cD, mD, kD, TD] = DD;
      return {
        slot: ED,
        nameKey: aD,
        needs: cD,
        exp: mD,
        gold: kD,
        accepted: TD,
        ready: Ka(cD)
      }
    }

    function Qa(DD, ED) {
      let [, , aD, cD] = DD;
      return ED ? aD : aD - cD
    }

    function ra(DD, ED) {
      let [aD, cD] = DD;
      return aD === ED.item && null !== cD === ED.golden
    }

    function qa(DD, ED) {
      return (ED.golden ? DD.goldenLines : DD.sellLines).find((DD => ra(DD, ED)))
    }

    function Ba(DD, ED) {
      return "sell" === ED.action ? Xa(function(DD, ED, aD) {
        const cD = DD => {
          if (null !== ED && !ra(DD, ED)) return DD;
          const [cD, mD, kD, TD, vD] = DD;
          return [cD, mD, kD - Qa(DD, aD), aD ? 0 : TD, vD]
        };
        return {
          ...DD,
          sellLines: DD.sellLines.map(cD),
          goldenLines: Ja(DD.goldenLines.map(cD))
        }
      }(DD, ED.kind, ED.all)) : "accept" === ED.action ? function(DD, ED) {
        var aD;
        const {
          needs: cD
        } = DD.orders[ED], mD = DD => {
          const [ED, aD, mD, kD, TD] = DD, vD = Ra(cD, DD);
          return vD ? [ED, aD, mD, Math.min(mD, kD + vD[2]), TD] : DD
        };
        return {
          ...DD,
          tracked: null !== (aD = DD.tracked) && void 0 !== aD ? aD : ED,
          orders: DD.orders.map((DD => DD.slot === ED ? {
            ...DD,
            accepted: !0
          } : DD)),
          sellLines: DD.sellLines.map(mD),
          goldenLines: DD.goldenLines.map(mD)
        }
      }(DD, ED.slot) : "track" === ED.action ? {
        ...DD,
        tracked: ED.slot
      } : Xa(function(DD, ED) {
        const {
          needs: aD
        } = DD.orders[ED], cD = DD => {
          const [ED, cD, mD, kD, TD] = DD, vD = Ra(aD, DD);
          return vD ? [ED, cD, mD - vD[2], kD - vD[2], TD] : DD
        };
        return {
          ...DD,
          sellLines: DD.sellLines.map(cD),
          goldenLines: Ja(DD.goldenLines.map(cD)),
          delivering: [...DD.delivering, ED]
        }
      }(DD, ED.slot))
    }

    function Ja(DD) {
      return DD.filter((DD => {
        let [, , ED] = DD;
        return ED > 0
      }))
    }

    function Ra(DD, ED) {
      let [aD, cD] = ED;
      return DD.find((DD => {
        let [ED, mD] = DD;
        return ED === aD && mD === cD
      }))
    }

    function Xa(DD) {
      const ED = (ED, aD) => {
          const cD = (null === aD ? DD.sellLines : DD.goldenLines).find((DD => {
            let [aD] = DD;
            return aD === ED
          }));
          return cD ? cD[2] : 0
        },
        aD = DD.orders.map((aD => {
          if (DD.delivering.includes(aD.slot)) return aD;
          const cD = aD.needs.map((DD => {
            let [aD, cD, mD] = DD;
            return [aD, cD, mD, ED(aD, cD)]
          }));
          return {
            ...aD,
            needs: cD,
            ready: Ka(cD)
          }
        }));
      return {
        ...DD,
        orders: aD
      }
    }

    function oa(DD) {
      let [, , , ED, aD] = DD;
      return [...ED, ...aD].reduce(((DD, ED) => {
        let [, , aD] = ED;
        return DD + aD
      }), 0)
    }
    const La = "greenvilleFarmBoardView",
      xa = "greenvilleFarmTrackerView",
      ia = {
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
        line: ta
      };
    class za extends eE {
      constructor(DD, ED, aD, cD) {
        super(ia, DD, aD), this.publishTracker = ED, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = ta, this.selectTab = DD => {
          this.tab = DD, this.set(this.getBoardView())
        }, this.selectOrder = DD => {
          this.selectedOrder = DD, this.set(this.getBoardView())
        }, this.selectProduce = DD => {
          this.selectedProduce = DD, this.set(this.getBoardView())
        }, this.accept = DD => {
          this.getView().orders[DD].accepted || this.queue({
            action: "accept",
            slot: DD
          })
        }, this.track = DD => {
          const ED = this.getView();
          ED.tracked !== DD && ED.orders[DD].accepted && this.queue({
            action: "track",
            slot: DD
          })
        }, this.deliver = DD => {
          const ED = this.getView(),
            aD = ED.orders[DD];
          aD.accepted && aD.ready && !ED.delivering.includes(DD) && this.queue({
            action: "deliver",
            slot: DD
          })
        }, this.sell = (DD, ED) => {
          this.queueSale({
            item: DD,
            golden: ED
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new jE(((DD, ED) => {
          cD(function(DD, ED) {
            return "sell" !== DD.action ? {
              farmAction: DD.action,
              farmSlot: DD.slot,
              greenvilleFarmRequestId: ED
            } : DD.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: ED
            } : null === DD.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: ED
            } : {
              farmAction: DD.kind.golden ? "sellGolden" : "sell",
              farmSellItem: DD.kind.item,
              greenvilleFarmRequestId: ED
            }
          }(DD, ED))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Wy(DD) {
        if ("open" === DD[0]) {
          const aD = DD[7],
            cD = null === aD ? null : this.commands.takeAnswer(aD),
            mD = !this.getView().open;
          if (null !== aD && mD) return;
          const kD = this.board;
          if (this.board = DD, mD) this.onReopened();
          else if (null !== cD) {
            var ED;
            this.line = null !== (ED = function(DD, ED, aD) {
              const cD = aD[6] - ED[6];
              if (cD <= 0) return null;
              if ("deliver" === DD.action) return {
                kind: "delivered",
                nameKey: ED[1][DD.slot][1],
                gold: cD
              };
              const mD = oa(ED) - oa(aD);
              return "sell" === DD.action && mD > 0 ? {
                kind: "sold",
                count: mD,
                gold: cD
              } : null
            }(cD, kD, DD)) && void 0 !== ED ? ED : this.line
          }
          this.show(this.settleView())
        } else "close" === DD[0] ? this.close() : (this.tracker = null === DD[1] ? null : Ha(DD[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = ta;
        const DD = this.toView(this.board).orders.find((DD => DD.accepted && DD.ready));
        DD && (this.tab = "orders", this.selectedOrder = DD.slot)
      }
      queueSale(DD, ED) {
        const {
          sellLines: aD,
          goldenLines: cD
        } = this.getView();
        [...aD, ...cD].some((aD => Qa(aD, ED) > 0 && (null === DD || ra(aD, DD)))) && this.queue({
          action: "sell",
          kind: DD,
          all: ED
        })
      }
      toView(DD) {
        let [, ED, aD, cD, mD, kD] = DD;
        return {
          open: !0,
          orders: ED.map(Ha),
          tracked: aD,
          sellLines: cD,
          goldenLines: mD,
          level: kD,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let DD = this.toView(this.board);
        for (const ED of this.commands.getPending()) DD = Ba(DD, ED);
        return {
          ...DD,
          selectedProduce: this.pickProduce(DD)
        }
      }
      settleView() {
        const DD = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = DD.selectedProduce), DD
      }
      pickProduce(DD) {
        var ED, aD;
        const cD = this.selectedProduce;
        if (cD && qa(DD, cD)) return cD;
        if (cD) return {
          item: cD.item,
          golden: !1
        };
        const [mD, kD] = null !== (ED = null !== (aD = DD.goldenLines[0]) && void 0 !== aD ? aD : DD.sellLines.find((DD => {
          let [, , ED] = DD;
          return ED > 0
        }))) && void 0 !== ED ? ED : DD.sellLines[0];
        return {
          item: mD,
          golden: null !== kD
        }
      }
      queue(DD) {
        this.commands.push(DD), this.set(this.getBoardView())
      }
    }
    var fa = aD(2032);

    function la() {
      const DD = (0, mD.useRef)(null);
      return (0, fa.b)(DD), (0, wD.jsx)("span", {
        ref: DD,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function ha(DD) {
      let {
        item: ED,
        golden: aD
      } = DD;
      return (0, wD.jsx)("span", {
        className: CD()("GreenvilleFarmProduce", {
          Golden: aD
        }),
        children: (0, wD.jsx)(HE, {
          item: ED
        })
      })
    }

    function Ya(DD) {
      let {
        item: ED,
        goldenNameKey: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return null !== aD ? (0, wD.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: cD(aD)
      }) : (0, wD.jsx)(KE, {
        item: ED
      })
    }
    const Ua = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function pa(DD, ED) {
      return DD.accepted ? DD.ready ? "Ready" : ED ? "Tracking" : "Accepted" : "New"
    }

    function ga(DD) {
      return DD.needs.some((DD => {
        let [, ED] = DD;
        return null !== ED
      }))
    }

    function Za(DD) {
      let {
        order: ED
      } = DD;
      const [aD, cD] = ED.needs[0];
      return (0, wD.jsx)(ha, {
        item: aD,
        golden: null !== cD
      })
    }

    function Oa(DD) {
      let {
        state: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return (0, wD.jsx)("span", {
        className: CD()("GreenvilleBoardBadge GreenvilleFarmState", ED),
        children: aD(Ua[ED])
      })
    }

    function da(DD) {
      let {
        needs: ED
      } = DD;
      return (0, wD.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: ED.map((DD => {
          let [ED, aD, cD, mD] = DD;
          const kD = mD >= cD;
          return (0, wD.jsxs)("span", {
            className: CD()("GreenvilleFarmNeed", {
              Met: kD,
              Golden: null !== aD
            }),
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, wD.jsx)(ha, {
                item: ED,
                golden: null !== aD
              })
            }), (0, wD.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, wD.jsx)(Ya, {
                item: ED,
                goldenNameKey: aD
              })
            }), (0, wD.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [kD && "\u2713 ", Math.min(mD, cD), "/", cD]
            })]
          }, `${ED}|${aD}`)
        }))
      })
    }

    function Dc(DD) {
      let {
        order: ED,
        inTile: aD = !1
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, wD.jsx)(ca, {
          amount: ED.gold,
          inTile: aD
        }), (0, wD.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: cD("greenvilleGame:boardExpGain", {
            exp: ED.exp
          })
        })]
      })
    }

    function Ec(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), mD = ED.orders[ED.selectedOrder], {
        slot: kD,
        nameKey: TD,
        needs: vD,
        accepted: nD,
        ready: sD
      } = mD, ID = kD === ED.tracked, uD = Ta(kD, nD, aD.accept), yD = vD.reduce(((DD, ED) => {
        let [, , aD, cD] = ED;
        return DD + Math.max(0, aD - cD)
      }), 0);
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(Za, {
          order: mD
        }),
        name: cD(TD),
        badges: (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsx)(Oa, {
            state: pa(mD, ID)
          }), ga(mD) && (0, wD.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: cD("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, wD.jsx)(da, {
          needs: vD
        }), (0, wD.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:farmBoardReward")
            }), (0, wD.jsx)("dd", {
              children: (0, wD.jsx)(Dc, {
                order: mD
              })
            })]
          })
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!nD && (0, wD.jsx)(AE.h, {
            onClick: uD,
            children: cD("greenvilleGame:farmOrderAccept")
          }), nD && ID && (0, wD.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, wD.jsx)(ME.e, {
              name: "crosshairs"
            }), cD("greenvilleGame:farmOrderTracking")]
          }), nD && !ID && (0, wD.jsx)(AE.Y, {
            onClick: () => {
              aD.track(kD)
            },
            children: cD("greenvilleGame:farmOrderTrack")
          }), nD && (0, wD.jsx)(AE.m, {
            disabled: !sD,
            loading: ED.delivering.includes(kD),
            onClick: () => {
              aD.deliver(kD)
            },
            children: cD("greenvilleGame:farmOrderDeliver")
          }), nD && !sD && (0, wD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: cD("greenvilleGame:farmBoardMissing", {
              count: yD
            })
          })]
        })]
      })
    }

    function ac(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(qE, {
          roomy: !0,
          children: ED.orders.map((DD => (0, wD.jsxs)(BE, {
            icon: (0, wD.jsx)(Za, {
              order: DD
            }),
            name: cD(DD.nameKey),
            selected: DD.slot === ED.selectedOrder,
            className: CD()("GreenvilleFarmBasket", {
              WantsGolden: ga(DD)
            }),
            onSelect: () => {
              aD.selectOrder(DD.slot)
            },
            children: [(0, wD.jsx)(Oa, {
              state: pa(DD, DD.slot === ED.tracked)
            }), (0, wD.jsx)(da, {
              needs: DD.needs
            }), (0, wD.jsx)(Dc, {
              order: DD,
              inTile: !0
            })]
          }, DD.slot)))
        }), (0, wD.jsx)(Ec, {
          view: ED,
          controller: aD
        })]
      })
    }

    function cc(DD) {
      let {
        line: ED,
        selected: aD,
        onSelect: cD
      } = DD;
      const [mD, kD, TD, , vD] = ED, nD = null !== kD;
      return (0, wD.jsxs)(BE, {
        icon: (0, wD.jsx)(ha, {
          item: mD,
          golden: nD
        }),
        name: (0, wD.jsx)(Ya, {
          item: mD,
          goldenNameKey: kD
        }),
        selected: aD,
        className: CD()("GreenvilleFarmCrate", {
          Golden: nD,
          Empty: 0 === TD
        }),
        onSelect: cD,
        children: [nD && (0, wD.jsx)(la, {}), TD > 0 && (0, wD.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", TD]
        }), (0, wD.jsx)(ca, {
          amount: vD,
          inTile: !0
        })]
      })
    }

    function mc(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), mD = [...ED.sellLines, ...ED.goldenLines], kD = mD.some((DD => Qa(DD, !1) > 0)), TD = mD.some((DD => Qa(DD, !0) > 0));
      return (0, wD.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, wD.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: cD("greenvilleGame:farmBoardPrices")
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, wD.jsx)(AE.h, {
            disabled: !kD,
            onClick: aD.sellSpare,
            children: cD("greenvilleGame:farmStallSellSurplus")
          }), (0, wD.jsx)(AE.R, {
            disabled: !TD,
            onClick: aD.sellAll,
            children: cD("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function kc(DD) {
      let {
        line: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), [mD, kD, TD, vD, nD] = ED, sD = null !== kD, ID = Qa(ED, !1);
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(ha, {
          item: mD,
          golden: sD
        }),
        name: (0, wD.jsx)(Ya, {
          item: mD,
          goldenNameKey: kD
        }),
        badges: sD && (0, wD.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: cD("greenvilleGame:farmBoardGolden")
        }),
        children: [sD && (0, wD.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: cD("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, wD.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:boardYouHave")
            }), (0, wD.jsx)("dd", {
              children: TD
            })]
          }), vD > 0 && (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:farmBoardKept")
            }), (0, wD.jsx)("dd", {
              children: vD
            })]
          }), (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:farmBoardSpare")
            }), (0, wD.jsx)("dd", {
              children: ID
            })]
          }), (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: cD("greenvilleGame:farmBoardPriceEach")
            }), (0, wD.jsx)("dd", {
              children: (0, wD.jsx)(ca, {
                amount: nD
              })
            })]
          })]
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ID > 0 && (0, wD.jsx)(AE.m, {
            onClick: () => {
              aD.sell(mD, sD)
            },
            children: cD("greenvilleGame:farmBoardSell", {
              count: ID
            })
          }), 0 === TD && (0, wD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: cD("greenvilleGame:farmStallNothing")
          }), TD > 0 && 0 === ID && (0, wD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: cD("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Tc(DD) {
      let {
        view: ED,
        produce: aD,
        controller: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), kD = DD => {
        const [ED, mD] = DD;
        return (0, wD.jsx)(cc, {
          line: DD,
          selected: ra(DD, aD),
          onSelect: () => {
            cD.selectProduce({
              item: ED,
              golden: null !== mD
            })
          }
        }, `${ED}|${null!==mD}`)
      };
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsxs)(qE, {
          children: [(0, wD.jsx)(mc, {
            view: ED,
            controller: cD
          }), ED.goldenLines.length > 0 && (0, wD.jsxs)(wD.Fragment, {
            children: [(0, wD.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: mD("greenvilleGame:farmBoardGoldenCrops")
            }), ED.goldenLines.map(kD), (0, wD.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), ED.sellLines.map(kD)]
        }), (0, wD.jsx)(kc, {
          line: qa(ED, aD),
          controller: cD
        })]
      })
    }

    function vc(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, eD.i)(La, ED.getView()),
        {
          t: cD
        } = (0, qD.H)(),
        mD = function(DD) {
          const {
            t: ED
          } = (0, qD.H)();
          return "delivered" === DD.kind ? ED("greenvilleGame:tillieDelivered", {
            order: ED(DD.nameKey),
            gold: DD.gold
          }) : "sold" === DD.kind ? ED("greenvilleGame:tillieSold", {
            count: DD.count,
            gold: DD.gold
          }) : ED("greenvilleGame:tillieGreet")
        }(aD.line),
        kD = aD.selectedProduce;
      if (null === kD) return null;
      const TD = function(DD) {
        return DD.orders.filter((DD => DD.accepted && DD.ready)).length
      }(aD);
      return (0, wD.jsxs)(QE, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, wD.jsx)(ka, {
          children: (0, wD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: cD("greenvilleGame:farmBoardLevel", {
              level: aD.level
            })
          })
        }),
        tabs: (0, wD.jsx)(rE, {
          tabs: [{
            id: "orders",
            label: cD("greenvilleGame:farmBoardOrdersTab"),
            badge: TD > 0 && (0, wD.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: cD("greenvilleGame:farmBoardReadyCount", {
                count: TD
              })
            })
          }, {
            id: "stall",
            label: cD("greenvilleGame:farmBoardStallTab")
          }],
          selected: aD.tab,
          onSelect: ED.selectTab
        }),
        status: {
          speaker: cD("greenvilleGame:farmTillieName"),
          line: mD
        },
        children: ["orders" === aD.tab && (0, wD.jsx)(ac, {
          view: aD,
          controller: ED
        }), "stall" === aD.tab && (0, wD.jsx)(Tc, {
          view: aD,
          produce: kD,
          controller: ED
        })]
      })
    }
    var nc = aD(66380);

    function sc(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(xa, null);
      const {
        t: aD
      } = (0, qD.H)(), cD = ED.getTracker();
      return null === cD ? null : (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, wD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aD(cD.nameKey)
        }), (0, wD.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: cD.needs.map((DD => {
            let [ED, cD, mD, kD] = DD;
            return (0, wD.jsxs)("li", {
              className: CD()("GreenvilleTrackerRow", {
                Done: kD >= mD,
                Golden: null !== cD
              }),
              children: [(0, wD.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, wD.jsx)(jD.e, {
                  itemName: ED,
                  amount: 0
                })
              }), (0, wD.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === cD ? (0, nc.g)(aD, ED) : aD(cD)
              }), (0, wD.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(kD, mD), "/", mD]
              })]
            }, `${ED}|${cD}`)
          }))
        }), cD.ready && (0, wD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aD("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Ic = "greenvillePlaceView",
      uc = "greenvilleMoodView";
    class yc {
      constructor(DD, ED) {
        this.publishPlace = DD, this.publishMood = ED, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Wy(DD) {
        const ED = performance.now();
        switch (DD[0]) {
          case "hudMood": {
            const [, aD, cD, mD, kD, TD, vD] = DD;
            return this.mood = {
              energy: aD,
              earningsPercent: cD,
              breakEvenEnergy: mD,
              restedEndsAt: kD > 0 ? ED + kD : 0,
              adBoosted: TD,
              luckPercent: vD
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [ED, aD, cD] = DD;
            this.place = {
              kind: ED,
              place: aD,
              levels: cD
            };
            break
          }
          case "hudJob": {
            const [ED, aD, cD, mD, kD, TD, vD, nD, sD] = DD;
            this.place = {
              kind: ED,
              place: aD,
              job: cD,
              level: mD,
              expInto: kD,
              expNeeded: TD,
              status: null === vD ? null : Sc(vD),
              next: null === nD ? null : {
                item: nD[0],
                nameKey: nD[1],
                level: nD[2]
              },
              stats: sD.map((DD => {
                let [ED, aD, cD, mD] = DD;
                return {
                  stat: ED,
                  value: aD,
                  max: cD,
                  boosted: mD
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [aD, cD, mD, kD, TD, vD, nD, sD, ID] = DD;
            this.place = {
              kind: aD,
              houseName: cD,
              ownerName: mD,
              isOwner: kD,
              visitorsAllowed: TD,
              pvp: vD,
              parkour: nD,
              runStartedAt: sD < 0 ? null : this.getRunStart(ED - sD),
              bestTimes: ID.map((DD => {
                let [ED, aD] = DD;
                return {
                  playerName: ED,
                  seconds: aD
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [ED, aD, cD] = DD;
            this.place = {
              kind: ED,
              eliminations: aD,
              wins: cD
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(DD) {
        var ED;
        const aD = "hudHome" === (null === (ED = this.place) || void 0 === ED ? void 0 : ED.kind) ? this.place.runStartedAt : null;
        return null !== aD && Math.abs(aD - DD) < 500 ? aD : DD
      }
    }

    function Sc(DD) {
      switch (DD[0]) {
        case "hudTier":
          return {
            kind: DD[0], tierKey: DD[1], locked: DD[2]
          };
        case "hudBay":
          return {
            kind: DD[0], materialKey: DD[1], objectKey: DD[2], percent: DD[3]
          };
        case "hudBayEmpty":
          return {
            kind: DD[0]
          };
        case "hudFarmTier":
          return {
            kind: DD[0], goldenPercent: DD[1]
          }
      }
    }
    var Cc = aD(7116),
      Fc = aD(1450),
      jc = aD(1170),
      Vc = aD(7410),
      ec = aD(1572),
      bc = aD(879);
    const Wc = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      wc = bc.f.Sy,
      Mc = 1e3 * wc,
      Ac = wc,
      Pc = Ac + 2 * wc,
      Nc = 4 * Pc + Ac;

    function Gc(DD, ED, aD) {
      return ED >= DD.x0 && ED <= DD.x1 && aD >= DD.z0 && aD <= DD.z1
    }
    const tc = Wc.f,
      Kc = Object.fromEntries(Object.entries(Wc.d).map((DD => {
        let [ED, {
          name: aD
        }] = DD;
        return [ED, aD]
      })));

    function Hc(DD, ED) {
      return [Mc + Ac + DD * Pc, Mc + Ac + ED * Pc]
    }

    function Qc() {
      const DD = [];
      tc.forEach(((ED, aD) => {
        ED.forEach(((ED, cD) => {
          if ("residential" !== ED.kind) return;
          const [mD, kD] = Hc(cD, aD);
          for (const [aD, TD, vD] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) DD.push({
            chunk: [mD / wc + aD, 0, kD / wc + TD],
            facing: vD,
            neighbourhood: ED.name
          })
        }))
      }));
      const ED = Mc + Nc / 2,
        aD = DD => {
          let {
            chunk: aD
          } = DD;
          return Math.hypot(aD[0] * wc + wc / 2 - ED, aD[2] * wc + wc / 2 - ED)
        };
      return DD.sort(((DD, ED) => aD(DD) - aD(ED)))
    }
    const rc = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      qc = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Bc(DD, ED) {
      switch (ED) {
        case "quarry":
          return Kc.quarry;
        case "demolitionYard":
          return Kc.industry;
        case "marketStreet":
          return Kc.market;
        case "farm":
          return Kc.farm;
        case "lumberMill":
          return Kc.lumberMill;
        case "supermarket":
          return DD("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return DD(`greenvilleGame:${ED}`)
      }
    }

    function Jc(DD) {
      let {
        controller: ED,
        children: aD
      } = DD;
      (0, eD.i)(Ic, null);
      const [cD, kD] = (0, mD.useState)(null), [TD, vD] = (0, mD.useState)(null);
      (0, Cc.v)(TD, ".RightElements"),
      function(DD) {
        const ED = (0, Vc.h)(FD.o),
          aD = (0, jc.k)(Fc.o);
        (0, mD.useLayoutEffect)((() => {
          if (!DD || null === ED || !aD) return;
          const cD = new ResizeObserver((() => {
            DD.style.setProperty("--greenville-top-bar-below", `${Math.ceil(ED-DD.getBoundingClientRect().top)}px`)
          }));
          return cD.observe(DD, {
            box: "border-box"
          }), () => {
            cD.disconnect(), DD.style.removeProperty("--greenville-top-bar-below")
          }
        }), [DD, ED, aD])
      }(cD);
      const nD = ED.getPlace(),
        sD = "hudTown" === (null === nD || void 0 === nD ? void 0 : nD.kind) ? nD : null;
      return (0, wD.jsx)(FD.e, {
        placement: "topRight",
        children: (0, wD.jsx)("div", {
          ref: kD,
          className: "GreenvilleHudColumn",
          children: (0, wD.jsxs)("div", {
            ref: vD,
            className: "GreenvilleHudColumnStack",
            children: [aD, sD && (0, wD.jsx)(Xc, {
              levels: sD.levels
            }), "hudJob" === (null === nD || void 0 === nD ? void 0 : nD.kind) && (0, wD.jsx)(oc, {
              job: nD
            }), "hudHome" === (null === nD || void 0 === nD ? void 0 : nD.kind) && nD.bestTimes.length > 0 && (0, wD.jsx)(Lc, {
              home: nD
            }), "hudSpleef" === (null === nD || void 0 === nD ? void 0 : nD.kind) && (0, wD.jsx)(cE.c, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, wD.jsx)(Rc, {
                rows: [
                  ["greenvilleGame:spleefEliminations", nD.eliminations],
                  ["greenvilleGame:spleefWins", nD.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Rc(DD) {
      let {
        rows: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return (0, wD.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: ED.map((DD => {
          let [ED, cD] = DD;
          return (0, wD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aD(ED)
            }), (0, wD.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, EE.f)(cD)
            })]
          }, ED)
        }))
      })
    }

    function Xc(DD) {
      let {
        levels: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, wD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aD("greenvilleGame:jobs")
        }), (0, wD.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: cD.map(((DD, cD) => {
            const mD = ED[cD],
              kD = aD(`greenvilleGame:${DD}`);
            return (0, wD.jsxs)("li", {
              className: CD()("GreenvilleJobsStripJob", {
                Max: mD >= 50
              }),
              "aria-label": aD("greenvilleGame:jobLevel", {
                job: kD,
                level: mD
              }),
              children: [(0, wD.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, wD.jsx)(jD.e, {
                  itemName: rc[DD],
                  amount: 0
                })
              }), (0, wD.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: kD
              }), (0, wD.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: aD("greenvilleGame:levelShort", {
                  level: mD
                })
              })]
            }, DD)
          }))
        })]
      })
    }

    function oc(DD) {
      let {
        job: {
          stats: ED,
          next: aD
        }
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)(wD.Fragment, {
        children: [ED.length > 0 && (0, wD.jsx)(cE.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, wD.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: ED.map((DD => {
              let {
                stat: ED,
                value: aD,
                max: mD,
                boosted: kD
              } = DD;
              return (0, wD.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, wD.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: cD(qc[ED])
                }), (0, wD.jsxs)("span", {
                  className: CD()("GreenvilleTrackerValue", {
                    Boosted: kD
                  }),
                  children: [(0, EE.f)(aD), null !== mD && `/${(0,EE.f)(mD)}`]
                })]
              }, ED)
            }))
          })
        }), null !== aD && (0, wD.jsxs)(cE.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: cD("greenvilleGame:nextUnlock")
          }), (0, wD.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, wD.jsx)(jD.e, {
                itemName: aD.item,
                amount: 0
              })
            }), (0, wD.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, wD.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: cD(aD.nameKey)
              }), (0, wD.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: cD("greenvilleGame:unlockAtLevel", {
                  level: aD.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Lc(DD) {
      let {
        home: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, qD.H)(), mD = (0, aa.j)("hiddenPlayerNames");
      return (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, wD.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, wD.jsx)(ME.e, {
            name: "trophy"
          }), aD("greenvilleGame:parkourBestTimes")]
        }), (0, wD.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: ED.bestTimes.slice(0, 3).map(((DD, ED) => {
            let {
              playerName: kD,
              seconds: TD
            } = DD;
            return (0, wD.jsxs)("li", {
              className: CD()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === ED
              }),
              children: [(0, wD.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: ED + 1
              }), (0, wD.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, ec.f)(kD, mD)
              }), (0, wD.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: aD("greenvilleGame:parkourTime", {
                  seconds: TD.toLocaleString(cD.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${ED}|${kD}`)
          }))
        })]
      })
    }
    const xc = "greenvilleLevelUpsView";
    class ic {
      constructor(DD) {
        this.publishReveals = DD, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = DD => {
          var ED, aD;
          this.dispose(), this.heldAfterToken = null !== (ED = null === (aD = this.reveals[0]) || void 0 === aD ? void 0 : aD.token) && void 0 !== ED ? ED : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), DD)
        }, this.celebrate = (DD, ED) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: DD,
            gold: ED,
            token: ++this.token
          }])
        }, this.revealed = DD => {
          this.setReveals(this.reveals.filter((ED => ED.token !== DD)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((DD => DD.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Wy(DD) {
        const [ED, aD, cD] = DD;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: ED,
          level: aD,
          unlocks: cD.map((DD => {
            let [ED, aD, cD] = DD;
            return {
              item: ED,
              nameKey: aD,
              level: cD
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(DD) {
        this.reveals = DD, this.publishReveals(this.getReveals())
      }
    }
    const zc = [{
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
      fc = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      lc = Array.from({
        length: 16
      }, ((DD, ED) => ({
        "--angle": 360 * ED / 16 + ED % 3 * 7 + "deg",
        "--distance": 5 + ED % 4 * 1.2 + "rem",
        "--delay": ED % 5 * 30 + "ms"
      })));

    function hc(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(xc, null);
      const aD = ED.getReveals();
      return 0 === aD.length ? null : (0, HD.createPortal)((0, wD.jsx)(Yc, {
        reveal: aD[0],
        onDone: ED.revealed
      }, aD[0].token), (0, BD.d)())
    }

    function Yc(DD) {
      let {
        reveal: ED,
        onDone: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), kD = (0, mD.useRef)(null), TD = "levelUp" === ED.kind ? ED.unlocks : [], vD = 0 === TD.length ? 2600 : 4200;
      return (0, mD.useLayoutEffect)((() => {
        const DD = document.querySelector(".GreenvilleTopBar");
        DD && kD.current.style.setProperty("--top-bar-bottom", `${DD.getBoundingClientRect().bottom}px`)
      }), []), (0, mD.useEffect)((() => {
        const DD = kD.current.animate(zc, {
          duration: vD,
          fill: "both"
        });
        return DD.onfinish = () => {
          aD(ED.token)
        }, () => {
          DD.onfinish = null, DD.cancel()
        }
      }), [ED, vD, aD]), (0, wD.jsxs)("div", {
        ref: kD,
        className: CD()("GreenvilleLevelUpReveal", {
          Plain: 0 === TD.length
        }),
        style: {
          "--reveal-ms": `${vD}ms`,
          "--unlock-count": TD.length
        },
        role: "status",
        children: [TD.length > 0 && (0, wD.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, wD.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, wD.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, wD.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, wD.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: lc.map(((DD, ED) => (0, wD.jsx)("span", {
                style: DD
              }, ED)))
            }), (0, wD.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: TD.map((DD => (0, wD.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, wD.jsx)(jD.e, {
                  itemName: DD.item,
                  amount: 0
                })
              }, `${DD.level}|${DD.nameKey}`)))
            })]
          })
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === ED.kind && (0, wD.jsx)(Uc, {
            levelUp: ED
          }), "celebration" === ED.kind && (0, wD.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: cD(fc[ED.celebration], {
              gold: (0, EE.f)(ED.gold)
            })
          })]
        })]
      })
    }

    function Uc(DD) {
      let {
        levelUp: {
          job: ED,
          level: aD,
          unlocks: cD
        }
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), kD = mD(`greenvilleGame:${ED}`);
      return (0, wD.jsxs)(wD.Fragment, {
        children: [cD.length > 0 && (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: mD("greenvilleGame:levelUpUnlockHeading", {
              job: kD,
              level: 1 === cD.length ? cD[0].level : aD
            })
          }), (0, wD.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: cD.map((DD => (0, wD.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: mD(DD.nameKey)
            }, `${DD.level}|${DD.nameKey}`)))
          })]
        }), 0 === cD.length && (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: mD("greenvilleGame:levelUpHeading")
          }), (0, wD.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: mD("greenvilleGame:jobLevel", {
              job: kD,
              level: aD
            })
          })]
        })]
      })
    }
    const pc = "greenvilleMarketView";

    function gc(DD) {
      return DD.map((DD => {
        let [ED, aD, cD, mD, kD, TD] = DD;
        return {
          key: `${ED}|${aD}|${cD}|${mD}|${kD}`,
          icon: ED,
          target: [aD, cD, mD],
          item: kD,
          label: TD
        }
      }))
    }

    function Zc(DD, ED) {
      return ED > 0 ? DD + ED : 0
    }
    class Oc {
      constructor(DD) {
        this.Ou = DD, this.view = null
      }
      getView() {
        return this.view
      }
      Wy(DD) {
        const ED = performance.now();
        switch (DD[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [aD, cD, mD, kD, TD, vD] = DD;
            this.view = {
              job: {
                kind: aD,
                goods: cD,
                shelves: kD,
                speedyEndsAt: Zc(ED, TD),
                onTimeEndsAt: Zc(ED, vD)
              },
              waypoints: gc(mD)
            };
            break
          }
          case "marketStock": {
            const [aD, cD, mD, kD, TD] = DD;
            this.view = {
              job: {
                kind: aD,
                goods: cD,
                shelves: [],
                speedyEndsAt: Zc(ED, kD),
                onTimeEndsAt: Zc(ED, TD)
              },
              waypoints: gc(mD)
            };
            break
          }
          case "marketDeliver": {
            const [aD, cD, mD, kD, TD, vD] = DD;
            this.view = {
              job: {
                kind: aD,
                parcelsLeft: cD,
                delivered: mD,
                gold: kD,
                endsAt: ED + vD
              },
              waypoints: gc(TD)
            };
            break
          }
        }
        this.Ou(this.view)
      }
    }
    var dc = aD(43139);
    const Dm = [{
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

    function Em(DD) {
      var ED;
      let {
        controller: aD
      } = DD;
      (0, eD.i)(pc, null);
      const cD = null === (ED = aD.getView()) || void 0 === ED ? void 0 : ED.job;
      return "marketDeliver" !== (null === cD || void 0 === cD ? void 0 : cD.kind) ? null : (0, wD.jsx)(FD.e, {
        placement: "topCentre",
        children: (0, wD.jsx)(am, {
          endsAt: cD.endsAt,
          delivered: cD.delivered
        })
      })
    }

    function am(DD) {
      let {
        endsAt: ED,
        delivered: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), kD = (0, dc.i)(ED), TD = (0, mD.useRef)(null), vD = (0, mD.useRef)(null), nD = (0, mD.useRef)({
        endsAt: ED,
        delivered: aD
      }), [sD, uD] = (0, mD.useState)(null);
      return (0, mD.useLayoutEffect)((() => {
        const DD = aD > nD.current.delivered ? Math.round((ED - nD.current.endsAt) / 1e3) : 0;
        var cD;
        (nD.current = {
          endsAt: ED,
          delivered: aD
        }, DD <= 0) || (uD((ED => {
          var aD;
          return {
            seconds: DD,
            token: (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.token) && void 0 !== aD ? aD : 0) + 1
          }
        })), (0, ID.e)() || (null === (cD = vD.current) || void 0 === cD || cD.cancel(), vD.current = TD.current.animate(Dm, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [ED, aD]), (0, mD.useEffect)((() => () => {
        var DD;
        null === (DD = vD.current) || void 0 === DD || DD.cancel()
      }), []), (0, wD.jsxs)("div", {
        className: CD()("GreenvilleMarketCountdown Market", {
          Urgent: kD < 10
        }),
        role: "timer",
        children: [(0, wD.jsx)("div", {
          ref: TD,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, dc.b)(kD)
        }), null !== sD && (0, wD.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            uD(null)
          },
          children: cD("greenvilleGame:marketCountdownAdded", {
            seconds: sD.seconds
          })
        }, sD.token)]
      })
    }

    function cm(DD) {
      var ED;
      let {
        controller: aD
      } = DD;
      (0, eD.i)(pc, null);
      const cD = null === (ED = aD.getView()) || void 0 === ED ? void 0 : ED.job;
      return cD ? (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === cD.kind && (0, wD.jsx)(Tm, {
          shift: cD
        }), "marketDeliver" !== cD.kind && (0, wD.jsx)(mm, {
          task: cD
        })]
      }) : null
    }

    function mm(DD) {
      let {
        task: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)(), cD = "marketPick" === ED.kind && ED.goods.every((DD => {
        let [, ED] = DD;
        return 0 === ED
      }));
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aD("marketPick" === ED.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, wD.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ED.goods.map((DD => {
            let [ED, cD, mD] = DD;
            return (0, wD.jsxs)("li", {
              className: CD()("GreenvilleTrackerRow", {
                Done: 0 === cD
              }),
              children: [(0, wD.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, wD.jsx)(jD.e, {
                  itemName: ED,
                  amount: 0
                })
              }), (0, wD.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, nc.g)(aD, ED)
              }), (0, wD.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [mD - cD, "/", mD]
              })]
            }, ED)
          }))
        }), cD && (0, wD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aD("greenvilleGame:marketPanelReturn")
        }), (0, wD.jsx)(km, {
          speedyEndsAt: ED.speedyEndsAt,
          onTimeEndsAt: ED.onTimeEndsAt
        })]
      })
    }

    function km(DD) {
      let {
        speedyEndsAt: ED,
        onTimeEndsAt: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), mD = (0, dc.i)(ED), kD = (0, dc.i)(aD);
      return mD > 0 ? (0, wD.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: cD("greenvilleGame:marketPanelSpeedy", {
          seconds: mD
        })
      }) : kD > 0 ? (0, wD.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: cD("greenvilleGame:marketPanelOnTime", {
          seconds: kD
        })
      }) : null
    }

    function Tm(DD) {
      let {
        shift: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: aD("greenvilleGame:marketPanelDeliveries")
        }), (0, wD.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, wD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aD("greenvilleGame:marketPanelParcels")
            }), (0, wD.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ED.parcelsLeft
            })]
          }), (0, wD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aD("greenvilleGame:marketPanelDelivered")
            }), (0, wD.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ED.delivered
            })]
          }), (0, wD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: aD("greenvilleGame:marketPanelEarned")
            }), (0, wD.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, wD.jsx)(jD.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, wD.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, EE.f)(ED.gold)
            })]
          })]
        }), 0 === ED.parcelsLeft && (0, wD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: aD("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var nm = aD(66229);
    const sm = [1, .8, .2],
      Im = .02,
      um = [];
    class ym {
      constructor(DD, ED) {
        this.api = DD, this.market = ED, this.shelves = um, this.goods = new Map
      }
      frame() {
        var DD;
        const ED = null === (DD = this.market.getView()) || void 0 === DD ? void 0 : DD.job,
          aD = "marketPick" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? ED.shelves : um;
        if (aD !== this.shelves) {
          this.shelves = aD;
          for (const [DD, ED] of this.goods) {
            aD.some((ED => {
              let [aD] = ED;
              return aD === DD
            })) || (this.disposeMeshes(ED), this.goods.delete(DD))
          }
          for (const [DD, ED] of aD) this.goods.has(DD) || this.goods.set(DD, [this.buildMesh(ED, !1), this.buildMesh(ED, !0)])
        }
      }
      dispose() {
        for (const DD of this.goods.values()) this.disposeMeshes(DD);
        this.goods.clear(), this.shelves = um
      }
      buildMesh(DD, ED) {
        const aD = [DD[0], DD[1], DD[2]],
          cD = [],
          mD = [];
        for (let kD = 0; kD < DD.length; kD += 6) {
          const TD = [DD[kD] - aD[0] - Im, DD[kD + 1] - aD[1] - Im, DD[kD + 2] - aD[2] - Im],
            vD = [DD[kD + 3] - aD[0] + Im, DD[kD + 4] - aD[1] + Im, DD[kD + 5] - aD[2] + Im],
            nD = [vD[0] - TD[0], vD[1] - TD[1], vD[2] - TD[2]],
            sD = [(TD[0] + vD[0]) / 2, (TD[1] + vD[1]) / 2, (TD[2] + vD[2]) / 2];
          ED ? (0, nm.c)(cD, mD, sD, nD, .06) : (0, nm.h)(cD, mD, sD, nD)
        }
        return this.api.createGameMesh({
          positions: cD,
          indices: mD
        }, {
          rgb: sm,
          alpha: ED ? .85 : .14
        }, aD)
      }
      disposeMeshes(DD) {
        for (const ED of DD) this.api.disposeGameMesh(ED)
      }
    }
    const Sm = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Cm = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Fm(DD) {
      let {
        market: ED,
        markers: aD
      } = DD;
      (0, eD.i)(pc, null);
      const cD = ED.getView();
      if (null === cD || void 0 === cD || !cD.waypoints.length) return null;
      const {
        job: mD,
        waypoints: kD
      } = cD, TD = "marketDeliver" === mD.kind ? [] : mD.goods;
      return (0, wD.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: kD.map((DD => {
          var ED, cD;
          return (0, wD.jsx)(jm, {
            waypoint: DD,
            left: null !== (ED = null === (cD = TD.find((ED => {
              let [aD] = ED;
              return aD === DD.item
            }))) || void 0 === cD ? void 0 : cD[1]) && void 0 !== ED ? ED : null,
            bind: aD.waypoints.bindMarker(DD.key)
          }, DD.key)
        }))
      })
    }

    function jm(DD) {
      let {
        waypoint: {
          icon: ED,
          item: aD,
          label: cD
        },
        left: mD,
        bind: kD
      } = DD;
      return (0, wD.jsxs)(Vm, {
        bind: kD,
        look: Cm[ED],
        label: cD,
        children: [null !== aD && (0, wD.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, wD.jsx)(jD.e, {
            itemName: aD,
            amount: 0
          })
        }), null !== mD && (0, wD.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", mD]
        }), null === aD && (0, wD.jsx)(ME.e, {
          name: Sm[ED]
        })]
      })
    }

    function Vm(DD) {
      let {
        bind: ED,
        look: aD,
        label: cD,
        extra: mD,
        children: kD
      } = DD;
      return (0, wD.jsxs)("div", {
        ref: ED,
        className: CD()("GreenvilleMarketWaypoint", {
          House: "house" === aD,
          Shelf: "shelf" === aD
        }),
        children: ["house" === aD && (0, wD.jsx)(em, {}), (0, wD.jsx)(cE.c, {
          level: "plain" === aD ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: kD
        }), mD, (0, wD.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== cD && (0, wD.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: cD
          }), (0, wD.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function em() {
      const DD = (0, mD.useRef)(null);
      return (0, fa.b)(DD), (0, wD.jsx)("span", {
        ref: DD,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const bm = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Wm {
      constructor(DD) {
        this.market = DD, this.waypoints = new sD.c(bm, "greenvilleGame:marketDistance")
      }
      frame(DD, ED) {
        this.waypoints.setRender(DD);
        const aD = this.market.getView();
        if (aD && this.waypoints.hasMarkers())
          for (const {
              key: cD,
              icon: mD,
              target: kD
            }
            of aD.waypoints) {
            const [DD, TD, vD] = kD;
            if (this.waypoints.update(cD, DD, TD + 1, vD, ED), "marketShelf" === mD && "marketPick" === aD.job.kind) {
              const aD = null !== ED && Math.hypot(DD - ED[0], vD - ED[2]) < 6;
              this.waypoints.toggleClass(cD, "Near", aD)
            }
          }
      }
    }
    const wm = "greenvilleMapView",
      Mm = {
        open: !1
      };
    class Am extends eE {
      constructor(DD, ED, aD) {
        super(Mm, DD, ED), this.nav = aD, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(DD) {
        super.set(DD), this.nav.setFullMapOpen(DD.open)
      }
    }
    var Pm = aD(66658),
      Nm = aD(66670);
    const Gm = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function tm(DD, ED) {
      return ED.map(((ED, aD) => {
        const cD = ED.lastIndexOf(" "),
          mD = ED.slice(cD + 1);
        let kD = Gm[mD];
        return void 0 === kD && (console.warn(`Greenville street "${ED}" has no suffix abbreviation`), kD = mD), {
          axis: DD,
          line: aD,
          name: ED,
          shortName: ED.slice(0, cD),
          suffix: kD
        }
      }))
    }
    const Km = {
        eastWest: tm("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: tm("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Hm = {
        kind: "outside"
      };

    function Qm(DD, ED, aD) {
      return 100 * (DD + 1) + ED + (aD ? 1 : 0)
    }

    function rm(DD, ED, aD, cD) {
      return {
        x0: Mc + DD,
        z0: Mc + ED,
        x1: Mc + DD + aD - 1,
        z1: Mc + ED + cD - 1
      }
    }
    let qm = null;

    function Bm(DD, ED, aD, cD) {
      if (cD && "outside" !== cD.kind) {
        const {
          box: aD
        } = cD;
        if (!Gc(aD, DD, ED) && Gc({
            x0: aD.x0 - 2,
            z0: aD.z0 - 2,
            x1: aD.x1 + 2,
            z1: aD.z1 + 2
          }, DD, ED)) return cD
      }
      return function(DD, ED, aD) {
        const {
          eastWest: cD,
          northSouth: mD
        } = Km;
        switch (DD.kind) {
          case "outside":
            return Hm;
          case "street": {
            const ED = DD.segment * Pc + Ac,
              aD = DD.line * Pc;
            return {
              kind: "street",
              box: "eastWest" === DD.axis ? rm(ED, aD, Pc - Ac, Ac) : rm(aD, ED, Ac, Pc - Ac),
              street: Km[DD.axis][DD.line],
              block: 100 * (DD.segment + 1)
            }
          }
          case "junction": {
            const kD = rm(DD.column * Pc, DD.row * Pc, Ac, Ac),
              TD = [cD[DD.row], mD[DD.column]],
              vD = "street" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? aD.street : "junction" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? aD.along : null,
              nD = vD && TD.includes(vD) ? vD : Math.abs(Math.sin(ED)) > Math.abs(Math.cos(ED)) ? TD[0] : TD[1];
            return {
              kind: "junction",
              box: kD,
              along: nD,
              cross: nD === TD[0] ? TD[1] : TD[0]
            }
          }
          case "plot": {
            const ED = DD.column * Pc + Ac + DD.dx * Ac,
              aD = DD.row * Pc + Ac + DD.dz * Ac,
              mD = 0 === DD.dz;
            return {
              kind: "plot",
              box: rm(ED, aD, Ac, Ac),
              plotId: (kD = (Mc + ED) / Ac, TD = (Mc + aD) / Ac, qm || (qm = new Map(Qc().map(((DD, ED) => {
                let {
                  chunk: aD
                } = DD;
                return [`${aD[0]},${aD[2]}`, ED + 1]
              })))), qm.get(`${kD},${TD}`)),
              number: Qm(DD.column, 0 === DD.dx ? 30 : 70, mD),
              street: cD[mD ? DD.row : DD.row + 1],
              neighbourhood: DD.neighbourhood
            }
          }
          case "tile": {
            const {
              column: ED,
              row: aD,
              district: mD
            } = DD;
            return {
              kind: "tile",
              box: rm(ED * Pc + Ac, aD * Pc + Ac, Pc - Ac, Pc - Ac),
              district: mD,
              number: Qm(ED, 50, !0),
              street: cD[aD]
            }
          }
        }
        var kD, TD
      }(function(DD, ED) {
        const aD = DD - Mc,
          cD = ED - Mc;
        if (aD < 0 || cD < 0 || aD >= Nc || cD >= Nc) return {
          kind: "outside"
        };
        const mD = Math.floor(aD / Pc),
          kD = Math.floor(cD / Pc),
          TD = aD - mD * Pc - Ac,
          vD = cD - kD * Pc - Ac;
        if (TD < 0 && vD < 0) return {
          kind: "junction",
          column: mD,
          row: kD
        };
        if (vD < 0) return {
          kind: "street",
          axis: "eastWest",
          line: kD,
          segment: mD
        };
        if (TD < 0) return {
          kind: "street",
          axis: "northSouth",
          line: mD,
          segment: kD
        };
        const nD = tc[kD][mD];
        return "residential" === nD.kind ? {
          kind: "plot",
          column: mD,
          row: kD,
          dx: Math.floor(TD / Ac),
          dz: Math.floor(vD / Ac),
          neighbourhood: nD.name
        } : {
          kind: "tile",
          column: mD,
          row: kD,
          district: nD.district
        }
      }(DD, ED), aD, cD)
    }

    function Jm(DD) {
      switch (DD.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${DD.along.name}|${DD.cross.name}`;
        case "plot":
        case "tile":
          return `${DD.kind}|${DD.number}|${DD.street.name}`;
        case "street":
          return `street|${DD.block}|${DD.street.name}`
      }
    }
    const Rm = bc.f.Sy,
      Xm = {
        origin: Mc,
        size: Nc,
        jE: -2 * Rm,
        VE: 4 * Rm
      },
      om = new Set(["quarry", "industry"]);
    const Lm = {
        origin: 1562 * Rm,
        size: 13 * Rm,
        jE: 0,
        VE: 5 * Rm
      },
      xm = aD.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var im = aD(66684),
      zm = aD(66661),
      fm = aD(44052),
      lm = aD(44046),
      hm = aD(905);
    const Ym = bc.f.Sy;
    class Um {
      constructor(DD, ED, aD) {
        this.api = DD, this.map = ED, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Ym, Ym), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.ZC = !1, this.ids = new Uint16Array(Ym * Ym), this.tops = new Int32Array(Ym * Ym), this.edgeIds = new Uint16Array(Ym), this.edgeTops = new Int32Array(Ym), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = DD => {
          this.cancelIdle = null;
          let ED = !1;
          const aD = performance.now();
          let cD = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const mD of this.order) {
              if (!this.readVersions(mD)) continue;
              const kD = !DD.didTimeout && DD.timeRemaining() < 2;
              if (!cD && (kD || performance.now() - aD > 6)) {
                ED = !0;
                break
              }
              cD = !1, this.versions.set(this.current, mD * this.layers), this.paint(mD % this.columns, Math.floor(mD / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(ED ? 0 : 500)
        };
        const {
          origin: cD,
          size: mD,
          jE: kD,
          VE: TD
        } = ED.area;
        this.columns = mD / Ym, this.lowestLayer = kD / Ym, this.layers = (TD - kD) / Ym, this.plots = new Set(aD.map((DD => {
          let {
            chunkX: ED,
            chunkZ: aD
          } = DD;
          return aD * this.columns + ED
        }))), this.heights = new Int32Array(mD * mD).fill(fm.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = mD, this.canvas.height = mD, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== aD.length ? (this.focusOn(cD + mD / 2, cD + mD / 2), Promise.all([(0, lm.e)(), this.drawBakedMap()]).then((DD => {
          let [ED] = DD;
          this.colours = {
            lookup: ED,
            drawn: ED.getDrawnIds()
          }
        }), (DD => {
          console.error("Greenville map: block colours failed to load", DD)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(DD) {
        this.host = DD, null === DD || void 0 === DD || DD.replaceChildren(this.canvas)
      }
      focusOn(DD, ED) {
        const {
          columns: aD
        } = this, {
          origin: cD
        } = this.map.area, mD = Math.min(aD - 1, Math.max(0, Math.floor((DD - cD) / Ym))), kD = Math.min(aD - 1, Math.max(0, Math.floor((ED - cD) / Ym)));
        mD === this.focus.column && kD === this.focus.row || (this.focus = {
          column: mD,
          row: kD
        }, this.order = [...this.plots].sort(((DD, ED) => Math.hypot(DD % aD - mD, Math.floor(DD / aD) - kD) - Math.hypot(ED % aD - mD, Math.floor(ED / aD) - kD))))
      }
      forget(DD, ED) {
        const aD = ED * this.columns + DD;
        this.stale[aD] = 1, this.versions.fill(NaN, aD * this.layers, (aD + 1) * this.layers)
      }
      dispose() {
        var DD, ED;
        null !== this.timer && clearTimeout(this.timer), null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.host = null, this.ZC = !0, null === (ED = this.baked) || void 0 === ED || ED.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const DD = await fetch(this.map.imageUrl);
          if (!DD.ok) throw new Error(`HTTP ${DD.status}`);
          const ED = await createImageBitmap(await DD.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.ZC) return void ED.close();
          this.baked = ED, this.context.drawImage(ED, 0, 0)
        } catch (DD) {
          console.error("Greenville map: the baked map failed to load", DD)
        }
      }
      schedule(DD) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, hm.f)(this.pass, {
            timeoutMs: 1e3
          })
        }), DD)
      }
      readVersions(DD) {
        const {
          origin: ED
        } = this.map.area, aD = ED / Ym + DD % this.columns, cD = ED / Ym + Math.floor(DD / this.columns);
        let mD = !1;
        for (let TD = 0; TD < this.layers; TD++) {
          var kD;
          const ED = null !== (kD = this.api.getChunkVersion(aD, this.lowestLayer + TD, cD)) && void 0 !== kD ? kD : 0;
          this.current[TD] = ED, mD ||= ED !== this.versions[DD * this.layers + TD]
        }
        return mD
      }
      repaintIfPainted(DD, ED) {
        const aD = ED * this.columns + DD;
        DD < this.columns && ED < this.columns && 1 === this.painted[aD] && this.versions.fill(NaN, aD * this.layers, (aD + 1) * this.layers)
      }
      storeHeights(DD, ED) {
        const {
          size: aD
        } = this.map.area;
        let cD = !1,
          mD = !1;
        for (let kD = 0; kD < this.ids.length; kD++) {
          const TD = kD % Ym,
            vD = Math.floor(kD / Ym),
            nD = (ED * Ym + vD) * aD + DD * Ym + TD,
            sD = 0 === this.ids[kD] ? fm.f : this.tops[kD];
          this.heights[nD] !== sD && (cD ||= TD === Ym - 1, mD ||= vD === Ym - 1, this.heights[nD] = sD)
        }
        cD && this.repaintIfPainted(DD + 1, ED), mD && this.repaintIfPainted(DD, ED + 1)
      }
      readEdgeHeights(DD, ED, aD, cD, mD) {
        const {
          origin: kD,
          size: TD,
          jE: vD,
          VE: nD
        } = this.map.area;
        this.api.readColumnTops(DD, ED, aD, cD, vD, nD, mD, this.edgeIds, this.edgeTops);
        const sD = aD - DD;
        for (let ID = 0; ID < Ym; ID++) {
          const aD = (ED - kD + Math.floor(ID / sD)) * TD + DD - kD + ID % sD;
          this.heights[aD] = 0 === this.edgeIds[ID] ? fm.f : this.edgeTops[ID]
        }
      }
      paint(DD, ED, aD, cD) {
        const {
          origin: mD,
          size: kD,
          jE: TD,
          VE: vD
        } = this.map.area, nD = ED * this.columns + DD, sD = 1 === this.stale[nD];
        this.stale[nD] = 0;
        const ID = mD + DD * Ym,
          uD = mD + ED * Ym,
          yD = kD - (DD + 1) * Ym,
          {
            ids: SD,
            tops: CD,
            heights: FD
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(sD && (this.context.clearRect(yD, ED * Ym, Ym, Ym), this.baked && this.context.drawImage(this.baked, yD, ED * Ym, Ym, Ym, yD, ED * Ym, Ym, Ym), SD.fill(0), this.storeHeights(DD, ED)));
        this.painted[nD] = 1, this.api.readColumnTops(ID, uD, ID + Ym, uD + Ym, TD, vD, cD, SD, CD), this.storeHeights(DD, ED), this.plots.has(nD - 1) || this.readEdgeHeights(ID - 1, uD, ID, uD + Ym, cD), this.plots.has(nD - this.columns) || this.readEdgeHeights(ID, uD - 1, ID + Ym, uD, cD);
        const jD = this.image.data;
        for (let VD = 0; VD < Ym; VD++)
          for (let cD = 0; cD < Ym; cD++) {
            const mD = 4 * (VD * Ym + Ym - 1 - cD),
              TD = SD[VD * Ym + cD];
            if (0 === TD) {
              jD[mD + 3] = 0;
              continue
            }
            const vD = DD * Ym + cD,
              nD = ED * Ym + VD;
            aD.drawPixel(jD, mD, TD, CD[VD * Ym + cD], FD[(nD - 1) * kD + vD], FD[nD * kD + vD - 1])
          }
        this.context.putImageData(this.image, yD, ED * Ym)
      }
    }
    const pm = 5 * Math.PI / 180,
      gm = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Zm {
      constructor(DD) {
        this.onTerrainHost = DD, this.terrainHost = null, this.Py = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...gm
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = DD => {
          this.terrainHost = DD, this.onTerrainHost()
        }, this.mountWorld = DD => {
          var ED;
          this.Py = DD, this.written = {
            ...gm
          }, null === (ED = this.worldResize) || void 0 === ED || ED.disconnect(), this.worldResize = null, DD && (this.worldResize = new ResizeObserver((DD => {
            let [ED] = DD;
            this.worldPx = {
              width: ED.contentRect.width,
              height: ED.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(DD))
        }, this.mountArrow = DD => {
          var ED;
          this.arrowTrack = DD, this.arrow = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".GreenvilleNavArrow")) && void 0 !== ED ? ED : null, this.written = {
            ...gm
          }
        }, this.mountGoal = DD => {
          this.goalTrack = DD, DD && (DD.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(DD) {
        this.goal = DD, this.goalTrack && (this.goalTrack.hidden = null === DD), this.written.left = NaN
      }
      write(DD, ED, aD, cD, mD, kD, TD) {
        const {
          Py: vD,
          arrowTrack: nD,
          arrow: sD,
          written: ID
        } = this;
        if (!vD || !nD || !sD) return;
        const uD = Math.abs(Math.atan2(Math.sin(aD - ID.heading), Math.cos(aD - ID.heading))),
          yD = kD !== ID.scale,
          {
            width: SD,
            height: CD
          } = this.worldPx,
          FD = yD || !(Math.hypot((cD - ID.left) * SD, (mD - ID.top) * CD) < 1),
          jD = yD || !(Math.hypot(DD - ID.u, ED - ID.v) * Math.min(SD, CD) * kD < 1);
        FD && (this.written.left = cD, this.written.top = mD, vD.style.transform = `translate(${100*cD}%, ${100*mD}%) scale(${kD})`, this.writeGoal(cD, mD, kD)), jD && (this.written.u = DD, this.written.v = ED, nD.style.transform = `translate(${100*DD}%, ${100*ED}%)`), (yD || uD >= pm) && (sD.style.transform = `translate(-50%, -50%) scale(${1/kD}) rotate(${180+180*aD/Math.PI}deg)`, this.written.heading = aD), yD && (vD.style.setProperty("--greenville-map-unzoom", String(1 / kD)), vD.style.setProperty("--greenville-map-fade", String(TD)), this.written.scale = kD)
      }
      writeGoal(DD, ED, aD) {
        const {
          goal: cD,
          goalTrack: mD
        } = this;
        if (!cD || !mD) return;
        const kD = DD + cD[0] * aD - .5,
          TD = ED + cD[1] * aD - .5,
          vD = Math.min(1, .4 / Math.max(Math.abs(kD), Math.abs(TD)));
        mD.style.transform = `translate(${100*(.5+kD*vD)}%, ${100*(.5+TD*vD)}%)`
      }
    }
    const Om = "greenvilleNavAddress",
      dm = "greenvilleNavPlots",
      Dk = "greenvilleNavMarkers",
      Ek = {
        kind: "outside"
      };
    class ak {
      constructor(DD, ED, aD, cD) {
        this.map = DD, this.publishAddress = ED, this.publishPlots = aD, this.publishMarkers = cD, this.address = Ek, this.addressKey = Jm(Ek), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = zm.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Zm(this.placeTerrain), this.fullMap = new Zm(this.placeTerrain);
        const {
          origin: mD,
          size: kD
        } = DD.area;
        this.logLocalScale = Math.log(kD / 80), this.plots = {
          plots: (DD.city ? Qc() : []).map(((DD, ED) => {
            let {
              chunk: aD,
              facing: cD
            } = DD;
            return {
              plotId: ED + 1,
              chunkX: aD[0] - mD / bc.f.Sy,
              chunkZ: aD[2] - mD / bc.f.Sy,
              facing: cD,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(DD) {
        this.terrain = new Um(DD, this.map, this.plots.plots)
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
      setGoal(DD) {
        const {
          origin: ED,
          size: aD
        } = this.map.area;
        this.minimap.setGoal(DD && [(ED + aD - DD.x) / aD, (DD.z - ED) / aD])
      }
      Wy(DD) {
        const ED = [...this.plots.plots];
        for (const [kD, TD, vD] of "plotsAll" === DD[0] ? DD[1] : [DD[1]]) {
          const DD = ED[kD - 1];
          var aD;
          if (DD.state === TD && DD.mine === vD || (ED[kD - 1] = {
              ...DD,
              state: TD,
              mine: vD
            }), DD.state !== TD) null === (aD = this.terrain) || void 0 === aD || aD.forget(DD.chunkX, DD.chunkZ)
        }
        this.plots = {
          plots: ED,
          animate: "plotsOne" === DD[0]
        };
        const cD = ED.find((DD => DD.mine)),
          mD = this.map.area.origin / bc.f.Sy;
        this.homeGate = cD ? function(DD, ED, aD) {
          const cD = DD[0] * wc,
            mD = DD[2] * wc,
            kD = wc / 2 + .5;
          return "north" === ED ? [cD + kD, mD - aD] : [cD + wc - kD, mD + wc + aD]
        }([cD.chunkX + mD, 0, cD.chunkZ + mD], cD.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(DD) {
        this.markers = DD.map((DD => {
          const [ED, aD] = [this.toMapUnits(DD[2]), this.toMapUnits(DD[3])];
          return "mapPlace" === DD[0] ? {
            kind: "place",
            place: DD[1],
            x: ED,
            z: aD
          } : {
            kind: "npc",
            face: null === DD[1] ? "npc" : `npc_${DD[1]}`,
            x: ED,
            z: aD
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(DD) {
        DD !== this.fullMapOpen && (this.fullMapOpen = DD, this.fullMapZoom = zm.i, this.placeTerrain())
      }
      setFullMapZoom(DD) {
        this.fullMapZoom = DD
      }
      frame(DD, ED, aD) {
        if (!ED) return;
        const cD = Math.floor(ED[0]),
          mD = Math.floor(ED[1]),
          kD = Math.floor(ED[2]),
          {
            origin: TD,
            size: vD
          } = this.map.area;
        if (cD !== this.block.x || mD !== this.block.y || kD !== this.block.z) {
          cD === this.block.x && kD === this.block.z || (this.terrain.focusOn(cD, kD), this.address = Bm(cD, kD, DD.cameraHeading, this.address)), this.block = {
            x: cD,
            y: mD,
            z: kD
          };
          const ED = this.map.city && (nD = this.address, sD = mD, ID = this.inSewers, !(sD >= (ID ? -1 : -3)) && ("street" === nD.kind || "junction" === nD.kind || "tile" === nD.kind && !om.has(nD.district))),
            aD = Jm(this.address);
          aD === this.addressKey && ED === this.inSewers || (this.addressKey = aD, this.inSewers = ED, this.publishAddress(this.address))
        }
        var nD, sD, ID;
        const uD = performance.now(),
          yD = function(DD, ED, aD, cD) {
            return !DD || cD || "tile" === ED.kind && "quarry" === ED.district ? 1 : aD || "plot" !== ED.kind && "tile" !== ED.kind ? 0 : 1
          }(this.map.city, this.address, aD, this.inSewers);
        if (this.zoom !== yD) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const DD = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(uD - this.lastFrameMs) / 150);
          this.zoom += (yD - this.zoom) * (Number.isNaN(DD) ? 1 : DD), Math.abs(yD - this.zoom) < .002 && (this.zoom = yD)
        }
        this.lastFrameMs = uD;
        const SD = (TD + vD - ED[0]) / vD,
          CD = (ED[2] - TD) / vD,
          FD = DD.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: DD,
            x: ED,
            y: aD
          } = this.fullMapZoom;
          this.fullMap.write(SD, CD, FD, ED, aD, DD, 0)
        } else if (this.isMapShown()) {
          const DD = Math.exp(this.zoom * this.logLocalScale),
            ED = SD + (.5 - SD) * this.zoom - SD * DD,
            aD = CD + (.5 - CD) * this.zoom - CD * DD;
          this.minimap.write(SD, CD, FD, ED, aD, DD, this.zoom)
        }
      }
      toMapUnits(DD) {
        return (DD - this.map.area.origin) / bc.f.Sy
      }
    }
    const ck = Nc / bc.f.Sy,
      mk = `matrix(-1 0 0 1 ${ck} 0)`,
      kk = .08,
      Tk = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      vk = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      nk = {
        quarry: rc.mining,
        industry: rc.demolition,
        market: rc.market,
        lumberMill: rc.woodcutting,
        farm: rc.farming,
        dealership: "Light Blue Car"
      },
      sk = {
        drillBay: rc.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: rc.demolition,
        farmField: rc.farming,
        woods: rc.woodcutting
      },
      Ik = tc.flatMap(((DD, ED) => DD.map(((DD, aD) => ({
        tile: DD,
        x: 1 + 3 * aD,
        z: 1 + 3 * ED
      }))))),
      uk = Ik.flatMap((DD => {
        let {
          tile: ED,
          x: aD,
          z: cD
        } = DD;
        return "residential" === ED.kind ? [] : [{
          tile: ED,
          x: aD,
          z: cD
        }]
      })),
      yk = Ik.flatMap((DD => {
        let {
          tile: ED,
          x: aD,
          z: cD
        } = DD;
        return "residential" === ED.kind ? [{
          name: ED.name,
          x: aD,
          z: cD
        }] : []
      })),
      Sk = [...Km.eastWest, ...Km.northSouth],
      Ck = {
        "--greenville-sewers-fog": 32 / (2 * Nc) * 100 + "%"
      },
      Fk = {
        "--greenville-map-tile": 2 / ck * 100 + "cqw"
      };

    function jk(DD, ED) {
      return {
        left: (ck - DD) / ck * 100 + "%",
        top: ED / ck * 100 + "%"
      }
    }

    function Vk(DD) {
      let {
        axis: ED,
        line: aD
      } = DD;
      const cD = .3,
        mD = 3 * aD + cD,
        kD = ck - .6;
      return "eastWest" === ED ? {
        x: cD,
        y: mD,
        width: kD,
        height: .4
      } : {
        x: mD,
        y: cD,
        width: .4,
        height: kD
      }
    }

    function ek(DD) {
      let {
        controller: ED,
        full: aD = !1
      } = DD;
      const cD = aD ? ED.fullMap : ED.minimap;
      (0, eD.i)(dm, null), (0, eD.i)(Om, null);
      const mD = ED.isInSewers(),
        {
          plots: kD,
          animate: TD
        } = ED.getPlots(),
        {
          city: vD
        } = ED.map;
      return (0, wD.jsxs)("div", {
        className: CD()("GreenvilleNavMap", {
          Full: aD,
          Sewers: mD
        }),
        style: aD ? Fk : void 0,
        children: [(0, wD.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: cD.mountWorld,
          children: (0, wD.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [vD && (0, wD.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${ck} ${ck}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, wD.jsxs)("g", {
                transform: mk,
                children: [(0, wD.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: ck,
                  height: ck
                }), Sk.map((DD => (0, wD.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Vk(DD)
                }, DD.name))), uk.map((DD => {
                  let {
                    tile: ED,
                    x: aD,
                    z: cD
                  } = DD;
                  return (0, wD.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": ED.district,
                    x: aD,
                    y: cD,
                    width: 2,
                    height: 2
                  }, ED.district)
                })), kD.map((DD => (0, wD.jsx)(wk, {
                  plot: DD,
                  animate: TD
                }, DD.plotId)))]
              })
            }), (0, wD.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: cD.mountTerrain
            }), vD && (0, wD.jsxs)(wD.Fragment, {
              children: [(0, wD.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${ck} ${ck}`,
                preserveAspectRatio: "none",
                children: (0, wD.jsx)("g", {
                  transform: mk,
                  children: kD.map((DD => (0, wD.jsx)("rect", {
                    className: CD()("GreenvilleNavLot", {
                      Vacant: "vacant" === DD.state,
                      Loading: "loading" === DD.state,
                      Mine: DD.mine
                    }),
                    x: DD.chunkX + kk,
                    y: DD.chunkZ + kk,
                    width: .84,
                    height: .84
                  }, DD.plotId)))
                })
              }), mD && (0, wD.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: xm,
                alt: "",
                draggable: !1
              }), uk.map((DD => {
                let {
                  tile: ED,
                  x: aD,
                  z: cD
                } = DD;
                const mD = nk[ED.district];
                return mD && (0, wD.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: jk(aD + 1, cD + 1),
                  children: (0, wD.jsx)(jD.e, {
                    itemName: mD,
                    amount: 0
                  })
                }, ED.district)
              })), aD && (0, wD.jsx)(bk, {}), (0, wD.jsx)(Wk, {
                controller: ED
              })]
            }), (0, wD.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: cD.mountArrow,
              children: [mD && (0, wD.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Ck
              }), (0, wD.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, wD.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, wD.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), kD.map((DD => DD.mine && (0, wD.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: jk(DD.chunkX + .5, DD.chunkZ + ("north" === DD.facing ? 0 : 1)),
              children: (0, wD.jsx)(ME.e, {
                name: "house"
              })
            }, DD.plotId)))]
          })
        }), !aD && (0, wD.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: ED.minimap.mountGoal,
          children: (0, wD.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, wD.jsx)(ME.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function bk() {
      return (0, wD.jsxs)(wD.Fragment, {
        children: [uk.map((DD => {
          let {
            tile: ED,
            x: aD,
            z: cD
          } = DD;
          return (0, wD.jsx)("span", {
            className: CD()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: ED.district in nk
            }),
            style: jk(aD + 1, cD + 1),
            children: Kc[ED.district]
          }, ED.district)
        })), yk.map((DD => {
          let {
            name: ED,
            x: aD,
            z: cD
          } = DD;
          return (0, wD.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: jk(aD + 1, cD + 1),
            children: ED
          }, ED)
        }))]
      })
    }

    function Wk(DD) {
      let {
        controller: ED
      } = DD;
      return (0, eD.i)(Dk, null), (0, wD.jsx)(wD.Fragment, {
        children: ED.getMarkers().map(((DD, ED) => (0, wD.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: jk(DD.x, DD.z),
          children: ["npc" === DD.kind && (0, wD.jsx)(im.e, {
            icon: DD.face
          }), "place" === DD.kind && (0, wD.jsx)(jD.e, {
            itemName: sk[DD.place],
            amount: 0
          })]
        }, ED)))
      })
    }
    const wk = (0, mD.memo)((function(DD) {
      let {
        plot: ED,
        animate: aD
      } = DD;
      const cD = (0, mD.useRef)(null),
        kD = (0, mD.useRef)(ED.state),
        TD = (0, mD.useRef)(null);
      return (0, mD.useLayoutEffect)((() => {
        var DD;
        const mD = kD.current;
        kD.current = ED.state, mD !== ED.state && (null === (DD = TD.current) || void 0 === DD || DD.cancel(), aD && !(0, ID.e)() && ("built" === ED.state ? TD.current = cD.current.animate(Tk, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === ED.state && (TD.current = cD.current.animate(vk, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [ED.state]), (0, mD.useEffect)((() => () => {
        var DD;
        null === (DD = TD.current) || void 0 === DD || DD.cancel()
      }), []), (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: ED.chunkX + kk,
          y: ED.chunkZ + kk,
          width: .84,
          height: .84
        }), (0, wD.jsx)("rect", {
          ref: cD,
          className: CD()("GreenvilleNavPlotRoof", {
            Loading: "loading" === ED.state,
            Built: "built" === ED.state,
            Mine: ED.mine
          }),
          x: ED.chunkX + kk,
          y: ED.chunkZ + kk,
          width: .84,
          height: .84
        })]
      })
    }));

    function Mk(DD) {
      let {
        controller: ED,
        nav: aD
      } = DD;
      const cD = (0, eD.i)(wm, ED.getView()),
        {
          t: kD
        } = (0, qD.H)(),
        TD = (0, mD.useRef)(null);
      return (0, wD.jsx)(QE, {
        open: cD.open,
        onDismiss: ED.dismiss,
        title: kD("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, wD.jsxs)("div", {
          ref: TD,
          className: "GreenvilleMapFrame",
          children: [(0, wD.jsx)(ek, {
            controller: aD,
            full: !0
          }), (0, wD.jsx)(Ak, {
            frame: TD,
            nav: aD
          })]
        })
      })
    }

    function Ak(DD) {
      let {
        frame: ED,
        nav: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)(), kD = (0, Nm.b)(ED, !0, "", 1);
      return (0, mD.useEffect)((() => {
        aD.setFullMapZoom(kD.view)
      }), [aD, kD.view]), (0, wD.jsx)(Pm.b, {
        zoom: kD,
        zoomInLabel: cD("greenvilleGame:mapZoomIn"),
        zoomOutLabel: cD("greenvilleGame:mapZoomOut")
      })
    }
    var Pk = aD(2036);

    function Nk(DD) {
      let {
        controller: ED,
        onOpen: aD
      } = DD;
      const [cD, kD] = (0, mD.useState)((() => ED.isMapShown()));
      (0, eD.e)(Om, (() => {
        kD(ED.isMapShown())
      }));
      const TD = (0, VD.b)(),
        {
          isTouchScreen: vD
        } = (0, QD.n)(["isTouchScreen"]),
        {
          t: nD
        } = (0, qD.H)(),
        [sD, ID] = (0, mD.useState)(null);
      return function(DD) {
        (0, mD.useLayoutEffect)((() => {
          if (!DD) return;
          const ED = DD.closest(".GreenvilleHudColumnStack"),
            aD = new ResizeObserver((() => {
              DD.offsetWidth > 0 && ED.style.setProperty("--greenville-map-width", `${DD.offsetWidth}px`)
            }));
          return aD.observe(DD), () => {
            aD.disconnect()
          }
        }), [DD])
      }(sD), (0, wD.jsx)("div", {
        className: CD()("GreenvilleNavRoom", {
          Hidden: TD || !cD
        }),
        children: (0, wD.jsxs)(cE.c, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: ID,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": nD("greenvilleGame:map"),
          ...(0, Pk.g)(aD, "pointerup"),
          onMouseDown: DD => {
            DD.preventDefault()
          },
          children: [(0, wD.jsx)(ek, {
            controller: ED
          }), (0, wD.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [vD && (0, wD.jsx)(ME.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !vD && (0, wD.jsx)(rD.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Gk = aD.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      tk = aD.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Kk = {
        area: Xm,
        imageUrl: Gk,
        city: !0
      },
      Hk = {
        area: Lm,
        imageUrl: tk,
        city: !1
      };

    function Qk(DD) {
      return DD >= 75 ? "face-smile" : DD >= 50 ? "face-diagonal-mouth" : DD >= 25 ? "face-worried" : "face-dizzy"
    }

    function rk(DD) {
      const ED = Math.round(DD);
      return `${ED>0?"+":""}${ED}%`
    }

    function qk(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(uc, null);
      const aD = ED.getMood();
      return aD ? (0, wD.jsx)(FD.e, {
        placement: "statBars",
        children: (0, wD.jsx)(Bk, {
          mood: aD
        })
      }) : null
    }

    function Bk(DD) {
      let {
        mood: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)(), cD = function(DD) {
        const [, ED] = (0, mD.useState)(0);
        return (0, mD.useEffect)((() => {
          const aD = DD - performance.now();
          if (aD <= 0) return;
          const cD = window.setTimeout((() => {
            ED((DD => DD + 1))
          }), aD);
          return () => {
            window.clearTimeout(cD)
          }
        }), [DD]), DD > performance.now()
      }(ED.restedEndsAt), {
        energy: kD,
        breakEvenEnergy: TD,
        luckPercent: vD
      } = ED, nD = null !== vD && void 0 !== vD ? vD : ED.earningsPercent;
      return (0, wD.jsxs)("div", {
        className: CD()("GreenvilleMoodChip", {
          Exhausted: kD < 25,
          Rested: cD,
          Tired: !cD && kD < TD && kD >= 25,
          Drained: !cD && kD < 25
        }),
        role: "img",
        "aria-label": aD("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(kD)
        }),
        children: [(0, wD.jsx)(ME.e, {
          name: Qk(kD),
          className: "GreenvilleMoodChipFace"
        }), cD && (0, wD.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: aD("greenvilleGame:moodRestedGlyph")
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${TD}%`
          },
          children: [(0, wD.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, wD.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,kD))/100})`
              }
            })
          }), (0, wD.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === vD && (0, wD.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, wD.jsx)(jD.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, wD.jsxs)("span", {
          className: CD()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(nD) > 0,
            Negative: Math.round(nD) < 0
          }),
          children: [null !== vD && (0, wD.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: aD("greenvilleGame:luck")
          }), rk(nD)]
        }), ED.adBoosted && (0, wD.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, wD.jsx)(ME.e, {
            name: "bolt"
          })
        })]
      })
    }

    function Jk(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(Ic, null);
      const aD = ED.getPlace();
      return "hudHome" !== (null === aD || void 0 === aD ? void 0 : aD.kind) || null === aD.runStartedAt ? null : (0, wD.jsx)(FD.e, {
        placement: "topCentre",
        children: (0, wD.jsx)(Rk, {
          startedAt: aD.runStartedAt
        })
      })
    }

    function Rk(DD) {
      let {
        startedAt: ED
      } = DD;
      const aD = Math.max(0, Math.floor(-(0, dc.e)(ED)));
      return (0, wD.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, wD.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(aD / 60), ":", String(aD % 60).padStart(2, "0")]
        })
      })
    }
    const Xk = "greenvilleSmugglerView",
      Lk = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class xk extends eE {
      constructor(DD, ED, aD, cD) {
        super(Lk, DD, ED), this.onBought = cD, this.purchases = void 0, this.day = 0, this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.buy = DD => {
          const ED = this.getView();
          ED.open && this.purchases.isEmpty() && !ED.soldOutSlots.includes(DD) && this.purchases.push([this.day, DD])
        }, this.purchases = new jE(((DD, ED) => {
          let [cD, mD] = DD;
          aD(cD, mD, ED)
        }), (() => {}))
      }
      Wy(DD) {
        if ("close" === DD[0]) return void this.close();
        const [ED, aD, cD, mD, kD, TD] = DD;
        null !== TD && this.purchases.takeAnswer(TD[0]);
        const vD = this.getView();
        if ("update" === ED && !vD.open) return;
        this.day = aD;
        const nD = cD.findIndex(((DD, ED) => !kD.includes(ED)));
        let sD = "update" === ED ? vD : Lk;
        if (null !== TD) {
          const [, DD, ED] = TD;
          sD = {
            statusKey: null === DD ? ED : "greenvilleGame:smugglerBought",
            boughtSlot: DD
          }
        }
        const ID = {
          open: !0,
          deals: cD,
          soldOutSlots: kD,
          selected: vD.open ? vD.selected : Math.max(0, nD),
          rotatesAtMs: Date.now() + mD,
          statusKey: sD.statusKey,
          boughtSlot: sD.boughtSlot
        };
        "open" === ED ? this.show(ID) : this.set(ID), null !== TD && null !== TD[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var ik = aD(66714);
    const zk = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function fk(DD) {
      let {
        deal: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)(), [cD, mD] = ED;
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(KE, {
          item: cD
        }), mD > 1 && ` ${aD("greenvilleGame:smugglerAmount",{amount:mD})}`]
      })
    }

    function lk(DD, ED) {
      return DD.boughtSlot === ED ? "bought" : DD.soldOutSlots.includes(ED) ? "soldOut" : "forSale"
    }

    function hk(DD) {
      let [, , ED, aD] = DD;
      return ED < aD
    }

    function Yk(DD) {
      let {
        state: ED,
        deal: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)(wD.Fragment, {
        children: ["bought" === ED && (0, wD.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: cD("greenvilleGame:smugglerJustBought")
        }), "soldOut" === ED && (0, wD.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: cD("greenvilleGame:smugglerSoldOut")
        }), "forSale" === ED && hk(aD) && (0, wD.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, wD.jsx)(ME.e, {
            name: "cloud-fog"
          }), cD("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Uk = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function pk(DD) {
      let {
        view: ED,
        gold: aD,
        controller: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), kD = ED.selected, TD = ED.deals[kD], [vD, , nD, sD] = TD, ID = lk(ED, kD), uD = nD > aD;
      return (0, wD.jsxs)(JE, {
        icon: (0, wD.jsx)(HE, {
          item: vD
        }),
        name: (0, wD.jsx)(fk, {
          deal: TD
        }),
        badges: (0, wD.jsx)(Yk, {
          state: ID,
          deal: TD
        }),
        children: [(0, wD.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, wD.jsxs)("div", {
            children: [(0, wD.jsx)("dt", {
              children: mD("greenvilleGame:smugglerPrice")
            }), (0, wD.jsx)("dd", {
              children: (0, wD.jsx)(ca, {
                amount: nD,
                fullAmount: "forSale" === ID ? sD : nD,
                held: "forSale" === ID ? aD : void 0
              })
            })]
          })
        }), (0, wD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === ID && uD && (0, wD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: mD("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, wD.jsx)(AE.m, {
            disabled: "forSale" !== ID || uD,
            onClick: () => {
              cD.buy(kD)
            },
            children: mD(Uk[ID])
          })]
        })]
      })
    }

    function gk(DD) {
      var ED;
      let {
        controller: aD
      } = DD;
      const cD = (0, eD.i)(Xk, aD.getView()),
        mD = vE(),
        {
          t: kD
        } = (0, qD.H)(),
        TD = (0, ik.c)(zk, cD.rotatesAtMs, cD.open);
      return 0 === cD.deals.length ? null : (0, wD.jsxs)(QE, {
        open: cD.open,
        onDismiss: aD.dismiss,
        title: kD("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, wD.jsx)(ka, {
          children: (0, wD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: TD
          })
        }),
        status: {
          speaker: kD("greenvilleGame:smugglerName"),
          line: kD(null !== (ED = cD.statusKey) && void 0 !== ED ? ED : "greenvilleGame:smugglerIntro")
        },
        children: [(0, wD.jsx)(qE, {
          roomy: !0,
          children: cD.deals.map(((DD, ED) => {
            const [kD, , TD] = DD, vD = lk(cD, ED);
            return (0, wD.jsxs)(BE, {
              icon: (0, wD.jsx)(HE, {
                item: kD
              }),
              name: (0, wD.jsx)(fk, {
                deal: DD
              }),
              selected: ED === cD.selected,
              locked: "soldOut" === vD,
              className: CD()("GreenvilleSmugglerPocket", {
                Bought: "bought" === vD
              }),
              onSelect: () => {
                aD.select(ED)
              },
              children: [(0, wD.jsx)(Yk, {
                state: vD,
                deal: DD
              }), (0, wD.jsx)(ca, {
                amount: TD,
                held: "forSale" === vD ? mD : void 0,
                inTile: !0
              })]
            }, ED)
          }))
        }), (0, wD.jsx)(pk, {
          view: cD,
          gold: mD,
          controller: aD
        })]
      })
    }
    var Zk = aD(7400);
    const Ok = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      dk = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function DT(DD) {
      return DD ? `${DD.number}|${DD.street.name}` : ""
    }

    function ET(DD) {
      let {
        address: ED,
        large: aD,
        rootRef: cD
      } = DD;
      const kD = function(DD) {
          switch (DD.kind) {
            case "junction":
              return [{
                street: DD.along,
                number: null
              }, {
                street: DD.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: DD.street,
                number: DD.number
              }, null];
            case "street":
              return [{
                street: DD.street,
                number: DD.block
              }, null]
          }
        }(ED),
        TD = aD && "plot" === ED.kind ? ED.neighbourhood : null,
        vD = (0, mD.useRef)(null),
        nD = (0, mD.useRef)(null),
        sD = (0, mD.useRef)(kD),
        uD = (0, mD.useRef)({
          large: aD,
          top: 0,
          height: 0
        }),
        yD = (0, mD.useRef)([]),
        SD = (0, mD.useRef)(null);
      (0, mD.useLayoutEffect)((() => {
        const DD = sD.current;
        if (sD.current = kD, (0, ID.e)()) return;
        const ED = [];
        if (DT(DD[0]) !== DT(kD[0]) && ED.push(vD.current.animate(Ok, {
            duration: 180,
            easing: "ease-out"
          })), kD[1] && !DD[1] && ED.push(nD.current.animate(dk, {
            duration: 220,
            easing: "ease-out"
          })), ED.length > 0) {
          for (const DD of yD.current) DD.cancel();
          yD.current = ED
        }
      }), [DT(kD[0]), DT(kD[1])]), (0, mD.useLayoutEffect)((() => {
        var DD;
        const ED = cD.current,
          mD = uD.current;
        uD.current = {
          large: aD,
          top: ED.offsetTop,
          height: ED.offsetHeight
        }, mD.large === aD || 0 === mD.height || 0 === ED.offsetHeight || (0, ID.e)() || (null === (DD = SD.current) || void 0 === DD || DD.cancel(), SD.current = ED.animate([{
          transform: `translateY(${mD.top-ED.offsetTop}px) scale(${mD.height/ED.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [aD, TD, DT(kD[0]), DT(kD[1])]), (0, mD.useEffect)((() => {
        const DD = cD.current,
          ED = new ResizeObserver((() => {
            uD.current = {
              ...uD.current,
              top: DD.offsetTop,
              height: DD.offsetHeight
            }
          }));
        return ED.observe(DD.parentElement), () => {
          var DD;
          ED.disconnect();
          for (const ED of yD.current) ED.cancel();
          null === (DD = SD.current) || void 0 === DD || DD.cancel()
        }
      }), [cD]);
      const [FD, jD] = kD;
      return (0, wD.jsxs)("div", {
        ref: cD,
        className: CD()("GreenvilleNavSign", {
          Large: aD
        }),
        children: [(0, wD.jsxs)(cE.c, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== TD && (0, wD.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: TD
          }), (0, wD.jsx)(aT, {
            blade: FD,
            textRef: vD
          })]
        }), jD && (0, wD.jsx)(cE.c, {
          level: 3,
          ref: nD,
          className: "GreenvilleNavBlade",
          children: (0, wD.jsx)(aT, {
            blade: jD
          })
        })]
      })
    }

    function aT(DD) {
      let {
        blade: ED,
        textRef: aD
      } = DD;
      return (0, wD.jsxs)("span", {
        ref: aD,
        className: "GreenvilleNavBladeText",
        children: [null !== ED.number && (0, wD.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: ED.number
        }), (0, wD.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [ED.street.shortName, " ", (0, wD.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: ED.street.suffix
          })]
        })]
      })
    }
    const cT = "4rem",
      mT = `translateY(${cT}) scale(1.4)`,
      kT = [{
        transform: mT,
        opacity: 0
      }, {
        transform: mT,
        opacity: 1,
        offset: .12
      }, {
        transform: mT,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      TT = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function vT(DD) {
      var ED;
      let {
        controller: aD,
        nav: cD
      } = DD;
      (0, eD.i)(Ic, null), (0, eD.i)(Om, null);
      const {
        t: kD
      } = (0, qD.H)(), TD = (0, VD.b)(), vD = (0, mD.useRef)(null), nD = (0, mD.useRef)(null), sD = (0, mD.useRef)(null), uD = (0, mD.useRef)(null), yD = (0, mD.useRef)(null), SD = (0, mD.useRef)(null), CD = (0, aa.j)("hiddenPlayerNames"), [jD, bD] = (0, mD.useState)(null), {
        top: WD,
        bottom: MD,
        belowToasts: AD
      } = (0, Zk.Q)(jD, jD, !1, !0), PD = aD.getPlace(), ND = cD.getAddress(), GD = cD.isInSewers(), tD = PD && function(DD, ED, aD, cD, mD) {
        if (cD) return {
          key: "sewers",
          name: DD("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (ED.kind) {
          case "hudTown":
            return "city" !== ED.place ? {
              key: ED.place,
              name: DD(`greenvilleGame:${ED.place}`),
              eyebrow: null
            } : "tile" === aD.kind ? {
              key: `place|${Kc[aD.district]}`,
              name: Kc[aD.district],
              eyebrow: null
            } : "outside" === aD.kind ? {
              key: "city|outside",
              name: DD("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const aD = Bc(DD, ED.place);
            return {
              key: `place|${aD}`,
              name: aD,
              eyebrow: null
            }
          }
          case "hudHome": {
            const aD = ED.isOwner ? DD("greenvilleGame:placeYourHouse") : DD("greenvilleGame:homePlayersHouse", {
                player: (0, ec.f)(ED.ownerName, mD)
              }),
              cD = `home|${ED.ownerName}|${ED.houseName}`;
            return null === ED.houseName ? {
              key: cD,
              name: aD,
              eyebrow: null
            } : {
              key: cD,
              name: ED.houseName,
              eyebrow: aD
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: DD("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(kD, PD, ND, GD, CD), KD = tD ? tD.key : null;
      (0, mD.useLayoutEffect)((() => {
        var DD, ED, aD, cD;
        if (null === KD) return null === (aD = uD.current) || void 0 === aD || aD.cancel(), void(null === (cD = yD.current) || void 0 === cD || cD.cancel());
        if (vD.current === KD) return;
        if (vD.current = KD, TD) return;
        const mD = (0, ID.e)();
        null === (DD = uD.current) || void 0 === DD || DD.cancel(), uD.current = nD.current.animate(mD ? TT : kT, {
          duration: mD ? 400 : 2200
        }), null === (ED = yD.current) || void 0 === ED || ED.cancel(), !mD && sD.current && (yD.current = sD.current.animate(function(DD) {
          const ED = `0 calc(${cT} + ${(1.4-1)*DD}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: ED,
            offset: .12
          }, {
            translate: ED,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(nD.current.offsetHeight), {
          duration: 2200
        }))
      }), [KD]), (0, mD.useLayoutEffect)((() => () => {
        var DD, ED;
        null === (DD = uD.current) || void 0 === DD || DD.cancel(), null === (ED = yD.current) || void 0 === ED || ED.cancel(), FD.o.set(null)
      }), []);
      const HD = jD && MD;
      if ((0, mD.useLayoutEffect)((() => {
          FD.o.set(HD)
        }), [HD]), !PD) return null;
      let QD = "outside" === ND.kind || GD ? null : ND;
      return !tD || "plot" !== ND.kind && "tile" !== ND.kind ? tD && QD && (null === (ED = SD.current) || void 0 === ED ? void 0 : ED.key) === tD.key && (QD = SD.current.address) : SD.current = {
        key: tD.key,
        address: ND
      }, (0, wD.jsxs)("div", {
        ref: bD,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === WD ? void 0 : `${WD}px`,
          "--greenville-toasts-clearance": null === AD ? void 0 : `${AD}px`
        },
        children: [tD && (0, wD.jsx)(nT, {
          title: tD,
          tagRef: nD,
          job: GD || "hudJob" !== PD.kind ? null : PD,
          home: GD || "hudHome" !== PD.kind ? null : PD,
          sewers: GD
        }), QD && (0, wD.jsx)(ET, {
          address: QD,
          large: !tD,
          rootRef: sD
        })]
      })
    }

    function nT(DD) {
      let {
        title: ED,
        tagRef: aD,
        job: cD,
        home: mD,
        sewers: kD
      } = DD;
      return (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        ref: aD,
        className: CD()("GreenvillePlaceTag", {
          Sewers: kD
        }),
        role: "status",
        children: [null !== ED.eyebrow && (0, wD.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: ED.eyebrow
        }), (0, wD.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: ED.name
        }), cD && (0, wD.jsx)(sT, {
          job: cD
        }), mD && (0, wD.jsx)(uT, {
          home: mD
        })]
      })
    }

    function sT(DD) {
      let {
        job: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)(), {
        level: cD,
        expInto: mD,
        expNeeded: kD
      } = ED, TD = 0 === kD;
      return (0, wD.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, wD.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, wD.jsx)(jD.e, {
            itemName: rc[ED.job],
            amount: 0
          })
        }), (0, wD.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: aD("greenvilleGame:levelShort", {
            level: cD
          })
        }), (0, wD.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": TD ? 100 : Math.round(mD / kD * 100),
          children: (0, wD.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${TD?1:Math.min(1,mD/kD)})`
            }
          })
        }), !TD && (0, wD.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, EE.f)(mD), "/", (0, EE.f)(kD)]
        }), TD && (0, wD.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: aD("greenvilleGame:levelMax")
        }), null !== ED.status && (0, wD.jsx)(IT, {
          status: ED.status
        })]
      })
    }

    function IT(DD) {
      let {
        status: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      switch (ED.kind) {
        case "hudTier":
          return (0, wD.jsxs)("span", {
            className: CD()("GreenvillePlaceChip", {
              Locked: ED.locked
            }),
            children: [ED.locked && (0, wD.jsx)(ME.e, {
              name: "lock"
            }), aD(`greenvilleGame:${ED.tierKey}`)]
          });
        case "hudBay":
          return (0, wD.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [aD("greenvilleGame:demolitionBayObject", {
              material: aD(`greenvilleGame:${ED.materialKey}`),
              object: aD(`greenvilleGame:${ED.objectKey}`)
            }), (0, wD.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, wD.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${ED.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, wD.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: aD("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, wD.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: aD("greenvilleGame:farmGoldenChance", {
              percent: ED.goldenPercent
            })
          })
      }
    }

    function uT(DD) {
      let {
        home: ED
      } = DD;
      const {
        t: aD
      } = (0, qD.H)();
      return ED.pvp || ED.parkour || !ED.visitorsAllowed ? (0, wD.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [ED.pvp && (0, wD.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: aD("greenvilleGame:houseChipPvp")
        }), ED.parkour && (0, wD.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: aD("greenvilleGame:houseChipParkour")
        }), !ED.visitorsAllowed && (0, wD.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, wD.jsx)(ME.e, {
            name: "lock"
          }), aD("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const yT = "greenvilleTutorialView",
      ST = "target",
      CT = "home",
      FT = CE.b + 1e4,
      jT = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function VT(DD) {
      return null === DD ? "" : "jobs" === DD.kind ? DD.kind : `${DD.owner}|${DD.lineKey}|${DD.action}`
    }
    class eT {
      constructor(DD, ED, aD, cD, mD) {
        this.markers = DD, this.Ou = ED, this.send = aD, this.celebrate = cD, this.nav = mD, this.view = jT, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = DD => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: DD
          })
        }, this.skip = DD => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: DD
          })
        }, this.OC = DD => {
          const ED = this.view.picker;
          null === ED || ED.movingIn || DD === this.getLatestHouse() || (this.tries.push(DD), this.set({
            ...this.view,
            picker: {
              ...ED,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const DD = this.view.picker;
          null === DD || DD.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, FT), this.set({
            ...this.view,
            picker: {
              ...DD,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const DD = this.view.picker;
          null !== DD && this.set({
            ...this.view,
            picker: {
              ...DD,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const DD = this.view.picker;
          null !== DD && void 0 !== DD && DD.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...DD,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new jE(((DD, ED) => {
          aD({
            tutorialAction: "try",
            tutorialHouse: DD,
            greenvilleHouseTryRequestId: ED
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Wy(DD) {
        switch (DD[0]) {
          case "tutCard": {
            const [, ED, aD, cD, mD, kD, TD, vD, nD] = DD;
            this.setCard({
              kind: "step",
              owner: ED,
              lineKey: aD,
              byDevice: cD,
              count: mD,
              goal: kD,
              action: TD,
              target: vD && {
                x: vD[0],
                y: vD[1],
                z: vD[2],
                labelKey: vD[3]
              },
              skippable: nD
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: DD[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var ED;
            const [, aD, cD, mD] = DD, kD = this.view.picker;
            null !== mD && this.tries.takeAnswer(mD), this.confirmedHouse = cD, this.set({
              ...this.view,
              picker: {
                houses: aD.map((DD => {
                  let [ED, aD, cD] = DD;
                  return {
                    schemName: ED,
                    icon: aD,
                    titleKey: cD
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (ED = null === kD || void 0 === kD ? void 0 : kD.movingIn) && void 0 !== ED && ED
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
            this.celebrate(DD[1], DD[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: DD[1]
            })
        }
      }
      getTarget() {
        const DD = this.view.card;
        return "step" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const DD = this.nav.getHomeGate(),
          ED = this.getTarget();
        return null === DD || ED && Math.hypot(ED.x - DD[0], ED.z - DD[1]) < 12 ? null : DD
      }
      frame(DD, ED) {
        if (this.markers.setRender(DD), !this.markers.hasMarkers()) return;
        const aD = this.getTarget();
        aD && this.markers.update(ST, aD.x, aD.y + 1, aD.z, ED);
        const cD = ED && this.getShownHome();
        cD && this.markers.update(CT, cD[0], 2, cD[1], ED)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(DD) {
        VT(DD) !== VT(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: DD
        });
        const ED = this.getTarget();
        this.nav.setGoal(ED && {
          x: ED.x,
          z: ED.z
        })
      }
      set(DD) {
        this.view = DD, this.Ou(DD)
      }
      press(DD) {
        const ED = JSON.stringify(DD);
        this.pressed.has(ED) || (this.pressed.set(ED, setTimeout((() => {
          this.pressed.delete(ED)
        }), 3e3)), this.send(DD))
      }
      forgetPresses() {
        for (const DD of this.pressed.values()) clearTimeout(DD);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var DD;
        return null !== (DD = this.tries.getPending().at(-1)) && void 0 !== DD ? DD : this.confirmedHouse
      }
    }
    const bT = "GreenvilleHousePickerTitle";

    function WT() {}

    function wT(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(yT, null);
      const aD = ED.getView().picker;
      return (0, wD.jsx)(tE.c, {
        show: null !== aD,
        forcePointerUnlock: null !== aD,
        close: WT,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== aD && (0, wD.jsx)(MT, {
          picker: aD,
          controller: ED
        })
      })
    }

    function MT(DD) {
      let {
        picker: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, qD.H)();
      return (0, wD.jsxs)(cE.c, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": bT,
        children: [(0, wD.jsx)("h2", {
          id: bT,
          className: "GreenvilleHousePickerTitle",
          children: cD("greenvilleGame:tutPickerTitle")
        }), (0, wD.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: ED.houses.map((DD => {
            let {
              schemName: mD,
              icon: kD,
              titleKey: TD
            } = DD;
            const vD = mD === ED.selected;
            return (0, wD.jsxs)("button", {
              type: "button",
              className: CD()("GreenvilleHousePickerHouse", {
                Selected: vD
              }),
              "aria-pressed": vD,
              disabled: ED.movingIn,
              "data-pad-default-focus": vD || void 0,
              onClick: () => {
                aD.OC(mD)
              },
              children: [(0, wD.jsx)("img", {
                src: `/textures/games/greenville/${kD}`,
                alt: "",
                draggable: !1
              }), (0, wD.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: cD(`greenvilleGame:${TD}`)
              })]
            }, mD)
          }))
        }), (0, wD.jsx)(AE.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: ED.movingIn,
          onClick: aD.moveIn,
          children: cD("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var AT = aD(66386),
      PT = aD(2238),
      NT = aD(3209),
      GT = aD(7340);

    function tT(DD, ED, aD, cD, kD) {
      const TD = kD ? null : cD,
        {
          isTouchScreen: vD
        } = (0, QD.n)(["isTouchScreen"]),
        nD = (0, VD.b)(),
        sD = (0, mD.useRef)(1 / 0),
        ID = ED => () => performance.now() >= sD.current && !(0, PT.t)() && null === DD.getView().picker && (ED(), !0),
        uD = !vD && !nD && (null !== aD || null !== TD),
        yD = (0, GT.f)("hudCard", uD ? {
          yes: aD && ID(aD),
          no: TD && ID(TD)
        } : null);
      return (0, mD.useLayoutEffect)((() => {
        sD.current = yD ? performance.now() + NT.v : 1 / 0
      }), [yD, ED]), yD
    }

    function KT(DD) {
      let {
        keyCode: ED
      } = DD;
      return (0, wD.jsx)(rD.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: ED,
        padHidesKey: !0
      })
    }
    const HT = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      QT = new Vc.d;

    function rT() {
      const [DD, ED] = (0, mD.useState)(null);
      return (0, mD.useLayoutEffect)((() => DD ? QT.claim(DD) : void 0), [DD]), (0, wD.jsx)("div", {
        ref: ED,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function qT(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(yT, null);
      const aD = (0, jc.k)(Fc.o),
        cD = (0, FD.q)("topCentre"),
        kD = (0, Vc.h)(QT),
        TD = aD ? kD : cD,
        [vD] = (0, mD.useState)((() => {
          const DD = document.createElement("div");
          return DD.style.display = "contents", DD
        }));
      (0, mD.useLayoutEffect)((() => {
        if (TD) return TD.append(vD), () => {
          vD.remove()
        }
      }), [TD, vD]);
      const nD = ED.getView().card;
      return TD && (0, HD.createPortal)((0, wD.jsxs)(wD.Fragment, {
        children: ["step" === (null === nD || void 0 === nD ? void 0 : nD.kind) && (0, wD.jsx)(BT, {
          card: nD,
          controller: ED,
          wide: !aD
        }), "jobs" === (null === nD || void 0 === nD ? void 0 : nD.kind) && (0, wD.jsx)(JT, {
          card: nD,
          controller: ED,
          wide: !aD
        })]
      }), vD)
    }

    function BT(DD) {
      let {
        card: ED,
        controller: aD,
        wide: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), {
        isTouchScreen: kD
      } = (0, QD.n)(["isTouchScreen"]), TD = mD(`greenvilleGame:${ED.lineKey}${ED.byDevice&&kD?"Touch":""}`, {
        count: (0, EE.f)(ED.count),
        goal: (0, EE.f)(ED.goal),
        target: ED.target && mD(ED.target.labelKey)
      }), vD = ED.goal > 0, nD = ED.skippable ? () => {
        aD.skip(ED.owner)
      } : null, sD = XT(), ID = tT(aD, VT(ED), "go" === ED.action ? aD.go : null, nD, sD.compact), uD = "go" === ED.action && (0, wD.jsxs)(AE.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: aD.go,
        children: [mD("greenvilleGame:tutGo"), ID && (0, wD.jsx)(KT, {
          keyCode: "KeyY"
        })]
      });
      return (0, wD.jsx)(oT, {
        wide: cD,
        fold: sD,
        heading: (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: TD
          }), vD && (0, wD.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, EE.f)(Math.min(ED.count, ED.goal)), "/", (0, EE.f)(ED.goal)]
          })]
        }),
        compactAction: uD,
        body: vD && (0, wD.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, wD.jsx)("span", {
            style: {
              width: `${Math.min(100,100*ED.count/ED.goal)}%`
            }
          })
        }),
        actions: (uD || nD) && (0, wD.jsxs)(wD.Fragment, {
          children: [uD, nD && (0, wD.jsx)(RT, {
            owner: ED.owner,
            skip: nD,
            showKey: ID
          })]
        })
      })
    }

    function JT(DD) {
      let {
        card: ED,
        controller: aD,
        wide: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)(), kD = () => {
        aD.skip("guide")
      }, TD = XT(), vD = tT(aD, VT(ED), null, kD, TD.compact);
      return (0, wD.jsx)(oT, {
        wide: cD,
        fold: TD,
        jobs: !0,
        heading: (0, wD.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: mD("greenvilleGame:tutJobsTitle")
        }),
        body: (0, wD.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: ED.places.map((DD => (0, wD.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, wD.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, wD.jsx)(jD.e, {
                itemName: rc[HT[DD]],
                amount: 0
              })
            }), (0, wD.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Bc(mD, DD)
            }), (0, wD.jsx)(AE.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                aD.goTo(DD)
              },
              children: mD("greenvilleGame:tutGo")
            })]
          }, DD)))
        }),
        actions: (0, wD.jsx)(RT, {
          owner: "guide",
          skip: kD,
          showKey: vD
        })
      })
    }

    function RT(DD) {
      let {
        owner: ED,
        skip: aD,
        showKey: cD
      } = DD;
      const {
        t: mD
      } = (0, qD.H)();
      return (0, wD.jsxs)(AE.i, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: aD,
        children: [mD("guide" === ED ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), cD && (0, wD.jsx)(KT, {
          keyCode: "KeyX"
        })]
      })
    }

    function XT() {
      const DD = (0, AT.e)(),
        [ED, aD] = (0, mD.useState)(!1);
      return {
        phone: DD,
        expanded: ED,
        setExpanded: aD,
        compact: DD && !ED
      }
    }

    function oT(DD) {
      let {
        wide: ED,
        fold: {
          phone: aD,
          expanded: cD,
          setExpanded: mD,
          compact: kD
        },
        jobs: TD = !1,
        heading: vD,
        compactAction: nD,
        body: sD,
        actions: ID
      } = DD;
      return (0, wD.jsxs)(cE.c, {
        level: 3,
        surface: "hud",
        className: CD()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: ED,
          Jobs: TD,
          Compact: kD
        }),
        children: [(0, wD.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, wD.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [aD && (0, wD.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": cD,
              ...(0, Pk.g)((() => {
                mD(!cD)
              }), "pointerup"),
              children: [vD, (0, wD.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: cD ? "\u25b4" : "\u25be"
              })]
            }), !aD && vD, kD && nD]
          }), !kD && sD]
        }), !kD && ID && (0, wD.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: ID
        })]
      })
    }

    function LT(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(yT, null), (0, eD.i)(dm, null);
      const {
        isTouchScreen: aD
      } = (0, QD.n)(["isTouchScreen"]), {
        t: cD
      } = (0, qD.H)(), mD = ED.getTarget(), kD = ED.getShownHome();
      return null === mD && null === kD ? null : (0, wD.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== mD && (0, wD.jsx)(Vm, {
          bind: ED.markers.bindMarker(ST),
          look: "house",
          label: cD(mD.labelKey),
          extra: aD && (0, wD.jsx)(ME.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, wD.jsx)(ME.e, {
            name: "flag"
          })
        }), null !== kD && (0, wD.jsx)(Vm, {
          bind: ED.markers.bindMarker(CT),
          look: "house",
          label: cD("greenvilleGame:tutMarkHome"),
          children: (0, wD.jsx)(ME.e, {
            name: "house"
          })
        })]
      })
    }
    var xT = aD(66717),
      iT = aD(66724);
    class zT {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.muffle = aD, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), DD.preloadSounds(["thunderRain"])
      }
      strike(DD, ED, aD) {
        const cD = this.api.getCameraPosition(),
          mD = Math.hypot(cD[0] - DD, cD[2] - ED);
        if (mD > 160) return;
        if ("underground" !== this.muffle()) {
          var kD;
          const DD = .55 * (1 - .6 * mD / 160) * (aD ? .35 : 1);
          null === (kD = this.flashAnimation) || void 0 === kD || kD.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: DD,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const TD = setTimeout((() => {
          this.thunders.delete(TD), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - mD / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), mD / 60 * 1e3);
        this.thunders.add(TD)
      }
      dispose() {
        var DD;
        null === (DD = this.flashAnimation) || void 0 === DD || DD.cancel(), this.flash.remove();
        for (const ED of this.thunders) clearTimeout(ED);
        this.thunders.clear()
      }
    }
    const fT = {
        rain: {
          style: iT.d,
          rate: .6
        },
        storm: {
          style: iT.d,
          rate: 1
        },
        snow: {
          style: {
            ...iT.h,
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
      lT = "greenvilleWeatherView";
    class hT {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.name = aD, this.sound = null, DD.preloadSounds([aD])
      }
      set(DD, ED) {
        0 === DD ? this.stop() : this.sound ? this.sound.setRelativeVolume(DD).setMuffle(ED) : this.sound = this.api.playSound(this.localPlayerId, this.name, DD, 1, void 0, !0).setMuffle(ED)
      }
      stop() {
        var DD;
        null === (DD = this.sound) || void 0 === DD || DD.stop(), this.sound = null
      }
    }
    class YT {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.publishWeather = aD, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new zT(DD, ED, (() => this.muffle())), this.rain = new hT(DD, ED, "rainLoop"), this.roofPatter = new hT(DD, ED, "rainOnRoofLoop"), DD.prepareSoundMuffle("underground")
      }
      Wy(DD) {
        if ("weather" === DD[0]) this.weather = DD[1], this.publishWeather(this.weather);
        else if ("lightning" === DD[0]) {
          var ED, aD;
          this.lightning.strike(DD[1], DD[2], null !== (ED = null === (aD = this.precipitation) || void 0 === aD ? void 0 : aD.isRoofed()) && void 0 !== ED && ED)
        } else this.inCabin = DD[1]
      }
      getWeather() {
        return this.weather
      }
      frame(DD, ED) {
        this.inSewers = ED;
        const aD = performance.now(),
          cD = 0 === this.lastMs ? 0 : Math.min(aD - this.lastMs, 250);
        if (this.lastMs = aD, this.shown !== this.weather && 0 === this.strength) {
          var mD, kD;
          this.shown = this.weather;
          const DD = null === (mD = fT[this.shown]) || void 0 === mD ? void 0 : mD.style;
          var TD;
          if (DD && DD !== (null === (kD = this.precipitation) || void 0 === kD ? void 0 : kD.style)) null === (TD = this.precipitation) || void 0 === TD || TD.dispose(), this.precipitation = new xT.c(this.api, DD)
        }
        const vD = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = vD > this.strength ? Math.min(vD, this.strength + cD / 2e4) : Math.max(vD, this.strength - cD / 2e4);
        const nD = fT[this.shown];
        nD && this.precipitation.onAfterRender(DD, this.strength * nD.rate);
        const sD = (null === nD || void 0 === nD ? void 0 : nD.style) === iT.d ? this.strength * nD.rate : 0;
        this.rain.set(.35 * sD, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * sD : 0, null)
      }
      dispose() {
        var DD;
        null === (DD = this.precipitation) || void 0 === DD || DD.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const UT = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      pT = {
        clear: UT,
        rain: {
          ...UT,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...UT,
          deliveryGold: 1.5
        },
        snow: {
          ...UT,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...UT,
          smugglerPrice: .75
        }
      },
      gT = {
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

    function ZT(DD) {
      let {
        controller: ED
      } = DD;
      (0, eD.i)(lT, null);
      const {
        t: aD
      } = (0, qD.H)(), cD = ED ? ED.getWeather() : "clear";
      if ("clear" === cD) return null;
      const {
        modifier: mD,
        icon: kD,
        nameKey: TD,
        perkKey: vD,
        perk: nD
      } = gT[cD], sD = aD(vD, {
        percent: Math.round(100 * Math.abs(pT[cD][nD] - 1))
      });
      return (0, wD.jsx)(FD.e, {
        placement: "statBars",
        children: (0, wD.jsxs)("div", {
          className: CD()("GreenvilleWeatherChip", mD),
          role: "img",
          "aria-label": `${aD(TD)}: ${sD}`,
          children: [(0, wD.jsx)(ME.e, {
            name: kD,
            className: "GreenvilleWeatherChipIcon"
          }), (0, wD.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: sD
          })]
        })
      })
    }
    const OT = function(DD, ED, aD, cD) {
      let ID, {
        localPlayerId: SD
      } = cD;
      const CD = new ic((DD => {
          kD.l.Ou(xc, DD)
        })),
        FD = new yD((DD => {
          kD.l.Ou(uD, DD)
        }), CD.holdFor),
        jD = {
          onGain: () => {
            ID.playSound(SD, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (DD, ED) => {
            ID.playSound(SD, "pickUp", .3, 1 + .5 * DD / Math.max(1, ED - 1))
          }
        },
        VD = [],
        eD = {
          open: DD => {
            for (const ED of VD) ED !== DD && ED.onMenuClosed();
            (0, nD.F)()
          },
          close: nD.n,
          dismiss: nD.r
        },
        bD = new Ma((DD => {
          kD.l.Ou(Wa, DD)
        }), eD, ((DD, ED) => {
          ID.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: DD,
            greenvilleOreSellRequestId: ED
          })
        })),
        WD = new wE((DD => {
          kD.l.Ou(bE, DD)
        }), eD, ((DD, ED) => {
          ID.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: DD,
            greenvilleDemolitionPickRequestId: ED
          })
        })),
        wD = new fE((DD => {
          kD.l.Ou(iE, DD)
        }), eD, ((DD, ED) => {
          ID.sendMessageToServer("greenvilleGaragePick", {
            garageCar: DD,
            greenvilleGaragePickRequestId: ED
          })
        })),
        MD = new Oc((DD => {
          kD.l.Ou(pc, DD)
        })),
        AD = new yc((DD => {
          kD.l.Ou(Ic, DD)
        }), (DD => {
          kD.l.Ou(uc, DD)
        })),
        PD = new ak(function(DD) {
          return "profIsland" === DD ? Hk : Kk
        }(aD), (DD => {
          kD.l.Ou(Om, DD)
        }), (DD => {
          kD.l.Ou(dm, DD)
        }), (DD => {
          kD.l.Ou(Dk, DD)
        })),
        ND = new Am((DD => {
          kD.l.Ou(wm, DD)
        }), eD, PD);
      let GD = null,
        tD = null,
        KD = null,
        HD = null;
      const QD = new Da((DD => {
          kD.l.Ou(OE, DD)
        }), (DD => {
          kD.l.Ou(dE, DD)
        }), eD, (DD => {
          ID.sendMessageToServer("greenvilleLumberAction", DD)
        })),
        rD = new za((DD => {
          kD.l.Ou(La, DD)
        }), (DD => {
          kD.l.Ou(xa, DD)
        }), eD, (DD => {
          ID.sendMessageToServer("greenvilleFarmAction", DD)
        })),
        qD = new xk((DD => {
          kD.l.Ou(Xk, DD)
        }), eD, ((DD, ED, aD) => {
          ID.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: DD,
            smugglerSlot: ED,
            greenvilleSmuggleRequestId: aD
          })
        }), (() => {
          (0, TD.d)(ID, SD)
        }));
      VD.push(bD, WD, wD, QD, rD, qD, ND);
      let BD = null,
        JD = null,
        RD = null;
      return {
        onCreate: DD => {
          ID = DD, PD.start(DD), GD = new Wm(MD), tD = new ym(DD, MD), HD = aD ? null : new YT(DD, SD, (DD => {
            kD.l.Ou(lT, DD)
          })), KD = new eT(new sD.c(bm, "greenvilleGame:marketDistance"), (DD => {
            kD.l.Ou(yT, DD)
          }), (ED => {
            DD.sendMessageToServer("greenvilleTutorialAction", ED)
          }), CD.celebrate, PD), BD = (0, nD.S)((0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(vT, {
            controller: AD,
            nav: PD
          }), (0, mD.createElement)(ZD, {
            controller: FD
          }), (0, mD.createElement)(hc, {
            controller: CD
          }), (0, mD.createElement)(Fm, {
            market: MD,
            markers: GD
          }), (0, mD.createElement)(LT, {
            controller: KD
          }), (0, mD.createElement)(wT, {
            controller: KD
          }), (0, mD.createElement)(Em, {
            controller: MD
          }), (0, mD.createElement)(qT, {
            controller: KD
          }), (0, mD.createElement)(qk, {
            controller: AD
          }), (0, mD.createElement)(ZT, {
            controller: HD
          }), (0, mD.createElement)(Jc, {
            controller: AD
          }, (0, mD.createElement)(rT), (0, mD.createElement)(Nk, {
            controller: PD,
            onOpen: ND.open
          }), (0, mD.createElement)(uE, {
            sounds: jD
          }), (0, mD.createElement)(sc, {
            controller: rD
          }), (0, mD.createElement)(cm, {
            controller: MD
          }), (0, mD.createElement)(ba, {
            controller: QD
          })), (0, mD.createElement)(Jk, {
            controller: AD
          })), {
            content: (0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(Ga, {
              controller: bD
            }), (0, mD.createElement)(xE, {
              controller: WD
            }), (0, mD.createElement)(YE, {
              controller: wD
            }), (0, mD.createElement)(ea, {
              controller: QD
            }), (0, mD.createElement)(vc, {
              controller: rD
            }), (0, mD.createElement)(gk, {
              controller: qD
            }), (0, mD.createElement)(Mk, {
              controller: ND,
              nav: PD
            })),
            onClose: () => {
              for (const DD of VD) DD.onMenuClosed()
            }
          }), JD = (0, nD.N)(ND.open), RD = (0, vD.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ND.open
          })
        },
        onClose: () => {
          var DD;
          BD(), JD(), RD(), PD.dispose(), CD.dispose(), FD.dispose(), bD.dropPresses(), WD.dropPresses(), wD.dropPresses(), GD.waypoints.dispose(), tD.dispose(), QD.dropPresses(), rD.dropPresses(), KD.dispose(), qD.dropPresses(), null === (DD = HD) || void 0 === DD || DD.dispose()
        },
        onAfterRender: (DD, ED) => {
          var aD;
          const cD = ID.getPositionView(SD);
          GD.frame(ED, cD), tD.frame(), KD.frame(ED, cD), PD.frame(ED, cD, ID.isLocalPlayerInVehicle()), null === (aD = HD) || void 0 === aD || aD.frame(ED.cameraPosition, PD.isInSewers())
        },
        onReceivedMessageFromServer: (DD, ED) => {
          "greenvilleBackpack" === DD ? FD.Wy(ED) : "greenvilleOreBuyer" === DD ? bD.Wy(ED) : "greenvilleLumberMill" === DD ? QD.Wy(ED) : "greenvilleDemolition" === DD ? WD.Wy(ED) : "greenvilleGarage" === DD ? wD.Wy(ED) : "greenvilleFarmBoard" === DD ? rD.Wy(ED) : "greenvilleSmuggler" === DD ? qD.Wy(ED) : "greenvilleMarket" === DD ? MD.Wy(ED) : "greenvilleHud" === DD ? AD.Wy(ED) : "greenvilleLevelUp" === DD ? CD.Wy(ED) : "greenvillePlots" === DD ? PD.Wy(ED) : "greenvilleMapMarkers" === DD ? PD.receiveMarkers(ED) : "greenvilleTutorial" === DD ? KD.Wy(ED) : "greenvilleWeather" === DD && HD.Wy(ED)
        }
      }
    }
  },
  66197: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => vD,
      l: () => mD
    });
    const cD = 1 / .6;

    function mD(DD, ED, aD) {
      return {
        at: DD,
        colours: [ED, aD],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kD = {
      kind: "smokePuff"
    };

    function TD(DD) {
      const [
        [ED, aD, cD],
        [mD, kD, TD]
      ] = DD.colours, [vD, nD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, sD = {
        minColor: [ED, aD, cD, vD],
        maxColor: [mD, kD, TD, nD]
      }, ID = [{
        timeFraction: 0,
        ...sD
      }];
      return DD.hold && ID.push({
        timeFraction: DD.hold,
        ...sD
      }), ID.push({
        timeFraction: 1,
        minColor: [ED, aD, cD, 0],
        maxColor: [mD, kD, TD, 0]
      }), ID
    }
    class vD {
      constructor(DD, ED, aD) {
        this.style = DD, this.capacity = ED, this.half = aD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, ED, aD) {
        var cD;
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aD === this.lastFrame) return !1;
        if (this.lastFrame = aD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
        return kD && (kD.moveTo(ED, this.half), kD.emit(mD)), !0
      }
      make(DD, ED, aD) {
        if (aD - this.failedFrame < this.retryFrames && aD >= this.failedFrame) return null;
        const mD = DD.createParticles(function(DD, ED) {
          var aD, mD;
          return {
            texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
            capacity: ED,
            minLifeTime: DD.life[0] / cD,
            maxLifeTime: DD.life[1] / cD,
            minEmitPower: DD.power[0] * cD,
            maxEmitPower: DD.power[1] * cD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * cD * cD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
              let {
                at: ED,
                colours: [
                  [aD, cD, mD],
                  [kD, TD, vD]
                ],
                alpha: nD
              } = DD;
              return {
                timeFraction: ED,
                minColor: [aD, cD, mD, nD],
                maxColor: [kD, TD, vD, nD]
              }
            }))) : TD(DD),
            blendMode: DD.blendMode,
            shrinkFrom: DD.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ED,
          half: this.half
        });
        return mD.isLive() ? (this.retryFrames = 0, this.particles = mD, mD) : (mD.dispose(), this.failedFrame = aD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66717: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(104);
    class mD {
      constructor(DD, ED) {
        this.api = DD, this.style = ED, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, cD.isMobile)() ? ED.touch : ED.desktop;
        const {
          half: aD,
          low: mD,
          high: kD
        } = ED.box;
        this.boxHalfExtents = [aD, (kD - mD) / 2, aD]
      }
      onAfterRender(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const aD = performance.now(),
          cD = 0 === this.lastMs ? 0 : Math.min(aD - this.lastMs, 250) / 1e3;
        this.lastMs = aD;
        const {
          half: mD,
          low: kD,
          high: TD
        } = this.style.box, vD = Math.hypot(DD[0] - this.last[0], DD[1] - this.last[1], DD[2] - this.last[2]) > mD;
        if (this.last[0] = DD[0], this.last[1] = DD[1], this.last[2] = DD[2], vD && this.dispose(), (vD || aD >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = aD + 250, this.roofed = this.hasRoof(DD)), !this.api.particlesEnabled()) return void this.dispose();
        const nD = this.tier.perS * ED;
        if (this.roofed || nD <= 0) return void(this.budget = 0);
        const sD = this.at;
        let ID;
        sD[0] = DD[0], sD[1] = DD[1] + (kD + TD) / 2, sD[2] = DD[2], this.system ? (this.budget = Math.min(this.budget + nD * cD, nD / 4), ID = Math.floor(this.budget), this.budget -= ID) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: sD,
          half: this.boxHalfExtents
        }), ID = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), ID > 0 && (this.system.moveTo(sD, this.boxHalfExtents), this.system.emit(ID))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var DD;
        null === (DD = this.system) || void 0 === DD || DD.dispose(), this.system = null
      }
      hasRoof(DD) {
        let [ED, aD, cD] = DD;
        const mD = Math.floor(ED),
          kD = Math.floor(cD);
        let TD = 0;
        for (let vD = Math.floor(aD) + 1; vD <= Math.floor(aD) + this.style.box.high; vD++)
          if (TD = this.api.isSolidToPlayerBlockId(this.api.getBlockId(mD, vD, kD)) ? TD + 1 : 0, TD >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66652: (DD, ED, aD) => {
    function cD(DD) {
      return document.querySelector(`.HotBar [data-inven-idx="${DD}"]`)
    }
    aD.d(ED, {
      e: () => cD
    })
  },
  66724: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      h: () => nD
    });
    var cD = aD(4700),
      mD = aD(66197);

    function kD(DD, ED, aD, cD) {
      let [mD, kD, TD] = DD;
      return [{
        timeFraction: 0,
        minColor: [mD, kD, TD, 0]
      }, {
        timeFraction: aD,
        minColor: [mD, kD, TD, ED]
      }, {
        timeFraction: cD,
        minColor: [mD, kD, TD, ED]
      }, {
        timeFraction: 1,
        minColor: [mD, kD, TD, 0]
      }]
    }
    const TD = [8, 12],
      vD = .3,
      nD = {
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
          minLifeTime: TD[0] / mD.e,
          maxLifeTime: TD[1] / mD.e,
          minEmitPower: 1.1 * mD.e * .8,
          maxEmitPower: 1.1 * mD.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [vD, -1, vD],
          colorGradients: kD([245, 250, 255], .9, .12, .85),
          blendMode: cD.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      sD = [.9, 1.2],
      ID = [.04, .1],
      uD = {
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
          minLifeTime: sD[0] / mD.e,
          maxLifeTime: sD[1] / mD.e,
          minEmitPower: 14 * mD.e * .9,
          maxEmitPower: 14 * mD.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [ID[0], -1, ID[0]],
          dir2: [ID[1], -1, ID[1]],
          colorGradients: kD([190, 210, 235], .6, .08, .9),
          blendMode: cD.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66386: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => vD,
      i: () => TD
    });
    var cD = aD(1187);
    const mD = "(max-height: 420px), (max-width: 650px)";

    function kD() {
      return (0, cD.c)(mD)
    }

    function TD(DD) {
      return (0, cD.g)(mD, DD)
    }

    function vD() {
      return (0, cD.e)(mD)
    }
  },
  66401: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD
    });
    const cD = new WeakMap;

    function mD(DD) {
      let ED = cD.get(DD);
      return ED || (ED = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, cD.set(DD, ED)), ED
    }

    function kD(DD, ED) {
      const aD = mD(DD);
      aD.hidden !== ED && (aD.hidden = ED, DD.hidden = ED)
    }

    function TD(DD, ED, aD) {
      const cD = mD(DD);
      cD.x === ED && cD.y === aD || (cD.x = ED, cD.y = aD, DD.style.translate = `${ED}vw ${aD}vh`)
    }
  },
  44052: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => TD
    });
    var cD = aD(10504);
    const mD = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      kD = [150, 150, 150],
      TD = -2147483648;
    class vD {
      constructor(DD) {
        this.averages = DD, this.byId = new Map
      }
      get(DD) {
        var ED, aD, TD, vD, nD;
        const sD = this.byId.get(DD);
        if (void 0 !== sD) return sD;
        const ID = null !== (ED = null === (aD = cD.m[DD]) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : "",
          uD = ID.split("|")[0],
          yD = null !== (TD = this.averages[ID]) && void 0 !== TD ? TD : this.averages[uD],
          SD = null !== (vD = null !== (nD = null === yD || void 0 === yD ? void 0 : yD[0]) && void 0 !== nD ? nD : mD[uD]) && void 0 !== vD ? vD : 0 === (null === yD || void 0 === yD ? void 0 : yD.length) ? null : kD;
        return this.byId.set(DD, SD), SD
      }
      getDrawnIds() {
        const DD = new Uint8Array(65536);
        for (let ED = 1; ED < 65536; ED++) void 0 !== cD.m[ED] && null !== this.get(ED) && (DD[ED] = 1);
        return DD
      }
      drawPixel(DD, ED, aD, cD, mD, kD) {
        const vD = function(DD, ED, aD) {
            const cD = DD - ED + (DD - aD);
            return Math.max(.65, Math.min(1.2, .97 + .055 * cD))
          }(cD, mD === TD ? cD : mD, kD === TD ? cD : kD),
          nD = this.get(aD);
        DD[ED] = nD[0] * vD, DD[ED + 1] = nD[1] * vD, DD[ED + 2] = nD[2] * vD, DD[ED + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);