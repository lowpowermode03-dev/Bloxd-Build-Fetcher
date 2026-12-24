export const id = 22;
export const ids = [22];
export const modules = {
  42359: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Ri,
      h: () => Wi
    });
    var ei = Ui(80);

    function Ri(ii) {
      return li(ii, Gi)
    }

    function Wi(ii) {
      return li(ii, Ii)
    }

    function mi(ii) {
      return `${Math.floor(ii/60)}:${String(ii%60).padStart(2,"0")}`
    }

    function li(ii, ui) {
      const [, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        if (0 === ii) return;
        const ei = window.setInterval((() => {
          const ei = ui(ii);
          Ui((ui => (null === ui || void 0 === ui ? void 0 : ui.endsAt) === ii && ui.value === ei ? ui : {
            endsAt: ii,
            value: ei
          }))
        }), 250);
        return () => {
          window.clearInterval(ei)
        }
      }), [ii, ui]), ui(ii)
    }

    function Gi(ii) {
      return (ii - performance.now()) / 1e3
    }

    function Ii(ii) {
      return Math.max(0, Math.ceil(Gi(ii)))
    }
  },
  42389: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri
    });
    const ei = [{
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

    function Ri(ii, ui, Ui) {
      const Ri = Math.abs(ii - ui),
        Wi = Date.now() - Ui;
      for (const mi of ei)
        if (ii < mi.maxDist) return Ri >= mi.hardUpdateDist || Wi > mi.timeBetweenSoftChecks && Ri >= mi.softUpdateDist;
      return !1
    }
  },
  43232: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(43237);
    async function Ri() {
      const {
        averageColors: ii
      } = await Ui.e(9).then((() => Ui(39557)));
      return new ei.b(ii)
    }
  },
  65724: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(42389),
      Ri = Ui(1470),
      Wi = Ui(1521),
      mi = Ui(65478),
      li = Ui(65732);
    class Gi {
      constructor(ii, ui) {
        var Ui;
        this.classes = ii, this.distanceKey = ui, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.JD = !1, this.vY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.vY), null === (Ui = window.visualViewport) || void 0 === Ui || Ui.addEventListener("resize", this.vY)
      }
      bindMarker(ii) {
        const ui = this.refs.get(ii);
        if (ui) return ui;
        const Ui = ui => {
          var ei;
          null === (ei = this.markers.get(ii)) || void 0 === ei || ei.stopObserving(), this.markers.delete(ii), ui && !this.JD ? (this.markers.set(ii, this.mount(ui)), this.refs.set(ii, Ui)) : this.refs.delete(ii)
        };
        return this.refs.set(ii, Ui), Ui
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ii) {
        this.render = ii
      }
      update(ii, ui, Ui, ei, Ri) {
        const Wi = this.markers.get(ii);
        Wi && (Wi.target ??= [0, 0, 0], Wi.target[0] = ui, Wi.target[1] = Ui, Wi.target[2] = ei, this.place(Wi), this.ge(Wi, Ri && Math.hypot(ui - Ri[0], Ui - Ri[1], ei - Ri[2])))
      }
      toggleClass(ii, ui, Ui) {
        var ei;
        null === (ei = this.markers.get(ii)) || void 0 === ei || ei.root.classList.toggle(ui, Ui)
      }
      dispose() {
        var ii;
        this.JD = !0, window.removeEventListener("resize", this.vY), null === (ii = window.visualViewport) || void 0 === ii || ii.removeEventListener("resize", this.vY);
        for (const ui of this.markers.values()) ui.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ii) {
        const {
          render: ui,
          viewport: Ui
        } = this;
        if (!ui || !ii.target) return;
        const ei = (50 - ui.screenBandPct.y) / 100 * Ui.height,
          Ri = {
            x: ii.halfSize.width + 8,
            top: ii.halfSize.height + 8,
            bottom: ii.halfSize.height + ii.labelsBelow + ei
          },
          Wi = ui.projectWorldPosToViewport(ii.target),
          Gi = null !== Wi && void 0 !== Wi ? Wi : ui.projectWorldPosToScreenPos(ii.target),
          Ii = (0, li.c)({
            x: Gi.x,
            y: Gi.y,
            text: Wi
          }, Ri, Ui);
        (0, mi.b)(ii.root, Math.round(100 * Ii.x) / 100, Math.round(100 * Ii.y) / 100)
      }
      ge(ii, ui) {
        if (null === ui) return void(null !== ii.metres && (ii.metres = null, ii.distance.textContent = ""));
        const Ui = Date.now();
        (null === ii.metres || (0, ei.c)(ui, ii.metres, ii.metresShownAt)) && (ii.metres = Math.round(ui), ii.metresShownAt = Ui, ii.distance.textContent = (0, Ri.C)(Wi.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ii.metres)
        }))
      }
      mount(ii) {
        const ui = {
            root: ii,
            distance: ii.querySelector(`.${this.classes.distance}`),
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
          Ui = ii.querySelector(`.${this.classes.labels}`),
          ei = new ResizeObserver((() => {
            ui.halfSize = {
              width: Math.max(ii.offsetWidth, Ui.offsetWidth) / 2,
              height: ii.offsetHeight / 2
            }, ui.labelsBelow = Ui.offsetTop + Ui.offsetHeight - ii.offsetHeight, this.place(ui)
          }));
        return ei.observe(ii, {
          box: "border-box"
        }), ei.observe(Ui, {
          box: "border-box"
        }), ui.stopObserving = () => {
          ei.disconnect()
        }, ui
      }
    }
  },
  65270: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => mi,
      h: () => li,
      k: () => Ii,
      m: () => Si,
      p: () => Pi,
      s: () => vi
    });
    const ei = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Ri = [0, 1, 2, 0, 2, 3],
      Wi = [4, 5];

    function mi(ii, ui, Ui, ei, Ri) {
      for (let mi = 0; mi < 6; mi++) Wi.includes(mi) === Ri && Di(ii, ui, Ui, ei, mi)
    }

    function li(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < 6; Ri++) Di(ii, ui, Ui, ei, Ri)
    }

    function Gi(ii, ui, Ui, ei, Ri) {
      for (let Wi = 0; Wi < 3; Wi++) {
        const [mi, Gi] = [(Wi + 1) % 3, (Wi + 2) % 3];
        for (const Ii of [-1, 1])
          for (const vi of [-1, 1]) {
            const Si = [Ui[0], Ui[1], Ui[2]];
            Si[mi] += Ii * ei[mi] / 2, Si[Gi] += vi * ei[Gi] / 2;
            const Pi = [Ri, Ri, Ri];
            Pi[Wi] = ei[Wi] + Ri, li(ii, ui, Si, Pi)
          }
      }
    }

    function Ii(ii, ui, Ui, Wi, mi) {
      for (let li = 0; li < 6; li++)
        for (const Gi of [0, 1]) {
          const [Ii, vi, Si] = [Gi + 2, Gi + 1, (Gi + 3) % 4], Pi = ii.length / 3;
          for (const [ui, Ri] of [
              [Gi, vi],
              [Ii, vi],
              [Ii, Si],
              [Gi, Si]
            ])
            for (let Gi = 0; Gi < 3; Gi++) {
              const Ii = ei[3 * (4 * li + ui) + Gi],
                vi = ei[3 * (4 * li + Ri) + Gi];
              ii.push((Ii + (vi - Ii) * mi) * Wi / 2 + Ui[Gi])
            }
          for (const ii of Ri) ui.push(Pi + ii)
        }
    }

    function vi(ii, ui, Ui) {
      const ei = [ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2]],
        Ri = [(ii[0] + ui[0]) / 2, (ii[1] + ui[1]) / 2, (ii[2] + ui[2]) / 2],
        Wi = [];
      for (let mi = 0; mi < 3; mi++) {
        const li = (mi + 1) % 3,
          Gi = (mi + 2) % 3;
        for (const Ii of [ii[li], ui[li]])
          for (const vi of [ii[Gi], ui[Gi]]) {
            const ii = [0, 0, 0],
              ui = [Ui, Ui, Ui];
            ii[mi] = Ri[mi], ui[mi] = ei[mi] + Ui, ii[li] = Ii, ii[Gi] = vi, Wi.push([ii, ui])
          }
      }
      return Wi
    }

    function Si(ii, ui, Ui) {
      const ei = ui[0][0],
        Ri = [],
        Wi = [];
      for (const [mi, Gi] of ui) li(Ri, Wi, [mi[0] - ei[0], mi[1] - ei[1], mi[2] - ei[2]], Gi);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Pi(ii, ui, Ui, ei) {
      const Ri = [],
        Wi = [];
      for (const [mi, Gi, Ii, vi, Si, Pi] of ui) li(Ri, Wi, [vi + .5, Si + .5, Pi + .5], [mi, Gi, Ii]);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Di(ii, ui, Ui, Wi, mi) {
      let [li, Gi, Ii] = Ui, [vi, Si, Pi] = Wi;
      const Di = ii.length / 3;
      for (let Ri = 4 * mi; Ri < 4 * mi + 4; Ri++) ii.push(ei[3 * Ri] * vi / 2 + li, ei[3 * Ri + 1] * Si / 2 + Gi, ei[3 * Ri + 2] * Pi / 2 + Ii);
      for (const ei of Ri) ui.push(Di + ei)
    }
  },
  65456: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => li
    });
    var ei = Ui(171),
      Ri = Ui(39328),
      Wi = Ui(6599);

    function mi(ii) {
      const ui = (0, Wi.c)(ii);
      return (0, ei.Mb)(ii, void 0 === ui ? void 0 : (0, Ri.displayNameOf)(ui))
    }

    function li(ii, ui) {
      return ii(mi(ui))
    }
  },
  65743: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Lm
    });
    const ei = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Ri = Ui(80),
      Wi = Ui(31),
      mi = Ui(65752),
      li = Ui(4575),
      Gi = Ui(4573),
      Ii = Ui(65724),
      vi = Ui(4800);
    const Si = "greenvilleBackpackView";
    class Pi {
      constructor(ii, ui) {
        this.dS = ii, this.onCentredBurst = ui, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      oS(ii) {
        if ("hide" === ii[0]) this.view = null;
        else if ("show" === ii[0]) {
          var ui, Ui;
          const [, ei, Ri, Wi, mi] = ii;
          this.view = {
            bag: ei,
            capacity: Ri,
            shardsPerItem: Wi,
            pile: mi.flatMap((ii => {
              let [ui, Ui] = ii;
              return Array(Ui).fill(ui)
            })),
            total: mi.reduce(((ii, ui) => {
              let [, Ui] = ui;
              return ii + Ui
            }), 0),
            contents: mi,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (ui = null === (Ui = this.view) || void 0 === Ui ? void 0 : Ui.unload) && void 0 !== ui ? ui : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ii[0]} with no backpack shown`);
          if ("unload" === ii[0]) {
            const ui = this.view.total >= this.view.capacity && !(0, vi.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ii[1],
                bursting: ui
              }
            }, ui && this.startBurst()
          } else {
            var ei, Ri;
            const ui = ii[1],
              Ui = this.view.contents.find((ii => {
                let [Ui] = ii;
                return Ui === ui
              })),
              Wi = this.view.contents.filter((ii => {
                let [Ui] = ii;
                return Ui !== ui
              })),
              mi = null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ei ? ei : 0,
              li = null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui[2]) && void 0 !== Ri ? Ri : 0;
            "shard" === ii[0] ? this.view = {
              ...this.view,
              contents: [...Wi, [ui, mi, li + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Wi, [ui, mi + 1, 0]],
              pile: [...this.view.pile, ui],
              arrival: {
                item: ui,
                token: ++this.arrivalToken,
                fromShards: li > 0
              }
            }
          }
        }
        this.dS(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ii;
          this.burstTimer = null;
          const ui = null === (ii = this.view) || void 0 === ii ? void 0 : ii.unload;
          ui && (this.view = {
            ...this.view,
            unload: {
              ...ui,
              bursting: !1
            }
          }, this.dS(this.view))
        }), 900)
      }
    }
    var Di = Ui(1320),
      Zi = Ui.n(Di),
      Xi = Ui(42352),
      Qi = Ui(2778),
      zi = Ui(5671),
      Yi = Ui(1928);
    const di = Ui.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const si = Ui.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Oi = Ui(1366);
    const ti = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: di,
          front: si
        }
      },
      Ti = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      qi = (0, Ri.forwardRef)((function(ii, ui) {
        let {
          bag: Ui,
          contents: ei,
          pile: Ri,
          capacity: Wi,
          full: mi,
          children: li
        } = ii;
        const Gi = ti[Ui];
        return (0, Oi.jsxs)("div", {
          ref: ui,
          className: Zi()("GreenvilleBackpackBag", Gi.className, {
            Full: mi
          }),
          children: [li, (0, Oi.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Gi.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Ui && (0, Oi.jsx)(ri, {
            contents: ei,
            capacity: Wi
          }), "basket" === Ui && (0, Oi.jsx)(ki, {
            pile: Ri
          }), null !== Gi.front && (0, Oi.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Gi.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function gi() {
      for (const {
          back: ii,
          front: ui
        }
        of Object.values(ti))
        for (const Ui of null === ui ? [ii] : [ii, ui]) {
          const ii = new Image;
          ii.src = Ui, ii.decode().catch((ii => {
            console.error("[greenville] bag art failed to load", Ui, ii)
          }))
        }
    }

    function ri(ii) {
      let {
        contents: ui,
        capacity: Ui
      } = ii;
      const ei = [...ui].sort(((ii, ui) => {
        let [Ui] = ii, [ei] = ui;
        return Ui.localeCompare(ei)
      }));
      let Ri = 0;
      return (0, Oi.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: ei.map((ii => {
          let [ui, ei] = ii;
          const Wi = Math.min(1 - Ri, ei / Ui),
            mi = (0, Oi.jsx)(ji, {
              item: ui,
              below: Ri,
              share: Wi
            }, ui);
          return Ri += Wi, mi
        }))
      })
    }

    function ki(ii) {
      let {
        pile: ui
      } = ii;
      return (0, Oi.jsx)(Oi.Fragment, {
        children: ui.map(((ii, ui) => {
          const [Ui, ei, Ri] = Ti[ui];
          return (0, Oi.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Ui}%`,
              top: `${ei}%`,
              rotate: `${Ri}deg`
            },
            children: (0, Oi.jsx)(Qi.c, {
              itemName: ii,
              amount: 0
            })
          }, ui)
        }))
      })
    }
    const ji = (0, Ri.memo)((function(ii) {
      let {
        item: ui,
        below: Ui,
        share: ei
      } = ii;
      return (0, Oi.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Ui})`,
          height: `calc(var(--rise) * ${ei} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ii, Ui) => (0, Oi.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Oi.jsx)(Qi.c, {
            itemName: ui,
            amount: 0
          })
        }, Ui)))
      })
    }));
    var ni = Ui(96),
      Vi = Ui(22),
      Hi = Ui(2586),
      Ei = Ui(1470);
    const fi = [{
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

    function Ni(ii, ui) {
      const Ui = ii.getBoundingClientRect(),
        ei = ui.left + ui.width / 2 - (Ui.left + Ui.width / 2);
      return ii.animate([{
        transform: `translate(${ei}px, ${ui.bottom-Ui.bottom}px) scale(${ui.width/Ui.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function yi(ii) {
      let {
        view: ui,
        bursting: Ui,
        leaving: ei,
        bagRef: Wi,
        cornerBag: mi,
        leftFrom: li
      } = ii;
      const {
        t: Gi
      } = (0, Ei.H)(), {
        isTouchScreen: Ii
      } = (0, Vi.j)(["isTouchScreen"]), Si = (0, Ri.useRef)(null), Pi = (0, Ri.useRef)(Ui).current;
      return (0, Ri.useLayoutEffect)((() => {
        const ii = Si.current,
          ui = Pi || (0, vi.e)() ? null : Ni(ii, mi.current.getBoundingClientRect());
        return () => {
          li.current = ii.getBoundingClientRect(), null === ui || void 0 === ui || ui.cancel()
        }
      }), [Pi, mi, li]), (0, Ri.useLayoutEffect)((() => {
        if (!Ui || (0, vi.e)()) return;
        const ii = Wi.current.animate(fi, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ii.cancel()
        }
      }), [Ui, Wi]), (0, ni.createPortal)((0, Oi.jsxs)("div", {
        className: Zi()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === ui.bag,
          Bursting: Ui,
          Leaving: ei
        }),
        role: "status",
        children: [(0, Oi.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Gi("basket" === ui.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Oi.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Oi.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Oi.jsx)("div", {
            ref: Si,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Oi.jsx)(qi, {
              ref: Wi,
              bag: ui.bag,
              contents: ui.contents,
              pile: ui.pile,
              capacity: ui.capacity,
              full: !Ui
            })
          })]
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === ui.bag && Gi("greenvilleGame:basketReturnClerk"), "rucksack" === ui.bag && Ii && Gi("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === ui.bag && !Ii && (0, Oi.jsxs)(Oi.Fragment, {
            children: [(0, Oi.jsx)(Hi.c, {
              noaAction: "SpecialAction2"
            }), Gi("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Ki = Ui(2616),
      ci = Ui(65757);
    const oi = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Fi = 1;

    function xi(ii) {
      let {
        x: ui,
        y: Ui
      } = ii;
      return {
        x: Math.min(Math.max(ui, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Ui, 32), window.innerHeight - 32)
      }
    }

    function ai(ii) {
      let {
        unload: ui,
        from: Ui
      } = ii;
      const ei = (0, zi.c)(),
        [Wi, mi] = (0, Ri.useState)([]),
        [li, Gi] = (0, Ri.useState)([]),
        Ii = (0, Ri.useRef)(null),
        Si = (0, Ri.useRef)(null === ui || void 0 === ui ? void 0 : ui.token);
      (0, Ri.useLayoutEffect)((() => {
        if (null !== ui && ui.token !== Si.current && (Si.current = ui.token, !ei && !(0, vi.e)())) {
          const ii = function(ii, ui) {
            const Ui = Math.max(1, Math.min(4, Math.floor(14 / ii.items.length))),
              ei = [];
            for (const [Wi, mi] of ii.items) {
              const ii = Math.min(mi, Ui);
              for (let ui = 0; ui < ii; ui++) ei.push({
                item: Wi,
                gain: ui === ii - 1 ? mi : null
              })
            }
            const Ri = {
              x: ui.left + ui.width / 2,
              y: ui.top + .55 * ui.height
            };
            return ei.map(((ii, Ui) => {
              let {
                item: Wi,
                gain: mi
              } = ii;
              const li = (240 * (Ui + .5) / ei.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Gi = ui.height * (.6 + .35 * Math.random());
              return {
                id: Fi++,
                item: Wi,
                order: Ui,
                from: Ri,
                burstTo: xi({
                  x: Ri.x + Math.cos(li) * Gi,
                  y: Ri.y + Math.sin(li) * Gi
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: mi
              }
            }))
          }(ui, Ui.current.getBoundingClientRect());
          mi((ui => [...ui, ...ii]))
        }
      }), [ui]), (0, Ri.useEffect)((() => () => {
        var ii;
        null === (ii = Ii.current) || void 0 === ii || ii.cancel()
      }), []);
      const Pi = (0, Ri.useCallback)(((ii, ui) => {
          var Ui;
          null !== ui && void 0 !== ui && ui.slot && (null === (Ui = Ii.current) || void 0 === Ui || Ui.cancel(), Ii.current = ui.element.animate(oi, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== ui && null !== ii.gain) {
            const Ui = ui.element.getBoundingClientRect(),
              ei = {
                id: ii.id,
                item: ii.item,
                count: ii.gain,
                at: {
                  x: Ui.left + Ui.width / 2,
                  y: Ui.top
                }
              };
            Gi((ii => [...ii, ei]))
          }
          mi((ui => ui.filter((ui => ui.id !== ii.id))))
        }), []),
        Di = (0, Ri.useCallback)((ii => {
          Gi((ui => ui.filter((ui => ui.id !== ii))))
        }), []);
      return (0, ni.createPortal)((0, Oi.jsxs)(Oi.Fragment, {
        children: [Wi.map((ii => (0, Oi.jsx)(Mi, {
          flight: ii,
          onLanded: Pi
        }, ii.id))), li.map((ii => (0, Oi.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ii.at.x,
            top: ii.at.y
          },
          onAnimationEnd: () => {
            Di(ii.id)
          },
          children: ["+", ii.count, (0, Oi.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Oi.jsx)(Qi.c, {
              itemName: ii.item,
              amount: 0
            })
          })]
        }, ii.id)))]
      }), document.body)
    }

    function Ai(ii, ui, Ui) {
      let {
        x: ei,
        y: Ri
      } = ii;
      return `translate(${ei}px, ${Ri}px) scale(${ui}) rotate(${Ui}deg)`
    }

    function Mi(ii) {
      let {
        flight: ui,
        onLanded: Ui
      } = ii;
      const ei = (0, Ri.useRef)(null);
      return (0, Ri.useEffect)((() => {
        const {
          from: ii,
          burstTo: Ri,
          spinDeg: Wi,
          order: mi
        } = ui, li = ei.current, Gi = li.animate([{
          transform: Ai(ii, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Ai(Ri, 1.3, Wi),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * mi,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Ii = null;
        return Gi.onfinish = () => {
          const ii = function(ii) {
            const ui = Ki.gameBridge.latest("hotbar").items.findIndex((ui => (null === ui || void 0 === ui ? void 0 : ui.name) === ii)),
              Ui = -1 === ui ? null : (0, ci.d)(ui);
            if (null !== Ui) return {
              element: Ui,
              slot: !0
            };
            const ei = document.querySelector(".HotBar");
            return null === ei ? null : {
              element: ei,
              slot: !1
            }
          }(ui.item);
          if (null === ii) return void Ui(ui, null);
          const ei = ii.element.getBoundingClientRect();
          Ii = li.animate([{
            transform: Ai(Ri, 1.3, Wi),
            easing: "ease-out"
          }, {
            transform: Ai({
              x: Ri.x,
              y: Ri.y - 24
            }, 1.4, 1.1 * Wi),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Ai({
              x: ei.left + ei.width / 2,
              y: ei.top + ei.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * mi,
            fill: "both"
          }), Ii.onfinish = () => {
            Ui(ui, ii)
          }
        }, () => {
          Gi.onfinish = null, Gi.cancel(), null !== Ii && (Ii.onfinish = null, Ii.cancel())
        }
      }), [ui, Ui]), (0, Oi.jsx)("div", {
        ref: ei,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Oi.jsx)(Qi.c, {
          itemName: ui.item,
          amount: 0
        })
      })
    }
    const bi = 1800,
      Ji = [{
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
      wi = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Bi = 1;

    function Li(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Si, null), (0, Ri.useEffect)(gi, []);
      const Ui = ui.getView();
      return null === Ui ? null : (0, Oi.jsx)(Xi.g, {
        placement: "bottomLeft",
        children: (0, Oi.jsx)(Ci, {
          view: Ui
        })
      })
    }

    function Ci(ii) {
      let {
        view: ui
      } = ii;
      const Ui = (0, zi.c)(),
        [ei, Wi] = (0, Ri.useState)([]),
        mi = (0, Ri.useRef)(null),
        li = (0, Ri.useRef)(null),
        Gi = (0, Ri.useRef)(null),
        Ii = (0, Ri.useRef)(null),
        Si = (0, Ri.useRef)([]),
        Pi = (0, Ri.useRef)({
          arrival: ui.arrival,
          showToken: ui.showToken
        }),
        {
          arrival: Di,
          showToken: Xi,
          unload: Yi
        } = ui,
        di = null !== Yi && Yi.bursting;
      (0, Ri.useLayoutEffect)((() => {
        var ii;
        if (Xi !== Pi.current.showToken) Wi([]);
        else if (null !== Di && Di.token !== (null === (ii = Pi.current.arrival) || void 0 === ii ? void 0 : ii.token) && !(0, vi.e)()) {
          const ii = {
            id: Bi++,
            item: Di.item,
            fromShards: Di.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Wi((ui => ui.length < 6 ? [...ui, ii] : ui))
        }
        Pi.current = {
          arrival: Di,
          showToken: Xi
        }
      }), [Di, Xi]), (0, Ri.useEffect)((() => () => {
        for (const ii of Si.current) ii.cancel()
      }), []);
      const si = (0, Ri.useCallback)((() => {
          for (const ii of Si.current) ii.cancel();
          Si.current = [mi.current.animate(Ji, {
            duration: 300,
            easing: "ease-out"
          }), Ii.current.animate(wi, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        ti = (0, Ri.useCallback)((ii => {
          Wi((ui => ui.filter((ui => ui.id !== ii)))), si()
        }), [si]),
        Ti = ui.total - ei.length,
        gi = Ti >= ui.capacity,
        ri = function(ii) {
          const [ui, Ui] = (0, Ri.useState)(null);
          return (0, Ri.useLayoutEffect)((() => {
            if (!ii) return void Ui(null);
            Ui("shown");
            const ui = window.setTimeout((() => {
                Ui("leaving")
              }), bi),
              ei = window.setTimeout((() => {
                Ui(null)
              }), 2050);
            return () => {
              window.clearTimeout(ui), window.clearTimeout(ei)
            }
          }), [ii]), ui
        }("basket" === ui.bag && gi),
        ki = !Ui && ("basket" === ui.bag ? null !== ri : gi || di);
      (0, Ri.useLayoutEffect)((() => {
        const ii = Gi.current;
        if (ki || null === ii) return;
        if (Gi.current = null, (0, vi.e)()) return;
        const ui = Ni(mi.current, ii);
        return () => {
          ui.cancel()
        }
      }), [ki]);
      const ji = ui.contents.map((ii => {
          let [Ui, Ri, Wi] = ii;
          const mi = ei.filter((ii => ii.item === Ui)),
            li = mi.some((ii => ii.fromShards));
          return [Ui, Ri - mi.length, li ? ui.shardsPerItem : Wi]
        })),
        ni = ji.filter((ii => {
          let [, ui, Ui] = ii;
          return ui > 0 || Ui > 0
        })).reverse().slice(0, 4);
      return (0, Oi.jsxs)("div", {
        className: Zi()("GreenvilleBackpack", {
          Basket: "basket" === ui.bag,
          Away: ki
        }),
        children: [(0, Oi.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Oi.jsx)("span", {
            ref: Ii,
            className: Zi()("GreenvilleBackpackTotal", {
              Full: gi
            }),
            children: Ti
          }), (0, Oi.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", ui.capacity]
          })]
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Oi.jsx)(qi, {
            ref: mi,
            bag: ui.bag,
            contents: ji,
            pile: ui.pile.slice(0, ui.pile.length - ei.length),
            capacity: ui.capacity,
            full: gi,
            children: ei.map((ii => (0, Oi.jsx)(uu, {
              drop: ii,
              onLanded: ti
            }, ii.id)))
          }), ki && (0, Oi.jsx)(yi, {
            view: ui,
            bursting: di,
            leaving: "leaving" === ri,
            bagRef: li,
            cornerBag: mi,
            leftFrom: Gi
          }), (0, Oi.jsx)(ai, {
            unload: Yi,
            from: ki ? li : mi
          }), (0, Oi.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: ni.length > 0 && (0, Oi.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: ni.map((ii => {
                let [Ui, ei, Ri] = ii;
                return (0, Oi.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Oi.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Oi.jsx)(Qi.c, {
                      itemName: Ui,
                      amount: 0
                    })
                  }), ei > 0 && (0, Oi.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", ei]
                  }), Ri > 0 && (0, Oi.jsx)(iu, {
                    shards: Ri,
                    shardsPerItem: ui.shardsPerItem
                  })]
                }, Ui)
              }))
            })
          })]
        })]
      })
    }

    function iu(ii) {
      let {
        shards: ui,
        shardsPerItem: Ui
      } = ii;
      return (0, Oi.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Ui
        }, ((ii, Ui) => (0, Oi.jsx)("span", {
          className: Zi()("GreenvilleBackpackShard", {
            Filled: Ui < ui
          })
        }, Ui)))
      })
    }

    function uu(ii) {
      let {
        drop: ui,
        onLanded: Ui
      } = ii;
      const ei = (0, Ri.useRef)(null);
      return (0, Ri.useLayoutEffect)((() => {
        const {
          driftEm: ii,
          spinDeg: Ri
        } = ui, Wi = ei.current.animate([{
          transform: `translate(${ii}em, -3.2em) rotate(${Ri}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ii}em, -2.4em) rotate(${.7*Ri}deg) scale(1.1)`,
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
        return Wi.onfinish = () => {
          Ui(ui.id)
        }, () => {
          Wi.onfinish = null, Wi.cancel()
        }
      }), [ui, Ui]), (0, Oi.jsx)("div", {
        ref: ei,
        className: "GreenvilleBackpackFalling",
        children: (0, Oi.jsx)(Qi.c, {
          itemName: ui.item,
          amount: 0
        })
      })
    }
    var Uu = Ui(10232),
      eu = Ui(4538),
      Ru = Ui(1557),
      Wu = Ui(4945);
    const mu = "gold",
      lu = "Gold Coin";

    function Gu() {
      var ii, ui;
      return null !== (ii = null === (ui = (0, eu.o)("currencyAmounts")) || void 0 === ui ? void 0 : ui[mu].amount) && void 0 !== ii ? ii : 0
    }
    const Iu = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      vu = [{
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
    let Su = 1;

    function Pu(ii) {
      var ui;
      let {
        sounds: Ui
      } = ii;
      const ei = null === (ui = (0, eu.o)("currencyAmounts")) || void 0 === ui ? void 0 : ui[mu];
      return !ei || ei.hidden ? null : (0, Oi.jsx)(Du, {
        gold: ei.amount,
        sounds: Ui
      })
    }

    function Du(ii) {
      let {
        gold: ui,
        sounds: Ui
      } = ii;
      const ei = (0, zi.c)(),
        [Wi, mi] = (0, Ri.useState)([]),
        li = (0, Ri.useRef)(null),
        Gi = (0, Ri.useRef)(null),
        Ii = (0, Ri.useRef)(null),
        Si = (0, Ri.useRef)(null),
        Pi = (0, Ri.useRef)(ui);
      (0, Ri.useLayoutEffect)((() => {
        const ii = ui - Pi.current;
        if (Pi.current = ui, !(ii <= 0) && (Ui.onGain(), !ei && !(0, vi.e)())) {
          const ui = function(ii) {
            const ui = Math.max(1, Math.min(8, Math.floor(ii))),
              Ui = Math.floor(ii / ui),
              ei = [];
            for (let Ri = 0; Ri < ui; Ri++) {
              const Wi = -Math.PI / 2 + (1 === ui ? 0 : 2.4 * (Ri / (ui - 1) - .5)) + .3 * (Math.random() - .5),
                mi = 40 + 35 * Math.random();
              ei.push({
                id: Su++,
                burst: {
                  x: Math.cos(Wi) * mi,
                  y: Math.sin(Wi) * mi
                },
                gold: Ri === ui - 1 ? ii - Ui * (ui - 1) : Ui,
                delayMs: 45 * Ri,
                step: Ri,
                steps: ui
              })
            }
            return ei
          }(ii);
          mi((ii => [...ii, ...ui.slice(0, Math.max(0, 24 - ii.length))]))
        }
      }), [ui]), (0, Ri.useEffect)((() => () => {
        var ii;
        null === (ii = Ii.current) || void 0 === ii || ii.cancel()
      }), []), (0, Ri.useLayoutEffect)((() => () => {
        Wu.f.setInFlight(mu, 0)
      }), []);
      const Di = (0, Ri.useCallback)(((ii, ui) => {
          Si.current = ui, Ui.onCoinLanded(ii.step, ii.steps), mi((ui => ui.filter((ui => {
            let {
              id: Ui
            } = ui;
            return Ui !== ii.id
          }))))
        }), [Ui]),
        Zi = Wi.length,
        Xi = (0, Ri.useRef)(Zi);
      (0, Ri.useEffect)((() => {
        var ii, ui;
        Zi < Xi.current && (null === (ii = Ii.current) || void 0 === ii || ii.cancel(), Ii.current = (null !== (ui = Si.current) && void 0 !== ui ? ui : li.current).animate(0 === Zi ? vu : Iu, {
          duration: 0 === Zi ? 380 : 160,
          easing: "ease-out"
        }));
        Xi.current = Zi
      }), [Zi]);
      const Yi = Wi.reduce(((ii, ui) => ii + ui.gold), 0);
      return (0, Ri.useLayoutEffect)((() => {
        Wu.f.setInFlight(mu, Yi)
      }), [Yi]), (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(Ru.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, Oi.jsxs)("div", {
            ref: li,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Oi.jsx)("span", {
              ref: Gi,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Oi.jsx)(Qi.c, {
                itemName: lu,
                amount: 0
              })
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Uu.e)(Math.max(0, ui - Yi))
            })]
          })
        }), (0, ni.createPortal)(Wi.map((ii => (0, Oi.jsx)(Zu, {
          coin: ii,
          target: Gi,
          onLanded: Di
        }, ii.id))), document.body)]
      })
    }

    function Zu(ii) {
      let {
        coin: ui,
        target: Ui,
        onLanded: ei
      } = ii;
      const Wi = (0, Ri.useRef)(null),
        [mi] = (0, Ri.useState)((() => Wu.f.getLanding(mu))),
        [li, Gi] = (0, Ri.useState)(null !== mi);
      return (0, Ri.useEffect)((() => {
        const ii = (null !== mi && void 0 !== mi ? mi : Ui.current).getBoundingClientRect(),
          {
            burst: Ri
          } = ui,
          li = window.innerWidth / 2,
          Ii = window.innerHeight / 2,
          vi = ii.left + ii.width / 2,
          Si = ii.top + ii.height / 2,
          Pi = Wi.current.animate([{
            transform: `translate(${li}px, ${Ii}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${li+.7*Ri.x}px, ${Ii+.7*Ri.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${li+Ri.x}px, ${Ii+Ri.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${li+Ri.x}px, ${Ii+Ri.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${vi}px, ${Si}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: ui.delayMs,
            fill: "both"
          });
        let Di = Pi;
        Di.onfinish = () => {
          ei(ui, mi)
        };
        const Zi = Wu.f.subscribe((() => {
          var ii;
          if (null === mi || Di !== Pi || Wu.f.hasLanding(mu, mi)) return;
          const Ri = Ui.current.getBoundingClientRect();
          Pi.commitStyles(), Di = Wi.current.animate([{
            transform: `translate(${Ri.left+Ri.width/2}px, ${Ri.top+Ri.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + ui.delayMs - Number(null !== (ii = Pi.currentTime) && void 0 !== ii ? ii : 0)),
            easing: "ease-in",
            fill: "both"
          }), Di.onfinish = () => {
            ei(ui, null)
          }, Pi.onfinish = null, Pi.cancel(), Gi(!1)
        }));
        return () => {
          Zi(), Di.onfinish = null, Di.cancel()
        }
      }), [ui, Ui, mi, ei]), (0, Oi.jsx)("div", {
        ref: Wi,
        className: Zi()("GreenvilleGoldCoin", {
          IntoMenu: li
        }),
        children: (0, Oi.jsx)(Qi.c, {
          itemName: lu,
          amount: 0
        })
      })
    }
    var Xu = Ui(45332);
    class Qu {
      constructor(ii) {
        this.onTimedOut = ii, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xu.d;
        this.timer ??= setTimeout(this.onTimeout, ii)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class zu {
      constructor(ii, ui) {
        this.send = ii, this.onAnswersTimedOut = ui, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ii = performance.now();
          for (; this.unanswered.length > 0 && ii - this.unanswered[0].sentAtMs >= Xu.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Qu(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ii => {
          let {
            request: ui
          } = ii;
          return ui
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(ii) {
        const ui = this.nextId++;
        this.unanswered.push({
          request: ii,
          id: ui,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ii, ui)
      }
      takeAnswer(ii) {
        const ui = this.unanswered.findIndex((ui => ui.id === ii));
        if (-1 === ui) return null;
        const {
          request: Ui
        } = this.unanswered[ui];
        return this.unanswered.splice(0, ui + 1), this.waitForOldest(), Ui
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Xu.d - performance.now()))
      }
    }
    class Yu {
      constructor(ii, ui, Ui) {
        this.confirmed = ii, this.send = ui, this.onAnswersTimedOut = Ui, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Qu(this.onAnswerTimeout)
      }
      confirm(ii) {
        this.confirmed = ii
      }
      getLastPending() {
        var ii, ui;
        return null !== (ii = this.held) && void 0 !== ii ? ii : null === (ui = this.sent) || void 0 === ui ? void 0 : ui.wD
      }
      getLatest() {
        var ii;
        return null !== (ii = this.getLastPending()) && void 0 !== ii ? ii : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(ii) {
        void 0 === this.sent ? this.sendPick(ii) : this.held = ii
      }
      takeAnswer(ii, ui) {
        var Ui;
        this.confirmed = ui, ii === (null === (Ui = this.sent) || void 0 === Ui ? void 0 : Ui.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ii) {
        this.sent = {
          wD: ii,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ii, this.sent.id)
      }
      sendHeld() {
        const ii = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ii && ii !== this.confirmed && (this.sendPick(ii), !0)
      }
    }
    class du {
      constructor(ii, ui, Ui) {
        this.closed = ii, this.dS = ui, this.menu = Ui, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ii
      }
      getView() {
        return this.view
      }
      show(ii) {
        this.set(ii), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ii) {
        this.view = ii, this.dS(ii)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const su = "greenvilleDepotView",
      Ou = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class tu extends du {
      constructor(ii, ui, Ui) {
        super(Ou, ii, ui), this.picks = void 0, this.select = ii => {
          this.set({
            ...this.getView(),
            selected: ii
          })
        }, this.wD = ii => {
          const ui = this.getView();
          ii !== ui.picked && (this.picks.push(ii), this.set({
            ...ui,
            picked: ii,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ii = this.getView();
          ii.open && this.set({
            ...ii,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Yu(0, Ui, this.onAnswersTimedOut)
      }
      oS(ii) {
        if ("openDepot" === ii[0]) {
          const ui = ii[4];
          null !== ui && this.picks.takeAnswer(ui, ii[2]);
          const Ui = this.getView();
          if (null !== ui && !Ui.open) return;
          this.picks.confirm(ii[2]);
          const ei = this.picks.getLatest(),
            Ri = !Ui.open;
          this.show({
            open: !0,
            explosives: ii[1],
            picked: ei,
            selected: Ri ? ei : Ui.selected,
            level: ii[3],
            line: Ri ? "demolitionDepotIntro" : Ui.line
          })
        } else "closeDepot" !== ii[0] && "hide" !== ii[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Tu = Ui(1845),
      qu = Ui(1939),
      hu = Ui(39328),
      gu = Ui(6599),
      ru = Ui(2579),
      ku = Ui(7291);

    function ju(ii) {
      var ui;
      let {
        item: Ui,
        className: ei
      } = ii;
      return (0, Oi.jsx)(ru.b, {
        className: ei,
        text: null !== (ui = (0, hu.displayNameOf)((0, gu.c)(Ui))) && void 0 !== ui ? ui : Ui
      })
    }

    function nu(ii) {
      let {
        item: ui
      } = ii;
      return (0, Oi.jsx)(Qi.c, {
        itemName: ui,
        amount: 0
      })
    }

    function Vu(ii) {
      let {
        open: ui,
        onDismiss: Ui,
        title: ei,
        className: Ri,
        headerExtra: Wi,
        tabs: mi,
        status: li,
        children: Gi
      } = ii;
      const Ii = `${Ri}Title`;
      return (0, Oi.jsx)(ku.d, {
        show: ui,
        close: Ui,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Oi.jsxs)("section", {
          className: Zi()("GreenvilleBoard", Ri),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ii,
          children: [(0, Oi.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Oi.jsx)("h2", {
              id: Ii,
              className: "VisuallyHidden",
              children: ei
            }), Wi, (0, Oi.jsx)(qu.h, {
              onClick: Ui
            })]
          }), mi, (0, Oi.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: Gi
          }), li && (0, Oi.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: li.speaker
            }), li.line]
          })]
        })
      })
    }

    function Hu(ii) {
      let {
        tabs: ui,
        selected: Ui,
        onSelect: ei
      } = ii;
      return (0, Oi.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: ui.map((ii => {
          const ui = ii.id === Ui;
          return (0, Oi.jsxs)("button", {
            type: "button",
            className: Zi()("GreenvilleBoardTab", {
              Selected: ui
            }),
            "aria-pressed": ui,
            "data-pad-tab": !0,
            "data-pad-selected": ui ? "true" : void 0,
            onClick: () => {
              ei(ii.id)
            },
            children: [ii.label, ii.badge]
          }, ii.id)
        }))
      })
    }

    function Eu(ii) {
      let {
        className: ui,
        roomy: Ui = !1,
        children: ei
      } = ii;
      return (0, Oi.jsx)("div", {
        className: Zi()("GreenvilleBoardTiles", ui, {
          Roomy: Ui
        }),
        style: Ui ? {
          "--tile-columns": (Wi = Ri.Children.count(ei), Wi <= 3 ? Wi : Math.min(4, Math.ceil(Wi / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: ei
      });
      var Wi
    }

    function fu(ii) {
      let {
        icon: ui,
        name: Ui,
        selected: ei,
        locked: Ri = !1,
        className: Wi,
        onSelect: mi,
        children: li
      } = ii;
      return (0, Oi.jsxs)("button", {
        type: "button",
        className: Zi()("GreenvilleBoardTile", Wi, {
          Selected: ei,
          Locked: Ri
        }),
        "aria-pressed": ei,
        "data-pad-default-focus": ei || void 0,
        onClick: mi,
        children: [(0, Oi.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: ui
        }), (0, Oi.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Ui
        }), li]
      })
    }

    function Nu(ii) {
      let {
        icon: ui,
        name: Ui,
        badges: ei,
        children: Ri
      } = ii;
      return (0, Oi.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Oi.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Oi.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: ui
            })
          }), (0, Oi.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Oi.jsx)("h3", {
              children: Ui
            }), ei && (0, Oi.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: ei
            })]
          })]
        }), Ri]
      })
    }

    function yu(ii) {
      let {
        level: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return (0, Oi.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Oi.jsx)(Tu.e, {
          name: "lock"
        }), Ui("greenvilleGame:boardLevelBadge", {
          level: ui
        })]
      })
    }

    function Ku() {
      const {
        t: ii
      } = (0, Ei.H)();
      return (0, Oi.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ii("greenvilleGame:demolitionDepotPicked")
      })
    }

    function cu(ii) {
      let {
        line: ui,
        picked: Ui,
        level: ei
      } = ii;
      const Ri = ui[3];
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [Ui && (0, Oi.jsx)(Ku, {}), Ri > ei && (0, Oi.jsx)(yu, {
          level: Ri
        })]
      })
    }

    function ou(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Ri = ui.selected, Wi = ui.explosives[Ri], [mi, li, Gi, Ii, vi] = Wi, Si = Ri === ui.picked, Pi = Ii > ui.level;
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(nu, {
          item: mi
        }),
        name: ei(`greenvilleGame:${li}`),
        badges: Pi && (0, Oi.jsx)(yu, {
          level: Ii
        }),
        children: [(0, Oi.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: ei(`greenvilleGame:${Gi}`)
        }), (0, Oi.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: ei("greenvilleGame:demolitionDepotMaxLive", {
            count: vi
          })
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Si && (0, Oi.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: ei("greenvilleGame:demolitionDepotPicked")
          }), !Si && (0, Oi.jsx)(qu.e, {
            disabled: Pi,
            onClick: () => {
              Ui.wD(Ri)
            },
            children: ei("greenvilleGame:demolitionDepotLoad")
          }), Pi && (0, Oi.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ei("greenvilleGame:demolitionDepotLocked", {
              level: Ii
            })
          })]
        })]
      })
    }

    function Fu(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, Yi.i)(su, ui.getView()),
        {
          t: ei
        } = (0, Ei.H)();
      return 0 === Ui.explosives.length ? null : (0, Oi.jsxs)(Vu, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Oi.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: ei("greenvilleGame:demolitionDepotLevel", {
            level: Ui.level
          })
        }),
        status: {
          speaker: ei("greenvilleGame:demolitionGrubnikName"),
          line: ei(`greenvilleGame:${Ui.line}`)
        },
        children: [(0, Oi.jsx)(Eu, {
          roomy: !0,
          children: Ui.explosives.map(((ii, Ri) => {
            const [Wi, mi, li, Gi, Ii] = ii;
            return (0, Oi.jsxs)(fu, {
              icon: (0, Oi.jsx)(nu, {
                item: Wi
              }),
              name: ei(`greenvilleGame:${mi}`),
              selected: Ri === Ui.selected,
              locked: Gi > Ui.level,
              className: Zi()("GreenvilleDepotCrate", {
                Picked: Ri === Ui.picked
              }),
              onSelect: () => {
                ui.select(Ri)
              },
              children: [(0, Oi.jsx)(cu, {
                line: ii,
                picked: Ri === Ui.picked,
                level: Ui.level
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: ei("greenvilleGame:demolitionDepotMaxLive", {
                  count: Ii
                })
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: ei(`greenvilleGame:${li}`)
              })]
            }, Wi)
          }))
        }), (0, Oi.jsx)(ou, {
          view: Ui,
          controller: ui
        })]
      })
    }
    const xu = "greenvilleGarageView",
      au = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Au extends du {
      constructor(ii, ui, Ui) {
        super(au, ii, ui), this.picks = void 0, this.select = ii => {
          this.set({
            ...this.getView(),
            selected: ii
          })
        }, this.wD = ii => {
          ii !== this.picks.getLastPending() && (this.picks.push(ii), this.set({
            ...this.getView(),
            out: ii,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ii = this.getView();
          ii.open && this.set({
            ...ii,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new Yu(null, Ui, this.onAnswersTimedOut)
      }
      oS(ii) {
        if ("open" === ii[0]) {
          var ui;
          const Ui = ii[3];
          null !== Ui && this.picks.takeAnswer(Ui, ii[2]);
          const ei = this.getView();
          if (null !== Ui && !ei.open) return;
          this.picks.confirm(ii[2]);
          const Ri = ii[1],
            Wi = this.picks.getLatest(),
            mi = !ei.open;
          this.show({
            open: !0,
            cars: Ri,
            out: Wi,
            awaiting: !this.picks.isEmpty(),
            selected: mi ? null !== (ui = null !== Wi && void 0 !== Wi ? Wi : Ri[0]) && void 0 !== ui ? ui : null : ei.selected,
            line: mi ? "dealershipGarageIntro" : ei.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Mu() {
      const {
        t: ii
      } = (0, Ei.H)();
      return (0, Oi.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ii("greenvilleGame:dealershipGarageOut")
      })
    }

    function bu(ii) {
      let {
        car: ui,
        out: Ui,
        awaiting: ei,
        controller: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ei.H)();
      return (0, Oi.jsx)(Nu, {
        icon: (0, Oi.jsx)(nu, {
          item: ui
        }),
        name: (0, Oi.jsx)(ju, {
          item: ui
        }),
        children: (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ui && (0, Oi.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Wi("greenvilleGame:dealershipGarageOut")
          }), (0, Oi.jsx)(qu.e, {
            disabled: Ui && ei,
            onClick: () => {
              Ri.wD(ui)
            },
            children: Wi(Ui ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Ju(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, Yi.i)(xu, ui.getView()),
        {
          t: ei
        } = (0, Ei.H)(),
        Ri = 0 === Ui.cars.length;
      return (0, Oi.jsxs)(Vu, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: ei("greenvilleGame:dealershipDelName"),
          line: ei(Ri ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Ui.line}`)
        },
        children: [!Ri && (0, Oi.jsx)(Eu, {
          roomy: !0,
          children: Ui.cars.map((ii => {
            const ei = ii === Ui.out;
            return (0, Oi.jsx)(fu, {
              icon: (0, Oi.jsx)(nu, {
                item: ii
              }),
              name: (0, Oi.jsx)(ju, {
                item: ii
              }),
              selected: ii === Ui.selected,
              className: Zi()("GreenvilleGarageBay", {
                Out: ei
              }),
              onSelect: () => {
                ui.select(ii)
              },
              children: ei && (0, Oi.jsx)(Mu, {})
            }, ii)
          }))
        }), null !== Ui.selected && (0, Oi.jsx)(bu, {
          car: Ui.selected,
          out: Ui.selected === Ui.out,
          awaiting: Ui.awaiting,
          controller: ui
        })]
      })
    }
    const wu = {
        kind: "intro"
      },
      Bu = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: wu
      };

    function pu(ii) {
      let [ui, Ui, ei, Ri, Wi, mi] = ii;
      return {
        slot: ui,
        titleKey: Ui,
        items: ei,
        exp: Ri,
        gold: Wi,
        accepted: mi,
        ready: ei.every((ii => {
          let [, ui, Ui] = ii;
          return Ui >= ui
        }))
      }
    }

    function Lu(ii, ui) {
      return "sell" === ui.action ? function(ii, ui) {
        const Ui = ii.sellLines.map((ii => {
          const [Ui, , ei] = ii;
          return null !== ui && ui !== Ui ? ii : [Ui, 0, ei]
        }));
        return {
          ...ii,
          sellLines: Ui
        }
      }(ii, ui.item) : "accept" === ui.action ? function(ii, ui) {
        var Ui;
        const ei = ii.orders[ui];
        return {
          ...ii,
          tracked: null !== (Ui = ii.tracked) && void 0 !== Ui ? Ui : ui,
          orders: ii.orders.map((ii => ii === ei ? {
            ...ii,
            accepted: !0
          } : ii)),
          sellLines: ii.sellLines.map((ii => {
            const [ui, Ui, Ri] = ii, Wi = ei.items.find((ii => {
              let [Ui] = ii;
              return Ui === ui
            }));
            return void 0 === Wi ? ii : [ui, Math.max(0, Ui - Wi[1]), Ri]
          }))
        }
      }(ii, ui.slot) : "track" === ui.action ? {
        ...ii,
        tracked: ui.slot
      } : {
        ...ii,
        delivering: [...ii.delivering, ui.slot]
      }
    }
    const Cu = "greenvilleLumberMillView",
      iU = "greenvilleLumberTrackerView";
    class uU extends du {
      constructor(ii, ui, Ui, ei) {
        super(Bu, ii, Ui), this.publishTracker = ui, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = wu, this.selectTab = ii => {
          this.tab = ii, this.set({
            ...this.getView(),
            tab: ii
          })
        }, this.selectOrder = ii => {
          this.selectedSlot = ii, this.set({
            ...this.getView(),
            selectedSlot: ii
          })
        }, this.selectWood = ii => {
          this.selectedWood = ii, this.set({
            ...this.getView(),
            selectedWood: ii
          })
        }, this.accept = ii => {
          this.findOrder(ii).accepted || this.queue({
            action: "accept",
            slot: ii
          })
        }, this.track = ii => {
          this.getView().tracked !== ii && this.findOrder(ii).accepted && this.queue({
            action: "track",
            slot: ii
          })
        }, this.deliver = ii => {
          const ui = this.findOrder(ii);
          ui.accepted && ui.ready && !this.getView().delivering.includes(ii) && this.queue({
            action: "deliver",
            slot: ii
          })
        }, this.sell = ii => {
          this.getView().sellLines.some((ui => {
            let [Ui, ei] = ui;
            return ei > 0 && (null === ii || ii === Ui)
          })) && this.queue({
            action: "sell",
            item: ii
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new zu(((ii, ui) => {
          ei(function(ii, ui) {
            return "sell" === ii.action ? {
              lumberAction: "sell",
              lumberSellItem: ii.item,
              greenvilleLumberRequestId: ui
            } : {
              lumberAction: ii.action,
              lumberSlot: ii.slot,
              greenvilleLumberRequestId: ui
            }
          }(ii, ui))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      oS(ii) {
        if ("open" === ii[0]) {
          const Ui = ii[5],
            ei = null === Ui ? null : this.commands.takeAnswer(Ui),
            Ri = !this.getView().open;
          if (null !== Ui && Ri) return;
          if (Ri) this.onReopened(ii);
          else if (null !== ei) {
            var ui;
            this.line = null !== (ui = function(ii, ui, Ui) {
              if ("deliver" === ii.action) {
                const [, ei] = ui[1][ii.slot];
                return Ui[1][ii.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: ei
                }
              }
              if ("sell" !== ii.action) return null;
              let ei = 0;
              return ui[3].forEach(((ui, Ri) => {
                let [Wi, mi] = ui;
                null !== ii.item && ii.item !== Wi || (ei += Math.max(0, mi - Ui[3][Ri][1]))
              })), ei > 0 ? {
                kind: "bought",
                count: ei
              } : null
            }(ei, this.board, ii)) && void 0 !== ui ? ui : this.line
          }
          this.board = ii, this.show(this.getBoardView())
        } else "close" === ii[0] ? this.close() : (this.tracker = null === ii[1] ? null : pu(ii[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ii) {
        return this.getView().orders.find((ui => ui.slot === ii))
      }
      onReopened(ii) {
        let [, ui, , Ui] = ii;
        const ei = ui.map(pu).find((ii => ii.accepted && ii.ready)),
          Ri = Ui.findIndex((ii => {
            let [, ui] = ii;
            return ui > 0
          }));
        void 0 === ei && -1 !== Ri || (this.tab = "orders"), void 0 !== ei && (this.selectedSlot = ei.slot), -1 === Ri || this.selectedWood < Ui.length && Ui[this.selectedWood][1] > 0 || (this.selectedWood = Ri), this.line = wu
      }
      getBoardView() {
        const [, ii, ui, Ui, ei] = this.board;
        let Ri = {
          open: !0,
          orders: ii.map(pu),
          tracked: ui,
          sellLines: Ui,
          level: ei,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Wi of this.commands.getPending()) Ri = Lu(Ri, Wi);
        return Ri
      }
      queue(ii) {
        this.commands.push(ii), this.set(this.getBoardView())
      }
    }
    var UU = Ui(1815),
      eU = Ui(2659);

    function RU(ii) {
      let {
        amount: ui,
        fullAmount: Ui = ui,
        item: ei = lu,
        held: Ri,
        inTile: Wi = !1,
        iconRef: mi
      } = ii;
      return (0, Oi.jsx)(UU.i, {
        delayShow: 200,
        hoverOnly: Wi,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Oi.jsx)(WU, {
          item: ei,
          amount: ui,
          held: Ri
        }),
        children: (0, Oi.jsxs)("span", {
          className: Zi()("GreenvilleBoardChip", {
            Short: void 0 !== Ri && Ri < ui
          }),
          children: [(0, Oi.jsx)("span", {
            ref: mi,
            className: "GreenvilleBoardChipIcon",
            children: (0, Oi.jsx)(nu, {
              item: ei
            })
          }), Ui > ui && (0, Oi.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Ui.toLocaleString()
          }), ui.toLocaleString()]
        })
      })
    }

    function WU(ii) {
      let {
        item: ui,
        amount: Ui,
        held: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), Wi = (0, eU.i)("itemInfo", (ii => ii[ui]));
      return (0, Oi.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Oi.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Oi.jsx)(nu, {
              item: ui
            })
          }), (0, Oi.jsx)(ju, {
            item: ui,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Wi || void 0 === Wi ? void 0 : Wi.description) && (0, Oi.jsx)(ru.b, {
          text: Wi.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== ei && (0, Oi.jsxs)("div", {
          className: Zi()("GreenvilleChipTooltipHeld", {
            Short: ei < Ui
          }),
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Ri("greenvilleGame:boardYouHave")
          }), (0, Oi.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: ei.toLocaleString()
            }), ` / ${Ui.toLocaleString()}`]
          }), (0, Oi.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Oi.jsx)("span", {
              style: {
                width: (Ui > 0 ? 100 * Math.min(1, ei / Ui) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function mU(ii) {
      let {
        children: ui
      } = ii;
      const Ui = (0, Ri.useRef)(null);
      (0, Wu.g)(mu, Ui);
      const ei = (0, Wu.h)(mu, Gu());
      return (0, Oi.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [ui, (0, Oi.jsx)(RU, {
          amount: ei,
          iconRef: Ui
        })]
      })
    }

    function lU(ii, ui, Ui) {
      const ei = (0, Ri.useRef)({
          slot: ii,
          accepted: ui
        }),
        Wi = (0, Ri.useRef)(-1 / 0);
      return (0, Ri.useLayoutEffect)((() => {
        ei.current.slot === ii && ei.current.accepted && !ui && (Wi.current = performance.now()), ei.current = {
          slot: ii,
          accepted: ui
        }
      }), [ii, ui]), () => {
        performance.now() - Wi.current >= 500 && Ui(ii)
      }
    }
    const GU = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function IU(ii, ui) {
      return ii.accepted ? ii.ready ? "Ready" : ii.slot === ui ? "Tracking" : "Accepted" : "New"
    }

    function vU(ii) {
      let {
        state: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return (0, Oi.jsx)("span", {
        className: Zi()("GreenvilleBoardBadge GreenvilleLumberState", ui, {
          Muted: "Accepted" === ui
        }),
        children: Ui(`greenvilleGame:${GU[ui]}`)
      })
    }

    function SU(ii) {
      let {
        order: ui
      } = ii;
      return (0, Oi.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: ui.items.map((ii => {
          let [ui, Ui, ei] = ii;
          const Ri = ei >= Ui;
          return (0, Oi.jsxs)("span", {
            className: Zi()("GreenvilleLumberNeed", {
              Met: Ri
            }),
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Oi.jsx)(nu, {
                item: ui
              })
            }), (0, Oi.jsx)(ju, {
              item: ui,
              className: "GreenvilleLumberNeedName"
            }), (0, Oi.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(ei, Ui).toLocaleString(), "/", Ui.toLocaleString()]
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Ri && "\u2713"
            })]
          }, ui)
        }))
      })
    }

    function PU(ii) {
      let {
        order: ui,
        inTile: Ui = !1
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Oi.jsx)(RU, {
          amount: ui.gold,
          inTile: Ui
        }), (0, Oi.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: ei("greenvilleGame:boardExpGain", {
            exp: ui.exp
          })
        })]
      })
    }

    function DU(ii) {
      let {
        view: ui,
        order: Ui,
        controller: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), {
        slot: Wi,
        items: mi,
        accepted: li,
        ready: Gi
      } = Ui, Ii = lU(Wi, li, ei.accept), vi = mi.reduce(((ii, ui) => {
        let [, Ui, ei] = ui;
        return ii + Math.max(0, Ui - ei)
      }), 0);
      return (0, Oi.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!li && (0, Oi.jsx)(qu.e, {
          onClick: Ii,
          children: Ri("greenvilleGame:lumberBoardAccept")
        }), li && (0, Oi.jsx)(qu.j, {
          disabled: !Gi,
          loading: ui.delivering.includes(Wi),
          onClick: () => {
            ei.deliver(Wi)
          },
          children: Ri("greenvilleGame:lumberBoardDeliver")
        }), li && !Gi && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Ri("greenvilleGame:lumberBoardDeliverMissing", {
            count: vi
          })
        }), li && Wi !== ui.tracked && (0, Oi.jsx)(qu.U, {
          onClick: () => {
            ei.track(Wi)
          },
          children: Ri("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function ZU(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Ri = ui.orders[ui.selectedSlot], Wi = IU(Ri, ui.tracked), mi = Ri.accepted && Ri.slot === ui.tracked;
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(nu, {
          item: Ri.items[0][0]
        }),
        name: ei(`greenvilleGame:${Ri.titleKey}`),
        badges: (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)(vU, {
            state: Wi
          }), mi && "Ready" === Wi && (0, Oi.jsx)(vU, {
            state: "Tracking"
          })]
        }),
        children: [(0, Oi.jsx)(SU, {
          order: Ri
        }), (0, Oi.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:lumberBoardReward")
            }), (0, Oi.jsx)("dd", {
              children: (0, Oi.jsx)(PU, {
                order: Ri
              })
            })]
          })
        }), (0, Oi.jsx)(DU, {
          view: ui,
          order: Ri,
          controller: Ui
        })]
      })
    }

    function XU(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(Eu, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: ui.orders.map((ii => {
            const Ri = IU(ii, ui.tracked);
            return (0, Oi.jsxs)(fu, {
              icon: (0, Oi.jsx)(nu, {
                item: ii.items[0][0]
              }),
              name: ei(`greenvilleGame:${ii.titleKey}`),
              selected: ii.slot === ui.selectedSlot,
              className: Zi()("GreenvilleLumberTicket", Ri),
              onSelect: () => {
                Ui.selectOrder(ii.slot)
              },
              children: [(0, Oi.jsx)(vU, {
                state: Ri
              }), (0, Oi.jsx)(SU, {
                order: ii
              }), (0, Oi.jsx)(PU, {
                order: ii,
                inTile: !0
              })]
            }, ii.slot)
          }))
        }), (0, Oi.jsx)(ZU, {
          view: ui,
          controller: Ui
        })]
      })
    }

    function QU(ii) {
      let {
        item: ui
      } = ii;
      return (0, Oi.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Oi.jsx)(nu, {
          item: ui
        })
      })
    }

    function zU(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), [Ri, Wi, mi] = ui.sellLines[ui.selectedWood], li = function(ii, ui) {
        let Ui = 0,
          ei = 0;
        for (const Ri of ii.orders)
          if (Ri.accepted)
            for (const [ii, Wi, mi] of Ri.items) ii === ui && (Ui += Wi, ei = mi);
        return Math.min(Ui, ei)
      }(ui, Ri), Gi = ui.sellLines.some((ii => {
        let [, ui] = ii;
        return ui > 0
      }));
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(QU, {
          item: Ri
        }),
        name: (0, Oi.jsx)(ju, {
          item: Ri
        }),
        badges: Wi > 0 && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: ei("greenvilleGame:lumberBoardSellHeld", {
            count: Wi
          })
        }),
        children: [(0, Oi.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:boardYouHave")
            }), (0, Oi.jsx)("dd", {
              children: (li + Wi).toLocaleString()
            })]
          }), (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:lumberBoardSellKept")
            }), (0, Oi.jsx)("dd", {
              children: li.toLocaleString()
            })]
          }), (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:lumberBoardSellSpare")
            }), (0, Oi.jsx)("dd", {
              className: Zi()("GreenvilleLumberSpare", {
                None: 0 === Wi
              }),
              children: Wi.toLocaleString()
            })]
          }), (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:lumberBoardSellEach")
            }), (0, Oi.jsx)("dd", {
              children: (0, Oi.jsx)(RU, {
                amount: mi
              })
            })]
          })]
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Oi.jsxs)(qu.j, {
            disabled: 0 === Wi,
            onClick: () => {
              Ui.sell(Ri)
            },
            children: [Wi > 0 && ei("greenvilleGame:lumberBoardSell", {
              count: Wi
            }), 0 === Wi && ei(li > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Oi.jsx)(qu.e, {
            disabled: !Gi,
            onClick: () => {
              Ui.sell(null)
            },
            children: ei("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function YU(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(Eu, {
          className: "GreenvilleLumberWoodPile",
          children: ui.sellLines.map(((ii, Ri) => {
            let [Wi, mi, li] = ii;
            return (0, Oi.jsxs)(fu, {
              icon: (0, Oi.jsx)(QU, {
                item: Wi
              }),
              name: (0, Oi.jsx)(ju, {
                item: Wi
              }),
              selected: Ri === ui.selectedWood,
              className: Zi()("GreenvilleLumberWood", {
                Spare: mi > 0
              }),
              onSelect: () => {
                Ui.selectWood(Ri)
              },
              children: [mi > 0 && (0, Oi.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: ei("greenvilleGame:lumberBoardSellHeld", {
                  count: mi
                })
              }), (0, Oi.jsx)(RU, {
                amount: li,
                inTile: !0
              })]
            }, Wi)
          }))
        }), (0, Oi.jsx)(zU, {
          view: ui,
          controller: Ui
        })]
      })
    }

    function dU(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, Yi.i)(Cu, ui.getView()),
        {
          t: ei
        } = (0, Ei.H)(),
        Ri = function(ii) {
          const {
            t: ui
          } = (0, Ei.H)();
          return "delivered" === ii.kind ? ui("greenvilleGame:lumberTimbertoothThanks", {
            order: ui(`greenvilleGame:${ii.titleKey}`)
          }) : "bought" === ii.kind ? ui("greenvilleGame:lumberTimbertoothBought", {
            count: ii.count
          }) : ui("greenvilleGame:lumberBoardIntro")
        }(Ui.line);
      if (0 === Ui.orders.length) return null;
      const Wi = Ui.orders.filter((ii => ii.accepted && ii.ready)).length,
        mi = Ui.sellLines.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return ii + Ui
        }), 0);
      return (0, Oi.jsxs)(Vu, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Oi.jsx)(mU, {
          children: (0, Oi.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ei("greenvilleGame:lumberBoardLevel", {
              level: Ui.level
            })
          })
        }),
        tabs: (0, Oi.jsx)(Hu, {
          tabs: [{
            id: "orders",
            label: ei("greenvilleGame:lumberBoardOrders"),
            badge: Wi > 0 && (0, Oi.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: ei("greenvilleGame:lumberBoardReadyCount", {
                count: Wi
              })
            })
          }, {
            id: "sell",
            label: ei("greenvilleGame:lumberBoardSellHeading"),
            badge: mi > 0 && (0, Oi.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: ei("greenvilleGame:lumberBoardSellHeld", {
                count: mi
              })
            })
          }],
          selected: Ui.tab,
          onSelect: ui.selectTab
        }),
        status: {
          speaker: ei("greenvilleGame:lumberTimbertoothName"),
          line: Ri
        },
        children: ["orders" === Ui.tab && (0, Oi.jsx)(XU, {
          view: Ui,
          controller: ui
        }), "sell" === Ui.tab && (0, Oi.jsx)(YU, {
          view: Ui,
          controller: ui
        })]
      })
    }

    function sU(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(iU, null);
      const {
        t: Ui
      } = (0, Ei.H)(), ei = ui.getTracker();
      return null === ei ? null : (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Oi.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ui(`greenvilleGame:${ei.titleKey}`)
        }), (0, Oi.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ei.items.map((ii => {
            let [ui, Ui, ei] = ii;
            return (0, Oi.jsxs)("li", {
              className: Zi()("GreenvilleTrackerRow", {
                Done: ei >= Ui
              }),
              children: [(0, Oi.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Oi.jsx)(Qi.c, {
                  itemName: ui,
                  amount: 0
                })
              }), (0, Oi.jsx)(ju, {
                item: ui,
                className: "GreenvilleTrackerLabel"
              }), (0, Oi.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(ei, Ui), "/", Ui]
              })]
            }, ui)
          }))
        }), ei.ready && (0, Oi.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ui("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const OU = "greenvilleOreBuyerView",
      tU = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class TU extends du {
      constructor(ii, ui, Ui) {
        super(tU, ii, ui), this.sales = void 0, this.serverLines = [], this.select = ii => {
          this.set({
            ...this.getView(),
            selected: ii
          })
        }, this.sell = ii => {
          this.getView().lines.some((ui => {
            let [Ui, , , ei] = ui;
            return ei > 0 && (null === ii || ii === Ui)
          })) && (this.sales.push(ii), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ii = this.getView();
          ii.open && this.set({
            ...ii,
            lines: this.getLines()
          })
        }, this.sales = new zu(Ui, this.onAnswersTimedOut)
      }
      oS(ii) {
        if ("close" !== ii[0]) {
          const [, ui, Ui] = ii, ei = "open" === ii[0] ? ii[3] : null;
          null !== ei && this.sales.takeAnswer(ei);
          const Ri = this.getView();
          if ((null !== ei || "refresh" === ii[0]) && !Ri.open) return;
          this.serverLines = ui;
          const Wi = ui.findIndex((ii => ii[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Ri.open ? Ri.selected : Math.max(0, Wi),
            level: Ui
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ii = this.sales.getPending();
        return this.serverLines.map((ui => {
          const [Ui, ei, Ri, , Wi] = ui;
          return ii.some((ii => null === ii || ii === Ui)) ? [Ui, ei, Ri, 0, Wi] : ui
        }))
      }
    }

    function qU(ii) {
      let {
        line: ui,
        level: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), [, , Ri, Wi, mi] = ui;
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [Wi > 0 && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: ei("greenvilleGame:oreBuyerHeld", {
            count: Wi
          })
        }), Ri > Ui && (0, Oi.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Oi.jsx)(Tu.e, {
            name: "lock"
          }), ei("greenvilleGame:boardLevelBadge", {
            level: Ri
          })]
        }), Ri <= Ui && mi && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: ei("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function hU(ii) {
      let {
        line: ui
      } = ii;
      return (0, Oi.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Oi.jsx)(nu, {
          item: ui[0]
        })
      })
    }

    function gU(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Ri = ui.lines[ui.selected], [Wi, mi, li, Gi, Ii] = Ri, vi = li > ui.level, Si = ui.lines.some((ii => ii[3] > 0));
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(hU, {
          line: Ri
        }),
        name: (0, Oi.jsx)(ju, {
          item: Wi
        }),
        badges: (0, Oi.jsx)(qU, {
          line: Ri,
          level: ui.level
        }),
        children: [(0, Oi.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:boardYouHave")
            }), (0, Oi.jsx)("dd", {
              className: Zi()("GreenvilleOreHeld", {
                None: 0 === Gi
              }),
              children: Gi.toLocaleString()
            })]
          }), (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:oreBuyerPriceEach")
            }), (0, Oi.jsx)("dd", {
              children: (0, Oi.jsx)(RU, {
                amount: mi
              })
            })]
          })]
        }), Ii && (0, Oi.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: ei("greenvilleGame:oreBuyerLegendary")
        }), vi && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: ei("greenvilleGame:oreBuyerLocked", {
              level: li
            })
          }), (0, Oi.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: ei("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Oi.jsxs)(qu.j, {
            disabled: 0 === Gi,
            onClick: () => {
              Ui.sell(Wi)
            },
            children: [Gi > 0 && ei("greenvilleGame:oreBuyerSell", {
              count: Gi
            }), 0 === Gi && ei("greenvilleGame:oreBuyerSellNone")]
          }), (0, Oi.jsx)(qu.e, {
            disabled: !Si,
            onClick: () => {
              Ui.sell(null)
            },
            children: ei("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function rU(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, Yi.i)(OU, ui.getView()),
        {
          t: ei
        } = (0, Ei.H)();
      return 0 === Ui.lines.length ? null : (0, Oi.jsxs)(Vu, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Oi.jsx)(mU, {
          children: (0, Oi.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ei("greenvilleGame:oreBuyerLevel", {
              level: Ui.level
            })
          })
        }),
        status: {
          speaker: ei("greenvilleGame:oreBuyerName"),
          line: ei("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Oi.jsx)(Eu, {
          roomy: !0,
          children: Ui.lines.map(((ii, ei) => {
            const [Ri, Wi, mi, li, Gi] = ii;
            return (0, Oi.jsxs)(fu, {
              icon: (0, Oi.jsx)(hU, {
                line: ii
              }),
              name: (0, Oi.jsx)(ju, {
                item: Ri
              }),
              selected: ei === Ui.selected,
              locked: mi > Ui.level && 0 === li,
              className: Zi()("GreenvilleOreTile", {
                Legendary: Gi
              }),
              onSelect: () => {
                ui.select(ei)
              },
              children: [(0, Oi.jsx)(qU, {
                line: ii,
                level: Ui.level
              }), (0, Oi.jsx)(RU, {
                amount: Wi,
                inTile: !0
              })]
            }, Ri)
          }))
        }), (0, Oi.jsx)(gU, {
          view: Ui,
          controller: ui
        })]
      })
    }
    const kU = {
      kind: "greet"
    };

    function jU(ii) {
      return ii.every((ii => {
        let [, , ui, Ui] = ii;
        return Ui >= ui
      }))
    }

    function nU(ii) {
      let [ui, Ui, ei, Ri, Wi, mi] = ii;
      return {
        slot: ui,
        nameKey: Ui,
        needs: ei,
        exp: Ri,
        gold: Wi,
        accepted: mi,
        ready: jU(ei)
      }
    }

    function VU(ii, ui) {
      let [, , Ui, ei] = ii;
      return ui ? Ui : Ui - ei
    }

    function HU(ii, ui) {
      let [Ui, ei] = ii;
      return Ui === ui.item && null !== ei === ui.golden
    }

    function EU(ii, ui) {
      return (ui.golden ? ii.goldenLines : ii.sellLines).find((ii => HU(ii, ui)))
    }

    function fU(ii, ui) {
      return "sell" === ui.action ? KU(function(ii, ui, Ui) {
        const ei = ii => {
          if (null !== ui && !HU(ii, ui)) return ii;
          const [ei, Ri, Wi, mi, li] = ii;
          return [ei, Ri, Wi - VU(ii, Ui), Ui ? 0 : mi, li]
        };
        return {
          ...ii,
          sellLines: ii.sellLines.map(ei),
          goldenLines: NU(ii.goldenLines.map(ei))
        }
      }(ii, ui.kind, ui.all)) : "accept" === ui.action ? function(ii, ui) {
        var Ui;
        const {
          needs: ei
        } = ii.orders[ui], Ri = ii => {
          const [ui, Ui, Ri, Wi, mi] = ii, li = yU(ei, ii);
          return li ? [ui, Ui, Ri, Math.min(Ri, Wi + li[2]), mi] : ii
        };
        return {
          ...ii,
          tracked: null !== (Ui = ii.tracked) && void 0 !== Ui ? Ui : ui,
          orders: ii.orders.map((ii => ii.slot === ui ? {
            ...ii,
            accepted: !0
          } : ii)),
          sellLines: ii.sellLines.map(Ri),
          goldenLines: ii.goldenLines.map(Ri)
        }
      }(ii, ui.slot) : "track" === ui.action ? {
        ...ii,
        tracked: ui.slot
      } : KU(function(ii, ui) {
        const {
          needs: Ui
        } = ii.orders[ui], ei = ii => {
          const [ui, ei, Ri, Wi, mi] = ii, li = yU(Ui, ii);
          return li ? [ui, ei, Ri - li[2], Wi - li[2], mi] : ii
        };
        return {
          ...ii,
          sellLines: ii.sellLines.map(ei),
          goldenLines: NU(ii.goldenLines.map(ei)),
          delivering: [...ii.delivering, ui]
        }
      }(ii, ui.slot))
    }

    function NU(ii) {
      return ii.filter((ii => {
        let [, , ui] = ii;
        return ui > 0
      }))
    }

    function yU(ii, ui) {
      let [Ui, ei] = ui;
      return ii.find((ii => {
        let [ui, Ri] = ii;
        return ui === Ui && Ri === ei
      }))
    }

    function KU(ii) {
      const ui = (ui, Ui) => {
          const ei = (null === Ui ? ii.sellLines : ii.goldenLines).find((ii => {
            let [Ui] = ii;
            return Ui === ui
          }));
          return ei ? ei[2] : 0
        },
        Ui = ii.orders.map((Ui => {
          if (ii.delivering.includes(Ui.slot)) return Ui;
          const ei = Ui.needs.map((ii => {
            let [Ui, ei, Ri] = ii;
            return [Ui, ei, Ri, ui(Ui, ei)]
          }));
          return {
            ...Ui,
            needs: ei,
            ready: jU(ei)
          }
        }));
      return {
        ...ii,
        orders: Ui
      }
    }

    function cU(ii) {
      let [, , , ui, Ui] = ii;
      return [...ui, ...Ui].reduce(((ii, ui) => {
        let [, , Ui] = ui;
        return ii + Ui
      }), 0)
    }
    const oU = "greenvilleFarmBoardView",
      FU = "greenvilleFarmTrackerView",
      xU = {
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
        line: kU
      };
    class aU extends du {
      constructor(ii, ui, Ui, ei) {
        super(xU, ii, Ui), this.publishTracker = ui, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = kU, this.selectTab = ii => {
          this.tab = ii, this.set(this.getBoardView())
        }, this.selectOrder = ii => {
          this.selectedOrder = ii, this.set(this.getBoardView())
        }, this.selectProduce = ii => {
          this.selectedProduce = ii, this.set(this.getBoardView())
        }, this.accept = ii => {
          this.getView().orders[ii].accepted || this.queue({
            action: "accept",
            slot: ii
          })
        }, this.track = ii => {
          const ui = this.getView();
          ui.tracked !== ii && ui.orders[ii].accepted && this.queue({
            action: "track",
            slot: ii
          })
        }, this.deliver = ii => {
          const ui = this.getView(),
            Ui = ui.orders[ii];
          Ui.accepted && Ui.ready && !ui.delivering.includes(ii) && this.queue({
            action: "deliver",
            slot: ii
          })
        }, this.sell = (ii, ui) => {
          this.queueSale({
            item: ii,
            golden: ui
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new zu(((ii, ui) => {
          ei(function(ii, ui) {
            return "sell" !== ii.action ? {
              farmAction: ii.action,
              farmSlot: ii.slot,
              greenvilleFarmRequestId: ui
            } : ii.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: ui
            } : null === ii.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: ui
            } : {
              farmAction: ii.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ii.kind.item,
              greenvilleFarmRequestId: ui
            }
          }(ii, ui))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      oS(ii) {
        if ("open" === ii[0]) {
          const Ui = ii[7],
            ei = null === Ui ? null : this.commands.takeAnswer(Ui),
            Ri = !this.getView().open;
          if (null !== Ui && Ri) return;
          const Wi = this.board;
          if (this.board = ii, Ri) this.onReopened();
          else if (null !== ei) {
            var ui;
            this.line = null !== (ui = function(ii, ui, Ui) {
              const ei = Ui[6] - ui[6];
              if (ei <= 0) return null;
              if ("deliver" === ii.action) return {
                kind: "delivered",
                nameKey: ui[1][ii.slot][1],
                gold: ei
              };
              const Ri = cU(ui) - cU(Ui);
              return "sell" === ii.action && Ri > 0 ? {
                kind: "sold",
                count: Ri,
                gold: ei
              } : null
            }(ei, Wi, ii)) && void 0 !== ui ? ui : this.line
          }
          this.show(this.settleView())
        } else "close" === ii[0] ? this.close() : (this.tracker = null === ii[1] ? null : nU(ii[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = kU;
        const ii = this.toView(this.board).orders.find((ii => ii.accepted && ii.ready));
        ii && (this.tab = "orders", this.selectedOrder = ii.slot)
      }
      queueSale(ii, ui) {
        const {
          sellLines: Ui,
          goldenLines: ei
        } = this.getView();
        [...Ui, ...ei].some((Ui => VU(Ui, ui) > 0 && (null === ii || HU(Ui, ii)))) && this.queue({
          action: "sell",
          kind: ii,
          all: ui
        })
      }
      toView(ii) {
        let [, ui, Ui, ei, Ri, Wi] = ii;
        return {
          open: !0,
          orders: ui.map(nU),
          tracked: Ui,
          sellLines: ei,
          goldenLines: Ri,
          level: Wi,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ii = this.toView(this.board);
        for (const ui of this.commands.getPending()) ii = fU(ii, ui);
        return {
          ...ii,
          selectedProduce: this.pickProduce(ii)
        }
      }
      settleView() {
        const ii = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = ii.selectedProduce), ii
      }
      pickProduce(ii) {
        var ui, Ui;
        const ei = this.selectedProduce;
        if (ei && EU(ii, ei)) return ei;
        if (ei) return {
          item: ei.item,
          golden: !1
        };
        const [Ri, Wi] = null !== (ui = null !== (Ui = ii.goldenLines[0]) && void 0 !== Ui ? Ui : ii.sellLines.find((ii => {
          let [, , ui] = ii;
          return ui > 0
        }))) && void 0 !== ui ? ui : ii.sellLines[0];
        return {
          item: Ri,
          golden: null !== Wi
        }
      }
      queue(ii) {
        this.commands.push(ii), this.set(this.getBoardView())
      }
    }
    var AU = Ui(1960);

    function MU() {
      const ii = (0, Ri.useRef)(null);
      return (0, AU.e)(ii), (0, Oi.jsx)("span", {
        ref: ii,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function bU(ii) {
      let {
        item: ui,
        golden: Ui
      } = ii;
      return (0, Oi.jsx)("span", {
        className: Zi()("GreenvilleFarmProduce", {
          Golden: Ui
        }),
        children: (0, Oi.jsx)(nu, {
          item: ui
        })
      })
    }

    function JU(ii) {
      let {
        item: ui,
        goldenNameKey: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return null !== Ui ? (0, Oi.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: ei(Ui)
      }) : (0, Oi.jsx)(ju, {
        item: ui
      })
    }
    const wU = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function BU(ii, ui) {
      return ii.accepted ? ii.ready ? "Ready" : ui ? "Tracking" : "Accepted" : "New"
    }

    function pU(ii) {
      return ii.needs.some((ii => {
        let [, ui] = ii;
        return null !== ui
      }))
    }

    function LU(ii) {
      let {
        order: ui
      } = ii;
      const [Ui, ei] = ui.needs[0];
      return (0, Oi.jsx)(bU, {
        item: Ui,
        golden: null !== ei
      })
    }

    function CU(ii) {
      let {
        state: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return (0, Oi.jsx)("span", {
        className: Zi()("GreenvilleBoardBadge GreenvilleFarmState", ui),
        children: Ui(wU[ui])
      })
    }

    function ie(ii) {
      let {
        needs: ui
      } = ii;
      return (0, Oi.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: ui.map((ii => {
          let [ui, Ui, ei, Ri] = ii;
          const Wi = Ri >= ei;
          return (0, Oi.jsxs)("span", {
            className: Zi()("GreenvilleFarmNeed", {
              Met: Wi,
              Golden: null !== Ui
            }),
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Oi.jsx)(bU, {
                item: ui,
                golden: null !== Ui
              })
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Oi.jsx)(JU, {
                item: ui,
                goldenNameKey: Ui
              })
            }), (0, Oi.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Wi && "\u2713 ", Math.min(Ri, ei), "/", ei]
            })]
          }, `${ui}|${Ui}`)
        }))
      })
    }

    function ue(ii) {
      let {
        order: ui,
        inTile: Ui = !1
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Oi.jsx)(RU, {
          amount: ui.gold,
          inTile: Ui
        }), (0, Oi.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: ei("greenvilleGame:boardExpGain", {
            exp: ui.exp
          })
        })]
      })
    }

    function Ue(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Ri = ui.orders[ui.selectedOrder], {
        slot: Wi,
        nameKey: mi,
        needs: li,
        accepted: Gi,
        ready: Ii
      } = Ri, vi = Wi === ui.tracked, Si = lU(Wi, Gi, Ui.accept), Pi = li.reduce(((ii, ui) => {
        let [, , Ui, ei] = ui;
        return ii + Math.max(0, Ui - ei)
      }), 0);
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(LU, {
          order: Ri
        }),
        name: ei(mi),
        badges: (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)(CU, {
            state: BU(Ri, vi)
          }), pU(Ri) && (0, Oi.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: ei("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Oi.jsx)(ie, {
          needs: li
        }), (0, Oi.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:farmBoardReward")
            }), (0, Oi.jsx)("dd", {
              children: (0, Oi.jsx)(ue, {
                order: Ri
              })
            })]
          })
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Gi && (0, Oi.jsx)(qu.e, {
            onClick: Si,
            children: ei("greenvilleGame:farmOrderAccept")
          }), Gi && vi && (0, Oi.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Oi.jsx)(Tu.e, {
              name: "crosshairs"
            }), ei("greenvilleGame:farmOrderTracking")]
          }), Gi && !vi && (0, Oi.jsx)(qu.U, {
            onClick: () => {
              Ui.track(Wi)
            },
            children: ei("greenvilleGame:farmOrderTrack")
          }), Gi && (0, Oi.jsx)(qu.j, {
            disabled: !Ii,
            loading: ui.delivering.includes(Wi),
            onClick: () => {
              Ui.deliver(Wi)
            },
            children: ei("greenvilleGame:farmOrderDeliver")
          }), Gi && !Ii && (0, Oi.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ei("greenvilleGame:farmBoardMissing", {
              count: Pi
            })
          })]
        })]
      })
    }

    function ee(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(Eu, {
          roomy: !0,
          children: ui.orders.map((ii => (0, Oi.jsxs)(fu, {
            icon: (0, Oi.jsx)(LU, {
              order: ii
            }),
            name: ei(ii.nameKey),
            selected: ii.slot === ui.selectedOrder,
            className: Zi()("GreenvilleFarmBasket", {
              WantsGolden: pU(ii)
            }),
            onSelect: () => {
              Ui.selectOrder(ii.slot)
            },
            children: [(0, Oi.jsx)(CU, {
              state: BU(ii, ii.slot === ui.tracked)
            }), (0, Oi.jsx)(ie, {
              needs: ii.needs
            }), (0, Oi.jsx)(ue, {
              order: ii,
              inTile: !0
            })]
          }, ii.slot)))
        }), (0, Oi.jsx)(Ue, {
          view: ui,
          controller: Ui
        })]
      })
    }

    function Re(ii) {
      let {
        line: ui,
        selected: Ui,
        onSelect: ei
      } = ii;
      const [Ri, Wi, mi, , li] = ui, Gi = null !== Wi;
      return (0, Oi.jsxs)(fu, {
        icon: (0, Oi.jsx)(bU, {
          item: Ri,
          golden: Gi
        }),
        name: (0, Oi.jsx)(JU, {
          item: Ri,
          goldenNameKey: Wi
        }),
        selected: Ui,
        className: Zi()("GreenvilleFarmCrate", {
          Golden: Gi,
          Empty: 0 === mi
        }),
        onSelect: ei,
        children: [Gi && (0, Oi.jsx)(MU, {}), mi > 0 && (0, Oi.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", mi]
        }), (0, Oi.jsx)(RU, {
          amount: li,
          inTile: !0
        })]
      })
    }

    function We(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Ri = [...ui.sellLines, ...ui.goldenLines], Wi = Ri.some((ii => VU(ii, !1) > 0)), mi = Ri.some((ii => VU(ii, !0) > 0));
      return (0, Oi.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Oi.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: ei("greenvilleGame:farmBoardPrices")
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Oi.jsx)(qu.e, {
            disabled: !Wi,
            onClick: Ui.sellSpare,
            children: ei("greenvilleGame:farmStallSellSurplus")
          }), (0, Oi.jsx)(qu.N, {
            disabled: !mi,
            onClick: Ui.sellAll,
            children: ei("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function me(ii) {
      let {
        line: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), [Ri, Wi, mi, li, Gi] = ui, Ii = null !== Wi, vi = VU(ui, !1);
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(bU, {
          item: Ri,
          golden: Ii
        }),
        name: (0, Oi.jsx)(JU, {
          item: Ri,
          goldenNameKey: Wi
        }),
        badges: Ii && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: ei("greenvilleGame:farmBoardGolden")
        }),
        children: [Ii && (0, Oi.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: ei("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Oi.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:boardYouHave")
            }), (0, Oi.jsx)("dd", {
              children: mi
            })]
          }), li > 0 && (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:farmBoardKept")
            }), (0, Oi.jsx)("dd", {
              children: li
            })]
          }), (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:farmBoardSpare")
            }), (0, Oi.jsx)("dd", {
              children: vi
            })]
          }), (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: ei("greenvilleGame:farmBoardPriceEach")
            }), (0, Oi.jsx)("dd", {
              children: (0, Oi.jsx)(RU, {
                amount: Gi
              })
            })]
          })]
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [vi > 0 && (0, Oi.jsx)(qu.j, {
            onClick: () => {
              Ui.sell(Ri, Ii)
            },
            children: ei("greenvilleGame:farmBoardSell", {
              count: vi
            })
          }), 0 === mi && (0, Oi.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ei("greenvilleGame:farmStallNothing")
          }), mi > 0 && 0 === vi && (0, Oi.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ei("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function le(ii) {
      let {
        view: ui,
        produce: Ui,
        controller: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), Wi = ii => {
        const [ui, Ri] = ii;
        return (0, Oi.jsx)(Re, {
          line: ii,
          selected: HU(ii, Ui),
          onSelect: () => {
            ei.selectProduce({
              item: ui,
              golden: null !== Ri
            })
          }
        }, `${ui}|${null!==Ri}`)
      };
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsxs)(Eu, {
          children: [(0, Oi.jsx)(We, {
            view: ui,
            controller: ei
          }), ui.goldenLines.length > 0 && (0, Oi.jsxs)(Oi.Fragment, {
            children: [(0, Oi.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Ri("greenvilleGame:farmBoardGoldenCrops")
            }), ui.goldenLines.map(Wi), (0, Oi.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), ui.sellLines.map(Wi)]
        }), (0, Oi.jsx)(me, {
          line: EU(ui, Ui),
          controller: ei
        })]
      })
    }

    function Ge(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, Yi.i)(oU, ui.getView()),
        {
          t: ei
        } = (0, Ei.H)(),
        Ri = function(ii) {
          const {
            t: ui
          } = (0, Ei.H)();
          return "delivered" === ii.kind ? ui("greenvilleGame:tillieDelivered", {
            order: ui(ii.nameKey),
            gold: ii.gold
          }) : "sold" === ii.kind ? ui("greenvilleGame:tillieSold", {
            count: ii.count,
            gold: ii.gold
          }) : ui("greenvilleGame:tillieGreet")
        }(Ui.line),
        Wi = Ui.selectedProduce;
      if (null === Wi) return null;
      const mi = function(ii) {
        return ii.orders.filter((ii => ii.accepted && ii.ready)).length
      }(Ui);
      return (0, Oi.jsxs)(Vu, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Oi.jsx)(mU, {
          children: (0, Oi.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ei("greenvilleGame:farmBoardLevel", {
              level: Ui.level
            })
          })
        }),
        tabs: (0, Oi.jsx)(Hu, {
          tabs: [{
            id: "orders",
            label: ei("greenvilleGame:farmBoardOrdersTab"),
            badge: mi > 0 && (0, Oi.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: ei("greenvilleGame:farmBoardReadyCount", {
                count: mi
              })
            })
          }, {
            id: "stall",
            label: ei("greenvilleGame:farmBoardStallTab")
          }],
          selected: Ui.tab,
          onSelect: ui.selectTab
        }),
        status: {
          speaker: ei("greenvilleGame:farmTillieName"),
          line: Ri
        },
        children: ["orders" === Ui.tab && (0, Oi.jsx)(ee, {
          view: Ui,
          controller: ui
        }), "stall" === Ui.tab && (0, Oi.jsx)(le, {
          view: Ui,
          produce: Wi,
          controller: ui
        })]
      })
    }
    var Ie = Ui(65456);

    function ve(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(FU, null);
      const {
        t: Ui
      } = (0, Ei.H)(), ei = ui.getTracker();
      return null === ei ? null : (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Oi.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ui(ei.nameKey)
        }), (0, Oi.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ei.needs.map((ii => {
            let [ui, ei, Ri, Wi] = ii;
            return (0, Oi.jsxs)("li", {
              className: Zi()("GreenvilleTrackerRow", {
                Done: Wi >= Ri,
                Golden: null !== ei
              }),
              children: [(0, Oi.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Oi.jsx)(Qi.c, {
                  itemName: ui,
                  amount: 0
                })
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === ei ? (0, Ie.g)(Ui, ui) : Ui(ei)
              }), (0, Oi.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Wi, Ri), "/", Ri]
              })]
            }, `${ui}|${ei}`)
          }))
        }), ei.ready && (0, Oi.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ui("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Se = "greenvillePlaceView",
      Pe = "greenvilleMoodView";
    class De {
      constructor(ii, ui) {
        this.publishPlace = ii, this.publishMood = ui, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      oS(ii) {
        const ui = performance.now();
        switch (ii[0]) {
          case "hudMood": {
            const [, Ui, ei, Ri, Wi, mi, li] = ii;
            return this.mood = {
              energy: Ui,
              earningsPercent: ei,
              breakEvenEnergy: Ri,
              restedEndsAt: Wi > 0 ? ui + Wi : 0,
              adBoosted: mi,
              luckPercent: li
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [ui, Ui, ei] = ii;
            this.place = {
              kind: ui,
              place: Ui,
              levels: ei
            };
            break
          }
          case "hudJob": {
            const [ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii] = ii;
            this.place = {
              kind: ui,
              place: Ui,
              job: ei,
              level: Ri,
              expInto: Wi,
              expNeeded: mi,
              status: null === li ? null : Ze(li),
              next: null === Gi ? null : {
                item: Gi[0],
                nameKey: Gi[1],
                level: Gi[2]
              },
              stats: Ii.map((ii => {
                let [ui, Ui, ei, Ri] = ii;
                return {
                  stat: ui,
                  value: Ui,
                  max: ei,
                  boosted: Ri
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi] = ii;
            this.place = {
              kind: Ui,
              houseName: ei,
              ownerName: Ri,
              isOwner: Wi,
              visitorsAllowed: mi,
              pvp: li,
              parkour: Gi,
              runStartedAt: Ii < 0 ? null : this.getRunStart(ui - Ii),
              bestTimes: vi.map((ii => {
                let [ui, Ui] = ii;
                return {
                  playerName: ui,
                  seconds: Ui
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [ui, Ui, ei] = ii;
            this.place = {
              kind: ui,
              eliminations: Ui,
              wins: ei
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ii) {
        var ui;
        const Ui = "hudHome" === (null === (ui = this.place) || void 0 === ui ? void 0 : ui.kind) ? this.place.runStartedAt : null;
        return null !== Ui && Math.abs(Ui - ii) < 500 ? Ui : ii
      }
    }

    function Ze(ii) {
      switch (ii[0]) {
        case "hudTier":
          return {
            kind: ii[0], tierKey: ii[1], locked: ii[2]
          };
        case "hudBay":
          return {
            kind: ii[0], materialKey: ii[1], objectKey: ii[2], percent: ii[3]
          };
        case "hudBayEmpty":
          return {
            kind: ii[0]
          };
        case "hudFarmTier":
          return {
            kind: ii[0], goldenPercent: ii[1]
          }
      }
    }
    var Xe = Ui(6713),
      Qe = Ui(1390),
      ze = Ui(1148),
      Ye = Ui(6951),
      de = Ui(1537),
      se = Ui(914);
    const Oe = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      te = se.e.HS,
      Te = 1e3 * te,
      qe = te,
      he = qe + 2 * te,
      ge = 4 * he + qe;

    function re(ii, ui, Ui) {
      return ui >= ii.x0 && ui <= ii.x1 && Ui >= ii.z0 && Ui <= ii.z1
    }
    const ke = Oe.g,
      je = Object.fromEntries(Object.entries(Oe.c).map((ii => {
        let [ui, {
          name: Ui
        }] = ii;
        return [ui, Ui]
      })));

    function ne(ii, ui) {
      return [Te + qe + ii * he, Te + qe + ui * he]
    }

    function Ve() {
      const ii = [];
      ke.forEach(((ui, Ui) => {
        ui.forEach(((ui, ei) => {
          if ("residential" !== ui.kind) return;
          const [Ri, Wi] = ne(ei, Ui);
          for (const [Ui, mi, li] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ii.push({
            chunk: [Ri / te + Ui, 0, Wi / te + mi],
            facing: li,
            neighbourhood: ui.name
          })
        }))
      }));
      const ui = Te + ge / 2,
        Ui = ii => {
          let {
            chunk: Ui
          } = ii;
          return Math.hypot(Ui[0] * te + te / 2 - ui, Ui[2] * te + te / 2 - ui)
        };
      return ii.sort(((ii, ui) => Ui(ii) - Ui(ui)))
    }
    const He = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Ee = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function fe(ii, ui) {
      switch (ui) {
        case "quarry":
          return je.quarry;
        case "demolitionYard":
          return je.industry;
        case "marketStreet":
          return je.market;
        case "farm":
          return je.farm;
        case "lumberMill":
          return je.lumberMill;
        case "supermarket":
          return ii("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ii(`greenvilleGame:${ui}`)
      }
    }

    function Ne(ii) {
      let {
        controller: ui,
        children: Ui
      } = ii;
      (0, Yi.i)(Se, null);
      const [ei, Wi] = (0, Ri.useState)(null), [mi, li] = (0, Ri.useState)(null);
      (0, Xe.s)(mi, ".RightElements"),
      function(ii) {
        const ui = (0, Ye.g)(Xi.t),
          Ui = (0, ze.n)(Qe.v);
        (0, Ri.useLayoutEffect)((() => {
          if (!ii || null === ui || !Ui) return;
          const ei = new ResizeObserver((() => {
            ii.style.setProperty("--greenville-top-bar-below", `${Math.ceil(ui-ii.getBoundingClientRect().top)}px`)
          }));
          return ei.observe(ii, {
            box: "border-box"
          }), () => {
            ei.disconnect(), ii.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ii, ui, Ui])
      }(ei);
      const Gi = ui.getPlace(),
        Ii = "hudTown" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) ? Gi : null;
      return (0, Oi.jsx)(Xi.g, {
        placement: "topRight",
        children: (0, Oi.jsx)("div", {
          ref: Wi,
          className: "GreenvilleHudColumn",
          children: (0, Oi.jsxs)("div", {
            ref: li,
            className: "GreenvilleHudColumnStack",
            children: [Ui, Ii && (0, Oi.jsx)(Ke, {
              levels: Ii.levels
            }), "hudJob" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) && (0, Oi.jsx)(ce, {
              job: Gi
            }), "hudHome" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) && Gi.bestTimes.length > 0 && (0, Oi.jsx)(oe, {
              home: Gi
            }), "hudSpleef" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) && (0, Oi.jsx)(Ru.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, Oi.jsx)(ye, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Gi.eliminations],
                  ["greenvilleGame:spleefWins", Gi.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function ye(ii) {
      let {
        rows: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return (0, Oi.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: ui.map((ii => {
          let [ui, ei] = ii;
          return (0, Oi.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ui(ui)
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Uu.e)(ei)
            })]
          }, ui)
        }))
      })
    }

    function Ke(ii) {
      let {
        levels: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Oi.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ui("greenvilleGame:jobs")
        }), (0, Oi.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: ei.map(((ii, ei) => {
            const Ri = ui[ei],
              Wi = Ui(`greenvilleGame:${ii}`);
            return (0, Oi.jsxs)("li", {
              className: Zi()("GreenvilleJobsStripJob", {
                Max: Ri >= 50
              }),
              "aria-label": Ui("greenvilleGame:jobLevel", {
                job: Wi,
                level: Ri
              }),
              children: [(0, Oi.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Oi.jsx)(Qi.c, {
                  itemName: He[ii],
                  amount: 0
                })
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Wi
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Ui("greenvilleGame:levelShort", {
                  level: Ri
                })
              })]
            }, ii)
          }))
        })]
      })
    }

    function ce(ii) {
      let {
        job: {
          stats: ui,
          next: Ui
        }
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [ui.length > 0 && (0, Oi.jsx)(Ru.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, Oi.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: ui.map((ii => {
              let {
                stat: ui,
                value: Ui,
                max: Ri,
                boosted: Wi
              } = ii;
              return (0, Oi.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Oi.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: ei(Ee[ui])
                }), (0, Oi.jsxs)("span", {
                  className: Zi()("GreenvilleTrackerValue", {
                    Boosted: Wi
                  }),
                  children: [(0, Uu.e)(Ui), null !== Ri && `/${(0,Uu.e)(Ri)}`]
                })]
              }, ui)
            }))
          })
        }), null !== Ui && (0, Oi.jsxs)(Ru.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: ei("greenvilleGame:nextUnlock")
          }), (0, Oi.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Oi.jsx)(Qi.c, {
                itemName: Ui.item,
                amount: 0
              })
            }), (0, Oi.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Oi.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: ei(Ui.nameKey)
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: ei("greenvilleGame:unlockAtLevel", {
                  level: Ui.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function oe(ii) {
      let {
        home: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, Ei.H)(), Ri = (0, eU.j)("hiddenPlayerNames");
      return (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Oi.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Oi.jsx)(Tu.e, {
            name: "trophy"
          }), Ui("greenvilleGame:parkourBestTimes")]
        }), (0, Oi.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: ui.bestTimes.slice(0, 3).map(((ii, ui) => {
            let {
              playerName: Wi,
              seconds: mi
            } = ii;
            return (0, Oi.jsxs)("li", {
              className: Zi()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === ui
              }),
              children: [(0, Oi.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: ui + 1
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, de.i)(Wi, Ri)
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Ui("greenvilleGame:parkourTime", {
                  seconds: mi.toLocaleString(ei.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${ui}|${Wi}`)
          }))
        })]
      })
    }
    const Fe = "greenvilleLevelUpsView";
    class xe {
      constructor(ii) {
        this.publishReveals = ii, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ii => {
          var ui, Ui;
          this.dispose(), this.heldAfterToken = null !== (ui = null === (Ui = this.reveals[0]) || void 0 === Ui ? void 0 : Ui.token) && void 0 !== ui ? ui : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ii)
        }, this.celebrate = (ii, ui) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ii,
            gold: ui,
            token: ++this.token
          }])
        }, this.revealed = ii => {
          this.setReveals(this.reveals.filter((ui => ui.token !== ii)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ii => ii.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      oS(ii) {
        const [ui, Ui, ei] = ii;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: ui,
          level: Ui,
          unlocks: ei.map((ii => {
            let [ui, Ui, ei] = ii;
            return {
              item: ui,
              nameKey: Ui,
              level: ei
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ii) {
        this.reveals = ii, this.publishReveals(this.getReveals())
      }
    }
    const ae = [{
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
      Ae = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Me = Array.from({
        length: 16
      }, ((ii, ui) => ({
        "--angle": 360 * ui / 16 + ui % 3 * 7 + "deg",
        "--distance": 5 + ui % 4 * 1.2 + "rem",
        "--delay": ui % 5 * 30 + "ms"
      })));

    function be(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Fe, null);
      const Ui = ui.getReveals();
      return 0 === Ui.length ? null : (0, ni.createPortal)((0, Oi.jsx)(Je, {
        reveal: Ui[0],
        onDone: ui.revealed
      }, Ui[0].token), document.body)
    }

    function Je(ii) {
      let {
        reveal: ui,
        onDone: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Wi = (0, Ri.useRef)(null), mi = "levelUp" === ui.kind ? ui.unlocks : [], li = 0 === mi.length ? 2600 : 4200;
      return (0, Ri.useLayoutEffect)((() => {
        const ii = document.querySelector(".GreenvilleTopBar");
        ii && Wi.current.style.setProperty("--top-bar-bottom", `${ii.getBoundingClientRect().bottom}px`)
      }), []), (0, Ri.useEffect)((() => {
        const ii = Wi.current.animate(ae, {
          duration: li,
          fill: "both"
        });
        return ii.onfinish = () => {
          Ui(ui.token)
        }, () => {
          ii.onfinish = null, ii.cancel()
        }
      }), [ui, li, Ui]), (0, Oi.jsxs)("div", {
        ref: Wi,
        className: Zi()("GreenvilleLevelUpReveal", {
          Plain: 0 === mi.length
        }),
        style: {
          "--reveal-ms": `${li}ms`,
          "--unlock-count": mi.length
        },
        role: "status",
        children: [mi.length > 0 && (0, Oi.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Oi.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Oi.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Oi.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Oi.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Me.map(((ii, ui) => (0, Oi.jsx)("span", {
                style: ii
              }, ui)))
            }), (0, Oi.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: mi.map((ii => (0, Oi.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Oi.jsx)(Qi.c, {
                  itemName: ii.item,
                  amount: 0
                })
              }, `${ii.level}|${ii.nameKey}`)))
            })]
          })
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === ui.kind && (0, Oi.jsx)(we, {
            levelUp: ui
          }), "celebration" === ui.kind && (0, Oi.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: ei(Ae[ui.celebration], {
              gold: (0, Uu.e)(ui.gold)
            })
          })]
        })]
      })
    }

    function we(ii) {
      let {
        levelUp: {
          job: ui,
          level: Ui,
          unlocks: ei
        }
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), Wi = Ri(`greenvilleGame:${ui}`);
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [ei.length > 0 && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Ri("greenvilleGame:levelUpUnlockHeading", {
              job: Wi,
              level: 1 === ei.length ? ei[0].level : Ui
            })
          }), (0, Oi.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: ei.map((ii => (0, Oi.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Ri(ii.nameKey)
            }, `${ii.level}|${ii.nameKey}`)))
          })]
        }), 0 === ei.length && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Ri("greenvilleGame:levelUpHeading")
          }), (0, Oi.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Ri("greenvilleGame:jobLevel", {
              job: Wi,
              level: Ui
            })
          })]
        })]
      })
    }
    const Be = "greenvilleMarketView";

    function pe(ii) {
      return ii.map((ii => {
        let [ui, Ui, ei, Ri, Wi, mi] = ii;
        return {
          key: `${ui}|${Ui}|${ei}|${Ri}|${Wi}`,
          icon: ui,
          target: [Ui, ei, Ri],
          item: Wi,
          label: mi
        }
      }))
    }

    function Le(ii, ui) {
      return ui > 0 ? ii + ui : 0
    }
    class Ce {
      constructor(ii) {
        this.dS = ii, this.view = null
      }
      getView() {
        return this.view
      }
      oS(ii) {
        const ui = performance.now();
        switch (ii[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Ui, ei, Ri, Wi, mi, li] = ii;
            this.view = {
              job: {
                kind: Ui,
                goods: ei,
                shelves: Wi,
                speedyEndsAt: Le(ui, mi),
                onTimeEndsAt: Le(ui, li)
              },
              waypoints: pe(Ri)
            };
            break
          }
          case "marketStock": {
            const [Ui, ei, Ri, Wi, mi] = ii;
            this.view = {
              job: {
                kind: Ui,
                goods: ei,
                shelves: [],
                speedyEndsAt: Le(ui, Wi),
                onTimeEndsAt: Le(ui, mi)
              },
              waypoints: pe(Ri)
            };
            break
          }
          case "marketDeliver": {
            const [Ui, ei, Ri, Wi, mi, li] = ii;
            this.view = {
              job: {
                kind: Ui,
                parcelsLeft: ei,
                delivered: Ri,
                gold: Wi,
                endsAt: ui + li
              },
              waypoints: pe(mi)
            };
            break
          }
        }
        this.dS(this.view)
      }
    }
    var iR = Ui(42359);
    const uR = [{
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

    function UR(ii) {
      var ui;
      let {
        controller: Ui
      } = ii;
      (0, Yi.i)(Be, null);
      const ei = null === (ui = Ui.getView()) || void 0 === ui ? void 0 : ui.job;
      return "marketDeliver" !== (null === ei || void 0 === ei ? void 0 : ei.kind) ? null : (0, Oi.jsx)(Xi.g, {
        placement: "topCentre",
        children: (0, Oi.jsx)(eR, {
          endsAt: ei.endsAt,
          delivered: ei.delivered
        })
      })
    }

    function eR(ii) {
      let {
        endsAt: ui,
        delivered: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Wi = (0, iR.h)(ui), mi = (0, Ri.useRef)(null), li = (0, Ri.useRef)(null), Gi = (0, Ri.useRef)({
        endsAt: ui,
        delivered: Ui
      }), [Ii, Si] = (0, Ri.useState)(null);
      return (0, Ri.useLayoutEffect)((() => {
        const ii = Ui > Gi.current.delivered ? Math.round((ui - Gi.current.endsAt) / 1e3) : 0;
        var ei;
        (Gi.current = {
          endsAt: ui,
          delivered: Ui
        }, ii <= 0) || (Si((ui => {
          var Ui;
          return {
            seconds: ii,
            token: (null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.token) && void 0 !== Ui ? Ui : 0) + 1
          }
        })), (0, vi.e)() || (null === (ei = li.current) || void 0 === ei || ei.cancel(), li.current = mi.current.animate(uR, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [ui, Ui]), (0, Ri.useEffect)((() => () => {
        var ii;
        null === (ii = li.current) || void 0 === ii || ii.cancel()
      }), []), (0, Oi.jsxs)("div", {
        className: Zi()("GreenvilleMarketCountdown Market", {
          Urgent: Wi < 10
        }),
        role: "timer",
        children: [(0, Oi.jsx)("div", {
          ref: mi,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, iR.d)(Wi)
        }), null !== Ii && (0, Oi.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Si(null)
          },
          children: ei("greenvilleGame:marketCountdownAdded", {
            seconds: Ii.seconds
          })
        }, Ii.token)]
      })
    }

    function RR(ii) {
      var ui;
      let {
        controller: Ui
      } = ii;
      (0, Yi.i)(Be, null);
      const ei = null === (ui = Ui.getView()) || void 0 === ui ? void 0 : ui.job;
      return ei ? (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === ei.kind && (0, Oi.jsx)(lR, {
          shift: ei
        }), "marketDeliver" !== ei.kind && (0, Oi.jsx)(WR, {
          task: ei
        })]
      }) : null
    }

    function WR(ii) {
      let {
        task: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)(), ei = "marketPick" === ui.kind && ui.goods.every((ii => {
        let [, ui] = ii;
        return 0 === ui
      }));
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ui("marketPick" === ui.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Oi.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ui.goods.map((ii => {
            let [ui, ei, Ri] = ii;
            return (0, Oi.jsxs)("li", {
              className: Zi()("GreenvilleTrackerRow", {
                Done: 0 === ei
              }),
              children: [(0, Oi.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Oi.jsx)(Qi.c, {
                  itemName: ui,
                  amount: 0
                })
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Ie.g)(Ui, ui)
              }), (0, Oi.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Ri - ei, "/", Ri]
              })]
            }, ui)
          }))
        }), ei && (0, Oi.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ui("greenvilleGame:marketPanelReturn")
        }), (0, Oi.jsx)(mR, {
          speedyEndsAt: ui.speedyEndsAt,
          onTimeEndsAt: ui.onTimeEndsAt
        })]
      })
    }

    function mR(ii) {
      let {
        speedyEndsAt: ui,
        onTimeEndsAt: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Ri = (0, iR.h)(ui), Wi = (0, iR.h)(Ui);
      return Ri > 0 ? (0, Oi.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: ei("greenvilleGame:marketPanelSpeedy", {
          seconds: Ri
        })
      }) : Wi > 0 ? (0, Oi.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: ei("greenvilleGame:marketPanelOnTime", {
          seconds: Wi
        })
      }) : null
    }

    function lR(ii) {
      let {
        shift: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ui("greenvilleGame:marketPanelDeliveries")
        }), (0, Oi.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Oi.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ui("greenvilleGame:marketPanelParcels")
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ui.parcelsLeft
            })]
          }), (0, Oi.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ui("greenvilleGame:marketPanelDelivered")
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ui.delivered
            })]
          }), (0, Oi.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ui("greenvilleGame:marketPanelEarned")
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Oi.jsx)(Qi.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Uu.e)(ui.gold)
            })]
          })]
        }), 0 === ui.parcelsLeft && (0, Oi.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ui("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var GR = Ui(65270);
    const IR = [1, .8, .2],
      vR = .02,
      SR = [];
    class PR {
      constructor(ii, ui) {
        this.api = ii, this.market = ui, this.shelves = SR, this.goods = new Map
      }
      frame() {
        var ii;
        const ui = null === (ii = this.market.getView()) || void 0 === ii ? void 0 : ii.job,
          Ui = "marketPick" === (null === ui || void 0 === ui ? void 0 : ui.kind) ? ui.shelves : SR;
        if (Ui !== this.shelves) {
          this.shelves = Ui;
          for (const [ii, ui] of this.goods) {
            Ui.some((ui => {
              let [Ui] = ui;
              return Ui === ii
            })) || (this.disposeMeshes(ui), this.goods.delete(ii))
          }
          for (const [ii, ui] of Ui) this.goods.has(ii) || this.goods.set(ii, [this.buildMesh(ui, !1), this.buildMesh(ui, !0)])
        }
      }
      dispose() {
        for (const ii of this.goods.values()) this.disposeMeshes(ii);
        this.goods.clear(), this.shelves = SR
      }
      buildMesh(ii, ui) {
        const Ui = [ii[0], ii[1], ii[2]],
          ei = [],
          Ri = [];
        for (let Wi = 0; Wi < ii.length; Wi += 6) {
          const mi = [ii[Wi] - Ui[0] - vR, ii[Wi + 1] - Ui[1] - vR, ii[Wi + 2] - Ui[2] - vR],
            li = [ii[Wi + 3] - Ui[0] + vR, ii[Wi + 4] - Ui[1] + vR, ii[Wi + 5] - Ui[2] + vR],
            Gi = [li[0] - mi[0], li[1] - mi[1], li[2] - mi[2]],
            Ii = [(mi[0] + li[0]) / 2, (mi[1] + li[1]) / 2, (mi[2] + li[2]) / 2];
          ui ? (0, GR.e)(ei, Ri, Ii, Gi, .06) : (0, GR.h)(ei, Ri, Ii, Gi)
        }
        return this.api.createGameMesh({
          positions: ei,
          indices: Ri
        }, {
          rgb: IR,
          alpha: ui ? .85 : .14
        }, Ui)
      }
      disposeMeshes(ii) {
        for (const ui of ii) this.api.disposeGameMesh(ui)
      }
    }
    const DR = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      ZR = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function XR(ii) {
      let {
        market: ui,
        markers: Ui
      } = ii;
      (0, Yi.i)(Be, null);
      const ei = ui.getView();
      if (null === ei || void 0 === ei || !ei.waypoints.length) return null;
      const {
        job: Ri,
        waypoints: Wi
      } = ei, mi = "marketDeliver" === Ri.kind ? [] : Ri.goods;
      return (0, Oi.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Wi.map((ii => {
          var ui, ei;
          return (0, Oi.jsx)(QR, {
            waypoint: ii,
            left: null !== (ui = null === (ei = mi.find((ui => {
              let [Ui] = ui;
              return Ui === ii.item
            }))) || void 0 === ei ? void 0 : ei[1]) && void 0 !== ui ? ui : null,
            bind: Ui.waypoints.bindMarker(ii.key)
          }, ii.key)
        }))
      })
    }

    function QR(ii) {
      let {
        waypoint: {
          icon: ui,
          item: Ui,
          label: ei
        },
        left: Ri,
        bind: Wi
      } = ii;
      return (0, Oi.jsxs)(zR, {
        bind: Wi,
        look: ZR[ui],
        label: ei,
        children: [null !== Ui && (0, Oi.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Oi.jsx)(Qi.c, {
            itemName: Ui,
            amount: 0
          })
        }), null !== Ri && (0, Oi.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Ri]
        }), null === Ui && (0, Oi.jsx)(Tu.e, {
          name: DR[ui]
        })]
      })
    }

    function zR(ii) {
      let {
        bind: ui,
        look: Ui,
        label: ei,
        extra: Ri,
        children: Wi
      } = ii;
      return (0, Oi.jsxs)("div", {
        ref: ui,
        className: Zi()("GreenvilleMarketWaypoint", {
          House: "house" === Ui,
          Shelf: "shelf" === Ui
        }),
        children: ["house" === Ui && (0, Oi.jsx)(YR, {}), (0, Oi.jsx)(Ru.e, {
          level: "plain" === Ui ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: Wi
        }), Ri, (0, Oi.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== ei && (0, Oi.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: ei
          }), (0, Oi.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function YR() {
      const ii = (0, Ri.useRef)(null);
      return (0, AU.e)(ii), (0, Oi.jsx)("span", {
        ref: ii,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const dR = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class sR {
      constructor(ii) {
        this.market = ii, this.waypoints = new Ii.c(dR, "greenvilleGame:marketDistance")
      }
      frame(ii, ui) {
        this.waypoints.setRender(ii);
        const Ui = this.market.getView();
        if (Ui && this.waypoints.hasMarkers())
          for (const {
              key: ei,
              icon: Ri,
              target: Wi
            }
            of Ui.waypoints) {
            const [ii, mi, li] = Wi;
            if (this.waypoints.update(ei, ii, mi + 1, li, ui), "marketShelf" === Ri && "marketPick" === Ui.job.kind) {
              const Ui = null !== ui && Math.hypot(ii - ui[0], li - ui[2]) < 6;
              this.waypoints.toggleClass(ei, "Near", Ui)
            }
          }
      }
    }
    const OR = "greenvilleMapView",
      tR = {
        open: !1
      };
    class TR extends du {
      constructor(ii, ui, Ui) {
        super(tR, ii, ui), this.nav = Ui, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ii) {
        super.set(ii), this.nav.setFullMapOpen(ii.open)
      }
    }
    var qR = Ui(65762),
      hR = Ui(65769);
    const gR = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function rR(ii, ui) {
      return ui.map(((ui, Ui) => {
        const ei = ui.lastIndexOf(" "),
          Ri = ui.slice(ei + 1);
        let Wi = gR[Ri];
        return void 0 === Wi && (console.warn(`Greenville street "${ui}" has no suffix abbreviation`), Wi = Ri), {
          axis: ii,
          line: Ui,
          name: ui,
          shortName: ui.slice(0, ei),
          suffix: Wi
        }
      }))
    }
    const kR = {
        eastWest: rR("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: rR("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      jR = {
        kind: "outside"
      };

    function nR(ii, ui, Ui) {
      return 100 * (ii + 1) + ui + (Ui ? 1 : 0)
    }

    function VR(ii, ui, Ui, ei) {
      return {
        x0: Te + ii,
        z0: Te + ui,
        x1: Te + ii + Ui - 1,
        z1: Te + ui + ei - 1
      }
    }
    let HR = null;

    function ER(ii, ui, Ui, ei) {
      if (ei && "outside" !== ei.kind) {
        const {
          box: Ui
        } = ei;
        if (!re(Ui, ii, ui) && re({
            x0: Ui.x0 - 2,
            z0: Ui.z0 - 2,
            x1: Ui.x1 + 2,
            z1: Ui.z1 + 2
          }, ii, ui)) return ei
      }
      return function(ii, ui, Ui) {
        const {
          eastWest: ei,
          northSouth: Ri
        } = kR;
        switch (ii.kind) {
          case "outside":
            return jR;
          case "street": {
            const ui = ii.segment * he + qe,
              Ui = ii.line * he;
            return {
              kind: "street",
              box: "eastWest" === ii.axis ? VR(ui, Ui, he - qe, qe) : VR(Ui, ui, qe, he - qe),
              street: kR[ii.axis][ii.line],
              block: 100 * (ii.segment + 1)
            }
          }
          case "junction": {
            const Wi = VR(ii.column * he, ii.row * he, qe, qe),
              mi = [ei[ii.row], Ri[ii.column]],
              li = "street" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) ? Ui.street : "junction" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) ? Ui.along : null,
              Gi = li && mi.includes(li) ? li : Math.abs(Math.sin(ui)) > Math.abs(Math.cos(ui)) ? mi[0] : mi[1];
            return {
              kind: "junction",
              box: Wi,
              along: Gi,
              cross: Gi === mi[0] ? mi[1] : mi[0]
            }
          }
          case "plot": {
            const ui = ii.column * he + qe + ii.dx * qe,
              Ui = ii.row * he + qe + ii.dz * qe,
              Ri = 0 === ii.dz;
            return {
              kind: "plot",
              box: VR(ui, Ui, qe, qe),
              plotId: (Wi = (Te + ui) / qe, mi = (Te + Ui) / qe, HR || (HR = new Map(Ve().map(((ii, ui) => {
                let {
                  chunk: Ui
                } = ii;
                return [`${Ui[0]},${Ui[2]}`, ui + 1]
              })))), HR.get(`${Wi},${mi}`)),
              number: nR(ii.column, 0 === ii.dx ? 30 : 70, Ri),
              street: ei[Ri ? ii.row : ii.row + 1],
              neighbourhood: ii.neighbourhood
            }
          }
          case "tile": {
            const {
              column: ui,
              row: Ui,
              district: Ri
            } = ii;
            return {
              kind: "tile",
              box: VR(ui * he + qe, Ui * he + qe, he - qe, he - qe),
              district: Ri,
              number: nR(ui, 50, !0),
              street: ei[Ui]
            }
          }
        }
        var Wi, mi
      }(function(ii, ui) {
        const Ui = ii - Te,
          ei = ui - Te;
        if (Ui < 0 || ei < 0 || Ui >= ge || ei >= ge) return {
          kind: "outside"
        };
        const Ri = Math.floor(Ui / he),
          Wi = Math.floor(ei / he),
          mi = Ui - Ri * he - qe,
          li = ei - Wi * he - qe;
        if (mi < 0 && li < 0) return {
          kind: "junction",
          column: Ri,
          row: Wi
        };
        if (li < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Wi,
          segment: Ri
        };
        if (mi < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Ri,
          segment: Wi
        };
        const Gi = ke[Wi][Ri];
        return "residential" === Gi.kind ? {
          kind: "plot",
          column: Ri,
          row: Wi,
          dx: Math.floor(mi / qe),
          dz: Math.floor(li / qe),
          neighbourhood: Gi.name
        } : {
          kind: "tile",
          column: Ri,
          row: Wi,
          district: Gi.district
        }
      }(ii, ui), Ui, ei)
    }

    function fR(ii) {
      switch (ii.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ii.along.name}|${ii.cross.name}`;
        case "plot":
        case "tile":
          return `${ii.kind}|${ii.number}|${ii.street.name}`;
        case "street":
          return `street|${ii.block}|${ii.street.name}`
      }
    }
    const NR = se.e.HS,
      yR = {
        origin: Te,
        size: ge,
        iu: -2 * NR,
        uu: 4 * NR
      },
      KR = new Set(["quarry", "industry"]);
    const cR = {
        origin: 1562 * NR,
        size: 13 * NR,
        iu: 0,
        uu: 5 * NR
      },
      oR = Ui.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var FR = Ui(65777),
      xR = Ui(65766),
      aR = Ui(43237),
      AR = Ui(43232),
      MR = Ui(952);
    const bR = se.e.HS;
    class JR {
      constructor(ii, ui, Ui) {
        this.api = ii, this.map = ui, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(bR, bR), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.JD = !1, this.ids = new Uint16Array(bR * bR), this.tops = new Int32Array(bR * bR), this.edgeIds = new Uint16Array(bR), this.edgeTops = new Int32Array(bR), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ii => {
          this.cancelIdle = null;
          let ui = !1;
          const Ui = performance.now();
          let ei = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Ri of this.order) {
              if (!this.readVersions(Ri)) continue;
              const Wi = !ii.didTimeout && ii.timeRemaining() < 2;
              if (!ei && (Wi || performance.now() - Ui > 6)) {
                ui = !0;
                break
              }
              ei = !1, this.versions.set(this.current, Ri * this.layers), this.paint(Ri % this.columns, Math.floor(Ri / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(ui ? 0 : 500)
        };
        const {
          origin: ei,
          size: Ri,
          iu: Wi,
          uu: mi
        } = ui.area;
        this.columns = Ri / bR, this.lowestLayer = Wi / bR, this.layers = (mi - Wi) / bR, this.plots = new Set(Ui.map((ii => {
          let {
            chunkX: ui,
            chunkZ: Ui
          } = ii;
          return Ui * this.columns + ui
        }))), this.heights = new Int32Array(Ri * Ri).fill(aR.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Ri, this.canvas.height = Ri, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Ui.length ? (this.focusOn(ei + Ri / 2, ei + Ri / 2), Promise.all([(0, AR.b)(), this.drawBakedMap()]).then((ii => {
          let [ui] = ii;
          this.colours = {
            lookup: ui,
            drawn: ui.getDrawnIds()
          }
        }), (ii => {
          console.error("Greenville map: block colours failed to load", ii)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ii) {
        this.host = ii, null === ii || void 0 === ii || ii.replaceChildren(this.canvas)
      }
      focusOn(ii, ui) {
        const {
          columns: Ui
        } = this, {
          origin: ei
        } = this.map.area, Ri = Math.min(Ui - 1, Math.max(0, Math.floor((ii - ei) / bR))), Wi = Math.min(Ui - 1, Math.max(0, Math.floor((ui - ei) / bR)));
        Ri === this.focus.column && Wi === this.focus.row || (this.focus = {
          column: Ri,
          row: Wi
        }, this.order = [...this.plots].sort(((ii, ui) => Math.hypot(ii % Ui - Ri, Math.floor(ii / Ui) - Wi) - Math.hypot(ui % Ui - Ri, Math.floor(ui / Ui) - Wi))))
      }
      forget(ii, ui) {
        const Ui = ui * this.columns + ii;
        this.stale[Ui] = 1, this.versions.fill(NaN, Ui * this.layers, (Ui + 1) * this.layers)
      }
      dispose() {
        var ii, ui;
        null !== this.timer && clearTimeout(this.timer), null === (ii = this.cancelIdle) || void 0 === ii || ii.call(this), this.host = null, this.JD = !0, null === (ui = this.baked) || void 0 === ui || ui.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ii = await fetch(this.map.imageUrl);
          if (!ii.ok) throw new Error(`HTTP ${ii.status}`);
          const ui = await createImageBitmap(await ii.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.JD) return void ui.close();
          this.baked = ui, this.context.drawImage(ui, 0, 0)
        } catch (ii) {
          console.error("Greenville map: the baked map failed to load", ii)
        }
      }
      schedule(ii) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, MR.f)(this.pass, {
            timeoutMs: 1e3
          })
        }), ii)
      }
      readVersions(ii) {
        const {
          origin: ui
        } = this.map.area, Ui = ui / bR + ii % this.columns, ei = ui / bR + Math.floor(ii / this.columns);
        let Ri = !1;
        for (let mi = 0; mi < this.layers; mi++) {
          var Wi;
          const ui = null !== (Wi = this.api.getChunkVersion(Ui, this.lowestLayer + mi, ei)) && void 0 !== Wi ? Wi : 0;
          this.current[mi] = ui, Ri ||= ui !== this.versions[ii * this.layers + mi]
        }
        return Ri
      }
      repaintIfPainted(ii, ui) {
        const Ui = ui * this.columns + ii;
        ii < this.columns && ui < this.columns && 1 === this.painted[Ui] && this.versions.fill(NaN, Ui * this.layers, (Ui + 1) * this.layers)
      }
      storeHeights(ii, ui) {
        const {
          size: Ui
        } = this.map.area;
        let ei = !1,
          Ri = !1;
        for (let Wi = 0; Wi < this.ids.length; Wi++) {
          const mi = Wi % bR,
            li = Math.floor(Wi / bR),
            Gi = (ui * bR + li) * Ui + ii * bR + mi,
            Ii = 0 === this.ids[Wi] ? aR.d : this.tops[Wi];
          this.heights[Gi] !== Ii && (ei ||= mi === bR - 1, Ri ||= li === bR - 1, this.heights[Gi] = Ii)
        }
        ei && this.repaintIfPainted(ii + 1, ui), Ri && this.repaintIfPainted(ii, ui + 1)
      }
      readEdgeHeights(ii, ui, Ui, ei, Ri) {
        const {
          origin: Wi,
          size: mi,
          iu: li,
          uu: Gi
        } = this.map.area;
        this.api.readColumnTops(ii, ui, Ui, ei, li, Gi, Ri, this.edgeIds, this.edgeTops);
        const Ii = Ui - ii;
        for (let vi = 0; vi < bR; vi++) {
          const Ui = (ui - Wi + Math.floor(vi / Ii)) * mi + ii - Wi + vi % Ii;
          this.heights[Ui] = 0 === this.edgeIds[vi] ? aR.d : this.edgeTops[vi]
        }
      }
      paint(ii, ui, Ui, ei) {
        const {
          origin: Ri,
          size: Wi,
          iu: mi,
          uu: li
        } = this.map.area, Gi = ui * this.columns + ii, Ii = 1 === this.stale[Gi];
        this.stale[Gi] = 0;
        const vi = Ri + ii * bR,
          Si = Ri + ui * bR,
          Pi = Wi - (ii + 1) * bR,
          {
            ids: Di,
            tops: Zi,
            heights: Xi
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Ii && (this.context.clearRect(Pi, ui * bR, bR, bR), this.baked && this.context.drawImage(this.baked, Pi, ui * bR, bR, bR, Pi, ui * bR, bR, bR), Di.fill(0), this.storeHeights(ii, ui)));
        this.painted[Gi] = 1, this.api.readColumnTops(vi, Si, vi + bR, Si + bR, mi, li, ei, Di, Zi), this.storeHeights(ii, ui), this.plots.has(Gi - 1) || this.readEdgeHeights(vi - 1, Si, vi, Si + bR, ei), this.plots.has(Gi - this.columns) || this.readEdgeHeights(vi, Si - 1, vi + bR, Si, ei);
        const Qi = this.image.data;
        for (let zi = 0; zi < bR; zi++)
          for (let ei = 0; ei < bR; ei++) {
            const Ri = 4 * (zi * bR + bR - 1 - ei),
              mi = Di[zi * bR + ei];
            if (0 === mi) {
              Qi[Ri + 3] = 0;
              continue
            }
            const li = ii * bR + ei,
              Gi = ui * bR + zi;
            Ui.drawPixel(Qi, Ri, mi, Zi[zi * bR + ei], Xi[(Gi - 1) * Wi + li], Xi[Gi * Wi + li - 1])
          }
        this.context.putImageData(this.image, Pi, ui * bR)
      }
    }
    const wR = 5 * Math.PI / 180,
      BR = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class pR {
      constructor(ii) {
        this.onTerrainHost = ii, this.terrainHost = null, this.MS = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...BR
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ii => {
          this.terrainHost = ii, this.onTerrainHost()
        }, this.mountWorld = ii => {
          var ui;
          this.MS = ii, this.written = {
            ...BR
          }, null === (ui = this.worldResize) || void 0 === ui || ui.disconnect(), this.worldResize = null, ii && (this.worldResize = new ResizeObserver((ii => {
            let [ui] = ii;
            this.worldPx = {
              width: ui.contentRect.width,
              height: ui.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ii))
        }, this.mountArrow = ii => {
          var ui;
          this.arrowTrack = ii, this.arrow = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".GreenvilleNavArrow")) && void 0 !== ui ? ui : null, this.written = {
            ...BR
          }
        }, this.mountGoal = ii => {
          this.goalTrack = ii, ii && (ii.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ii) {
        this.goal = ii, this.goalTrack && (this.goalTrack.hidden = null === ii), this.written.left = NaN
      }
      write(ii, ui, Ui, ei, Ri, Wi, mi) {
        const {
          MS: li,
          arrowTrack: Gi,
          arrow: Ii,
          written: vi
        } = this;
        if (!li || !Gi || !Ii) return;
        const Si = Math.abs(Math.atan2(Math.sin(Ui - vi.heading), Math.cos(Ui - vi.heading))),
          Pi = Wi !== vi.scale,
          {
            width: Di,
            height: Zi
          } = this.worldPx,
          Xi = Pi || !(Math.hypot((ei - vi.left) * Di, (Ri - vi.top) * Zi) < 1),
          Qi = Pi || !(Math.hypot(ii - vi.u, ui - vi.v) * Math.min(Di, Zi) * Wi < 1);
        Xi && (this.written.left = ei, this.written.top = Ri, li.style.transform = `translate(${100*ei}%, ${100*Ri}%) scale(${Wi})`, this.writeGoal(ei, Ri, Wi)), Qi && (this.written.u = ii, this.written.v = ui, Gi.style.transform = `translate(${100*ii}%, ${100*ui}%)`), (Pi || Si >= wR) && (Ii.style.transform = `translate(-50%, -50%) scale(${1/Wi}) rotate(${180+180*Ui/Math.PI}deg)`, this.written.heading = Ui), Pi && (li.style.setProperty("--greenville-map-unzoom", String(1 / Wi)), li.style.setProperty("--greenville-map-fade", String(mi)), this.written.scale = Wi)
      }
      writeGoal(ii, ui, Ui) {
        const {
          goal: ei,
          goalTrack: Ri
        } = this;
        if (!ei || !Ri) return;
        const Wi = ii + ei[0] * Ui - .5,
          mi = ui + ei[1] * Ui - .5,
          li = Math.min(1, .4 / Math.max(Math.abs(Wi), Math.abs(mi)));
        Ri.style.transform = `translate(${100*(.5+Wi*li)}%, ${100*(.5+mi*li)}%)`
      }
    }
    const LR = "greenvilleNavAddress",
      CR = "greenvilleNavPlots",
      iW = "greenvilleNavMarkers",
      uW = {
        kind: "outside"
      };
    class UW {
      constructor(ii, ui, Ui, ei) {
        this.map = ii, this.publishAddress = ui, this.publishPlots = Ui, this.publishMarkers = ei, this.address = uW, this.addressKey = fR(uW), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = xR.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new pR(this.placeTerrain), this.fullMap = new pR(this.placeTerrain);
        const {
          origin: Ri,
          size: Wi
        } = ii.area;
        this.logLocalScale = Math.log(Wi / 80), this.plots = {
          plots: (ii.city ? Ve() : []).map(((ii, ui) => {
            let {
              chunk: Ui,
              facing: ei
            } = ii;
            return {
              plotId: ui + 1,
              chunkX: Ui[0] - Ri / se.e.HS,
              chunkZ: Ui[2] - Ri / se.e.HS,
              facing: ei,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ii) {
        this.terrain = new JR(ii, this.map, this.plots.plots)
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
      setGoal(ii) {
        const {
          origin: ui,
          size: Ui
        } = this.map.area;
        this.minimap.setGoal(ii && [(ui + Ui - ii.x) / Ui, (ii.z - ui) / Ui])
      }
      oS(ii) {
        const ui = [...this.plots.plots];
        for (const [Wi, mi, li] of "plotsAll" === ii[0] ? ii[1] : [ii[1]]) {
          const ii = ui[Wi - 1];
          var Ui;
          if (ii.state === mi && ii.mine === li || (ui[Wi - 1] = {
              ...ii,
              state: mi,
              mine: li
            }), ii.state !== mi) null === (Ui = this.terrain) || void 0 === Ui || Ui.forget(ii.chunkX, ii.chunkZ)
        }
        this.plots = {
          plots: ui,
          animate: "plotsOne" === ii[0]
        };
        const ei = ui.find((ii => ii.mine)),
          Ri = this.map.area.origin / se.e.HS;
        this.homeGate = ei ? function(ii, ui, Ui) {
          const ei = ii[0] * te,
            Ri = ii[2] * te,
            Wi = te / 2 + .5;
          return "north" === ui ? [ei + Wi, Ri - Ui] : [ei + te - Wi, Ri + te + Ui]
        }([ei.chunkX + Ri, 0, ei.chunkZ + Ri], ei.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ii) {
        this.markers = ii.map((ii => {
          const [ui, Ui] = [this.toMapUnits(ii[2]), this.toMapUnits(ii[3])];
          return "mapPlace" === ii[0] ? {
            kind: "place",
            place: ii[1],
            x: ui,
            z: Ui
          } : {
            kind: "npc",
            face: null === ii[1] ? "npc" : `npc_${ii[1]}`,
            x: ui,
            z: Ui
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ii) {
        ii !== this.fullMapOpen && (this.fullMapOpen = ii, this.fullMapZoom = xR.e, this.placeTerrain())
      }
      setFullMapZoom(ii) {
        this.fullMapZoom = ii
      }
      frame(ii, ui, Ui) {
        if (!ui) return;
        const ei = Math.floor(ui[0]),
          Ri = Math.floor(ui[1]),
          Wi = Math.floor(ui[2]),
          {
            origin: mi,
            size: li
          } = this.map.area;
        if (ei !== this.block.x || Ri !== this.block.y || Wi !== this.block.z) {
          ei === this.block.x && Wi === this.block.z || (this.terrain.focusOn(ei, Wi), this.address = ER(ei, Wi, ii.cameraHeading, this.address)), this.block = {
            x: ei,
            y: Ri,
            z: Wi
          };
          const ui = this.map.city && (Gi = this.address, Ii = Ri, vi = this.inSewers, !(Ii >= (vi ? -1 : -3)) && ("street" === Gi.kind || "junction" === Gi.kind || "tile" === Gi.kind && !KR.has(Gi.district))),
            Ui = fR(this.address);
          Ui === this.addressKey && ui === this.inSewers || (this.addressKey = Ui, this.inSewers = ui, this.publishAddress(this.address))
        }
        var Gi, Ii, vi;
        const Si = performance.now(),
          Pi = function(ii, ui, Ui, ei) {
            return !ii || ei || "tile" === ui.kind && "quarry" === ui.district ? 1 : Ui || "plot" !== ui.kind && "tile" !== ui.kind ? 0 : 1
          }(this.map.city, this.address, Ui, this.inSewers);
        if (this.zoom !== Pi) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ii = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Si - this.lastFrameMs) / 150);
          this.zoom += (Pi - this.zoom) * (Number.isNaN(ii) ? 1 : ii), Math.abs(Pi - this.zoom) < .002 && (this.zoom = Pi)
        }
        this.lastFrameMs = Si;
        const Di = (mi + li - ui[0]) / li,
          Zi = (ui[2] - mi) / li,
          Xi = ii.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ii,
            x: ui,
            y: Ui
          } = this.fullMapZoom;
          this.fullMap.write(Di, Zi, Xi, ui, Ui, ii, 0)
        } else if (this.isMapShown()) {
          const ii = Math.exp(this.zoom * this.logLocalScale),
            ui = Di + (.5 - Di) * this.zoom - Di * ii,
            Ui = Zi + (.5 - Zi) * this.zoom - Zi * ii;
          this.minimap.write(Di, Zi, Xi, ui, Ui, ii, this.zoom)
        }
      }
      toMapUnits(ii) {
        return (ii - this.map.area.origin) / se.e.HS
      }
    }
    const eW = ge / se.e.HS,
      RW = `matrix(-1 0 0 1 ${eW} 0)`,
      WW = .08,
      mW = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      lW = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      GW = {
        quarry: He.mining,
        industry: He.demolition,
        market: He.market,
        lumberMill: He.woodcutting,
        farm: He.farming,
        dealership: "Light Blue Car"
      },
      IW = {
        drillBay: He.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: He.demolition,
        farmField: He.farming,
        woods: He.woodcutting
      },
      vW = ke.flatMap(((ii, ui) => ii.map(((ii, Ui) => ({
        tile: ii,
        x: 1 + 3 * Ui,
        z: 1 + 3 * ui
      }))))),
      SW = vW.flatMap((ii => {
        let {
          tile: ui,
          x: Ui,
          z: ei
        } = ii;
        return "residential" === ui.kind ? [] : [{
          tile: ui,
          x: Ui,
          z: ei
        }]
      })),
      PW = vW.flatMap((ii => {
        let {
          tile: ui,
          x: Ui,
          z: ei
        } = ii;
        return "residential" === ui.kind ? [{
          name: ui.name,
          x: Ui,
          z: ei
        }] : []
      })),
      DW = [...kR.eastWest, ...kR.northSouth],
      ZW = {
        "--greenville-sewers-fog": 32 / (2 * ge) * 100 + "%"
      },
      XW = {
        "--greenville-map-tile": 2 / eW * 100 + "cqw"
      };

    function QW(ii, ui) {
      return {
        left: (eW - ii) / eW * 100 + "%",
        top: ui / eW * 100 + "%"
      }
    }

    function zW(ii) {
      let {
        axis: ui,
        line: Ui
      } = ii;
      const ei = .3,
        Ri = 3 * Ui + ei,
        Wi = eW - .6;
      return "eastWest" === ui ? {
        x: ei,
        y: Ri,
        width: Wi,
        height: .4
      } : {
        x: Ri,
        y: ei,
        width: .4,
        height: Wi
      }
    }

    function YW(ii) {
      let {
        controller: ui,
        full: Ui = !1
      } = ii;
      const ei = Ui ? ui.fullMap : ui.minimap;
      (0, Yi.i)(CR, null), (0, Yi.i)(LR, null);
      const Ri = ui.isInSewers(),
        {
          plots: Wi,
          animate: mi
        } = ui.getPlots(),
        {
          city: li
        } = ui.map;
      return (0, Oi.jsxs)("div", {
        className: Zi()("GreenvilleNavMap", {
          Full: Ui,
          Sewers: Ri
        }),
        style: Ui ? XW : void 0,
        children: [(0, Oi.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: ei.mountWorld,
          children: (0, Oi.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [li && (0, Oi.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${eW} ${eW}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Oi.jsxs)("g", {
                transform: RW,
                children: [(0, Oi.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: eW,
                  height: eW
                }), DW.map((ii => (0, Oi.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...zW(ii)
                }, ii.name))), SW.map((ii => {
                  let {
                    tile: ui,
                    x: Ui,
                    z: ei
                  } = ii;
                  return (0, Oi.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": ui.district,
                    x: Ui,
                    y: ei,
                    width: 2,
                    height: 2
                  }, ui.district)
                })), Wi.map((ii => (0, Oi.jsx)(OW, {
                  plot: ii,
                  animate: mi
                }, ii.plotId)))]
              })
            }), (0, Oi.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: ei.mountTerrain
            }), li && (0, Oi.jsxs)(Oi.Fragment, {
              children: [(0, Oi.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${eW} ${eW}`,
                preserveAspectRatio: "none",
                children: (0, Oi.jsx)("g", {
                  transform: RW,
                  children: Wi.map((ii => (0, Oi.jsx)("rect", {
                    className: Zi()("GreenvilleNavLot", {
                      Vacant: "vacant" === ii.state,
                      Loading: "loading" === ii.state,
                      Mine: ii.mine
                    }),
                    x: ii.chunkX + WW,
                    y: ii.chunkZ + WW,
                    width: .84,
                    height: .84
                  }, ii.plotId)))
                })
              }), Ri && (0, Oi.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: oR,
                alt: "",
                draggable: !1
              }), SW.map((ii => {
                let {
                  tile: ui,
                  x: Ui,
                  z: ei
                } = ii;
                const Ri = GW[ui.district];
                return Ri && (0, Oi.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: QW(Ui + 1, ei + 1),
                  children: (0, Oi.jsx)(Qi.c, {
                    itemName: Ri,
                    amount: 0
                  })
                }, ui.district)
              })), Ui && (0, Oi.jsx)(dW, {}), (0, Oi.jsx)(sW, {
                controller: ui
              })]
            }), (0, Oi.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: ei.mountArrow,
              children: [Ri && (0, Oi.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: ZW
              }), (0, Oi.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Oi.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Oi.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Wi.map((ii => ii.mine && (0, Oi.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: QW(ii.chunkX + .5, ii.chunkZ + ("north" === ii.facing ? 0 : 1)),
              children: (0, Oi.jsx)(Tu.e, {
                name: "house"
              })
            }, ii.plotId)))]
          })
        }), !Ui && (0, Oi.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: ui.minimap.mountGoal,
          children: (0, Oi.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Oi.jsx)(Tu.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function dW() {
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [SW.map((ii => {
          let {
            tile: ui,
            x: Ui,
            z: ei
          } = ii;
          return (0, Oi.jsx)("span", {
            className: Zi()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: ui.district in GW
            }),
            style: QW(Ui + 1, ei + 1),
            children: je[ui.district]
          }, ui.district)
        })), PW.map((ii => {
          let {
            name: ui,
            x: Ui,
            z: ei
          } = ii;
          return (0, Oi.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: QW(Ui + 1, ei + 1),
            children: ui
          }, ui)
        }))]
      })
    }

    function sW(ii) {
      let {
        controller: ui
      } = ii;
      return (0, Yi.i)(iW, null), (0, Oi.jsx)(Oi.Fragment, {
        children: ui.getMarkers().map(((ii, ui) => (0, Oi.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: QW(ii.x, ii.z),
          children: ["npc" === ii.kind && (0, Oi.jsx)(FR.b, {
            icon: ii.face
          }), "place" === ii.kind && (0, Oi.jsx)(Qi.c, {
            itemName: IW[ii.place],
            amount: 0
          })]
        }, ui)))
      })
    }
    const OW = (0, Ri.memo)((function(ii) {
      let {
        plot: ui,
        animate: Ui
      } = ii;
      const ei = (0, Ri.useRef)(null),
        Wi = (0, Ri.useRef)(ui.state),
        mi = (0, Ri.useRef)(null);
      return (0, Ri.useLayoutEffect)((() => {
        var ii;
        const Ri = Wi.current;
        Wi.current = ui.state, Ri !== ui.state && (null === (ii = mi.current) || void 0 === ii || ii.cancel(), Ui && !(0, vi.e)() && ("built" === ui.state ? mi.current = ei.current.animate(mW, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === ui.state && (mi.current = ei.current.animate(lW, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [ui.state]), (0, Ri.useEffect)((() => () => {
        var ii;
        null === (ii = mi.current) || void 0 === ii || ii.cancel()
      }), []), (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: ui.chunkX + WW,
          y: ui.chunkZ + WW,
          width: .84,
          height: .84
        }), (0, Oi.jsx)("rect", {
          ref: ei,
          className: Zi()("GreenvilleNavPlotRoof", {
            Loading: "loading" === ui.state,
            Built: "built" === ui.state,
            Mine: ui.mine
          }),
          x: ui.chunkX + WW,
          y: ui.chunkZ + WW,
          width: .84,
          height: .84
        })]
      })
    }));

    function tW(ii) {
      let {
        controller: ui,
        nav: Ui
      } = ii;
      const ei = (0, Yi.i)(OR, ui.getView()),
        {
          t: Wi
        } = (0, Ei.H)(),
        mi = (0, Ri.useRef)(null);
      return (0, Oi.jsx)(Vu, {
        open: ei.open,
        onDismiss: ui.dismiss,
        title: Wi("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Oi.jsxs)("div", {
          ref: mi,
          className: "GreenvilleMapFrame",
          children: [(0, Oi.jsx)(YW, {
            controller: Ui,
            full: !0
          }), (0, Oi.jsx)(TW, {
            frame: mi,
            nav: Ui
          })]
        })
      })
    }

    function TW(ii) {
      let {
        frame: ui,
        nav: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)(), Wi = (0, hR.e)(ui, !0, "", 1);
      return (0, Ri.useEffect)((() => {
        Ui.setFullMapZoom(Wi.view)
      }), [Ui, Wi.view]), (0, Oi.jsx)(qR.b, {
        zoom: Wi,
        zoomInLabel: ei("greenvilleGame:mapZoomIn"),
        zoomOutLabel: ei("greenvilleGame:mapZoomOut")
      })
    }
    var qW = Ui(1965);

    function hW(ii) {
      let {
        controller: ui,
        onOpen: Ui
      } = ii;
      const [ei, Wi] = (0, Ri.useState)((() => ui.isMapShown()));
      (0, Yi.h)(LR, (() => {
        Wi(ui.isMapShown())
      }));
      const mi = (0, zi.c)(),
        {
          isTouchScreen: li
        } = (0, Vi.j)(["isTouchScreen"]),
        {
          t: Gi
        } = (0, Ei.H)(),
        [Ii, vi] = (0, Ri.useState)(null);
      return function(ii) {
        (0, Ri.useLayoutEffect)((() => {
          if (!ii) return;
          const ui = ii.closest(".GreenvilleHudColumnStack"),
            Ui = new ResizeObserver((() => {
              ii.offsetWidth > 0 && ui.style.setProperty("--greenville-map-width", `${ii.offsetWidth}px`)
            }));
          return Ui.observe(ii), () => {
            Ui.disconnect()
          }
        }), [ii])
      }(Ii), (0, Oi.jsx)("div", {
        className: Zi()("GreenvilleNavRoom", {
          Hidden: mi || !ei
        }),
        children: (0, Oi.jsxs)(Ru.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: vi,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Gi("greenvilleGame:map"),
          ...(0, qW.h)(Ui, "pointerup"),
          onMouseDown: ii => {
            ii.preventDefault()
          },
          children: [(0, Oi.jsx)(YW, {
            controller: ui
          }), (0, Oi.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [li && (0, Oi.jsx)(Tu.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !li && (0, Oi.jsx)(Hi.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const gW = Ui.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      rW = Ui.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      kW = {
        area: yR,
        imageUrl: gW,
        city: !0
      },
      jW = {
        area: cR,
        imageUrl: rW,
        city: !1
      };

    function nW(ii) {
      return ii >= 75 ? "face-smile" : ii >= 50 ? "face-diagonal-mouth" : ii >= 25 ? "face-worried" : "face-dizzy"
    }

    function VW(ii) {
      const ui = Math.round(ii);
      return `${ui>0?"+":""}${ui}%`
    }

    function HW(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Pe, null);
      const Ui = ui.getMood();
      return Ui ? (0, Oi.jsx)(Xi.g, {
        placement: "statBars",
        children: (0, Oi.jsx)(EW, {
          mood: Ui
        })
      }) : null
    }

    function EW(ii) {
      let {
        mood: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)(), ei = function(ii) {
        const [, ui] = (0, Ri.useState)(0);
        return (0, Ri.useEffect)((() => {
          const Ui = ii - performance.now();
          if (Ui <= 0) return;
          const ei = window.setTimeout((() => {
            ui((ii => ii + 1))
          }), Ui);
          return () => {
            window.clearTimeout(ei)
          }
        }), [ii]), ii > performance.now()
      }(ui.restedEndsAt), {
        energy: Wi,
        breakEvenEnergy: mi,
        luckPercent: li
      } = ui, Gi = null !== li && void 0 !== li ? li : ui.earningsPercent;
      return (0, Oi.jsxs)("div", {
        className: Zi()("GreenvilleMoodChip", {
          Exhausted: Wi < 25,
          Rested: ei,
          Tired: !ei && Wi < mi && Wi >= 25,
          Drained: !ei && Wi < 25
        }),
        role: "img",
        "aria-label": Ui("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Wi)
        }),
        children: [(0, Oi.jsx)(Tu.e, {
          name: nW(Wi),
          className: "GreenvilleMoodChipFace"
        }), ei && (0, Oi.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Ui("greenvilleGame:moodRestedGlyph")
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${mi}%`
          },
          children: [(0, Oi.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Oi.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Wi))/100})`
              }
            })
          }), (0, Oi.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === li && (0, Oi.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Oi.jsx)(Qi.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Oi.jsxs)("span", {
          className: Zi()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Gi) > 0,
            Negative: Math.round(Gi) < 0
          }),
          children: [null !== li && (0, Oi.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Ui("greenvilleGame:luck")
          }), VW(Gi)]
        }), ui.adBoosted && (0, Oi.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Oi.jsx)(Tu.e, {
            name: "bolt"
          })
        })]
      })
    }

    function fW(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Se, null);
      const Ui = ui.getPlace();
      return "hudHome" !== (null === Ui || void 0 === Ui ? void 0 : Ui.kind) || null === Ui.runStartedAt ? null : (0, Oi.jsx)(Xi.g, {
        placement: "topCentre",
        children: (0, Oi.jsx)(NW, {
          startedAt: Ui.runStartedAt
        })
      })
    }

    function NW(ii) {
      let {
        startedAt: ui
      } = ii;
      const Ui = Math.max(0, Math.floor(-(0, iR.f)(ui)));
      return (0, Oi.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Oi.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Ui / 60), ":", String(Ui % 60).padStart(2, "0")]
        })
      })
    }
    const yW = "greenvilleSmugglerView",
      KW = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class cW extends du {
      constructor(ii, ui, Ui, ei) {
        super(KW, ii, ui), this.onBought = ei, this.purchases = void 0, this.day = 0, this.select = ii => {
          this.set({
            ...this.getView(),
            selected: ii
          })
        }, this.buy = ii => {
          const ui = this.getView();
          ui.open && this.purchases.isEmpty() && !ui.soldOutSlots.includes(ii) && this.purchases.push([this.day, ii])
        }, this.purchases = new zu(((ii, ui) => {
          let [ei, Ri] = ii;
          Ui(ei, Ri, ui)
        }), (() => {}))
      }
      oS(ii) {
        if ("close" === ii[0]) return void this.close();
        const [ui, Ui, ei, Ri, Wi, mi] = ii;
        null !== mi && this.purchases.takeAnswer(mi[0]);
        const li = this.getView();
        if ("update" === ui && !li.open) return;
        this.day = Ui;
        const Gi = ei.findIndex(((ii, ui) => !Wi.includes(ui)));
        let Ii = "update" === ui ? li : KW;
        if (null !== mi) {
          const [, ii, ui] = mi;
          Ii = {
            statusKey: null === ii ? ui : "greenvilleGame:smugglerBought",
            boughtSlot: ii
          }
        }
        const vi = {
          open: !0,
          deals: ei,
          soldOutSlots: Wi,
          selected: li.open ? li.selected : Math.max(0, Gi),
          rotatesAtMs: Date.now() + Ri,
          statusKey: Ii.statusKey,
          boughtSlot: Ii.boughtSlot
        };
        "open" === ui ? this.show(vi) : this.set(vi), null !== mi && null !== mi[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var oW = Ui(65813);
    const FW = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function xW(ii) {
      let {
        deal: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)(), [ei, Ri] = ui;
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(ju, {
          item: ei
        }), Ri > 1 && ` ${Ui("greenvilleGame:smugglerAmount",{amount:Ri})}`]
      })
    }

    function aW(ii, ui) {
      return ii.boughtSlot === ui ? "bought" : ii.soldOutSlots.includes(ui) ? "soldOut" : "forSale"
    }

    function AW(ii) {
      let [, , ui, Ui] = ii;
      return ui < Ui
    }

    function MW(ii) {
      let {
        state: ui,
        deal: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: ["bought" === ui && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: ei("greenvilleGame:smugglerJustBought")
        }), "soldOut" === ui && (0, Oi.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: ei("greenvilleGame:smugglerSoldOut")
        }), "forSale" === ui && AW(Ui) && (0, Oi.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Oi.jsx)(Tu.e, {
            name: "cloud-fog"
          }), ei("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const bW = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function JW(ii) {
      let {
        view: ui,
        gold: Ui,
        controller: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), Wi = ui.selected, mi = ui.deals[Wi], [li, , Gi, Ii] = mi, vi = aW(ui, Wi), Si = Gi > Ui;
      return (0, Oi.jsxs)(Nu, {
        icon: (0, Oi.jsx)(nu, {
          item: li
        }),
        name: (0, Oi.jsx)(xW, {
          deal: mi
        }),
        badges: (0, Oi.jsx)(MW, {
          state: vi,
          deal: mi
        }),
        children: [(0, Oi.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Oi.jsxs)("div", {
            children: [(0, Oi.jsx)("dt", {
              children: Ri("greenvilleGame:smugglerPrice")
            }), (0, Oi.jsx)("dd", {
              children: (0, Oi.jsx)(RU, {
                amount: Gi,
                fullAmount: "forSale" === vi ? Ii : Gi,
                held: "forSale" === vi ? Ui : void 0
              })
            })]
          })
        }), (0, Oi.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === vi && Si && (0, Oi.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ri("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Oi.jsx)(qu.j, {
            disabled: "forSale" !== vi || Si,
            onClick: () => {
              ei.buy(Wi)
            },
            children: Ri(bW[vi])
          })]
        })]
      })
    }

    function wW(ii) {
      var ui;
      let {
        controller: Ui
      } = ii;
      const ei = (0, Yi.i)(yW, Ui.getView()),
        Ri = Gu(),
        {
          t: Wi
        } = (0, Ei.H)(),
        mi = (0, oW.d)(FW, ei.rotatesAtMs, ei.open);
      return 0 === ei.deals.length ? null : (0, Oi.jsxs)(Vu, {
        open: ei.open,
        onDismiss: Ui.dismiss,
        title: Wi("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Oi.jsx)(mU, {
          children: (0, Oi.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: mi
          })
        }),
        status: {
          speaker: Wi("greenvilleGame:smugglerName"),
          line: Wi(null !== (ui = ei.statusKey) && void 0 !== ui ? ui : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Oi.jsx)(Eu, {
          roomy: !0,
          children: ei.deals.map(((ii, ui) => {
            const [Wi, , mi] = ii, li = aW(ei, ui);
            return (0, Oi.jsxs)(fu, {
              icon: (0, Oi.jsx)(nu, {
                item: Wi
              }),
              name: (0, Oi.jsx)(xW, {
                deal: ii
              }),
              selected: ui === ei.selected,
              locked: "soldOut" === li,
              className: Zi()("GreenvilleSmugglerPocket", {
                Bought: "bought" === li
              }),
              onSelect: () => {
                Ui.select(ui)
              },
              children: [(0, Oi.jsx)(MW, {
                state: li,
                deal: ii
              }), (0, Oi.jsx)(RU, {
                amount: mi,
                held: "forSale" === li ? Ri : void 0,
                inTile: !0
              })]
            }, ui)
          }))
        }), (0, Oi.jsx)(JW, {
          view: ei,
          gold: Ri,
          controller: Ui
        })]
      })
    }
    var BW = Ui(6929);
    const pW = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      LW = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function CW(ii) {
      return ii ? `${ii.number}|${ii.street.name}` : ""
    }

    function im(ii) {
      let {
        address: ui,
        large: Ui,
        rootRef: ei
      } = ii;
      const Wi = function(ii) {
          switch (ii.kind) {
            case "junction":
              return [{
                street: ii.along,
                number: null
              }, {
                street: ii.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ii.street,
                number: ii.number
              }, null];
            case "street":
              return [{
                street: ii.street,
                number: ii.block
              }, null]
          }
        }(ui),
        mi = Ui && "plot" === ui.kind ? ui.neighbourhood : null,
        li = (0, Ri.useRef)(null),
        Gi = (0, Ri.useRef)(null),
        Ii = (0, Ri.useRef)(Wi),
        Si = (0, Ri.useRef)({
          large: Ui,
          top: 0,
          height: 0
        }),
        Pi = (0, Ri.useRef)([]),
        Di = (0, Ri.useRef)(null);
      (0, Ri.useLayoutEffect)((() => {
        const ii = Ii.current;
        if (Ii.current = Wi, (0, vi.e)()) return;
        const ui = [];
        if (CW(ii[0]) !== CW(Wi[0]) && ui.push(li.current.animate(pW, {
            duration: 180,
            easing: "ease-out"
          })), Wi[1] && !ii[1] && ui.push(Gi.current.animate(LW, {
            duration: 220,
            easing: "ease-out"
          })), ui.length > 0) {
          for (const ii of Pi.current) ii.cancel();
          Pi.current = ui
        }
      }), [CW(Wi[0]), CW(Wi[1])]), (0, Ri.useLayoutEffect)((() => {
        var ii;
        const ui = ei.current,
          Ri = Si.current;
        Si.current = {
          large: Ui,
          top: ui.offsetTop,
          height: ui.offsetHeight
        }, Ri.large === Ui || 0 === Ri.height || 0 === ui.offsetHeight || (0, vi.e)() || (null === (ii = Di.current) || void 0 === ii || ii.cancel(), Di.current = ui.animate([{
          transform: `translateY(${Ri.top-ui.offsetTop}px) scale(${Ri.height/ui.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Ui, mi, CW(Wi[0]), CW(Wi[1])]), (0, Ri.useEffect)((() => {
        const ii = ei.current,
          ui = new ResizeObserver((() => {
            Si.current = {
              ...Si.current,
              top: ii.offsetTop,
              height: ii.offsetHeight
            }
          }));
        return ui.observe(ii.parentElement), () => {
          var ii;
          ui.disconnect();
          for (const ui of Pi.current) ui.cancel();
          null === (ii = Di.current) || void 0 === ii || ii.cancel()
        }
      }), [ei]);
      const [Xi, Qi] = Wi;
      return (0, Oi.jsxs)("div", {
        ref: ei,
        className: Zi()("GreenvilleNavSign", {
          Large: Ui
        }),
        children: [(0, Oi.jsxs)(Ru.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== mi && (0, Oi.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: mi
          }), (0, Oi.jsx)(um, {
            blade: Xi,
            textRef: li
          })]
        }), Qi && (0, Oi.jsx)(Ru.e, {
          level: 3,
          ref: Gi,
          className: "GreenvilleNavBlade",
          children: (0, Oi.jsx)(um, {
            blade: Qi
          })
        })]
      })
    }

    function um(ii) {
      let {
        blade: ui,
        textRef: Ui
      } = ii;
      return (0, Oi.jsxs)("span", {
        ref: Ui,
        className: "GreenvilleNavBladeText",
        children: [null !== ui.number && (0, Oi.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: ui.number
        }), (0, Oi.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [ui.street.shortName, " ", (0, Oi.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: ui.street.suffix
          })]
        })]
      })
    }
    const Um = "4rem",
      em = `translateY(${Um}) scale(1.4)`,
      Rm = [{
        transform: em,
        opacity: 0
      }, {
        transform: em,
        opacity: 1,
        offset: .12
      }, {
        transform: em,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Wm = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function mm(ii) {
      var ui;
      let {
        controller: Ui,
        nav: ei
      } = ii;
      (0, Yi.i)(Se, null), (0, Yi.i)(LR, null);
      const {
        t: Wi
      } = (0, Ei.H)(), mi = (0, zi.c)(), li = (0, Ri.useRef)(null), Gi = (0, Ri.useRef)(null), Ii = (0, Ri.useRef)(null), Si = (0, Ri.useRef)(null), Pi = (0, Ri.useRef)(null), Di = (0, Ri.useRef)(null), Zi = (0, eU.j)("hiddenPlayerNames"), [Qi, di] = (0, Ri.useState)(null), {
        top: si,
        bottom: ti,
        belowToasts: Ti
      } = (0, BW.M)(Qi, Qi, !1, !0), qi = Ui.getPlace(), gi = ei.getAddress(), ri = ei.isInSewers(), ki = qi && function(ii, ui, Ui, ei, Ri) {
        if (ei) return {
          key: "sewers",
          name: ii("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (ui.kind) {
          case "hudTown":
            return "city" !== ui.place ? {
              key: ui.place,
              name: ii(`greenvilleGame:${ui.place}`),
              eyebrow: null
            } : "tile" === Ui.kind ? {
              key: `place|${je[Ui.district]}`,
              name: je[Ui.district],
              eyebrow: null
            } : "outside" === Ui.kind ? {
              key: "city|outside",
              name: ii("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Ui = fe(ii, ui.place);
            return {
              key: `place|${Ui}`,
              name: Ui,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Ui = ui.isOwner ? ii("greenvilleGame:placeYourHouse") : ii("greenvilleGame:homePlayersHouse", {
                player: (0, de.i)(ui.ownerName, Ri)
              }),
              ei = `home|${ui.ownerName}|${ui.houseName}`;
            return null === ui.houseName ? {
              key: ei,
              name: Ui,
              eyebrow: null
            } : {
              key: ei,
              name: ui.houseName,
              eyebrow: Ui
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ii("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Wi, qi, gi, ri, Zi), ji = ki ? ki.key : null;
      (0, Ri.useLayoutEffect)((() => {
        var ii, ui, Ui, ei;
        if (null === ji) return null === (Ui = Si.current) || void 0 === Ui || Ui.cancel(), void(null === (ei = Pi.current) || void 0 === ei || ei.cancel());
        if (li.current === ji) return;
        if (li.current = ji, mi) return;
        const Ri = (0, vi.e)();
        null === (ii = Si.current) || void 0 === ii || ii.cancel(), Si.current = Gi.current.animate(Ri ? Wm : Rm, {
          duration: Ri ? 400 : 2200
        }), null === (ui = Pi.current) || void 0 === ui || ui.cancel(), !Ri && Ii.current && (Pi.current = Ii.current.animate(function(ii) {
          const ui = `0 calc(${Um} + ${(1.4-1)*ii}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: ui,
            offset: .12
          }, {
            translate: ui,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Gi.current.offsetHeight), {
          duration: 2200
        }))
      }), [ji]), (0, Ri.useLayoutEffect)((() => () => {
        var ii, ui;
        null === (ii = Si.current) || void 0 === ii || ii.cancel(), null === (ui = Pi.current) || void 0 === ui || ui.cancel(), Xi.t.set(null)
      }), []);
      const ni = Qi && ti;
      if ((0, Ri.useLayoutEffect)((() => {
          Xi.t.set(ni)
        }), [ni]), !qi) return null;
      let Vi = "outside" === gi.kind || ri ? null : gi;
      return !ki || "plot" !== gi.kind && "tile" !== gi.kind ? ki && Vi && (null === (ui = Di.current) || void 0 === ui ? void 0 : ui.key) === ki.key && (Vi = Di.current.address) : Di.current = {
        key: ki.key,
        address: gi
      }, (0, Oi.jsxs)("div", {
        ref: di,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === si ? void 0 : `${si}px`,
          "--greenville-toasts-clearance": null === Ti ? void 0 : `${Ti}px`
        },
        children: [ki && (0, Oi.jsx)(lm, {
          title: ki,
          tagRef: Gi,
          job: ri || "hudJob" !== qi.kind ? null : qi,
          home: ri || "hudHome" !== qi.kind ? null : qi,
          sewers: ri
        }), Vi && (0, Oi.jsx)(im, {
          address: Vi,
          large: !ki,
          rootRef: Ii
        })]
      })
    }

    function lm(ii) {
      let {
        title: ui,
        tagRef: Ui,
        job: ei,
        home: Ri,
        sewers: Wi
      } = ii;
      return (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        ref: Ui,
        className: Zi()("GreenvillePlaceTag", {
          Sewers: Wi
        }),
        role: "status",
        children: [null !== ui.eyebrow && (0, Oi.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: ui.eyebrow
        }), (0, Oi.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: ui.name
        }), ei && (0, Oi.jsx)(Gm, {
          job: ei
        }), Ri && (0, Oi.jsx)(Sm, {
          home: Ri
        })]
      })
    }

    function Gm(ii) {
      let {
        job: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)(), {
        level: ei,
        expInto: Ri,
        expNeeded: Wi
      } = ui, mi = 0 === Wi;
      return (0, Oi.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Oi.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Oi.jsx)(Qi.c, {
            itemName: He[ui.job],
            amount: 0
          })
        }), (0, Oi.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Ui("greenvilleGame:levelShort", {
            level: ei
          })
        }), (0, Oi.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": mi ? 100 : Math.round(Ri / Wi * 100),
          children: (0, Oi.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${mi?1:Math.min(1,Ri/Wi)})`
            }
          })
        }), !mi && (0, Oi.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Uu.e)(Ri), "/", (0, Uu.e)(Wi)]
        }), mi && (0, Oi.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Ui("greenvilleGame:levelMax")
        }), null !== ui.status && (0, Oi.jsx)(Im, {
          status: ui.status
        })]
      })
    }

    function Im(ii) {
      let {
        status: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      switch (ui.kind) {
        case "hudTier":
          return (0, Oi.jsxs)("span", {
            className: Zi()("GreenvillePlaceChip", {
              Locked: ui.locked
            }),
            children: [ui.locked && (0, Oi.jsx)(Tu.e, {
              name: "lock"
            }), Ui(`greenvilleGame:${ui.tierKey}`)]
          });
        case "hudBay":
          return (0, Oi.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Ui("greenvilleGame:demolitionBayObject", {
              material: Ui(`greenvilleGame:${ui.materialKey}`),
              object: Ui(`greenvilleGame:${ui.objectKey}`)
            }), (0, Oi.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Oi.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${ui.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Oi.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Ui("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Oi.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Ui("greenvilleGame:farmGoldenChance", {
              percent: ui.goldenPercent
            })
          })
      }
    }

    function Sm(ii) {
      let {
        home: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ei.H)();
      return ui.pvp || ui.parkour || !ui.visitorsAllowed ? (0, Oi.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [ui.pvp && (0, Oi.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Ui("greenvilleGame:houseChipPvp")
        }), ui.parkour && (0, Oi.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Ui("greenvilleGame:houseChipParkour")
        }), !ui.visitorsAllowed && (0, Oi.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Oi.jsx)(Tu.e, {
            name: "lock"
          }), Ui("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Pm = "greenvilleTutorialView",
      Dm = "target",
      Zm = "home",
      Xm = Xu.d + 1e4,
      Qm = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function zm(ii) {
      return null === ii ? "" : "jobs" === ii.kind ? ii.kind : `${ii.owner}|${ii.lineKey}|${ii.action}`
    }
    class Ym {
      constructor(ii, ui, Ui, ei, Ri) {
        this.markers = ii, this.dS = ui, this.send = Ui, this.celebrate = ei, this.nav = Ri, this.view = Qm, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ii => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ii
          })
        }, this.skip = ii => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ii
          })
        }, this.wD = ii => {
          const ui = this.view.picker;
          null === ui || ui.movingIn || ii === this.getLatestHouse() || (this.tries.push(ii), this.set({
            ...this.view,
            picker: {
              ...ui,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ii = this.view.picker;
          null === ii || ii.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Xm), this.set({
            ...this.view,
            picker: {
              ...ii,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ii = this.view.picker;
          null !== ii && this.set({
            ...this.view,
            picker: {
              ...ii,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ii = this.view.picker;
          null !== ii && void 0 !== ii && ii.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ii,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new zu(((ii, ui) => {
          Ui({
            tutorialAction: "try",
            tutorialHouse: ii,
            greenvilleHouseTryRequestId: ui
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      oS(ii) {
        switch (ii[0]) {
          case "tutCard": {
            const [, ui, Ui, ei, Ri, Wi, mi, li, Gi] = ii;
            this.setCard({
              kind: "step",
              owner: ui,
              lineKey: Ui,
              byDevice: ei,
              count: Ri,
              goal: Wi,
              action: mi,
              target: li && {
                x: li[0],
                y: li[1],
                z: li[2],
                labelKey: li[3]
              },
              skippable: Gi
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ii[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var ui;
            const [, Ui, ei, Ri] = ii, Wi = this.view.picker;
            null !== Ri && this.tries.takeAnswer(Ri), this.confirmedHouse = ei, this.set({
              ...this.view,
              picker: {
                houses: Ui.map((ii => {
                  let [ui, Ui, ei] = ii;
                  return {
                    schemName: ui,
                    icon: Ui,
                    titleKey: ei
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.movingIn) && void 0 !== ui && ui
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
            this.celebrate(ii[1], ii[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ii[1]
            })
        }
      }
      getTarget() {
        const ii = this.view.card;
        return "step" === (null === ii || void 0 === ii ? void 0 : ii.kind) ? ii.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ii = this.nav.getHomeGate(),
          ui = this.getTarget();
        return null === ii || ui && Math.hypot(ui.x - ii[0], ui.z - ii[1]) < 12 ? null : ii
      }
      frame(ii, ui) {
        if (this.markers.setRender(ii), !this.markers.hasMarkers()) return;
        const Ui = this.getTarget();
        Ui && this.markers.update(Dm, Ui.x, Ui.y + 1, Ui.z, ui);
        const ei = ui && this.getShownHome();
        ei && this.markers.update(Zm, ei[0], 2, ei[1], ui)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ii) {
        zm(ii) !== zm(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ii
        });
        const ui = this.getTarget();
        this.nav.setGoal(ui && {
          x: ui.x,
          z: ui.z
        })
      }
      set(ii) {
        this.view = ii, this.dS(ii)
      }
      press(ii) {
        const ui = JSON.stringify(ii);
        this.pressed.has(ui) || (this.pressed.set(ui, setTimeout((() => {
          this.pressed.delete(ui)
        }), 3e3)), this.send(ii))
      }
      forgetPresses() {
        for (const ii of this.pressed.values()) clearTimeout(ii);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ii;
        return null !== (ii = this.tries.getPending().at(-1)) && void 0 !== ii ? ii : this.confirmedHouse
      }
    }
    const dm = "GreenvilleHousePickerTitle";

    function sm() {}

    function Om(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Pm, null);
      const Ui = ui.getView().picker;
      return (0, Oi.jsx)(ku.d, {
        show: null !== Ui,
        forcePointerUnlock: null !== Ui,
        close: sm,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Ui && (0, Oi.jsx)(tm, {
          picker: Ui,
          controller: ui
        })
      })
    }

    function tm(ii) {
      let {
        picker: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(Ru.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": dm,
        children: [(0, Oi.jsx)("h2", {
          id: dm,
          className: "GreenvilleHousePickerTitle",
          children: ei("greenvilleGame:tutPickerTitle")
        }), (0, Oi.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: ui.houses.map((ii => {
            let {
              schemName: Ri,
              icon: Wi,
              titleKey: mi
            } = ii;
            const li = Ri === ui.selected;
            return (0, Oi.jsxs)("button", {
              type: "button",
              className: Zi()("GreenvilleHousePickerHouse", {
                Selected: li
              }),
              "aria-pressed": li,
              disabled: ui.movingIn,
              "data-pad-default-focus": li || void 0,
              onClick: () => {
                Ui.wD(Ri)
              },
              children: [(0, Oi.jsx)("img", {
                src: `/textures/games/greenville/${Wi}`,
                alt: "",
                draggable: !1
              }), (0, Oi.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: ei(`greenvilleGame:${mi}`)
              })]
            }, Ri)
          }))
        }), (0, Oi.jsx)(qu.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: ui.movingIn,
          onClick: Ui.moveIn,
          children: ei("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Tm = Ui(65464),
      qm = Ui(2190),
      hm = Ui(3071),
      gm = Ui(6910);

    function rm(ii, ui, Ui, ei, Wi) {
      const mi = Wi ? null : ei,
        {
          isTouchScreen: li
        } = (0, Vi.j)(["isTouchScreen"]),
        Gi = (0, zi.c)(),
        Ii = (0, Ri.useRef)(1 / 0),
        vi = ui => () => performance.now() >= Ii.current && !(0, qm.q)() && null === ii.getView().picker && (ui(), !0),
        Si = !li && !Gi && (null !== Ui || null !== mi),
        Pi = (0, gm.f)("hudCard", Si ? {
          yes: Ui && vi(Ui),
          no: mi && vi(mi)
        } : null);
      return (0, Ri.useLayoutEffect)((() => {
        Ii.current = Pi ? performance.now() + hm.v : 1 / 0
      }), [Pi, ui]), Pi
    }

    function km(ii) {
      let {
        keyCode: ui
      } = ii;
      return (0, Oi.jsx)(Hi.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: ui,
        padHidesKey: !0
      })
    }
    const jm = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      nm = new Ye.c;

    function Vm() {
      const [ii, ui] = (0, Ri.useState)(null);
      return (0, Ri.useLayoutEffect)((() => ii ? nm.claim(ii) : void 0), [ii]), (0, Oi.jsx)("div", {
        ref: ui,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Hm(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Pm, null);
      const Ui = (0, ze.n)(Qe.v),
        ei = (0, Xi.w)("topCentre"),
        Wi = (0, Ye.g)(nm),
        mi = Ui ? Wi : ei,
        [li] = (0, Ri.useState)((() => {
          const ii = document.createElement("div");
          return ii.style.display = "contents", ii
        }));
      (0, Ri.useLayoutEffect)((() => {
        if (mi) return mi.append(li), () => {
          li.remove()
        }
      }), [mi, li]);
      const Gi = ui.getView().card;
      return mi && (0, ni.createPortal)((0, Oi.jsxs)(Oi.Fragment, {
        children: ["step" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) && (0, Oi.jsx)(Em, {
          card: Gi,
          controller: ui,
          wide: !Ui
        }), "jobs" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) && (0, Oi.jsx)(fm, {
          card: Gi,
          controller: ui,
          wide: !Ui
        })]
      }), li)
    }

    function Em(ii) {
      let {
        card: ui,
        controller: Ui,
        wide: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), {
        isTouchScreen: Wi
      } = (0, Vi.j)(["isTouchScreen"]), mi = Ri(`greenvilleGame:${ui.lineKey}${ui.byDevice&&Wi?"Touch":""}`, {
        count: (0, Uu.e)(ui.count),
        goal: (0, Uu.e)(ui.goal),
        target: ui.target && Ri(ui.target.labelKey)
      }), li = ui.goal > 0, Gi = ui.skippable ? () => {
        Ui.skip(ui.owner)
      } : null, Ii = ym(), vi = rm(Ui, zm(ui), "go" === ui.action ? Ui.go : null, Gi, Ii.compact), Si = "go" === ui.action && (0, Oi.jsxs)(qu.j, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Ui.go,
        children: [Ri("greenvilleGame:tutGo"), vi && (0, Oi.jsx)(km, {
          keyCode: "KeyY"
        })]
      });
      return (0, Oi.jsx)(Km, {
        wide: ei,
        fold: Ii,
        heading: (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: mi
          }), li && (0, Oi.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Uu.e)(Math.min(ui.count, ui.goal)), "/", (0, Uu.e)(ui.goal)]
          })]
        }),
        compactAction: Si,
        body: li && (0, Oi.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Oi.jsx)("span", {
            style: {
              width: `${Math.min(100,100*ui.count/ui.goal)}%`
            }
          })
        }),
        actions: (Si || Gi) && (0, Oi.jsxs)(Oi.Fragment, {
          children: [Si, Gi && (0, Oi.jsx)(Nm, {
            owner: ui.owner,
            skip: Gi,
            showKey: vi
          })]
        })
      })
    }

    function fm(ii) {
      let {
        card: ui,
        controller: Ui,
        wide: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)(), Wi = () => {
        Ui.skip("guide")
      }, mi = ym(), li = rm(Ui, zm(ui), null, Wi, mi.compact);
      return (0, Oi.jsx)(Km, {
        wide: ei,
        fold: mi,
        jobs: !0,
        heading: (0, Oi.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Ri("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Oi.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: ui.places.map((ii => (0, Oi.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Oi.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Oi.jsx)(Qi.c, {
                itemName: He[jm[ii]],
                amount: 0
              })
            }), (0, Oi.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: fe(Ri, ii)
            }), (0, Oi.jsx)(qu.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Ui.goTo(ii)
              },
              children: Ri("greenvilleGame:tutGo")
            })]
          }, ii)))
        }),
        actions: (0, Oi.jsx)(Nm, {
          owner: "guide",
          skip: Wi,
          showKey: li
        })
      })
    }

    function Nm(ii) {
      let {
        owner: ui,
        skip: Ui,
        showKey: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ei.H)();
      return (0, Oi.jsxs)(qu.f, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Ui,
        children: [Ri("guide" === ui ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), ei && (0, Oi.jsx)(km, {
          keyCode: "KeyX"
        })]
      })
    }

    function ym() {
      const ii = (0, Tm.d)(),
        [ui, Ui] = (0, Ri.useState)(!1);
      return {
        phone: ii,
        expanded: ui,
        setExpanded: Ui,
        compact: ii && !ui
      }
    }

    function Km(ii) {
      let {
        wide: ui,
        fold: {
          phone: Ui,
          expanded: ei,
          setExpanded: Ri,
          compact: Wi
        },
        jobs: mi = !1,
        heading: li,
        compactAction: Gi,
        body: Ii,
        actions: vi
      } = ii;
      return (0, Oi.jsxs)(Ru.e, {
        level: 3,
        surface: "hud",
        className: Zi()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: ui,
          Jobs: mi,
          Compact: Wi
        }),
        children: [(0, Oi.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Oi.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Ui && (0, Oi.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": ei,
              ...(0, qW.h)((() => {
                Ri(!ei)
              }), "pointerup"),
              children: [li, (0, Oi.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: ei ? "\u25b4" : "\u25be"
              })]
            }), !Ui && li, Wi && Gi]
          }), !Wi && Ii]
        }), !Wi && vi && (0, Oi.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: vi
        })]
      })
    }

    function cm(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Pm, null), (0, Yi.i)(CR, null);
      const {
        isTouchScreen: Ui
      } = (0, Vi.j)(["isTouchScreen"]), {
        t: ei
      } = (0, Ei.H)(), Ri = ui.getTarget(), Wi = ui.getShownHome();
      return null === Ri && null === Wi ? null : (0, Oi.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Ri && (0, Oi.jsx)(zR, {
          bind: ui.markers.bindMarker(Dm),
          look: "house",
          label: ei(Ri.labelKey),
          extra: Ui && (0, Oi.jsx)(Tu.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Oi.jsx)(Tu.e, {
            name: "flag"
          })
        }), null !== Wi && (0, Oi.jsx)(zR, {
          bind: ui.markers.bindMarker(Zm),
          look: "house",
          label: ei("greenvilleGame:tutMarkHome"),
          children: (0, Oi.jsx)(Tu.e, {
            name: "house"
          })
        })]
      })
    }
    var om = Ui(65815),
      Fm = Ui(65821);
    class xm {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.muffle = Ui, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ii.preloadSounds(["thunderRain"])
      }
      strike(ii, ui, Ui) {
        const ei = this.api.getCameraPosition(),
          Ri = Math.hypot(ei[0] - ii, ei[2] - ui);
        if (Ri > 160) return;
        if ("underground" !== this.muffle()) {
          var Wi;
          const ii = .55 * (1 - .6 * Ri / 160) * (Ui ? .35 : 1);
          null === (Wi = this.flashAnimation) || void 0 === Wi || Wi.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ii,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const mi = setTimeout((() => {
          this.thunders.delete(mi), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Ri / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Ri / 60 * 1e3);
        this.thunders.add(mi)
      }
      dispose() {
        var ii;
        null === (ii = this.flashAnimation) || void 0 === ii || ii.cancel(), this.flash.remove();
        for (const ui of this.thunders) clearTimeout(ui);
        this.thunders.clear()
      }
    }
    const am = {
        rain: {
          style: Fm.d,
          rate: .6
        },
        storm: {
          style: Fm.d,
          rate: 1
        },
        snow: {
          style: {
            ...Fm.f,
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
      Am = "greenvilleWeatherView";
    class Mm {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.name = Ui, this.sound = null, ii.preloadSounds([Ui])
      }
      set(ii, ui) {
        0 === ii ? this.stop() : this.sound ? this.sound.setRelativeVolume(ii).setMuffle(ui) : this.sound = this.api.playSound(this.localPlayerId, this.name, ii, 1, void 0, !0).setMuffle(ui)
      }
      stop() {
        var ii;
        null === (ii = this.sound) || void 0 === ii || ii.stop(), this.sound = null
      }
    }
    class bm {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.publishWeather = Ui, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new xm(ii, ui, (() => this.muffle())), this.rain = new Mm(ii, ui, "rainLoop"), this.roofPatter = new Mm(ii, ui, "rainOnRoofLoop"), ii.prepareSoundMuffle("underground")
      }
      oS(ii) {
        if ("weather" === ii[0]) this.weather = ii[1], this.publishWeather(this.weather);
        else if ("lightning" === ii[0]) {
          var ui, Ui;
          this.lightning.strike(ii[1], ii[2], null !== (ui = null === (Ui = this.precipitation) || void 0 === Ui ? void 0 : Ui.isRoofed()) && void 0 !== ui && ui)
        } else this.inCabin = ii[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ii, ui) {
        this.inSewers = ui;
        const Ui = performance.now(),
          ei = 0 === this.lastMs ? 0 : Math.min(Ui - this.lastMs, 250);
        if (this.lastMs = Ui, this.shown !== this.weather && 0 === this.strength) {
          var Ri, Wi;
          this.shown = this.weather;
          const ii = null === (Ri = am[this.shown]) || void 0 === Ri ? void 0 : Ri.style;
          var mi;
          if (ii && ii !== (null === (Wi = this.precipitation) || void 0 === Wi ? void 0 : Wi.style)) null === (mi = this.precipitation) || void 0 === mi || mi.dispose(), this.precipitation = new om.d(this.api, ii)
        }
        const li = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = li > this.strength ? Math.min(li, this.strength + ei / 2e4) : Math.max(li, this.strength - ei / 2e4);
        const Gi = am[this.shown];
        Gi && this.precipitation.onAfterRender(ii, this.strength * Gi.rate);
        const Ii = (null === Gi || void 0 === Gi ? void 0 : Gi.style) === Fm.d ? this.strength * Gi.rate : 0;
        this.rain.set(.35 * Ii, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Ii : 0, null)
      }
      dispose() {
        var ii;
        null === (ii = this.precipitation) || void 0 === ii || ii.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Jm = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      wm = {
        clear: Jm,
        rain: {
          ...Jm,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Jm,
          deliveryGold: 1.5
        },
        snow: {
          ...Jm,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Jm,
          smugglerPrice: .75
        }
      },
      Bm = {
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

    function pm(ii) {
      let {
        controller: ui
      } = ii;
      (0, Yi.i)(Am, null);
      const {
        t: Ui
      } = (0, Ei.H)(), ei = ui ? ui.getWeather() : "clear";
      if ("clear" === ei) return null;
      const {
        modifier: Ri,
        icon: Wi,
        nameKey: mi,
        perkKey: li,
        perk: Gi
      } = Bm[ei], Ii = Ui(li, {
        percent: Math.round(100 * Math.abs(wm[ei][Gi] - 1))
      });
      return (0, Oi.jsx)(Xi.g, {
        placement: "statBars",
        children: (0, Oi.jsxs)("div", {
          className: Zi()("GreenvilleWeatherChip", Ri),
          role: "img",
          "aria-label": `${Ui(mi)}: ${Ii}`,
          children: [(0, Oi.jsx)(Tu.e, {
            name: Wi,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Oi.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: Ii
          })]
        })
      })
    }
    const Lm = function(ii, ui, Ui, ei) {
      let vi, {
        localPlayerId: Di
      } = ei;
      const Zi = new xe((ii => {
          Wi.h.dS(Fe, ii)
        })),
        Xi = new Pi((ii => {
          Wi.h.dS(Si, ii)
        }), Zi.holdFor),
        Qi = {
          onGain: () => {
            vi.playSound(Di, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ii, ui) => {
            vi.playSound(Di, "pickUp", .3, 1 + .5 * ii / Math.max(1, ui - 1))
          }
        },
        zi = [],
        Yi = {
          open: ii => {
            for (const ui of zi) ui !== ii && ui.onMenuClosed();
            (0, Gi.w)()
          },
          close: Gi.i,
          dismiss: Gi.m
        },
        di = new TU((ii => {
          Wi.h.dS(OU, ii)
        }), Yi, ((ii, ui) => {
          vi.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ii,
            greenvilleOreSellRequestId: ui
          })
        })),
        si = new tu((ii => {
          Wi.h.dS(su, ii)
        }), Yi, ((ii, ui) => {
          vi.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ii,
            greenvilleDemolitionPickRequestId: ui
          })
        })),
        Oi = new Au((ii => {
          Wi.h.dS(xu, ii)
        }), Yi, ((ii, ui) => {
          vi.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ii,
            greenvilleGaragePickRequestId: ui
          })
        })),
        ti = new Ce((ii => {
          Wi.h.dS(Be, ii)
        })),
        Ti = new De((ii => {
          Wi.h.dS(Se, ii)
        }), (ii => {
          Wi.h.dS(Pe, ii)
        })),
        qi = new UW(function(ii) {
          return "profIsland" === ii ? jW : kW
        }(Ui), (ii => {
          Wi.h.dS(LR, ii)
        }), (ii => {
          Wi.h.dS(CR, ii)
        }), (ii => {
          Wi.h.dS(iW, ii)
        })),
        gi = new TR((ii => {
          Wi.h.dS(OR, ii)
        }), Yi, qi);
      let ri = null,
        ki = null,
        ji = null,
        ni = null;
      const Vi = new uU((ii => {
          Wi.h.dS(Cu, ii)
        }), (ii => {
          Wi.h.dS(iU, ii)
        }), Yi, (ii => {
          vi.sendMessageToServer("greenvilleLumberAction", ii)
        })),
        Hi = new aU((ii => {
          Wi.h.dS(oU, ii)
        }), (ii => {
          Wi.h.dS(FU, ii)
        }), Yi, (ii => {
          vi.sendMessageToServer("greenvilleFarmAction", ii)
        })),
        Ei = new cW((ii => {
          Wi.h.dS(yW, ii)
        }), Yi, ((ii, ui, Ui) => {
          vi.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ii,
            smugglerSlot: ui,
            greenvilleSmuggleRequestId: Ui
          })
        }), (() => {
          (0, mi.b)(vi, Di)
        }));
      zi.push(di, si, Oi, Vi, Hi, Ei, gi);
      let fi = null,
        Ni = null,
        yi = null;
      return {
        onCreate: ii => {
          vi = ii, qi.start(ii), ri = new sR(ti), ki = new PR(ii, ti), ni = Ui ? null : new bm(ii, Di, (ii => {
            Wi.h.dS(Am, ii)
          })), ji = new Ym(new Ii.c(dR, "greenvilleGame:marketDistance"), (ii => {
            Wi.h.dS(Pm, ii)
          }), (ui => {
            ii.sendMessageToServer("greenvilleTutorialAction", ui)
          }), Zi.celebrate, qi), fi = (0, Gi.J)((0, Ri.createElement)(Ri.Fragment, null, (0, Ri.createElement)(mm, {
            controller: Ti,
            nav: qi
          }), (0, Ri.createElement)(Li, {
            controller: Xi
          }), (0, Ri.createElement)(be, {
            controller: Zi
          }), (0, Ri.createElement)(XR, {
            market: ti,
            markers: ri
          }), (0, Ri.createElement)(cm, {
            controller: ji
          }), (0, Ri.createElement)(Om, {
            controller: ji
          }), (0, Ri.createElement)(UR, {
            controller: ti
          }), (0, Ri.createElement)(Hm, {
            controller: ji
          }), (0, Ri.createElement)(HW, {
            controller: Ti
          }), (0, Ri.createElement)(pm, {
            controller: ni
          }), (0, Ri.createElement)(Ne, {
            controller: Ti
          }, (0, Ri.createElement)(Vm), (0, Ri.createElement)(hW, {
            controller: qi,
            onOpen: gi.open
          }), (0, Ri.createElement)(Pu, {
            sounds: Qi
          }), (0, Ri.createElement)(ve, {
            controller: Hi
          }), (0, Ri.createElement)(RR, {
            controller: ti
          }), (0, Ri.createElement)(sU, {
            controller: Vi
          })), (0, Ri.createElement)(fW, {
            controller: Ti
          })), {
            content: (0, Ri.createElement)(Ri.Fragment, null, (0, Ri.createElement)(rU, {
              controller: di
            }), (0, Ri.createElement)(Fu, {
              controller: si
            }), (0, Ri.createElement)(Ju, {
              controller: Oi
            }), (0, Ri.createElement)(dU, {
              controller: Vi
            }), (0, Ri.createElement)(Ge, {
              controller: Hi
            }), (0, Ri.createElement)(wW, {
              controller: Ei
            }), (0, Ri.createElement)(tW, {
              controller: gi,
              nav: qi
            })),
            onClose: () => {
              for (const ii of zi) ii.onMenuClosed()
            }
          }), Ni = (0, Gi.D)(gi.open), yi = (0, li.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: gi.open
          })
        },
        onClose: () => {
          var ii;
          fi(), Ni(), yi(), qi.dispose(), Zi.dispose(), Xi.dispose(), di.dropPresses(), si.dropPresses(), Oi.dropPresses(), ri.waypoints.dispose(), ki.dispose(), Vi.dropPresses(), Hi.dropPresses(), ji.dispose(), Ei.dropPresses(), null === (ii = ni) || void 0 === ii || ii.dispose()
        },
        onAfterRender: (ii, ui) => {
          var Ui;
          const ei = vi.getPositionView(Di);
          ri.frame(ui, ei), ki.frame(), ji.frame(ui, ei), qi.frame(ui, ei, vi.isLocalPlayerInVehicle()), null === (Ui = ni) || void 0 === Ui || Ui.frame(ui.cameraPosition, qi.isInSewers())
        },
        onReceivedMessageFromServer: (ii, ui) => {
          "greenvilleBackpack" === ii ? Xi.oS(ui) : "greenvilleOreBuyer" === ii ? di.oS(ui) : "greenvilleLumberMill" === ii ? Vi.oS(ui) : "greenvilleDemolition" === ii ? si.oS(ui) : "greenvilleGarage" === ii ? Oi.oS(ui) : "greenvilleFarmBoard" === ii ? Hi.oS(ui) : "greenvilleSmuggler" === ii ? Ei.oS(ui) : "greenvilleMarket" === ii ? ti.oS(ui) : "greenvilleHud" === ii ? Ti.oS(ui) : "greenvilleLevelUp" === ii ? Zi.oS(ui) : "greenvillePlots" === ii ? qi.oS(ui) : "greenvilleMapMarkers" === ii ? qi.receiveMarkers(ui) : "greenvilleTutorial" === ii ? ji.oS(ui) : "greenvilleWeather" === ii && ni.oS(ui)
        }
      }
    }
  },
  65245: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      e: () => li,
      f: () => Ri
    });
    const ei = 1 / .6;

    function Ri(ii, ui, Ui) {
      return {
        at: ii,
        colours: [ui, Ui],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Wi = {
      kind: "smokePuff"
    };

    function mi(ii) {
      const [
        [ui, Ui, ei],
        [Ri, Wi, mi]
      ] = ii.colours, [li, Gi] = "number" === typeof ii.alpha ? [ii.alpha, ii.alpha] : ii.alpha, Ii = {
        minColor: [ui, Ui, ei, li],
        maxColor: [Ri, Wi, mi, Gi]
      }, vi = [{
        timeFraction: 0,
        ...Ii
      }];
      return ii.hold && vi.push({
        timeFraction: ii.hold,
        ...Ii
      }), vi.push({
        timeFraction: 1,
        minColor: [ui, Ui, ei, 0],
        maxColor: [Ri, Wi, mi, 0]
      }), vi
    }
    class li {
      constructor(ii, ui, Ui) {
        this.style = ii, this.capacity = ui, this.half = Ui, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ii, ui, Ui) {
        var ei;
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ui === this.lastFrame) return !1;
        if (this.lastFrame = Ui, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
        return Wi && (Wi.moveTo(ui, this.half), Wi.emit(Ri)), !0
      }
      make(ii, ui, Ui) {
        if (Ui - this.failedFrame < this.retryFrames && Ui >= this.failedFrame) return null;
        const Ri = ii.createParticles(function(ii, ui) {
          var Ui, Ri;
          return {
            texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
            capacity: ui,
            minLifeTime: ii.life[0] / ei,
            maxLifeTime: ii.life[1] / ei,
            minEmitPower: ii.power[0] * ei,
            maxEmitPower: ii.power[1] * ei,
            minSize: ii.size[0],
            maxSize: ii.size[1],
            emitRate: 0,
            gravity: [0, ii.lift * ei * ei, 0],
            dir1: [-ii.spread, 1, -ii.spread],
            dir2: [ii.spread, 1, ii.spread],
            colorGradients: ii.ramp ? (Ri = ii.ramp, Ri.map((ii => {
              let {
                at: ui,
                colours: [
                  [Ui, ei, Ri],
                  [Wi, mi, li]
                ],
                alpha: Gi
              } = ii;
              return {
                timeFraction: ui,
                minColor: [Ui, ei, Ri, Gi],
                maxColor: [Wi, mi, li, Gi]
              }
            }))) : mi(ii),
            blendMode: ii.blendMode,
            shrinkFrom: ii.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ui,
          half: this.half
        });
        return Ri.isLive() ? (this.retryFrames = 0, this.particles = Ri, Ri) : (Ri.dispose(), this.failedFrame = Ui, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65815: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(121);
    class Ri {
      constructor(ii, ui) {
        this.api = ii, this.style = ui, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, ei.isMobile)() ? ui.touch : ui.desktop;
        const {
          half: Ui,
          low: Ri,
          high: Wi
        } = ui.box;
        this.boxHalfExtents = [Ui, (Wi - Ri) / 2, Ui]
      }
      onAfterRender(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ui = performance.now(),
          ei = 0 === this.lastMs ? 0 : Math.min(Ui - this.lastMs, 250) / 1e3;
        this.lastMs = Ui;
        const {
          half: Ri,
          low: Wi,
          high: mi
        } = this.style.box, li = Math.hypot(ii[0] - this.last[0], ii[1] - this.last[1], ii[2] - this.last[2]) > Ri;
        if (this.last[0] = ii[0], this.last[1] = ii[1], this.last[2] = ii[2], li && this.dispose(), (li || Ui >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ui + 250, this.roofed = this.hasRoof(ii)), !this.api.particlesEnabled()) return void this.dispose();
        const Gi = this.tier.perS * ui;
        if (this.roofed || Gi <= 0) return void(this.budget = 0);
        const Ii = this.at;
        let vi;
        Ii[0] = ii[0], Ii[1] = ii[1] + (Wi + mi) / 2, Ii[2] = ii[2], this.system ? (this.budget = Math.min(this.budget + Gi * ei, Gi / 4), vi = Math.floor(this.budget), this.budget -= vi) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Ii,
          half: this.boxHalfExtents
        }), vi = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), vi > 0 && (this.system.moveTo(Ii, this.boxHalfExtents), this.system.emit(vi))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ii;
        null === (ii = this.system) || void 0 === ii || ii.dispose(), this.system = null
      }
      hasRoof(ii) {
        let [ui, Ui, ei] = ii;
        const Ri = Math.floor(ui),
          Wi = Math.floor(ei);
        let mi = 0;
        for (let li = Math.floor(Ui) + 1; li <= Math.floor(Ui) + this.style.box.high; li++)
          if (mi = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Ri, li, Wi)) ? mi + 1 : 0, mi >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65757: (ii, ui, Ui) => {
    function ei(ii) {
      return document.querySelector(`.HotBar [data-inven-idx="${ii}"]`)
    }
    Ui.d(ui, {
      d: () => ei
    })
  },
  65821: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      f: () => Gi
    });
    var ei = Ui(3983),
      Ri = Ui(65245);

    function Wi(ii, ui, Ui, ei) {
      let [Ri, Wi, mi] = ii;
      return [{
        timeFraction: 0,
        minColor: [Ri, Wi, mi, 0]
      }, {
        timeFraction: Ui,
        minColor: [Ri, Wi, mi, ui]
      }, {
        timeFraction: ei,
        minColor: [Ri, Wi, mi, ui]
      }, {
        timeFraction: 1,
        minColor: [Ri, Wi, mi, 0]
      }]
    }
    const mi = [8, 12],
      li = .3,
      Gi = {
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
          minLifeTime: mi[0] / Ri.c,
          maxLifeTime: mi[1] / Ri.c,
          minEmitPower: 1.1 * Ri.c * .8,
          maxEmitPower: 1.1 * Ri.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [li, -1, li],
          colorGradients: Wi([245, 250, 255], .9, .12, .85),
          blendMode: ei.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Ii = [.9, 1.2],
      vi = [.04, .1],
      Si = {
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
          minLifeTime: Ii[0] / Ri.c,
          maxLifeTime: Ii[1] / Ri.c,
          minEmitPower: 14 * Ri.c * .9,
          maxEmitPower: 14 * Ri.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [vi[0], -1, vi[0]],
          dir2: [vi[1], -1, vi[1]],
          colorGradients: Wi([190, 210, 235], .6, .08, .9),
          blendMode: ei.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65464: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      d: () => li,
      f: () => mi
    });
    var ei = Ui(1155);
    const Ri = "(max-height: 420px), (max-width: 650px)";

    function Wi() {
      return (0, ei.e)(Ri)
    }

    function mi(ii) {
      return (0, ei.g)(Ri, ii)
    }

    function li() {
      return (0, ei.f)(Ri)
    }
  },
  65478: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      c: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii) {
      let ui = ei.get(ii);
      return ui || (ui = {
        hidden: ii.hidden,
        x: NaN,
        y: NaN
      }, ei.set(ii, ui)), ui
    }

    function Wi(ii, ui) {
      const Ui = Ri(ii);
      Ui.hidden !== ui && (Ui.hidden = ui, ii.hidden = ui)
    }

    function mi(ii, ui, Ui) {
      const ei = Ri(ii);
      ei.x === ui && ei.y === Ui || (ei.x = ui, ei.y = Ui, ii.style.translate = `${ui}vw ${Ui}vh`)
    }
  },
  43237: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => mi
    });
    var ei = Ui(10003);
    const Ri = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Wi = [150, 150, 150],
      mi = -2147483648;
    class li {
      constructor(ii) {
        this.averages = ii, this.byId = new Map
      }
      get(ii) {
        var ui, Ui, mi, li, Gi;
        const Ii = this.byId.get(ii);
        if (void 0 !== Ii) return Ii;
        const vi = null !== (ui = null === (Ui = ei.n[ii]) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : "",
          Si = vi.split("|")[0],
          Pi = null !== (mi = this.averages[vi]) && void 0 !== mi ? mi : this.averages[Si],
          Di = null !== (li = null !== (Gi = null === Pi || void 0 === Pi ? void 0 : Pi[0]) && void 0 !== Gi ? Gi : Ri[Si]) && void 0 !== li ? li : 0 === (null === Pi || void 0 === Pi ? void 0 : Pi.length) ? null : Wi;
        return this.byId.set(ii, Di), Di
      }
      getDrawnIds() {
        const ii = new Uint8Array(65536);
        for (let ui = 1; ui < 65536; ui++) void 0 !== ei.n[ui] && null !== this.get(ui) && (ii[ui] = 1);
        return ii
      }
      drawPixel(ii, ui, Ui, ei, Ri, Wi) {
        const li = function(ii, ui, Ui) {
            const ei = ii - ui + (ii - Ui);
            return Math.max(.65, Math.min(1.2, .97 + .055 * ei))
          }(ei, Ri === mi ? ei : Ri, Wi === mi ? ei : Wi),
          Gi = this.get(Ui);
        ii[ui] = Gi[0] * li, ii[ui + 1] = Gi[1] * li, ii[ui + 2] = Gi[2] * li, ii[ui + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);