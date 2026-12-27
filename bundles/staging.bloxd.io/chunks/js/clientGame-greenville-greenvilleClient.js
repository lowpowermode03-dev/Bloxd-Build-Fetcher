export const id = 22;
export const ids = [22];
export const modules = {
  42908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => sZ,
      h: () => GZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      return yZ(ZZ, rZ)
    }

    function GZ(ZZ) {
      return yZ(ZZ, NZ)
    }

    function pZ(ZZ) {
      return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
    }

    function yZ(ZZ, fZ) {
      const [, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if (0 === ZZ) return;
        const aZ = window.setInterval((() => {
          const aZ = fZ(ZZ);
          QZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.endsAt) === ZZ && fZ.value === aZ ? fZ : {
            endsAt: ZZ,
            value: aZ
          }))
        }), 250);
        return () => {
          window.clearInterval(aZ)
        }
      }), [ZZ, fZ]), fZ(ZZ)
    }

    function rZ(ZZ) {
      return (ZZ - performance.now()) / 1e3
    }

    function NZ(ZZ) {
      return Math.max(0, Math.ceil(rZ(ZZ)))
    }
  },
  42932: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    const aZ = [{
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

    function sZ(ZZ, fZ, QZ) {
      const sZ = Math.abs(ZZ - fZ),
        GZ = Date.now() - QZ;
      for (const pZ of aZ)
        if (ZZ < pZ.maxDist) return sZ >= pZ.hardUpdateDist || GZ > pZ.timeBetweenSoftChecks && sZ >= pZ.softUpdateDist;
      return !1
    }
  },
  43796: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(43800);
    async function sZ() {
      const {
        averageColors: ZZ
      } = await QZ.e(9).then((() => QZ(40079)));
      return new aZ.d(ZZ)
    }
  },
  66450: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ
    });
    var aZ = QZ(42932),
      sZ = QZ(1509),
      GZ = QZ(1559),
      pZ = QZ(66207),
      yZ = QZ(66455);
    class rZ {
      constructor(ZZ, fZ) {
        var QZ;
        this.classes = ZZ, this.distanceKey = fZ, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Jv = !1, this.RJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.RJ), null === (QZ = window.visualViewport) || void 0 === QZ || QZ.addEventListener("resize", this.RJ)
      }
      bindMarker(ZZ) {
        const fZ = this.refs.get(ZZ);
        if (fZ) return fZ;
        const QZ = fZ => {
          var aZ;
          null === (aZ = this.markers.get(ZZ)) || void 0 === aZ || aZ.stopObserving(), this.markers.delete(ZZ), fZ && !this.Jv ? (this.markers.set(ZZ, this.mount(fZ)), this.refs.set(ZZ, QZ)) : this.refs.delete(ZZ)
        };
        return this.refs.set(ZZ, QZ), QZ
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ZZ) {
        this.render = ZZ
      }
      update(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.markers.get(ZZ);
        GZ && (GZ.target ??= [0, 0, 0], GZ.target[0] = fZ, GZ.target[1] = QZ, GZ.target[2] = aZ, this.place(GZ), this.hf(GZ, sZ && Math.hypot(fZ - sZ[0], QZ - sZ[1], aZ - sZ[2])))
      }
      toggleClass(ZZ, fZ, QZ) {
        var aZ;
        null === (aZ = this.markers.get(ZZ)) || void 0 === aZ || aZ.root.classList.toggle(fZ, QZ)
      }
      dispose() {
        var ZZ;
        this.Jv = !0, window.removeEventListener("resize", this.RJ), null === (ZZ = window.visualViewport) || void 0 === ZZ || ZZ.removeEventListener("resize", this.RJ);
        for (const fZ of this.markers.values()) fZ.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ZZ) {
        const {
          render: fZ,
          viewport: QZ
        } = this;
        if (!fZ || !ZZ.target) return;
        const aZ = (50 - fZ.screenBandPct.y) / 100 * QZ.height,
          sZ = {
            x: ZZ.halfSize.width + 8,
            top: ZZ.halfSize.height + 8,
            bottom: ZZ.halfSize.height + ZZ.labelsBelow + aZ
          },
          GZ = fZ.projectWorldPosToViewport(ZZ.target),
          rZ = null !== GZ && void 0 !== GZ ? GZ : fZ.projectWorldPosToScreenPos(ZZ.target),
          NZ = (0, yZ.d)({
            x: rZ.x,
            y: rZ.y,
            text: GZ
          }, sZ, QZ);
        (0, pZ.c)(ZZ.root, Math.round(100 * NZ.x) / 100, Math.round(100 * NZ.y) / 100)
      }
      hf(ZZ, fZ) {
        if (null === fZ) return void(null !== ZZ.metres && (ZZ.metres = null, ZZ.distance.textContent = ""));
        const QZ = Date.now();
        (null === ZZ.metres || (0, aZ.e)(fZ, ZZ.metres, ZZ.metresShownAt)) && (ZZ.metres = Math.round(fZ), ZZ.metresShownAt = QZ, ZZ.distance.textContent = (0, sZ.C)(GZ.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ZZ.metres)
        }))
      }
      mount(ZZ) {
        const fZ = {
            root: ZZ,
            distance: ZZ.querySelector(`.${this.classes.distance}`),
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
          QZ = ZZ.querySelector(`.${this.classes.labels}`),
          aZ = new ResizeObserver((() => {
            fZ.halfSize = {
              width: Math.max(ZZ.offsetWidth, QZ.offsetWidth) / 2,
              height: ZZ.offsetHeight / 2
            }, fZ.labelsBelow = QZ.offsetTop + QZ.offsetHeight - ZZ.offsetHeight, this.place(fZ)
          }));
        return aZ.observe(ZZ, {
          box: "border-box"
        }), aZ.observe(QZ, {
          box: "border-box"
        }), fZ.stopObserving = () => {
          aZ.disconnect()
        }, fZ
      }
    }
  },
  66001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      f: () => pZ,
      h: () => yZ,
      l: () => NZ,
      p: () => IZ,
      s: () => CZ,
      u: () => gZ
    });
    const aZ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sZ = [0, 1, 2, 0, 2, 3],
      GZ = [4, 5];

    function pZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let pZ = 0; pZ < 6; pZ++) GZ.includes(pZ) === sZ && KZ(ZZ, fZ, QZ, aZ, pZ)
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < 6; sZ++) KZ(ZZ, fZ, QZ, aZ, sZ)
    }

    function rZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let GZ = 0; GZ < 3; GZ++) {
        const [pZ, rZ] = [(GZ + 1) % 3, (GZ + 2) % 3];
        for (const NZ of [-1, 1])
          for (const gZ of [-1, 1]) {
            const IZ = [QZ[0], QZ[1], QZ[2]];
            IZ[pZ] += NZ * aZ[pZ] / 2, IZ[rZ] += gZ * aZ[rZ] / 2;
            const CZ = [sZ, sZ, sZ];
            CZ[GZ] = aZ[GZ] + sZ, yZ(ZZ, fZ, IZ, CZ)
          }
      }
    }

    function NZ(ZZ, fZ, QZ, GZ, pZ) {
      for (let yZ = 0; yZ < 6; yZ++)
        for (const rZ of [0, 1]) {
          const [NZ, gZ, IZ] = [rZ + 2, rZ + 1, (rZ + 3) % 4], CZ = ZZ.length / 3;
          for (const [fZ, sZ] of [
              [rZ, gZ],
              [NZ, gZ],
              [NZ, IZ],
              [rZ, IZ]
            ])
            for (let rZ = 0; rZ < 3; rZ++) {
              const NZ = aZ[3 * (4 * yZ + fZ) + rZ],
                gZ = aZ[3 * (4 * yZ + sZ) + rZ];
              ZZ.push((NZ + (gZ - NZ) * pZ) * GZ / 2 + QZ[rZ])
            }
          for (const ZZ of sZ) fZ.push(CZ + ZZ)
        }
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = [fZ[0] - ZZ[0], fZ[1] - ZZ[1], fZ[2] - ZZ[2]],
        sZ = [(ZZ[0] + fZ[0]) / 2, (ZZ[1] + fZ[1]) / 2, (ZZ[2] + fZ[2]) / 2],
        GZ = [];
      for (let pZ = 0; pZ < 3; pZ++) {
        const yZ = (pZ + 1) % 3,
          rZ = (pZ + 2) % 3;
        for (const NZ of [ZZ[yZ], fZ[yZ]])
          for (const gZ of [ZZ[rZ], fZ[rZ]]) {
            const ZZ = [0, 0, 0],
              fZ = [QZ, QZ, QZ];
            ZZ[pZ] = sZ[pZ], fZ[pZ] = aZ[pZ] + QZ, ZZ[yZ] = NZ, ZZ[rZ] = gZ, GZ.push([ZZ, fZ])
          }
      }
      return GZ
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = fZ[0][0],
        sZ = [],
        GZ = [];
      for (const [pZ, rZ] of fZ) yZ(sZ, GZ, [pZ[0] - aZ[0], pZ[1] - aZ[1], pZ[2] - aZ[2]], rZ);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const sZ = [],
        GZ = [];
      for (const [pZ, rZ, NZ, gZ, IZ, CZ] of fZ) yZ(sZ, GZ, [gZ + .5, IZ + .5, CZ + .5], [pZ, rZ, NZ]);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function KZ(ZZ, fZ, QZ, GZ, pZ) {
      let [yZ, rZ, NZ] = QZ, [gZ, IZ, CZ] = GZ;
      const KZ = ZZ.length / 3;
      for (let sZ = 4 * pZ; sZ < 4 * pZ + 4; sZ++) ZZ.push(aZ[3 * sZ] * gZ / 2 + yZ, aZ[3 * sZ + 1] * IZ / 2 + rZ, aZ[3 * sZ + 2] * CZ / 2 + NZ);
      for (const aZ of sZ) fZ.push(KZ + aZ)
    }
  },
  66184: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => yZ
    });
    var aZ = QZ(167),
      sZ = QZ(39836),
      GZ = QZ(6709);

    function pZ(ZZ) {
      const fZ = (0, GZ.d)(ZZ);
      return (0, aZ.Mb)(ZZ, void 0 === fZ ? void 0 : (0, sZ.displayNameOf)(fZ))
    }

    function yZ(ZZ, fZ) {
      return ZZ(pZ(fZ))
    }
  },
  66466: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Qy
    });
    const aZ = ["market", "demolition", "mining", "woodcutting", "farming"];
    var sZ = QZ(74),
      GZ = QZ(23),
      pZ = QZ(66473),
      yZ = QZ(4610),
      rZ = QZ(4607),
      NZ = QZ(66450),
      gZ = QZ(4844);
    const IZ = "greenvilleBackpackView";
    class CZ {
      constructor(ZZ, fZ) {
        this.jI = ZZ, this.onCentredBurst = fZ, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      zC(ZZ) {
        if ("hide" === ZZ[0]) this.view = null;
        else if ("show" === ZZ[0]) {
          var fZ, QZ;
          const [, aZ, sZ, GZ, pZ] = ZZ;
          this.view = {
            bag: aZ,
            capacity: sZ,
            shardsPerItem: GZ,
            pile: pZ.flatMap((ZZ => {
              let [fZ, QZ] = ZZ;
              return Array(QZ).fill(fZ)
            })),
            total: pZ.reduce(((ZZ, fZ) => {
              let [, QZ] = fZ;
              return ZZ + QZ
            }), 0),
            contents: pZ,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (fZ = null === (QZ = this.view) || void 0 === QZ ? void 0 : QZ.unload) && void 0 !== fZ ? fZ : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ZZ[0]} with no backpack shown`);
          if ("unload" === ZZ[0]) {
            const fZ = this.view.total >= this.view.capacity && !(0, gZ.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ZZ[1],
                bursting: fZ
              }
            }, fZ && this.startBurst()
          } else {
            var aZ, sZ;
            const fZ = ZZ[1],
              QZ = this.view.contents.find((ZZ => {
                let [QZ] = ZZ;
                return QZ === fZ
              })),
              GZ = this.view.contents.filter((ZZ => {
                let [QZ] = ZZ;
                return QZ !== fZ
              })),
              pZ = null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== aZ ? aZ : 0,
              yZ = null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ[2]) && void 0 !== sZ ? sZ : 0;
            "shard" === ZZ[0] ? this.view = {
              ...this.view,
              contents: [...GZ, [fZ, pZ, yZ + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...GZ, [fZ, pZ + 1, 0]],
              pile: [...this.view.pile, fZ],
              arrival: {
                item: fZ,
                token: ++this.arrivalToken,
                fromShards: yZ > 0
              }
            }
          }
        }
        this.jI(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ZZ;
          this.burstTimer = null;
          const fZ = null === (ZZ = this.view) || void 0 === ZZ ? void 0 : ZZ.unload;
          fZ && (this.view = {
            ...this.view,
            unload: {
              ...fZ,
              bursting: !1
            }
          }, this.jI(this.view))
        }), 900)
      }
    }
    var KZ = QZ(1360),
      vZ = QZ.n(KZ),
      uZ = QZ(42900),
      qZ = QZ(2820),
      zZ = QZ(5803),
      hZ = QZ(1900);
    const oZ = QZ.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const nZ = QZ.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var JZ = QZ(1395);
    const cZ = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: oZ,
          front: nZ
        }
      },
      bZ = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      AZ = (0, sZ.forwardRef)((function(ZZ, fZ) {
        let {
          bag: QZ,
          contents: aZ,
          pile: sZ,
          capacity: GZ,
          full: pZ,
          children: yZ
        } = ZZ;
        const rZ = cZ[QZ];
        return (0, JZ.jsxs)("div", {
          ref: fZ,
          className: vZ()("GreenvilleBackpackBag", rZ.className, {
            Full: pZ
          }),
          children: [yZ, (0, JZ.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: rZ.back,
            alt: "",
            draggable: !1
          }), "rucksack" === QZ && (0, JZ.jsx)(SZ, {
            contents: aZ,
            capacity: GZ
          }), "basket" === QZ && (0, JZ.jsx)(LZ, {
            pile: sZ
          }), null !== rZ.front && (0, JZ.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: rZ.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function WZ() {
      for (const {
          back: ZZ,
          front: fZ
        }
        of Object.values(cZ))
        for (const QZ of null === fZ ? [ZZ] : [ZZ, fZ]) {
          const ZZ = new Image;
          ZZ.src = QZ, ZZ.decode().catch((ZZ => {
            console.error("[greenville] bag art failed to load", QZ, ZZ)
          }))
        }
    }

    function SZ(ZZ) {
      let {
        contents: fZ,
        capacity: QZ
      } = ZZ;
      const aZ = [...fZ].sort(((ZZ, fZ) => {
        let [QZ] = ZZ, [aZ] = fZ;
        return QZ.localeCompare(aZ)
      }));
      let sZ = 0;
      return (0, JZ.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: aZ.map((ZZ => {
          let [fZ, aZ] = ZZ;
          const GZ = Math.min(1 - sZ, aZ / QZ),
            pZ = (0, JZ.jsx)(eZ, {
              item: fZ,
              below: sZ,
              share: GZ
            }, fZ);
          return sZ += GZ, pZ
        }))
      })
    }

    function LZ(ZZ) {
      let {
        pile: fZ
      } = ZZ;
      return (0, JZ.jsx)(JZ.Fragment, {
        children: fZ.map(((ZZ, fZ) => {
          const [QZ, aZ, sZ] = bZ[fZ];
          return (0, JZ.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${QZ}%`,
              top: `${aZ}%`,
              rotate: `${sZ}deg`
            },
            children: (0, JZ.jsx)(qZ.d, {
              itemName: ZZ,
              amount: 0
            })
          }, fZ)
        }))
      })
    }
    const eZ = (0, sZ.memo)((function(ZZ) {
      let {
        item: fZ,
        below: QZ,
        share: aZ
      } = ZZ;
      return (0, JZ.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${QZ})`,
          height: `calc(var(--rise) * ${aZ} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ZZ, QZ) => (0, JZ.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, JZ.jsx)(qZ.d, {
            itemName: fZ,
            amount: 0
          })
        }, QZ)))
      })
    }));
    var MZ = QZ(92),
      XZ = QZ(20),
      dZ = QZ(2602),
      EZ = QZ(1509),
      tZ = QZ(1902);
    const iZ = [{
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

    function HZ(ZZ, fZ) {
      const QZ = ZZ.getBoundingClientRect(),
        aZ = fZ.left + fZ.width / 2 - (QZ.left + QZ.width / 2);
      return ZZ.animate([{
        transform: `translate(${aZ}px, ${fZ.bottom-QZ.bottom}px) scale(${fZ.width/QZ.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function PZ(ZZ) {
      let {
        view: fZ,
        bursting: QZ,
        leaving: aZ,
        bagRef: GZ,
        cornerBag: pZ,
        leftFrom: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, EZ.J)(), {
        isTouchScreen: NZ
      } = (0, XZ.p)(["isTouchScreen"]), IZ = (0, sZ.useRef)(null), CZ = (0, sZ.useRef)(QZ).current;
      return (0, sZ.useLayoutEffect)((() => {
        const ZZ = IZ.current,
          fZ = CZ || (0, gZ.b)() ? null : HZ(ZZ, pZ.current.getBoundingClientRect());
        return () => {
          yZ.current = ZZ.getBoundingClientRect(), null === fZ || void 0 === fZ || fZ.cancel()
        }
      }), [CZ, pZ, yZ]), (0, sZ.useLayoutEffect)((() => {
        if (!QZ || (0, gZ.b)()) return;
        const ZZ = GZ.current.animate(iZ, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ZZ.cancel()
        }
      }), [QZ, GZ]), (0, MZ.createPortal)((0, JZ.jsxs)("div", {
        className: vZ()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === fZ.bag,
          Bursting: QZ,
          Leaving: aZ
        }),
        role: "status",
        children: [(0, JZ.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: rZ("basket" === fZ.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, JZ.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, JZ.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, JZ.jsx)("div", {
            ref: IZ,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, JZ.jsx)(AZ, {
              ref: GZ,
              bag: fZ.bag,
              contents: fZ.contents,
              pile: fZ.pile,
              capacity: fZ.capacity,
              full: !QZ
            })
          })]
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === fZ.bag && rZ("greenvilleGame:basketReturnClerk"), "rucksack" === fZ.bag && NZ && rZ("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === fZ.bag && !NZ && (0, JZ.jsxs)(JZ.Fragment, {
            children: [(0, JZ.jsx)(dZ.b, {
              noaAction: "SpecialAction2"
            }), rZ("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), (0, tZ.f)())
    }
    var UZ = QZ(2637),
      kZ = QZ(66476);
    const VZ = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let DZ = 1;

    function YZ(ZZ) {
      let {
        x: fZ,
        y: QZ
      } = ZZ;
      return {
        x: Math.min(Math.max(fZ, 32), window.innerWidth - 32),
        y: Math.min(Math.max(QZ, 32), window.innerHeight - 32)
      }
    }

    function OZ(ZZ) {
      let {
        unload: fZ,
        from: QZ
      } = ZZ;
      const aZ = (0, zZ.d)(),
        [GZ, pZ] = (0, sZ.useState)([]),
        [yZ, rZ] = (0, sZ.useState)([]),
        NZ = (0, sZ.useRef)(null),
        IZ = (0, sZ.useRef)(null === fZ || void 0 === fZ ? void 0 : fZ.token);
      (0, sZ.useLayoutEffect)((() => {
        if (null !== fZ && fZ.token !== IZ.current && (IZ.current = fZ.token, !aZ && !(0, gZ.b)())) {
          const ZZ = function(ZZ, fZ) {
            const QZ = Math.max(1, Math.min(4, Math.floor(14 / ZZ.items.length))),
              aZ = [];
            for (const [GZ, pZ] of ZZ.items) {
              const ZZ = Math.min(pZ, QZ);
              for (let fZ = 0; fZ < ZZ; fZ++) aZ.push({
                item: GZ,
                gain: fZ === ZZ - 1 ? pZ : null
              })
            }
            const sZ = {
              x: fZ.left + fZ.width / 2,
              y: fZ.top + .55 * fZ.height
            };
            return aZ.map(((ZZ, QZ) => {
              let {
                item: GZ,
                gain: pZ
              } = ZZ;
              const yZ = (240 * (QZ + .5) / aZ.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                rZ = fZ.height * (.6 + .35 * Math.random());
              return {
                id: DZ++,
                item: GZ,
                order: QZ,
                from: sZ,
                burstTo: YZ({
                  x: sZ.x + Math.cos(yZ) * rZ,
                  y: sZ.y + Math.sin(yZ) * rZ
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: pZ
              }
            }))
          }(fZ, QZ.current.getBoundingClientRect());
          pZ((fZ => [...fZ, ...ZZ]))
        }
      }), [fZ]), (0, sZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = NZ.current) || void 0 === ZZ || ZZ.cancel()
      }), []);
      const CZ = (0, sZ.useCallback)(((ZZ, fZ) => {
          var QZ;
          null !== fZ && void 0 !== fZ && fZ.slot && (null === (QZ = NZ.current) || void 0 === QZ || QZ.cancel(), NZ.current = fZ.element.animate(VZ, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== fZ && null !== ZZ.gain) {
            const QZ = fZ.element.getBoundingClientRect(),
              aZ = {
                id: ZZ.id,
                item: ZZ.item,
                count: ZZ.gain,
                at: {
                  x: QZ.left + QZ.width / 2,
                  y: QZ.top
                }
              };
            rZ((ZZ => [...ZZ, aZ]))
          }
          pZ((fZ => fZ.filter((fZ => fZ.id !== ZZ.id))))
        }), []),
        KZ = (0, sZ.useCallback)((ZZ => {
          rZ((fZ => fZ.filter((fZ => fZ.id !== ZZ))))
        }), []);
      return (0, MZ.createPortal)((0, JZ.jsxs)(JZ.Fragment, {
        children: [GZ.map((ZZ => (0, JZ.jsx)(TZ, {
          flight: ZZ,
          onLanded: CZ
        }, ZZ.id))), yZ.map((ZZ => (0, JZ.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ZZ.at.x,
            top: ZZ.at.y
          },
          onAnimationEnd: () => {
            KZ(ZZ.id)
          },
          children: ["+", ZZ.count, (0, JZ.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, JZ.jsx)(qZ.d, {
              itemName: ZZ.item,
              amount: 0
            })
          })]
        }, ZZ.id)))]
      }), (0, tZ.f)())
    }

    function FZ(ZZ, fZ, QZ) {
      let {
        x: aZ,
        y: sZ
      } = ZZ;
      return `translate(${aZ}px, ${sZ}px) scale(${fZ}) rotate(${QZ}deg)`
    }

    function TZ(ZZ) {
      let {
        flight: fZ,
        onLanded: QZ
      } = ZZ;
      const aZ = (0, sZ.useRef)(null);
      return (0, sZ.useEffect)((() => {
        const {
          from: ZZ,
          burstTo: sZ,
          spinDeg: GZ,
          order: pZ
        } = fZ, yZ = aZ.current, rZ = yZ.animate([{
          transform: FZ(ZZ, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: FZ(sZ, 1.3, GZ),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * pZ,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let NZ = null;
        return rZ.onfinish = () => {
          const ZZ = function(ZZ) {
            const fZ = UZ.gameBridge.latest("hotbar").items.findIndex((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.name) === ZZ)),
              QZ = -1 === fZ ? null : (0, kZ.d)(fZ);
            if (null !== QZ) return {
              element: QZ,
              slot: !0
            };
            const aZ = document.querySelector(".HotBar");
            return null === aZ ? null : {
              element: aZ,
              slot: !1
            }
          }(fZ.item);
          if (null === ZZ) return void QZ(fZ, null);
          const aZ = ZZ.element.getBoundingClientRect();
          NZ = yZ.animate([{
            transform: FZ(sZ, 1.3, GZ),
            easing: "ease-out"
          }, {
            transform: FZ({
              x: sZ.x,
              y: sZ.y - 24
            }, 1.4, 1.1 * GZ),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: FZ({
              x: aZ.left + aZ.width / 2,
              y: aZ.top + aZ.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * pZ,
            fill: "both"
          }), NZ.onfinish = () => {
            QZ(fZ, ZZ)
          }
        }, () => {
          rZ.onfinish = null, rZ.cancel(), null !== NZ && (NZ.onfinish = null, NZ.cancel())
        }
      }), [fZ, QZ]), (0, JZ.jsx)("div", {
        ref: aZ,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, JZ.jsx)(qZ.d, {
          itemName: fZ.item,
          amount: 0
        })
      })
    }
    const RZ = 1800,
      mZ = [{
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
      lZ = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let xZ = 1;

    function wZ(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(IZ, null), (0, sZ.useEffect)(WZ, []);
      const QZ = fZ.getView();
      return null === QZ ? null : (0, JZ.jsx)(uZ.e, {
        placement: "bottomLeft",
        children: (0, JZ.jsx)(jZ, {
          view: QZ
        })
      })
    }

    function jZ(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const QZ = (0, zZ.d)(),
        [aZ, GZ] = (0, sZ.useState)([]),
        pZ = (0, sZ.useRef)(null),
        yZ = (0, sZ.useRef)(null),
        rZ = (0, sZ.useRef)(null),
        NZ = (0, sZ.useRef)(null),
        IZ = (0, sZ.useRef)([]),
        CZ = (0, sZ.useRef)({
          arrival: fZ.arrival,
          showToken: fZ.showToken
        }),
        {
          arrival: KZ,
          showToken: uZ,
          unload: hZ
        } = fZ,
        oZ = null !== hZ && hZ.bursting;
      (0, sZ.useLayoutEffect)((() => {
        var ZZ;
        if (uZ !== CZ.current.showToken) GZ([]);
        else if (null !== KZ && KZ.token !== (null === (ZZ = CZ.current.arrival) || void 0 === ZZ ? void 0 : ZZ.token) && !(0, gZ.b)()) {
          const ZZ = {
            id: xZ++,
            item: KZ.item,
            fromShards: KZ.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          GZ((fZ => fZ.length < 6 ? [...fZ, ZZ] : fZ))
        }
        CZ.current = {
          arrival: KZ,
          showToken: uZ
        }
      }), [KZ, uZ]), (0, sZ.useEffect)((() => () => {
        for (const ZZ of IZ.current) ZZ.cancel()
      }), []);
      const nZ = (0, sZ.useCallback)((() => {
          for (const ZZ of IZ.current) ZZ.cancel();
          IZ.current = [pZ.current.animate(mZ, {
            duration: 300,
            easing: "ease-out"
          }), NZ.current.animate(lZ, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        cZ = (0, sZ.useCallback)((ZZ => {
          GZ((fZ => fZ.filter((fZ => fZ.id !== ZZ)))), nZ()
        }), [nZ]),
        bZ = fZ.total - aZ.length,
        WZ = bZ >= fZ.capacity,
        SZ = function(ZZ) {
          const [fZ, QZ] = (0, sZ.useState)(null);
          return (0, sZ.useLayoutEffect)((() => {
            if (!ZZ) return void QZ(null);
            QZ("shown");
            const fZ = window.setTimeout((() => {
                QZ("leaving")
              }), RZ),
              aZ = window.setTimeout((() => {
                QZ(null)
              }), 2050);
            return () => {
              window.clearTimeout(fZ), window.clearTimeout(aZ)
            }
          }), [ZZ]), fZ
        }("basket" === fZ.bag && WZ),
        LZ = !QZ && ("basket" === fZ.bag ? null !== SZ : WZ || oZ);
      (0, sZ.useLayoutEffect)((() => {
        const ZZ = rZ.current;
        if (LZ || null === ZZ) return;
        if (rZ.current = null, (0, gZ.b)()) return;
        const fZ = HZ(pZ.current, ZZ);
        return () => {
          fZ.cancel()
        }
      }), [LZ]);
      const eZ = fZ.contents.map((ZZ => {
          let [QZ, sZ, GZ] = ZZ;
          const pZ = aZ.filter((ZZ => ZZ.item === QZ)),
            yZ = pZ.some((ZZ => ZZ.fromShards));
          return [QZ, sZ - pZ.length, yZ ? fZ.shardsPerItem : GZ]
        })),
        MZ = eZ.filter((ZZ => {
          let [, fZ, QZ] = ZZ;
          return fZ > 0 || QZ > 0
        })).reverse().slice(0, 4);
      return (0, JZ.jsxs)("div", {
        className: vZ()("GreenvilleBackpack", {
          Basket: "basket" === fZ.bag,
          Away: LZ
        }),
        children: [(0, JZ.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, JZ.jsx)("span", {
            ref: NZ,
            className: vZ()("GreenvilleBackpackTotal", {
              Full: WZ
            }),
            children: bZ
          }), (0, JZ.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", fZ.capacity]
          })]
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, JZ.jsx)(AZ, {
            ref: pZ,
            bag: fZ.bag,
            contents: eZ,
            pile: fZ.pile.slice(0, fZ.pile.length - aZ.length),
            capacity: fZ.capacity,
            full: WZ,
            children: aZ.map((ZZ => (0, JZ.jsx)(Zf, {
              drop: ZZ,
              onLanded: cZ
            }, ZZ.id)))
          }), LZ && (0, JZ.jsx)(PZ, {
            view: fZ,
            bursting: oZ,
            leaving: "leaving" === SZ,
            bagRef: yZ,
            cornerBag: pZ,
            leftFrom: rZ
          }), (0, JZ.jsx)(OZ, {
            unload: hZ,
            from: LZ ? yZ : pZ
          }), (0, JZ.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: MZ.length > 0 && (0, JZ.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: MZ.map((ZZ => {
                let [QZ, aZ, sZ] = ZZ;
                return (0, JZ.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, JZ.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, JZ.jsx)(qZ.d, {
                      itemName: QZ,
                      amount: 0
                    })
                  }), aZ > 0 && (0, JZ.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", aZ]
                  }), sZ > 0 && (0, JZ.jsx)(BZ, {
                    shards: sZ,
                    shardsPerItem: fZ.shardsPerItem
                  })]
                }, QZ)
              }))
            })
          })]
        })]
      })
    }

    function BZ(ZZ) {
      let {
        shards: fZ,
        shardsPerItem: QZ
      } = ZZ;
      return (0, JZ.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: QZ
        }, ((ZZ, QZ) => (0, JZ.jsx)("span", {
          className: vZ()("GreenvilleBackpackShard", {
            Filled: QZ < fZ
          })
        }, QZ)))
      })
    }

    function Zf(ZZ) {
      let {
        drop: fZ,
        onLanded: QZ
      } = ZZ;
      const aZ = (0, sZ.useRef)(null);
      return (0, sZ.useLayoutEffect)((() => {
        const {
          driftEm: ZZ,
          spinDeg: sZ
        } = fZ, GZ = aZ.current.animate([{
          transform: `translate(${ZZ}em, -3.2em) rotate(${sZ}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ZZ}em, -2.4em) rotate(${.7*sZ}deg) scale(1.1)`,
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
        return GZ.onfinish = () => {
          QZ(fZ.id)
        }, () => {
          GZ.onfinish = null, GZ.cancel()
        }
      }), [fZ, QZ]), (0, JZ.jsx)("div", {
        ref: aZ,
        className: "GreenvilleBackpackFalling",
        children: (0, JZ.jsx)(qZ.d, {
          itemName: fZ.item,
          amount: 0
        })
      })
    }
    var ff = QZ(10445),
      Qf = QZ(4573),
      af = QZ(1581),
      sf = QZ(5002);
    const Gf = "gold",
      pf = "Gold Coin";

    function yf() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = (0, Qf.i)("currencyAmounts")) || void 0 === fZ ? void 0 : fZ[Gf].amount) && void 0 !== ZZ ? ZZ : 0
    }
    const rf = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Nf = [{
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
    let gf = 1;

    function If(ZZ) {
      var fZ;
      let {
        sounds: QZ
      } = ZZ;
      const aZ = null === (fZ = (0, Qf.i)("currencyAmounts")) || void 0 === fZ ? void 0 : fZ[Gf];
      return !aZ || aZ.hidden ? null : (0, JZ.jsx)(Cf, {
        gold: aZ.amount,
        sounds: QZ
      })
    }

    function Cf(ZZ) {
      let {
        gold: fZ,
        sounds: QZ
      } = ZZ;
      const aZ = (0, zZ.d)(),
        [GZ, pZ] = (0, sZ.useState)([]),
        yZ = (0, sZ.useRef)(null),
        rZ = (0, sZ.useRef)(null),
        NZ = (0, sZ.useRef)(null),
        IZ = (0, sZ.useRef)(null),
        CZ = (0, sZ.useRef)(fZ);
      (0, sZ.useLayoutEffect)((() => {
        const ZZ = fZ - CZ.current;
        if (CZ.current = fZ, !(ZZ <= 0) && (QZ.onGain(), !aZ && !(0, gZ.b)())) {
          const fZ = function(ZZ) {
            const fZ = Math.max(1, Math.min(8, Math.floor(ZZ))),
              QZ = Math.floor(ZZ / fZ),
              aZ = [];
            for (let sZ = 0; sZ < fZ; sZ++) {
              const GZ = -Math.PI / 2 + (1 === fZ ? 0 : 2.4 * (sZ / (fZ - 1) - .5)) + .3 * (Math.random() - .5),
                pZ = 40 + 35 * Math.random();
              aZ.push({
                id: gf++,
                burst: {
                  x: Math.cos(GZ) * pZ,
                  y: Math.sin(GZ) * pZ
                },
                gold: sZ === fZ - 1 ? ZZ - QZ * (fZ - 1) : QZ,
                delayMs: 45 * sZ,
                step: sZ,
                steps: fZ
              })
            }
            return aZ
          }(ZZ);
          pZ((ZZ => [...ZZ, ...fZ.slice(0, Math.max(0, 24 - ZZ.length))]))
        }
      }), [fZ]), (0, sZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = NZ.current) || void 0 === ZZ || ZZ.cancel()
      }), []), (0, sZ.useLayoutEffect)((() => () => {
        sf.f.setInFlight(Gf, 0)
      }), []);
      const KZ = (0, sZ.useCallback)(((ZZ, fZ) => {
          IZ.current = fZ, QZ.onCoinLanded(ZZ.step, ZZ.steps), pZ((fZ => fZ.filter((fZ => {
            let {
              id: QZ
            } = fZ;
            return QZ !== ZZ.id
          }))))
        }), [QZ]),
        vZ = GZ.length,
        uZ = (0, sZ.useRef)(vZ);
      (0, sZ.useEffect)((() => {
        var ZZ, fZ;
        vZ < uZ.current && (null === (ZZ = NZ.current) || void 0 === ZZ || ZZ.cancel(), NZ.current = (null !== (fZ = IZ.current) && void 0 !== fZ ? fZ : yZ.current).animate(0 === vZ ? Nf : rf, {
          duration: 0 === vZ ? 380 : 160,
          easing: "ease-out"
        }));
        uZ.current = vZ
      }), [vZ]);
      const hZ = GZ.reduce(((ZZ, fZ) => ZZ + fZ.gold), 0);
      return (0, sZ.useLayoutEffect)((() => {
        sf.f.setInFlight(Gf, hZ)
      }), [hZ]), (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(af.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, JZ.jsxs)("div", {
            ref: yZ,
            className: "GreenvilleGoldPurseBody",
            children: [(0, JZ.jsx)("span", {
              ref: rZ,
              className: "GreenvilleGoldPurseIcon",
              children: (0, JZ.jsx)(qZ.d, {
                itemName: pf,
                amount: 0
              })
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, ff.h)(Math.max(0, fZ - hZ))
            })]
          })
        }), (0, MZ.createPortal)(GZ.map((ZZ => (0, JZ.jsx)(Kf, {
          coin: ZZ,
          target: rZ,
          onLanded: KZ
        }, ZZ.id))), (0, tZ.f)())]
      })
    }

    function Kf(ZZ) {
      let {
        coin: fZ,
        target: QZ,
        onLanded: aZ
      } = ZZ;
      const GZ = (0, sZ.useRef)(null),
        [pZ] = (0, sZ.useState)((() => sf.f.getLanding(Gf))),
        [yZ, rZ] = (0, sZ.useState)(null !== pZ);
      return (0, sZ.useEffect)((() => {
        const ZZ = (null !== pZ && void 0 !== pZ ? pZ : QZ.current).getBoundingClientRect(),
          {
            burst: sZ
          } = fZ,
          yZ = window.innerWidth / 2,
          NZ = window.innerHeight / 2,
          gZ = ZZ.left + ZZ.width / 2,
          IZ = ZZ.top + ZZ.height / 2,
          CZ = GZ.current.animate([{
            transform: `translate(${yZ}px, ${NZ}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${yZ+.7*sZ.x}px, ${NZ+.7*sZ.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${yZ+sZ.x}px, ${NZ+sZ.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${yZ+sZ.x}px, ${NZ+sZ.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${gZ}px, ${IZ}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: fZ.delayMs,
            fill: "both"
          });
        let KZ = CZ;
        KZ.onfinish = () => {
          aZ(fZ, pZ)
        };
        const vZ = sf.f.subscribe((() => {
          var ZZ;
          if (null === pZ || KZ !== CZ || sf.f.hasLanding(Gf, pZ)) return;
          const sZ = QZ.current.getBoundingClientRect();
          CZ.commitStyles(), KZ = GZ.current.animate([{
            transform: `translate(${sZ.left+sZ.width/2}px, ${sZ.top+sZ.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + fZ.delayMs - Number(null !== (ZZ = CZ.currentTime) && void 0 !== ZZ ? ZZ : 0)),
            easing: "ease-in",
            fill: "both"
          }), KZ.onfinish = () => {
            aZ(fZ, null)
          }, CZ.onfinish = null, CZ.cancel(), rZ(!1)
        }));
        return () => {
          vZ(), KZ.onfinish = null, KZ.cancel()
        }
      }), [fZ, QZ, pZ, aZ]), (0, JZ.jsx)("div", {
        ref: GZ,
        className: vZ()("GreenvilleGoldCoin", {
          IntoMenu: yZ
        }),
        children: (0, JZ.jsx)(qZ.d, {
          itemName: pf,
          amount: 0
        })
      })
    }
    var vf = QZ(45866);
    class uf {
      constructor(ZZ) {
        this.onTimedOut = ZZ, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vf.d;
        this.timer ??= setTimeout(this.onTimeout, ZZ)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class qf {
      constructor(ZZ, fZ) {
        this.send = ZZ, this.onAnswersTimedOut = fZ, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ZZ = performance.now();
          for (; this.unanswered.length > 0 && ZZ - this.unanswered[0].sentAtMs >= vf.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new uf(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ZZ => {
          let {
            request: fZ
          } = ZZ;
          return fZ
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(ZZ) {
        const fZ = this.nextId++;
        this.unanswered.push({
          request: ZZ,
          id: fZ,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ZZ, fZ)
      }
      takeAnswer(ZZ) {
        const fZ = this.unanswered.findIndex((fZ => fZ.id === ZZ));
        if (-1 === fZ) return null;
        const {
          request: QZ
        } = this.unanswered[fZ];
        return this.unanswered.splice(0, fZ + 1), this.waitForOldest(), QZ
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + vf.d - performance.now()))
      }
    }
    class zf {
      constructor(ZZ, fZ, QZ) {
        this.confirmed = ZZ, this.send = fZ, this.onAnswersTimedOut = QZ, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new uf(this.onAnswerTimeout)
      }
      confirm(ZZ) {
        this.confirmed = ZZ
      }
      getLastPending() {
        var ZZ, fZ;
        return null !== (ZZ = this.held) && void 0 !== ZZ ? ZZ : null === (fZ = this.sent) || void 0 === fZ ? void 0 : fZ.cv
      }
      getLatest() {
        var ZZ;
        return null !== (ZZ = this.getLastPending()) && void 0 !== ZZ ? ZZ : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(ZZ) {
        void 0 === this.sent ? this.sendPick(ZZ) : this.held = ZZ
      }
      takeAnswer(ZZ, fZ) {
        var QZ;
        this.confirmed = fZ, ZZ === (null === (QZ = this.sent) || void 0 === QZ ? void 0 : QZ.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ZZ) {
        this.sent = {
          cv: ZZ,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ZZ, this.sent.id)
      }
      sendHeld() {
        const ZZ = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ZZ && ZZ !== this.confirmed && (this.sendPick(ZZ), !0)
      }
    }
    class hf {
      constructor(ZZ, fZ, QZ) {
        this.closed = ZZ, this.jI = fZ, this.menu = QZ, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ZZ
      }
      getView() {
        return this.view
      }
      show(ZZ) {
        this.set(ZZ), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ZZ) {
        this.view = ZZ, this.jI(ZZ)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const of = "greenvilleDepotView", nf = {
      open: !1,
      explosives: [],
      picked: 0,
      selected: 0,
      level: 1,
      line: "demolitionDepotIntro"
    };
    class Jf extends hf {
      constructor(ZZ, fZ, QZ) {
        super(nf, ZZ, fZ), this.picks = void 0, this.select = ZZ => {
          this.set({
            ...this.getView(),
            selected: ZZ
          })
        }, this.cv = ZZ => {
          const fZ = this.getView();
          ZZ !== fZ.picked && (this.picks.push(ZZ), this.set({
            ...fZ,
            picked: ZZ,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ZZ = this.getView();
          ZZ.open && this.set({
            ...ZZ,
            picked: this.picks.getLatest()
          })
        }, this.picks = new zf(0, QZ, this.onAnswersTimedOut)
      }
      zC(ZZ) {
        if ("openDepot" === ZZ[0]) {
          const fZ = ZZ[4];
          null !== fZ && this.picks.takeAnswer(fZ, ZZ[2]);
          const QZ = this.getView();
          if (null !== fZ && !QZ.open) return;
          this.picks.confirm(ZZ[2]);
          const aZ = this.picks.getLatest(),
            sZ = !QZ.open;
          this.show({
            open: !0,
            explosives: ZZ[1],
            picked: aZ,
            selected: sZ ? aZ : QZ.selected,
            level: ZZ[3],
            line: sZ ? "demolitionDepotIntro" : QZ.line
          })
        } else "closeDepot" !== ZZ[0] && "hide" !== ZZ[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var bf = QZ(1829),
      Af = QZ(1909),
      Wf = QZ(39836),
      Sf = QZ(6709),
      Lf = QZ(2593),
      ef = QZ(7453);

    function Mf(ZZ) {
      var fZ;
      let {
        item: QZ,
        className: aZ
      } = ZZ;
      return (0, JZ.jsx)(Lf.c, {
        className: aZ,
        text: null !== (fZ = (0, Wf.displayNameOf)((0, Sf.d)(QZ))) && void 0 !== fZ ? fZ : QZ
      })
    }

    function Xf(ZZ) {
      let {
        item: fZ
      } = ZZ;
      return (0, JZ.jsx)(qZ.d, {
        itemName: fZ,
        amount: 0
      })
    }

    function df(ZZ) {
      let {
        open: fZ,
        onDismiss: QZ,
        title: aZ,
        className: sZ,
        headerExtra: GZ,
        tabs: pZ,
        status: yZ,
        children: rZ
      } = ZZ;
      const NZ = `${sZ}Title`;
      return (0, JZ.jsx)(ef.e, {
        show: fZ,
        close: QZ,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, JZ.jsxs)("section", {
          className: vZ()("GreenvilleBoard", sZ),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": NZ,
          children: [(0, JZ.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, JZ.jsx)("h2", {
              id: NZ,
              className: "VisuallyHidden",
              children: aZ
            }), GZ, (0, JZ.jsx)(Af.h, {
              onClick: QZ
            })]
          }), pZ, (0, JZ.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: rZ
          }), yZ && (0, JZ.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: yZ.speaker
            }), yZ.line]
          })]
        })
      })
    }

    function Ef(ZZ) {
      let {
        tabs: fZ,
        selected: QZ,
        onSelect: aZ
      } = ZZ;
      return (0, JZ.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: fZ.map((ZZ => {
          const fZ = ZZ.id === QZ;
          return (0, JZ.jsxs)("button", {
            type: "button",
            className: vZ()("GreenvilleBoardTab", {
              Selected: fZ
            }),
            "aria-pressed": fZ,
            "data-pad-tab": !0,
            "data-pad-selected": fZ ? "true" : void 0,
            onClick: () => {
              aZ(ZZ.id)
            },
            children: [ZZ.label, ZZ.badge]
          }, ZZ.id)
        }))
      })
    }

    function tf(ZZ) {
      let {
        className: fZ,
        roomy: QZ = !1,
        children: aZ
      } = ZZ;
      return (0, JZ.jsx)("div", {
        className: vZ()("GreenvilleBoardTiles", fZ, {
          Roomy: QZ
        }),
        style: QZ ? {
          "--tile-columns": (GZ = sZ.Children.count(aZ), GZ <= 3 ? GZ : Math.min(4, Math.ceil(GZ / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: aZ
      });
      var GZ
    }

    function Hf(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        selected: aZ,
        locked: sZ = !1,
        className: GZ,
        onSelect: pZ,
        children: yZ
      } = ZZ;
      return (0, JZ.jsxs)("button", {
        type: "button",
        className: vZ()("GreenvilleBoardTile", GZ, {
          Selected: aZ,
          Locked: sZ
        }),
        "aria-pressed": aZ,
        "data-pad-default-focus": aZ || void 0,
        onClick: pZ,
        children: [(0, JZ.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: fZ
        }), (0, JZ.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: QZ
        }), yZ]
      })
    }

    function Pf(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        badges: aZ,
        children: sZ
      } = ZZ;
      return (0, JZ.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, JZ.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, JZ.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: fZ
            })
          }), (0, JZ.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, JZ.jsx)("h3", {
              children: QZ
            }), aZ && (0, JZ.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: aZ
            })]
          })]
        }), sZ]
      })
    }

    function Uf(ZZ) {
      let {
        level: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, JZ.jsx)(bf.d, {
          name: "lock"
        }), QZ("greenvilleGame:boardLevelBadge", {
          level: fZ
        })]
      })
    }

    function kf() {
      const {
        t: ZZ
      } = (0, EZ.J)();
      return (0, JZ.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ZZ("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Vf(ZZ) {
      let {
        line: fZ,
        picked: QZ,
        level: aZ
      } = ZZ;
      const sZ = fZ[3];
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [QZ && (0, JZ.jsx)(kf, {}), sZ > aZ && (0, JZ.jsx)(Uf, {
          level: sZ
        })]
      })
    }

    function Df(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), sZ = fZ.selected, GZ = fZ.explosives[sZ], [pZ, yZ, rZ, NZ, gZ] = GZ, IZ = sZ === fZ.picked, CZ = NZ > fZ.level;
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(Xf, {
          item: pZ
        }),
        name: aZ(`greenvilleGame:${yZ}`),
        badges: CZ && (0, JZ.jsx)(Uf, {
          level: NZ
        }),
        children: [(0, JZ.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: aZ(`greenvilleGame:${rZ}`)
        }), (0, JZ.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: aZ("greenvilleGame:demolitionDepotMaxLive", {
            count: gZ
          })
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [IZ && (0, JZ.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: aZ("greenvilleGame:demolitionDepotPicked")
          }), !IZ && (0, JZ.jsx)(Af.d, {
            disabled: CZ,
            onClick: () => {
              QZ.cv(sZ)
            },
            children: aZ("greenvilleGame:demolitionDepotLoad")
          }), CZ && (0, JZ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: aZ("greenvilleGame:demolitionDepotLocked", {
              level: NZ
            })
          })]
        })]
      })
    }

    function Yf(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, hZ.k)(of, fZ.getView()),
        {
          t: aZ
        } = (0, EZ.J)();
      return 0 === QZ.explosives.length ? null : (0, JZ.jsxs)(df, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, JZ.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: aZ("greenvilleGame:demolitionDepotLevel", {
            level: QZ.level
          })
        }),
        status: {
          speaker: aZ("greenvilleGame:demolitionGrubnikName"),
          line: aZ(`greenvilleGame:${QZ.line}`)
        },
        children: [(0, JZ.jsx)(tf, {
          roomy: !0,
          children: QZ.explosives.map(((ZZ, sZ) => {
            const [GZ, pZ, yZ, rZ, NZ] = ZZ;
            return (0, JZ.jsxs)(Hf, {
              icon: (0, JZ.jsx)(Xf, {
                item: GZ
              }),
              name: aZ(`greenvilleGame:${pZ}`),
              selected: sZ === QZ.selected,
              locked: rZ > QZ.level,
              className: vZ()("GreenvilleDepotCrate", {
                Picked: sZ === QZ.picked
              }),
              onSelect: () => {
                fZ.select(sZ)
              },
              children: [(0, JZ.jsx)(Vf, {
                line: ZZ,
                picked: sZ === QZ.picked,
                level: QZ.level
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: aZ("greenvilleGame:demolitionDepotMaxLive", {
                  count: NZ
                })
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: aZ(`greenvilleGame:${yZ}`)
              })]
            }, GZ)
          }))
        }), (0, JZ.jsx)(Df, {
          view: QZ,
          controller: fZ
        })]
      })
    }
    const Of = "greenvilleGarageView",
      Ff = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Tf extends hf {
      constructor(ZZ, fZ, QZ) {
        super(Ff, ZZ, fZ), this.picks = void 0, this.select = ZZ => {
          this.set({
            ...this.getView(),
            selected: ZZ
          })
        }, this.cv = ZZ => {
          ZZ !== this.picks.getLastPending() && (this.picks.push(ZZ), this.set({
            ...this.getView(),
            out: ZZ,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ZZ = this.getView();
          ZZ.open && this.set({
            ...ZZ,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new zf(null, QZ, this.onAnswersTimedOut)
      }
      zC(ZZ) {
        if ("open" === ZZ[0]) {
          var fZ;
          const QZ = ZZ[3];
          null !== QZ && this.picks.takeAnswer(QZ, ZZ[2]);
          const aZ = this.getView();
          if (null !== QZ && !aZ.open) return;
          this.picks.confirm(ZZ[2]);
          const sZ = ZZ[1],
            GZ = this.picks.getLatest(),
            pZ = !aZ.open;
          this.show({
            open: !0,
            cars: sZ,
            out: GZ,
            awaiting: !this.picks.isEmpty(),
            selected: pZ ? null !== (fZ = null !== GZ && void 0 !== GZ ? GZ : sZ[0]) && void 0 !== fZ ? fZ : null : aZ.selected,
            line: pZ ? "dealershipGarageIntro" : aZ.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Rf() {
      const {
        t: ZZ
      } = (0, EZ.J)();
      return (0, JZ.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ZZ("greenvilleGame:dealershipGarageOut")
      })
    }

    function mf(ZZ) {
      let {
        car: fZ,
        out: QZ,
        awaiting: aZ,
        controller: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, EZ.J)();
      return (0, JZ.jsx)(Pf, {
        icon: (0, JZ.jsx)(Xf, {
          item: fZ
        }),
        name: (0, JZ.jsx)(Mf, {
          item: fZ
        }),
        children: (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [QZ && (0, JZ.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: GZ("greenvilleGame:dealershipGarageOut")
          }), (0, JZ.jsx)(Af.d, {
            disabled: QZ && aZ,
            onClick: () => {
              sZ.cv(fZ)
            },
            children: GZ(QZ ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function lf(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, hZ.k)(Of, fZ.getView()),
        {
          t: aZ
        } = (0, EZ.J)(),
        sZ = 0 === QZ.cars.length;
      return (0, JZ.jsxs)(df, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: aZ("greenvilleGame:dealershipDelName"),
          line: aZ(sZ ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${QZ.line}`)
        },
        children: [!sZ && (0, JZ.jsx)(tf, {
          roomy: !0,
          children: QZ.cars.map((ZZ => {
            const aZ = ZZ === QZ.out;
            return (0, JZ.jsx)(Hf, {
              icon: (0, JZ.jsx)(Xf, {
                item: ZZ
              }),
              name: (0, JZ.jsx)(Mf, {
                item: ZZ
              }),
              selected: ZZ === QZ.selected,
              className: vZ()("GreenvilleGarageBay", {
                Out: aZ
              }),
              onSelect: () => {
                fZ.select(ZZ)
              },
              children: aZ && (0, JZ.jsx)(Rf, {})
            }, ZZ)
          }))
        }), null !== QZ.selected && (0, JZ.jsx)(mf, {
          car: QZ.selected,
          out: QZ.selected === QZ.out,
          awaiting: QZ.awaiting,
          controller: fZ
        })]
      })
    }
    const xf = {
        kind: "intro"
      },
      wf = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: xf
      };

    function jf(ZZ) {
      let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
      return {
        slot: fZ,
        titleKey: QZ,
        items: aZ,
        exp: sZ,
        gold: GZ,
        accepted: pZ,
        ready: aZ.every((ZZ => {
          let [, fZ, QZ] = ZZ;
          return QZ >= fZ
        }))
      }
    }

    function Bf(ZZ, fZ) {
      return "sell" === fZ.action ? function(ZZ, fZ) {
        const QZ = ZZ.sellLines.map((ZZ => {
          const [QZ, , aZ] = ZZ;
          return null !== fZ && fZ !== QZ ? ZZ : [QZ, 0, aZ]
        }));
        return {
          ...ZZ,
          sellLines: QZ
        }
      }(ZZ, fZ.item) : "accept" === fZ.action ? function(ZZ, fZ) {
        var QZ;
        const aZ = ZZ.orders[fZ];
        return {
          ...ZZ,
          tracked: null !== (QZ = ZZ.tracked) && void 0 !== QZ ? QZ : fZ,
          orders: ZZ.orders.map((ZZ => ZZ === aZ ? {
            ...ZZ,
            accepted: !0
          } : ZZ)),
          sellLines: ZZ.sellLines.map((ZZ => {
            const [fZ, QZ, sZ] = ZZ, GZ = aZ.items.find((ZZ => {
              let [QZ] = ZZ;
              return QZ === fZ
            }));
            return void 0 === GZ ? ZZ : [fZ, Math.max(0, QZ - GZ[1]), sZ]
          }))
        }
      }(ZZ, fZ.slot) : "track" === fZ.action ? {
        ...ZZ,
        tracked: fZ.slot
      } : {
        ...ZZ,
        delivering: [...ZZ.delivering, fZ.slot]
      }
    }
    const ZQ = "greenvilleLumberMillView",
      fQ = "greenvilleLumberTrackerView";
    class QQ extends hf {
      constructor(ZZ, fZ, QZ, aZ) {
        super(wf, ZZ, QZ), this.publishTracker = fZ, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = xf, this.selectTab = ZZ => {
          this.tab = ZZ, this.set({
            ...this.getView(),
            tab: ZZ
          })
        }, this.selectOrder = ZZ => {
          this.selectedSlot = ZZ, this.set({
            ...this.getView(),
            selectedSlot: ZZ
          })
        }, this.selectWood = ZZ => {
          this.selectedWood = ZZ, this.set({
            ...this.getView(),
            selectedWood: ZZ
          })
        }, this.accept = ZZ => {
          this.findOrder(ZZ).accepted || this.queue({
            action: "accept",
            slot: ZZ
          })
        }, this.track = ZZ => {
          this.getView().tracked !== ZZ && this.findOrder(ZZ).accepted && this.queue({
            action: "track",
            slot: ZZ
          })
        }, this.deliver = ZZ => {
          const fZ = this.findOrder(ZZ);
          fZ.accepted && fZ.ready && !this.getView().delivering.includes(ZZ) && this.queue({
            action: "deliver",
            slot: ZZ
          })
        }, this.sell = ZZ => {
          this.getView().sellLines.some((fZ => {
            let [QZ, aZ] = fZ;
            return aZ > 0 && (null === ZZ || ZZ === QZ)
          })) && this.queue({
            action: "sell",
            item: ZZ
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new qf(((ZZ, fZ) => {
          aZ(function(ZZ, fZ) {
            return "sell" === ZZ.action ? {
              lumberAction: "sell",
              lumberSellItem: ZZ.item,
              greenvilleLumberRequestId: fZ
            } : {
              lumberAction: ZZ.action,
              lumberSlot: ZZ.slot,
              greenvilleLumberRequestId: fZ
            }
          }(ZZ, fZ))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      zC(ZZ) {
        if ("open" === ZZ[0]) {
          const QZ = ZZ[5],
            aZ = null === QZ ? null : this.commands.takeAnswer(QZ),
            sZ = !this.getView().open;
          if (null !== QZ && sZ) return;
          if (sZ) this.onReopened(ZZ);
          else if (null !== aZ) {
            var fZ;
            this.line = null !== (fZ = function(ZZ, fZ, QZ) {
              if ("deliver" === ZZ.action) {
                const [, aZ] = fZ[1][ZZ.slot];
                return QZ[1][ZZ.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: aZ
                }
              }
              if ("sell" !== ZZ.action) return null;
              let aZ = 0;
              return fZ[3].forEach(((fZ, sZ) => {
                let [GZ, pZ] = fZ;
                null !== ZZ.item && ZZ.item !== GZ || (aZ += Math.max(0, pZ - QZ[3][sZ][1]))
              })), aZ > 0 ? {
                kind: "bought",
                count: aZ
              } : null
            }(aZ, this.board, ZZ)) && void 0 !== fZ ? fZ : this.line
          }
          this.board = ZZ, this.show(this.getBoardView())
        } else "close" === ZZ[0] ? this.close() : (this.tracker = null === ZZ[1] ? null : jf(ZZ[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ZZ) {
        return this.getView().orders.find((fZ => fZ.slot === ZZ))
      }
      onReopened(ZZ) {
        let [, fZ, , QZ] = ZZ;
        const aZ = fZ.map(jf).find((ZZ => ZZ.accepted && ZZ.ready)),
          sZ = QZ.findIndex((ZZ => {
            let [, fZ] = ZZ;
            return fZ > 0
          }));
        void 0 === aZ && -1 !== sZ || (this.tab = "orders"), void 0 !== aZ && (this.selectedSlot = aZ.slot), -1 === sZ || this.selectedWood < QZ.length && QZ[this.selectedWood][1] > 0 || (this.selectedWood = sZ), this.line = xf
      }
      getBoardView() {
        const [, ZZ, fZ, QZ, aZ] = this.board;
        let sZ = {
          open: !0,
          orders: ZZ.map(jf),
          tracked: fZ,
          sellLines: QZ,
          level: aZ,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const GZ of this.commands.getPending()) sZ = Bf(sZ, GZ);
        return sZ
      }
      queue(ZZ) {
        this.commands.push(ZZ), this.set(this.getBoardView())
      }
    }
    var aQ = QZ(1794),
      sQ = QZ(2696);

    function GQ(ZZ) {
      let {
        amount: fZ,
        fullAmount: QZ = fZ,
        item: aZ = pf,
        held: sZ,
        inTile: GZ = !1,
        iconRef: pZ
      } = ZZ;
      return (0, JZ.jsx)(aQ.h, {
        delayShow: 200,
        hoverOnly: GZ,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, JZ.jsx)(pQ, {
          item: aZ,
          amount: fZ,
          held: sZ
        }),
        children: (0, JZ.jsxs)("span", {
          className: vZ()("GreenvilleBoardChip", {
            Short: void 0 !== sZ && sZ < fZ
          }),
          children: [(0, JZ.jsx)("span", {
            ref: pZ,
            className: "GreenvilleBoardChipIcon",
            children: (0, JZ.jsx)(Xf, {
              item: aZ
            })
          }), QZ > fZ && (0, JZ.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: QZ.toLocaleString()
          }), fZ.toLocaleString()]
        })
      })
    }

    function pQ(ZZ) {
      let {
        item: fZ,
        amount: QZ,
        held: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), GZ = (0, sQ.f)("itemInfo", (ZZ => ZZ[fZ]));
      return (0, JZ.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, JZ.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, JZ.jsx)(Xf, {
              item: fZ
            })
          }), (0, JZ.jsx)(Mf, {
            item: fZ,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === GZ || void 0 === GZ ? void 0 : GZ.description) && (0, JZ.jsx)(Lf.c, {
          text: GZ.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== aZ && (0, JZ.jsxs)("div", {
          className: vZ()("GreenvilleChipTooltipHeld", {
            Short: aZ < QZ
          }),
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: sZ("greenvilleGame:boardYouHave")
          }), (0, JZ.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: aZ.toLocaleString()
            }), ` / ${QZ.toLocaleString()}`]
          }), (0, JZ.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, JZ.jsx)("span", {
              style: {
                width: (QZ > 0 ? 100 * Math.min(1, aZ / QZ) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function yQ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      const QZ = (0, sZ.useRef)(null);
      (0, sf.h)(Gf, QZ);
      const aZ = (0, sf.l)(Gf, yf());
      return (0, JZ.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [fZ, (0, JZ.jsx)(GQ, {
          amount: aZ,
          iconRef: QZ
        })]
      })
    }

    function rQ(ZZ, fZ, QZ) {
      const aZ = (0, sZ.useRef)({
          slot: ZZ,
          accepted: fZ
        }),
        GZ = (0, sZ.useRef)(-1 / 0);
      return (0, sZ.useLayoutEffect)((() => {
        aZ.current.slot === ZZ && aZ.current.accepted && !fZ && (GZ.current = performance.now()), aZ.current = {
          slot: ZZ,
          accepted: fZ
        }
      }), [ZZ, fZ]), () => {
        performance.now() - GZ.current >= 500 && QZ(ZZ)
      }
    }
    const NQ = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function gQ(ZZ, fZ) {
      return ZZ.accepted ? ZZ.ready ? "Ready" : ZZ.slot === fZ ? "Tracking" : "Accepted" : "New"
    }

    function IQ(ZZ) {
      let {
        state: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return (0, JZ.jsx)("span", {
        className: vZ()("GreenvilleBoardBadge GreenvilleLumberState", fZ, {
          Muted: "Accepted" === fZ
        }),
        children: QZ(`greenvilleGame:${NQ[fZ]}`)
      })
    }

    function CQ(ZZ) {
      let {
        order: fZ
      } = ZZ;
      return (0, JZ.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: fZ.items.map((ZZ => {
          let [fZ, QZ, aZ] = ZZ;
          const sZ = aZ >= QZ;
          return (0, JZ.jsxs)("span", {
            className: vZ()("GreenvilleLumberNeed", {
              Met: sZ
            }),
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, JZ.jsx)(Xf, {
                item: fZ
              })
            }), (0, JZ.jsx)(Mf, {
              item: fZ,
              className: "GreenvilleLumberNeedName"
            }), (0, JZ.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(aZ, QZ).toLocaleString(), "/", QZ.toLocaleString()]
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: sZ && "\u2713"
            })]
          }, fZ)
        }))
      })
    }

    function KQ(ZZ) {
      let {
        order: fZ,
        inTile: QZ = !1
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, JZ.jsx)(GQ, {
          amount: fZ.gold,
          inTile: QZ
        }), (0, JZ.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: aZ("greenvilleGame:boardExpGain", {
            exp: fZ.exp
          })
        })]
      })
    }

    function vQ(ZZ) {
      let {
        view: fZ,
        order: QZ,
        controller: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), {
        slot: GZ,
        items: pZ,
        accepted: yZ,
        ready: rZ
      } = QZ, NZ = rQ(GZ, yZ, aZ.accept), gZ = pZ.reduce(((ZZ, fZ) => {
        let [, QZ, aZ] = fZ;
        return ZZ + Math.max(0, QZ - aZ)
      }), 0);
      return (0, JZ.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!yZ && (0, JZ.jsx)(Af.d, {
          onClick: NZ,
          children: sZ("greenvilleGame:lumberBoardAccept")
        }), yZ && (0, JZ.jsx)(Af.k, {
          disabled: !rZ,
          loading: fZ.delivering.includes(GZ),
          onClick: () => {
            aZ.deliver(GZ)
          },
          children: sZ("greenvilleGame:lumberBoardDeliver")
        }), yZ && !rZ && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: sZ("greenvilleGame:lumberBoardDeliverMissing", {
            count: gZ
          })
        }), yZ && GZ !== fZ.tracked && (0, JZ.jsx)(Af.U, {
          onClick: () => {
            aZ.track(GZ)
          },
          children: sZ("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function uQ(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), sZ = fZ.orders[fZ.selectedSlot], GZ = gQ(sZ, fZ.tracked), pZ = sZ.accepted && sZ.slot === fZ.tracked;
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(Xf, {
          item: sZ.items[0][0]
        }),
        name: aZ(`greenvilleGame:${sZ.titleKey}`),
        badges: (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)(IQ, {
            state: GZ
          }), pZ && "Ready" === GZ && (0, JZ.jsx)(IQ, {
            state: "Tracking"
          })]
        }),
        children: [(0, JZ.jsx)(CQ, {
          order: sZ
        }), (0, JZ.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:lumberBoardReward")
            }), (0, JZ.jsx)("dd", {
              children: (0, JZ.jsx)(KQ, {
                order: sZ
              })
            })]
          })
        }), (0, JZ.jsx)(vQ, {
          view: fZ,
          order: sZ,
          controller: QZ
        })]
      })
    }

    function qQ(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(tf, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: fZ.orders.map((ZZ => {
            const sZ = gQ(ZZ, fZ.tracked);
            return (0, JZ.jsxs)(Hf, {
              icon: (0, JZ.jsx)(Xf, {
                item: ZZ.items[0][0]
              }),
              name: aZ(`greenvilleGame:${ZZ.titleKey}`),
              selected: ZZ.slot === fZ.selectedSlot,
              className: vZ()("GreenvilleLumberTicket", sZ),
              onSelect: () => {
                QZ.selectOrder(ZZ.slot)
              },
              children: [(0, JZ.jsx)(IQ, {
                state: sZ
              }), (0, JZ.jsx)(CQ, {
                order: ZZ
              }), (0, JZ.jsx)(KQ, {
                order: ZZ,
                inTile: !0
              })]
            }, ZZ.slot)
          }))
        }), (0, JZ.jsx)(uQ, {
          view: fZ,
          controller: QZ
        })]
      })
    }

    function zQ(ZZ) {
      let {
        item: fZ
      } = ZZ;
      return (0, JZ.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, JZ.jsx)(Xf, {
          item: fZ
        })
      })
    }

    function hQ(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), [sZ, GZ, pZ] = fZ.sellLines[fZ.selectedWood], yZ = function(ZZ, fZ) {
        let QZ = 0,
          aZ = 0;
        for (const sZ of ZZ.orders)
          if (sZ.accepted)
            for (const [ZZ, GZ, pZ] of sZ.items) ZZ === fZ && (QZ += GZ, aZ = pZ);
        return Math.min(QZ, aZ)
      }(fZ, sZ), rZ = fZ.sellLines.some((ZZ => {
        let [, fZ] = ZZ;
        return fZ > 0
      }));
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(zQ, {
          item: sZ
        }),
        name: (0, JZ.jsx)(Mf, {
          item: sZ
        }),
        badges: GZ > 0 && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: aZ("greenvilleGame:lumberBoardSellHeld", {
            count: GZ
          })
        }),
        children: [(0, JZ.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:boardYouHave")
            }), (0, JZ.jsx)("dd", {
              children: (yZ + GZ).toLocaleString()
            })]
          }), (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:lumberBoardSellKept")
            }), (0, JZ.jsx)("dd", {
              children: yZ.toLocaleString()
            })]
          }), (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:lumberBoardSellSpare")
            }), (0, JZ.jsx)("dd", {
              className: vZ()("GreenvilleLumberSpare", {
                None: 0 === GZ
              }),
              children: GZ.toLocaleString()
            })]
          }), (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:lumberBoardSellEach")
            }), (0, JZ.jsx)("dd", {
              children: (0, JZ.jsx)(GQ, {
                amount: pZ
              })
            })]
          })]
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, JZ.jsxs)(Af.k, {
            disabled: 0 === GZ,
            onClick: () => {
              QZ.sell(sZ)
            },
            children: [GZ > 0 && aZ("greenvilleGame:lumberBoardSell", {
              count: GZ
            }), 0 === GZ && aZ(yZ > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, JZ.jsx)(Af.d, {
            disabled: !rZ,
            onClick: () => {
              QZ.sell(null)
            },
            children: aZ("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function oQ(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(tf, {
          className: "GreenvilleLumberWoodPile",
          children: fZ.sellLines.map(((ZZ, sZ) => {
            let [GZ, pZ, yZ] = ZZ;
            return (0, JZ.jsxs)(Hf, {
              icon: (0, JZ.jsx)(zQ, {
                item: GZ
              }),
              name: (0, JZ.jsx)(Mf, {
                item: GZ
              }),
              selected: sZ === fZ.selectedWood,
              className: vZ()("GreenvilleLumberWood", {
                Spare: pZ > 0
              }),
              onSelect: () => {
                QZ.selectWood(sZ)
              },
              children: [pZ > 0 && (0, JZ.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: aZ("greenvilleGame:lumberBoardSellHeld", {
                  count: pZ
                })
              }), (0, JZ.jsx)(GQ, {
                amount: yZ,
                inTile: !0
              })]
            }, GZ)
          }))
        }), (0, JZ.jsx)(hQ, {
          view: fZ,
          controller: QZ
        })]
      })
    }

    function nQ(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, hZ.k)(ZQ, fZ.getView()),
        {
          t: aZ
        } = (0, EZ.J)(),
        sZ = function(ZZ) {
          const {
            t: fZ
          } = (0, EZ.J)();
          return "delivered" === ZZ.kind ? fZ("greenvilleGame:lumberTimbertoothThanks", {
            order: fZ(`greenvilleGame:${ZZ.titleKey}`)
          }) : "bought" === ZZ.kind ? fZ("greenvilleGame:lumberTimbertoothBought", {
            count: ZZ.count
          }) : fZ("greenvilleGame:lumberBoardIntro")
        }(QZ.line);
      if (0 === QZ.orders.length) return null;
      const GZ = QZ.orders.filter((ZZ => ZZ.accepted && ZZ.ready)).length,
        pZ = QZ.sellLines.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return ZZ + QZ
        }), 0);
      return (0, JZ.jsxs)(df, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, JZ.jsx)(yQ, {
          children: (0, JZ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: aZ("greenvilleGame:lumberBoardLevel", {
              level: QZ.level
            })
          })
        }),
        tabs: (0, JZ.jsx)(Ef, {
          tabs: [{
            id: "orders",
            label: aZ("greenvilleGame:lumberBoardOrders"),
            badge: GZ > 0 && (0, JZ.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: aZ("greenvilleGame:lumberBoardReadyCount", {
                count: GZ
              })
            })
          }, {
            id: "sell",
            label: aZ("greenvilleGame:lumberBoardSellHeading"),
            badge: pZ > 0 && (0, JZ.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: aZ("greenvilleGame:lumberBoardSellHeld", {
                count: pZ
              })
            })
          }],
          selected: QZ.tab,
          onSelect: fZ.selectTab
        }),
        status: {
          speaker: aZ("greenvilleGame:lumberTimbertoothName"),
          line: sZ
        },
        children: ["orders" === QZ.tab && (0, JZ.jsx)(qQ, {
          view: QZ,
          controller: fZ
        }), "sell" === QZ.tab && (0, JZ.jsx)(oQ, {
          view: QZ,
          controller: fZ
        })]
      })
    }

    function JQ(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(fQ, null);
      const {
        t: QZ
      } = (0, EZ.J)(), aZ = fZ.getTracker();
      return null === aZ ? null : (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, JZ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: QZ(`greenvilleGame:${aZ.titleKey}`)
        }), (0, JZ.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: aZ.items.map((ZZ => {
            let [fZ, QZ, aZ] = ZZ;
            return (0, JZ.jsxs)("li", {
              className: vZ()("GreenvilleTrackerRow", {
                Done: aZ >= QZ
              }),
              children: [(0, JZ.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, JZ.jsx)(qZ.d, {
                  itemName: fZ,
                  amount: 0
                })
              }), (0, JZ.jsx)(Mf, {
                item: fZ,
                className: "GreenvilleTrackerLabel"
              }), (0, JZ.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(aZ, QZ), "/", QZ]
              })]
            }, fZ)
          }))
        }), aZ.ready && (0, JZ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: QZ("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const cQ = "greenvilleOreBuyerView",
      bQ = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class AQ extends hf {
      constructor(ZZ, fZ, QZ) {
        super(bQ, ZZ, fZ), this.sales = void 0, this.serverLines = [], this.select = ZZ => {
          this.set({
            ...this.getView(),
            selected: ZZ
          })
        }, this.sell = ZZ => {
          this.getView().lines.some((fZ => {
            let [QZ, , , aZ] = fZ;
            return aZ > 0 && (null === ZZ || ZZ === QZ)
          })) && (this.sales.push(ZZ), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ZZ = this.getView();
          ZZ.open && this.set({
            ...ZZ,
            lines: this.getLines()
          })
        }, this.sales = new qf(QZ, this.onAnswersTimedOut)
      }
      zC(ZZ) {
        if ("close" !== ZZ[0]) {
          const [, fZ, QZ] = ZZ, aZ = "open" === ZZ[0] ? ZZ[3] : null;
          null !== aZ && this.sales.takeAnswer(aZ);
          const sZ = this.getView();
          if ((null !== aZ || "refresh" === ZZ[0]) && !sZ.open) return;
          this.serverLines = fZ;
          const GZ = fZ.findIndex((ZZ => ZZ[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: sZ.open ? sZ.selected : Math.max(0, GZ),
            level: QZ
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ZZ = this.sales.getPending();
        return this.serverLines.map((fZ => {
          const [QZ, aZ, sZ, , GZ] = fZ;
          return ZZ.some((ZZ => null === ZZ || ZZ === QZ)) ? [QZ, aZ, sZ, 0, GZ] : fZ
        }))
      }
    }

    function WQ(ZZ) {
      let {
        line: fZ,
        level: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), [, , sZ, GZ, pZ] = fZ;
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [GZ > 0 && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: aZ("greenvilleGame:oreBuyerHeld", {
            count: GZ
          })
        }), sZ > QZ && (0, JZ.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, JZ.jsx)(bf.d, {
            name: "lock"
          }), aZ("greenvilleGame:boardLevelBadge", {
            level: sZ
          })]
        }), sZ <= QZ && pZ && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: aZ("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function SQ(ZZ) {
      let {
        line: fZ
      } = ZZ;
      return (0, JZ.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, JZ.jsx)(Xf, {
          item: fZ[0]
        })
      })
    }

    function LQ(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), sZ = fZ.lines[fZ.selected], [GZ, pZ, yZ, rZ, NZ] = sZ, gZ = yZ > fZ.level, IZ = fZ.lines.some((ZZ => ZZ[3] > 0));
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(SQ, {
          line: sZ
        }),
        name: (0, JZ.jsx)(Mf, {
          item: GZ
        }),
        badges: (0, JZ.jsx)(WQ, {
          line: sZ,
          level: fZ.level
        }),
        children: [(0, JZ.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:boardYouHave")
            }), (0, JZ.jsx)("dd", {
              className: vZ()("GreenvilleOreHeld", {
                None: 0 === rZ
              }),
              children: rZ.toLocaleString()
            })]
          }), (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:oreBuyerPriceEach")
            }), (0, JZ.jsx)("dd", {
              children: (0, JZ.jsx)(GQ, {
                amount: pZ
              })
            })]
          })]
        }), NZ && (0, JZ.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: aZ("greenvilleGame:oreBuyerLegendary")
        }), gZ && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: aZ("greenvilleGame:oreBuyerLocked", {
              level: yZ
            })
          }), (0, JZ.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: aZ("greenvilleGame:oreBuyerTip")
          })]
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, JZ.jsxs)(Af.k, {
            disabled: 0 === rZ,
            onClick: () => {
              QZ.sell(GZ)
            },
            children: [rZ > 0 && aZ("greenvilleGame:oreBuyerSell", {
              count: rZ
            }), 0 === rZ && aZ("greenvilleGame:oreBuyerSellNone")]
          }), (0, JZ.jsx)(Af.d, {
            disabled: !IZ,
            onClick: () => {
              QZ.sell(null)
            },
            children: aZ("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function eQ(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, hZ.k)(cQ, fZ.getView()),
        {
          t: aZ
        } = (0, EZ.J)();
      return 0 === QZ.lines.length ? null : (0, JZ.jsxs)(df, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, JZ.jsx)(yQ, {
          children: (0, JZ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: aZ("greenvilleGame:oreBuyerLevel", {
              level: QZ.level
            })
          })
        }),
        status: {
          speaker: aZ("greenvilleGame:oreBuyerName"),
          line: aZ("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, JZ.jsx)(tf, {
          roomy: !0,
          children: QZ.lines.map(((ZZ, aZ) => {
            const [sZ, GZ, pZ, yZ, rZ] = ZZ;
            return (0, JZ.jsxs)(Hf, {
              icon: (0, JZ.jsx)(SQ, {
                line: ZZ
              }),
              name: (0, JZ.jsx)(Mf, {
                item: sZ
              }),
              selected: aZ === QZ.selected,
              locked: pZ > QZ.level && 0 === yZ,
              className: vZ()("GreenvilleOreTile", {
                Legendary: rZ
              }),
              onSelect: () => {
                fZ.select(aZ)
              },
              children: [(0, JZ.jsx)(WQ, {
                line: ZZ,
                level: QZ.level
              }), (0, JZ.jsx)(GQ, {
                amount: GZ,
                inTile: !0
              })]
            }, sZ)
          }))
        }), (0, JZ.jsx)(LQ, {
          view: QZ,
          controller: fZ
        })]
      })
    }
    const MQ = {
      kind: "greet"
    };

    function XQ(ZZ) {
      return ZZ.every((ZZ => {
        let [, , fZ, QZ] = ZZ;
        return QZ >= fZ
      }))
    }

    function dQ(ZZ) {
      let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
      return {
        slot: fZ,
        nameKey: QZ,
        needs: aZ,
        exp: sZ,
        gold: GZ,
        accepted: pZ,
        ready: XQ(aZ)
      }
    }

    function EQ(ZZ, fZ) {
      let [, , QZ, aZ] = ZZ;
      return fZ ? QZ : QZ - aZ
    }

    function tQ(ZZ, fZ) {
      let [QZ, aZ] = ZZ;
      return QZ === fZ.item && null !== aZ === fZ.golden
    }

    function iQ(ZZ, fZ) {
      return (fZ.golden ? ZZ.goldenLines : ZZ.sellLines).find((ZZ => tQ(ZZ, fZ)))
    }

    function HQ(ZZ, fZ) {
      return "sell" === fZ.action ? kQ(function(ZZ, fZ, QZ) {
        const aZ = ZZ => {
          if (null !== fZ && !tQ(ZZ, fZ)) return ZZ;
          const [aZ, sZ, GZ, pZ, yZ] = ZZ;
          return [aZ, sZ, GZ - EQ(ZZ, QZ), QZ ? 0 : pZ, yZ]
        };
        return {
          ...ZZ,
          sellLines: ZZ.sellLines.map(aZ),
          goldenLines: PQ(ZZ.goldenLines.map(aZ))
        }
      }(ZZ, fZ.kind, fZ.all)) : "accept" === fZ.action ? function(ZZ, fZ) {
        var QZ;
        const {
          needs: aZ
        } = ZZ.orders[fZ], sZ = ZZ => {
          const [fZ, QZ, sZ, GZ, pZ] = ZZ, yZ = UQ(aZ, ZZ);
          return yZ ? [fZ, QZ, sZ, Math.min(sZ, GZ + yZ[2]), pZ] : ZZ
        };
        return {
          ...ZZ,
          tracked: null !== (QZ = ZZ.tracked) && void 0 !== QZ ? QZ : fZ,
          orders: ZZ.orders.map((ZZ => ZZ.slot === fZ ? {
            ...ZZ,
            accepted: !0
          } : ZZ)),
          sellLines: ZZ.sellLines.map(sZ),
          goldenLines: ZZ.goldenLines.map(sZ)
        }
      }(ZZ, fZ.slot) : "track" === fZ.action ? {
        ...ZZ,
        tracked: fZ.slot
      } : kQ(function(ZZ, fZ) {
        const {
          needs: QZ
        } = ZZ.orders[fZ], aZ = ZZ => {
          const [fZ, aZ, sZ, GZ, pZ] = ZZ, yZ = UQ(QZ, ZZ);
          return yZ ? [fZ, aZ, sZ - yZ[2], GZ - yZ[2], pZ] : ZZ
        };
        return {
          ...ZZ,
          sellLines: ZZ.sellLines.map(aZ),
          goldenLines: PQ(ZZ.goldenLines.map(aZ)),
          delivering: [...ZZ.delivering, fZ]
        }
      }(ZZ, fZ.slot))
    }

    function PQ(ZZ) {
      return ZZ.filter((ZZ => {
        let [, , fZ] = ZZ;
        return fZ > 0
      }))
    }

    function UQ(ZZ, fZ) {
      let [QZ, aZ] = fZ;
      return ZZ.find((ZZ => {
        let [fZ, sZ] = ZZ;
        return fZ === QZ && sZ === aZ
      }))
    }

    function kQ(ZZ) {
      const fZ = (fZ, QZ) => {
          const aZ = (null === QZ ? ZZ.sellLines : ZZ.goldenLines).find((ZZ => {
            let [QZ] = ZZ;
            return QZ === fZ
          }));
          return aZ ? aZ[2] : 0
        },
        QZ = ZZ.orders.map((QZ => {
          if (ZZ.delivering.includes(QZ.slot)) return QZ;
          const aZ = QZ.needs.map((ZZ => {
            let [QZ, aZ, sZ] = ZZ;
            return [QZ, aZ, sZ, fZ(QZ, aZ)]
          }));
          return {
            ...QZ,
            needs: aZ,
            ready: XQ(aZ)
          }
        }));
      return {
        ...ZZ,
        orders: QZ
      }
    }

    function VQ(ZZ) {
      let [, , , fZ, QZ] = ZZ;
      return [...fZ, ...QZ].reduce(((ZZ, fZ) => {
        let [, , QZ] = fZ;
        return ZZ + QZ
      }), 0)
    }
    const DQ = "greenvilleFarmBoardView",
      YQ = "greenvilleFarmTrackerView",
      OQ = {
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
        line: MQ
      };
    class FQ extends hf {
      constructor(ZZ, fZ, QZ, aZ) {
        super(OQ, ZZ, QZ), this.publishTracker = fZ, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = MQ, this.selectTab = ZZ => {
          this.tab = ZZ, this.set(this.getBoardView())
        }, this.selectOrder = ZZ => {
          this.selectedOrder = ZZ, this.set(this.getBoardView())
        }, this.selectProduce = ZZ => {
          this.selectedProduce = ZZ, this.set(this.getBoardView())
        }, this.accept = ZZ => {
          this.getView().orders[ZZ].accepted || this.queue({
            action: "accept",
            slot: ZZ
          })
        }, this.track = ZZ => {
          const fZ = this.getView();
          fZ.tracked !== ZZ && fZ.orders[ZZ].accepted && this.queue({
            action: "track",
            slot: ZZ
          })
        }, this.deliver = ZZ => {
          const fZ = this.getView(),
            QZ = fZ.orders[ZZ];
          QZ.accepted && QZ.ready && !fZ.delivering.includes(ZZ) && this.queue({
            action: "deliver",
            slot: ZZ
          })
        }, this.sell = (ZZ, fZ) => {
          this.queueSale({
            item: ZZ,
            golden: fZ
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new qf(((ZZ, fZ) => {
          aZ(function(ZZ, fZ) {
            return "sell" !== ZZ.action ? {
              farmAction: ZZ.action,
              farmSlot: ZZ.slot,
              greenvilleFarmRequestId: fZ
            } : ZZ.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: fZ
            } : null === ZZ.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: fZ
            } : {
              farmAction: ZZ.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ZZ.kind.item,
              greenvilleFarmRequestId: fZ
            }
          }(ZZ, fZ))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      zC(ZZ) {
        if ("open" === ZZ[0]) {
          const QZ = ZZ[7],
            aZ = null === QZ ? null : this.commands.takeAnswer(QZ),
            sZ = !this.getView().open;
          if (null !== QZ && sZ) return;
          const GZ = this.board;
          if (this.board = ZZ, sZ) this.onReopened();
          else if (null !== aZ) {
            var fZ;
            this.line = null !== (fZ = function(ZZ, fZ, QZ) {
              const aZ = QZ[6] - fZ[6];
              if (aZ <= 0) return null;
              if ("deliver" === ZZ.action) return {
                kind: "delivered",
                nameKey: fZ[1][ZZ.slot][1],
                gold: aZ
              };
              const sZ = VQ(fZ) - VQ(QZ);
              return "sell" === ZZ.action && sZ > 0 ? {
                kind: "sold",
                count: sZ,
                gold: aZ
              } : null
            }(aZ, GZ, ZZ)) && void 0 !== fZ ? fZ : this.line
          }
          this.show(this.settleView())
        } else "close" === ZZ[0] ? this.close() : (this.tracker = null === ZZ[1] ? null : dQ(ZZ[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = MQ;
        const ZZ = this.toView(this.board).orders.find((ZZ => ZZ.accepted && ZZ.ready));
        ZZ && (this.tab = "orders", this.selectedOrder = ZZ.slot)
      }
      queueSale(ZZ, fZ) {
        const {
          sellLines: QZ,
          goldenLines: aZ
        } = this.getView();
        [...QZ, ...aZ].some((QZ => EQ(QZ, fZ) > 0 && (null === ZZ || tQ(QZ, ZZ)))) && this.queue({
          action: "sell",
          kind: ZZ,
          all: fZ
        })
      }
      toView(ZZ) {
        let [, fZ, QZ, aZ, sZ, GZ] = ZZ;
        return {
          open: !0,
          orders: fZ.map(dQ),
          tracked: QZ,
          sellLines: aZ,
          goldenLines: sZ,
          level: GZ,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ZZ = this.toView(this.board);
        for (const fZ of this.commands.getPending()) ZZ = HQ(ZZ, fZ);
        return {
          ...ZZ,
          selectedProduce: this.pickProduce(ZZ)
        }
      }
      settleView() {
        const ZZ = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = ZZ.selectedProduce), ZZ
      }
      pickProduce(ZZ) {
        var fZ, QZ;
        const aZ = this.selectedProduce;
        if (aZ && iQ(ZZ, aZ)) return aZ;
        if (aZ) return {
          item: aZ.item,
          golden: !1
        };
        const [sZ, GZ] = null !== (fZ = null !== (QZ = ZZ.goldenLines[0]) && void 0 !== QZ ? QZ : ZZ.sellLines.find((ZZ => {
          let [, , fZ] = ZZ;
          return fZ > 0
        }))) && void 0 !== fZ ? fZ : ZZ.sellLines[0];
        return {
          item: sZ,
          golden: null !== GZ
        }
      }
      queue(ZZ) {
        this.commands.push(ZZ), this.set(this.getBoardView())
      }
    }
    var TQ = QZ(1932);

    function RQ() {
      const ZZ = (0, sZ.useRef)(null);
      return (0, TQ.e)(ZZ), (0, JZ.jsx)("span", {
        ref: ZZ,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function mQ(ZZ) {
      let {
        item: fZ,
        golden: QZ
      } = ZZ;
      return (0, JZ.jsx)("span", {
        className: vZ()("GreenvilleFarmProduce", {
          Golden: QZ
        }),
        children: (0, JZ.jsx)(Xf, {
          item: fZ
        })
      })
    }

    function lQ(ZZ) {
      let {
        item: fZ,
        goldenNameKey: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return null !== QZ ? (0, JZ.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: aZ(QZ)
      }) : (0, JZ.jsx)(Mf, {
        item: fZ
      })
    }
    const xQ = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function wQ(ZZ, fZ) {
      return ZZ.accepted ? ZZ.ready ? "Ready" : fZ ? "Tracking" : "Accepted" : "New"
    }

    function jQ(ZZ) {
      return ZZ.needs.some((ZZ => {
        let [, fZ] = ZZ;
        return null !== fZ
      }))
    }

    function BQ(ZZ) {
      let {
        order: fZ
      } = ZZ;
      const [QZ, aZ] = fZ.needs[0];
      return (0, JZ.jsx)(mQ, {
        item: QZ,
        golden: null !== aZ
      })
    }

    function Za(ZZ) {
      let {
        state: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return (0, JZ.jsx)("span", {
        className: vZ()("GreenvilleBoardBadge GreenvilleFarmState", fZ),
        children: QZ(xQ[fZ])
      })
    }

    function fa(ZZ) {
      let {
        needs: fZ
      } = ZZ;
      return (0, JZ.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: fZ.map((ZZ => {
          let [fZ, QZ, aZ, sZ] = ZZ;
          const GZ = sZ >= aZ;
          return (0, JZ.jsxs)("span", {
            className: vZ()("GreenvilleFarmNeed", {
              Met: GZ,
              Golden: null !== QZ
            }),
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, JZ.jsx)(mQ, {
                item: fZ,
                golden: null !== QZ
              })
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, JZ.jsx)(lQ, {
                item: fZ,
                goldenNameKey: QZ
              })
            }), (0, JZ.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [GZ && "\u2713 ", Math.min(sZ, aZ), "/", aZ]
            })]
          }, `${fZ}|${QZ}`)
        }))
      })
    }

    function Qa(ZZ) {
      let {
        order: fZ,
        inTile: QZ = !1
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, JZ.jsx)(GQ, {
          amount: fZ.gold,
          inTile: QZ
        }), (0, JZ.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: aZ("greenvilleGame:boardExpGain", {
            exp: fZ.exp
          })
        })]
      })
    }

    function aa(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), sZ = fZ.orders[fZ.selectedOrder], {
        slot: GZ,
        nameKey: pZ,
        needs: yZ,
        accepted: rZ,
        ready: NZ
      } = sZ, gZ = GZ === fZ.tracked, IZ = rQ(GZ, rZ, QZ.accept), CZ = yZ.reduce(((ZZ, fZ) => {
        let [, , QZ, aZ] = fZ;
        return ZZ + Math.max(0, QZ - aZ)
      }), 0);
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(BQ, {
          order: sZ
        }),
        name: aZ(pZ),
        badges: (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)(Za, {
            state: wQ(sZ, gZ)
          }), jQ(sZ) && (0, JZ.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: aZ("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, JZ.jsx)(fa, {
          needs: yZ
        }), (0, JZ.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:farmBoardReward")
            }), (0, JZ.jsx)("dd", {
              children: (0, JZ.jsx)(Qa, {
                order: sZ
              })
            })]
          })
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!rZ && (0, JZ.jsx)(Af.d, {
            onClick: IZ,
            children: aZ("greenvilleGame:farmOrderAccept")
          }), rZ && gZ && (0, JZ.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, JZ.jsx)(bf.d, {
              name: "crosshairs"
            }), aZ("greenvilleGame:farmOrderTracking")]
          }), rZ && !gZ && (0, JZ.jsx)(Af.U, {
            onClick: () => {
              QZ.track(GZ)
            },
            children: aZ("greenvilleGame:farmOrderTrack")
          }), rZ && (0, JZ.jsx)(Af.k, {
            disabled: !NZ,
            loading: fZ.delivering.includes(GZ),
            onClick: () => {
              QZ.deliver(GZ)
            },
            children: aZ("greenvilleGame:farmOrderDeliver")
          }), rZ && !NZ && (0, JZ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: aZ("greenvilleGame:farmBoardMissing", {
              count: CZ
            })
          })]
        })]
      })
    }

    function sa(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(tf, {
          roomy: !0,
          children: fZ.orders.map((ZZ => (0, JZ.jsxs)(Hf, {
            icon: (0, JZ.jsx)(BQ, {
              order: ZZ
            }),
            name: aZ(ZZ.nameKey),
            selected: ZZ.slot === fZ.selectedOrder,
            className: vZ()("GreenvilleFarmBasket", {
              WantsGolden: jQ(ZZ)
            }),
            onSelect: () => {
              QZ.selectOrder(ZZ.slot)
            },
            children: [(0, JZ.jsx)(Za, {
              state: wQ(ZZ, ZZ.slot === fZ.tracked)
            }), (0, JZ.jsx)(fa, {
              needs: ZZ.needs
            }), (0, JZ.jsx)(Qa, {
              order: ZZ,
              inTile: !0
            })]
          }, ZZ.slot)))
        }), (0, JZ.jsx)(aa, {
          view: fZ,
          controller: QZ
        })]
      })
    }

    function Ga(ZZ) {
      let {
        line: fZ,
        selected: QZ,
        onSelect: aZ
      } = ZZ;
      const [sZ, GZ, pZ, , yZ] = fZ, rZ = null !== GZ;
      return (0, JZ.jsxs)(Hf, {
        icon: (0, JZ.jsx)(mQ, {
          item: sZ,
          golden: rZ
        }),
        name: (0, JZ.jsx)(lQ, {
          item: sZ,
          goldenNameKey: GZ
        }),
        selected: QZ,
        className: vZ()("GreenvilleFarmCrate", {
          Golden: rZ,
          Empty: 0 === pZ
        }),
        onSelect: aZ,
        children: [rZ && (0, JZ.jsx)(RQ, {}), pZ > 0 && (0, JZ.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", pZ]
        }), (0, JZ.jsx)(GQ, {
          amount: yZ,
          inTile: !0
        })]
      })
    }

    function pa(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), sZ = [...fZ.sellLines, ...fZ.goldenLines], GZ = sZ.some((ZZ => EQ(ZZ, !1) > 0)), pZ = sZ.some((ZZ => EQ(ZZ, !0) > 0));
      return (0, JZ.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, JZ.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: aZ("greenvilleGame:farmBoardPrices")
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, JZ.jsx)(Af.d, {
            disabled: !GZ,
            onClick: QZ.sellSpare,
            children: aZ("greenvilleGame:farmStallSellSurplus")
          }), (0, JZ.jsx)(Af.M, {
            disabled: !pZ,
            onClick: QZ.sellAll,
            children: aZ("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function ya(ZZ) {
      let {
        line: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), [sZ, GZ, pZ, yZ, rZ] = fZ, NZ = null !== GZ, gZ = EQ(fZ, !1);
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(mQ, {
          item: sZ,
          golden: NZ
        }),
        name: (0, JZ.jsx)(lQ, {
          item: sZ,
          goldenNameKey: GZ
        }),
        badges: NZ && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: aZ("greenvilleGame:farmBoardGolden")
        }),
        children: [NZ && (0, JZ.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: aZ("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, JZ.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:boardYouHave")
            }), (0, JZ.jsx)("dd", {
              children: pZ
            })]
          }), yZ > 0 && (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:farmBoardKept")
            }), (0, JZ.jsx)("dd", {
              children: yZ
            })]
          }), (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:farmBoardSpare")
            }), (0, JZ.jsx)("dd", {
              children: gZ
            })]
          }), (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: aZ("greenvilleGame:farmBoardPriceEach")
            }), (0, JZ.jsx)("dd", {
              children: (0, JZ.jsx)(GQ, {
                amount: rZ
              })
            })]
          })]
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [gZ > 0 && (0, JZ.jsx)(Af.k, {
            onClick: () => {
              QZ.sell(sZ, NZ)
            },
            children: aZ("greenvilleGame:farmBoardSell", {
              count: gZ
            })
          }), 0 === pZ && (0, JZ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: aZ("greenvilleGame:farmStallNothing")
          }), pZ > 0 && 0 === gZ && (0, JZ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: aZ("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function ra(ZZ) {
      let {
        view: fZ,
        produce: QZ,
        controller: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), GZ = ZZ => {
        const [fZ, sZ] = ZZ;
        return (0, JZ.jsx)(Ga, {
          line: ZZ,
          selected: tQ(ZZ, QZ),
          onSelect: () => {
            aZ.selectProduce({
              item: fZ,
              golden: null !== sZ
            })
          }
        }, `${fZ}|${null!==sZ}`)
      };
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsxs)(tf, {
          children: [(0, JZ.jsx)(pa, {
            view: fZ,
            controller: aZ
          }), fZ.goldenLines.length > 0 && (0, JZ.jsxs)(JZ.Fragment, {
            children: [(0, JZ.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: sZ("greenvilleGame:farmBoardGoldenCrops")
            }), fZ.goldenLines.map(GZ), (0, JZ.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), fZ.sellLines.map(GZ)]
        }), (0, JZ.jsx)(ya, {
          line: iQ(fZ, QZ),
          controller: aZ
        })]
      })
    }

    function Na(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, hZ.k)(DQ, fZ.getView()),
        {
          t: aZ
        } = (0, EZ.J)(),
        sZ = function(ZZ) {
          const {
            t: fZ
          } = (0, EZ.J)();
          return "delivered" === ZZ.kind ? fZ("greenvilleGame:tillieDelivered", {
            order: fZ(ZZ.nameKey),
            gold: ZZ.gold
          }) : "sold" === ZZ.kind ? fZ("greenvilleGame:tillieSold", {
            count: ZZ.count,
            gold: ZZ.gold
          }) : fZ("greenvilleGame:tillieGreet")
        }(QZ.line),
        GZ = QZ.selectedProduce;
      if (null === GZ) return null;
      const pZ = function(ZZ) {
        return ZZ.orders.filter((ZZ => ZZ.accepted && ZZ.ready)).length
      }(QZ);
      return (0, JZ.jsxs)(df, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, JZ.jsx)(yQ, {
          children: (0, JZ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: aZ("greenvilleGame:farmBoardLevel", {
              level: QZ.level
            })
          })
        }),
        tabs: (0, JZ.jsx)(Ef, {
          tabs: [{
            id: "orders",
            label: aZ("greenvilleGame:farmBoardOrdersTab"),
            badge: pZ > 0 && (0, JZ.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: aZ("greenvilleGame:farmBoardReadyCount", {
                count: pZ
              })
            })
          }, {
            id: "stall",
            label: aZ("greenvilleGame:farmBoardStallTab")
          }],
          selected: QZ.tab,
          onSelect: fZ.selectTab
        }),
        status: {
          speaker: aZ("greenvilleGame:farmTillieName"),
          line: sZ
        },
        children: ["orders" === QZ.tab && (0, JZ.jsx)(sa, {
          view: QZ,
          controller: fZ
        }), "stall" === QZ.tab && (0, JZ.jsx)(ra, {
          view: QZ,
          produce: GZ,
          controller: fZ
        })]
      })
    }
    var ga = QZ(66184);

    function Ia(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(YQ, null);
      const {
        t: QZ
      } = (0, EZ.J)(), aZ = fZ.getTracker();
      return null === aZ ? null : (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, JZ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: QZ(aZ.nameKey)
        }), (0, JZ.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: aZ.needs.map((ZZ => {
            let [fZ, aZ, sZ, GZ] = ZZ;
            return (0, JZ.jsxs)("li", {
              className: vZ()("GreenvilleTrackerRow", {
                Done: GZ >= sZ,
                Golden: null !== aZ
              }),
              children: [(0, JZ.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, JZ.jsx)(qZ.d, {
                  itemName: fZ,
                  amount: 0
                })
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === aZ ? (0, ga.g)(QZ, fZ) : QZ(aZ)
              }), (0, JZ.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(GZ, sZ), "/", sZ]
              })]
            }, `${fZ}|${aZ}`)
          }))
        }), aZ.ready && (0, JZ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: QZ("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Ca = "greenvillePlaceView",
      Ka = "greenvilleMoodView";
    class va {
      constructor(ZZ, fZ) {
        this.publishPlace = ZZ, this.publishMood = fZ, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      zC(ZZ) {
        const fZ = performance.now();
        switch (ZZ[0]) {
          case "hudMood": {
            const [, QZ, aZ, sZ, GZ, pZ, yZ] = ZZ;
            return this.mood = {
              energy: QZ,
              earningsPercent: aZ,
              breakEvenEnergy: sZ,
              restedEndsAt: GZ > 0 ? fZ + GZ : 0,
              adBoosted: pZ,
              luckPercent: yZ
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [fZ, QZ, aZ] = ZZ;
            this.place = {
              kind: fZ,
              place: QZ,
              levels: aZ
            };
            break
          }
          case "hudJob": {
            const [fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ] = ZZ;
            this.place = {
              kind: fZ,
              place: QZ,
              job: aZ,
              level: sZ,
              expInto: GZ,
              expNeeded: pZ,
              status: null === yZ ? null : ua(yZ),
              next: null === rZ ? null : {
                item: rZ[0],
                nameKey: rZ[1],
                level: rZ[2]
              },
              stats: NZ.map((ZZ => {
                let [fZ, QZ, aZ, sZ] = ZZ;
                return {
                  stat: fZ,
                  value: QZ,
                  max: aZ,
                  boosted: sZ
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ] = ZZ;
            this.place = {
              kind: QZ,
              houseName: aZ,
              ownerName: sZ,
              isOwner: GZ,
              visitorsAllowed: pZ,
              pvp: yZ,
              parkour: rZ,
              runStartedAt: NZ < 0 ? null : this.getRunStart(fZ - NZ),
              bestTimes: gZ.map((ZZ => {
                let [fZ, QZ] = ZZ;
                return {
                  playerName: fZ,
                  seconds: QZ
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [fZ, QZ, aZ] = ZZ;
            this.place = {
              kind: fZ,
              eliminations: QZ,
              wins: aZ
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ZZ) {
        var fZ;
        const QZ = "hudHome" === (null === (fZ = this.place) || void 0 === fZ ? void 0 : fZ.kind) ? this.place.runStartedAt : null;
        return null !== QZ && Math.abs(QZ - ZZ) < 500 ? QZ : ZZ
      }
    }

    function ua(ZZ) {
      switch (ZZ[0]) {
        case "hudTier":
          return {
            kind: ZZ[0], tierKey: ZZ[1], locked: ZZ[2]
          };
        case "hudBay":
          return {
            kind: ZZ[0], materialKey: ZZ[1], objectKey: ZZ[2], percent: ZZ[3]
          };
        case "hudBayEmpty":
          return {
            kind: ZZ[0]
          };
        case "hudFarmTier":
          return {
            kind: ZZ[0], goldenPercent: ZZ[1]
          }
      }
    }
    var qa = QZ(6829),
      za = QZ(1415),
      ha = QZ(1167),
      oa = QZ(7099),
      na = QZ(1571),
      Ja = QZ(913);
    const ca = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      ba = Ja.h.IC,
      Aa = 1e3 * ba,
      Wa = ba,
      Sa = Wa + 2 * ba,
      La = 4 * Sa + Wa;

    function ea(ZZ, fZ, QZ) {
      return fZ >= ZZ.x0 && fZ <= ZZ.x1 && QZ >= ZZ.z0 && QZ <= ZZ.z1
    }
    const Ma = ca.h,
      Xa = Object.fromEntries(Object.entries(ca.d).map((ZZ => {
        let [fZ, {
          name: QZ
        }] = ZZ;
        return [fZ, QZ]
      })));

    function da(ZZ, fZ) {
      return [Aa + Wa + ZZ * Sa, Aa + Wa + fZ * Sa]
    }

    function Ea() {
      const ZZ = [];
      Ma.forEach(((fZ, QZ) => {
        fZ.forEach(((fZ, aZ) => {
          if ("residential" !== fZ.kind) return;
          const [sZ, GZ] = da(aZ, QZ);
          for (const [QZ, pZ, yZ] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ZZ.push({
            chunk: [sZ / ba + QZ, 0, GZ / ba + pZ],
            facing: yZ,
            neighbourhood: fZ.name
          })
        }))
      }));
      const fZ = Aa + La / 2,
        QZ = ZZ => {
          let {
            chunk: QZ
          } = ZZ;
          return Math.hypot(QZ[0] * ba + ba / 2 - fZ, QZ[2] * ba + ba / 2 - fZ)
        };
      return ZZ.sort(((ZZ, fZ) => QZ(ZZ) - QZ(fZ)))
    }
    const ta = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ia = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Ha(ZZ, fZ) {
      switch (fZ) {
        case "quarry":
          return Xa.quarry;
        case "demolitionYard":
          return Xa.industry;
        case "marketStreet":
          return Xa.market;
        case "farm":
          return Xa.farm;
        case "lumberMill":
          return Xa.lumberMill;
        case "supermarket":
          return ZZ("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ZZ(`greenvilleGame:${fZ}`)
      }
    }

    function Pa(ZZ) {
      let {
        controller: fZ,
        children: QZ
      } = ZZ;
      (0, hZ.k)(Ca, null);
      const [aZ, GZ] = (0, sZ.useState)(null), [pZ, yZ] = (0, sZ.useState)(null);
      (0, qa.p)(pZ, ".RightElements"),
      function(ZZ) {
        const fZ = (0, oa.d)(uZ.o),
          QZ = (0, ha.o)(za.r);
        (0, sZ.useLayoutEffect)((() => {
          if (!ZZ || null === fZ || !QZ) return;
          const aZ = new ResizeObserver((() => {
            ZZ.style.setProperty("--greenville-top-bar-below", `${Math.ceil(fZ-ZZ.getBoundingClientRect().top)}px`)
          }));
          return aZ.observe(ZZ, {
            box: "border-box"
          }), () => {
            aZ.disconnect(), ZZ.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ZZ, fZ, QZ])
      }(aZ);
      const rZ = fZ.getPlace(),
        NZ = "hudTown" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) ? rZ : null;
      return (0, JZ.jsx)(uZ.e, {
        placement: "topRight",
        children: (0, JZ.jsx)("div", {
          ref: GZ,
          className: "GreenvilleHudColumn",
          children: (0, JZ.jsxs)("div", {
            ref: yZ,
            className: "GreenvilleHudColumnStack",
            children: [QZ, NZ && (0, JZ.jsx)(ka, {
              levels: NZ.levels
            }), "hudJob" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) && (0, JZ.jsx)(Va, {
              job: rZ
            }), "hudHome" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) && rZ.bestTimes.length > 0 && (0, JZ.jsx)(Da, {
              home: rZ
            }), "hudSpleef" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) && (0, JZ.jsx)(af.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, JZ.jsx)(Ua, {
                rows: [
                  ["greenvilleGame:spleefEliminations", rZ.eliminations],
                  ["greenvilleGame:spleefWins", rZ.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Ua(ZZ) {
      let {
        rows: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return (0, JZ.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: fZ.map((ZZ => {
          let [fZ, aZ] = ZZ;
          return (0, JZ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: QZ(fZ)
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, ff.h)(aZ)
            })]
          }, fZ)
        }))
      })
    }

    function ka(ZZ) {
      let {
        levels: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, JZ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: QZ("greenvilleGame:jobs")
        }), (0, JZ.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: aZ.map(((ZZ, aZ) => {
            const sZ = fZ[aZ],
              GZ = QZ(`greenvilleGame:${ZZ}`);
            return (0, JZ.jsxs)("li", {
              className: vZ()("GreenvilleJobsStripJob", {
                Max: sZ >= 50
              }),
              "aria-label": QZ("greenvilleGame:jobLevel", {
                job: GZ,
                level: sZ
              }),
              children: [(0, JZ.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, JZ.jsx)(qZ.d, {
                  itemName: ta[ZZ],
                  amount: 0
                })
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: GZ
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: QZ("greenvilleGame:levelShort", {
                  level: sZ
                })
              })]
            }, ZZ)
          }))
        })]
      })
    }

    function Va(ZZ) {
      let {
        job: {
          stats: fZ,
          next: QZ
        }
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [fZ.length > 0 && (0, JZ.jsx)(af.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, JZ.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: fZ.map((ZZ => {
              let {
                stat: fZ,
                value: QZ,
                max: sZ,
                boosted: GZ
              } = ZZ;
              return (0, JZ.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, JZ.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: aZ(ia[fZ])
                }), (0, JZ.jsxs)("span", {
                  className: vZ()("GreenvilleTrackerValue", {
                    Boosted: GZ
                  }),
                  children: [(0, ff.h)(QZ), null !== sZ && `/${(0,ff.h)(sZ)}`]
                })]
              }, fZ)
            }))
          })
        }), null !== QZ && (0, JZ.jsxs)(af.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: aZ("greenvilleGame:nextUnlock")
          }), (0, JZ.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, JZ.jsx)(qZ.d, {
                itemName: QZ.item,
                amount: 0
              })
            }), (0, JZ.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, JZ.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: aZ(QZ.nameKey)
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: aZ("greenvilleGame:unlockAtLevel", {
                  level: QZ.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Da(ZZ) {
      let {
        home: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, EZ.J)(), sZ = (0, sQ.i)("hiddenPlayerNames");
      return (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, JZ.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, JZ.jsx)(bf.d, {
            name: "trophy"
          }), QZ("greenvilleGame:parkourBestTimes")]
        }), (0, JZ.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: fZ.bestTimes.slice(0, 3).map(((ZZ, fZ) => {
            let {
              playerName: GZ,
              seconds: pZ
            } = ZZ;
            return (0, JZ.jsxs)("li", {
              className: vZ()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === fZ
              }),
              children: [(0, JZ.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: fZ + 1
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, na.h)(GZ, sZ)
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: QZ("greenvilleGame:parkourTime", {
                  seconds: pZ.toLocaleString(aZ.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${fZ}|${GZ}`)
          }))
        })]
      })
    }
    const Ya = "greenvilleLevelUpsView";
    class Oa {
      constructor(ZZ) {
        this.publishReveals = ZZ, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ZZ => {
          var fZ, QZ;
          this.dispose(), this.heldAfterToken = null !== (fZ = null === (QZ = this.reveals[0]) || void 0 === QZ ? void 0 : QZ.token) && void 0 !== fZ ? fZ : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ZZ)
        }, this.celebrate = (ZZ, fZ) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ZZ,
            gold: fZ,
            token: ++this.token
          }])
        }, this.revealed = ZZ => {
          this.setReveals(this.reveals.filter((fZ => fZ.token !== ZZ)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ZZ => ZZ.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      zC(ZZ) {
        const [fZ, QZ, aZ] = ZZ;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: fZ,
          level: QZ,
          unlocks: aZ.map((ZZ => {
            let [fZ, QZ, aZ] = ZZ;
            return {
              item: fZ,
              nameKey: QZ,
              level: aZ
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ZZ) {
        this.reveals = ZZ, this.publishReveals(this.getReveals())
      }
    }
    const Fa = [{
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
      Ta = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Ra = Array.from({
        length: 16
      }, ((ZZ, fZ) => ({
        "--angle": 360 * fZ / 16 + fZ % 3 * 7 + "deg",
        "--distance": 5 + fZ % 4 * 1.2 + "rem",
        "--delay": fZ % 5 * 30 + "ms"
      })));

    function ma(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(Ya, null);
      const QZ = fZ.getReveals();
      return 0 === QZ.length ? null : (0, MZ.createPortal)((0, JZ.jsx)(la, {
        reveal: QZ[0],
        onDone: fZ.revealed
      }, QZ[0].token), (0, tZ.f)())
    }

    function la(ZZ) {
      let {
        reveal: fZ,
        onDone: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), GZ = (0, sZ.useRef)(null), pZ = "levelUp" === fZ.kind ? fZ.unlocks : [], yZ = 0 === pZ.length ? 2600 : 4200;
      return (0, sZ.useLayoutEffect)((() => {
        const ZZ = document.querySelector(".GreenvilleTopBar");
        ZZ && GZ.current.style.setProperty("--top-bar-bottom", `${ZZ.getBoundingClientRect().bottom}px`)
      }), []), (0, sZ.useEffect)((() => {
        const ZZ = GZ.current.animate(Fa, {
          duration: yZ,
          fill: "both"
        });
        return ZZ.onfinish = () => {
          QZ(fZ.token)
        }, () => {
          ZZ.onfinish = null, ZZ.cancel()
        }
      }), [fZ, yZ, QZ]), (0, JZ.jsxs)("div", {
        ref: GZ,
        className: vZ()("GreenvilleLevelUpReveal", {
          Plain: 0 === pZ.length
        }),
        style: {
          "--reveal-ms": `${yZ}ms`,
          "--unlock-count": pZ.length
        },
        role: "status",
        children: [pZ.length > 0 && (0, JZ.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, JZ.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, JZ.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, JZ.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, JZ.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Ra.map(((ZZ, fZ) => (0, JZ.jsx)("span", {
                style: ZZ
              }, fZ)))
            }), (0, JZ.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: pZ.map((ZZ => (0, JZ.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, JZ.jsx)(qZ.d, {
                  itemName: ZZ.item,
                  amount: 0
                })
              }, `${ZZ.level}|${ZZ.nameKey}`)))
            })]
          })
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === fZ.kind && (0, JZ.jsx)(xa, {
            levelUp: fZ
          }), "celebration" === fZ.kind && (0, JZ.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: aZ(Ta[fZ.celebration], {
              gold: (0, ff.h)(fZ.gold)
            })
          })]
        })]
      })
    }

    function xa(ZZ) {
      let {
        levelUp: {
          job: fZ,
          level: QZ,
          unlocks: aZ
        }
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), GZ = sZ(`greenvilleGame:${fZ}`);
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [aZ.length > 0 && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sZ("greenvilleGame:levelUpUnlockHeading", {
              job: GZ,
              level: 1 === aZ.length ? aZ[0].level : QZ
            })
          }), (0, JZ.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: aZ.map((ZZ => (0, JZ.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: sZ(ZZ.nameKey)
            }, `${ZZ.level}|${ZZ.nameKey}`)))
          })]
        }), 0 === aZ.length && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sZ("greenvilleGame:levelUpHeading")
          }), (0, JZ.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: sZ("greenvilleGame:jobLevel", {
              job: GZ,
              level: QZ
            })
          })]
        })]
      })
    }
    const wa = "greenvilleMarketView";

    function ja(ZZ) {
      return ZZ.map((ZZ => {
        let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        return {
          key: `${fZ}|${QZ}|${aZ}|${sZ}|${GZ}`,
          icon: fZ,
          target: [QZ, aZ, sZ],
          item: GZ,
          label: pZ
        }
      }))
    }

    function Ba(ZZ, fZ) {
      return fZ > 0 ? ZZ + fZ : 0
    }
    class Zs {
      constructor(ZZ) {
        this.jI = ZZ, this.view = null
      }
      getView() {
        return this.view
      }
      zC(ZZ) {
        const fZ = performance.now();
        switch (ZZ[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [QZ, aZ, sZ, GZ, pZ, yZ] = ZZ;
            this.view = {
              job: {
                kind: QZ,
                goods: aZ,
                shelves: GZ,
                speedyEndsAt: Ba(fZ, pZ),
                onTimeEndsAt: Ba(fZ, yZ)
              },
              waypoints: ja(sZ)
            };
            break
          }
          case "marketStock": {
            const [QZ, aZ, sZ, GZ, pZ] = ZZ;
            this.view = {
              job: {
                kind: QZ,
                goods: aZ,
                shelves: [],
                speedyEndsAt: Ba(fZ, GZ),
                onTimeEndsAt: Ba(fZ, pZ)
              },
              waypoints: ja(sZ)
            };
            break
          }
          case "marketDeliver": {
            const [QZ, aZ, sZ, GZ, pZ, yZ] = ZZ;
            this.view = {
              job: {
                kind: QZ,
                parcelsLeft: aZ,
                delivered: sZ,
                gold: GZ,
                endsAt: fZ + yZ
              },
              waypoints: ja(pZ)
            };
            break
          }
        }
        this.jI(this.view)
      }
    }
    var fs = QZ(42908);
    const Qs = [{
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

    function as(ZZ) {
      var fZ;
      let {
        controller: QZ
      } = ZZ;
      (0, hZ.k)(wa, null);
      const aZ = null === (fZ = QZ.getView()) || void 0 === fZ ? void 0 : fZ.job;
      return "marketDeliver" !== (null === aZ || void 0 === aZ ? void 0 : aZ.kind) ? null : (0, JZ.jsx)(uZ.e, {
        placement: "topCentre",
        children: (0, JZ.jsx)(ss, {
          endsAt: aZ.endsAt,
          delivered: aZ.delivered
        })
      })
    }

    function ss(ZZ) {
      let {
        endsAt: fZ,
        delivered: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), GZ = (0, fs.h)(fZ), pZ = (0, sZ.useRef)(null), yZ = (0, sZ.useRef)(null), rZ = (0, sZ.useRef)({
        endsAt: fZ,
        delivered: QZ
      }), [NZ, IZ] = (0, sZ.useState)(null);
      return (0, sZ.useLayoutEffect)((() => {
        const ZZ = QZ > rZ.current.delivered ? Math.round((fZ - rZ.current.endsAt) / 1e3) : 0;
        var aZ;
        (rZ.current = {
          endsAt: fZ,
          delivered: QZ
        }, ZZ <= 0) || (IZ((fZ => {
          var QZ;
          return {
            seconds: ZZ,
            token: (null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.token) && void 0 !== QZ ? QZ : 0) + 1
          }
        })), (0, gZ.b)() || (null === (aZ = yZ.current) || void 0 === aZ || aZ.cancel(), yZ.current = pZ.current.animate(Qs, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [fZ, QZ]), (0, sZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.cancel()
      }), []), (0, JZ.jsxs)("div", {
        className: vZ()("GreenvilleMarketCountdown Market", {
          Urgent: GZ < 10
        }),
        role: "timer",
        children: [(0, JZ.jsx)("div", {
          ref: pZ,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, fs.d)(GZ)
        }), null !== NZ && (0, JZ.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            IZ(null)
          },
          children: aZ("greenvilleGame:marketCountdownAdded", {
            seconds: NZ.seconds
          })
        }, NZ.token)]
      })
    }

    function Gs(ZZ) {
      var fZ;
      let {
        controller: QZ
      } = ZZ;
      (0, hZ.k)(wa, null);
      const aZ = null === (fZ = QZ.getView()) || void 0 === fZ ? void 0 : fZ.job;
      return aZ ? (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === aZ.kind && (0, JZ.jsx)(rs, {
          shift: aZ
        }), "marketDeliver" !== aZ.kind && (0, JZ.jsx)(ps, {
          task: aZ
        })]
      }) : null
    }

    function ps(ZZ) {
      let {
        task: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)(), aZ = "marketPick" === fZ.kind && fZ.goods.every((ZZ => {
        let [, fZ] = ZZ;
        return 0 === fZ
      }));
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: QZ("marketPick" === fZ.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, JZ.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: fZ.goods.map((ZZ => {
            let [fZ, aZ, sZ] = ZZ;
            return (0, JZ.jsxs)("li", {
              className: vZ()("GreenvilleTrackerRow", {
                Done: 0 === aZ
              }),
              children: [(0, JZ.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, JZ.jsx)(qZ.d, {
                  itemName: fZ,
                  amount: 0
                })
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, ga.g)(QZ, fZ)
              }), (0, JZ.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [sZ - aZ, "/", sZ]
              })]
            }, fZ)
          }))
        }), aZ && (0, JZ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: QZ("greenvilleGame:marketPanelReturn")
        }), (0, JZ.jsx)(ys, {
          speedyEndsAt: fZ.speedyEndsAt,
          onTimeEndsAt: fZ.onTimeEndsAt
        })]
      })
    }

    function ys(ZZ) {
      let {
        speedyEndsAt: fZ,
        onTimeEndsAt: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), sZ = (0, fs.h)(fZ), GZ = (0, fs.h)(QZ);
      return sZ > 0 ? (0, JZ.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: aZ("greenvilleGame:marketPanelSpeedy", {
          seconds: sZ
        })
      }) : GZ > 0 ? (0, JZ.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: aZ("greenvilleGame:marketPanelOnTime", {
          seconds: GZ
        })
      }) : null
    }

    function rs(ZZ) {
      let {
        shift: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: QZ("greenvilleGame:marketPanelDeliveries")
        }), (0, JZ.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, JZ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: QZ("greenvilleGame:marketPanelParcels")
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: fZ.parcelsLeft
            })]
          }), (0, JZ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: QZ("greenvilleGame:marketPanelDelivered")
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: fZ.delivered
            })]
          }), (0, JZ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: QZ("greenvilleGame:marketPanelEarned")
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, JZ.jsx)(qZ.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, ff.h)(fZ.gold)
            })]
          })]
        }), 0 === fZ.parcelsLeft && (0, JZ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: QZ("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Ns = QZ(66001);
    const gs = [1, .8, .2],
      Is = .02,
      Cs = [];
    class Ks {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.market = fZ, this.shelves = Cs, this.goods = new Map
      }
      frame() {
        var ZZ;
        const fZ = null === (ZZ = this.market.getView()) || void 0 === ZZ ? void 0 : ZZ.job,
          QZ = "marketPick" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) ? fZ.shelves : Cs;
        if (QZ !== this.shelves) {
          this.shelves = QZ;
          for (const [ZZ, fZ] of this.goods) {
            QZ.some((fZ => {
              let [QZ] = fZ;
              return QZ === ZZ
            })) || (this.disposeMeshes(fZ), this.goods.delete(ZZ))
          }
          for (const [ZZ, fZ] of QZ) this.goods.has(ZZ) || this.goods.set(ZZ, [this.buildMesh(fZ, !1), this.buildMesh(fZ, !0)])
        }
      }
      dispose() {
        for (const ZZ of this.goods.values()) this.disposeMeshes(ZZ);
        this.goods.clear(), this.shelves = Cs
      }
      buildMesh(ZZ, fZ) {
        const QZ = [ZZ[0], ZZ[1], ZZ[2]],
          aZ = [],
          sZ = [];
        for (let GZ = 0; GZ < ZZ.length; GZ += 6) {
          const pZ = [ZZ[GZ] - QZ[0] - Is, ZZ[GZ + 1] - QZ[1] - Is, ZZ[GZ + 2] - QZ[2] - Is],
            yZ = [ZZ[GZ + 3] - QZ[0] + Is, ZZ[GZ + 4] - QZ[1] + Is, ZZ[GZ + 5] - QZ[2] + Is],
            rZ = [yZ[0] - pZ[0], yZ[1] - pZ[1], yZ[2] - pZ[2]],
            NZ = [(pZ[0] + yZ[0]) / 2, (pZ[1] + yZ[1]) / 2, (pZ[2] + yZ[2]) / 2];
          fZ ? (0, Ns.c)(aZ, sZ, NZ, rZ, .06) : (0, Ns.h)(aZ, sZ, NZ, rZ)
        }
        return this.api.createGameMesh({
          positions: aZ,
          indices: sZ
        }, {
          rgb: gs,
          alpha: fZ ? .85 : .14
        }, QZ)
      }
      disposeMeshes(ZZ) {
        for (const fZ of ZZ) this.api.disposeGameMesh(fZ)
      }
    }
    const vs = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      us = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function qs(ZZ) {
      let {
        market: fZ,
        markers: QZ
      } = ZZ;
      (0, hZ.k)(wa, null);
      const aZ = fZ.getView();
      if (null === aZ || void 0 === aZ || !aZ.waypoints.length) return null;
      const {
        job: sZ,
        waypoints: GZ
      } = aZ, pZ = "marketDeliver" === sZ.kind ? [] : sZ.goods;
      return (0, JZ.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: GZ.map((ZZ => {
          var fZ, aZ;
          return (0, JZ.jsx)(zs, {
            waypoint: ZZ,
            left: null !== (fZ = null === (aZ = pZ.find((fZ => {
              let [QZ] = fZ;
              return QZ === ZZ.item
            }))) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== fZ ? fZ : null,
            bind: QZ.waypoints.bindMarker(ZZ.key)
          }, ZZ.key)
        }))
      })
    }

    function zs(ZZ) {
      let {
        waypoint: {
          icon: fZ,
          item: QZ,
          label: aZ
        },
        left: sZ,
        bind: GZ
      } = ZZ;
      return (0, JZ.jsxs)(hs, {
        bind: GZ,
        look: us[fZ],
        label: aZ,
        children: [null !== QZ && (0, JZ.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, JZ.jsx)(qZ.d, {
            itemName: QZ,
            amount: 0
          })
        }), null !== sZ && (0, JZ.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", sZ]
        }), null === QZ && (0, JZ.jsx)(bf.d, {
          name: vs[fZ]
        })]
      })
    }

    function hs(ZZ) {
      let {
        bind: fZ,
        look: QZ,
        label: aZ,
        extra: sZ,
        children: GZ
      } = ZZ;
      return (0, JZ.jsxs)("div", {
        ref: fZ,
        className: vZ()("GreenvilleMarketWaypoint", {
          House: "house" === QZ,
          Shelf: "shelf" === QZ
        }),
        children: ["house" === QZ && (0, JZ.jsx)(os, {}), (0, JZ.jsx)(af.d, {
          level: "plain" === QZ ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: GZ
        }), sZ, (0, JZ.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== aZ && (0, JZ.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: aZ
          }), (0, JZ.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function os() {
      const ZZ = (0, sZ.useRef)(null);
      return (0, TQ.e)(ZZ), (0, JZ.jsx)("span", {
        ref: ZZ,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const ns = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class cs {
      constructor(ZZ) {
        this.market = ZZ, this.waypoints = new NZ.b(ns, "greenvilleGame:marketDistance")
      }
      frame(ZZ, fZ) {
        this.waypoints.setRender(ZZ);
        const QZ = this.market.getView();
        if (QZ && this.waypoints.hasMarkers())
          for (const {
              key: aZ,
              icon: sZ,
              target: GZ
            }
            of QZ.waypoints) {
            const [ZZ, pZ, yZ] = GZ;
            if (this.waypoints.update(aZ, ZZ, pZ + 1, yZ, fZ), "marketShelf" === sZ && "marketPick" === QZ.job.kind) {
              const QZ = null !== fZ && Math.hypot(ZZ - fZ[0], yZ - fZ[2]) < 6;
              this.waypoints.toggleClass(aZ, "Near", QZ)
            }
          }
      }
    }
    const bs = "greenvilleMapView",
      As = {
        open: !1
      };
    class Ws extends hf {
      constructor(ZZ, fZ, QZ) {
        super(As, ZZ, fZ), this.nav = QZ, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ZZ) {
        super.set(ZZ), this.nav.setFullMapOpen(ZZ.open)
      }
    }
    var Ss = QZ(66484),
      Ls = QZ(66498);
    const es = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Ms(ZZ, fZ) {
      return fZ.map(((fZ, QZ) => {
        const aZ = fZ.lastIndexOf(" "),
          sZ = fZ.slice(aZ + 1);
        let GZ = es[sZ];
        return void 0 === GZ && (console.warn(`Greenville street "${fZ}" has no suffix abbreviation`), GZ = sZ), {
          axis: ZZ,
          line: QZ,
          name: fZ,
          shortName: fZ.slice(0, aZ),
          suffix: GZ
        }
      }))
    }
    const Xs = {
        eastWest: Ms("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Ms("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      ds = {
        kind: "outside"
      };

    function Es(ZZ, fZ, QZ) {
      return 100 * (ZZ + 1) + fZ + (QZ ? 1 : 0)
    }

    function ts(ZZ, fZ, QZ, aZ) {
      return {
        x0: Aa + ZZ,
        z0: Aa + fZ,
        x1: Aa + ZZ + QZ - 1,
        z1: Aa + fZ + aZ - 1
      }
    }
    let Hs = null;

    function Ps(ZZ, fZ, QZ, aZ) {
      if (aZ && "outside" !== aZ.kind) {
        const {
          box: QZ
        } = aZ;
        if (!ea(QZ, ZZ, fZ) && ea({
            x0: QZ.x0 - 2,
            z0: QZ.z0 - 2,
            x1: QZ.x1 + 2,
            z1: QZ.z1 + 2
          }, ZZ, fZ)) return aZ
      }
      return function(ZZ, fZ, QZ) {
        const {
          eastWest: aZ,
          northSouth: sZ
        } = Xs;
        switch (ZZ.kind) {
          case "outside":
            return ds;
          case "street": {
            const fZ = ZZ.segment * Sa + Wa,
              QZ = ZZ.line * Sa;
            return {
              kind: "street",
              box: "eastWest" === ZZ.axis ? ts(fZ, QZ, Sa - Wa, Wa) : ts(QZ, fZ, Wa, Sa - Wa),
              street: Xs[ZZ.axis][ZZ.line],
              block: 100 * (ZZ.segment + 1)
            }
          }
          case "junction": {
            const GZ = ts(ZZ.column * Sa, ZZ.row * Sa, Wa, Wa),
              pZ = [aZ[ZZ.row], sZ[ZZ.column]],
              yZ = "street" === (null === QZ || void 0 === QZ ? void 0 : QZ.kind) ? QZ.street : "junction" === (null === QZ || void 0 === QZ ? void 0 : QZ.kind) ? QZ.along : null,
              rZ = yZ && pZ.includes(yZ) ? yZ : Math.abs(Math.sin(fZ)) > Math.abs(Math.cos(fZ)) ? pZ[0] : pZ[1];
            return {
              kind: "junction",
              box: GZ,
              along: rZ,
              cross: rZ === pZ[0] ? pZ[1] : pZ[0]
            }
          }
          case "plot": {
            const fZ = ZZ.column * Sa + Wa + ZZ.dx * Wa,
              QZ = ZZ.row * Sa + Wa + ZZ.dz * Wa,
              sZ = 0 === ZZ.dz;
            return {
              kind: "plot",
              box: ts(fZ, QZ, Wa, Wa),
              plotId: (GZ = (Aa + fZ) / Wa, pZ = (Aa + QZ) / Wa, Hs || (Hs = new Map(Ea().map(((ZZ, fZ) => {
                let {
                  chunk: QZ
                } = ZZ;
                return [`${QZ[0]},${QZ[2]}`, fZ + 1]
              })))), Hs.get(`${GZ},${pZ}`)),
              number: Es(ZZ.column, 0 === ZZ.dx ? 30 : 70, sZ),
              street: aZ[sZ ? ZZ.row : ZZ.row + 1],
              neighbourhood: ZZ.neighbourhood
            }
          }
          case "tile": {
            const {
              column: fZ,
              row: QZ,
              district: sZ
            } = ZZ;
            return {
              kind: "tile",
              box: ts(fZ * Sa + Wa, QZ * Sa + Wa, Sa - Wa, Sa - Wa),
              district: sZ,
              number: Es(fZ, 50, !0),
              street: aZ[QZ]
            }
          }
        }
        var GZ, pZ
      }(function(ZZ, fZ) {
        const QZ = ZZ - Aa,
          aZ = fZ - Aa;
        if (QZ < 0 || aZ < 0 || QZ >= La || aZ >= La) return {
          kind: "outside"
        };
        const sZ = Math.floor(QZ / Sa),
          GZ = Math.floor(aZ / Sa),
          pZ = QZ - sZ * Sa - Wa,
          yZ = aZ - GZ * Sa - Wa;
        if (pZ < 0 && yZ < 0) return {
          kind: "junction",
          column: sZ,
          row: GZ
        };
        if (yZ < 0) return {
          kind: "street",
          axis: "eastWest",
          line: GZ,
          segment: sZ
        };
        if (pZ < 0) return {
          kind: "street",
          axis: "northSouth",
          line: sZ,
          segment: GZ
        };
        const rZ = Ma[GZ][sZ];
        return "residential" === rZ.kind ? {
          kind: "plot",
          column: sZ,
          row: GZ,
          dx: Math.floor(pZ / Wa),
          dz: Math.floor(yZ / Wa),
          neighbourhood: rZ.name
        } : {
          kind: "tile",
          column: sZ,
          row: GZ,
          district: rZ.district
        }
      }(ZZ, fZ), QZ, aZ)
    }

    function Us(ZZ) {
      switch (ZZ.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ZZ.along.name}|${ZZ.cross.name}`;
        case "plot":
        case "tile":
          return `${ZZ.kind}|${ZZ.number}|${ZZ.street.name}`;
        case "street":
          return `street|${ZZ.block}|${ZZ.street.name}`
      }
    }
    const ks = Ja.h.IC,
      Vs = {
        origin: Aa,
        size: La,
        Va: -2 * ks,
        Da: 4 * ks
      },
      Ds = new Set(["quarry", "industry"]);
    const Ys = {
        origin: 1562 * ks,
        size: 13 * ks,
        Va: 0,
        Da: 5 * ks
      },
      Os = QZ.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Fs = QZ(66504),
      Ts = QZ(66491),
      Rs = QZ(43800),
      ms = QZ(43796),
      ls = QZ(944);
    const xs = Ja.h.IC;
    class ws {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.map = fZ, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(xs, xs), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Jv = !1, this.ids = new Uint16Array(xs * xs), this.tops = new Int32Array(xs * xs), this.edgeIds = new Uint16Array(xs), this.edgeTops = new Int32Array(xs), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ZZ => {
          this.cancelIdle = null;
          let fZ = !1;
          const QZ = performance.now();
          let aZ = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const sZ of this.order) {
              if (!this.readVersions(sZ)) continue;
              const GZ = !ZZ.didTimeout && ZZ.timeRemaining() < 2;
              if (!aZ && (GZ || performance.now() - QZ > 6)) {
                fZ = !0;
                break
              }
              aZ = !1, this.versions.set(this.current, sZ * this.layers), this.paint(sZ % this.columns, Math.floor(sZ / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(fZ ? 0 : 500)
        };
        const {
          origin: aZ,
          size: sZ,
          Va: GZ,
          Da: pZ
        } = fZ.area;
        this.columns = sZ / xs, this.lowestLayer = GZ / xs, this.layers = (pZ - GZ) / xs, this.plots = new Set(QZ.map((ZZ => {
          let {
            chunkX: fZ,
            chunkZ: QZ
          } = ZZ;
          return QZ * this.columns + fZ
        }))), this.heights = new Int32Array(sZ * sZ).fill(Rs.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = sZ, this.canvas.height = sZ, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== QZ.length ? (this.focusOn(aZ + sZ / 2, aZ + sZ / 2), Promise.all([(0, ms.d)(), this.drawBakedMap()]).then((ZZ => {
          let [fZ] = ZZ;
          this.colours = {
            lookup: fZ,
            drawn: fZ.getDrawnIds()
          }
        }), (ZZ => {
          console.error("Greenville map: block colours failed to load", ZZ)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ZZ) {
        this.host = ZZ, null === ZZ || void 0 === ZZ || ZZ.replaceChildren(this.canvas)
      }
      focusOn(ZZ, fZ) {
        const {
          columns: QZ
        } = this, {
          origin: aZ
        } = this.map.area, sZ = Math.min(QZ - 1, Math.max(0, Math.floor((ZZ - aZ) / xs))), GZ = Math.min(QZ - 1, Math.max(0, Math.floor((fZ - aZ) / xs)));
        sZ === this.focus.column && GZ === this.focus.row || (this.focus = {
          column: sZ,
          row: GZ
        }, this.order = [...this.plots].sort(((ZZ, fZ) => Math.hypot(ZZ % QZ - sZ, Math.floor(ZZ / QZ) - GZ) - Math.hypot(fZ % QZ - sZ, Math.floor(fZ / QZ) - GZ))))
      }
      forget(ZZ, fZ) {
        const QZ = fZ * this.columns + ZZ;
        this.stale[QZ] = 1, this.versions.fill(NaN, QZ * this.layers, (QZ + 1) * this.layers)
      }
      dispose() {
        var ZZ, fZ;
        null !== this.timer && clearTimeout(this.timer), null === (ZZ = this.cancelIdle) || void 0 === ZZ || ZZ.call(this), this.host = null, this.Jv = !0, null === (fZ = this.baked) || void 0 === fZ || fZ.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ZZ = await fetch(this.map.imageUrl);
          if (!ZZ.ok) throw new Error(`HTTP ${ZZ.status}`);
          const fZ = await createImageBitmap(await ZZ.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Jv) return void fZ.close();
          this.baked = fZ, this.context.drawImage(fZ, 0, 0)
        } catch (ZZ) {
          console.error("Greenville map: the baked map failed to load", ZZ)
        }
      }
      schedule(ZZ) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ls.i)(this.pass, {
            timeoutMs: 1e3
          })
        }), ZZ)
      }
      readVersions(ZZ) {
        const {
          origin: fZ
        } = this.map.area, QZ = fZ / xs + ZZ % this.columns, aZ = fZ / xs + Math.floor(ZZ / this.columns);
        let sZ = !1;
        for (let pZ = 0; pZ < this.layers; pZ++) {
          var GZ;
          const fZ = null !== (GZ = this.api.getChunkVersion(QZ, this.lowestLayer + pZ, aZ)) && void 0 !== GZ ? GZ : 0;
          this.current[pZ] = fZ, sZ ||= fZ !== this.versions[ZZ * this.layers + pZ]
        }
        return sZ
      }
      repaintIfPainted(ZZ, fZ) {
        const QZ = fZ * this.columns + ZZ;
        ZZ < this.columns && fZ < this.columns && 1 === this.painted[QZ] && this.versions.fill(NaN, QZ * this.layers, (QZ + 1) * this.layers)
      }
      storeHeights(ZZ, fZ) {
        const {
          size: QZ
        } = this.map.area;
        let aZ = !1,
          sZ = !1;
        for (let GZ = 0; GZ < this.ids.length; GZ++) {
          const pZ = GZ % xs,
            yZ = Math.floor(GZ / xs),
            rZ = (fZ * xs + yZ) * QZ + ZZ * xs + pZ,
            NZ = 0 === this.ids[GZ] ? Rs.g : this.tops[GZ];
          this.heights[rZ] !== NZ && (aZ ||= pZ === xs - 1, sZ ||= yZ === xs - 1, this.heights[rZ] = NZ)
        }
        aZ && this.repaintIfPainted(ZZ + 1, fZ), sZ && this.repaintIfPainted(ZZ, fZ + 1)
      }
      readEdgeHeights(ZZ, fZ, QZ, aZ, sZ) {
        const {
          origin: GZ,
          size: pZ,
          Va: yZ,
          Da: rZ
        } = this.map.area;
        this.api.readColumnTops(ZZ, fZ, QZ, aZ, yZ, rZ, sZ, this.edgeIds, this.edgeTops);
        const NZ = QZ - ZZ;
        for (let gZ = 0; gZ < xs; gZ++) {
          const QZ = (fZ - GZ + Math.floor(gZ / NZ)) * pZ + ZZ - GZ + gZ % NZ;
          this.heights[QZ] = 0 === this.edgeIds[gZ] ? Rs.g : this.edgeTops[gZ]
        }
      }
      paint(ZZ, fZ, QZ, aZ) {
        const {
          origin: sZ,
          size: GZ,
          Va: pZ,
          Da: yZ
        } = this.map.area, rZ = fZ * this.columns + ZZ, NZ = 1 === this.stale[rZ];
        this.stale[rZ] = 0;
        const gZ = sZ + ZZ * xs,
          IZ = sZ + fZ * xs,
          CZ = GZ - (ZZ + 1) * xs,
          {
            ids: KZ,
            tops: vZ,
            heights: uZ
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(NZ && (this.context.clearRect(CZ, fZ * xs, xs, xs), this.baked && this.context.drawImage(this.baked, CZ, fZ * xs, xs, xs, CZ, fZ * xs, xs, xs), KZ.fill(0), this.storeHeights(ZZ, fZ)));
        this.painted[rZ] = 1, this.api.readColumnTops(gZ, IZ, gZ + xs, IZ + xs, pZ, yZ, aZ, KZ, vZ), this.storeHeights(ZZ, fZ), this.plots.has(rZ - 1) || this.readEdgeHeights(gZ - 1, IZ, gZ, IZ + xs, aZ), this.plots.has(rZ - this.columns) || this.readEdgeHeights(gZ, IZ - 1, gZ + xs, IZ, aZ);
        const qZ = this.image.data;
        for (let zZ = 0; zZ < xs; zZ++)
          for (let aZ = 0; aZ < xs; aZ++) {
            const sZ = 4 * (zZ * xs + xs - 1 - aZ),
              pZ = KZ[zZ * xs + aZ];
            if (0 === pZ) {
              qZ[sZ + 3] = 0;
              continue
            }
            const yZ = ZZ * xs + aZ,
              rZ = fZ * xs + zZ;
            QZ.drawPixel(qZ, sZ, pZ, vZ[zZ * xs + aZ], uZ[(rZ - 1) * GZ + yZ], uZ[rZ * GZ + yZ - 1])
          }
        this.context.putImageData(this.image, CZ, fZ * xs)
      }
    }
    const Bs = 5 * Math.PI / 180,
      ZG = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class fG {
      constructor(ZZ) {
        this.onTerrainHost = ZZ, this.terrainHost = null, this.JC = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...ZG
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ZZ => {
          this.terrainHost = ZZ, this.onTerrainHost()
        }, this.mountWorld = ZZ => {
          var fZ;
          this.JC = ZZ, this.written = {
            ...ZG
          }, null === (fZ = this.worldResize) || void 0 === fZ || fZ.disconnect(), this.worldResize = null, ZZ && (this.worldResize = new ResizeObserver((ZZ => {
            let [fZ] = ZZ;
            this.worldPx = {
              width: fZ.contentRect.width,
              height: fZ.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ZZ))
        }, this.mountArrow = ZZ => {
          var fZ;
          this.arrowTrack = ZZ, this.arrow = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".GreenvilleNavArrow")) && void 0 !== fZ ? fZ : null, this.written = {
            ...ZG
          }
        }, this.mountGoal = ZZ => {
          this.goalTrack = ZZ, ZZ && (ZZ.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ZZ) {
        this.goal = ZZ, this.goalTrack && (this.goalTrack.hidden = null === ZZ), this.written.left = NaN
      }
      write(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const {
          JC: yZ,
          arrowTrack: rZ,
          arrow: NZ,
          written: gZ
        } = this;
        if (!yZ || !rZ || !NZ) return;
        const IZ = Math.abs(Math.atan2(Math.sin(QZ - gZ.heading), Math.cos(QZ - gZ.heading))),
          CZ = GZ !== gZ.scale,
          {
            width: KZ,
            height: vZ
          } = this.worldPx,
          uZ = CZ || !(Math.hypot((aZ - gZ.left) * KZ, (sZ - gZ.top) * vZ) < 1),
          qZ = CZ || !(Math.hypot(ZZ - gZ.u, fZ - gZ.v) * Math.min(KZ, vZ) * GZ < 1);
        uZ && (this.written.left = aZ, this.written.top = sZ, yZ.style.transform = `translate(${100*aZ}%, ${100*sZ}%) scale(${GZ})`, this.writeGoal(aZ, sZ, GZ)), qZ && (this.written.u = ZZ, this.written.v = fZ, rZ.style.transform = `translate(${100*ZZ}%, ${100*fZ}%)`), (CZ || IZ >= Bs) && (NZ.style.transform = `translate(-50%, -50%) scale(${1/GZ}) rotate(${180+180*QZ/Math.PI}deg)`, this.written.heading = QZ), CZ && (yZ.style.setProperty("--greenville-map-unzoom", String(1 / GZ)), yZ.style.setProperty("--greenville-map-fade", String(pZ)), this.written.scale = GZ)
      }
      writeGoal(ZZ, fZ, QZ) {
        const {
          goal: aZ,
          goalTrack: sZ
        } = this;
        if (!aZ || !sZ) return;
        const GZ = ZZ + aZ[0] * QZ - .5,
          pZ = fZ + aZ[1] * QZ - .5,
          yZ = Math.min(1, .4 / Math.max(Math.abs(GZ), Math.abs(pZ)));
        sZ.style.transform = `translate(${100*(.5+GZ*yZ)}%, ${100*(.5+pZ*yZ)}%)`
      }
    }
    const QG = "greenvilleNavAddress",
      aG = "greenvilleNavPlots",
      sG = "greenvilleNavMarkers",
      GG = {
        kind: "outside"
      };
    class pG {
      constructor(ZZ, fZ, QZ, aZ) {
        this.map = ZZ, this.publishAddress = fZ, this.publishPlots = QZ, this.publishMarkers = aZ, this.address = GG, this.addressKey = Us(GG), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Ts.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new fG(this.placeTerrain), this.fullMap = new fG(this.placeTerrain);
        const {
          origin: sZ,
          size: GZ
        } = ZZ.area;
        this.logLocalScale = Math.log(GZ / 80), this.plots = {
          plots: (ZZ.city ? Ea() : []).map(((ZZ, fZ) => {
            let {
              chunk: QZ,
              facing: aZ
            } = ZZ;
            return {
              plotId: fZ + 1,
              chunkX: QZ[0] - sZ / Ja.h.IC,
              chunkZ: QZ[2] - sZ / Ja.h.IC,
              facing: aZ,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ZZ) {
        this.terrain = new ws(ZZ, this.map, this.plots.plots)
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
      setGoal(ZZ) {
        const {
          origin: fZ,
          size: QZ
        } = this.map.area;
        this.minimap.setGoal(ZZ && [(fZ + QZ - ZZ.x) / QZ, (ZZ.z - fZ) / QZ])
      }
      zC(ZZ) {
        const fZ = [...this.plots.plots];
        for (const [GZ, pZ, yZ] of "plotsAll" === ZZ[0] ? ZZ[1] : [ZZ[1]]) {
          const ZZ = fZ[GZ - 1];
          var QZ;
          if (ZZ.state === pZ && ZZ.mine === yZ || (fZ[GZ - 1] = {
              ...ZZ,
              state: pZ,
              mine: yZ
            }), ZZ.state !== pZ) null === (QZ = this.terrain) || void 0 === QZ || QZ.forget(ZZ.chunkX, ZZ.chunkZ)
        }
        this.plots = {
          plots: fZ,
          animate: "plotsOne" === ZZ[0]
        };
        const aZ = fZ.find((ZZ => ZZ.mine)),
          sZ = this.map.area.origin / Ja.h.IC;
        this.homeGate = aZ ? function(ZZ, fZ, QZ) {
          const aZ = ZZ[0] * ba,
            sZ = ZZ[2] * ba,
            GZ = ba / 2 + .5;
          return "north" === fZ ? [aZ + GZ, sZ - QZ] : [aZ + ba - GZ, sZ + ba + QZ]
        }([aZ.chunkX + sZ, 0, aZ.chunkZ + sZ], aZ.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ZZ) {
        this.markers = ZZ.map((ZZ => {
          const [fZ, QZ] = [this.toMapUnits(ZZ[2]), this.toMapUnits(ZZ[3])];
          return "mapPlace" === ZZ[0] ? {
            kind: "place",
            place: ZZ[1],
            x: fZ,
            z: QZ
          } : {
            kind: "npc",
            face: null === ZZ[1] ? "npc" : `npc_${ZZ[1]}`,
            x: fZ,
            z: QZ
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ZZ) {
        ZZ !== this.fullMapOpen && (this.fullMapOpen = ZZ, this.fullMapZoom = Ts.e, this.placeTerrain())
      }
      setFullMapZoom(ZZ) {
        this.fullMapZoom = ZZ
      }
      frame(ZZ, fZ, QZ) {
        if (!fZ) return;
        const aZ = Math.floor(fZ[0]),
          sZ = Math.floor(fZ[1]),
          GZ = Math.floor(fZ[2]),
          {
            origin: pZ,
            size: yZ
          } = this.map.area;
        if (aZ !== this.block.x || sZ !== this.block.y || GZ !== this.block.z) {
          aZ === this.block.x && GZ === this.block.z || (this.terrain.focusOn(aZ, GZ), this.address = Ps(aZ, GZ, ZZ.cameraHeading, this.address)), this.block = {
            x: aZ,
            y: sZ,
            z: GZ
          };
          const fZ = this.map.city && (rZ = this.address, NZ = sZ, gZ = this.inSewers, !(NZ >= (gZ ? -1 : -3)) && ("street" === rZ.kind || "junction" === rZ.kind || "tile" === rZ.kind && !Ds.has(rZ.district))),
            QZ = Us(this.address);
          QZ === this.addressKey && fZ === this.inSewers || (this.addressKey = QZ, this.inSewers = fZ, this.publishAddress(this.address))
        }
        var rZ, NZ, gZ;
        const IZ = performance.now(),
          CZ = function(ZZ, fZ, QZ, aZ) {
            return !ZZ || aZ || "tile" === fZ.kind && "quarry" === fZ.district ? 1 : QZ || "plot" !== fZ.kind && "tile" !== fZ.kind ? 0 : 1
          }(this.map.city, this.address, QZ, this.inSewers);
        if (this.zoom !== CZ) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ZZ = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(IZ - this.lastFrameMs) / 150);
          this.zoom += (CZ - this.zoom) * (Number.isNaN(ZZ) ? 1 : ZZ), Math.abs(CZ - this.zoom) < .002 && (this.zoom = CZ)
        }
        this.lastFrameMs = IZ;
        const KZ = (pZ + yZ - fZ[0]) / yZ,
          vZ = (fZ[2] - pZ) / yZ,
          uZ = ZZ.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ZZ,
            x: fZ,
            y: QZ
          } = this.fullMapZoom;
          this.fullMap.write(KZ, vZ, uZ, fZ, QZ, ZZ, 0)
        } else if (this.isMapShown()) {
          const ZZ = Math.exp(this.zoom * this.logLocalScale),
            fZ = KZ + (.5 - KZ) * this.zoom - KZ * ZZ,
            QZ = vZ + (.5 - vZ) * this.zoom - vZ * ZZ;
          this.minimap.write(KZ, vZ, uZ, fZ, QZ, ZZ, this.zoom)
        }
      }
      toMapUnits(ZZ) {
        return (ZZ - this.map.area.origin) / Ja.h.IC
      }
    }
    const yG = La / Ja.h.IC,
      rG = `matrix(-1 0 0 1 ${yG} 0)`,
      NG = .08,
      gG = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      IG = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      CG = {
        quarry: ta.mining,
        industry: ta.demolition,
        market: ta.market,
        lumberMill: ta.woodcutting,
        farm: ta.farming,
        dealership: "Light Blue Car"
      },
      KG = {
        drillBay: ta.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: ta.demolition,
        farmField: ta.farming,
        woods: ta.woodcutting
      },
      vG = Ma.flatMap(((ZZ, fZ) => ZZ.map(((ZZ, QZ) => ({
        tile: ZZ,
        x: 1 + 3 * QZ,
        z: 1 + 3 * fZ
      }))))),
      uG = vG.flatMap((ZZ => {
        let {
          tile: fZ,
          x: QZ,
          z: aZ
        } = ZZ;
        return "residential" === fZ.kind ? [] : [{
          tile: fZ,
          x: QZ,
          z: aZ
        }]
      })),
      qG = vG.flatMap((ZZ => {
        let {
          tile: fZ,
          x: QZ,
          z: aZ
        } = ZZ;
        return "residential" === fZ.kind ? [{
          name: fZ.name,
          x: QZ,
          z: aZ
        }] : []
      })),
      zG = [...Xs.eastWest, ...Xs.northSouth],
      hG = {
        "--greenville-sewers-fog": 32 / (2 * La) * 100 + "%"
      },
      oG = {
        "--greenville-map-tile": 2 / yG * 100 + "cqw"
      };

    function nG(ZZ, fZ) {
      return {
        left: (yG - ZZ) / yG * 100 + "%",
        top: fZ / yG * 100 + "%"
      }
    }

    function JG(ZZ) {
      let {
        axis: fZ,
        line: QZ
      } = ZZ;
      const aZ = .3,
        sZ = 3 * QZ + aZ,
        GZ = yG - .6;
      return "eastWest" === fZ ? {
        x: aZ,
        y: sZ,
        width: GZ,
        height: .4
      } : {
        x: sZ,
        y: aZ,
        width: .4,
        height: GZ
      }
    }

    function cG(ZZ) {
      let {
        controller: fZ,
        full: QZ = !1
      } = ZZ;
      const aZ = QZ ? fZ.fullMap : fZ.minimap;
      (0, hZ.k)(aG, null), (0, hZ.k)(QG, null);
      const sZ = fZ.isInSewers(),
        {
          plots: GZ,
          animate: pZ
        } = fZ.getPlots(),
        {
          city: yZ
        } = fZ.map;
      return (0, JZ.jsxs)("div", {
        className: vZ()("GreenvilleNavMap", {
          Full: QZ,
          Sewers: sZ
        }),
        style: QZ ? oG : void 0,
        children: [(0, JZ.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: aZ.mountWorld,
          children: (0, JZ.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [yZ && (0, JZ.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${yG} ${yG}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, JZ.jsxs)("g", {
                transform: rG,
                children: [(0, JZ.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: yG,
                  height: yG
                }), zG.map((ZZ => (0, JZ.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...JG(ZZ)
                }, ZZ.name))), uG.map((ZZ => {
                  let {
                    tile: fZ,
                    x: QZ,
                    z: aZ
                  } = ZZ;
                  return (0, JZ.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": fZ.district,
                    x: QZ,
                    y: aZ,
                    width: 2,
                    height: 2
                  }, fZ.district)
                })), GZ.map((ZZ => (0, JZ.jsx)(WG, {
                  plot: ZZ,
                  animate: pZ
                }, ZZ.plotId)))]
              })
            }), (0, JZ.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: aZ.mountTerrain
            }), yZ && (0, JZ.jsxs)(JZ.Fragment, {
              children: [(0, JZ.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${yG} ${yG}`,
                preserveAspectRatio: "none",
                children: (0, JZ.jsx)("g", {
                  transform: rG,
                  children: GZ.map((ZZ => (0, JZ.jsx)("rect", {
                    className: vZ()("GreenvilleNavLot", {
                      Vacant: "vacant" === ZZ.state,
                      Loading: "loading" === ZZ.state,
                      Mine: ZZ.mine
                    }),
                    x: ZZ.chunkX + NG,
                    y: ZZ.chunkZ + NG,
                    width: .84,
                    height: .84
                  }, ZZ.plotId)))
                })
              }), sZ && (0, JZ.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Os,
                alt: "",
                draggable: !1
              }), uG.map((ZZ => {
                let {
                  tile: fZ,
                  x: QZ,
                  z: aZ
                } = ZZ;
                const sZ = CG[fZ.district];
                return sZ && (0, JZ.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: nG(QZ + 1, aZ + 1),
                  children: (0, JZ.jsx)(qZ.d, {
                    itemName: sZ,
                    amount: 0
                  })
                }, fZ.district)
              })), QZ && (0, JZ.jsx)(bG, {}), (0, JZ.jsx)(AG, {
                controller: fZ
              })]
            }), (0, JZ.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: aZ.mountArrow,
              children: [sZ && (0, JZ.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: hG
              }), (0, JZ.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, JZ.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, JZ.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), GZ.map((ZZ => ZZ.mine && (0, JZ.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: nG(ZZ.chunkX + .5, ZZ.chunkZ + ("north" === ZZ.facing ? 0 : 1)),
              children: (0, JZ.jsx)(bf.d, {
                name: "house"
              })
            }, ZZ.plotId)))]
          })
        }), !QZ && (0, JZ.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: fZ.minimap.mountGoal,
          children: (0, JZ.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, JZ.jsx)(bf.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function bG() {
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [uG.map((ZZ => {
          let {
            tile: fZ,
            x: QZ,
            z: aZ
          } = ZZ;
          return (0, JZ.jsx)("span", {
            className: vZ()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: fZ.district in CG
            }),
            style: nG(QZ + 1, aZ + 1),
            children: Xa[fZ.district]
          }, fZ.district)
        })), qG.map((ZZ => {
          let {
            name: fZ,
            x: QZ,
            z: aZ
          } = ZZ;
          return (0, JZ.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: nG(QZ + 1, aZ + 1),
            children: fZ
          }, fZ)
        }))]
      })
    }

    function AG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      return (0, hZ.k)(sG, null), (0, JZ.jsx)(JZ.Fragment, {
        children: fZ.getMarkers().map(((ZZ, fZ) => (0, JZ.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: nG(ZZ.x, ZZ.z),
          children: ["npc" === ZZ.kind && (0, JZ.jsx)(Fs.b, {
            icon: ZZ.face
          }), "place" === ZZ.kind && (0, JZ.jsx)(qZ.d, {
            itemName: KG[ZZ.place],
            amount: 0
          })]
        }, fZ)))
      })
    }
    const WG = (0, sZ.memo)((function(ZZ) {
      let {
        plot: fZ,
        animate: QZ
      } = ZZ;
      const aZ = (0, sZ.useRef)(null),
        GZ = (0, sZ.useRef)(fZ.state),
        pZ = (0, sZ.useRef)(null);
      return (0, sZ.useLayoutEffect)((() => {
        var ZZ;
        const sZ = GZ.current;
        GZ.current = fZ.state, sZ !== fZ.state && (null === (ZZ = pZ.current) || void 0 === ZZ || ZZ.cancel(), QZ && !(0, gZ.b)() && ("built" === fZ.state ? pZ.current = aZ.current.animate(gG, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === fZ.state && (pZ.current = aZ.current.animate(IG, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [fZ.state]), (0, sZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = pZ.current) || void 0 === ZZ || ZZ.cancel()
      }), []), (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: fZ.chunkX + NG,
          y: fZ.chunkZ + NG,
          width: .84,
          height: .84
        }), (0, JZ.jsx)("rect", {
          ref: aZ,
          className: vZ()("GreenvilleNavPlotRoof", {
            Loading: "loading" === fZ.state,
            Built: "built" === fZ.state,
            Mine: fZ.mine
          }),
          x: fZ.chunkX + NG,
          y: fZ.chunkZ + NG,
          width: .84,
          height: .84
        })]
      })
    }));

    function SG(ZZ) {
      let {
        controller: fZ,
        nav: QZ
      } = ZZ;
      const aZ = (0, hZ.k)(bs, fZ.getView()),
        {
          t: GZ
        } = (0, EZ.J)(),
        pZ = (0, sZ.useRef)(null);
      return (0, JZ.jsx)(df, {
        open: aZ.open,
        onDismiss: fZ.dismiss,
        title: GZ("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, JZ.jsxs)("div", {
          ref: pZ,
          className: "GreenvilleMapFrame",
          children: [(0, JZ.jsx)(cG, {
            controller: QZ,
            full: !0
          }), (0, JZ.jsx)(LG, {
            frame: pZ,
            nav: QZ
          })]
        })
      })
    }

    function LG(ZZ) {
      let {
        frame: fZ,
        nav: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)(), GZ = (0, Ls.e)(fZ, !0, "", 1);
      return (0, sZ.useEffect)((() => {
        QZ.setFullMapZoom(GZ.view)
      }), [QZ, GZ.view]), (0, JZ.jsx)(Ss.e, {
        zoom: GZ,
        zoomInLabel: aZ("greenvilleGame:mapZoomIn"),
        zoomOutLabel: aZ("greenvilleGame:mapZoomOut")
      })
    }
    var eG = QZ(1935);

    function MG(ZZ) {
      let {
        controller: fZ,
        onOpen: QZ
      } = ZZ;
      const [aZ, GZ] = (0, sZ.useState)((() => fZ.isMapShown()));
      (0, hZ.i)(QG, (() => {
        GZ(fZ.isMapShown())
      }));
      const pZ = (0, zZ.d)(),
        {
          isTouchScreen: yZ
        } = (0, XZ.p)(["isTouchScreen"]),
        {
          t: rZ
        } = (0, EZ.J)(),
        [NZ, gZ] = (0, sZ.useState)(null);
      return function(ZZ) {
        (0, sZ.useLayoutEffect)((() => {
          if (!ZZ) return;
          const fZ = ZZ.closest(".GreenvilleHudColumnStack"),
            QZ = new ResizeObserver((() => {
              ZZ.offsetWidth > 0 && fZ.style.setProperty("--greenville-map-width", `${ZZ.offsetWidth}px`)
            }));
          return QZ.observe(ZZ), () => {
            QZ.disconnect()
          }
        }), [ZZ])
      }(NZ), (0, JZ.jsx)("div", {
        className: vZ()("GreenvilleNavRoom", {
          Hidden: pZ || !aZ
        }),
        children: (0, JZ.jsxs)(af.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: gZ,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": rZ("greenvilleGame:map"),
          ...(0, eG.f)(QZ, "pointerup"),
          onMouseDown: ZZ => {
            ZZ.preventDefault()
          },
          children: [(0, JZ.jsx)(cG, {
            controller: fZ
          }), (0, JZ.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [yZ && (0, JZ.jsx)(bf.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !yZ && (0, JZ.jsx)(dZ.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const XG = QZ.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      dG = QZ.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      EG = {
        area: Vs,
        imageUrl: XG,
        city: !0
      },
      tG = {
        area: Ys,
        imageUrl: dG,
        city: !1
      };

    function iG(ZZ) {
      return ZZ >= 75 ? "face-smile" : ZZ >= 50 ? "face-diagonal-mouth" : ZZ >= 25 ? "face-worried" : "face-dizzy"
    }

    function HG(ZZ) {
      const fZ = Math.round(ZZ);
      return `${fZ>0?"+":""}${fZ}%`
    }

    function PG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(Ka, null);
      const QZ = fZ.getMood();
      return QZ ? (0, JZ.jsx)(uZ.e, {
        placement: "statBars",
        children: (0, JZ.jsx)(UG, {
          mood: QZ
        })
      }) : null
    }

    function UG(ZZ) {
      let {
        mood: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)(), aZ = function(ZZ) {
        const [, fZ] = (0, sZ.useState)(0);
        return (0, sZ.useEffect)((() => {
          const QZ = ZZ - performance.now();
          if (QZ <= 0) return;
          const aZ = window.setTimeout((() => {
            fZ((ZZ => ZZ + 1))
          }), QZ);
          return () => {
            window.clearTimeout(aZ)
          }
        }), [ZZ]), ZZ > performance.now()
      }(fZ.restedEndsAt), {
        energy: GZ,
        breakEvenEnergy: pZ,
        luckPercent: yZ
      } = fZ, rZ = null !== yZ && void 0 !== yZ ? yZ : fZ.earningsPercent;
      return (0, JZ.jsxs)("div", {
        className: vZ()("GreenvilleMoodChip", {
          Exhausted: GZ < 25,
          Rested: aZ,
          Tired: !aZ && GZ < pZ && GZ >= 25,
          Drained: !aZ && GZ < 25
        }),
        role: "img",
        "aria-label": QZ("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(GZ)
        }),
        children: [(0, JZ.jsx)(bf.d, {
          name: iG(GZ),
          className: "GreenvilleMoodChipFace"
        }), aZ && (0, JZ.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: QZ("greenvilleGame:moodRestedGlyph")
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${pZ}%`
          },
          children: [(0, JZ.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, JZ.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,GZ))/100})`
              }
            })
          }), (0, JZ.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === yZ && (0, JZ.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, JZ.jsx)(qZ.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, JZ.jsxs)("span", {
          className: vZ()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(rZ) > 0,
            Negative: Math.round(rZ) < 0
          }),
          children: [null !== yZ && (0, JZ.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: QZ("greenvilleGame:luck")
          }), HG(rZ)]
        }), fZ.adBoosted && (0, JZ.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, JZ.jsx)(bf.d, {
            name: "bolt"
          })
        })]
      })
    }

    function kG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(Ca, null);
      const QZ = fZ.getPlace();
      return "hudHome" !== (null === QZ || void 0 === QZ ? void 0 : QZ.kind) || null === QZ.runStartedAt ? null : (0, JZ.jsx)(uZ.e, {
        placement: "topCentre",
        children: (0, JZ.jsx)(VG, {
          startedAt: QZ.runStartedAt
        })
      })
    }

    function VG(ZZ) {
      let {
        startedAt: fZ
      } = ZZ;
      const QZ = Math.max(0, Math.floor(-(0, fs.f)(fZ)));
      return (0, JZ.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, JZ.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(QZ / 60), ":", String(QZ % 60).padStart(2, "0")]
        })
      })
    }
    const DG = "greenvilleSmugglerView",
      YG = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class OG extends hf {
      constructor(ZZ, fZ, QZ, aZ) {
        super(YG, ZZ, fZ), this.onBought = aZ, this.purchases = void 0, this.day = 0, this.select = ZZ => {
          this.set({
            ...this.getView(),
            selected: ZZ
          })
        }, this.buy = ZZ => {
          const fZ = this.getView();
          fZ.open && this.purchases.isEmpty() && !fZ.soldOutSlots.includes(ZZ) && this.purchases.push([this.day, ZZ])
        }, this.purchases = new qf(((ZZ, fZ) => {
          let [aZ, sZ] = ZZ;
          QZ(aZ, sZ, fZ)
        }), (() => {}))
      }
      zC(ZZ) {
        if ("close" === ZZ[0]) return void this.close();
        const [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        null !== pZ && this.purchases.takeAnswer(pZ[0]);
        const yZ = this.getView();
        if ("update" === fZ && !yZ.open) return;
        this.day = QZ;
        const rZ = aZ.findIndex(((ZZ, fZ) => !GZ.includes(fZ)));
        let NZ = "update" === fZ ? yZ : YG;
        if (null !== pZ) {
          const [, ZZ, fZ] = pZ;
          NZ = {
            statusKey: null === ZZ ? fZ : "greenvilleGame:smugglerBought",
            boughtSlot: ZZ
          }
        }
        const gZ = {
          open: !0,
          deals: aZ,
          soldOutSlots: GZ,
          selected: yZ.open ? yZ.selected : Math.max(0, rZ),
          rotatesAtMs: Date.now() + sZ,
          statusKey: NZ.statusKey,
          boughtSlot: NZ.boughtSlot
        };
        "open" === fZ ? this.show(gZ) : this.set(gZ), null !== pZ && null !== pZ[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var FG = QZ(66540);
    const TG = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function RG(ZZ) {
      let {
        deal: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)(), [aZ, sZ] = fZ;
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(Mf, {
          item: aZ
        }), sZ > 1 && ` ${QZ("greenvilleGame:smugglerAmount",{amount:sZ})}`]
      })
    }

    function mG(ZZ, fZ) {
      return ZZ.boughtSlot === fZ ? "bought" : ZZ.soldOutSlots.includes(fZ) ? "soldOut" : "forSale"
    }

    function lG(ZZ) {
      let [, , fZ, QZ] = ZZ;
      return fZ < QZ
    }

    function xG(ZZ) {
      let {
        state: fZ,
        deal: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: ["bought" === fZ && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: aZ("greenvilleGame:smugglerJustBought")
        }), "soldOut" === fZ && (0, JZ.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: aZ("greenvilleGame:smugglerSoldOut")
        }), "forSale" === fZ && lG(QZ) && (0, JZ.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, JZ.jsx)(bf.d, {
            name: "cloud-fog"
          }), aZ("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const wG = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function jG(ZZ) {
      let {
        view: fZ,
        gold: QZ,
        controller: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), GZ = fZ.selected, pZ = fZ.deals[GZ], [yZ, , rZ, NZ] = pZ, gZ = mG(fZ, GZ), IZ = rZ > QZ;
      return (0, JZ.jsxs)(Pf, {
        icon: (0, JZ.jsx)(Xf, {
          item: yZ
        }),
        name: (0, JZ.jsx)(RG, {
          deal: pZ
        }),
        badges: (0, JZ.jsx)(xG, {
          state: gZ,
          deal: pZ
        }),
        children: [(0, JZ.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, JZ.jsxs)("div", {
            children: [(0, JZ.jsx)("dt", {
              children: sZ("greenvilleGame:smugglerPrice")
            }), (0, JZ.jsx)("dd", {
              children: (0, JZ.jsx)(GQ, {
                amount: rZ,
                fullAmount: "forSale" === gZ ? NZ : rZ,
                held: "forSale" === gZ ? QZ : void 0
              })
            })]
          })
        }), (0, JZ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === gZ && IZ && (0, JZ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: sZ("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, JZ.jsx)(Af.k, {
            disabled: "forSale" !== gZ || IZ,
            onClick: () => {
              aZ.buy(GZ)
            },
            children: sZ(wG[gZ])
          })]
        })]
      })
    }

    function BG(ZZ) {
      var fZ;
      let {
        controller: QZ
      } = ZZ;
      const aZ = (0, hZ.k)(DG, QZ.getView()),
        sZ = yf(),
        {
          t: GZ
        } = (0, EZ.J)(),
        pZ = (0, FG.d)(TG, aZ.rotatesAtMs, aZ.open);
      return 0 === aZ.deals.length ? null : (0, JZ.jsxs)(df, {
        open: aZ.open,
        onDismiss: QZ.dismiss,
        title: GZ("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, JZ.jsx)(yQ, {
          children: (0, JZ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pZ
          })
        }),
        status: {
          speaker: GZ("greenvilleGame:smugglerName"),
          line: GZ(null !== (fZ = aZ.statusKey) && void 0 !== fZ ? fZ : "greenvilleGame:smugglerIntro")
        },
        children: [(0, JZ.jsx)(tf, {
          roomy: !0,
          children: aZ.deals.map(((ZZ, fZ) => {
            const [GZ, , pZ] = ZZ, yZ = mG(aZ, fZ);
            return (0, JZ.jsxs)(Hf, {
              icon: (0, JZ.jsx)(Xf, {
                item: GZ
              }),
              name: (0, JZ.jsx)(RG, {
                deal: ZZ
              }),
              selected: fZ === aZ.selected,
              locked: "soldOut" === yZ,
              className: vZ()("GreenvilleSmugglerPocket", {
                Bought: "bought" === yZ
              }),
              onSelect: () => {
                QZ.select(fZ)
              },
              children: [(0, JZ.jsx)(xG, {
                state: yZ,
                deal: ZZ
              }), (0, JZ.jsx)(GQ, {
                amount: pZ,
                held: "forSale" === yZ ? sZ : void 0,
                inTile: !0
              })]
            }, fZ)
          }))
        }), (0, JZ.jsx)(jG, {
          view: aZ,
          gold: sZ,
          controller: QZ
        })]
      })
    }
    var Zp = QZ(7076);
    const fp = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Qp = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function ap(ZZ) {
      return ZZ ? `${ZZ.number}|${ZZ.street.name}` : ""
    }

    function sp(ZZ) {
      let {
        address: fZ,
        large: QZ,
        rootRef: aZ
      } = ZZ;
      const GZ = function(ZZ) {
          switch (ZZ.kind) {
            case "junction":
              return [{
                street: ZZ.along,
                number: null
              }, {
                street: ZZ.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ZZ.street,
                number: ZZ.number
              }, null];
            case "street":
              return [{
                street: ZZ.street,
                number: ZZ.block
              }, null]
          }
        }(fZ),
        pZ = QZ && "plot" === fZ.kind ? fZ.neighbourhood : null,
        yZ = (0, sZ.useRef)(null),
        rZ = (0, sZ.useRef)(null),
        NZ = (0, sZ.useRef)(GZ),
        IZ = (0, sZ.useRef)({
          large: QZ,
          top: 0,
          height: 0
        }),
        CZ = (0, sZ.useRef)([]),
        KZ = (0, sZ.useRef)(null);
      (0, sZ.useLayoutEffect)((() => {
        const ZZ = NZ.current;
        if (NZ.current = GZ, (0, gZ.b)()) return;
        const fZ = [];
        if (ap(ZZ[0]) !== ap(GZ[0]) && fZ.push(yZ.current.animate(fp, {
            duration: 180,
            easing: "ease-out"
          })), GZ[1] && !ZZ[1] && fZ.push(rZ.current.animate(Qp, {
            duration: 220,
            easing: "ease-out"
          })), fZ.length > 0) {
          for (const ZZ of CZ.current) ZZ.cancel();
          CZ.current = fZ
        }
      }), [ap(GZ[0]), ap(GZ[1])]), (0, sZ.useLayoutEffect)((() => {
        var ZZ;
        const fZ = aZ.current,
          sZ = IZ.current;
        IZ.current = {
          large: QZ,
          top: fZ.offsetTop,
          height: fZ.offsetHeight
        }, sZ.large === QZ || 0 === sZ.height || 0 === fZ.offsetHeight || (0, gZ.b)() || (null === (ZZ = KZ.current) || void 0 === ZZ || ZZ.cancel(), KZ.current = fZ.animate([{
          transform: `translateY(${sZ.top-fZ.offsetTop}px) scale(${sZ.height/fZ.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [QZ, pZ, ap(GZ[0]), ap(GZ[1])]), (0, sZ.useEffect)((() => {
        const ZZ = aZ.current,
          fZ = new ResizeObserver((() => {
            IZ.current = {
              ...IZ.current,
              top: ZZ.offsetTop,
              height: ZZ.offsetHeight
            }
          }));
        return fZ.observe(ZZ.parentElement), () => {
          var ZZ;
          fZ.disconnect();
          for (const fZ of CZ.current) fZ.cancel();
          null === (ZZ = KZ.current) || void 0 === ZZ || ZZ.cancel()
        }
      }), [aZ]);
      const [uZ, qZ] = GZ;
      return (0, JZ.jsxs)("div", {
        ref: aZ,
        className: vZ()("GreenvilleNavSign", {
          Large: QZ
        }),
        children: [(0, JZ.jsxs)(af.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== pZ && (0, JZ.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: pZ
          }), (0, JZ.jsx)(Gp, {
            blade: uZ,
            textRef: yZ
          })]
        }), qZ && (0, JZ.jsx)(af.d, {
          level: 3,
          ref: rZ,
          className: "GreenvilleNavBlade",
          children: (0, JZ.jsx)(Gp, {
            blade: qZ
          })
        })]
      })
    }

    function Gp(ZZ) {
      let {
        blade: fZ,
        textRef: QZ
      } = ZZ;
      return (0, JZ.jsxs)("span", {
        ref: QZ,
        className: "GreenvilleNavBladeText",
        children: [null !== fZ.number && (0, JZ.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: fZ.number
        }), (0, JZ.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [fZ.street.shortName, " ", (0, JZ.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: fZ.street.suffix
          })]
        })]
      })
    }
    const pp = "4rem",
      yp = `translateY(${pp}) scale(1.4)`,
      rp = [{
        transform: yp,
        opacity: 0
      }, {
        transform: yp,
        opacity: 1,
        offset: .12
      }, {
        transform: yp,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Np = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function gp(ZZ) {
      var fZ;
      let {
        controller: QZ,
        nav: aZ
      } = ZZ;
      (0, hZ.k)(Ca, null), (0, hZ.k)(QG, null);
      const {
        t: GZ
      } = (0, EZ.J)(), pZ = (0, zZ.d)(), yZ = (0, sZ.useRef)(null), rZ = (0, sZ.useRef)(null), NZ = (0, sZ.useRef)(null), IZ = (0, sZ.useRef)(null), CZ = (0, sZ.useRef)(null), KZ = (0, sZ.useRef)(null), vZ = (0, sQ.i)("hiddenPlayerNames"), [qZ, oZ] = (0, sZ.useState)(null), {
        top: nZ,
        bottom: cZ,
        belowToasts: bZ
      } = (0, Zp.$)(qZ, qZ, !1, !0), AZ = QZ.getPlace(), WZ = aZ.getAddress(), SZ = aZ.isInSewers(), LZ = AZ && function(ZZ, fZ, QZ, aZ, sZ) {
        if (aZ) return {
          key: "sewers",
          name: ZZ("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (fZ.kind) {
          case "hudTown":
            return "city" !== fZ.place ? {
              key: fZ.place,
              name: ZZ(`greenvilleGame:${fZ.place}`),
              eyebrow: null
            } : "tile" === QZ.kind ? {
              key: `place|${Xa[QZ.district]}`,
              name: Xa[QZ.district],
              eyebrow: null
            } : "outside" === QZ.kind ? {
              key: "city|outside",
              name: ZZ("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const QZ = Ha(ZZ, fZ.place);
            return {
              key: `place|${QZ}`,
              name: QZ,
              eyebrow: null
            }
          }
          case "hudHome": {
            const QZ = fZ.isOwner ? ZZ("greenvilleGame:placeYourHouse") : ZZ("greenvilleGame:homePlayersHouse", {
                player: (0, na.h)(fZ.ownerName, sZ)
              }),
              aZ = `home|${fZ.ownerName}|${fZ.houseName}`;
            return null === fZ.houseName ? {
              key: aZ,
              name: QZ,
              eyebrow: null
            } : {
              key: aZ,
              name: fZ.houseName,
              eyebrow: QZ
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ZZ("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(GZ, AZ, WZ, SZ, vZ), eZ = LZ ? LZ.key : null;
      (0, sZ.useLayoutEffect)((() => {
        var ZZ, fZ, QZ, aZ;
        if (null === eZ) return null === (QZ = IZ.current) || void 0 === QZ || QZ.cancel(), void(null === (aZ = CZ.current) || void 0 === aZ || aZ.cancel());
        if (yZ.current === eZ) return;
        if (yZ.current = eZ, pZ) return;
        const sZ = (0, gZ.b)();
        null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.cancel(), IZ.current = rZ.current.animate(sZ ? Np : rp, {
          duration: sZ ? 400 : 2200
        }), null === (fZ = CZ.current) || void 0 === fZ || fZ.cancel(), !sZ && NZ.current && (CZ.current = NZ.current.animate(function(ZZ) {
          const fZ = `0 calc(${pp} + ${(1.4-1)*ZZ}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: fZ,
            offset: .12
          }, {
            translate: fZ,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(rZ.current.offsetHeight), {
          duration: 2200
        }))
      }), [eZ]), (0, sZ.useLayoutEffect)((() => () => {
        var ZZ, fZ;
        null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.cancel(), null === (fZ = CZ.current) || void 0 === fZ || fZ.cancel(), uZ.o.set(null)
      }), []);
      const MZ = qZ && cZ;
      if ((0, sZ.useLayoutEffect)((() => {
          uZ.o.set(MZ)
        }), [MZ]), !AZ) return null;
      let XZ = "outside" === WZ.kind || SZ ? null : WZ;
      return !LZ || "plot" !== WZ.kind && "tile" !== WZ.kind ? LZ && XZ && (null === (fZ = KZ.current) || void 0 === fZ ? void 0 : fZ.key) === LZ.key && (XZ = KZ.current.address) : KZ.current = {
        key: LZ.key,
        address: WZ
      }, (0, JZ.jsxs)("div", {
        ref: oZ,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === nZ ? void 0 : `${nZ}px`,
          "--greenville-toasts-clearance": null === bZ ? void 0 : `${bZ}px`
        },
        children: [LZ && (0, JZ.jsx)(Ip, {
          title: LZ,
          tagRef: rZ,
          job: SZ || "hudJob" !== AZ.kind ? null : AZ,
          home: SZ || "hudHome" !== AZ.kind ? null : AZ,
          sewers: SZ
        }), XZ && (0, JZ.jsx)(sp, {
          address: XZ,
          large: !LZ,
          rootRef: NZ
        })]
      })
    }

    function Ip(ZZ) {
      let {
        title: fZ,
        tagRef: QZ,
        job: aZ,
        home: sZ,
        sewers: GZ
      } = ZZ;
      return (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        ref: QZ,
        className: vZ()("GreenvillePlaceTag", {
          Sewers: GZ
        }),
        role: "status",
        children: [null !== fZ.eyebrow && (0, JZ.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: fZ.eyebrow
        }), (0, JZ.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: fZ.name
        }), aZ && (0, JZ.jsx)(Cp, {
          job: aZ
        }), sZ && (0, JZ.jsx)(vp, {
          home: sZ
        })]
      })
    }

    function Cp(ZZ) {
      let {
        job: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)(), {
        level: aZ,
        expInto: sZ,
        expNeeded: GZ
      } = fZ, pZ = 0 === GZ;
      return (0, JZ.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, JZ.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, JZ.jsx)(qZ.d, {
            itemName: ta[fZ.job],
            amount: 0
          })
        }), (0, JZ.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: QZ("greenvilleGame:levelShort", {
            level: aZ
          })
        }), (0, JZ.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": pZ ? 100 : Math.round(sZ / GZ * 100),
          children: (0, JZ.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${pZ?1:Math.min(1,sZ/GZ)})`
            }
          })
        }), !pZ && (0, JZ.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, ff.h)(sZ), "/", (0, ff.h)(GZ)]
        }), pZ && (0, JZ.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: QZ("greenvilleGame:levelMax")
        }), null !== fZ.status && (0, JZ.jsx)(Kp, {
          status: fZ.status
        })]
      })
    }

    function Kp(ZZ) {
      let {
        status: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      switch (fZ.kind) {
        case "hudTier":
          return (0, JZ.jsxs)("span", {
            className: vZ()("GreenvillePlaceChip", {
              Locked: fZ.locked
            }),
            children: [fZ.locked && (0, JZ.jsx)(bf.d, {
              name: "lock"
            }), QZ(`greenvilleGame:${fZ.tierKey}`)]
          });
        case "hudBay":
          return (0, JZ.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [QZ("greenvilleGame:demolitionBayObject", {
              material: QZ(`greenvilleGame:${fZ.materialKey}`),
              object: QZ(`greenvilleGame:${fZ.objectKey}`)
            }), (0, JZ.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, JZ.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${fZ.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, JZ.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: QZ("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, JZ.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: QZ("greenvilleGame:farmGoldenChance", {
              percent: fZ.goldenPercent
            })
          })
      }
    }

    function vp(ZZ) {
      let {
        home: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, EZ.J)();
      return fZ.pvp || fZ.parkour || !fZ.visitorsAllowed ? (0, JZ.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [fZ.pvp && (0, JZ.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: QZ("greenvilleGame:houseChipPvp")
        }), fZ.parkour && (0, JZ.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: QZ("greenvilleGame:houseChipParkour")
        }), !fZ.visitorsAllowed && (0, JZ.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, JZ.jsx)(bf.d, {
            name: "lock"
          }), QZ("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const qp = "greenvilleTutorialView",
      zp = "target",
      hp = "home",
      op = vf.d + 1e4,
      np = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Jp(ZZ) {
      return null === ZZ ? "" : "jobs" === ZZ.kind ? ZZ.kind : `${ZZ.owner}|${ZZ.lineKey}|${ZZ.action}`
    }
    class cp {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.markers = ZZ, this.jI = fZ, this.send = QZ, this.celebrate = aZ, this.nav = sZ, this.view = np, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ZZ => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ZZ
          })
        }, this.skip = ZZ => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ZZ
          })
        }, this.cv = ZZ => {
          const fZ = this.view.picker;
          null === fZ || fZ.movingIn || ZZ === this.getLatestHouse() || (this.tries.push(ZZ), this.set({
            ...this.view,
            picker: {
              ...fZ,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ZZ = this.view.picker;
          null === ZZ || ZZ.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, op), this.set({
            ...this.view,
            picker: {
              ...ZZ,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ZZ = this.view.picker;
          null !== ZZ && this.set({
            ...this.view,
            picker: {
              ...ZZ,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ZZ = this.view.picker;
          null !== ZZ && void 0 !== ZZ && ZZ.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ZZ,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new qf(((ZZ, fZ) => {
          QZ({
            tutorialAction: "try",
            tutorialHouse: ZZ,
            greenvilleHouseTryRequestId: fZ
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      zC(ZZ) {
        switch (ZZ[0]) {
          case "tutCard": {
            const [, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ] = ZZ;
            this.setCard({
              kind: "step",
              owner: fZ,
              lineKey: QZ,
              byDevice: aZ,
              count: sZ,
              goal: GZ,
              action: pZ,
              target: yZ && {
                x: yZ[0],
                y: yZ[1],
                z: yZ[2],
                labelKey: yZ[3]
              },
              skippable: rZ
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ZZ[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var fZ;
            const [, QZ, aZ, sZ] = ZZ, GZ = this.view.picker;
            null !== sZ && this.tries.takeAnswer(sZ), this.confirmedHouse = aZ, this.set({
              ...this.view,
              picker: {
                houses: QZ.map((ZZ => {
                  let [fZ, QZ, aZ] = ZZ;
                  return {
                    schemName: fZ,
                    icon: QZ,
                    titleKey: aZ
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.movingIn) && void 0 !== fZ && fZ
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
            this.celebrate(ZZ[1], ZZ[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ZZ[1]
            })
        }
      }
      getTarget() {
        const ZZ = this.view.card;
        return "step" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) ? ZZ.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ZZ = this.nav.getHomeGate(),
          fZ = this.getTarget();
        return null === ZZ || fZ && Math.hypot(fZ.x - ZZ[0], fZ.z - ZZ[1]) < 12 ? null : ZZ
      }
      frame(ZZ, fZ) {
        if (this.markers.setRender(ZZ), !this.markers.hasMarkers()) return;
        const QZ = this.getTarget();
        QZ && this.markers.update(zp, QZ.x, QZ.y + 1, QZ.z, fZ);
        const aZ = fZ && this.getShownHome();
        aZ && this.markers.update(hp, aZ[0], 2, aZ[1], fZ)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ZZ) {
        Jp(ZZ) !== Jp(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ZZ
        });
        const fZ = this.getTarget();
        this.nav.setGoal(fZ && {
          x: fZ.x,
          z: fZ.z
        })
      }
      set(ZZ) {
        this.view = ZZ, this.jI(ZZ)
      }
      press(ZZ) {
        const fZ = JSON.stringify(ZZ);
        this.pressed.has(fZ) || (this.pressed.set(fZ, setTimeout((() => {
          this.pressed.delete(fZ)
        }), 3e3)), this.send(ZZ))
      }
      forgetPresses() {
        for (const ZZ of this.pressed.values()) clearTimeout(ZZ);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ZZ;
        return null !== (ZZ = this.tries.getPending().at(-1)) && void 0 !== ZZ ? ZZ : this.confirmedHouse
      }
    }
    const bp = "GreenvilleHousePickerTitle";

    function Ap() {}

    function Wp(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(qp, null);
      const QZ = fZ.getView().picker;
      return (0, JZ.jsx)(ef.e, {
        show: null !== QZ,
        forcePointerUnlock: null !== QZ,
        close: Ap,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== QZ && (0, JZ.jsx)(Sp, {
          picker: QZ,
          controller: fZ
        })
      })
    }

    function Sp(ZZ) {
      let {
        picker: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(af.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": bp,
        children: [(0, JZ.jsx)("h2", {
          id: bp,
          className: "GreenvilleHousePickerTitle",
          children: aZ("greenvilleGame:tutPickerTitle")
        }), (0, JZ.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: fZ.houses.map((ZZ => {
            let {
              schemName: sZ,
              icon: GZ,
              titleKey: pZ
            } = ZZ;
            const yZ = sZ === fZ.selected;
            return (0, JZ.jsxs)("button", {
              type: "button",
              className: vZ()("GreenvilleHousePickerHouse", {
                Selected: yZ
              }),
              "aria-pressed": yZ,
              disabled: fZ.movingIn,
              "data-pad-default-focus": yZ || void 0,
              onClick: () => {
                QZ.cv(sZ)
              },
              children: [(0, JZ.jsx)("img", {
                src: `/textures/games/greenville/${GZ}`,
                alt: "",
                draggable: !1
              }), (0, JZ.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: aZ(`greenvilleGame:${pZ}`)
              })]
            }, sZ)
          }))
        }), (0, JZ.jsx)(Af.k, {
          className: "GreenvilleHousePickerMoveIn",
          loading: fZ.movingIn,
          onClick: QZ.moveIn,
          children: aZ("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Lp = QZ(66193),
      ep = QZ(2126),
      Mp = QZ(3103),
      Xp = QZ(7058);

    function dp(ZZ, fZ, QZ, aZ, GZ) {
      const pZ = GZ ? null : aZ,
        {
          isTouchScreen: yZ
        } = (0, XZ.p)(["isTouchScreen"]),
        rZ = (0, zZ.d)(),
        NZ = (0, sZ.useRef)(1 / 0),
        gZ = fZ => () => performance.now() >= NZ.current && !(0, ep.o)() && null === ZZ.getView().picker && (fZ(), !0),
        IZ = !yZ && !rZ && (null !== QZ || null !== pZ),
        CZ = (0, Xp.g)("hudCard", IZ ? {
          yes: QZ && gZ(QZ),
          no: pZ && gZ(pZ)
        } : null);
      return (0, sZ.useLayoutEffect)((() => {
        NZ.current = CZ ? performance.now() + Mp.r : 1 / 0
      }), [CZ, fZ]), CZ
    }

    function Ep(ZZ) {
      let {
        keyCode: fZ
      } = ZZ;
      return (0, JZ.jsx)(dZ.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: fZ,
        padHidesKey: !0
      })
    }
    const tp = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      ip = new oa.c;

    function Hp() {
      const [ZZ, fZ] = (0, sZ.useState)(null);
      return (0, sZ.useLayoutEffect)((() => ZZ ? ip.claim(ZZ) : void 0), [ZZ]), (0, JZ.jsx)("div", {
        ref: fZ,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Pp(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(qp, null);
      const QZ = (0, ha.o)(za.r),
        aZ = (0, uZ.q)("topCentre"),
        GZ = (0, oa.d)(ip),
        pZ = QZ ? GZ : aZ,
        [yZ] = (0, sZ.useState)((() => {
          const ZZ = document.createElement("div");
          return ZZ.style.display = "contents", ZZ
        }));
      (0, sZ.useLayoutEffect)((() => {
        if (pZ) return pZ.append(yZ), () => {
          yZ.remove()
        }
      }), [pZ, yZ]);
      const rZ = fZ.getView().card;
      return pZ && (0, MZ.createPortal)((0, JZ.jsxs)(JZ.Fragment, {
        children: ["step" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) && (0, JZ.jsx)(Up, {
          card: rZ,
          controller: fZ,
          wide: !QZ
        }), "jobs" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) && (0, JZ.jsx)(kp, {
          card: rZ,
          controller: fZ,
          wide: !QZ
        })]
      }), yZ)
    }

    function Up(ZZ) {
      let {
        card: fZ,
        controller: QZ,
        wide: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), {
        isTouchScreen: GZ
      } = (0, XZ.p)(["isTouchScreen"]), pZ = sZ(`greenvilleGame:${fZ.lineKey}${fZ.byDevice&&GZ?"Touch":""}`, {
        count: (0, ff.h)(fZ.count),
        goal: (0, ff.h)(fZ.goal),
        target: fZ.target && sZ(fZ.target.labelKey)
      }), yZ = fZ.goal > 0, rZ = fZ.skippable ? () => {
        QZ.skip(fZ.owner)
      } : null, NZ = Dp(), gZ = dp(QZ, Jp(fZ), "go" === fZ.action ? QZ.go : null, rZ, NZ.compact), IZ = "go" === fZ.action && (0, JZ.jsxs)(Af.k, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: QZ.go,
        children: [sZ("greenvilleGame:tutGo"), gZ && (0, JZ.jsx)(Ep, {
          keyCode: "KeyY"
        })]
      });
      return (0, JZ.jsx)(Yp, {
        wide: aZ,
        fold: NZ,
        heading: (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: pZ
          }), yZ && (0, JZ.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, ff.h)(Math.min(fZ.count, fZ.goal)), "/", (0, ff.h)(fZ.goal)]
          })]
        }),
        compactAction: IZ,
        body: yZ && (0, JZ.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, JZ.jsx)("span", {
            style: {
              width: `${Math.min(100,100*fZ.count/fZ.goal)}%`
            }
          })
        }),
        actions: (IZ || rZ) && (0, JZ.jsxs)(JZ.Fragment, {
          children: [IZ, rZ && (0, JZ.jsx)(Vp, {
            owner: fZ.owner,
            skip: rZ,
            showKey: gZ
          })]
        })
      })
    }

    function kp(ZZ) {
      let {
        card: fZ,
        controller: QZ,
        wide: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)(), GZ = () => {
        QZ.skip("guide")
      }, pZ = Dp(), yZ = dp(QZ, Jp(fZ), null, GZ, pZ.compact);
      return (0, JZ.jsx)(Yp, {
        wide: aZ,
        fold: pZ,
        jobs: !0,
        heading: (0, JZ.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: sZ("greenvilleGame:tutJobsTitle")
        }),
        body: (0, JZ.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: fZ.places.map((ZZ => (0, JZ.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, JZ.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, JZ.jsx)(qZ.d, {
                itemName: ta[tp[ZZ]],
                amount: 0
              })
            }), (0, JZ.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Ha(sZ, ZZ)
            }), (0, JZ.jsx)(Af.k, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                QZ.goTo(ZZ)
              },
              children: sZ("greenvilleGame:tutGo")
            })]
          }, ZZ)))
        }),
        actions: (0, JZ.jsx)(Vp, {
          owner: "guide",
          skip: GZ,
          showKey: yZ
        })
      })
    }

    function Vp(ZZ) {
      let {
        owner: fZ,
        skip: QZ,
        showKey: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, EZ.J)();
      return (0, JZ.jsxs)(Af.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: QZ,
        children: [sZ("guide" === fZ ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), aZ && (0, JZ.jsx)(Ep, {
          keyCode: "KeyX"
        })]
      })
    }

    function Dp() {
      const ZZ = (0, Lp.f)(),
        [fZ, QZ] = (0, sZ.useState)(!1);
      return {
        phone: ZZ,
        expanded: fZ,
        setExpanded: QZ,
        compact: ZZ && !fZ
      }
    }

    function Yp(ZZ) {
      let {
        wide: fZ,
        fold: {
          phone: QZ,
          expanded: aZ,
          setExpanded: sZ,
          compact: GZ
        },
        jobs: pZ = !1,
        heading: yZ,
        compactAction: rZ,
        body: NZ,
        actions: gZ
      } = ZZ;
      return (0, JZ.jsxs)(af.d, {
        level: 3,
        surface: "hud",
        className: vZ()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: fZ,
          Jobs: pZ,
          Compact: GZ
        }),
        children: [(0, JZ.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, JZ.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [QZ && (0, JZ.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": aZ,
              ...(0, eG.f)((() => {
                sZ(!aZ)
              }), "pointerup"),
              children: [yZ, (0, JZ.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: aZ ? "\u25b4" : "\u25be"
              })]
            }), !QZ && yZ, GZ && rZ]
          }), !GZ && NZ]
        }), !GZ && gZ && (0, JZ.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: gZ
        })]
      })
    }

    function Op(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(qp, null), (0, hZ.k)(aG, null);
      const {
        isTouchScreen: QZ
      } = (0, XZ.p)(["isTouchScreen"]), {
        t: aZ
      } = (0, EZ.J)(), sZ = fZ.getTarget(), GZ = fZ.getShownHome();
      return null === sZ && null === GZ ? null : (0, JZ.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== sZ && (0, JZ.jsx)(hs, {
          bind: fZ.markers.bindMarker(zp),
          look: "house",
          label: aZ(sZ.labelKey),
          extra: QZ && (0, JZ.jsx)(bf.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, JZ.jsx)(bf.d, {
            name: "flag"
          })
        }), null !== GZ && (0, JZ.jsx)(hs, {
          bind: fZ.markers.bindMarker(hp),
          look: "house",
          label: aZ("greenvilleGame:tutMarkHome"),
          children: (0, JZ.jsx)(bf.d, {
            name: "house"
          })
        })]
      })
    }
    var Fp = QZ(66547),
      Tp = QZ(66555);
    class Rp {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.muffle = QZ, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ZZ.preloadSounds(["thunderRain"])
      }
      strike(ZZ, fZ, QZ) {
        const aZ = this.api.getCameraPosition(),
          sZ = Math.hypot(aZ[0] - ZZ, aZ[2] - fZ);
        if (sZ > 160) return;
        if ("underground" !== this.muffle()) {
          var GZ;
          const ZZ = .55 * (1 - .6 * sZ / 160) * (QZ ? .35 : 1);
          null === (GZ = this.flashAnimation) || void 0 === GZ || GZ.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ZZ,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const pZ = setTimeout((() => {
          this.thunders.delete(pZ), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - sZ / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), sZ / 60 * 1e3);
        this.thunders.add(pZ)
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.flashAnimation) || void 0 === ZZ || ZZ.cancel(), this.flash.remove();
        for (const fZ of this.thunders) clearTimeout(fZ);
        this.thunders.clear()
      }
    }
    const mp = {
        rain: {
          style: Tp.b,
          rate: .6
        },
        storm: {
          style: Tp.b,
          rate: 1
        },
        snow: {
          style: {
            ...Tp.f,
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
      lp = "greenvilleWeatherView";
    class xp {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.name = QZ, this.sound = null, ZZ.preloadSounds([QZ])
      }
      set(ZZ, fZ) {
        0 === ZZ ? this.stop() : this.sound ? this.sound.setRelativeVolume(ZZ).setMuffle(fZ) : this.sound = this.api.playSound(this.localPlayerId, this.name, ZZ, 1, void 0, !0).setMuffle(fZ)
      }
      stop() {
        var ZZ;
        null === (ZZ = this.sound) || void 0 === ZZ || ZZ.stop(), this.sound = null
      }
    }
    class wp {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.publishWeather = QZ, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Rp(ZZ, fZ, (() => this.muffle())), this.rain = new xp(ZZ, fZ, "rainLoop"), this.roofPatter = new xp(ZZ, fZ, "rainOnRoofLoop"), ZZ.prepareSoundMuffle("underground")
      }
      zC(ZZ) {
        if ("weather" === ZZ[0]) this.weather = ZZ[1], this.publishWeather(this.weather);
        else if ("lightning" === ZZ[0]) {
          var fZ, QZ;
          this.lightning.strike(ZZ[1], ZZ[2], null !== (fZ = null === (QZ = this.precipitation) || void 0 === QZ ? void 0 : QZ.isRoofed()) && void 0 !== fZ && fZ)
        } else this.inCabin = ZZ[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ZZ, fZ) {
        this.inSewers = fZ;
        const QZ = performance.now(),
          aZ = 0 === this.lastMs ? 0 : Math.min(QZ - this.lastMs, 250);
        if (this.lastMs = QZ, this.shown !== this.weather && 0 === this.strength) {
          var sZ, GZ;
          this.shown = this.weather;
          const ZZ = null === (sZ = mp[this.shown]) || void 0 === sZ ? void 0 : sZ.style;
          var pZ;
          if (ZZ && ZZ !== (null === (GZ = this.precipitation) || void 0 === GZ ? void 0 : GZ.style)) null === (pZ = this.precipitation) || void 0 === pZ || pZ.dispose(), this.precipitation = new Fp.c(this.api, ZZ)
        }
        const yZ = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = yZ > this.strength ? Math.min(yZ, this.strength + aZ / 2e4) : Math.max(yZ, this.strength - aZ / 2e4);
        const rZ = mp[this.shown];
        rZ && this.precipitation.onAfterRender(ZZ, this.strength * rZ.rate);
        const NZ = (null === rZ || void 0 === rZ ? void 0 : rZ.style) === Tp.b ? this.strength * rZ.rate : 0;
        this.rain.set(.35 * NZ, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * NZ : 0, null)
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.precipitation) || void 0 === ZZ || ZZ.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const jp = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Bp = {
        clear: jp,
        rain: {
          ...jp,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...jp,
          deliveryGold: 1.5
        },
        snow: {
          ...jp,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...jp,
          smugglerPrice: .75
        }
      },
      Zy = {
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

    function fy(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      (0, hZ.k)(lp, null);
      const {
        t: QZ
      } = (0, EZ.J)(), aZ = fZ ? fZ.getWeather() : "clear";
      if ("clear" === aZ) return null;
      const {
        modifier: sZ,
        icon: GZ,
        nameKey: pZ,
        perkKey: yZ,
        perk: rZ
      } = Zy[aZ], NZ = QZ(yZ, {
        percent: Math.round(100 * Math.abs(Bp[aZ][rZ] - 1))
      });
      return (0, JZ.jsx)(uZ.e, {
        placement: "statBars",
        children: (0, JZ.jsxs)("div", {
          className: vZ()("GreenvilleWeatherChip", sZ),
          role: "img",
          "aria-label": `${QZ(pZ)}: ${NZ}`,
          children: [(0, JZ.jsx)(bf.d, {
            name: GZ,
            className: "GreenvilleWeatherChipIcon"
          }), (0, JZ.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: NZ
          })]
        })
      })
    }
    const Qy = function(ZZ, fZ, QZ, aZ) {
      let gZ, {
        localPlayerId: KZ
      } = aZ;
      const vZ = new Oa((ZZ => {
          GZ.l.jI(Ya, ZZ)
        })),
        uZ = new CZ((ZZ => {
          GZ.l.jI(IZ, ZZ)
        }), vZ.holdFor),
        qZ = {
          onGain: () => {
            gZ.playSound(KZ, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ZZ, fZ) => {
            gZ.playSound(KZ, "pickUp", .3, 1 + .5 * ZZ / Math.max(1, fZ - 1))
          }
        },
        zZ = [],
        hZ = {
          open: ZZ => {
            for (const fZ of zZ) fZ !== ZZ && fZ.onMenuClosed();
            (0, rZ.v)()
          },
          close: rZ.i,
          dismiss: rZ.k
        },
        oZ = new AQ((ZZ => {
          GZ.l.jI(cQ, ZZ)
        }), hZ, ((ZZ, fZ) => {
          gZ.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ZZ,
            greenvilleOreSellRequestId: fZ
          })
        })),
        nZ = new Jf((ZZ => {
          GZ.l.jI(of, ZZ)
        }), hZ, ((ZZ, fZ) => {
          gZ.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ZZ,
            greenvilleDemolitionPickRequestId: fZ
          })
        })),
        JZ = new Tf((ZZ => {
          GZ.l.jI(Of, ZZ)
        }), hZ, ((ZZ, fZ) => {
          gZ.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ZZ,
            greenvilleGaragePickRequestId: fZ
          })
        })),
        cZ = new Zs((ZZ => {
          GZ.l.jI(wa, ZZ)
        })),
        bZ = new va((ZZ => {
          GZ.l.jI(Ca, ZZ)
        }), (ZZ => {
          GZ.l.jI(Ka, ZZ)
        })),
        AZ = new pG(function(ZZ) {
          return "profIsland" === ZZ ? tG : EG
        }(QZ), (ZZ => {
          GZ.l.jI(QG, ZZ)
        }), (ZZ => {
          GZ.l.jI(aG, ZZ)
        }), (ZZ => {
          GZ.l.jI(sG, ZZ)
        })),
        WZ = new Ws((ZZ => {
          GZ.l.jI(bs, ZZ)
        }), hZ, AZ);
      let SZ = null,
        LZ = null,
        eZ = null,
        MZ = null;
      const XZ = new QQ((ZZ => {
          GZ.l.jI(ZQ, ZZ)
        }), (ZZ => {
          GZ.l.jI(fQ, ZZ)
        }), hZ, (ZZ => {
          gZ.sendMessageToServer("greenvilleLumberAction", ZZ)
        })),
        dZ = new FQ((ZZ => {
          GZ.l.jI(DQ, ZZ)
        }), (ZZ => {
          GZ.l.jI(YQ, ZZ)
        }), hZ, (ZZ => {
          gZ.sendMessageToServer("greenvilleFarmAction", ZZ)
        })),
        EZ = new OG((ZZ => {
          GZ.l.jI(DG, ZZ)
        }), hZ, ((ZZ, fZ, QZ) => {
          gZ.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ZZ,
            smugglerSlot: fZ,
            greenvilleSmuggleRequestId: QZ
          })
        }), (() => {
          (0, pZ.e)(gZ, KZ)
        }));
      zZ.push(oZ, nZ, JZ, XZ, dZ, EZ, WZ);
      let tZ = null,
        iZ = null,
        HZ = null;
      return {
        onCreate: ZZ => {
          gZ = ZZ, AZ.start(ZZ), SZ = new cs(cZ), LZ = new Ks(ZZ, cZ), MZ = QZ ? null : new wp(ZZ, KZ, (ZZ => {
            GZ.l.jI(lp, ZZ)
          })), eZ = new cp(new NZ.b(ns, "greenvilleGame:marketDistance"), (ZZ => {
            GZ.l.jI(qp, ZZ)
          }), (fZ => {
            ZZ.sendMessageToServer("greenvilleTutorialAction", fZ)
          }), vZ.celebrate, AZ), tZ = (0, rZ.J)((0, sZ.createElement)(sZ.Fragment, null, (0, sZ.createElement)(gp, {
            controller: bZ,
            nav: AZ
          }), (0, sZ.createElement)(wZ, {
            controller: uZ
          }), (0, sZ.createElement)(ma, {
            controller: vZ
          }), (0, sZ.createElement)(qs, {
            market: cZ,
            markers: SZ
          }), (0, sZ.createElement)(Op, {
            controller: eZ
          }), (0, sZ.createElement)(Wp, {
            controller: eZ
          }), (0, sZ.createElement)(as, {
            controller: cZ
          }), (0, sZ.createElement)(Pp, {
            controller: eZ
          }), (0, sZ.createElement)(PG, {
            controller: bZ
          }), (0, sZ.createElement)(fy, {
            controller: MZ
          }), (0, sZ.createElement)(Pa, {
            controller: bZ
          }, (0, sZ.createElement)(Hp), (0, sZ.createElement)(MG, {
            controller: AZ,
            onOpen: WZ.open
          }), (0, sZ.createElement)(If, {
            sounds: qZ
          }), (0, sZ.createElement)(Ia, {
            controller: dZ
          }), (0, sZ.createElement)(Gs, {
            controller: cZ
          }), (0, sZ.createElement)(JQ, {
            controller: XZ
          })), (0, sZ.createElement)(kG, {
            controller: bZ
          })), {
            content: (0, sZ.createElement)(sZ.Fragment, null, (0, sZ.createElement)(eQ, {
              controller: oZ
            }), (0, sZ.createElement)(Yf, {
              controller: nZ
            }), (0, sZ.createElement)(lf, {
              controller: JZ
            }), (0, sZ.createElement)(nQ, {
              controller: XZ
            }), (0, sZ.createElement)(Na, {
              controller: dZ
            }), (0, sZ.createElement)(BG, {
              controller: EZ
            }), (0, sZ.createElement)(SG, {
              controller: WZ,
              nav: AZ
            })),
            onClose: () => {
              for (const ZZ of zZ) ZZ.onMenuClosed()
            }
          }), iZ = (0, rZ.E)(WZ.open), HZ = (0, yZ.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: WZ.open
          })
        },
        onClose: () => {
          var ZZ;
          tZ(), iZ(), HZ(), AZ.dispose(), vZ.dispose(), uZ.dispose(), oZ.dropPresses(), nZ.dropPresses(), JZ.dropPresses(), SZ.waypoints.dispose(), LZ.dispose(), XZ.dropPresses(), dZ.dropPresses(), eZ.dispose(), EZ.dropPresses(), null === (ZZ = MZ) || void 0 === ZZ || ZZ.dispose()
        },
        onAfterRender: (ZZ, fZ) => {
          var QZ;
          const aZ = gZ.getPositionView(KZ);
          SZ.frame(fZ, aZ), LZ.frame(), eZ.frame(fZ, aZ), AZ.frame(fZ, aZ, gZ.isLocalPlayerInVehicle()), null === (QZ = MZ) || void 0 === QZ || QZ.frame(fZ.cameraPosition, AZ.isInSewers())
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          "greenvilleBackpack" === ZZ ? uZ.zC(fZ) : "greenvilleOreBuyer" === ZZ ? oZ.zC(fZ) : "greenvilleLumberMill" === ZZ ? XZ.zC(fZ) : "greenvilleDemolition" === ZZ ? nZ.zC(fZ) : "greenvilleGarage" === ZZ ? JZ.zC(fZ) : "greenvilleFarmBoard" === ZZ ? dZ.zC(fZ) : "greenvilleSmuggler" === ZZ ? EZ.zC(fZ) : "greenvilleMarket" === ZZ ? cZ.zC(fZ) : "greenvilleHud" === ZZ ? bZ.zC(fZ) : "greenvilleLevelUp" === ZZ ? vZ.zC(fZ) : "greenvillePlots" === ZZ ? AZ.zC(fZ) : "greenvilleMapMarkers" === ZZ ? AZ.receiveMarkers(fZ) : "greenvilleTutorial" === ZZ ? eZ.zC(fZ) : "greenvilleWeather" === ZZ && MZ.zC(fZ)
        }
      }
    }
  },
  65973: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      i: () => yZ,
      k: () => sZ
    });
    const aZ = 1 / .6;

    function sZ(ZZ, fZ, QZ) {
      return {
        at: ZZ,
        colours: [fZ, QZ],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const GZ = {
      kind: "smokePuff"
    };

    function pZ(ZZ) {
      const [
        [fZ, QZ, aZ],
        [sZ, GZ, pZ]
      ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
        minColor: [fZ, QZ, aZ, yZ],
        maxColor: [sZ, GZ, pZ, rZ]
      }, gZ = [{
        timeFraction: 0,
        ...NZ
      }];
      return ZZ.hold && gZ.push({
        timeFraction: ZZ.hold,
        ...NZ
      }), gZ.push({
        timeFraction: 1,
        minColor: [fZ, QZ, aZ, 0],
        maxColor: [sZ, GZ, pZ, 0]
      }), gZ
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.style = ZZ, this.capacity = fZ, this.half = QZ, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ZZ, fZ, QZ) {
        var aZ;
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (QZ === this.lastFrame) return !1;
        if (this.lastFrame = QZ, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const GZ = null !== (aZ = this.particles) && void 0 !== aZ ? aZ : this.make(ZZ, fZ, QZ);
        return GZ && (GZ.moveTo(fZ, this.half), GZ.emit(sZ)), !0
      }
      make(ZZ, fZ, QZ) {
        if (QZ - this.failedFrame < this.retryFrames && QZ >= this.failedFrame) return null;
        const sZ = ZZ.createParticles(function(ZZ, fZ) {
          var QZ, sZ;
          return {
            texture: null !== (QZ = ZZ.texture) && void 0 !== QZ ? QZ : ZZ.soft ? GZ : "square_particle",
            capacity: fZ,
            minLifeTime: ZZ.life[0] / aZ,
            maxLifeTime: ZZ.life[1] / aZ,
            minEmitPower: ZZ.power[0] * aZ,
            maxEmitPower: ZZ.power[1] * aZ,
            minSize: ZZ.size[0],
            maxSize: ZZ.size[1],
            emitRate: 0,
            gravity: [0, ZZ.lift * aZ * aZ, 0],
            dir1: [-ZZ.spread, 1, -ZZ.spread],
            dir2: [ZZ.spread, 1, ZZ.spread],
            colorGradients: ZZ.ramp ? (sZ = ZZ.ramp, sZ.map((ZZ => {
              let {
                at: fZ,
                colours: [
                  [QZ, aZ, sZ],
                  [GZ, pZ, yZ]
                ],
                alpha: rZ
              } = ZZ;
              return {
                timeFraction: fZ,
                minColor: [QZ, aZ, sZ, rZ],
                maxColor: [GZ, pZ, yZ, rZ]
              }
            }))) : pZ(ZZ),
            blendMode: ZZ.blendMode,
            shrinkFrom: ZZ.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: fZ,
          half: this.half
        });
        return sZ.isLive() ? (this.retryFrames = 0, this.particles = sZ, sZ) : (sZ.dispose(), this.failedFrame = QZ, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66547: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(116);
    class sZ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.style = fZ, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, aZ.isMobile)() ? fZ.touch : fZ.desktop;
        const {
          half: QZ,
          low: sZ,
          high: GZ
        } = fZ.box;
        this.boxHalfExtents = [QZ, (GZ - sZ) / 2, QZ]
      }
      onAfterRender(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const QZ = performance.now(),
          aZ = 0 === this.lastMs ? 0 : Math.min(QZ - this.lastMs, 250) / 1e3;
        this.lastMs = QZ;
        const {
          half: sZ,
          low: GZ,
          high: pZ
        } = this.style.box, yZ = Math.hypot(ZZ[0] - this.last[0], ZZ[1] - this.last[1], ZZ[2] - this.last[2]) > sZ;
        if (this.last[0] = ZZ[0], this.last[1] = ZZ[1], this.last[2] = ZZ[2], yZ && this.dispose(), (yZ || QZ >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = QZ + 250, this.roofed = this.hasRoof(ZZ)), !this.api.particlesEnabled()) return void this.dispose();
        const rZ = this.tier.perS * fZ;
        if (this.roofed || rZ <= 0) return void(this.budget = 0);
        const NZ = this.at;
        let gZ;
        NZ[0] = ZZ[0], NZ[1] = ZZ[1] + (GZ + pZ) / 2, NZ[2] = ZZ[2], this.system ? (this.budget = Math.min(this.budget + rZ * aZ, rZ / 4), gZ = Math.floor(this.budget), this.budget -= gZ) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: NZ,
          half: this.boxHalfExtents
        }), gZ = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), gZ > 0 && (this.system.moveTo(NZ, this.boxHalfExtents), this.system.emit(gZ))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.system) || void 0 === ZZ || ZZ.dispose(), this.system = null
      }
      hasRoof(ZZ) {
        let [fZ, QZ, aZ] = ZZ;
        const sZ = Math.floor(fZ),
          GZ = Math.floor(aZ);
        let pZ = 0;
        for (let yZ = Math.floor(QZ) + 1; yZ <= Math.floor(QZ) + this.style.box.high; yZ++)
          if (pZ = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sZ, yZ, GZ)) ? pZ + 1 : 0, pZ >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66476: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return document.querySelector(`.HotBar [data-inven-idx="${ZZ}"]`)
    }
    QZ.d(fZ, {
      d: () => aZ
    })
  },
  66555: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      f: () => rZ
    });
    var aZ = QZ(3988),
      sZ = QZ(65973);

    function GZ(ZZ, fZ, QZ, aZ) {
      let [sZ, GZ, pZ] = ZZ;
      return [{
        timeFraction: 0,
        minColor: [sZ, GZ, pZ, 0]
      }, {
        timeFraction: QZ,
        minColor: [sZ, GZ, pZ, fZ]
      }, {
        timeFraction: aZ,
        minColor: [sZ, GZ, pZ, fZ]
      }, {
        timeFraction: 1,
        minColor: [sZ, GZ, pZ, 0]
      }]
    }
    const pZ = [8, 12],
      yZ = .3,
      rZ = {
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
          minLifeTime: pZ[0] / sZ.e,
          maxLifeTime: pZ[1] / sZ.e,
          minEmitPower: 1.1 * sZ.e * .8,
          maxEmitPower: 1.1 * sZ.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yZ, -1, yZ],
          colorGradients: GZ([245, 250, 255], .9, .12, .85),
          blendMode: aZ.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      NZ = [.9, 1.2],
      gZ = [.04, .1],
      IZ = {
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
          minLifeTime: NZ[0] / sZ.e,
          maxLifeTime: NZ[1] / sZ.e,
          minEmitPower: 14 * sZ.e * .9,
          maxEmitPower: 14 * sZ.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [gZ[0], -1, gZ[0]],
          dir2: [gZ[1], -1, gZ[1]],
          colorGradients: GZ([190, 210, 235], .6, .08, .9),
          blendMode: aZ.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66193: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      f: () => yZ,
      j: () => pZ
    });
    var aZ = QZ(1178);
    const sZ = "(max-height: 420px), (max-width: 650px)";

    function GZ() {
      return (0, aZ.c)(sZ)
    }

    function pZ(ZZ) {
      return (0, aZ.e)(sZ, ZZ)
    }

    function yZ() {
      return (0, aZ.d)(sZ)
    }
  },
  66207: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ) {
      let fZ = aZ.get(ZZ);
      return fZ || (fZ = {
        hidden: ZZ.hidden,
        x: NaN,
        y: NaN
      }, aZ.set(ZZ, fZ)), fZ
    }

    function GZ(ZZ, fZ) {
      const QZ = sZ(ZZ);
      QZ.hidden !== fZ && (QZ.hidden = fZ, ZZ.hidden = fZ)
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = sZ(ZZ);
      aZ.x === fZ && aZ.y === QZ || (aZ.x = fZ, aZ.y = QZ, ZZ.style.translate = `${fZ}vw ${QZ}vh`)
    }
  },
  43800: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => pZ
    });
    var aZ = QZ(10264);
    const sZ = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      GZ = [150, 150, 150],
      pZ = -2147483648;
    class yZ {
      constructor(ZZ) {
        this.averages = ZZ, this.byId = new Map
      }
      get(ZZ) {
        var fZ, QZ, pZ, yZ, rZ;
        const NZ = this.byId.get(ZZ);
        if (void 0 !== NZ) return NZ;
        const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
          IZ = gZ.split("|")[0],
          CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
          KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
        return this.byId.set(ZZ, KZ), KZ
      }
      getDrawnIds() {
        const ZZ = new Uint8Array(65536);
        for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
        return ZZ
      }
      drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const yZ = function(ZZ, fZ, QZ) {
            const aZ = ZZ - fZ + (ZZ - QZ);
            return Math.max(.65, Math.min(1.2, .97 + .055 * aZ))
          }(aZ, sZ === pZ ? aZ : sZ, GZ === pZ ? aZ : GZ),
          rZ = this.get(QZ);
        ZZ[fZ] = rZ[0] * yZ, ZZ[fZ + 1] = rZ[1] * yZ, ZZ[fZ + 2] = rZ[2] * yZ, ZZ[fZ + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);