export const id = 22;
export const ids = [22];
export const modules = {
  42781: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => Xm,
      e: () => Om
    });
    var am = Qm(54);

    function Xm(mm) {
      return gm(mm, Ym)
    }

    function Om(mm) {
      return gm(mm, cm)
    }

    function nm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function gm(mm, xm) {
      const [, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        if (0 === mm) return;
        const am = window.setInterval((() => {
          const am = xm(mm);
          Qm((xm => (null === xm || void 0 === xm ? void 0 : xm.endsAt) === mm && xm.value === am ? xm : {
            endsAt: mm,
            value: am
          }))
        }), 250);
        return () => {
          window.clearInterval(am)
        }
      }), [mm, xm]), xm(mm)
    }

    function Ym(mm) {
      return (mm - performance.now()) / 1e3
    }

    function cm(mm) {
      return Math.max(0, Math.ceil(Ym(mm)))
    }
  },
  42806: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    const am = [{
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

    function Xm(mm, xm, Qm) {
      const Xm = Math.abs(mm - xm),
        Om = Date.now() - Qm;
      for (const nm of am)
        if (mm < nm.maxDist) return Xm >= nm.hardUpdateDist || Om > nm.timeBetweenSoftChecks && Xm >= nm.softUpdateDist;
      return !1
    }
  },
  43718: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(43721);
    async function Xm() {
      const {
        averageColors: mm
      } = await Qm.e(9).then((() => Qm(40004)));
      return new am.e(mm)
    }
  },
  66199: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym
    });
    var am = Qm(42806),
      Xm = Qm(1469),
      Om = Qm(1501),
      nm = Qm(65959),
      gm = Qm(66203);
    class Ym {
      constructor(mm, xm) {
        var Qm;
        this.classes = mm, this.distanceKey = xm, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.UF = !1, this.lD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.lD), null === (Qm = window.visualViewport) || void 0 === Qm || Qm.addEventListener("resize", this.lD)
      }
      bindMarker(mm) {
        const xm = this.refs.get(mm);
        if (xm) return xm;
        const Qm = xm => {
          var am;
          null === (am = this.markers.get(mm)) || void 0 === am || am.stopObserving(), this.markers.delete(mm), xm && !this.UF ? (this.markers.set(mm, this.mount(xm)), this.refs.set(mm, Qm)) : this.refs.delete(mm)
        };
        return this.refs.set(mm, Qm), Qm
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(mm) {
        this.render = mm
      }
      update(mm, xm, Qm, am, Xm) {
        const Om = this.markers.get(mm);
        Om && (Om.target ??= [0, 0, 0], Om.target[0] = xm, Om.target[1] = Qm, Om.target[2] = am, this.place(Om), this.Sm(Om, Xm && Math.hypot(xm - Xm[0], Qm - Xm[1], am - Xm[2])))
      }
      toggleClass(mm, xm, Qm) {
        var am;
        null === (am = this.markers.get(mm)) || void 0 === am || am.root.classList.toggle(xm, Qm)
      }
      dispose() {
        var mm;
        this.UF = !0, window.removeEventListener("resize", this.lD), null === (mm = window.visualViewport) || void 0 === mm || mm.removeEventListener("resize", this.lD);
        for (const xm of this.markers.values()) xm.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(mm) {
        const {
          render: xm,
          viewport: Qm
        } = this;
        if (!xm || !mm.target) return;
        const am = (50 - xm.screenBandPct.y) / 100 * Qm.height,
          Xm = {
            x: mm.halfSize.width + 8,
            top: mm.halfSize.height + 8,
            bottom: mm.halfSize.height + mm.labelsBelow + am
          },
          Om = xm.projectWorldPosToViewport(mm.target),
          Ym = null !== Om && void 0 !== Om ? Om : xm.projectWorldPosToScreenPos(mm.target),
          cm = (0, gm.c)({
            x: Ym.x,
            y: Ym.y,
            text: Om
          }, Xm, Qm);
        (0, nm.d)(mm.root, Math.round(100 * cm.x) / 100, Math.round(100 * cm.y) / 100)
      }
      Sm(mm, xm) {
        if (null === xm) return void(null !== mm.metres && (mm.metres = null, mm.distance.textContent = ""));
        const Qm = Date.now();
        (null === mm.metres || (0, am.d)(xm, mm.metres, mm.metresShownAt)) && (mm.metres = Math.round(xm), mm.metresShownAt = Qm, mm.distance.textContent = (0, Xm.u)(Om.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(mm.metres)
        }))
      }
      mount(mm) {
        const xm = {
            root: mm,
            distance: mm.querySelector(`.${this.classes.distance}`),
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
          Qm = mm.querySelector(`.${this.classes.labels}`),
          am = new ResizeObserver((() => {
            xm.halfSize = {
              width: Math.max(mm.offsetWidth, Qm.offsetWidth) / 2,
              height: mm.offsetHeight / 2
            }, xm.labelsBelow = Qm.offsetTop + Qm.offsetHeight - mm.offsetHeight, this.place(xm)
          }));
        return am.observe(mm, {
          box: "border-box"
        }), am.observe(Qm, {
          box: "border-box"
        }), xm.stopObserving = () => {
          am.disconnect()
        }, xm
      }
    }
  },
  65784: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      i: () => nm,
      k: () => gm,
      o: () => cm,
      r: () => ym,
      s: () => em,
      u: () => Km
    });
    const am = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Xm = [0, 1, 2, 0, 2, 3],
      Om = [4, 5];

    function nm(mm, xm, Qm, am, Xm) {
      for (let nm = 0; nm < 6; nm++) Om.includes(nm) === Xm && Fm(mm, xm, Qm, am, nm)
    }

    function gm(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < 6; Xm++) Fm(mm, xm, Qm, am, Xm)
    }

    function Ym(mm, xm, Qm, am, Xm) {
      for (let Om = 0; Om < 3; Om++) {
        const [nm, Ym] = [(Om + 1) % 3, (Om + 2) % 3];
        for (const cm of [-1, 1])
          for (const Km of [-1, 1]) {
            const ym = [Qm[0], Qm[1], Qm[2]];
            ym[nm] += cm * am[nm] / 2, ym[Ym] += Km * am[Ym] / 2;
            const em = [Xm, Xm, Xm];
            em[Om] = am[Om] + Xm, gm(mm, xm, ym, em)
          }
      }
    }

    function cm(mm, xm, Qm, Om, nm) {
      for (let gm = 0; gm < 6; gm++)
        for (const Ym of [0, 1]) {
          const [cm, Km, ym] = [Ym + 2, Ym + 1, (Ym + 3) % 4], em = mm.length / 3;
          for (const [xm, Xm] of [
              [Ym, Km],
              [cm, Km],
              [cm, ym],
              [Ym, ym]
            ])
            for (let Ym = 0; Ym < 3; Ym++) {
              const cm = am[3 * (4 * gm + xm) + Ym],
                Km = am[3 * (4 * gm + Xm) + Ym];
              mm.push((cm + (Km - cm) * nm) * Om / 2 + Qm[Ym])
            }
          for (const mm of Xm) xm.push(em + mm)
        }
    }

    function Km(mm, xm, Qm) {
      const am = [xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2]],
        Xm = [(mm[0] + xm[0]) / 2, (mm[1] + xm[1]) / 2, (mm[2] + xm[2]) / 2],
        Om = [];
      for (let nm = 0; nm < 3; nm++) {
        const gm = (nm + 1) % 3,
          Ym = (nm + 2) % 3;
        for (const cm of [mm[gm], xm[gm]])
          for (const Km of [mm[Ym], xm[Ym]]) {
            const mm = [0, 0, 0],
              xm = [Qm, Qm, Qm];
            mm[nm] = Xm[nm], xm[nm] = am[nm] + Qm, mm[gm] = cm, mm[Ym] = Km, Om.push([mm, xm])
          }
      }
      return Om
    }

    function ym(mm, xm, Qm) {
      const am = xm[0][0],
        Xm = [],
        Om = [];
      for (const [nm, Ym] of xm) gm(Xm, Om, [nm[0] - am[0], nm[1] - am[1], nm[2] - am[2]], Ym);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function em(mm, xm, Qm, am) {
      const Xm = [],
        Om = [];
      for (const [nm, Ym, cm, Km, ym, em] of xm) gm(Xm, Om, [Km + .5, ym + .5, em + .5], [nm, Ym, cm]);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function Fm(mm, xm, Qm, Om, nm) {
      let [gm, Ym, cm] = Qm, [Km, ym, em] = Om;
      const Fm = mm.length / 3;
      for (let Xm = 4 * nm; Xm < 4 * nm + 4; Xm++) mm.push(am[3 * Xm] * Km / 2 + gm, am[3 * Xm + 1] * ym / 2 + Ym, am[3 * Xm + 2] * em / 2 + cm);
      for (const am of Xm) xm.push(Fm + am)
    }
  },
  65942: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => gm
    });
    var am = Qm(135),
      Xm = Qm(39771),
      Om = Qm(6955);

    function nm(mm) {
      const xm = (0, Om.e)(mm);
      return (0, am.ub)(mm, void 0 === xm ? void 0 : (0, Xm.displayNameOf)(xm))
    }

    function gm(mm, xm) {
      return mm(nm(xm))
    }
  },
  66209: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => mg
    });
    const am = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Xm = Qm(54),
      Om = Qm(23),
      nm = Qm(66215),
      gm = Qm(5102),
      Ym = Qm(5094),
      cm = Qm(66199),
      Km = Qm(3821);
    const ym = "greenvilleBackpackView";
    class em {
      constructor(mm, xm) {
        this.LK = mm, this.onCentredBurst = xm, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Dy(mm) {
        if ("hide" === mm[0]) this.view = null;
        else if ("show" === mm[0]) {
          var xm, Qm;
          const [, am, Xm, Om, nm] = mm;
          this.view = {
            bag: am,
            capacity: Xm,
            shardsPerItem: Om,
            pile: nm.flatMap((mm => {
              let [xm, Qm] = mm;
              return Array(Qm).fill(xm)
            })),
            total: nm.reduce(((mm, xm) => {
              let [, Qm] = xm;
              return mm + Qm
            }), 0),
            contents: nm,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (xm = null === (Qm = this.view) || void 0 === Qm ? void 0 : Qm.unload) && void 0 !== xm ? xm : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${mm[0]} with no backpack shown`);
          if ("unload" === mm[0]) {
            const xm = this.view.total >= this.view.capacity && !(0, Km.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: mm[1],
                bursting: xm
              }
            }, xm && this.startBurst()
          } else {
            var am, Xm;
            const xm = mm[1],
              Qm = this.view.contents.find((mm => {
                let [Qm] = mm;
                return Qm === xm
              })),
              Om = this.view.contents.filter((mm => {
                let [Qm] = mm;
                return Qm !== xm
              })),
              nm = null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== am ? am : 0,
              gm = null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm[2]) && void 0 !== Xm ? Xm : 0;
            "shard" === mm[0] ? this.view = {
              ...this.view,
              contents: [...Om, [xm, nm, gm + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Om, [xm, nm + 1, 0]],
              pile: [...this.view.pile, xm],
              arrival: {
                item: xm,
                token: ++this.arrivalToken,
                fromShards: gm > 0
              }
            }
          }
        }
        this.LK(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var mm;
          this.burstTimer = null;
          const xm = null === (mm = this.view) || void 0 === mm ? void 0 : mm.unload;
          xm && (this.view = {
            ...this.view,
            unload: {
              ...xm,
              bursting: !1
            }
          }, this.LK(this.view))
        }), 900)
      }
    }
    var Fm = Qm(1349),
      bm = Qm.n(Fm),
      Vm = Qm(42764),
      Dm = Qm(2873),
      um = Qm(6199),
      Pm = Qm(1920);
    const tm = Qm.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Jm = Qm.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Am = Qm(1375);
    const Zm = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: tm,
          front: Jm
        }
      },
      km = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      om = (0, Xm.forwardRef)((function(mm, xm) {
        let {
          bag: Qm,
          contents: am,
          pile: Xm,
          capacity: Om,
          full: nm,
          children: gm
        } = mm;
        const Ym = Zm[Qm];
        return (0, Am.jsxs)("div", {
          ref: xm,
          className: bm()("GreenvilleBackpackBag", Ym.className, {
            Full: nm
          }),
          children: [gm, (0, Am.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Ym.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Qm && (0, Am.jsx)(Tm, {
            contents: am,
            capacity: Om
          }), "basket" === Qm && (0, Am.jsx)(rm, {
            pile: Xm
          }), null !== Ym.front && (0, Am.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Ym.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Sm() {
      for (const {
          back: mm,
          front: xm
        }
        of Object.values(Zm))
        for (const Qm of null === xm ? [mm] : [mm, xm]) {
          const mm = new Image;
          mm.src = Qm, mm.decode().catch((mm => {
            console.error("[greenville] bag art failed to load", Qm, mm)
          }))
        }
    }

    function Tm(mm) {
      let {
        contents: xm,
        capacity: Qm
      } = mm;
      const am = [...xm].sort(((mm, xm) => {
        let [Qm] = mm, [am] = xm;
        return Qm.localeCompare(am)
      }));
      let Xm = 0;
      return (0, Am.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: am.map((mm => {
          let [xm, am] = mm;
          const Om = Math.min(1 - Xm, am / Qm),
            nm = (0, Am.jsx)(dm, {
              item: xm,
              below: Xm,
              share: Om
            }, xm);
          return Xm += Om, nm
        }))
      })
    }

    function rm(mm) {
      let {
        pile: xm
      } = mm;
      return (0, Am.jsx)(Am.Fragment, {
        children: xm.map(((mm, xm) => {
          const [Qm, am, Xm] = km[xm];
          return (0, Am.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Qm}%`,
              top: `${am}%`,
              rotate: `${Xm}deg`
            },
            children: (0, Am.jsx)(Dm.d, {
              itemName: mm,
              amount: 0
            })
          }, xm)
        }))
      })
    }
    const dm = (0, Xm.memo)((function(mm) {
      let {
        item: xm,
        below: Qm,
        share: am
      } = mm;
      return (0, Am.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Qm})`,
          height: `calc(var(--rise) * ${am} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((mm, Qm) => (0, Am.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Am.jsx)(Dm.d, {
            itemName: xm,
            amount: 0
          })
        }, Qm)))
      })
    }));
    var sm = Qm(63),
      Gm = Qm(16),
      fm = Qm(2659),
      hm = Qm(1469),
      Um = Qm(1929);
    const Nm = [{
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

    function wm(mm, xm) {
      const Qm = mm.getBoundingClientRect(),
        am = xm.left + xm.width / 2 - (Qm.left + Qm.width / 2);
      return mm.animate([{
        transform: `translate(${am}px, ${xm.bottom-Qm.bottom}px) scale(${xm.width/Qm.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Im(mm) {
      let {
        view: xm,
        bursting: Qm,
        leaving: am,
        bagRef: Om,
        cornerBag: nm,
        leftFrom: gm
      } = mm;
      const {
        t: Ym
      } = (0, hm.A)(), {
        isTouchScreen: cm
      } = (0, Gm.s)(["isTouchScreen"]), ym = (0, Xm.useRef)(null), em = (0, Xm.useRef)(Qm).current;
      return (0, Xm.useLayoutEffect)((() => {
        const mm = ym.current,
          xm = em || (0, Km.d)() ? null : wm(mm, nm.current.getBoundingClientRect());
        return () => {
          gm.current = mm.getBoundingClientRect(), null === xm || void 0 === xm || xm.cancel()
        }
      }), [em, nm, gm]), (0, Xm.useLayoutEffect)((() => {
        if (!Qm || (0, Km.d)()) return;
        const mm = Om.current.animate(Nm, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          mm.cancel()
        }
      }), [Qm, Om]), (0, sm.createPortal)((0, Am.jsxs)("div", {
        className: bm()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === xm.bag,
          Bursting: Qm,
          Leaving: am
        }),
        role: "status",
        children: [(0, Am.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Ym("basket" === xm.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Am.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Am.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Am.jsx)("div", {
            ref: ym,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Am.jsx)(om, {
              ref: Om,
              bag: xm.bag,
              contents: xm.contents,
              pile: xm.pile,
              capacity: xm.capacity,
              full: !Qm
            })
          })]
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === xm.bag && Ym("greenvilleGame:basketReturnClerk"), "rucksack" === xm.bag && cm && Ym("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === xm.bag && !cm && (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)(fm.d, {
              noaAction: "SpecialAction2"
            }), Ym("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), (0, Um.g)())
    }
    var Em = Qm(2695),
      Bm = Qm(66222);
    const pm = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let lm = 1;

    function Mm(mm) {
      let {
        x: xm,
        y: Qm
      } = mm;
      return {
        x: Math.min(Math.max(xm, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Qm, 32), window.innerHeight - 32)
      }
    }

    function im(mm) {
      let {
        unload: xm,
        from: Qm
      } = mm;
      const am = (0, um.b)(),
        [Om, nm] = (0, Xm.useState)([]),
        [gm, Ym] = (0, Xm.useState)([]),
        cm = (0, Xm.useRef)(null),
        ym = (0, Xm.useRef)(null === xm || void 0 === xm ? void 0 : xm.token);
      (0, Xm.useLayoutEffect)((() => {
        if (null !== xm && xm.token !== ym.current && (ym.current = xm.token, !am && !(0, Km.d)())) {
          const mm = function(mm, xm) {
            const Qm = Math.max(1, Math.min(4, Math.floor(14 / mm.items.length))),
              am = [];
            for (const [Om, nm] of mm.items) {
              const mm = Math.min(nm, Qm);
              for (let xm = 0; xm < mm; xm++) am.push({
                item: Om,
                gain: xm === mm - 1 ? nm : null
              })
            }
            const Xm = {
              x: xm.left + xm.width / 2,
              y: xm.top + .55 * xm.height
            };
            return am.map(((mm, Qm) => {
              let {
                item: Om,
                gain: nm
              } = mm;
              const gm = (240 * (Qm + .5) / am.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Ym = xm.height * (.6 + .35 * Math.random());
              return {
                id: lm++,
                item: Om,
                order: Qm,
                from: Xm,
                burstTo: Mm({
                  x: Xm.x + Math.cos(gm) * Ym,
                  y: Xm.y + Math.sin(gm) * Ym
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: nm
              }
            }))
          }(xm, Qm.current.getBoundingClientRect());
          nm((xm => [...xm, ...mm]))
        }
      }), [xm]), (0, Xm.useEffect)((() => () => {
        var mm;
        null === (mm = cm.current) || void 0 === mm || mm.cancel()
      }), []);
      const em = (0, Xm.useCallback)(((mm, xm) => {
          var Qm;
          null !== xm && void 0 !== xm && xm.slot && (null === (Qm = cm.current) || void 0 === Qm || Qm.cancel(), cm.current = xm.element.animate(pm, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== xm && null !== mm.gain) {
            const Qm = xm.element.getBoundingClientRect(),
              am = {
                id: mm.id,
                item: mm.item,
                count: mm.gain,
                at: {
                  x: Qm.left + Qm.width / 2,
                  y: Qm.top
                }
              };
            Ym((mm => [...mm, am]))
          }
          nm((xm => xm.filter((xm => xm.id !== mm.id))))
        }), []),
        Fm = (0, Xm.useCallback)((mm => {
          Ym((xm => xm.filter((xm => xm.id !== mm))))
        }), []);
      return (0, sm.createPortal)((0, Am.jsxs)(Am.Fragment, {
        children: [Om.map((mm => (0, Am.jsx)(jm, {
          flight: mm,
          onLanded: em
        }, mm.id))), gm.map((mm => (0, Am.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: mm.at.x,
            top: mm.at.y
          },
          onAnimationEnd: () => {
            Fm(mm.id)
          },
          children: ["+", mm.count, (0, Am.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Am.jsx)(Dm.d, {
              itemName: mm.item,
              amount: 0
            })
          })]
        }, mm.id)))]
      }), (0, Um.g)())
    }

    function Wm(mm, xm, Qm) {
      let {
        x: am,
        y: Xm
      } = mm;
      return `translate(${am}px, ${Xm}px) scale(${xm}) rotate(${Qm}deg)`
    }

    function jm(mm) {
      let {
        flight: xm,
        onLanded: Qm
      } = mm;
      const am = (0, Xm.useRef)(null);
      return (0, Xm.useEffect)((() => {
        const {
          from: mm,
          burstTo: Xm,
          spinDeg: Om,
          order: nm
        } = xm, gm = am.current, Ym = gm.animate([{
          transform: Wm(mm, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Wm(Xm, 1.3, Om),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * nm,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let cm = null;
        return Ym.onfinish = () => {
          const mm = function(mm) {
            const xm = Em.gameBridge.latest("hotbar").items.findIndex((xm => (null === xm || void 0 === xm ? void 0 : xm.name) === mm)),
              Qm = -1 === xm ? null : (0, Bm.d)(xm);
            if (null !== Qm) return {
              element: Qm,
              slot: !0
            };
            const am = document.querySelector(".HotBar");
            return null === am ? null : {
              element: am,
              slot: !1
            }
          }(xm.item);
          if (null === mm) return void Qm(xm, null);
          const am = mm.element.getBoundingClientRect();
          cm = gm.animate([{
            transform: Wm(Xm, 1.3, Om),
            easing: "ease-out"
          }, {
            transform: Wm({
              x: Xm.x,
              y: Xm.y - 24
            }, 1.4, 1.1 * Om),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Wm({
              x: am.left + am.width / 2,
              y: am.top + am.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * nm,
            fill: "both"
          }), cm.onfinish = () => {
            Qm(xm, mm)
          }
        }, () => {
          Ym.onfinish = null, Ym.cancel(), null !== cm && (cm.onfinish = null, cm.cancel())
        }
      }), [xm, Qm]), (0, Am.jsx)("div", {
        ref: am,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Am.jsx)(Dm.d, {
          itemName: xm.item,
          amount: 0
        })
      })
    }
    const qm = 1800,
      zm = [{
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
      Lm = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Cm = 1;

    function Rm(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(ym, null), (0, Xm.useEffect)(Sm, []);
      const Qm = xm.getView();
      return null === Qm ? null : (0, Am.jsx)(Vm.c, {
        placement: "bottomLeft",
        children: (0, Am.jsx)(Hm, {
          view: Qm
        })
      })
    }

    function Hm(mm) {
      let {
        view: xm
      } = mm;
      const Qm = (0, um.b)(),
        [am, Om] = (0, Xm.useState)([]),
        nm = (0, Xm.useRef)(null),
        gm = (0, Xm.useRef)(null),
        Ym = (0, Xm.useRef)(null),
        cm = (0, Xm.useRef)(null),
        ym = (0, Xm.useRef)([]),
        em = (0, Xm.useRef)({
          arrival: xm.arrival,
          showToken: xm.showToken
        }),
        {
          arrival: Fm,
          showToken: Vm,
          unload: Pm
        } = xm,
        tm = null !== Pm && Pm.bursting;
      (0, Xm.useLayoutEffect)((() => {
        var mm;
        if (Vm !== em.current.showToken) Om([]);
        else if (null !== Fm && Fm.token !== (null === (mm = em.current.arrival) || void 0 === mm ? void 0 : mm.token) && !(0, Km.d)()) {
          const mm = {
            id: Cm++,
            item: Fm.item,
            fromShards: Fm.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Om((xm => xm.length < 6 ? [...xm, mm] : xm))
        }
        em.current = {
          arrival: Fm,
          showToken: Vm
        }
      }), [Fm, Vm]), (0, Xm.useEffect)((() => () => {
        for (const mm of ym.current) mm.cancel()
      }), []);
      const Jm = (0, Xm.useCallback)((() => {
          for (const mm of ym.current) mm.cancel();
          ym.current = [nm.current.animate(zm, {
            duration: 300,
            easing: "ease-out"
          }), cm.current.animate(Lm, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Zm = (0, Xm.useCallback)((mm => {
          Om((xm => xm.filter((xm => xm.id !== mm)))), Jm()
        }), [Jm]),
        km = xm.total - am.length,
        Sm = km >= xm.capacity,
        Tm = function(mm) {
          const [xm, Qm] = (0, Xm.useState)(null);
          return (0, Xm.useLayoutEffect)((() => {
            if (!mm) return void Qm(null);
            Qm("shown");
            const xm = window.setTimeout((() => {
                Qm("leaving")
              }), qm),
              am = window.setTimeout((() => {
                Qm(null)
              }), 2050);
            return () => {
              window.clearTimeout(xm), window.clearTimeout(am)
            }
          }), [mm]), xm
        }("basket" === xm.bag && Sm),
        rm = !Qm && ("basket" === xm.bag ? null !== Tm : Sm || tm);
      (0, Xm.useLayoutEffect)((() => {
        const mm = Ym.current;
        if (rm || null === mm) return;
        if (Ym.current = null, (0, Km.d)()) return;
        const xm = wm(nm.current, mm);
        return () => {
          xm.cancel()
        }
      }), [rm]);
      const dm = xm.contents.map((mm => {
          let [Qm, Xm, Om] = mm;
          const nm = am.filter((mm => mm.item === Qm)),
            gm = nm.some((mm => mm.fromShards));
          return [Qm, Xm - nm.length, gm ? xm.shardsPerItem : Om]
        })),
        sm = dm.filter((mm => {
          let [, xm, Qm] = mm;
          return xm > 0 || Qm > 0
        })).reverse().slice(0, 4);
      return (0, Am.jsxs)("div", {
        className: bm()("GreenvilleBackpack", {
          Basket: "basket" === xm.bag,
          Away: rm
        }),
        children: [(0, Am.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Am.jsx)("span", {
            ref: cm,
            className: bm()("GreenvilleBackpackTotal", {
              Full: Sm
            }),
            children: km
          }), (0, Am.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", xm.capacity]
          })]
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Am.jsx)(om, {
            ref: nm,
            bag: xm.bag,
            contents: dm,
            pile: xm.pile.slice(0, xm.pile.length - am.length),
            capacity: xm.capacity,
            full: Sm,
            children: am.map((mm => (0, Am.jsx)(xx, {
              drop: mm,
              onLanded: Zm
            }, mm.id)))
          }), rm && (0, Am.jsx)(Im, {
            view: xm,
            bursting: tm,
            leaving: "leaving" === Tm,
            bagRef: gm,
            cornerBag: nm,
            leftFrom: Ym
          }), (0, Am.jsx)(im, {
            unload: Pm,
            from: rm ? gm : nm
          }), (0, Am.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: sm.length > 0 && (0, Am.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: sm.map((mm => {
                let [Qm, am, Xm] = mm;
                return (0, Am.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Am.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Am.jsx)(Dm.d, {
                      itemName: Qm,
                      amount: 0
                    })
                  }), am > 0 && (0, Am.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", am]
                  }), Xm > 0 && (0, Am.jsx)(mx, {
                    shards: Xm,
                    shardsPerItem: xm.shardsPerItem
                  })]
                }, Qm)
              }))
            })
          })]
        })]
      })
    }

    function mx(mm) {
      let {
        shards: xm,
        shardsPerItem: Qm
      } = mm;
      return (0, Am.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Qm
        }, ((mm, Qm) => (0, Am.jsx)("span", {
          className: bm()("GreenvilleBackpackShard", {
            Filled: Qm < xm
          })
        }, Qm)))
      })
    }

    function xx(mm) {
      let {
        drop: xm,
        onLanded: Qm
      } = mm;
      const am = (0, Xm.useRef)(null);
      return (0, Xm.useLayoutEffect)((() => {
        const {
          driftEm: mm,
          spinDeg: Xm
        } = xm, Om = am.current.animate([{
          transform: `translate(${mm}em, -3.2em) rotate(${Xm}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*mm}em, -2.4em) rotate(${.7*Xm}deg) scale(1.1)`,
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
        return Om.onfinish = () => {
          Qm(xm.id)
        }, () => {
          Om.onfinish = null, Om.cancel()
        }
      }), [xm, Qm]), (0, Am.jsx)("div", {
        ref: am,
        className: "GreenvilleBackpackFalling",
        children: (0, Am.jsx)(Dm.d, {
          itemName: xm.item,
          amount: 0
        })
      })
    }
    var Qx = Qm(10667),
      ax = Qm(5067),
      Xx = Qm(1523),
      Ox = Qm(5530);
    const nx = "gold",
      gx = "Gold Coin";

    function Yx() {
      var mm, xm;
      return null !== (mm = null === (xm = (0, ax.j)("currencyAmounts")) || void 0 === xm ? void 0 : xm[nx].amount) && void 0 !== mm ? mm : 0
    }
    const vx = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      cx = [{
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
    let Kx = 1;

    function yx(mm) {
      var xm;
      let {
        sounds: Qm
      } = mm;
      const am = null === (xm = (0, ax.j)("currencyAmounts")) || void 0 === xm ? void 0 : xm[nx];
      return !am || am.hidden ? null : (0, Am.jsx)(ex, {
        gold: am.amount,
        sounds: Qm
      })
    }

    function ex(mm) {
      let {
        gold: xm,
        sounds: Qm
      } = mm;
      const am = (0, um.b)(),
        [Om, nm] = (0, Xm.useState)([]),
        gm = (0, Xm.useRef)(null),
        Ym = (0, Xm.useRef)(null),
        cm = (0, Xm.useRef)(null),
        ym = (0, Xm.useRef)(null),
        em = (0, Xm.useRef)(xm);
      (0, Xm.useLayoutEffect)((() => {
        const mm = xm - em.current;
        if (em.current = xm, !(mm <= 0) && (Qm.onGain(), !am && !(0, Km.d)())) {
          const xm = function(mm) {
            const xm = Math.max(1, Math.min(8, Math.floor(mm))),
              Qm = Math.floor(mm / xm),
              am = [];
            for (let Xm = 0; Xm < xm; Xm++) {
              const Om = -Math.PI / 2 + (1 === xm ? 0 : 2.4 * (Xm / (xm - 1) - .5)) + .3 * (Math.random() - .5),
                nm = 40 + 35 * Math.random();
              am.push({
                id: Kx++,
                burst: {
                  x: Math.cos(Om) * nm,
                  y: Math.sin(Om) * nm
                },
                gold: Xm === xm - 1 ? mm - Qm * (xm - 1) : Qm,
                delayMs: 45 * Xm,
                step: Xm,
                steps: xm
              })
            }
            return am
          }(mm);
          nm((mm => [...mm, ...xm.slice(0, Math.max(0, 24 - mm.length))]))
        }
      }), [xm]), (0, Xm.useEffect)((() => () => {
        var mm;
        null === (mm = cm.current) || void 0 === mm || mm.cancel()
      }), []), (0, Xm.useLayoutEffect)((() => () => {
        Ox.e.setInFlight(nx, 0)
      }), []);
      const Fm = (0, Xm.useCallback)(((mm, xm) => {
          ym.current = xm, Qm.onCoinLanded(mm.step, mm.steps), nm((xm => xm.filter((xm => {
            let {
              id: Qm
            } = xm;
            return Qm !== mm.id
          }))))
        }), [Qm]),
        bm = Om.length,
        Vm = (0, Xm.useRef)(bm);
      (0, Xm.useEffect)((() => {
        var mm, xm;
        bm < Vm.current && (null === (mm = cm.current) || void 0 === mm || mm.cancel(), cm.current = (null !== (xm = ym.current) && void 0 !== xm ? xm : gm.current).animate(0 === bm ? cx : vx, {
          duration: 0 === bm ? 380 : 160,
          easing: "ease-out"
        }));
        Vm.current = bm
      }), [bm]);
      const Pm = Om.reduce(((mm, xm) => mm + xm.gold), 0);
      return (0, Xm.useLayoutEffect)((() => {
        Ox.e.setInFlight(nx, Pm)
      }), [Pm]), (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(Xx.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, Am.jsxs)("div", {
            ref: gm,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Am.jsx)("span", {
              ref: Ym,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Am.jsx)(Dm.d, {
                itemName: gx,
                amount: 0
              })
            }), (0, Am.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Qx.f)(Math.max(0, xm - Pm))
            })]
          })
        }), (0, sm.createPortal)(Om.map((mm => (0, Am.jsx)(Fx, {
          coin: mm,
          target: Ym,
          onLanded: Fm
        }, mm.id))), (0, Um.g)())]
      })
    }

    function Fx(mm) {
      let {
        coin: xm,
        target: Qm,
        onLanded: am
      } = mm;
      const Om = (0, Xm.useRef)(null),
        [nm] = (0, Xm.useState)((() => Ox.e.getLanding(nx))),
        [gm, Ym] = (0, Xm.useState)(null !== nm);
      return (0, Xm.useEffect)((() => {
        const mm = (null !== nm && void 0 !== nm ? nm : Qm.current).getBoundingClientRect(),
          {
            burst: Xm
          } = xm,
          gm = window.innerWidth / 2,
          cm = window.innerHeight / 2,
          Km = mm.left + mm.width / 2,
          ym = mm.top + mm.height / 2,
          em = Om.current.animate([{
            transform: `translate(${gm}px, ${cm}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${gm+.7*Xm.x}px, ${cm+.7*Xm.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${gm+Xm.x}px, ${cm+Xm.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${gm+Xm.x}px, ${cm+Xm.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Km}px, ${ym}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: xm.delayMs,
            fill: "both"
          });
        let Fm = em;
        Fm.onfinish = () => {
          am(xm, nm)
        };
        const bm = Ox.e.subscribe((() => {
          var mm;
          if (null === nm || Fm !== em || Ox.e.hasLanding(nx, nm)) return;
          const Xm = Qm.current.getBoundingClientRect();
          em.commitStyles(), Fm = Om.current.animate([{
            transform: `translate(${Xm.left+Xm.width/2}px, ${Xm.top+Xm.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + xm.delayMs - Number(null !== (mm = em.currentTime) && void 0 !== mm ? mm : 0)),
            easing: "ease-in",
            fill: "both"
          }), Fm.onfinish = () => {
            am(xm, null)
          }, em.onfinish = null, em.cancel(), Ym(!1)
        }));
        return () => {
          bm(), Fm.onfinish = null, Fm.cancel()
        }
      }), [xm, Qm, nm, am]), (0, Am.jsx)("div", {
        ref: Om,
        className: bm()("GreenvilleGoldCoin", {
          IntoMenu: gm
        }),
        children: (0, Am.jsx)(Dm.d, {
          itemName: gx,
          amount: 0
        })
      })
    }
    var bx = Qm(45703);
    class Vx {
      constructor(mm) {
        this.onTimedOut = mm, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.e;
        this.timer ??= setTimeout(this.onTimeout, mm)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Dx {
      constructor(mm, xm) {
        this.send = mm, this.onAnswersTimedOut = xm, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const mm = performance.now();
          for (; this.unanswered.length > 0 && mm - this.unanswered[0].sentAtMs >= bx.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Vx(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((mm => {
          let {
            request: xm
          } = mm;
          return xm
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(mm) {
        const xm = this.nextId++;
        this.unanswered.push({
          request: mm,
          id: xm,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(mm, xm)
      }
      takeAnswer(mm) {
        const xm = this.unanswered.findIndex((xm => xm.id === mm));
        if (-1 === xm) return null;
        const {
          request: Qm
        } = this.unanswered[xm];
        return this.unanswered.splice(0, xm + 1), this.waitForOldest(), Qm
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + bx.e - performance.now()))
      }
    }
    class ux {
      constructor(mm, xm, Qm) {
        this.confirmed = mm, this.send = xm, this.onAnswersTimedOut = Qm, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Vx(this.onAnswerTimeout)
      }
      confirm(mm) {
        this.confirmed = mm
      }
      getLastPending() {
        var mm, xm;
        return null !== (mm = this.held) && void 0 !== mm ? mm : null === (xm = this.sent) || void 0 === xm ? void 0 : xm.wF
      }
      getLatest() {
        var mm;
        return null !== (mm = this.getLastPending()) && void 0 !== mm ? mm : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(mm) {
        void 0 === this.sent ? this.sendPick(mm) : this.held = mm
      }
      takeAnswer(mm, xm) {
        var Qm;
        this.confirmed = xm, mm === (null === (Qm = this.sent) || void 0 === Qm ? void 0 : Qm.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(mm) {
        this.sent = {
          wF: mm,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(mm, this.sent.id)
      }
      sendHeld() {
        const mm = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== mm && mm !== this.confirmed && (this.sendPick(mm), !0)
      }
    }
    class Px {
      constructor(mm, xm, Qm) {
        this.closed = mm, this.LK = xm, this.menu = Qm, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = mm
      }
      getView() {
        return this.view
      }
      show(mm) {
        this.set(mm), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(mm) {
        this.view = mm, this.LK(mm)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const tx = "greenvilleDepotView",
      Jx = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Ax extends Px {
      constructor(mm, xm, Qm) {
        super(Jx, mm, xm), this.picks = void 0, this.select = mm => {
          this.set({
            ...this.getView(),
            selected: mm
          })
        }, this.wF = mm => {
          const xm = this.getView();
          mm !== xm.picked && (this.picks.push(mm), this.set({
            ...xm,
            picked: mm,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const mm = this.getView();
          mm.open && this.set({
            ...mm,
            picked: this.picks.getLatest()
          })
        }, this.picks = new ux(0, Qm, this.onAnswersTimedOut)
      }
      Dy(mm) {
        if ("openDepot" === mm[0]) {
          const xm = mm[4];
          null !== xm && this.picks.takeAnswer(xm, mm[2]);
          const Qm = this.getView();
          if (null !== xm && !Qm.open) return;
          this.picks.confirm(mm[2]);
          const am = this.picks.getLatest(),
            Xm = !Qm.open;
          this.show({
            open: !0,
            explosives: mm[1],
            picked: am,
            selected: Xm ? am : Qm.selected,
            level: mm[3],
            line: Xm ? "demolitionDepotIntro" : Qm.line
          })
        } else "closeDepot" !== mm[0] && "hide" !== mm[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Zx = Qm(1835),
      kx = Qm(1934),
      ox = Qm(39771),
      Sx = Qm(6955),
      Tx = Qm(2653),
      rx = Qm(7663);

    function dx(mm) {
      var xm;
      let {
        item: Qm,
        className: am
      } = mm;
      return (0, Am.jsx)(Tx.b, {
        className: am,
        text: null !== (xm = (0, ox.displayNameOf)((0, Sx.e)(Qm))) && void 0 !== xm ? xm : Qm
      })
    }

    function sx(mm) {
      let {
        item: xm
      } = mm;
      return (0, Am.jsx)(Dm.d, {
        itemName: xm,
        amount: 0
      })
    }

    function Gx(mm) {
      let {
        open: xm,
        onDismiss: Qm,
        title: am,
        className: Xm,
        headerExtra: Om,
        tabs: nm,
        status: gm,
        children: Ym
      } = mm;
      const cm = `${Xm}Title`;
      return (0, Am.jsx)(rx.e, {
        show: xm,
        close: Qm,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Am.jsxs)("section", {
          className: bm()("GreenvilleBoard", Xm),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": cm,
          children: [(0, Am.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Am.jsx)("h2", {
              id: cm,
              className: "VisuallyHidden",
              children: am
            }), Om, (0, Am.jsx)(kx.h, {
              onClick: Qm
            })]
          }), nm, (0, Am.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: Ym
          }), gm && (0, Am.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: gm.speaker
            }), gm.line]
          })]
        })
      })
    }

    function fx(mm) {
      let {
        tabs: xm,
        selected: Qm,
        onSelect: am
      } = mm;
      return (0, Am.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: xm.map((mm => {
          const xm = mm.id === Qm;
          return (0, Am.jsxs)("button", {
            type: "button",
            className: bm()("GreenvilleBoardTab", {
              Selected: xm
            }),
            "aria-pressed": xm,
            "data-pad-tab": !0,
            "data-pad-selected": xm ? "true" : void 0,
            onClick: () => {
              am(mm.id)
            },
            children: [mm.label, mm.badge]
          }, mm.id)
        }))
      })
    }

    function hx(mm) {
      let {
        className: xm,
        roomy: Qm = !1,
        children: am
      } = mm;
      return (0, Am.jsx)("div", {
        className: bm()("GreenvilleBoardTiles", xm, {
          Roomy: Qm
        }),
        style: Qm ? {
          "--tile-columns": (Om = Xm.Children.count(am), Om <= 3 ? Om : Math.min(4, Math.ceil(Om / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: am
      });
      var Om
    }

    function Ux(mm) {
      let {
        icon: xm,
        name: Qm,
        selected: am,
        locked: Xm = !1,
        className: Om,
        onSelect: nm,
        children: gm
      } = mm;
      return (0, Am.jsxs)("button", {
        type: "button",
        className: bm()("GreenvilleBoardTile", Om, {
          Selected: am,
          Locked: Xm
        }),
        "aria-pressed": am,
        "data-pad-default-focus": am || void 0,
        onClick: nm,
        children: [(0, Am.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: xm
        }), (0, Am.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Qm
        }), gm]
      })
    }

    function Nx(mm) {
      let {
        icon: xm,
        name: Qm,
        badges: am,
        children: Xm
      } = mm;
      return (0, Am.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Am.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Am.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: xm
            })
          }), (0, Am.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Am.jsx)("h3", {
              children: Qm
            }), am && (0, Am.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: am
            })]
          })]
        }), Xm]
      })
    }

    function wx(mm) {
      let {
        level: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return (0, Am.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Am.jsx)(Zx.d, {
          name: "lock"
        }), Qm("greenvilleGame:boardLevelBadge", {
          level: xm
        })]
      })
    }

    function Ix() {
      const {
        t: mm
      } = (0, hm.A)();
      return (0, Am.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: mm("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Ex(mm) {
      let {
        line: xm,
        picked: Qm,
        level: am
      } = mm;
      const Xm = xm[3];
      return (0, Am.jsxs)(Am.Fragment, {
        children: [Qm && (0, Am.jsx)(Ix, {}), Xm > am && (0, Am.jsx)(wx, {
          level: Xm
        })]
      })
    }

    function Bx(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Xm = xm.selected, Om = xm.explosives[Xm], [nm, gm, Ym, cm, Km] = Om, ym = Xm === xm.picked, em = cm > xm.level;
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(sx, {
          item: nm
        }),
        name: am(`greenvilleGame:${gm}`),
        badges: em && (0, Am.jsx)(wx, {
          level: cm
        }),
        children: [(0, Am.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: am(`greenvilleGame:${Ym}`)
        }), (0, Am.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: am("greenvilleGame:demolitionDepotMaxLive", {
            count: Km
          })
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ym && (0, Am.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: am("greenvilleGame:demolitionDepotPicked")
          }), !ym && (0, Am.jsx)(kx.f, {
            disabled: em,
            onClick: () => {
              Qm.wF(Xm)
            },
            children: am("greenvilleGame:demolitionDepotLoad")
          }), em && (0, Am.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: am("greenvilleGame:demolitionDepotLocked", {
              level: cm
            })
          })]
        })]
      })
    }

    function px(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Pm.h)(tx, xm.getView()),
        {
          t: am
        } = (0, hm.A)();
      return 0 === Qm.explosives.length ? null : (0, Am.jsxs)(Gx, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Am.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: am("greenvilleGame:demolitionDepotLevel", {
            level: Qm.level
          })
        }),
        status: {
          speaker: am("greenvilleGame:demolitionGrubnikName"),
          line: am(`greenvilleGame:${Qm.line}`)
        },
        children: [(0, Am.jsx)(hx, {
          roomy: !0,
          children: Qm.explosives.map(((mm, Xm) => {
            const [Om, nm, gm, Ym, cm] = mm;
            return (0, Am.jsxs)(Ux, {
              icon: (0, Am.jsx)(sx, {
                item: Om
              }),
              name: am(`greenvilleGame:${nm}`),
              selected: Xm === Qm.selected,
              locked: Ym > Qm.level,
              className: bm()("GreenvilleDepotCrate", {
                Picked: Xm === Qm.picked
              }),
              onSelect: () => {
                xm.select(Xm)
              },
              children: [(0, Am.jsx)(Ex, {
                line: mm,
                picked: Xm === Qm.picked,
                level: Qm.level
              }), (0, Am.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: am("greenvilleGame:demolitionDepotMaxLive", {
                  count: cm
                })
              }), (0, Am.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: am(`greenvilleGame:${gm}`)
              })]
            }, Om)
          }))
        }), (0, Am.jsx)(Bx, {
          view: Qm,
          controller: xm
        })]
      })
    }
    const lx = "greenvilleGarageView",
      Mx = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class ix extends Px {
      constructor(mm, xm, Qm) {
        super(Mx, mm, xm), this.picks = void 0, this.select = mm => {
          this.set({
            ...this.getView(),
            selected: mm
          })
        }, this.wF = mm => {
          mm !== this.picks.getLastPending() && (this.picks.push(mm), this.set({
            ...this.getView(),
            out: mm,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const mm = this.getView();
          mm.open && this.set({
            ...mm,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new ux(null, Qm, this.onAnswersTimedOut)
      }
      Dy(mm) {
        if ("open" === mm[0]) {
          var xm;
          const Qm = mm[3];
          null !== Qm && this.picks.takeAnswer(Qm, mm[2]);
          const am = this.getView();
          if (null !== Qm && !am.open) return;
          this.picks.confirm(mm[2]);
          const Xm = mm[1],
            Om = this.picks.getLatest(),
            nm = !am.open;
          this.show({
            open: !0,
            cars: Xm,
            out: Om,
            awaiting: !this.picks.isEmpty(),
            selected: nm ? null !== (xm = null !== Om && void 0 !== Om ? Om : Xm[0]) && void 0 !== xm ? xm : null : am.selected,
            line: nm ? "dealershipGarageIntro" : am.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Wx() {
      const {
        t: mm
      } = (0, hm.A)();
      return (0, Am.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: mm("greenvilleGame:dealershipGarageOut")
      })
    }

    function jx(mm) {
      let {
        car: xm,
        out: Qm,
        awaiting: am,
        controller: Xm
      } = mm;
      const {
        t: Om
      } = (0, hm.A)();
      return (0, Am.jsx)(Nx, {
        icon: (0, Am.jsx)(sx, {
          item: xm
        }),
        name: (0, Am.jsx)(dx, {
          item: xm
        }),
        children: (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Qm && (0, Am.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Om("greenvilleGame:dealershipGarageOut")
          }), (0, Am.jsx)(kx.f, {
            disabled: Qm && am,
            onClick: () => {
              Xm.wF(xm)
            },
            children: Om(Qm ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function qx(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Pm.h)(lx, xm.getView()),
        {
          t: am
        } = (0, hm.A)(),
        Xm = 0 === Qm.cars.length;
      return (0, Am.jsxs)(Gx, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: am("greenvilleGame:dealershipDelName"),
          line: am(Xm ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Qm.line}`)
        },
        children: [!Xm && (0, Am.jsx)(hx, {
          roomy: !0,
          children: Qm.cars.map((mm => {
            const am = mm === Qm.out;
            return (0, Am.jsx)(Ux, {
              icon: (0, Am.jsx)(sx, {
                item: mm
              }),
              name: (0, Am.jsx)(dx, {
                item: mm
              }),
              selected: mm === Qm.selected,
              className: bm()("GreenvilleGarageBay", {
                Out: am
              }),
              onSelect: () => {
                xm.select(mm)
              },
              children: am && (0, Am.jsx)(Wx, {})
            }, mm)
          }))
        }), null !== Qm.selected && (0, Am.jsx)(jx, {
          car: Qm.selected,
          out: Qm.selected === Qm.out,
          awaiting: Qm.awaiting,
          controller: xm
        })]
      })
    }
    const zx = {
        kind: "intro"
      },
      Lx = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: zx
      };

    function Cx(mm) {
      let [xm, Qm, am, Xm, Om, nm] = mm;
      return {
        slot: xm,
        titleKey: Qm,
        items: am,
        exp: Xm,
        gold: Om,
        accepted: nm,
        ready: am.every((mm => {
          let [, xm, Qm] = mm;
          return Qm >= xm
        }))
      }
    }

    function Rx(mm, xm) {
      return "sell" === xm.action ? function(mm, xm) {
        const Qm = mm.sellLines.map((mm => {
          const [Qm, , am] = mm;
          return null !== xm && xm !== Qm ? mm : [Qm, 0, am]
        }));
        return {
          ...mm,
          sellLines: Qm
        }
      }(mm, xm.item) : "accept" === xm.action ? function(mm, xm) {
        var Qm;
        const am = mm.orders[xm];
        return {
          ...mm,
          tracked: null !== (Qm = mm.tracked) && void 0 !== Qm ? Qm : xm,
          orders: mm.orders.map((mm => mm === am ? {
            ...mm,
            accepted: !0
          } : mm)),
          sellLines: mm.sellLines.map((mm => {
            const [xm, Qm, Xm] = mm, Om = am.items.find((mm => {
              let [Qm] = mm;
              return Qm === xm
            }));
            return void 0 === Om ? mm : [xm, Math.max(0, Qm - Om[1]), Xm]
          }))
        }
      }(mm, xm.slot) : "track" === xm.action ? {
        ...mm,
        tracked: xm.slot
      } : {
        ...mm,
        delivering: [...mm.delivering, xm.slot]
      }
    }
    const Hx = "greenvilleLumberMillView",
      mQ = "greenvilleLumberTrackerView";
    class xQ extends Px {
      constructor(mm, xm, Qm, am) {
        super(Lx, mm, Qm), this.publishTracker = xm, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = zx, this.selectTab = mm => {
          this.tab = mm, this.set({
            ...this.getView(),
            tab: mm
          })
        }, this.selectOrder = mm => {
          this.selectedSlot = mm, this.set({
            ...this.getView(),
            selectedSlot: mm
          })
        }, this.selectWood = mm => {
          this.selectedWood = mm, this.set({
            ...this.getView(),
            selectedWood: mm
          })
        }, this.accept = mm => {
          this.findOrder(mm).accepted || this.queue({
            action: "accept",
            slot: mm
          })
        }, this.track = mm => {
          this.getView().tracked !== mm && this.findOrder(mm).accepted && this.queue({
            action: "track",
            slot: mm
          })
        }, this.deliver = mm => {
          const xm = this.findOrder(mm);
          xm.accepted && xm.ready && !this.getView().delivering.includes(mm) && this.queue({
            action: "deliver",
            slot: mm
          })
        }, this.sell = mm => {
          this.getView().sellLines.some((xm => {
            let [Qm, am] = xm;
            return am > 0 && (null === mm || mm === Qm)
          })) && this.queue({
            action: "sell",
            item: mm
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Dx(((mm, xm) => {
          am(function(mm, xm) {
            return "sell" === mm.action ? {
              lumberAction: "sell",
              lumberSellItem: mm.item,
              greenvilleLumberRequestId: xm
            } : {
              lumberAction: mm.action,
              lumberSlot: mm.slot,
              greenvilleLumberRequestId: xm
            }
          }(mm, xm))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Dy(mm) {
        if ("open" === mm[0]) {
          const Qm = mm[5],
            am = null === Qm ? null : this.commands.takeAnswer(Qm),
            Xm = !this.getView().open;
          if (null !== Qm && Xm) return;
          if (Xm) this.onReopened(mm);
          else if (null !== am) {
            var xm;
            this.line = null !== (xm = function(mm, xm, Qm) {
              if ("deliver" === mm.action) {
                const [, am] = xm[1][mm.slot];
                return Qm[1][mm.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: am
                }
              }
              if ("sell" !== mm.action) return null;
              let am = 0;
              return xm[3].forEach(((xm, Xm) => {
                let [Om, nm] = xm;
                null !== mm.item && mm.item !== Om || (am += Math.max(0, nm - Qm[3][Xm][1]))
              })), am > 0 ? {
                kind: "bought",
                count: am
              } : null
            }(am, this.board, mm)) && void 0 !== xm ? xm : this.line
          }
          this.board = mm, this.show(this.getBoardView())
        } else "close" === mm[0] ? this.close() : (this.tracker = null === mm[1] ? null : Cx(mm[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(mm) {
        return this.getView().orders.find((xm => xm.slot === mm))
      }
      onReopened(mm) {
        let [, xm, , Qm] = mm;
        const am = xm.map(Cx).find((mm => mm.accepted && mm.ready)),
          Xm = Qm.findIndex((mm => {
            let [, xm] = mm;
            return xm > 0
          }));
        void 0 === am && -1 !== Xm || (this.tab = "orders"), void 0 !== am && (this.selectedSlot = am.slot), -1 === Xm || this.selectedWood < Qm.length && Qm[this.selectedWood][1] > 0 || (this.selectedWood = Xm), this.line = zx
      }
      getBoardView() {
        const [, mm, xm, Qm, am] = this.board;
        let Xm = {
          open: !0,
          orders: mm.map(Cx),
          tracked: xm,
          sellLines: Qm,
          level: am,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Om of this.commands.getPending()) Xm = Rx(Xm, Om);
        return Xm
      }
      queue(mm) {
        this.commands.push(mm), this.set(this.getBoardView())
      }
    }
    var QQ = Qm(1809),
      aQ = Qm(2762);

    function XQ(mm) {
      let {
        amount: xm,
        fullAmount: Qm = xm,
        item: am = gx,
        held: Xm,
        inTile: Om = !1,
        iconRef: nm
      } = mm;
      return (0, Am.jsx)(QQ.g, {
        delayShow: 200,
        hoverOnly: Om,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Am.jsx)(OQ, {
          item: am,
          amount: xm,
          held: Xm
        }),
        children: (0, Am.jsxs)("span", {
          className: bm()("GreenvilleBoardChip", {
            Short: void 0 !== Xm && Xm < xm
          }),
          children: [(0, Am.jsx)("span", {
            ref: nm,
            className: "GreenvilleBoardChipIcon",
            children: (0, Am.jsx)(sx, {
              item: am
            })
          }), Qm > xm && (0, Am.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Qm.toLocaleString()
          }), xm.toLocaleString()]
        })
      })
    }

    function OQ(mm) {
      let {
        item: xm,
        amount: Qm,
        held: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), Om = (0, aQ.h)("itemInfo", (mm => mm[xm]));
      return (0, Am.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Am.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Am.jsx)(sx, {
              item: xm
            })
          }), (0, Am.jsx)(dx, {
            item: xm,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Om || void 0 === Om ? void 0 : Om.description) && (0, Am.jsx)(Tx.b, {
          text: Om.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== am && (0, Am.jsxs)("div", {
          className: bm()("GreenvilleChipTooltipHeld", {
            Short: am < Qm
          }),
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Xm("greenvilleGame:boardYouHave")
          }), (0, Am.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: am.toLocaleString()
            }), ` / ${Qm.toLocaleString()}`]
          }), (0, Am.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Am.jsx)("span", {
              style: {
                width: (Qm > 0 ? 100 * Math.min(1, am / Qm) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function nQ(mm) {
      let {
        children: xm
      } = mm;
      const Qm = (0, Xm.useRef)(null);
      (0, Ox.i)(nx, Qm);
      const am = (0, Ox.l)(nx, Yx());
      return (0, Am.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [xm, (0, Am.jsx)(XQ, {
          amount: am,
          iconRef: Qm
        })]
      })
    }

    function gQ(mm, xm, Qm) {
      const am = (0, Xm.useRef)({
          slot: mm,
          accepted: xm
        }),
        Om = (0, Xm.useRef)(-1 / 0);
      return (0, Xm.useLayoutEffect)((() => {
        am.current.slot === mm && am.current.accepted && !xm && (Om.current = performance.now()), am.current = {
          slot: mm,
          accepted: xm
        }
      }), [mm, xm]), () => {
        performance.now() - Om.current >= 500 && Qm(mm)
      }
    }
    const YQ = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function vQ(mm, xm) {
      return mm.accepted ? mm.ready ? "Ready" : mm.slot === xm ? "Tracking" : "Accepted" : "New"
    }

    function cQ(mm) {
      let {
        state: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return (0, Am.jsx)("span", {
        className: bm()("GreenvilleBoardBadge GreenvilleLumberState", xm, {
          Muted: "Accepted" === xm
        }),
        children: Qm(`greenvilleGame:${YQ[xm]}`)
      })
    }

    function KQ(mm) {
      let {
        order: xm
      } = mm;
      return (0, Am.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: xm.items.map((mm => {
          let [xm, Qm, am] = mm;
          const Xm = am >= Qm;
          return (0, Am.jsxs)("span", {
            className: bm()("GreenvilleLumberNeed", {
              Met: Xm
            }),
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Am.jsx)(sx, {
                item: xm
              })
            }), (0, Am.jsx)(dx, {
              item: xm,
              className: "GreenvilleLumberNeedName"
            }), (0, Am.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(am, Qm).toLocaleString(), "/", Qm.toLocaleString()]
            }), (0, Am.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Xm && "\u2713"
            })]
          }, xm)
        }))
      })
    }

    function yQ(mm) {
      let {
        order: xm,
        inTile: Qm = !1
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Am.jsx)(XQ, {
          amount: xm.gold,
          inTile: Qm
        }), (0, Am.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: am("greenvilleGame:boardExpGain", {
            exp: xm.exp
          })
        })]
      })
    }

    function eQ(mm) {
      let {
        view: xm,
        order: Qm,
        controller: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), {
        slot: Om,
        items: nm,
        accepted: gm,
        ready: Ym
      } = Qm, cm = gQ(Om, gm, am.accept), Km = nm.reduce(((mm, xm) => {
        let [, Qm, am] = xm;
        return mm + Math.max(0, Qm - am)
      }), 0);
      return (0, Am.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!gm && (0, Am.jsx)(kx.f, {
          onClick: cm,
          children: Xm("greenvilleGame:lumberBoardAccept")
        }), gm && (0, Am.jsx)(kx.l, {
          disabled: !Ym,
          loading: xm.delivering.includes(Om),
          onClick: () => {
            am.deliver(Om)
          },
          children: Xm("greenvilleGame:lumberBoardDeliver")
        }), gm && !Ym && (0, Am.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Xm("greenvilleGame:lumberBoardDeliverMissing", {
            count: Km
          })
        }), gm && Om !== xm.tracked && (0, Am.jsx)(kx._, {
          onClick: () => {
            am.track(Om)
          },
          children: Xm("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function FQ(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Xm = xm.orders[xm.selectedSlot], Om = vQ(Xm, xm.tracked), nm = Xm.accepted && Xm.slot === xm.tracked;
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(sx, {
          item: Xm.items[0][0]
        }),
        name: am(`greenvilleGame:${Xm.titleKey}`),
        badges: (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsx)(cQ, {
            state: Om
          }), nm && "Ready" === Om && (0, Am.jsx)(cQ, {
            state: "Tracking"
          })]
        }),
        children: [(0, Am.jsx)(KQ, {
          order: Xm
        }), (0, Am.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:lumberBoardReward")
            }), (0, Am.jsx)("dd", {
              children: (0, Am.jsx)(yQ, {
                order: Xm
              })
            })]
          })
        }), (0, Am.jsx)(eQ, {
          view: xm,
          order: Xm,
          controller: Qm
        })]
      })
    }

    function bQ(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(hx, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: xm.orders.map((mm => {
            const Xm = vQ(mm, xm.tracked);
            return (0, Am.jsxs)(Ux, {
              icon: (0, Am.jsx)(sx, {
                item: mm.items[0][0]
              }),
              name: am(`greenvilleGame:${mm.titleKey}`),
              selected: mm.slot === xm.selectedSlot,
              className: bm()("GreenvilleLumberTicket", Xm),
              onSelect: () => {
                Qm.selectOrder(mm.slot)
              },
              children: [(0, Am.jsx)(cQ, {
                state: Xm
              }), (0, Am.jsx)(KQ, {
                order: mm
              }), (0, Am.jsx)(yQ, {
                order: mm,
                inTile: !0
              })]
            }, mm.slot)
          }))
        }), (0, Am.jsx)(FQ, {
          view: xm,
          controller: Qm
        })]
      })
    }

    function VQ(mm) {
      let {
        item: xm
      } = mm;
      return (0, Am.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Am.jsx)(sx, {
          item: xm
        })
      })
    }

    function DQ(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), [Xm, Om, nm] = xm.sellLines[xm.selectedWood], gm = function(mm, xm) {
        let Qm = 0,
          am = 0;
        for (const Xm of mm.orders)
          if (Xm.accepted)
            for (const [mm, Om, nm] of Xm.items) mm === xm && (Qm += Om, am = nm);
        return Math.min(Qm, am)
      }(xm, Xm), Ym = xm.sellLines.some((mm => {
        let [, xm] = mm;
        return xm > 0
      }));
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(VQ, {
          item: Xm
        }),
        name: (0, Am.jsx)(dx, {
          item: Xm
        }),
        badges: Om > 0 && (0, Am.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: am("greenvilleGame:lumberBoardSellHeld", {
            count: Om
          })
        }),
        children: [(0, Am.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:boardYouHave")
            }), (0, Am.jsx)("dd", {
              children: (gm + Om).toLocaleString()
            })]
          }), (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:lumberBoardSellKept")
            }), (0, Am.jsx)("dd", {
              children: gm.toLocaleString()
            })]
          }), (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:lumberBoardSellSpare")
            }), (0, Am.jsx)("dd", {
              className: bm()("GreenvilleLumberSpare", {
                None: 0 === Om
              }),
              children: Om.toLocaleString()
            })]
          }), (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:lumberBoardSellEach")
            }), (0, Am.jsx)("dd", {
              children: (0, Am.jsx)(XQ, {
                amount: nm
              })
            })]
          })]
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Am.jsxs)(kx.l, {
            disabled: 0 === Om,
            onClick: () => {
              Qm.sell(Xm)
            },
            children: [Om > 0 && am("greenvilleGame:lumberBoardSell", {
              count: Om
            }), 0 === Om && am(gm > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Am.jsx)(kx.f, {
            disabled: !Ym,
            onClick: () => {
              Qm.sell(null)
            },
            children: am("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function uQ(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(hx, {
          className: "GreenvilleLumberWoodPile",
          children: xm.sellLines.map(((mm, Xm) => {
            let [Om, nm, gm] = mm;
            return (0, Am.jsxs)(Ux, {
              icon: (0, Am.jsx)(VQ, {
                item: Om
              }),
              name: (0, Am.jsx)(dx, {
                item: Om
              }),
              selected: Xm === xm.selectedWood,
              className: bm()("GreenvilleLumberWood", {
                Spare: nm > 0
              }),
              onSelect: () => {
                Qm.selectWood(Xm)
              },
              children: [nm > 0 && (0, Am.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: am("greenvilleGame:lumberBoardSellHeld", {
                  count: nm
                })
              }), (0, Am.jsx)(XQ, {
                amount: gm,
                inTile: !0
              })]
            }, Om)
          }))
        }), (0, Am.jsx)(DQ, {
          view: xm,
          controller: Qm
        })]
      })
    }

    function PQ(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Pm.h)(Hx, xm.getView()),
        {
          t: am
        } = (0, hm.A)(),
        Xm = function(mm) {
          const {
            t: xm
          } = (0, hm.A)();
          return "delivered" === mm.kind ? xm("greenvilleGame:lumberTimbertoothThanks", {
            order: xm(`greenvilleGame:${mm.titleKey}`)
          }) : "bought" === mm.kind ? xm("greenvilleGame:lumberTimbertoothBought", {
            count: mm.count
          }) : xm("greenvilleGame:lumberBoardIntro")
        }(Qm.line);
      if (0 === Qm.orders.length) return null;
      const Om = Qm.orders.filter((mm => mm.accepted && mm.ready)).length,
        nm = Qm.sellLines.reduce(((mm, xm) => {
          let [, Qm] = xm;
          return mm + Qm
        }), 0);
      return (0, Am.jsxs)(Gx, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Am.jsx)(nQ, {
          children: (0, Am.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: am("greenvilleGame:lumberBoardLevel", {
              level: Qm.level
            })
          })
        }),
        tabs: (0, Am.jsx)(fx, {
          tabs: [{
            id: "orders",
            label: am("greenvilleGame:lumberBoardOrders"),
            badge: Om > 0 && (0, Am.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: am("greenvilleGame:lumberBoardReadyCount", {
                count: Om
              })
            })
          }, {
            id: "sell",
            label: am("greenvilleGame:lumberBoardSellHeading"),
            badge: nm > 0 && (0, Am.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: am("greenvilleGame:lumberBoardSellHeld", {
                count: nm
              })
            })
          }],
          selected: Qm.tab,
          onSelect: xm.selectTab
        }),
        status: {
          speaker: am("greenvilleGame:lumberTimbertoothName"),
          line: Xm
        },
        children: ["orders" === Qm.tab && (0, Am.jsx)(bQ, {
          view: Qm,
          controller: xm
        }), "sell" === Qm.tab && (0, Am.jsx)(uQ, {
          view: Qm,
          controller: xm
        })]
      })
    }

    function tQ(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(mQ, null);
      const {
        t: Qm
      } = (0, hm.A)(), am = xm.getTracker();
      return null === am ? null : (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Am.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qm(`greenvilleGame:${am.titleKey}`)
        }), (0, Am.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: am.items.map((mm => {
            let [xm, Qm, am] = mm;
            return (0, Am.jsxs)("li", {
              className: bm()("GreenvilleTrackerRow", {
                Done: am >= Qm
              }),
              children: [(0, Am.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Am.jsx)(Dm.d, {
                  itemName: xm,
                  amount: 0
                })
              }), (0, Am.jsx)(dx, {
                item: xm,
                className: "GreenvilleTrackerLabel"
              }), (0, Am.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(am, Qm), "/", Qm]
              })]
            }, xm)
          }))
        }), am.ready && (0, Am.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qm("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const JQ = "greenvilleOreBuyerView",
      AQ = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class ZQ extends Px {
      constructor(mm, xm, Qm) {
        super(AQ, mm, xm), this.sales = void 0, this.serverLines = [], this.select = mm => {
          this.set({
            ...this.getView(),
            selected: mm
          })
        }, this.sell = mm => {
          this.getView().lines.some((xm => {
            let [Qm, , , am] = xm;
            return am > 0 && (null === mm || mm === Qm)
          })) && (this.sales.push(mm), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const mm = this.getView();
          mm.open && this.set({
            ...mm,
            lines: this.getLines()
          })
        }, this.sales = new Dx(Qm, this.onAnswersTimedOut)
      }
      Dy(mm) {
        if ("close" !== mm[0]) {
          const [, xm, Qm] = mm, am = "open" === mm[0] ? mm[3] : null;
          null !== am && this.sales.takeAnswer(am);
          const Xm = this.getView();
          if ((null !== am || "refresh" === mm[0]) && !Xm.open) return;
          this.serverLines = xm;
          const Om = xm.findIndex((mm => mm[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Xm.open ? Xm.selected : Math.max(0, Om),
            level: Qm
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const mm = this.sales.getPending();
        return this.serverLines.map((xm => {
          const [Qm, am, Xm, , Om] = xm;
          return mm.some((mm => null === mm || mm === Qm)) ? [Qm, am, Xm, 0, Om] : xm
        }))
      }
    }

    function kQ(mm) {
      let {
        line: xm,
        level: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), [, , Xm, Om, nm] = xm;
      return (0, Am.jsxs)(Am.Fragment, {
        children: [Om > 0 && (0, Am.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: am("greenvilleGame:oreBuyerHeld", {
            count: Om
          })
        }), Xm > Qm && (0, Am.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Am.jsx)(Zx.d, {
            name: "lock"
          }), am("greenvilleGame:boardLevelBadge", {
            level: Xm
          })]
        }), Xm <= Qm && nm && (0, Am.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: am("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function oQ(mm) {
      let {
        line: xm
      } = mm;
      return (0, Am.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Am.jsx)(sx, {
          item: xm[0]
        })
      })
    }

    function SQ(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Xm = xm.lines[xm.selected], [Om, nm, gm, Ym, cm] = Xm, Km = gm > xm.level, ym = xm.lines.some((mm => mm[3] > 0));
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(oQ, {
          line: Xm
        }),
        name: (0, Am.jsx)(dx, {
          item: Om
        }),
        badges: (0, Am.jsx)(kQ, {
          line: Xm,
          level: xm.level
        }),
        children: [(0, Am.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:boardYouHave")
            }), (0, Am.jsx)("dd", {
              className: bm()("GreenvilleOreHeld", {
                None: 0 === Ym
              }),
              children: Ym.toLocaleString()
            })]
          }), (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:oreBuyerPriceEach")
            }), (0, Am.jsx)("dd", {
              children: (0, Am.jsx)(XQ, {
                amount: nm
              })
            })]
          })]
        }), cm && (0, Am.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: am("greenvilleGame:oreBuyerLegendary")
        }), Km && (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: am("greenvilleGame:oreBuyerLocked", {
              level: gm
            })
          }), (0, Am.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: am("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Am.jsxs)(kx.l, {
            disabled: 0 === Ym,
            onClick: () => {
              Qm.sell(Om)
            },
            children: [Ym > 0 && am("greenvilleGame:oreBuyerSell", {
              count: Ym
            }), 0 === Ym && am("greenvilleGame:oreBuyerSellNone")]
          }), (0, Am.jsx)(kx.f, {
            disabled: !ym,
            onClick: () => {
              Qm.sell(null)
            },
            children: am("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function TQ(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Pm.h)(JQ, xm.getView()),
        {
          t: am
        } = (0, hm.A)();
      return 0 === Qm.lines.length ? null : (0, Am.jsxs)(Gx, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Am.jsx)(nQ, {
          children: (0, Am.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: am("greenvilleGame:oreBuyerLevel", {
              level: Qm.level
            })
          })
        }),
        status: {
          speaker: am("greenvilleGame:oreBuyerName"),
          line: am("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Am.jsx)(hx, {
          roomy: !0,
          children: Qm.lines.map(((mm, am) => {
            const [Xm, Om, nm, gm, Ym] = mm;
            return (0, Am.jsxs)(Ux, {
              icon: (0, Am.jsx)(oQ, {
                line: mm
              }),
              name: (0, Am.jsx)(dx, {
                item: Xm
              }),
              selected: am === Qm.selected,
              locked: nm > Qm.level && 0 === gm,
              className: bm()("GreenvilleOreTile", {
                Legendary: Ym
              }),
              onSelect: () => {
                xm.select(am)
              },
              children: [(0, Am.jsx)(kQ, {
                line: mm,
                level: Qm.level
              }), (0, Am.jsx)(XQ, {
                amount: Om,
                inTile: !0
              })]
            }, Xm)
          }))
        }), (0, Am.jsx)(SQ, {
          view: Qm,
          controller: xm
        })]
      })
    }
    const rQ = {
      kind: "greet"
    };

    function dQ(mm) {
      return mm.every((mm => {
        let [, , xm, Qm] = mm;
        return Qm >= xm
      }))
    }

    function sQ(mm) {
      let [xm, Qm, am, Xm, Om, nm] = mm;
      return {
        slot: xm,
        nameKey: Qm,
        needs: am,
        exp: Xm,
        gold: Om,
        accepted: nm,
        ready: dQ(am)
      }
    }

    function GQ(mm, xm) {
      let [, , Qm, am] = mm;
      return xm ? Qm : Qm - am
    }

    function fQ(mm, xm) {
      let [Qm, am] = mm;
      return Qm === xm.item && null !== am === xm.golden
    }

    function hQ(mm, xm) {
      return (xm.golden ? mm.goldenLines : mm.sellLines).find((mm => fQ(mm, xm)))
    }

    function UQ(mm, xm) {
      return "sell" === xm.action ? IQ(function(mm, xm, Qm) {
        const am = mm => {
          if (null !== xm && !fQ(mm, xm)) return mm;
          const [am, Xm, Om, nm, gm] = mm;
          return [am, Xm, Om - GQ(mm, Qm), Qm ? 0 : nm, gm]
        };
        return {
          ...mm,
          sellLines: mm.sellLines.map(am),
          goldenLines: NQ(mm.goldenLines.map(am))
        }
      }(mm, xm.kind, xm.all)) : "accept" === xm.action ? function(mm, xm) {
        var Qm;
        const {
          needs: am
        } = mm.orders[xm], Xm = mm => {
          const [xm, Qm, Xm, Om, nm] = mm, gm = wQ(am, mm);
          return gm ? [xm, Qm, Xm, Math.min(Xm, Om + gm[2]), nm] : mm
        };
        return {
          ...mm,
          tracked: null !== (Qm = mm.tracked) && void 0 !== Qm ? Qm : xm,
          orders: mm.orders.map((mm => mm.slot === xm ? {
            ...mm,
            accepted: !0
          } : mm)),
          sellLines: mm.sellLines.map(Xm),
          goldenLines: mm.goldenLines.map(Xm)
        }
      }(mm, xm.slot) : "track" === xm.action ? {
        ...mm,
        tracked: xm.slot
      } : IQ(function(mm, xm) {
        const {
          needs: Qm
        } = mm.orders[xm], am = mm => {
          const [xm, am, Xm, Om, nm] = mm, gm = wQ(Qm, mm);
          return gm ? [xm, am, Xm - gm[2], Om - gm[2], nm] : mm
        };
        return {
          ...mm,
          sellLines: mm.sellLines.map(am),
          goldenLines: NQ(mm.goldenLines.map(am)),
          delivering: [...mm.delivering, xm]
        }
      }(mm, xm.slot))
    }

    function NQ(mm) {
      return mm.filter((mm => {
        let [, , xm] = mm;
        return xm > 0
      }))
    }

    function wQ(mm, xm) {
      let [Qm, am] = xm;
      return mm.find((mm => {
        let [xm, Xm] = mm;
        return xm === Qm && Xm === am
      }))
    }

    function IQ(mm) {
      const xm = (xm, Qm) => {
          const am = (null === Qm ? mm.sellLines : mm.goldenLines).find((mm => {
            let [Qm] = mm;
            return Qm === xm
          }));
          return am ? am[2] : 0
        },
        Qm = mm.orders.map((Qm => {
          if (mm.delivering.includes(Qm.slot)) return Qm;
          const am = Qm.needs.map((mm => {
            let [Qm, am, Xm] = mm;
            return [Qm, am, Xm, xm(Qm, am)]
          }));
          return {
            ...Qm,
            needs: am,
            ready: dQ(am)
          }
        }));
      return {
        ...mm,
        orders: Qm
      }
    }

    function EQ(mm) {
      let [, , , xm, Qm] = mm;
      return [...xm, ...Qm].reduce(((mm, xm) => {
        let [, , Qm] = xm;
        return mm + Qm
      }), 0)
    }
    const BQ = "greenvilleFarmBoardView",
      pQ = "greenvilleFarmTrackerView",
      lQ = {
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
        line: rQ
      };
    class MQ extends Px {
      constructor(mm, xm, Qm, am) {
        super(lQ, mm, Qm), this.publishTracker = xm, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = rQ, this.selectTab = mm => {
          this.tab = mm, this.set(this.getBoardView())
        }, this.selectOrder = mm => {
          this.selectedOrder = mm, this.set(this.getBoardView())
        }, this.selectProduce = mm => {
          this.selectedProduce = mm, this.set(this.getBoardView())
        }, this.accept = mm => {
          this.getView().orders[mm].accepted || this.queue({
            action: "accept",
            slot: mm
          })
        }, this.track = mm => {
          const xm = this.getView();
          xm.tracked !== mm && xm.orders[mm].accepted && this.queue({
            action: "track",
            slot: mm
          })
        }, this.deliver = mm => {
          const xm = this.getView(),
            Qm = xm.orders[mm];
          Qm.accepted && Qm.ready && !xm.delivering.includes(mm) && this.queue({
            action: "deliver",
            slot: mm
          })
        }, this.sell = (mm, xm) => {
          this.queueSale({
            item: mm,
            golden: xm
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Dx(((mm, xm) => {
          am(function(mm, xm) {
            return "sell" !== mm.action ? {
              farmAction: mm.action,
              farmSlot: mm.slot,
              greenvilleFarmRequestId: xm
            } : mm.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: xm
            } : null === mm.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: xm
            } : {
              farmAction: mm.kind.golden ? "sellGolden" : "sell",
              farmSellItem: mm.kind.item,
              greenvilleFarmRequestId: xm
            }
          }(mm, xm))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Dy(mm) {
        if ("open" === mm[0]) {
          const Qm = mm[7],
            am = null === Qm ? null : this.commands.takeAnswer(Qm),
            Xm = !this.getView().open;
          if (null !== Qm && Xm) return;
          const Om = this.board;
          if (this.board = mm, Xm) this.onReopened();
          else if (null !== am) {
            var xm;
            this.line = null !== (xm = function(mm, xm, Qm) {
              const am = Qm[6] - xm[6];
              if (am <= 0) return null;
              if ("deliver" === mm.action) return {
                kind: "delivered",
                nameKey: xm[1][mm.slot][1],
                gold: am
              };
              const Xm = EQ(xm) - EQ(Qm);
              return "sell" === mm.action && Xm > 0 ? {
                kind: "sold",
                count: Xm,
                gold: am
              } : null
            }(am, Om, mm)) && void 0 !== xm ? xm : this.line
          }
          this.show(this.settleView())
        } else "close" === mm[0] ? this.close() : (this.tracker = null === mm[1] ? null : sQ(mm[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = rQ;
        const mm = this.toView(this.board).orders.find((mm => mm.accepted && mm.ready));
        mm && (this.tab = "orders", this.selectedOrder = mm.slot)
      }
      queueSale(mm, xm) {
        const {
          sellLines: Qm,
          goldenLines: am
        } = this.getView();
        [...Qm, ...am].some((Qm => GQ(Qm, xm) > 0 && (null === mm || fQ(Qm, mm)))) && this.queue({
          action: "sell",
          kind: mm,
          all: xm
        })
      }
      toView(mm) {
        let [, xm, Qm, am, Xm, Om] = mm;
        return {
          open: !0,
          orders: xm.map(sQ),
          tracked: Qm,
          sellLines: am,
          goldenLines: Xm,
          level: Om,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let mm = this.toView(this.board);
        for (const xm of this.commands.getPending()) mm = UQ(mm, xm);
        return {
          ...mm,
          selectedProduce: this.pickProduce(mm)
        }
      }
      settleView() {
        const mm = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = mm.selectedProduce), mm
      }
      pickProduce(mm) {
        var xm, Qm;
        const am = this.selectedProduce;
        if (am && hQ(mm, am)) return am;
        if (am) return {
          item: am.item,
          golden: !1
        };
        const [Xm, Om] = null !== (xm = null !== (Qm = mm.goldenLines[0]) && void 0 !== Qm ? Qm : mm.sellLines.find((mm => {
          let [, , xm] = mm;
          return xm > 0
        }))) && void 0 !== xm ? xm : mm.sellLines[0];
        return {
          item: Xm,
          golden: null !== Om
        }
      }
      queue(mm) {
        this.commands.push(mm), this.set(this.getBoardView())
      }
    }
    var iQ = Qm(1955);

    function WQ() {
      const mm = (0, Xm.useRef)(null);
      return (0, iQ.c)(mm), (0, Am.jsx)("span", {
        ref: mm,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function jQ(mm) {
      let {
        item: xm,
        golden: Qm
      } = mm;
      return (0, Am.jsx)("span", {
        className: bm()("GreenvilleFarmProduce", {
          Golden: Qm
        }),
        children: (0, Am.jsx)(sx, {
          item: xm
        })
      })
    }

    function qQ(mm) {
      let {
        item: xm,
        goldenNameKey: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return null !== Qm ? (0, Am.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: am(Qm)
      }) : (0, Am.jsx)(dx, {
        item: xm
      })
    }
    const zQ = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function LQ(mm, xm) {
      return mm.accepted ? mm.ready ? "Ready" : xm ? "Tracking" : "Accepted" : "New"
    }

    function CQ(mm) {
      return mm.needs.some((mm => {
        let [, xm] = mm;
        return null !== xm
      }))
    }

    function RQ(mm) {
      let {
        order: xm
      } = mm;
      const [Qm, am] = xm.needs[0];
      return (0, Am.jsx)(jQ, {
        item: Qm,
        golden: null !== am
      })
    }

    function HQ(mm) {
      let {
        state: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return (0, Am.jsx)("span", {
        className: bm()("GreenvilleBoardBadge GreenvilleFarmState", xm),
        children: Qm(zQ[xm])
      })
    }

    function ma(mm) {
      let {
        needs: xm
      } = mm;
      return (0, Am.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: xm.map((mm => {
          let [xm, Qm, am, Xm] = mm;
          const Om = Xm >= am;
          return (0, Am.jsxs)("span", {
            className: bm()("GreenvilleFarmNeed", {
              Met: Om,
              Golden: null !== Qm
            }),
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Am.jsx)(jQ, {
                item: xm,
                golden: null !== Qm
              })
            }), (0, Am.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Am.jsx)(qQ, {
                item: xm,
                goldenNameKey: Qm
              })
            }), (0, Am.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Om && "\u2713 ", Math.min(Xm, am), "/", am]
            })]
          }, `${xm}|${Qm}`)
        }))
      })
    }

    function xa(mm) {
      let {
        order: xm,
        inTile: Qm = !1
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Am.jsx)(XQ, {
          amount: xm.gold,
          inTile: Qm
        }), (0, Am.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: am("greenvilleGame:boardExpGain", {
            exp: xm.exp
          })
        })]
      })
    }

    function Qa(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Xm = xm.orders[xm.selectedOrder], {
        slot: Om,
        nameKey: nm,
        needs: gm,
        accepted: Ym,
        ready: cm
      } = Xm, Km = Om === xm.tracked, ym = gQ(Om, Ym, Qm.accept), em = gm.reduce(((mm, xm) => {
        let [, , Qm, am] = xm;
        return mm + Math.max(0, Qm - am)
      }), 0);
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(RQ, {
          order: Xm
        }),
        name: am(nm),
        badges: (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsx)(HQ, {
            state: LQ(Xm, Km)
          }), CQ(Xm) && (0, Am.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: am("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Am.jsx)(ma, {
          needs: gm
        }), (0, Am.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:farmBoardReward")
            }), (0, Am.jsx)("dd", {
              children: (0, Am.jsx)(xa, {
                order: Xm
              })
            })]
          })
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Ym && (0, Am.jsx)(kx.f, {
            onClick: ym,
            children: am("greenvilleGame:farmOrderAccept")
          }), Ym && Km && (0, Am.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Am.jsx)(Zx.d, {
              name: "crosshairs"
            }), am("greenvilleGame:farmOrderTracking")]
          }), Ym && !Km && (0, Am.jsx)(kx._, {
            onClick: () => {
              Qm.track(Om)
            },
            children: am("greenvilleGame:farmOrderTrack")
          }), Ym && (0, Am.jsx)(kx.l, {
            disabled: !cm,
            loading: xm.delivering.includes(Om),
            onClick: () => {
              Qm.deliver(Om)
            },
            children: am("greenvilleGame:farmOrderDeliver")
          }), Ym && !cm && (0, Am.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: am("greenvilleGame:farmBoardMissing", {
              count: em
            })
          })]
        })]
      })
    }

    function aa(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(hx, {
          roomy: !0,
          children: xm.orders.map((mm => (0, Am.jsxs)(Ux, {
            icon: (0, Am.jsx)(RQ, {
              order: mm
            }),
            name: am(mm.nameKey),
            selected: mm.slot === xm.selectedOrder,
            className: bm()("GreenvilleFarmBasket", {
              WantsGolden: CQ(mm)
            }),
            onSelect: () => {
              Qm.selectOrder(mm.slot)
            },
            children: [(0, Am.jsx)(HQ, {
              state: LQ(mm, mm.slot === xm.tracked)
            }), (0, Am.jsx)(ma, {
              needs: mm.needs
            }), (0, Am.jsx)(xa, {
              order: mm,
              inTile: !0
            })]
          }, mm.slot)))
        }), (0, Am.jsx)(Qa, {
          view: xm,
          controller: Qm
        })]
      })
    }

    function Xa(mm) {
      let {
        line: xm,
        selected: Qm,
        onSelect: am
      } = mm;
      const [Xm, Om, nm, , gm] = xm, Ym = null !== Om;
      return (0, Am.jsxs)(Ux, {
        icon: (0, Am.jsx)(jQ, {
          item: Xm,
          golden: Ym
        }),
        name: (0, Am.jsx)(qQ, {
          item: Xm,
          goldenNameKey: Om
        }),
        selected: Qm,
        className: bm()("GreenvilleFarmCrate", {
          Golden: Ym,
          Empty: 0 === nm
        }),
        onSelect: am,
        children: [Ym && (0, Am.jsx)(WQ, {}), nm > 0 && (0, Am.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", nm]
        }), (0, Am.jsx)(XQ, {
          amount: gm,
          inTile: !0
        })]
      })
    }

    function Oa(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Xm = [...xm.sellLines, ...xm.goldenLines], Om = Xm.some((mm => GQ(mm, !1) > 0)), nm = Xm.some((mm => GQ(mm, !0) > 0));
      return (0, Am.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Am.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: am("greenvilleGame:farmBoardPrices")
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Am.jsx)(kx.f, {
            disabled: !Om,
            onClick: Qm.sellSpare,
            children: am("greenvilleGame:farmStallSellSurplus")
          }), (0, Am.jsx)(kx.T, {
            disabled: !nm,
            onClick: Qm.sellAll,
            children: am("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function na(mm) {
      let {
        line: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), [Xm, Om, nm, gm, Ym] = xm, cm = null !== Om, Km = GQ(xm, !1);
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(jQ, {
          item: Xm,
          golden: cm
        }),
        name: (0, Am.jsx)(qQ, {
          item: Xm,
          goldenNameKey: Om
        }),
        badges: cm && (0, Am.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: am("greenvilleGame:farmBoardGolden")
        }),
        children: [cm && (0, Am.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: am("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Am.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:boardYouHave")
            }), (0, Am.jsx)("dd", {
              children: nm
            })]
          }), gm > 0 && (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:farmBoardKept")
            }), (0, Am.jsx)("dd", {
              children: gm
            })]
          }), (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:farmBoardSpare")
            }), (0, Am.jsx)("dd", {
              children: Km
            })]
          }), (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: am("greenvilleGame:farmBoardPriceEach")
            }), (0, Am.jsx)("dd", {
              children: (0, Am.jsx)(XQ, {
                amount: Ym
              })
            })]
          })]
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Km > 0 && (0, Am.jsx)(kx.l, {
            onClick: () => {
              Qm.sell(Xm, cm)
            },
            children: am("greenvilleGame:farmBoardSell", {
              count: Km
            })
          }), 0 === nm && (0, Am.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: am("greenvilleGame:farmStallNothing")
          }), nm > 0 && 0 === Km && (0, Am.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: am("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function ga(mm) {
      let {
        view: xm,
        produce: Qm,
        controller: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), Om = mm => {
        const [xm, Xm] = mm;
        return (0, Am.jsx)(Xa, {
          line: mm,
          selected: fQ(mm, Qm),
          onSelect: () => {
            am.selectProduce({
              item: xm,
              golden: null !== Xm
            })
          }
        }, `${xm}|${null!==Xm}`)
      };
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsxs)(hx, {
          children: [(0, Am.jsx)(Oa, {
            view: xm,
            controller: am
          }), xm.goldenLines.length > 0 && (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Xm("greenvilleGame:farmBoardGoldenCrops")
            }), xm.goldenLines.map(Om), (0, Am.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), xm.sellLines.map(Om)]
        }), (0, Am.jsx)(na, {
          line: hQ(xm, Qm),
          controller: am
        })]
      })
    }

    function Ya(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Pm.h)(BQ, xm.getView()),
        {
          t: am
        } = (0, hm.A)(),
        Xm = function(mm) {
          const {
            t: xm
          } = (0, hm.A)();
          return "delivered" === mm.kind ? xm("greenvilleGame:tillieDelivered", {
            order: xm(mm.nameKey),
            gold: mm.gold
          }) : "sold" === mm.kind ? xm("greenvilleGame:tillieSold", {
            count: mm.count,
            gold: mm.gold
          }) : xm("greenvilleGame:tillieGreet")
        }(Qm.line),
        Om = Qm.selectedProduce;
      if (null === Om) return null;
      const nm = function(mm) {
        return mm.orders.filter((mm => mm.accepted && mm.ready)).length
      }(Qm);
      return (0, Am.jsxs)(Gx, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Am.jsx)(nQ, {
          children: (0, Am.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: am("greenvilleGame:farmBoardLevel", {
              level: Qm.level
            })
          })
        }),
        tabs: (0, Am.jsx)(fx, {
          tabs: [{
            id: "orders",
            label: am("greenvilleGame:farmBoardOrdersTab"),
            badge: nm > 0 && (0, Am.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: am("greenvilleGame:farmBoardReadyCount", {
                count: nm
              })
            })
          }, {
            id: "stall",
            label: am("greenvilleGame:farmBoardStallTab")
          }],
          selected: Qm.tab,
          onSelect: xm.selectTab
        }),
        status: {
          speaker: am("greenvilleGame:farmTillieName"),
          line: Xm
        },
        children: ["orders" === Qm.tab && (0, Am.jsx)(aa, {
          view: Qm,
          controller: xm
        }), "stall" === Qm.tab && (0, Am.jsx)(ga, {
          view: Qm,
          produce: Om,
          controller: xm
        })]
      })
    }
    var va = Qm(65942);

    function ca(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(pQ, null);
      const {
        t: Qm
      } = (0, hm.A)(), am = xm.getTracker();
      return null === am ? null : (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Am.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qm(am.nameKey)
        }), (0, Am.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: am.needs.map((mm => {
            let [xm, am, Xm, Om] = mm;
            return (0, Am.jsxs)("li", {
              className: bm()("GreenvilleTrackerRow", {
                Done: Om >= Xm,
                Golden: null !== am
              }),
              children: [(0, Am.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Am.jsx)(Dm.d, {
                  itemName: xm,
                  amount: 0
                })
              }), (0, Am.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === am ? (0, va.g)(Qm, xm) : Qm(am)
              }), (0, Am.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Om, Xm), "/", Xm]
              })]
            }, `${xm}|${am}`)
          }))
        }), am.ready && (0, Am.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qm("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Ka = "greenvillePlaceView",
      ya = "greenvilleMoodView";
    class ea {
      constructor(mm, xm) {
        this.publishPlace = mm, this.publishMood = xm, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Dy(mm) {
        const xm = performance.now();
        switch (mm[0]) {
          case "hudMood": {
            const [, Qm, am, Xm, Om, nm, gm] = mm;
            return this.mood = {
              energy: Qm,
              earningsPercent: am,
              breakEvenEnergy: Xm,
              restedEndsAt: Om > 0 ? xm + Om : 0,
              adBoosted: nm,
              luckPercent: gm
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [xm, Qm, am] = mm;
            this.place = {
              kind: xm,
              place: Qm,
              levels: am
            };
            break
          }
          case "hudJob": {
            const [xm, Qm, am, Xm, Om, nm, gm, Ym, cm] = mm;
            this.place = {
              kind: xm,
              place: Qm,
              job: am,
              level: Xm,
              expInto: Om,
              expNeeded: nm,
              status: null === gm ? null : Fa(gm),
              next: null === Ym ? null : {
                item: Ym[0],
                nameKey: Ym[1],
                level: Ym[2]
              },
              stats: cm.map((mm => {
                let [xm, Qm, am, Xm] = mm;
                return {
                  stat: xm,
                  value: Qm,
                  max: am,
                  boosted: Xm
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Qm, am, Xm, Om, nm, gm, Ym, cm, Km] = mm;
            this.place = {
              kind: Qm,
              houseName: am,
              ownerName: Xm,
              isOwner: Om,
              visitorsAllowed: nm,
              pvp: gm,
              parkour: Ym,
              runStartedAt: cm < 0 ? null : this.getRunStart(xm - cm),
              bestTimes: Km.map((mm => {
                let [xm, Qm] = mm;
                return {
                  playerName: xm,
                  seconds: Qm
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [xm, Qm, am] = mm;
            this.place = {
              kind: xm,
              eliminations: Qm,
              wins: am
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(mm) {
        var xm;
        const Qm = "hudHome" === (null === (xm = this.place) || void 0 === xm ? void 0 : xm.kind) ? this.place.runStartedAt : null;
        return null !== Qm && Math.abs(Qm - mm) < 500 ? Qm : mm
      }
    }

    function Fa(mm) {
      switch (mm[0]) {
        case "hudTier":
          return {
            kind: mm[0], tierKey: mm[1], locked: mm[2]
          };
        case "hudBay":
          return {
            kind: mm[0], materialKey: mm[1], objectKey: mm[2], percent: mm[3]
          };
        case "hudBayEmpty":
          return {
            kind: mm[0]
          };
        case "hudFarmTier":
          return {
            kind: mm[0], goldenPercent: mm[1]
          }
      }
    }
    var ba = Qm(7065),
      Va = Qm(1391),
      Da = Qm(1136),
      ua = Qm(7331),
      Pa = Qm(1513),
      ta = Qm(898);
    const Ja = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Aa = ta.g.vy,
      Za = 1e3 * Aa,
      ka = Aa,
      oa = ka + 2 * Aa,
      Sa = 4 * oa + ka;

    function Ta(mm, xm, Qm) {
      return xm >= mm.x0 && xm <= mm.x1 && Qm >= mm.z0 && Qm <= mm.z1
    }
    const ra = Ja.f,
      da = Object.fromEntries(Object.entries(Ja.e).map((mm => {
        let [xm, {
          name: Qm
        }] = mm;
        return [xm, Qm]
      })));

    function sa(mm, xm) {
      return [Za + ka + mm * oa, Za + ka + xm * oa]
    }

    function Ga() {
      const mm = [];
      ra.forEach(((xm, Qm) => {
        xm.forEach(((xm, am) => {
          if ("residential" !== xm.kind) return;
          const [Xm, Om] = sa(am, Qm);
          for (const [Qm, nm, gm] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) mm.push({
            chunk: [Xm / Aa + Qm, 0, Om / Aa + nm],
            facing: gm,
            neighbourhood: xm.name
          })
        }))
      }));
      const xm = Za + Sa / 2,
        Qm = mm => {
          let {
            chunk: Qm
          } = mm;
          return Math.hypot(Qm[0] * Aa + Aa / 2 - xm, Qm[2] * Aa + Aa / 2 - xm)
        };
      return mm.sort(((mm, xm) => Qm(mm) - Qm(xm)))
    }
    const fa = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ha = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Ua(mm, xm) {
      switch (xm) {
        case "quarry":
          return da.quarry;
        case "demolitionYard":
          return da.industry;
        case "marketStreet":
          return da.market;
        case "farm":
          return da.farm;
        case "lumberMill":
          return da.lumberMill;
        case "supermarket":
          return mm("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return mm(`greenvilleGame:${xm}`)
      }
    }

    function Na(mm) {
      let {
        controller: xm,
        children: Qm
      } = mm;
      (0, Pm.h)(Ka, null);
      const [am, Om] = (0, Xm.useState)(null), [nm, gm] = (0, Xm.useState)(null);
      (0, ba.t)(nm, ".RightElements"),
      function(mm) {
        const xm = (0, ua.d)(Vm.l),
          Qm = (0, Da.k)(Va.v);
        (0, Xm.useLayoutEffect)((() => {
          if (!mm || null === xm || !Qm) return;
          const am = new ResizeObserver((() => {
            mm.style.setProperty("--greenville-top-bar-below", `${Math.ceil(xm-mm.getBoundingClientRect().top)}px`)
          }));
          return am.observe(mm, {
            box: "border-box"
          }), () => {
            am.disconnect(), mm.style.removeProperty("--greenville-top-bar-below")
          }
        }), [mm, xm, Qm])
      }(am);
      const Ym = xm.getPlace(),
        cm = "hudTown" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) ? Ym : null;
      return (0, Am.jsx)(Vm.c, {
        placement: "topRight",
        children: (0, Am.jsx)("div", {
          ref: Om,
          className: "GreenvilleHudColumn",
          children: (0, Am.jsxs)("div", {
            ref: gm,
            className: "GreenvilleHudColumnStack",
            children: [Qm, cm && (0, Am.jsx)(Ia, {
              levels: cm.levels
            }), "hudJob" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) && (0, Am.jsx)(Ea, {
              job: Ym
            }), "hudHome" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) && Ym.bestTimes.length > 0 && (0, Am.jsx)(Ba, {
              home: Ym
            }), "hudSpleef" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) && (0, Am.jsx)(Xx.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, Am.jsx)(wa, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Ym.eliminations],
                  ["greenvilleGame:spleefWins", Ym.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function wa(mm) {
      let {
        rows: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return (0, Am.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: xm.map((mm => {
          let [xm, am] = mm;
          return (0, Am.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qm(xm)
            }), (0, Am.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Qx.f)(am)
            })]
          }, xm)
        }))
      })
    }

    function Ia(mm) {
      let {
        levels: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Am.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qm("greenvilleGame:jobs")
        }), (0, Am.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: am.map(((mm, am) => {
            const Xm = xm[am],
              Om = Qm(`greenvilleGame:${mm}`);
            return (0, Am.jsxs)("li", {
              className: bm()("GreenvilleJobsStripJob", {
                Max: Xm >= 50
              }),
              "aria-label": Qm("greenvilleGame:jobLevel", {
                job: Om,
                level: Xm
              }),
              children: [(0, Am.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Am.jsx)(Dm.d, {
                  itemName: fa[mm],
                  amount: 0
                })
              }), (0, Am.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Om
              }), (0, Am.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Qm("greenvilleGame:levelShort", {
                  level: Xm
                })
              })]
            }, mm)
          }))
        })]
      })
    }

    function Ea(mm) {
      let {
        job: {
          stats: xm,
          next: Qm
        }
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [xm.length > 0 && (0, Am.jsx)(Xx.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, Am.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: xm.map((mm => {
              let {
                stat: xm,
                value: Qm,
                max: Xm,
                boosted: Om
              } = mm;
              return (0, Am.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Am.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: am(ha[xm])
                }), (0, Am.jsxs)("span", {
                  className: bm()("GreenvilleTrackerValue", {
                    Boosted: Om
                  }),
                  children: [(0, Qx.f)(Qm), null !== Xm && `/${(0,Qx.f)(Xm)}`]
                })]
              }, xm)
            }))
          })
        }), null !== Qm && (0, Am.jsxs)(Xx.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: am("greenvilleGame:nextUnlock")
          }), (0, Am.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Am.jsx)(Dm.d, {
                itemName: Qm.item,
                amount: 0
              })
            }), (0, Am.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Am.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: am(Qm.nameKey)
              }), (0, Am.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: am("greenvilleGame:unlockAtLevel", {
                  level: Qm.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Ba(mm) {
      let {
        home: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, hm.A)(), Xm = (0, aQ.k)("hiddenPlayerNames");
      return (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Am.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Am.jsx)(Zx.d, {
            name: "trophy"
          }), Qm("greenvilleGame:parkourBestTimes")]
        }), (0, Am.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: xm.bestTimes.slice(0, 3).map(((mm, xm) => {
            let {
              playerName: Om,
              seconds: nm
            } = mm;
            return (0, Am.jsxs)("li", {
              className: bm()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === xm
              }),
              children: [(0, Am.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: xm + 1
              }), (0, Am.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Pa.h)(Om, Xm)
              }), (0, Am.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Qm("greenvilleGame:parkourTime", {
                  seconds: nm.toLocaleString(am.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${xm}|${Om}`)
          }))
        })]
      })
    }
    const pa = "greenvilleLevelUpsView";
    class la {
      constructor(mm) {
        this.publishReveals = mm, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = mm => {
          var xm, Qm;
          this.dispose(), this.heldAfterToken = null !== (xm = null === (Qm = this.reveals[0]) || void 0 === Qm ? void 0 : Qm.token) && void 0 !== xm ? xm : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), mm)
        }, this.celebrate = (mm, xm) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: mm,
            gold: xm,
            token: ++this.token
          }])
        }, this.revealed = mm => {
          this.setReveals(this.reveals.filter((xm => xm.token !== mm)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((mm => mm.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Dy(mm) {
        const [xm, Qm, am] = mm;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: xm,
          level: Qm,
          unlocks: am.map((mm => {
            let [xm, Qm, am] = mm;
            return {
              item: xm,
              nameKey: Qm,
              level: am
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(mm) {
        this.reveals = mm, this.publishReveals(this.getReveals())
      }
    }
    const Ma = [{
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
      ia = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Wa = Array.from({
        length: 16
      }, ((mm, xm) => ({
        "--angle": 360 * xm / 16 + xm % 3 * 7 + "deg",
        "--distance": 5 + xm % 4 * 1.2 + "rem",
        "--delay": xm % 5 * 30 + "ms"
      })));

    function ja(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(pa, null);
      const Qm = xm.getReveals();
      return 0 === Qm.length ? null : (0, sm.createPortal)((0, Am.jsx)(qa, {
        reveal: Qm[0],
        onDone: xm.revealed
      }, Qm[0].token), (0, Um.g)())
    }

    function qa(mm) {
      let {
        reveal: xm,
        onDone: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Om = (0, Xm.useRef)(null), nm = "levelUp" === xm.kind ? xm.unlocks : [], gm = 0 === nm.length ? 2600 : 4200;
      return (0, Xm.useLayoutEffect)((() => {
        const mm = document.querySelector(".GreenvilleTopBar");
        mm && Om.current.style.setProperty("--top-bar-bottom", `${mm.getBoundingClientRect().bottom}px`)
      }), []), (0, Xm.useEffect)((() => {
        const mm = Om.current.animate(Ma, {
          duration: gm,
          fill: "both"
        });
        return mm.onfinish = () => {
          Qm(xm.token)
        }, () => {
          mm.onfinish = null, mm.cancel()
        }
      }), [xm, gm, Qm]), (0, Am.jsxs)("div", {
        ref: Om,
        className: bm()("GreenvilleLevelUpReveal", {
          Plain: 0 === nm.length
        }),
        style: {
          "--reveal-ms": `${gm}ms`,
          "--unlock-count": nm.length
        },
        role: "status",
        children: [nm.length > 0 && (0, Am.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Am.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Am.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Am.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Am.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Wa.map(((mm, xm) => (0, Am.jsx)("span", {
                style: mm
              }, xm)))
            }), (0, Am.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: nm.map((mm => (0, Am.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Am.jsx)(Dm.d, {
                  itemName: mm.item,
                  amount: 0
                })
              }, `${mm.level}|${mm.nameKey}`)))
            })]
          })
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === xm.kind && (0, Am.jsx)(za, {
            levelUp: xm
          }), "celebration" === xm.kind && (0, Am.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: am(ia[xm.celebration], {
              gold: (0, Qx.f)(xm.gold)
            })
          })]
        })]
      })
    }

    function za(mm) {
      let {
        levelUp: {
          job: xm,
          level: Qm,
          unlocks: am
        }
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), Om = Xm(`greenvilleGame:${xm}`);
      return (0, Am.jsxs)(Am.Fragment, {
        children: [am.length > 0 && (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Xm("greenvilleGame:levelUpUnlockHeading", {
              job: Om,
              level: 1 === am.length ? am[0].level : Qm
            })
          }), (0, Am.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: am.map((mm => (0, Am.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Xm(mm.nameKey)
            }, `${mm.level}|${mm.nameKey}`)))
          })]
        }), 0 === am.length && (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Xm("greenvilleGame:levelUpHeading")
          }), (0, Am.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Xm("greenvilleGame:jobLevel", {
              job: Om,
              level: Qm
            })
          })]
        })]
      })
    }
    const La = "greenvilleMarketView";

    function Ca(mm) {
      return mm.map((mm => {
        let [xm, Qm, am, Xm, Om, nm] = mm;
        return {
          key: `${xm}|${Qm}|${am}|${Xm}|${Om}`,
          icon: xm,
          target: [Qm, am, Xm],
          item: Om,
          label: nm
        }
      }))
    }

    function Ra(mm, xm) {
      return xm > 0 ? mm + xm : 0
    }
    class Ha {
      constructor(mm) {
        this.LK = mm, this.view = null
      }
      getView() {
        return this.view
      }
      Dy(mm) {
        const xm = performance.now();
        switch (mm[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Qm, am, Xm, Om, nm, gm] = mm;
            this.view = {
              job: {
                kind: Qm,
                goods: am,
                shelves: Om,
                speedyEndsAt: Ra(xm, nm),
                onTimeEndsAt: Ra(xm, gm)
              },
              waypoints: Ca(Xm)
            };
            break
          }
          case "marketStock": {
            const [Qm, am, Xm, Om, nm] = mm;
            this.view = {
              job: {
                kind: Qm,
                goods: am,
                shelves: [],
                speedyEndsAt: Ra(xm, Om),
                onTimeEndsAt: Ra(xm, nm)
              },
              waypoints: Ca(Xm)
            };
            break
          }
          case "marketDeliver": {
            const [Qm, am, Xm, Om, nm, gm] = mm;
            this.view = {
              job: {
                kind: Qm,
                parcelsLeft: am,
                delivered: Xm,
                gold: Om,
                endsAt: xm + gm
              },
              waypoints: Ca(nm)
            };
            break
          }
        }
        this.LK(this.view)
      }
    }
    var mX = Qm(42781);
    const xX = [{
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

    function QX(mm) {
      var xm;
      let {
        controller: Qm
      } = mm;
      (0, Pm.h)(La, null);
      const am = null === (xm = Qm.getView()) || void 0 === xm ? void 0 : xm.job;
      return "marketDeliver" !== (null === am || void 0 === am ? void 0 : am.kind) ? null : (0, Am.jsx)(Vm.c, {
        placement: "topCentre",
        children: (0, Am.jsx)(aX, {
          endsAt: am.endsAt,
          delivered: am.delivered
        })
      })
    }

    function aX(mm) {
      let {
        endsAt: xm,
        delivered: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Om = (0, mX.e)(xm), nm = (0, Xm.useRef)(null), gm = (0, Xm.useRef)(null), Ym = (0, Xm.useRef)({
        endsAt: xm,
        delivered: Qm
      }), [cm, ym] = (0, Xm.useState)(null);
      return (0, Xm.useLayoutEffect)((() => {
        const mm = Qm > Ym.current.delivered ? Math.round((xm - Ym.current.endsAt) / 1e3) : 0;
        var am;
        (Ym.current = {
          endsAt: xm,
          delivered: Qm
        }, mm <= 0) || (ym((xm => {
          var Qm;
          return {
            seconds: mm,
            token: (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.token) && void 0 !== Qm ? Qm : 0) + 1
          }
        })), (0, Km.d)() || (null === (am = gm.current) || void 0 === am || am.cancel(), gm.current = nm.current.animate(xX, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [xm, Qm]), (0, Xm.useEffect)((() => () => {
        var mm;
        null === (mm = gm.current) || void 0 === mm || mm.cancel()
      }), []), (0, Am.jsxs)("div", {
        className: bm()("GreenvilleMarketCountdown Market", {
          Urgent: Om < 10
        }),
        role: "timer",
        children: [(0, Am.jsx)("div", {
          ref: nm,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, mX.b)(Om)
        }), null !== cm && (0, Am.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            ym(null)
          },
          children: am("greenvilleGame:marketCountdownAdded", {
            seconds: cm.seconds
          })
        }, cm.token)]
      })
    }

    function XX(mm) {
      var xm;
      let {
        controller: Qm
      } = mm;
      (0, Pm.h)(La, null);
      const am = null === (xm = Qm.getView()) || void 0 === xm ? void 0 : xm.job;
      return am ? (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === am.kind && (0, Am.jsx)(gX, {
          shift: am
        }), "marketDeliver" !== am.kind && (0, Am.jsx)(OX, {
          task: am
        })]
      }) : null
    }

    function OX(mm) {
      let {
        task: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)(), am = "marketPick" === xm.kind && xm.goods.every((mm => {
        let [, xm] = mm;
        return 0 === xm
      }));
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qm("marketPick" === xm.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Am.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: xm.goods.map((mm => {
            let [xm, am, Xm] = mm;
            return (0, Am.jsxs)("li", {
              className: bm()("GreenvilleTrackerRow", {
                Done: 0 === am
              }),
              children: [(0, Am.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Am.jsx)(Dm.d, {
                  itemName: xm,
                  amount: 0
                })
              }), (0, Am.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, va.g)(Qm, xm)
              }), (0, Am.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Xm - am, "/", Xm]
              })]
            }, xm)
          }))
        }), am && (0, Am.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qm("greenvilleGame:marketPanelReturn")
        }), (0, Am.jsx)(nX, {
          speedyEndsAt: xm.speedyEndsAt,
          onTimeEndsAt: xm.onTimeEndsAt
        })]
      })
    }

    function nX(mm) {
      let {
        speedyEndsAt: xm,
        onTimeEndsAt: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Xm = (0, mX.e)(xm), Om = (0, mX.e)(Qm);
      return Xm > 0 ? (0, Am.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: am("greenvilleGame:marketPanelSpeedy", {
          seconds: Xm
        })
      }) : Om > 0 ? (0, Am.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: am("greenvilleGame:marketPanelOnTime", {
          seconds: Om
        })
      }) : null
    }

    function gX(mm) {
      let {
        shift: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qm("greenvilleGame:marketPanelDeliveries")
        }), (0, Am.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Am.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qm("greenvilleGame:marketPanelParcels")
            }), (0, Am.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: xm.parcelsLeft
            })]
          }), (0, Am.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qm("greenvilleGame:marketPanelDelivered")
            }), (0, Am.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: xm.delivered
            })]
          }), (0, Am.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qm("greenvilleGame:marketPanelEarned")
            }), (0, Am.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Am.jsx)(Dm.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Am.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Qx.f)(xm.gold)
            })]
          })]
        }), 0 === xm.parcelsLeft && (0, Am.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qm("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var YX = Qm(65784);
    const vX = [1, .8, .2],
      cX = .02,
      KX = [];
    class yX {
      constructor(mm, xm) {
        this.api = mm, this.market = xm, this.shelves = KX, this.goods = new Map
      }
      frame() {
        var mm;
        const xm = null === (mm = this.market.getView()) || void 0 === mm ? void 0 : mm.job,
          Qm = "marketPick" === (null === xm || void 0 === xm ? void 0 : xm.kind) ? xm.shelves : KX;
        if (Qm !== this.shelves) {
          this.shelves = Qm;
          for (const [mm, xm] of this.goods) {
            Qm.some((xm => {
              let [Qm] = xm;
              return Qm === mm
            })) || (this.disposeMeshes(xm), this.goods.delete(mm))
          }
          for (const [mm, xm] of Qm) this.goods.has(mm) || this.goods.set(mm, [this.buildMesh(xm, !1), this.buildMesh(xm, !0)])
        }
      }
      dispose() {
        for (const mm of this.goods.values()) this.disposeMeshes(mm);
        this.goods.clear(), this.shelves = KX
      }
      buildMesh(mm, xm) {
        const Qm = [mm[0], mm[1], mm[2]],
          am = [],
          Xm = [];
        for (let Om = 0; Om < mm.length; Om += 6) {
          const nm = [mm[Om] - Qm[0] - cX, mm[Om + 1] - Qm[1] - cX, mm[Om + 2] - Qm[2] - cX],
            gm = [mm[Om + 3] - Qm[0] + cX, mm[Om + 4] - Qm[1] + cX, mm[Om + 5] - Qm[2] + cX],
            Ym = [gm[0] - nm[0], gm[1] - nm[1], gm[2] - nm[2]],
            cm = [(nm[0] + gm[0]) / 2, (nm[1] + gm[1]) / 2, (nm[2] + gm[2]) / 2];
          xm ? (0, YX.e)(am, Xm, cm, Ym, .06) : (0, YX.k)(am, Xm, cm, Ym)
        }
        return this.api.createGameMesh({
          positions: am,
          indices: Xm
        }, {
          rgb: vX,
          alpha: xm ? .85 : .14
        }, Qm)
      }
      disposeMeshes(mm) {
        for (const xm of mm) this.api.disposeGameMesh(xm)
      }
    }
    const eX = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      FX = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function bX(mm) {
      let {
        market: xm,
        markers: Qm
      } = mm;
      (0, Pm.h)(La, null);
      const am = xm.getView();
      if (null === am || void 0 === am || !am.waypoints.length) return null;
      const {
        job: Xm,
        waypoints: Om
      } = am, nm = "marketDeliver" === Xm.kind ? [] : Xm.goods;
      return (0, Am.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Om.map((mm => {
          var xm, am;
          return (0, Am.jsx)(VX, {
            waypoint: mm,
            left: null !== (xm = null === (am = nm.find((xm => {
              let [Qm] = xm;
              return Qm === mm.item
            }))) || void 0 === am ? void 0 : am[1]) && void 0 !== xm ? xm : null,
            bind: Qm.waypoints.bindMarker(mm.key)
          }, mm.key)
        }))
      })
    }

    function VX(mm) {
      let {
        waypoint: {
          icon: xm,
          item: Qm,
          label: am
        },
        left: Xm,
        bind: Om
      } = mm;
      return (0, Am.jsxs)(DX, {
        bind: Om,
        look: FX[xm],
        label: am,
        children: [null !== Qm && (0, Am.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Am.jsx)(Dm.d, {
            itemName: Qm,
            amount: 0
          })
        }), null !== Xm && (0, Am.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Xm]
        }), null === Qm && (0, Am.jsx)(Zx.d, {
          name: eX[xm]
        })]
      })
    }

    function DX(mm) {
      let {
        bind: xm,
        look: Qm,
        label: am,
        extra: Xm,
        children: Om
      } = mm;
      return (0, Am.jsxs)("div", {
        ref: xm,
        className: bm()("GreenvilleMarketWaypoint", {
          House: "house" === Qm,
          Shelf: "shelf" === Qm
        }),
        children: ["house" === Qm && (0, Am.jsx)(uX, {}), (0, Am.jsx)(Xx.e, {
          level: "plain" === Qm ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: Om
        }), Xm, (0, Am.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== am && (0, Am.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: am
          }), (0, Am.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function uX() {
      const mm = (0, Xm.useRef)(null);
      return (0, iQ.c)(mm), (0, Am.jsx)("span", {
        ref: mm,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const PX = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class tX {
      constructor(mm) {
        this.market = mm, this.waypoints = new cm.c(PX, "greenvilleGame:marketDistance")
      }
      frame(mm, xm) {
        this.waypoints.setRender(mm);
        const Qm = this.market.getView();
        if (Qm && this.waypoints.hasMarkers())
          for (const {
              key: am,
              icon: Xm,
              target: Om
            }
            of Qm.waypoints) {
            const [mm, nm, gm] = Om;
            if (this.waypoints.update(am, mm, nm + 1, gm, xm), "marketShelf" === Xm && "marketPick" === Qm.job.kind) {
              const Qm = null !== xm && Math.hypot(mm - xm[0], gm - xm[2]) < 6;
              this.waypoints.toggleClass(am, "Near", Qm)
            }
          }
      }
    }
    const JX = "greenvilleMapView",
      AX = {
        open: !1
      };
    class ZX extends Px {
      constructor(mm, xm, Qm) {
        super(AX, mm, xm), this.nav = Qm, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(mm) {
        super.set(mm), this.nav.setFullMapOpen(mm.open)
      }
    }
    var kX = Qm(66224),
      oX = Qm(66236);
    const SX = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function TX(mm, xm) {
      return xm.map(((xm, Qm) => {
        const am = xm.lastIndexOf(" "),
          Xm = xm.slice(am + 1);
        let Om = SX[Xm];
        return void 0 === Om && (console.warn(`Greenville street "${xm}" has no suffix abbreviation`), Om = Xm), {
          axis: mm,
          line: Qm,
          name: xm,
          shortName: xm.slice(0, am),
          suffix: Om
        }
      }))
    }
    const rX = {
        eastWest: TX("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: TX("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      dX = {
        kind: "outside"
      };

    function sX(mm, xm, Qm) {
      return 100 * (mm + 1) + xm + (Qm ? 1 : 0)
    }

    function GX(mm, xm, Qm, am) {
      return {
        x0: Za + mm,
        z0: Za + xm,
        x1: Za + mm + Qm - 1,
        z1: Za + xm + am - 1
      }
    }
    let fX = null;

    function hX(mm, xm, Qm, am) {
      if (am && "outside" !== am.kind) {
        const {
          box: Qm
        } = am;
        if (!Ta(Qm, mm, xm) && Ta({
            x0: Qm.x0 - 2,
            z0: Qm.z0 - 2,
            x1: Qm.x1 + 2,
            z1: Qm.z1 + 2
          }, mm, xm)) return am
      }
      return function(mm, xm, Qm) {
        const {
          eastWest: am,
          northSouth: Xm
        } = rX;
        switch (mm.kind) {
          case "outside":
            return dX;
          case "street": {
            const xm = mm.segment * oa + ka,
              Qm = mm.line * oa;
            return {
              kind: "street",
              box: "eastWest" === mm.axis ? GX(xm, Qm, oa - ka, ka) : GX(Qm, xm, ka, oa - ka),
              street: rX[mm.axis][mm.line],
              block: 100 * (mm.segment + 1)
            }
          }
          case "junction": {
            const Om = GX(mm.column * oa, mm.row * oa, ka, ka),
              nm = [am[mm.row], Xm[mm.column]],
              gm = "street" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? Qm.street : "junction" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? Qm.along : null,
              Ym = gm && nm.includes(gm) ? gm : Math.abs(Math.sin(xm)) > Math.abs(Math.cos(xm)) ? nm[0] : nm[1];
            return {
              kind: "junction",
              box: Om,
              along: Ym,
              cross: Ym === nm[0] ? nm[1] : nm[0]
            }
          }
          case "plot": {
            const xm = mm.column * oa + ka + mm.dx * ka,
              Qm = mm.row * oa + ka + mm.dz * ka,
              Xm = 0 === mm.dz;
            return {
              kind: "plot",
              box: GX(xm, Qm, ka, ka),
              plotId: (Om = (Za + xm) / ka, nm = (Za + Qm) / ka, fX || (fX = new Map(Ga().map(((mm, xm) => {
                let {
                  chunk: Qm
                } = mm;
                return [`${Qm[0]},${Qm[2]}`, xm + 1]
              })))), fX.get(`${Om},${nm}`)),
              number: sX(mm.column, 0 === mm.dx ? 30 : 70, Xm),
              street: am[Xm ? mm.row : mm.row + 1],
              neighbourhood: mm.neighbourhood
            }
          }
          case "tile": {
            const {
              column: xm,
              row: Qm,
              district: Xm
            } = mm;
            return {
              kind: "tile",
              box: GX(xm * oa + ka, Qm * oa + ka, oa - ka, oa - ka),
              district: Xm,
              number: sX(xm, 50, !0),
              street: am[Qm]
            }
          }
        }
        var Om, nm
      }(function(mm, xm) {
        const Qm = mm - Za,
          am = xm - Za;
        if (Qm < 0 || am < 0 || Qm >= Sa || am >= Sa) return {
          kind: "outside"
        };
        const Xm = Math.floor(Qm / oa),
          Om = Math.floor(am / oa),
          nm = Qm - Xm * oa - ka,
          gm = am - Om * oa - ka;
        if (nm < 0 && gm < 0) return {
          kind: "junction",
          column: Xm,
          row: Om
        };
        if (gm < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Om,
          segment: Xm
        };
        if (nm < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Xm,
          segment: Om
        };
        const Ym = ra[Om][Xm];
        return "residential" === Ym.kind ? {
          kind: "plot",
          column: Xm,
          row: Om,
          dx: Math.floor(nm / ka),
          dz: Math.floor(gm / ka),
          neighbourhood: Ym.name
        } : {
          kind: "tile",
          column: Xm,
          row: Om,
          district: Ym.district
        }
      }(mm, xm), Qm, am)
    }

    function UX(mm) {
      switch (mm.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${mm.along.name}|${mm.cross.name}`;
        case "plot":
        case "tile":
          return `${mm.kind}|${mm.number}|${mm.street.name}`;
        case "street":
          return `street|${mm.block}|${mm.street.name}`
      }
    }
    const NX = ta.g.vy,
      wX = {
        origin: Za,
        size: Sa,
        Ax: -2 * NX,
        Zx: 4 * NX
      },
      IX = new Set(["quarry", "industry"]);
    const EX = {
        origin: 1562 * NX,
        size: 13 * NX,
        Ax: 0,
        Zx: 5 * NX
      },
      BX = Qm.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var pX = Qm(66245),
      lX = Qm(66231),
      MX = Qm(43721),
      iX = Qm(43718),
      WX = Qm(922);
    const jX = ta.g.vy;
    class qX {
      constructor(mm, xm, Qm) {
        this.api = mm, this.map = xm, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(jX, jX), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.UF = !1, this.ids = new Uint16Array(jX * jX), this.tops = new Int32Array(jX * jX), this.edgeIds = new Uint16Array(jX), this.edgeTops = new Int32Array(jX), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = mm => {
          this.cancelIdle = null;
          let xm = !1;
          const Qm = performance.now();
          let am = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Xm of this.order) {
              if (!this.readVersions(Xm)) continue;
              const Om = !mm.didTimeout && mm.timeRemaining() < 2;
              if (!am && (Om || performance.now() - Qm > 6)) {
                xm = !0;
                break
              }
              am = !1, this.versions.set(this.current, Xm * this.layers), this.paint(Xm % this.columns, Math.floor(Xm / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(xm ? 0 : 500)
        };
        const {
          origin: am,
          size: Xm,
          Ax: Om,
          Zx: nm
        } = xm.area;
        this.columns = Xm / jX, this.lowestLayer = Om / jX, this.layers = (nm - Om) / jX, this.plots = new Set(Qm.map((mm => {
          let {
            chunkX: xm,
            chunkZ: Qm
          } = mm;
          return Qm * this.columns + xm
        }))), this.heights = new Int32Array(Xm * Xm).fill(MX.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Xm, this.canvas.height = Xm, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Qm.length ? (this.focusOn(am + Xm / 2, am + Xm / 2), Promise.all([(0, iX.e)(), this.drawBakedMap()]).then((mm => {
          let [xm] = mm;
          this.colours = {
            lookup: xm,
            drawn: xm.getDrawnIds()
          }
        }), (mm => {
          console.error("Greenville map: block colours failed to load", mm)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(mm) {
        this.host = mm, null === mm || void 0 === mm || mm.replaceChildren(this.canvas)
      }
      focusOn(mm, xm) {
        const {
          columns: Qm
        } = this, {
          origin: am
        } = this.map.area, Xm = Math.min(Qm - 1, Math.max(0, Math.floor((mm - am) / jX))), Om = Math.min(Qm - 1, Math.max(0, Math.floor((xm - am) / jX)));
        Xm === this.focus.column && Om === this.focus.row || (this.focus = {
          column: Xm,
          row: Om
        }, this.order = [...this.plots].sort(((mm, xm) => Math.hypot(mm % Qm - Xm, Math.floor(mm / Qm) - Om) - Math.hypot(xm % Qm - Xm, Math.floor(xm / Qm) - Om))))
      }
      forget(mm, xm) {
        const Qm = xm * this.columns + mm;
        this.stale[Qm] = 1, this.versions.fill(NaN, Qm * this.layers, (Qm + 1) * this.layers)
      }
      dispose() {
        var mm, xm;
        null !== this.timer && clearTimeout(this.timer), null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.host = null, this.UF = !0, null === (xm = this.baked) || void 0 === xm || xm.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const mm = await fetch(this.map.imageUrl);
          if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
          const xm = await createImageBitmap(await mm.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.UF) return void xm.close();
          this.baked = xm, this.context.drawImage(xm, 0, 0)
        } catch (mm) {
          console.error("Greenville map: the baked map failed to load", mm)
        }
      }
      schedule(mm) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, WX.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), mm)
      }
      readVersions(mm) {
        const {
          origin: xm
        } = this.map.area, Qm = xm / jX + mm % this.columns, am = xm / jX + Math.floor(mm / this.columns);
        let Xm = !1;
        for (let nm = 0; nm < this.layers; nm++) {
          var Om;
          const xm = null !== (Om = this.api.getChunkVersion(Qm, this.lowestLayer + nm, am)) && void 0 !== Om ? Om : 0;
          this.current[nm] = xm, Xm ||= xm !== this.versions[mm * this.layers + nm]
        }
        return Xm
      }
      repaintIfPainted(mm, xm) {
        const Qm = xm * this.columns + mm;
        mm < this.columns && xm < this.columns && 1 === this.painted[Qm] && this.versions.fill(NaN, Qm * this.layers, (Qm + 1) * this.layers)
      }
      storeHeights(mm, xm) {
        const {
          size: Qm
        } = this.map.area;
        let am = !1,
          Xm = !1;
        for (let Om = 0; Om < this.ids.length; Om++) {
          const nm = Om % jX,
            gm = Math.floor(Om / jX),
            Ym = (xm * jX + gm) * Qm + mm * jX + nm,
            cm = 0 === this.ids[Om] ? MX.f : this.tops[Om];
          this.heights[Ym] !== cm && (am ||= nm === jX - 1, Xm ||= gm === jX - 1, this.heights[Ym] = cm)
        }
        am && this.repaintIfPainted(mm + 1, xm), Xm && this.repaintIfPainted(mm, xm + 1)
      }
      readEdgeHeights(mm, xm, Qm, am, Xm) {
        const {
          origin: Om,
          size: nm,
          Ax: gm,
          Zx: Ym
        } = this.map.area;
        this.api.readColumnTops(mm, xm, Qm, am, gm, Ym, Xm, this.edgeIds, this.edgeTops);
        const cm = Qm - mm;
        for (let Km = 0; Km < jX; Km++) {
          const Qm = (xm - Om + Math.floor(Km / cm)) * nm + mm - Om + Km % cm;
          this.heights[Qm] = 0 === this.edgeIds[Km] ? MX.f : this.edgeTops[Km]
        }
      }
      paint(mm, xm, Qm, am) {
        const {
          origin: Xm,
          size: Om,
          Ax: nm,
          Zx: gm
        } = this.map.area, Ym = xm * this.columns + mm, cm = 1 === this.stale[Ym];
        this.stale[Ym] = 0;
        const Km = Xm + mm * jX,
          ym = Xm + xm * jX,
          em = Om - (mm + 1) * jX,
          {
            ids: Fm,
            tops: bm,
            heights: Vm
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(cm && (this.context.clearRect(em, xm * jX, jX, jX), this.baked && this.context.drawImage(this.baked, em, xm * jX, jX, jX, em, xm * jX, jX, jX), Fm.fill(0), this.storeHeights(mm, xm)));
        this.painted[Ym] = 1, this.api.readColumnTops(Km, ym, Km + jX, ym + jX, nm, gm, am, Fm, bm), this.storeHeights(mm, xm), this.plots.has(Ym - 1) || this.readEdgeHeights(Km - 1, ym, Km, ym + jX, am), this.plots.has(Ym - this.columns) || this.readEdgeHeights(Km, ym - 1, Km + jX, ym, am);
        const Dm = this.image.data;
        for (let um = 0; um < jX; um++)
          for (let am = 0; am < jX; am++) {
            const Xm = 4 * (um * jX + jX - 1 - am),
              nm = Fm[um * jX + am];
            if (0 === nm) {
              Dm[Xm + 3] = 0;
              continue
            }
            const gm = mm * jX + am,
              Ym = xm * jX + um;
            Qm.drawPixel(Dm, Xm, nm, bm[um * jX + am], Vm[(Ym - 1) * Om + gm], Vm[Ym * Om + gm - 1])
          }
        this.context.putImageData(this.image, em, xm * jX)
      }
    }
    const zX = 5 * Math.PI / 180,
      LX = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class CX {
      constructor(mm) {
        this.onTerrainHost = mm, this.terrainHost = null, this.Jy = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...LX
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = mm => {
          this.terrainHost = mm, this.onTerrainHost()
        }, this.mountWorld = mm => {
          var xm;
          this.Jy = mm, this.written = {
            ...LX
          }, null === (xm = this.worldResize) || void 0 === xm || xm.disconnect(), this.worldResize = null, mm && (this.worldResize = new ResizeObserver((mm => {
            let [xm] = mm;
            this.worldPx = {
              width: xm.contentRect.width,
              height: xm.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(mm))
        }, this.mountArrow = mm => {
          var xm;
          this.arrowTrack = mm, this.arrow = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".GreenvilleNavArrow")) && void 0 !== xm ? xm : null, this.written = {
            ...LX
          }
        }, this.mountGoal = mm => {
          this.goalTrack = mm, mm && (mm.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(mm) {
        this.goal = mm, this.goalTrack && (this.goalTrack.hidden = null === mm), this.written.left = NaN
      }
      write(mm, xm, Qm, am, Xm, Om, nm) {
        const {
          Jy: gm,
          arrowTrack: Ym,
          arrow: cm,
          written: Km
        } = this;
        if (!gm || !Ym || !cm) return;
        const ym = Math.abs(Math.atan2(Math.sin(Qm - Km.heading), Math.cos(Qm - Km.heading))),
          em = Om !== Km.scale,
          {
            width: Fm,
            height: bm
          } = this.worldPx,
          Vm = em || !(Math.hypot((am - Km.left) * Fm, (Xm - Km.top) * bm) < 1),
          Dm = em || !(Math.hypot(mm - Km.u, xm - Km.v) * Math.min(Fm, bm) * Om < 1);
        Vm && (this.written.left = am, this.written.top = Xm, gm.style.transform = `translate(${100*am}%, ${100*Xm}%) scale(${Om})`, this.writeGoal(am, Xm, Om)), Dm && (this.written.u = mm, this.written.v = xm, Ym.style.transform = `translate(${100*mm}%, ${100*xm}%)`), (em || ym >= zX) && (cm.style.transform = `translate(-50%, -50%) scale(${1/Om}) rotate(${180+180*Qm/Math.PI}deg)`, this.written.heading = Qm), em && (gm.style.setProperty("--greenville-map-unzoom", String(1 / Om)), gm.style.setProperty("--greenville-map-fade", String(nm)), this.written.scale = Om)
      }
      writeGoal(mm, xm, Qm) {
        const {
          goal: am,
          goalTrack: Xm
        } = this;
        if (!am || !Xm) return;
        const Om = mm + am[0] * Qm - .5,
          nm = xm + am[1] * Qm - .5,
          gm = Math.min(1, .4 / Math.max(Math.abs(Om), Math.abs(nm)));
        Xm.style.transform = `translate(${100*(.5+Om*gm)}%, ${100*(.5+nm*gm)}%)`
      }
    }
    const RX = "greenvilleNavAddress",
      HX = "greenvilleNavPlots",
      mO = "greenvilleNavMarkers",
      xO = {
        kind: "outside"
      };
    class QO {
      constructor(mm, xm, Qm, am) {
        this.map = mm, this.publishAddress = xm, this.publishPlots = Qm, this.publishMarkers = am, this.address = xO, this.addressKey = UX(xO), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = lX.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new CX(this.placeTerrain), this.fullMap = new CX(this.placeTerrain);
        const {
          origin: Xm,
          size: Om
        } = mm.area;
        this.logLocalScale = Math.log(Om / 80), this.plots = {
          plots: (mm.city ? Ga() : []).map(((mm, xm) => {
            let {
              chunk: Qm,
              facing: am
            } = mm;
            return {
              plotId: xm + 1,
              chunkX: Qm[0] - Xm / ta.g.vy,
              chunkZ: Qm[2] - Xm / ta.g.vy,
              facing: am,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(mm) {
        this.terrain = new qX(mm, this.map, this.plots.plots)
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
      setGoal(mm) {
        const {
          origin: xm,
          size: Qm
        } = this.map.area;
        this.minimap.setGoal(mm && [(xm + Qm - mm.x) / Qm, (mm.z - xm) / Qm])
      }
      Dy(mm) {
        const xm = [...this.plots.plots];
        for (const [Om, nm, gm] of "plotsAll" === mm[0] ? mm[1] : [mm[1]]) {
          const mm = xm[Om - 1];
          var Qm;
          if (mm.state === nm && mm.mine === gm || (xm[Om - 1] = {
              ...mm,
              state: nm,
              mine: gm
            }), mm.state !== nm) null === (Qm = this.terrain) || void 0 === Qm || Qm.forget(mm.chunkX, mm.chunkZ)
        }
        this.plots = {
          plots: xm,
          animate: "plotsOne" === mm[0]
        };
        const am = xm.find((mm => mm.mine)),
          Xm = this.map.area.origin / ta.g.vy;
        this.homeGate = am ? function(mm, xm, Qm) {
          const am = mm[0] * Aa,
            Xm = mm[2] * Aa,
            Om = Aa / 2 + .5;
          return "north" === xm ? [am + Om, Xm - Qm] : [am + Aa - Om, Xm + Aa + Qm]
        }([am.chunkX + Xm, 0, am.chunkZ + Xm], am.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(mm) {
        this.markers = mm.map((mm => {
          const [xm, Qm] = [this.toMapUnits(mm[2]), this.toMapUnits(mm[3])];
          return "mapPlace" === mm[0] ? {
            kind: "place",
            place: mm[1],
            x: xm,
            z: Qm
          } : {
            kind: "npc",
            face: null === mm[1] ? "npc" : `npc_${mm[1]}`,
            x: xm,
            z: Qm
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(mm) {
        mm !== this.fullMapOpen && (this.fullMapOpen = mm, this.fullMapZoom = lX.f, this.placeTerrain())
      }
      setFullMapZoom(mm) {
        this.fullMapZoom = mm
      }
      frame(mm, xm, Qm) {
        if (!xm) return;
        const am = Math.floor(xm[0]),
          Xm = Math.floor(xm[1]),
          Om = Math.floor(xm[2]),
          {
            origin: nm,
            size: gm
          } = this.map.area;
        if (am !== this.block.x || Xm !== this.block.y || Om !== this.block.z) {
          am === this.block.x && Om === this.block.z || (this.terrain.focusOn(am, Om), this.address = hX(am, Om, mm.cameraHeading, this.address)), this.block = {
            x: am,
            y: Xm,
            z: Om
          };
          const xm = this.map.city && (Ym = this.address, cm = Xm, Km = this.inSewers, !(cm >= (Km ? -1 : -3)) && ("street" === Ym.kind || "junction" === Ym.kind || "tile" === Ym.kind && !IX.has(Ym.district))),
            Qm = UX(this.address);
          Qm === this.addressKey && xm === this.inSewers || (this.addressKey = Qm, this.inSewers = xm, this.publishAddress(this.address))
        }
        var Ym, cm, Km;
        const ym = performance.now(),
          em = function(mm, xm, Qm, am) {
            return !mm || am || "tile" === xm.kind && "quarry" === xm.district ? 1 : Qm || "plot" !== xm.kind && "tile" !== xm.kind ? 0 : 1
          }(this.map.city, this.address, Qm, this.inSewers);
        if (this.zoom !== em) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const mm = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(ym - this.lastFrameMs) / 150);
          this.zoom += (em - this.zoom) * (Number.isNaN(mm) ? 1 : mm), Math.abs(em - this.zoom) < .002 && (this.zoom = em)
        }
        this.lastFrameMs = ym;
        const Fm = (nm + gm - xm[0]) / gm,
          bm = (xm[2] - nm) / gm,
          Vm = mm.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: mm,
            x: xm,
            y: Qm
          } = this.fullMapZoom;
          this.fullMap.write(Fm, bm, Vm, xm, Qm, mm, 0)
        } else if (this.isMapShown()) {
          const mm = Math.exp(this.zoom * this.logLocalScale),
            xm = Fm + (.5 - Fm) * this.zoom - Fm * mm,
            Qm = bm + (.5 - bm) * this.zoom - bm * mm;
          this.minimap.write(Fm, bm, Vm, xm, Qm, mm, this.zoom)
        }
      }
      toMapUnits(mm) {
        return (mm - this.map.area.origin) / ta.g.vy
      }
    }
    const aO = Sa / ta.g.vy,
      XO = `matrix(-1 0 0 1 ${aO} 0)`,
      OO = .08,
      nO = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      gO = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      YO = {
        quarry: fa.mining,
        industry: fa.demolition,
        market: fa.market,
        lumberMill: fa.woodcutting,
        farm: fa.farming,
        dealership: "Light Blue Car"
      },
      vO = {
        drillBay: fa.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: fa.demolition,
        farmField: fa.farming,
        woods: fa.woodcutting
      },
      cO = ra.flatMap(((mm, xm) => mm.map(((mm, Qm) => ({
        tile: mm,
        x: 1 + 3 * Qm,
        z: 1 + 3 * xm
      }))))),
      KO = cO.flatMap((mm => {
        let {
          tile: xm,
          x: Qm,
          z: am
        } = mm;
        return "residential" === xm.kind ? [] : [{
          tile: xm,
          x: Qm,
          z: am
        }]
      })),
      yO = cO.flatMap((mm => {
        let {
          tile: xm,
          x: Qm,
          z: am
        } = mm;
        return "residential" === xm.kind ? [{
          name: xm.name,
          x: Qm,
          z: am
        }] : []
      })),
      eO = [...rX.eastWest, ...rX.northSouth],
      FO = {
        "--greenville-sewers-fog": 32 / (2 * Sa) * 100 + "%"
      },
      bO = {
        "--greenville-map-tile": 2 / aO * 100 + "cqw"
      };

    function VO(mm, xm) {
      return {
        left: (aO - mm) / aO * 100 + "%",
        top: xm / aO * 100 + "%"
      }
    }

    function DO(mm) {
      let {
        axis: xm,
        line: Qm
      } = mm;
      const am = .3,
        Xm = 3 * Qm + am,
        Om = aO - .6;
      return "eastWest" === xm ? {
        x: am,
        y: Xm,
        width: Om,
        height: .4
      } : {
        x: Xm,
        y: am,
        width: .4,
        height: Om
      }
    }

    function uO(mm) {
      let {
        controller: xm,
        full: Qm = !1
      } = mm;
      const am = Qm ? xm.fullMap : xm.minimap;
      (0, Pm.h)(HX, null), (0, Pm.h)(RX, null);
      const Xm = xm.isInSewers(),
        {
          plots: Om,
          animate: nm
        } = xm.getPlots(),
        {
          city: gm
        } = xm.map;
      return (0, Am.jsxs)("div", {
        className: bm()("GreenvilleNavMap", {
          Full: Qm,
          Sewers: Xm
        }),
        style: Qm ? bO : void 0,
        children: [(0, Am.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: am.mountWorld,
          children: (0, Am.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [gm && (0, Am.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${aO} ${aO}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Am.jsxs)("g", {
                transform: XO,
                children: [(0, Am.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: aO,
                  height: aO
                }), eO.map((mm => (0, Am.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...DO(mm)
                }, mm.name))), KO.map((mm => {
                  let {
                    tile: xm,
                    x: Qm,
                    z: am
                  } = mm;
                  return (0, Am.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": xm.district,
                    x: Qm,
                    y: am,
                    width: 2,
                    height: 2
                  }, xm.district)
                })), Om.map((mm => (0, Am.jsx)(JO, {
                  plot: mm,
                  animate: nm
                }, mm.plotId)))]
              })
            }), (0, Am.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: am.mountTerrain
            }), gm && (0, Am.jsxs)(Am.Fragment, {
              children: [(0, Am.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${aO} ${aO}`,
                preserveAspectRatio: "none",
                children: (0, Am.jsx)("g", {
                  transform: XO,
                  children: Om.map((mm => (0, Am.jsx)("rect", {
                    className: bm()("GreenvilleNavLot", {
                      Vacant: "vacant" === mm.state,
                      Loading: "loading" === mm.state,
                      Mine: mm.mine
                    }),
                    x: mm.chunkX + OO,
                    y: mm.chunkZ + OO,
                    width: .84,
                    height: .84
                  }, mm.plotId)))
                })
              }), Xm && (0, Am.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: BX,
                alt: "",
                draggable: !1
              }), KO.map((mm => {
                let {
                  tile: xm,
                  x: Qm,
                  z: am
                } = mm;
                const Xm = YO[xm.district];
                return Xm && (0, Am.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: VO(Qm + 1, am + 1),
                  children: (0, Am.jsx)(Dm.d, {
                    itemName: Xm,
                    amount: 0
                  })
                }, xm.district)
              })), Qm && (0, Am.jsx)(PO, {}), (0, Am.jsx)(tO, {
                controller: xm
              })]
            }), (0, Am.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: am.mountArrow,
              children: [Xm && (0, Am.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: FO
              }), (0, Am.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Am.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Am.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Om.map((mm => mm.mine && (0, Am.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: VO(mm.chunkX + .5, mm.chunkZ + ("north" === mm.facing ? 0 : 1)),
              children: (0, Am.jsx)(Zx.d, {
                name: "house"
              })
            }, mm.plotId)))]
          })
        }), !Qm && (0, Am.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: xm.minimap.mountGoal,
          children: (0, Am.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Am.jsx)(Zx.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function PO() {
      return (0, Am.jsxs)(Am.Fragment, {
        children: [KO.map((mm => {
          let {
            tile: xm,
            x: Qm,
            z: am
          } = mm;
          return (0, Am.jsx)("span", {
            className: bm()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: xm.district in YO
            }),
            style: VO(Qm + 1, am + 1),
            children: da[xm.district]
          }, xm.district)
        })), yO.map((mm => {
          let {
            name: xm,
            x: Qm,
            z: am
          } = mm;
          return (0, Am.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: VO(Qm + 1, am + 1),
            children: xm
          }, xm)
        }))]
      })
    }

    function tO(mm) {
      let {
        controller: xm
      } = mm;
      return (0, Pm.h)(mO, null), (0, Am.jsx)(Am.Fragment, {
        children: xm.getMarkers().map(((mm, xm) => (0, Am.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: VO(mm.x, mm.z),
          children: ["npc" === mm.kind && (0, Am.jsx)(pX.b, {
            icon: mm.face
          }), "place" === mm.kind && (0, Am.jsx)(Dm.d, {
            itemName: vO[mm.place],
            amount: 0
          })]
        }, xm)))
      })
    }
    const JO = (0, Xm.memo)((function(mm) {
      let {
        plot: xm,
        animate: Qm
      } = mm;
      const am = (0, Xm.useRef)(null),
        Om = (0, Xm.useRef)(xm.state),
        nm = (0, Xm.useRef)(null);
      return (0, Xm.useLayoutEffect)((() => {
        var mm;
        const Xm = Om.current;
        Om.current = xm.state, Xm !== xm.state && (null === (mm = nm.current) || void 0 === mm || mm.cancel(), Qm && !(0, Km.d)() && ("built" === xm.state ? nm.current = am.current.animate(nO, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === xm.state && (nm.current = am.current.animate(gO, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [xm.state]), (0, Xm.useEffect)((() => () => {
        var mm;
        null === (mm = nm.current) || void 0 === mm || mm.cancel()
      }), []), (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: xm.chunkX + OO,
          y: xm.chunkZ + OO,
          width: .84,
          height: .84
        }), (0, Am.jsx)("rect", {
          ref: am,
          className: bm()("GreenvilleNavPlotRoof", {
            Loading: "loading" === xm.state,
            Built: "built" === xm.state,
            Mine: xm.mine
          }),
          x: xm.chunkX + OO,
          y: xm.chunkZ + OO,
          width: .84,
          height: .84
        })]
      })
    }));

    function AO(mm) {
      let {
        controller: xm,
        nav: Qm
      } = mm;
      const am = (0, Pm.h)(JX, xm.getView()),
        {
          t: Om
        } = (0, hm.A)(),
        nm = (0, Xm.useRef)(null);
      return (0, Am.jsx)(Gx, {
        open: am.open,
        onDismiss: xm.dismiss,
        title: Om("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Am.jsxs)("div", {
          ref: nm,
          className: "GreenvilleMapFrame",
          children: [(0, Am.jsx)(uO, {
            controller: Qm,
            full: !0
          }), (0, Am.jsx)(ZO, {
            frame: nm,
            nav: Qm
          })]
        })
      })
    }

    function ZO(mm) {
      let {
        frame: xm,
        nav: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)(), Om = (0, oX.e)(xm, !0, "", 1);
      return (0, Xm.useEffect)((() => {
        Qm.setFullMapZoom(Om.view)
      }), [Qm, Om.view]), (0, Am.jsx)(kX.c, {
        zoom: Om,
        zoomInLabel: am("greenvilleGame:mapZoomIn"),
        zoomOutLabel: am("greenvilleGame:mapZoomOut")
      })
    }
    var kO = Qm(1963);

    function oO(mm) {
      let {
        controller: xm,
        onOpen: Qm
      } = mm;
      const [am, Om] = (0, Xm.useState)((() => xm.isMapShown()));
      (0, Pm.d)(RX, (() => {
        Om(xm.isMapShown())
      }));
      const nm = (0, um.b)(),
        {
          isTouchScreen: gm
        } = (0, Gm.s)(["isTouchScreen"]),
        {
          t: Ym
        } = (0, hm.A)(),
        [cm, Km] = (0, Xm.useState)(null);
      return function(mm) {
        (0, Xm.useLayoutEffect)((() => {
          if (!mm) return;
          const xm = mm.closest(".GreenvilleHudColumnStack"),
            Qm = new ResizeObserver((() => {
              mm.offsetWidth > 0 && xm.style.setProperty("--greenville-map-width", `${mm.offsetWidth}px`)
            }));
          return Qm.observe(mm), () => {
            Qm.disconnect()
          }
        }), [mm])
      }(cm), (0, Am.jsx)("div", {
        className: bm()("GreenvilleNavRoom", {
          Hidden: nm || !am
        }),
        children: (0, Am.jsxs)(Xx.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Km,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Ym("greenvilleGame:map"),
          ...(0, kO.e)(Qm, "pointerup"),
          onMouseDown: mm => {
            mm.preventDefault()
          },
          children: [(0, Am.jsx)(uO, {
            controller: xm
          }), (0, Am.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [gm && (0, Am.jsx)(Zx.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !gm && (0, Am.jsx)(fm.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const SO = Qm.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      TO = Qm.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      rO = {
        area: wX,
        imageUrl: SO,
        city: !0
      },
      dO = {
        area: EX,
        imageUrl: TO,
        city: !1
      };

    function sO(mm) {
      return mm >= 75 ? "face-smile" : mm >= 50 ? "face-diagonal-mouth" : mm >= 25 ? "face-worried" : "face-dizzy"
    }

    function GO(mm) {
      const xm = Math.round(mm);
      return `${xm>0?"+":""}${xm}%`
    }

    function fO(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(ya, null);
      const Qm = xm.getMood();
      return Qm ? (0, Am.jsx)(Vm.c, {
        placement: "statBars",
        children: (0, Am.jsx)(hO, {
          mood: Qm
        })
      }) : null
    }

    function hO(mm) {
      let {
        mood: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)(), am = function(mm) {
        const [, xm] = (0, Xm.useState)(0);
        return (0, Xm.useEffect)((() => {
          const Qm = mm - performance.now();
          if (Qm <= 0) return;
          const am = window.setTimeout((() => {
            xm((mm => mm + 1))
          }), Qm);
          return () => {
            window.clearTimeout(am)
          }
        }), [mm]), mm > performance.now()
      }(xm.restedEndsAt), {
        energy: Om,
        breakEvenEnergy: nm,
        luckPercent: gm
      } = xm, Ym = null !== gm && void 0 !== gm ? gm : xm.earningsPercent;
      return (0, Am.jsxs)("div", {
        className: bm()("GreenvilleMoodChip", {
          Exhausted: Om < 25,
          Rested: am,
          Tired: !am && Om < nm && Om >= 25,
          Drained: !am && Om < 25
        }),
        role: "img",
        "aria-label": Qm("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Om)
        }),
        children: [(0, Am.jsx)(Zx.d, {
          name: sO(Om),
          className: "GreenvilleMoodChipFace"
        }), am && (0, Am.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Qm("greenvilleGame:moodRestedGlyph")
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${nm}%`
          },
          children: [(0, Am.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Am.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Om))/100})`
              }
            })
          }), (0, Am.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === gm && (0, Am.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Am.jsx)(Dm.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Am.jsxs)("span", {
          className: bm()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Ym) > 0,
            Negative: Math.round(Ym) < 0
          }),
          children: [null !== gm && (0, Am.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Qm("greenvilleGame:luck")
          }), GO(Ym)]
        }), xm.adBoosted && (0, Am.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Am.jsx)(Zx.d, {
            name: "bolt"
          })
        })]
      })
    }

    function UO(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(Ka, null);
      const Qm = xm.getPlace();
      return "hudHome" !== (null === Qm || void 0 === Qm ? void 0 : Qm.kind) || null === Qm.runStartedAt ? null : (0, Am.jsx)(Vm.c, {
        placement: "topCentre",
        children: (0, Am.jsx)(NO, {
          startedAt: Qm.runStartedAt
        })
      })
    }

    function NO(mm) {
      let {
        startedAt: xm
      } = mm;
      const Qm = Math.max(0, Math.floor(-(0, mX.c)(xm)));
      return (0, Am.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Am.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Qm / 60), ":", String(Qm % 60).padStart(2, "0")]
        })
      })
    }
    const wO = "greenvilleSmugglerView",
      IO = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class EO extends Px {
      constructor(mm, xm, Qm, am) {
        super(IO, mm, xm), this.onBought = am, this.purchases = void 0, this.day = 0, this.select = mm => {
          this.set({
            ...this.getView(),
            selected: mm
          })
        }, this.buy = mm => {
          const xm = this.getView();
          xm.open && this.purchases.isEmpty() && !xm.soldOutSlots.includes(mm) && this.purchases.push([this.day, mm])
        }, this.purchases = new Dx(((mm, xm) => {
          let [am, Xm] = mm;
          Qm(am, Xm, xm)
        }), (() => {}))
      }
      Dy(mm) {
        if ("close" === mm[0]) return void this.close();
        const [xm, Qm, am, Xm, Om, nm] = mm;
        null !== nm && this.purchases.takeAnswer(nm[0]);
        const gm = this.getView();
        if ("update" === xm && !gm.open) return;
        this.day = Qm;
        const Ym = am.findIndex(((mm, xm) => !Om.includes(xm)));
        let cm = "update" === xm ? gm : IO;
        if (null !== nm) {
          const [, mm, xm] = nm;
          cm = {
            statusKey: null === mm ? xm : "greenvilleGame:smugglerBought",
            boughtSlot: mm
          }
        }
        const Km = {
          open: !0,
          deals: am,
          soldOutSlots: Om,
          selected: gm.open ? gm.selected : Math.max(0, Ym),
          rotatesAtMs: Date.now() + Xm,
          statusKey: cm.statusKey,
          boughtSlot: cm.boughtSlot
        };
        "open" === xm ? this.show(Km) : this.set(Km), null !== nm && null !== nm[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var BO = Qm(66282);
    const pO = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function lO(mm) {
      let {
        deal: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)(), [am, Xm] = xm;
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(dx, {
          item: am
        }), Xm > 1 && ` ${Qm("greenvilleGame:smugglerAmount",{amount:Xm})}`]
      })
    }

    function MO(mm, xm) {
      return mm.boughtSlot === xm ? "bought" : mm.soldOutSlots.includes(xm) ? "soldOut" : "forSale"
    }

    function iO(mm) {
      let [, , xm, Qm] = mm;
      return xm < Qm
    }

    function WO(mm) {
      let {
        state: xm,
        deal: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: ["bought" === xm && (0, Am.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: am("greenvilleGame:smugglerJustBought")
        }), "soldOut" === xm && (0, Am.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: am("greenvilleGame:smugglerSoldOut")
        }), "forSale" === xm && iO(Qm) && (0, Am.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Am.jsx)(Zx.d, {
            name: "cloud-fog"
          }), am("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const jO = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function qO(mm) {
      let {
        view: xm,
        gold: Qm,
        controller: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), Om = xm.selected, nm = xm.deals[Om], [gm, , Ym, cm] = nm, Km = MO(xm, Om), ym = Ym > Qm;
      return (0, Am.jsxs)(Nx, {
        icon: (0, Am.jsx)(sx, {
          item: gm
        }),
        name: (0, Am.jsx)(lO, {
          deal: nm
        }),
        badges: (0, Am.jsx)(WO, {
          state: Km,
          deal: nm
        }),
        children: [(0, Am.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Am.jsxs)("div", {
            children: [(0, Am.jsx)("dt", {
              children: Xm("greenvilleGame:smugglerPrice")
            }), (0, Am.jsx)("dd", {
              children: (0, Am.jsx)(XQ, {
                amount: Ym,
                fullAmount: "forSale" === Km ? cm : Ym,
                held: "forSale" === Km ? Qm : void 0
              })
            })]
          })
        }), (0, Am.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Km && ym && (0, Am.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Xm("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Am.jsx)(kx.l, {
            disabled: "forSale" !== Km || ym,
            onClick: () => {
              am.buy(Om)
            },
            children: Xm(jO[Km])
          })]
        })]
      })
    }

    function zO(mm) {
      var xm;
      let {
        controller: Qm
      } = mm;
      const am = (0, Pm.h)(wO, Qm.getView()),
        Xm = Yx(),
        {
          t: Om
        } = (0, hm.A)(),
        nm = (0, BO.d)(pO, am.rotatesAtMs, am.open);
      return 0 === am.deals.length ? null : (0, Am.jsxs)(Gx, {
        open: am.open,
        onDismiss: Qm.dismiss,
        title: Om("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Am.jsx)(nQ, {
          children: (0, Am.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: nm
          })
        }),
        status: {
          speaker: Om("greenvilleGame:smugglerName"),
          line: Om(null !== (xm = am.statusKey) && void 0 !== xm ? xm : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Am.jsx)(hx, {
          roomy: !0,
          children: am.deals.map(((mm, xm) => {
            const [Om, , nm] = mm, gm = MO(am, xm);
            return (0, Am.jsxs)(Ux, {
              icon: (0, Am.jsx)(sx, {
                item: Om
              }),
              name: (0, Am.jsx)(lO, {
                deal: mm
              }),
              selected: xm === am.selected,
              locked: "soldOut" === gm,
              className: bm()("GreenvilleSmugglerPocket", {
                Bought: "bought" === gm
              }),
              onSelect: () => {
                Qm.select(xm)
              },
              children: [(0, Am.jsx)(WO, {
                state: gm,
                deal: mm
              }), (0, Am.jsx)(XQ, {
                amount: nm,
                held: "forSale" === gm ? Xm : void 0,
                inTile: !0
              })]
            }, xm)
          }))
        }), (0, Am.jsx)(qO, {
          view: am,
          gold: Xm,
          controller: Qm
        })]
      })
    }
    var LO = Qm(7309);
    const CO = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      RO = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function HO(mm) {
      return mm ? `${mm.number}|${mm.street.name}` : ""
    }

    function mn(mm) {
      let {
        address: xm,
        large: Qm,
        rootRef: am
      } = mm;
      const Om = function(mm) {
          switch (mm.kind) {
            case "junction":
              return [{
                street: mm.along,
                number: null
              }, {
                street: mm.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: mm.street,
                number: mm.number
              }, null];
            case "street":
              return [{
                street: mm.street,
                number: mm.block
              }, null]
          }
        }(xm),
        nm = Qm && "plot" === xm.kind ? xm.neighbourhood : null,
        gm = (0, Xm.useRef)(null),
        Ym = (0, Xm.useRef)(null),
        cm = (0, Xm.useRef)(Om),
        ym = (0, Xm.useRef)({
          large: Qm,
          top: 0,
          height: 0
        }),
        em = (0, Xm.useRef)([]),
        Fm = (0, Xm.useRef)(null);
      (0, Xm.useLayoutEffect)((() => {
        const mm = cm.current;
        if (cm.current = Om, (0, Km.d)()) return;
        const xm = [];
        if (HO(mm[0]) !== HO(Om[0]) && xm.push(gm.current.animate(CO, {
            duration: 180,
            easing: "ease-out"
          })), Om[1] && !mm[1] && xm.push(Ym.current.animate(RO, {
            duration: 220,
            easing: "ease-out"
          })), xm.length > 0) {
          for (const mm of em.current) mm.cancel();
          em.current = xm
        }
      }), [HO(Om[0]), HO(Om[1])]), (0, Xm.useLayoutEffect)((() => {
        var mm;
        const xm = am.current,
          Xm = ym.current;
        ym.current = {
          large: Qm,
          top: xm.offsetTop,
          height: xm.offsetHeight
        }, Xm.large === Qm || 0 === Xm.height || 0 === xm.offsetHeight || (0, Km.d)() || (null === (mm = Fm.current) || void 0 === mm || mm.cancel(), Fm.current = xm.animate([{
          transform: `translateY(${Xm.top-xm.offsetTop}px) scale(${Xm.height/xm.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Qm, nm, HO(Om[0]), HO(Om[1])]), (0, Xm.useEffect)((() => {
        const mm = am.current,
          xm = new ResizeObserver((() => {
            ym.current = {
              ...ym.current,
              top: mm.offsetTop,
              height: mm.offsetHeight
            }
          }));
        return xm.observe(mm.parentElement), () => {
          var mm;
          xm.disconnect();
          for (const xm of em.current) xm.cancel();
          null === (mm = Fm.current) || void 0 === mm || mm.cancel()
        }
      }), [am]);
      const [Vm, Dm] = Om;
      return (0, Am.jsxs)("div", {
        ref: am,
        className: bm()("GreenvilleNavSign", {
          Large: Qm
        }),
        children: [(0, Am.jsxs)(Xx.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== nm && (0, Am.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: nm
          }), (0, Am.jsx)(xn, {
            blade: Vm,
            textRef: gm
          })]
        }), Dm && (0, Am.jsx)(Xx.e, {
          level: 3,
          ref: Ym,
          className: "GreenvilleNavBlade",
          children: (0, Am.jsx)(xn, {
            blade: Dm
          })
        })]
      })
    }

    function xn(mm) {
      let {
        blade: xm,
        textRef: Qm
      } = mm;
      return (0, Am.jsxs)("span", {
        ref: Qm,
        className: "GreenvilleNavBladeText",
        children: [null !== xm.number && (0, Am.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: xm.number
        }), (0, Am.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [xm.street.shortName, " ", (0, Am.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: xm.street.suffix
          })]
        })]
      })
    }
    const Qn = "4rem",
      an = `translateY(${Qn}) scale(1.4)`,
      Xn = [{
        transform: an,
        opacity: 0
      }, {
        transform: an,
        opacity: 1,
        offset: .12
      }, {
        transform: an,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      On = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function nn(mm) {
      var xm;
      let {
        controller: Qm,
        nav: am
      } = mm;
      (0, Pm.h)(Ka, null), (0, Pm.h)(RX, null);
      const {
        t: Om
      } = (0, hm.A)(), nm = (0, um.b)(), gm = (0, Xm.useRef)(null), Ym = (0, Xm.useRef)(null), cm = (0, Xm.useRef)(null), ym = (0, Xm.useRef)(null), em = (0, Xm.useRef)(null), Fm = (0, Xm.useRef)(null), bm = (0, aQ.k)("hiddenPlayerNames"), [Dm, tm] = (0, Xm.useState)(null), {
        top: Jm,
        bottom: Zm,
        belowToasts: km
      } = (0, LO.N)(Dm, Dm, !1, !0), om = Qm.getPlace(), Sm = am.getAddress(), Tm = am.isInSewers(), rm = om && function(mm, xm, Qm, am, Xm) {
        if (am) return {
          key: "sewers",
          name: mm("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (xm.kind) {
          case "hudTown":
            return "city" !== xm.place ? {
              key: xm.place,
              name: mm(`greenvilleGame:${xm.place}`),
              eyebrow: null
            } : "tile" === Qm.kind ? {
              key: `place|${da[Qm.district]}`,
              name: da[Qm.district],
              eyebrow: null
            } : "outside" === Qm.kind ? {
              key: "city|outside",
              name: mm("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Qm = Ua(mm, xm.place);
            return {
              key: `place|${Qm}`,
              name: Qm,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Qm = xm.isOwner ? mm("greenvilleGame:placeYourHouse") : mm("greenvilleGame:homePlayersHouse", {
                player: (0, Pa.h)(xm.ownerName, Xm)
              }),
              am = `home|${xm.ownerName}|${xm.houseName}`;
            return null === xm.houseName ? {
              key: am,
              name: Qm,
              eyebrow: null
            } : {
              key: am,
              name: xm.houseName,
              eyebrow: Qm
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: mm("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Om, om, Sm, Tm, bm), dm = rm ? rm.key : null;
      (0, Xm.useLayoutEffect)((() => {
        var mm, xm, Qm, am;
        if (null === dm) return null === (Qm = ym.current) || void 0 === Qm || Qm.cancel(), void(null === (am = em.current) || void 0 === am || am.cancel());
        if (gm.current === dm) return;
        if (gm.current = dm, nm) return;
        const Xm = (0, Km.d)();
        null === (mm = ym.current) || void 0 === mm || mm.cancel(), ym.current = Ym.current.animate(Xm ? On : Xn, {
          duration: Xm ? 400 : 2200
        }), null === (xm = em.current) || void 0 === xm || xm.cancel(), !Xm && cm.current && (em.current = cm.current.animate(function(mm) {
          const xm = `0 calc(${Qn} + ${(1.4-1)*mm}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: xm,
            offset: .12
          }, {
            translate: xm,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Ym.current.offsetHeight), {
          duration: 2200
        }))
      }), [dm]), (0, Xm.useLayoutEffect)((() => () => {
        var mm, xm;
        null === (mm = ym.current) || void 0 === mm || mm.cancel(), null === (xm = em.current) || void 0 === xm || xm.cancel(), Vm.l.set(null)
      }), []);
      const sm = Dm && Zm;
      if ((0, Xm.useLayoutEffect)((() => {
          Vm.l.set(sm)
        }), [sm]), !om) return null;
      let Gm = "outside" === Sm.kind || Tm ? null : Sm;
      return !rm || "plot" !== Sm.kind && "tile" !== Sm.kind ? rm && Gm && (null === (xm = Fm.current) || void 0 === xm ? void 0 : xm.key) === rm.key && (Gm = Fm.current.address) : Fm.current = {
        key: rm.key,
        address: Sm
      }, (0, Am.jsxs)("div", {
        ref: tm,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Jm ? void 0 : `${Jm}px`,
          "--greenville-toasts-clearance": null === km ? void 0 : `${km}px`
        },
        children: [rm && (0, Am.jsx)(gn, {
          title: rm,
          tagRef: Ym,
          job: Tm || "hudJob" !== om.kind ? null : om,
          home: Tm || "hudHome" !== om.kind ? null : om,
          sewers: Tm
        }), Gm && (0, Am.jsx)(mn, {
          address: Gm,
          large: !rm,
          rootRef: cm
        })]
      })
    }

    function gn(mm) {
      let {
        title: xm,
        tagRef: Qm,
        job: am,
        home: Xm,
        sewers: Om
      } = mm;
      return (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        ref: Qm,
        className: bm()("GreenvillePlaceTag", {
          Sewers: Om
        }),
        role: "status",
        children: [null !== xm.eyebrow && (0, Am.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: xm.eyebrow
        }), (0, Am.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: xm.name
        }), am && (0, Am.jsx)(Yn, {
          job: am
        }), Xm && (0, Am.jsx)(cn, {
          home: Xm
        })]
      })
    }

    function Yn(mm) {
      let {
        job: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)(), {
        level: am,
        expInto: Xm,
        expNeeded: Om
      } = xm, nm = 0 === Om;
      return (0, Am.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Am.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Am.jsx)(Dm.d, {
            itemName: fa[xm.job],
            amount: 0
          })
        }), (0, Am.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Qm("greenvilleGame:levelShort", {
            level: am
          })
        }), (0, Am.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": nm ? 100 : Math.round(Xm / Om * 100),
          children: (0, Am.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${nm?1:Math.min(1,Xm/Om)})`
            }
          })
        }), !nm && (0, Am.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Qx.f)(Xm), "/", (0, Qx.f)(Om)]
        }), nm && (0, Am.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Qm("greenvilleGame:levelMax")
        }), null !== xm.status && (0, Am.jsx)(vn, {
          status: xm.status
        })]
      })
    }

    function vn(mm) {
      let {
        status: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      switch (xm.kind) {
        case "hudTier":
          return (0, Am.jsxs)("span", {
            className: bm()("GreenvillePlaceChip", {
              Locked: xm.locked
            }),
            children: [xm.locked && (0, Am.jsx)(Zx.d, {
              name: "lock"
            }), Qm(`greenvilleGame:${xm.tierKey}`)]
          });
        case "hudBay":
          return (0, Am.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Qm("greenvilleGame:demolitionBayObject", {
              material: Qm(`greenvilleGame:${xm.materialKey}`),
              object: Qm(`greenvilleGame:${xm.objectKey}`)
            }), (0, Am.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Am.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${xm.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Am.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Qm("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Am.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Qm("greenvilleGame:farmGoldenChance", {
              percent: xm.goldenPercent
            })
          })
      }
    }

    function cn(mm) {
      let {
        home: xm
      } = mm;
      const {
        t: Qm
      } = (0, hm.A)();
      return xm.pvp || xm.parkour || !xm.visitorsAllowed ? (0, Am.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [xm.pvp && (0, Am.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Qm("greenvilleGame:houseChipPvp")
        }), xm.parkour && (0, Am.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Qm("greenvilleGame:houseChipParkour")
        }), !xm.visitorsAllowed && (0, Am.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Am.jsx)(Zx.d, {
            name: "lock"
          }), Qm("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Kn = "greenvilleTutorialView",
      yn = "target",
      en = "home",
      Fn = bx.e + 1e4,
      bn = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Vn(mm) {
      return null === mm ? "" : "jobs" === mm.kind ? mm.kind : `${mm.owner}|${mm.lineKey}|${mm.action}`
    }
    class Dn {
      constructor(mm, xm, Qm, am, Xm) {
        this.markers = mm, this.LK = xm, this.send = Qm, this.celebrate = am, this.nav = Xm, this.view = bn, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = mm => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: mm
          })
        }, this.skip = mm => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: mm
          })
        }, this.wF = mm => {
          const xm = this.view.picker;
          null === xm || xm.movingIn || mm === this.getLatestHouse() || (this.tries.push(mm), this.set({
            ...this.view,
            picker: {
              ...xm,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const mm = this.view.picker;
          null === mm || mm.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Fn), this.set({
            ...this.view,
            picker: {
              ...mm,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const mm = this.view.picker;
          null !== mm && this.set({
            ...this.view,
            picker: {
              ...mm,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const mm = this.view.picker;
          null !== mm && void 0 !== mm && mm.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...mm,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Dx(((mm, xm) => {
          Qm({
            tutorialAction: "try",
            tutorialHouse: mm,
            greenvilleHouseTryRequestId: xm
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Dy(mm) {
        switch (mm[0]) {
          case "tutCard": {
            const [, xm, Qm, am, Xm, Om, nm, gm, Ym] = mm;
            this.setCard({
              kind: "step",
              owner: xm,
              lineKey: Qm,
              byDevice: am,
              count: Xm,
              goal: Om,
              action: nm,
              target: gm && {
                x: gm[0],
                y: gm[1],
                z: gm[2],
                labelKey: gm[3]
              },
              skippable: Ym
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: mm[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var xm;
            const [, Qm, am, Xm] = mm, Om = this.view.picker;
            null !== Xm && this.tries.takeAnswer(Xm), this.confirmedHouse = am, this.set({
              ...this.view,
              picker: {
                houses: Qm.map((mm => {
                  let [xm, Qm, am] = mm;
                  return {
                    schemName: xm,
                    icon: Qm,
                    titleKey: am
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (xm = null === Om || void 0 === Om ? void 0 : Om.movingIn) && void 0 !== xm && xm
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
            this.celebrate(mm[1], mm[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: mm[1]
            })
        }
      }
      getTarget() {
        const mm = this.view.card;
        return "step" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const mm = this.nav.getHomeGate(),
          xm = this.getTarget();
        return null === mm || xm && Math.hypot(xm.x - mm[0], xm.z - mm[1]) < 12 ? null : mm
      }
      frame(mm, xm) {
        if (this.markers.setRender(mm), !this.markers.hasMarkers()) return;
        const Qm = this.getTarget();
        Qm && this.markers.update(yn, Qm.x, Qm.y + 1, Qm.z, xm);
        const am = xm && this.getShownHome();
        am && this.markers.update(en, am[0], 2, am[1], xm)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(mm) {
        Vn(mm) !== Vn(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: mm
        });
        const xm = this.getTarget();
        this.nav.setGoal(xm && {
          x: xm.x,
          z: xm.z
        })
      }
      set(mm) {
        this.view = mm, this.LK(mm)
      }
      press(mm) {
        const xm = JSON.stringify(mm);
        this.pressed.has(xm) || (this.pressed.set(xm, setTimeout((() => {
          this.pressed.delete(xm)
        }), 3e3)), this.send(mm))
      }
      forgetPresses() {
        for (const mm of this.pressed.values()) clearTimeout(mm);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var mm;
        return null !== (mm = this.tries.getPending().at(-1)) && void 0 !== mm ? mm : this.confirmedHouse
      }
    }
    const un = "GreenvilleHousePickerTitle";

    function Pn() {}

    function tn(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(Kn, null);
      const Qm = xm.getView().picker;
      return (0, Am.jsx)(rx.e, {
        show: null !== Qm,
        forcePointerUnlock: null !== Qm,
        close: Pn,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Qm && (0, Am.jsx)(Jn, {
          picker: Qm,
          controller: xm
        })
      })
    }

    function Jn(mm) {
      let {
        picker: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, hm.A)();
      return (0, Am.jsxs)(Xx.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": un,
        children: [(0, Am.jsx)("h2", {
          id: un,
          className: "GreenvilleHousePickerTitle",
          children: am("greenvilleGame:tutPickerTitle")
        }), (0, Am.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: xm.houses.map((mm => {
            let {
              schemName: Xm,
              icon: Om,
              titleKey: nm
            } = mm;
            const gm = Xm === xm.selected;
            return (0, Am.jsxs)("button", {
              type: "button",
              className: bm()("GreenvilleHousePickerHouse", {
                Selected: gm
              }),
              "aria-pressed": gm,
              disabled: xm.movingIn,
              "data-pad-default-focus": gm || void 0,
              onClick: () => {
                Qm.wF(Xm)
              },
              children: [(0, Am.jsx)("img", {
                src: `/textures/games/greenville/${Om}`,
                alt: "",
                draggable: !1
              }), (0, Am.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: am(`greenvilleGame:${nm}`)
              })]
            }, Xm)
          }))
        }), (0, Am.jsx)(kx.l, {
          className: "GreenvilleHousePickerMoveIn",
          loading: xm.movingIn,
          onClick: Qm.moveIn,
          children: am("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var An = Qm(65945),
      Zn = Qm(2162),
      kn = Qm(3177),
      Sn = Qm(7268);

    function Tn(mm, xm, Qm, am, Om) {
      const nm = Om ? null : am,
        {
          isTouchScreen: gm
        } = (0, Gm.s)(["isTouchScreen"]),
        Ym = (0, um.b)(),
        cm = (0, Xm.useRef)(1 / 0),
        Km = xm => () => performance.now() >= cm.current && !(0, Zn.s)() && null === mm.getView().picker && (xm(), !0),
        ym = !gm && !Ym && (null !== Qm || null !== nm),
        em = (0, Sn.g)("hudCard", ym ? {
          yes: Qm && Km(Qm),
          no: nm && Km(nm)
        } : null);
      return (0, Xm.useLayoutEffect)((() => {
        cm.current = em ? performance.now() + kn.u : 1 / 0
      }), [em, xm]), em
    }

    function rn(mm) {
      let {
        keyCode: xm
      } = mm;
      return (0, Am.jsx)(fm.d, {
        className: "GreenvilleTutorialCardKey",
        keyCode: xm,
        padHidesKey: !0
      })
    }
    const dn = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      sn = new ua.b;

    function Gn() {
      const [mm, xm] = (0, Xm.useState)(null);
      return (0, Xm.useLayoutEffect)((() => mm ? sn.claim(mm) : void 0), [mm]), (0, Am.jsx)("div", {
        ref: xm,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function fn(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(Kn, null);
      const Qm = (0, Da.k)(Va.v),
        am = (0, Vm.o)("topCentre"),
        Om = (0, ua.d)(sn),
        nm = Qm ? Om : am,
        [gm] = (0, Xm.useState)((() => {
          const mm = document.createElement("div");
          return mm.style.display = "contents", mm
        }));
      (0, Xm.useLayoutEffect)((() => {
        if (nm) return nm.append(gm), () => {
          gm.remove()
        }
      }), [nm, gm]);
      const Ym = xm.getView().card;
      return nm && (0, sm.createPortal)((0, Am.jsxs)(Am.Fragment, {
        children: ["step" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) && (0, Am.jsx)(hn, {
          card: Ym,
          controller: xm,
          wide: !Qm
        }), "jobs" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) && (0, Am.jsx)(Un, {
          card: Ym,
          controller: xm,
          wide: !Qm
        })]
      }), gm)
    }

    function hn(mm) {
      let {
        card: xm,
        controller: Qm,
        wide: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), {
        isTouchScreen: Om
      } = (0, Gm.s)(["isTouchScreen"]), nm = Xm(`greenvilleGame:${xm.lineKey}${xm.byDevice&&Om?"Touch":""}`, {
        count: (0, Qx.f)(xm.count),
        goal: (0, Qx.f)(xm.goal),
        target: xm.target && Xm(xm.target.labelKey)
      }), gm = xm.goal > 0, Ym = xm.skippable ? () => {
        Qm.skip(xm.owner)
      } : null, cm = wn(), Km = Tn(Qm, Vn(xm), "go" === xm.action ? Qm.go : null, Ym, cm.compact), ym = "go" === xm.action && (0, Am.jsxs)(kx.l, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Qm.go,
        children: [Xm("greenvilleGame:tutGo"), Km && (0, Am.jsx)(rn, {
          keyCode: "KeyY"
        })]
      });
      return (0, Am.jsx)(In, {
        wide: am,
        fold: cm,
        heading: (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: nm
          }), gm && (0, Am.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Qx.f)(Math.min(xm.count, xm.goal)), "/", (0, Qx.f)(xm.goal)]
          })]
        }),
        compactAction: ym,
        body: gm && (0, Am.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Am.jsx)("span", {
            style: {
              width: `${Math.min(100,100*xm.count/xm.goal)}%`
            }
          })
        }),
        actions: (ym || Ym) && (0, Am.jsxs)(Am.Fragment, {
          children: [ym, Ym && (0, Am.jsx)(Nn, {
            owner: xm.owner,
            skip: Ym,
            showKey: Km
          })]
        })
      })
    }

    function Un(mm) {
      let {
        card: xm,
        controller: Qm,
        wide: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)(), Om = () => {
        Qm.skip("guide")
      }, nm = wn(), gm = Tn(Qm, Vn(xm), null, Om, nm.compact);
      return (0, Am.jsx)(In, {
        wide: am,
        fold: nm,
        jobs: !0,
        heading: (0, Am.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Xm("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Am.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: xm.places.map((mm => (0, Am.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Am.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Am.jsx)(Dm.d, {
                itemName: fa[dn[mm]],
                amount: 0
              })
            }), (0, Am.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Ua(Xm, mm)
            }), (0, Am.jsx)(kx.l, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Qm.goTo(mm)
              },
              children: Xm("greenvilleGame:tutGo")
            })]
          }, mm)))
        }),
        actions: (0, Am.jsx)(Nn, {
          owner: "guide",
          skip: Om,
          showKey: gm
        })
      })
    }

    function Nn(mm) {
      let {
        owner: xm,
        skip: Qm,
        showKey: am
      } = mm;
      const {
        t: Xm
      } = (0, hm.A)();
      return (0, Am.jsxs)(kx.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Qm,
        children: [Xm("guide" === xm ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), am && (0, Am.jsx)(rn, {
          keyCode: "KeyX"
        })]
      })
    }

    function wn() {
      const mm = (0, An.f)(),
        [xm, Qm] = (0, Xm.useState)(!1);
      return {
        phone: mm,
        expanded: xm,
        setExpanded: Qm,
        compact: mm && !xm
      }
    }

    function In(mm) {
      let {
        wide: xm,
        fold: {
          phone: Qm,
          expanded: am,
          setExpanded: Xm,
          compact: Om
        },
        jobs: nm = !1,
        heading: gm,
        compactAction: Ym,
        body: cm,
        actions: Km
      } = mm;
      return (0, Am.jsxs)(Xx.e, {
        level: 3,
        surface: "hud",
        className: bm()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: xm,
          Jobs: nm,
          Compact: Om
        }),
        children: [(0, Am.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Am.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Qm && (0, Am.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": am,
              ...(0, kO.e)((() => {
                Xm(!am)
              }), "pointerup"),
              children: [gm, (0, Am.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: am ? "\u25b4" : "\u25be"
              })]
            }), !Qm && gm, Om && Ym]
          }), !Om && cm]
        }), !Om && Km && (0, Am.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Km
        })]
      })
    }

    function En(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(Kn, null), (0, Pm.h)(HX, null);
      const {
        isTouchScreen: Qm
      } = (0, Gm.s)(["isTouchScreen"]), {
        t: am
      } = (0, hm.A)(), Xm = xm.getTarget(), Om = xm.getShownHome();
      return null === Xm && null === Om ? null : (0, Am.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Xm && (0, Am.jsx)(DX, {
          bind: xm.markers.bindMarker(yn),
          look: "house",
          label: am(Xm.labelKey),
          extra: Qm && (0, Am.jsx)(Zx.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Am.jsx)(Zx.d, {
            name: "flag"
          })
        }), null !== Om && (0, Am.jsx)(DX, {
          bind: xm.markers.bindMarker(en),
          look: "house",
          label: am("greenvilleGame:tutMarkHome"),
          children: (0, Am.jsx)(Zx.d, {
            name: "house"
          })
        })]
      })
    }
    var Bn = Qm(66289),
      pn = Qm(66293);
    class Mn {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.muffle = Qm, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), mm.preloadSounds(["thunderRain"])
      }
      strike(mm, xm, Qm) {
        const am = this.api.getCameraPosition(),
          Xm = Math.hypot(am[0] - mm, am[2] - xm);
        if (Xm > 160) return;
        if ("underground" !== this.muffle()) {
          var Om;
          const mm = .55 * (1 - .6 * Xm / 160) * (Qm ? .35 : 1);
          null === (Om = this.flashAnimation) || void 0 === Om || Om.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: mm,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const nm = setTimeout((() => {
          this.thunders.delete(nm), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Xm / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Xm / 60 * 1e3);
        this.thunders.add(nm)
      }
      dispose() {
        var mm;
        null === (mm = this.flashAnimation) || void 0 === mm || mm.cancel(), this.flash.remove();
        for (const xm of this.thunders) clearTimeout(xm);
        this.thunders.clear()
      }
    }
    const Wn = {
        rain: {
          style: pn.e,
          rate: .6
        },
        storm: {
          style: pn.e,
          rate: 1
        },
        snow: {
          style: {
            ...pn.h,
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
      jn = "greenvilleWeatherView";
    class qn {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.name = Qm, this.sound = null, mm.preloadSounds([Qm])
      }
      set(mm, xm) {
        0 === mm ? this.stop() : this.sound ? this.sound.setRelativeVolume(mm).setMuffle(xm) : this.sound = this.api.playSound(this.localPlayerId, this.name, mm, 1, void 0, !0).setMuffle(xm)
      }
      stop() {
        var mm;
        null === (mm = this.sound) || void 0 === mm || mm.stop(), this.sound = null
      }
    }
    class zn {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.publishWeather = Qm, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Mn(mm, xm, (() => this.muffle())), this.rain = new qn(mm, xm, "rainLoop"), this.roofPatter = new qn(mm, xm, "rainOnRoofLoop"), mm.prepareSoundMuffle("underground")
      }
      Dy(mm) {
        if ("weather" === mm[0]) this.weather = mm[1], this.publishWeather(this.weather);
        else if ("lightning" === mm[0]) {
          var xm, Qm;
          this.lightning.strike(mm[1], mm[2], null !== (xm = null === (Qm = this.precipitation) || void 0 === Qm ? void 0 : Qm.isRoofed()) && void 0 !== xm && xm)
        } else this.inCabin = mm[1]
      }
      getWeather() {
        return this.weather
      }
      frame(mm, xm) {
        this.inSewers = xm;
        const Qm = performance.now(),
          am = 0 === this.lastMs ? 0 : Math.min(Qm - this.lastMs, 250);
        if (this.lastMs = Qm, this.shown !== this.weather && 0 === this.strength) {
          var Xm, Om;
          this.shown = this.weather;
          const mm = null === (Xm = Wn[this.shown]) || void 0 === Xm ? void 0 : Xm.style;
          var nm;
          if (mm && mm !== (null === (Om = this.precipitation) || void 0 === Om ? void 0 : Om.style)) null === (nm = this.precipitation) || void 0 === nm || nm.dispose(), this.precipitation = new Bn.d(this.api, mm)
        }
        const gm = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = gm > this.strength ? Math.min(gm, this.strength + am / 2e4) : Math.max(gm, this.strength - am / 2e4);
        const Ym = Wn[this.shown];
        Ym && this.precipitation.onAfterRender(mm, this.strength * Ym.rate);
        const cm = (null === Ym || void 0 === Ym ? void 0 : Ym.style) === pn.e ? this.strength * Ym.rate : 0;
        this.rain.set(.35 * cm, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * cm : 0, null)
      }
      dispose() {
        var mm;
        null === (mm = this.precipitation) || void 0 === mm || mm.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Ln = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Cn = {
        clear: Ln,
        rain: {
          ...Ln,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Ln,
          deliveryGold: 1.5
        },
        snow: {
          ...Ln,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Ln,
          smugglerPrice: .75
        }
      },
      Rn = {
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

    function Hn(mm) {
      let {
        controller: xm
      } = mm;
      (0, Pm.h)(jn, null);
      const {
        t: Qm
      } = (0, hm.A)(), am = xm ? xm.getWeather() : "clear";
      if ("clear" === am) return null;
      const {
        modifier: Xm,
        icon: Om,
        nameKey: nm,
        perkKey: gm,
        perk: Ym
      } = Rn[am], cm = Qm(gm, {
        percent: Math.round(100 * Math.abs(Cn[am][Ym] - 1))
      });
      return (0, Am.jsx)(Vm.c, {
        placement: "statBars",
        children: (0, Am.jsxs)("div", {
          className: bm()("GreenvilleWeatherChip", Xm),
          role: "img",
          "aria-label": `${Qm(nm)}: ${cm}`,
          children: [(0, Am.jsx)(Zx.d, {
            name: Om,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Am.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: cm
          })]
        })
      })
    }
    const mg = function(mm, xm, Qm, am) {
      let Km, {
        localPlayerId: Fm
      } = am;
      const bm = new la((mm => {
          Om.k.LK(pa, mm)
        })),
        Vm = new em((mm => {
          Om.k.LK(ym, mm)
        }), bm.holdFor),
        Dm = {
          onGain: () => {
            Km.playSound(Fm, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (mm, xm) => {
            Km.playSound(Fm, "pickUp", .3, 1 + .5 * mm / Math.max(1, xm - 1))
          }
        },
        um = [],
        Pm = {
          open: mm => {
            for (const xm of um) xm !== mm && xm.onMenuClosed();
            (0, Ym.G)()
          },
          close: Ym.p,
          dismiss: Ym.s
        },
        tm = new ZQ((mm => {
          Om.k.LK(JQ, mm)
        }), Pm, ((mm, xm) => {
          Km.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: mm,
            greenvilleOreSellRequestId: xm
          })
        })),
        Jm = new Ax((mm => {
          Om.k.LK(tx, mm)
        }), Pm, ((mm, xm) => {
          Km.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: mm,
            greenvilleDemolitionPickRequestId: xm
          })
        })),
        Am = new ix((mm => {
          Om.k.LK(lx, mm)
        }), Pm, ((mm, xm) => {
          Km.sendMessageToServer("greenvilleGaragePick", {
            garageCar: mm,
            greenvilleGaragePickRequestId: xm
          })
        })),
        Zm = new Ha((mm => {
          Om.k.LK(La, mm)
        })),
        km = new ea((mm => {
          Om.k.LK(Ka, mm)
        }), (mm => {
          Om.k.LK(ya, mm)
        })),
        om = new QO(function(mm) {
          return "profIsland" === mm ? dO : rO
        }(Qm), (mm => {
          Om.k.LK(RX, mm)
        }), (mm => {
          Om.k.LK(HX, mm)
        }), (mm => {
          Om.k.LK(mO, mm)
        })),
        Sm = new ZX((mm => {
          Om.k.LK(JX, mm)
        }), Pm, om);
      let Tm = null,
        rm = null,
        dm = null,
        sm = null;
      const Gm = new xQ((mm => {
          Om.k.LK(Hx, mm)
        }), (mm => {
          Om.k.LK(mQ, mm)
        }), Pm, (mm => {
          Km.sendMessageToServer("greenvilleLumberAction", mm)
        })),
        fm = new MQ((mm => {
          Om.k.LK(BQ, mm)
        }), (mm => {
          Om.k.LK(pQ, mm)
        }), Pm, (mm => {
          Km.sendMessageToServer("greenvilleFarmAction", mm)
        })),
        hm = new EO((mm => {
          Om.k.LK(wO, mm)
        }), Pm, ((mm, xm, Qm) => {
          Km.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: mm,
            smugglerSlot: xm,
            greenvilleSmuggleRequestId: Qm
          })
        }), (() => {
          (0, nm.b)(Km, Fm)
        }));
      um.push(tm, Jm, Am, Gm, fm, hm, Sm);
      let Um = null,
        Nm = null,
        wm = null;
      return {
        onCreate: mm => {
          Km = mm, om.start(mm), Tm = new tX(Zm), rm = new yX(mm, Zm), sm = Qm ? null : new zn(mm, Fm, (mm => {
            Om.k.LK(jn, mm)
          })), dm = new Dn(new cm.c(PX, "greenvilleGame:marketDistance"), (mm => {
            Om.k.LK(Kn, mm)
          }), (xm => {
            mm.sendMessageToServer("greenvilleTutorialAction", xm)
          }), bm.celebrate, om), Um = (0, Ym.P)((0, Xm.createElement)(Xm.Fragment, null, (0, Xm.createElement)(nn, {
            controller: km,
            nav: om
          }), (0, Xm.createElement)(Rm, {
            controller: Vm
          }), (0, Xm.createElement)(ja, {
            controller: bm
          }), (0, Xm.createElement)(bX, {
            market: Zm,
            markers: Tm
          }), (0, Xm.createElement)(En, {
            controller: dm
          }), (0, Xm.createElement)(tn, {
            controller: dm
          }), (0, Xm.createElement)(QX, {
            controller: Zm
          }), (0, Xm.createElement)(fn, {
            controller: dm
          }), (0, Xm.createElement)(fO, {
            controller: km
          }), (0, Xm.createElement)(Hn, {
            controller: sm
          }), (0, Xm.createElement)(Na, {
            controller: km
          }, (0, Xm.createElement)(Gn), (0, Xm.createElement)(oO, {
            controller: om,
            onOpen: Sm.open
          }), (0, Xm.createElement)(yx, {
            sounds: Dm
          }), (0, Xm.createElement)(ca, {
            controller: fm
          }), (0, Xm.createElement)(XX, {
            controller: Zm
          }), (0, Xm.createElement)(tQ, {
            controller: Gm
          })), (0, Xm.createElement)(UO, {
            controller: km
          })), {
            content: (0, Xm.createElement)(Xm.Fragment, null, (0, Xm.createElement)(TQ, {
              controller: tm
            }), (0, Xm.createElement)(px, {
              controller: Jm
            }), (0, Xm.createElement)(qx, {
              controller: Am
            }), (0, Xm.createElement)(PQ, {
              controller: Gm
            }), (0, Xm.createElement)(Ya, {
              controller: fm
            }), (0, Xm.createElement)(zO, {
              controller: hm
            }), (0, Xm.createElement)(AO, {
              controller: Sm,
              nav: om
            })),
            onClose: () => {
              for (const mm of um) mm.onMenuClosed()
            }
          }), Nm = (0, Ym.M)(Sm.open), wm = (0, gm.x)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Sm.open
          })
        },
        onClose: () => {
          var mm;
          Um(), Nm(), wm(), om.dispose(), bm.dispose(), Vm.dispose(), tm.dropPresses(), Jm.dropPresses(), Am.dropPresses(), Tm.waypoints.dispose(), rm.dispose(), Gm.dropPresses(), fm.dropPresses(), dm.dispose(), hm.dropPresses(), null === (mm = sm) || void 0 === mm || mm.dispose()
        },
        onAfterRender: (mm, xm) => {
          var Qm;
          const am = Km.getPositionView(Fm);
          Tm.frame(xm, am), rm.frame(), dm.frame(xm, am), om.frame(xm, am, Km.isLocalPlayerInVehicle()), null === (Qm = sm) || void 0 === Qm || Qm.frame(xm.cameraPosition, om.isInSewers())
        },
        onReceivedMessageFromServer: (mm, xm) => {
          "greenvilleBackpack" === mm ? Vm.Dy(xm) : "greenvilleOreBuyer" === mm ? tm.Dy(xm) : "greenvilleLumberMill" === mm ? Gm.Dy(xm) : "greenvilleDemolition" === mm ? Jm.Dy(xm) : "greenvilleGarage" === mm ? Am.Dy(xm) : "greenvilleFarmBoard" === mm ? fm.Dy(xm) : "greenvilleSmuggler" === mm ? hm.Dy(xm) : "greenvilleMarket" === mm ? Zm.Dy(xm) : "greenvilleHud" === mm ? km.Dy(xm) : "greenvilleLevelUp" === mm ? bm.Dy(xm) : "greenvillePlots" === mm ? om.Dy(xm) : "greenvilleMapMarkers" === mm ? om.receiveMarkers(xm) : "greenvilleTutorial" === mm ? dm.Dy(xm) : "greenvilleWeather" === mm && sm.Dy(xm)
        }
      }
    }
  },
  65747: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => gm,
      h: () => Xm
    });
    const am = 1 / .6;

    function Xm(mm, xm, Qm) {
      return {
        at: mm,
        colours: [xm, Qm],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Om = {
      kind: "smokePuff"
    };

    function nm(mm) {
      const [
        [xm, Qm, am],
        [Xm, Om, nm]
      ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
        minColor: [xm, Qm, am, gm],
        maxColor: [Xm, Om, nm, Ym]
      }, Km = [{
        timeFraction: 0,
        ...cm
      }];
      return mm.hold && Km.push({
        timeFraction: mm.hold,
        ...cm
      }), Km.push({
        timeFraction: 1,
        minColor: [xm, Qm, am, 0],
        maxColor: [Xm, Om, nm, 0]
      }), Km
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.style = mm, this.capacity = xm, this.half = Qm, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, xm, Qm) {
        var am;
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Qm === this.lastFrame) return !1;
        if (this.lastFrame = Qm, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Om = null !== (am = this.particles) && void 0 !== am ? am : this.make(mm, xm, Qm);
        return Om && (Om.moveTo(xm, this.half), Om.emit(Xm)), !0
      }
      make(mm, xm, Qm) {
        if (Qm - this.failedFrame < this.retryFrames && Qm >= this.failedFrame) return null;
        const Xm = mm.createParticles(function(mm, xm) {
          var Qm, Xm;
          return {
            texture: null !== (Qm = mm.texture) && void 0 !== Qm ? Qm : mm.soft ? Om : "square_particle",
            capacity: xm,
            minLifeTime: mm.life[0] / am,
            maxLifeTime: mm.life[1] / am,
            minEmitPower: mm.power[0] * am,
            maxEmitPower: mm.power[1] * am,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * am * am, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (Xm = mm.ramp, Xm.map((mm => {
              let {
                at: xm,
                colours: [
                  [Qm, am, Xm],
                  [Om, nm, gm]
                ],
                alpha: Ym
              } = mm;
              return {
                timeFraction: xm,
                minColor: [Qm, am, Xm, Ym],
                maxColor: [Om, nm, gm, Ym]
              }
            }))) : nm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: xm,
          half: this.half
        });
        return Xm.isLive() ? (this.retryFrames = 0, this.particles = Xm, Xm) : (Xm.dispose(), this.failedFrame = Qm, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66289: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(89);
    class Xm {
      constructor(mm, xm) {
        this.api = mm, this.style = xm, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, am.isMobile)() ? xm.touch : xm.desktop;
        const {
          half: Qm,
          low: Xm,
          high: Om
        } = xm.box;
        this.boxHalfExtents = [Qm, (Om - Xm) / 2, Qm]
      }
      onAfterRender(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qm = performance.now(),
          am = 0 === this.lastMs ? 0 : Math.min(Qm - this.lastMs, 250) / 1e3;
        this.lastMs = Qm;
        const {
          half: Xm,
          low: Om,
          high: nm
        } = this.style.box, gm = Math.hypot(mm[0] - this.last[0], mm[1] - this.last[1], mm[2] - this.last[2]) > Xm;
        if (this.last[0] = mm[0], this.last[1] = mm[1], this.last[2] = mm[2], gm && this.dispose(), (gm || Qm >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Qm + 250, this.roofed = this.hasRoof(mm)), !this.api.particlesEnabled()) return void this.dispose();
        const Ym = this.tier.perS * xm;
        if (this.roofed || Ym <= 0) return void(this.budget = 0);
        const cm = this.at;
        let Km;
        cm[0] = mm[0], cm[1] = mm[1] + (Om + nm) / 2, cm[2] = mm[2], this.system ? (this.budget = Math.min(this.budget + Ym * am, Ym / 4), Km = Math.floor(this.budget), this.budget -= Km) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: cm,
          half: this.boxHalfExtents
        }), Km = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Km > 0 && (this.system.moveTo(cm, this.boxHalfExtents), this.system.emit(Km))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var mm;
        null === (mm = this.system) || void 0 === mm || mm.dispose(), this.system = null
      }
      hasRoof(mm) {
        let [xm, Qm, am] = mm;
        const Xm = Math.floor(xm),
          Om = Math.floor(am);
        let nm = 0;
        for (let gm = Math.floor(Qm) + 1; gm <= Math.floor(Qm) + this.style.box.high; gm++)
          if (nm = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Xm, gm, Om)) ? nm + 1 : 0, nm >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66222: (mm, xm, Qm) => {
    function am(mm) {
      return document.querySelector(`.HotBar [data-inven-idx="${mm}"]`)
    }
    Qm.d(xm, {
      d: () => am
    })
  },
  66293: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      h: () => Ym
    });
    var am = Qm(4797),
      Xm = Qm(65747);

    function Om(mm, xm, Qm, am) {
      let [Xm, Om, nm] = mm;
      return [{
        timeFraction: 0,
        minColor: [Xm, Om, nm, 0]
      }, {
        timeFraction: Qm,
        minColor: [Xm, Om, nm, xm]
      }, {
        timeFraction: am,
        minColor: [Xm, Om, nm, xm]
      }, {
        timeFraction: 1,
        minColor: [Xm, Om, nm, 0]
      }]
    }
    const nm = [8, 12],
      gm = .3,
      Ym = {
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
          minLifeTime: nm[0] / Xm.c,
          maxLifeTime: nm[1] / Xm.c,
          minEmitPower: 1.1 * Xm.c * .8,
          maxEmitPower: 1.1 * Xm.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gm, -1, gm],
          colorGradients: Om([245, 250, 255], .9, .12, .85),
          blendMode: am.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      cm = [.9, 1.2],
      Km = [.04, .1],
      ym = {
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
          minLifeTime: cm[0] / Xm.c,
          maxLifeTime: cm[1] / Xm.c,
          minEmitPower: 14 * Xm.c * .9,
          maxEmitPower: 14 * Xm.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Km[0], -1, Km[0]],
          dir2: [Km[1], -1, Km[1]],
          colorGradients: Om([190, 210, 235], .6, .08, .9),
          blendMode: am.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65945: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => gm,
      i: () => nm
    });
    var am = Qm(1142);
    const Xm = "(max-height: 420px), (max-width: 650px)";

    function Om() {
      return (0, am.b)(Xm)
    }

    function nm(mm) {
      return (0, am.g)(Xm, mm)
    }

    function gm() {
      return (0, am.d)(Xm)
    }
  },
  65959: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    const am = new WeakMap;

    function Xm(mm) {
      let xm = am.get(mm);
      return xm || (xm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, am.set(mm, xm)), xm
    }

    function Om(mm, xm) {
      const Qm = Xm(mm);
      Qm.hidden !== xm && (Qm.hidden = xm, mm.hidden = xm)
    }

    function nm(mm, xm, Qm) {
      const am = Xm(mm);
      am.x === xm && am.y === Qm || (am.x = xm, am.y = Qm, mm.style.translate = `${xm}vw ${Qm}vh`)
    }
  },
  43721: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      f: () => nm
    });
    var am = Qm(10442);
    const Xm = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Om = [150, 150, 150],
      nm = -2147483648;
    class gm {
      constructor(mm) {
        this.averages = mm, this.byId = new Map
      }
      get(mm) {
        var xm, Qm, nm, gm, Ym;
        const cm = this.byId.get(mm);
        if (void 0 !== cm) return cm;
        const Km = null !== (xm = null === (Qm = am.k[mm]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : "",
          ym = Km.split("|")[0],
          em = null !== (nm = this.averages[Km]) && void 0 !== nm ? nm : this.averages[ym],
          Fm = null !== (gm = null !== (Ym = null === em || void 0 === em ? void 0 : em[0]) && void 0 !== Ym ? Ym : Xm[ym]) && void 0 !== gm ? gm : 0 === (null === em || void 0 === em ? void 0 : em.length) ? null : Om;
        return this.byId.set(mm, Fm), Fm
      }
      getDrawnIds() {
        const mm = new Uint8Array(65536);
        for (let xm = 1; xm < 65536; xm++) void 0 !== am.k[xm] && null !== this.get(xm) && (mm[xm] = 1);
        return mm
      }
      drawPixel(mm, xm, Qm, am, Xm, Om) {
        const gm = function(mm, xm, Qm) {
            const am = mm - xm + (mm - Qm);
            return Math.max(.65, Math.min(1.2, .97 + .055 * am))
          }(am, Xm === nm ? am : Xm, Om === nm ? am : Om),
          Ym = this.get(Qm);
        mm[xm] = Ym[0] * gm, mm[xm + 1] = Ym[1] * gm, mm[xm + 2] = Ym[2] * gm, mm[xm + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);