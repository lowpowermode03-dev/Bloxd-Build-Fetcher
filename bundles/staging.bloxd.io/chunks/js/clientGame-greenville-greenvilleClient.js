export const id = 22;
export const ids = [22];
export const modules = {
  42459: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => St,
      j: () => Nt
    });
    var kt = Bt(69);

    function St(tt) {
      return Lt(tt, Yt)
    }

    function Nt(tt) {
      return Lt(tt, Dt)
    }

    function gt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Lt(tt, rt) {
      const [, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        if (0 === tt) return;
        const kt = window.setInterval((() => {
          const kt = rt(tt);
          Bt((rt => (null === rt || void 0 === rt ? void 0 : rt.endsAt) === tt && rt.value === kt ? rt : {
            endsAt: tt,
            value: kt
          }))
        }), 250);
        return () => {
          window.clearInterval(kt)
        }
      }), [tt, rt]), rt(tt)
    }

    function Yt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Dt(tt) {
      return Math.max(0, Math.ceil(Yt(tt)))
    }
  },
  42495: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    const kt = [{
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

    function St(tt, rt, Bt) {
      const St = Math.abs(tt - rt),
        Nt = Date.now() - Bt;
      for (const gt of kt)
        if (tt < gt.maxDist) return St >= gt.hardUpdateDist || Nt > gt.timeBetweenSoftChecks && St >= gt.softUpdateDist;
      return !1
    }
  },
  43338: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(43347);
    async function St() {
      const {
        averageColors: tt
      } = await Bt.e(9).then((() => Bt(39609)));
      return new kt.d(tt)
    }
  },
  65580: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(42495),
      St = Bt(1452),
      Nt = Bt(1503),
      gt = Bt(65358),
      Lt = Bt(65587);
    class Yt {
      constructor(tt, rt) {
        var Bt;
        this.classes = tt, this.distanceKey = rt, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.nM = !1, this.jK = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.jK), null === (Bt = window.visualViewport) || void 0 === Bt || Bt.addEventListener("resize", this.jK)
      }
      bindMarker(tt) {
        const rt = this.refs.get(tt);
        if (rt) return rt;
        const Bt = rt => {
          var kt;
          null === (kt = this.markers.get(tt)) || void 0 === kt || kt.stopObserving(), this.markers.delete(tt), rt && !this.nM ? (this.markers.set(tt, this.mount(rt)), this.refs.set(tt, Bt)) : this.refs.delete(tt)
        };
        return this.refs.set(tt, Bt), Bt
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(tt) {
        this.render = tt
      }
      update(tt, rt, Bt, kt, St) {
        const Nt = this.markers.get(tt);
        Nt && (Nt.target ??= [0, 0, 0], Nt.target[0] = rt, Nt.target[1] = Bt, Nt.target[2] = kt, this.place(Nt), this.yk(Nt, St && Math.hypot(rt - St[0], Bt - St[1], kt - St[2])))
      }
      toggleClass(tt, rt, Bt) {
        var kt;
        null === (kt = this.markers.get(tt)) || void 0 === kt || kt.root.classList.toggle(rt, Bt)
      }
      dispose() {
        var tt;
        this.nM = !0, window.removeEventListener("resize", this.jK), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", this.jK);
        for (const rt of this.markers.values()) rt.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(tt) {
        const {
          render: rt,
          viewport: Bt
        } = this;
        if (!rt || !tt.target) return;
        const kt = (50 - rt.screenBandPct.y) / 100 * Bt.height,
          St = {
            x: tt.halfSize.width + 8,
            top: tt.halfSize.height + 8,
            bottom: tt.halfSize.height + tt.labelsBelow + kt
          },
          Nt = rt.projectWorldPosToViewport(tt.target),
          Yt = null !== Nt && void 0 !== Nt ? Nt : rt.projectWorldPosToScreenPos(tt.target),
          Dt = (0, Lt.e)({
            x: Yt.x,
            y: Yt.y,
            text: Nt
          }, St, Bt);
        (0, gt.c)(tt.root, Math.round(100 * Dt.x) / 100, Math.round(100 * Dt.y) / 100)
      }
      yk(tt, rt) {
        if (null === rt) return void(null !== tt.metres && (tt.metres = null, tt.distance.textContent = ""));
        const Bt = Date.now();
        (null === tt.metres || (0, kt.b)(rt, tt.metres, tt.metresShownAt)) && (tt.metres = Math.round(rt), tt.metresShownAt = Bt, tt.distance.textContent = (0, St.w)(Nt.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(tt.metres)
        }))
      }
      mount(tt) {
        const rt = {
            root: tt,
            distance: tt.querySelector(`.${this.classes.distance}`),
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
          Bt = tt.querySelector(`.${this.classes.labels}`),
          kt = new ResizeObserver((() => {
            rt.halfSize = {
              width: Math.max(tt.offsetWidth, Bt.offsetWidth) / 2,
              height: tt.offsetHeight / 2
            }, rt.labelsBelow = Bt.offsetTop + Bt.offsetHeight - tt.offsetHeight, this.place(rt)
          }));
        return kt.observe(tt, {
          box: "border-box"
        }), kt.observe(Bt, {
          box: "border-box"
        }), rt.stopObserving = () => {
          kt.disconnect()
        }, rt
      }
    }
  },
  65157: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => gt,
      j: () => Lt,
      m: () => Dt,
      o: () => xt,
      q: () => nt,
      r: () => dt
    });
    const kt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      St = [0, 1, 2, 0, 2, 3],
      Nt = [4, 5];

    function gt(tt, rt, Bt, kt, St) {
      for (let gt = 0; gt < 6; gt++) Nt.includes(gt) === St && Ut(tt, rt, Bt, kt, gt)
    }

    function Lt(tt, rt, Bt, kt) {
      for (let St = 0; St < 6; St++) Ut(tt, rt, Bt, kt, St)
    }

    function Yt(tt, rt, Bt, kt, St) {
      for (let Nt = 0; Nt < 3; Nt++) {
        const [gt, Yt] = [(Nt + 1) % 3, (Nt + 2) % 3];
        for (const Dt of [-1, 1])
          for (const dt of [-1, 1]) {
            const xt = [Bt[0], Bt[1], Bt[2]];
            xt[gt] += Dt * kt[gt] / 2, xt[Yt] += dt * kt[Yt] / 2;
            const nt = [St, St, St];
            nt[Nt] = kt[Nt] + St, Lt(tt, rt, xt, nt)
          }
      }
    }

    function Dt(tt, rt, Bt, Nt, gt) {
      for (let Lt = 0; Lt < 6; Lt++)
        for (const Yt of [0, 1]) {
          const [Dt, dt, xt] = [Yt + 2, Yt + 1, (Yt + 3) % 4], nt = tt.length / 3;
          for (const [rt, St] of [
              [Yt, dt],
              [Dt, dt],
              [Dt, xt],
              [Yt, xt]
            ])
            for (let Yt = 0; Yt < 3; Yt++) {
              const Dt = kt[3 * (4 * Lt + rt) + Yt],
                dt = kt[3 * (4 * Lt + St) + Yt];
              tt.push((Dt + (dt - Dt) * gt) * Nt / 2 + Bt[Yt])
            }
          for (const tt of St) rt.push(nt + tt)
        }
    }

    function dt(tt, rt, Bt) {
      const kt = [rt[0] - tt[0], rt[1] - tt[1], rt[2] - tt[2]],
        St = [(tt[0] + rt[0]) / 2, (tt[1] + rt[1]) / 2, (tt[2] + rt[2]) / 2],
        Nt = [];
      for (let gt = 0; gt < 3; gt++) {
        const Lt = (gt + 1) % 3,
          Yt = (gt + 2) % 3;
        for (const Dt of [tt[Lt], rt[Lt]])
          for (const dt of [tt[Yt], rt[Yt]]) {
            const tt = [0, 0, 0],
              rt = [Bt, Bt, Bt];
            tt[gt] = St[gt], rt[gt] = kt[gt] + Bt, tt[Lt] = Dt, tt[Yt] = dt, Nt.push([tt, rt])
          }
      }
      return Nt
    }

    function xt(tt, rt, Bt) {
      const kt = rt[0][0],
        St = [],
        Nt = [];
      for (const [gt, Yt] of rt) Lt(St, Nt, [gt[0] - kt[0], gt[1] - kt[1], gt[2] - kt[2]], Yt);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function nt(tt, rt, Bt, kt) {
      const St = [],
        Nt = [];
      for (const [gt, Yt, Dt, dt, xt, nt] of rt) Lt(St, Nt, [dt + .5, xt + .5, nt + .5], [gt, Yt, Dt]);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function Ut(tt, rt, Bt, Nt, gt) {
      let [Lt, Yt, Dt] = Bt, [dt, xt, nt] = Nt;
      const Ut = tt.length / 3;
      for (let St = 4 * gt; St < 4 * gt + 4; St++) tt.push(kt[3 * St] * dt / 2 + Lt, kt[3 * St + 1] * xt / 2 + Yt, kt[3 * St + 2] * nt / 2 + Dt);
      for (const kt of St) rt.push(Ut + kt)
    }
  },
  65343: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Lt
    });
    var kt = Bt(155),
      St = Bt(39372),
      Nt = Bt(6439);

    function gt(tt) {
      const rt = (0, Nt.b)(tt);
      return (0, kt.Cb)(tt, void 0 === rt ? void 0 : (0, St.displayNameOf)(rt))
    }

    function Lt(tt, rt) {
      return tt(gt(rt))
    }
  },
  65593: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Gg
    });
    const kt = ["market", "demolition", "mining", "woodcutting", "farming"];
    var St = Bt(69),
      Nt = Bt(19),
      gt = Bt(65596),
      Lt = Bt(4461),
      Yt = Bt(4453),
      Dt = Bt(65580),
      dt = Bt(4688);
    const xt = "greenvilleBackpackView";
    class nt {
      constructor(tt, rt) {
        this.Fx = tt, this.onCentredBurst = rt, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      rn(tt) {
        if ("hide" === tt[0]) this.view = null;
        else if ("show" === tt[0]) {
          var rt, Bt;
          const [, kt, St, Nt, gt] = tt;
          this.view = {
            bag: kt,
            capacity: St,
            shardsPerItem: Nt,
            pile: gt.flatMap((tt => {
              let [rt, Bt] = tt;
              return Array(Bt).fill(rt)
            })),
            total: gt.reduce(((tt, rt) => {
              let [, Bt] = rt;
              return tt + Bt
            }), 0),
            contents: gt,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (rt = null === (Bt = this.view) || void 0 === Bt ? void 0 : Bt.unload) && void 0 !== rt ? rt : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${tt[0]} with no backpack shown`);
          if ("unload" === tt[0]) {
            const rt = this.view.total >= this.view.capacity && !(0, dt.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: tt[1],
                bursting: rt
              }
            }, rt && this.startBurst()
          } else {
            var kt, St;
            const rt = tt[1],
              Bt = this.view.contents.find((tt => {
                let [Bt] = tt;
                return Bt === rt
              })),
              Nt = this.view.contents.filter((tt => {
                let [Bt] = tt;
                return Bt !== rt
              })),
              gt = null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== kt ? kt : 0,
              Lt = null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt[2]) && void 0 !== St ? St : 0;
            "shard" === tt[0] ? this.view = {
              ...this.view,
              contents: [...Nt, [rt, gt, Lt + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Nt, [rt, gt + 1, 0]],
              pile: [...this.view.pile, rt],
              arrival: {
                item: rt,
                token: ++this.arrivalToken,
                fromShards: Lt > 0
              }
            }
          }
        }
        this.Fx(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var tt;
          this.burstTimer = null;
          const rt = null === (tt = this.view) || void 0 === tt ? void 0 : tt.unload;
          rt && (this.view = {
            ...this.view,
            unload: {
              ...rt,
              bursting: !1
            }
          }, this.Fx(this.view))
        }), 900)
      }
    }
    var Ut = Bt(1313),
      Mt = Bt.n(Ut),
      it = Bt(42447),
      Wt = Bt(2755),
      ft = Bt(5548),
      Kt = Bt(1895);
    const Zt = Bt.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Xt = Bt.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Qt = Bt(1338);
    const wt = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Zt,
          front: Xt
        }
      },
      ht = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Ot = (0, St.forwardRef)((function(tt, rt) {
        let {
          bag: Bt,
          contents: kt,
          pile: St,
          capacity: Nt,
          full: gt,
          children: Lt
        } = tt;
        const Yt = wt[Bt];
        return (0, Qt.jsxs)("div", {
          ref: rt,
          className: Mt()("GreenvilleBackpackBag", Yt.className, {
            Full: gt
          }),
          children: [Lt, (0, Qt.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Yt.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Bt && (0, Qt.jsx)(Pt, {
            contents: kt,
            capacity: Nt
          }), "basket" === Bt && (0, Qt.jsx)(ct, {
            pile: St
          }), null !== Yt.front && (0, Qt.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Yt.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function jt() {
      for (const {
          back: tt,
          front: rt
        }
        of Object.values(wt))
        for (const Bt of null === rt ? [tt] : [tt, rt]) {
          const tt = new Image;
          tt.src = Bt, tt.decode().catch((tt => {
            console.error("[greenville] bag art failed to load", Bt, tt)
          }))
        }
    }

    function Pt(tt) {
      let {
        contents: rt,
        capacity: Bt
      } = tt;
      const kt = [...rt].sort(((tt, rt) => {
        let [Bt] = tt, [kt] = rt;
        return Bt.localeCompare(kt)
      }));
      let St = 0;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: kt.map((tt => {
          let [rt, kt] = tt;
          const Nt = Math.min(1 - St, kt / Bt),
            gt = (0, Qt.jsx)(bt, {
              item: rt,
              below: St,
              share: Nt
            }, rt);
          return St += Nt, gt
        }))
      })
    }

    function ct(tt) {
      let {
        pile: rt
      } = tt;
      return (0, Qt.jsx)(Qt.Fragment, {
        children: rt.map(((tt, rt) => {
          const [Bt, kt, St] = ht[rt];
          return (0, Qt.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Bt}%`,
              top: `${kt}%`,
              rotate: `${St}deg`
            },
            children: (0, Qt.jsx)(Wt.e, {
              itemName: tt,
              amount: 0
            })
          }, rt)
        }))
      })
    }
    const bt = (0, St.memo)((function(tt) {
      let {
        item: rt,
        below: Bt,
        share: kt
      } = tt;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Bt})`,
          height: `calc(var(--rise) * ${kt} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((tt, Bt) => (0, Qt.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Qt.jsx)(Wt.e, {
            itemName: rt,
            amount: 0
          })
        }, Bt)))
      })
    }));
    var mt = Bt(91),
      yt = Bt(13),
      Ft = Bt(2534),
      pt = Bt(1452);
    const st = [{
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

    function Ct(tt, rt) {
      const Bt = tt.getBoundingClientRect(),
        kt = rt.left + rt.width / 2 - (Bt.left + Bt.width / 2);
      return tt.animate([{
        transform: `translate(${kt}px, ${rt.bottom-Bt.bottom}px) scale(${rt.width/Bt.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Vt(tt) {
      let {
        view: rt,
        bursting: Bt,
        leaving: kt,
        bagRef: Nt,
        cornerBag: gt,
        leftFrom: Lt
      } = tt;
      const {
        t: Yt
      } = (0, pt.B)(), {
        isTouchScreen: Dt
      } = (0, yt.j)(["isTouchScreen"]), xt = (0, St.useRef)(null), nt = (0, St.useRef)(Bt).current;
      return (0, St.useLayoutEffect)((() => {
        const tt = xt.current,
          rt = nt || (0, dt.d)() ? null : Ct(tt, gt.current.getBoundingClientRect());
        return () => {
          Lt.current = tt.getBoundingClientRect(), null === rt || void 0 === rt || rt.cancel()
        }
      }), [nt, gt, Lt]), (0, St.useLayoutEffect)((() => {
        if (!Bt || (0, dt.d)()) return;
        const tt = Nt.current.animate(st, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          tt.cancel()
        }
      }), [Bt, Nt]), (0, mt.createPortal)((0, Qt.jsxs)("div", {
        className: Mt()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === rt.bag,
          Bursting: Bt,
          Leaving: kt
        }),
        role: "status",
        children: [(0, Qt.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Yt("basket" === rt.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Qt.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Qt.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Qt.jsx)("div", {
            ref: xt,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Qt.jsx)(Ot, {
              ref: Nt,
              bag: rt.bag,
              contents: rt.contents,
              pile: rt.pile,
              capacity: rt.capacity,
              full: !Bt
            })
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === rt.bag && Yt("greenvilleGame:basketReturnClerk"), "rucksack" === rt.bag && Dt && Yt("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === rt.bag && !Dt && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)(Ft.c, {
              noaAction: "SpecialAction2"
            }), Yt("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Tt = Bt(2571),
      ut = Bt(65604);
    const Jt = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let At = 1;

    function qt(tt) {
      let {
        x: rt,
        y: Bt
      } = tt;
      return {
        x: Math.min(Math.max(rt, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Bt, 32), window.innerHeight - 32)
      }
    }

    function zt(tt) {
      let {
        unload: rt,
        from: Bt
      } = tt;
      const kt = (0, ft.e)(),
        [Nt, gt] = (0, St.useState)([]),
        [Lt, Yt] = (0, St.useState)([]),
        Dt = (0, St.useRef)(null),
        xt = (0, St.useRef)(null === rt || void 0 === rt ? void 0 : rt.token);
      (0, St.useLayoutEffect)((() => {
        if (null !== rt && rt.token !== xt.current && (xt.current = rt.token, !kt && !(0, dt.d)())) {
          const tt = function(tt, rt) {
            const Bt = Math.max(1, Math.min(4, Math.floor(14 / tt.items.length))),
              kt = [];
            for (const [Nt, gt] of tt.items) {
              const tt = Math.min(gt, Bt);
              for (let rt = 0; rt < tt; rt++) kt.push({
                item: Nt,
                gain: rt === tt - 1 ? gt : null
              })
            }
            const St = {
              x: rt.left + rt.width / 2,
              y: rt.top + .55 * rt.height
            };
            return kt.map(((tt, Bt) => {
              let {
                item: Nt,
                gain: gt
              } = tt;
              const Lt = (240 * (Bt + .5) / kt.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Yt = rt.height * (.6 + .35 * Math.random());
              return {
                id: At++,
                item: Nt,
                order: Bt,
                from: St,
                burstTo: qt({
                  x: St.x + Math.cos(Lt) * Yt,
                  y: St.y + Math.sin(Lt) * Yt
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: gt
              }
            }))
          }(rt, Bt.current.getBoundingClientRect());
          gt((rt => [...rt, ...tt]))
        }
      }), [rt]), (0, St.useEffect)((() => () => {
        var tt;
        null === (tt = Dt.current) || void 0 === tt || tt.cancel()
      }), []);
      const nt = (0, St.useCallback)(((tt, rt) => {
          var Bt;
          null !== rt && void 0 !== rt && rt.slot && (null === (Bt = Dt.current) || void 0 === Bt || Bt.cancel(), Dt.current = rt.element.animate(Jt, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== rt && null !== tt.gain) {
            const Bt = rt.element.getBoundingClientRect(),
              kt = {
                id: tt.id,
                item: tt.item,
                count: tt.gain,
                at: {
                  x: Bt.left + Bt.width / 2,
                  y: Bt.top
                }
              };
            Yt((tt => [...tt, kt]))
          }
          gt((rt => rt.filter((rt => rt.id !== tt.id))))
        }), []),
        Ut = (0, St.useCallback)((tt => {
          Yt((rt => rt.filter((rt => rt.id !== tt))))
        }), []);
      return (0, mt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
        children: [Nt.map((tt => (0, Qt.jsx)(ot, {
          flight: tt,
          onLanded: nt
        }, tt.id))), Lt.map((tt => (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: tt.at.x,
            top: tt.at.y
          },
          onAnimationEnd: () => {
            Ut(tt.id)
          },
          children: ["+", tt.count, (0, Qt.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Qt.jsx)(Wt.e, {
              itemName: tt.item,
              amount: 0
            })
          })]
        }, tt.id)))]
      }), document.body)
    }

    function lt(tt, rt, Bt) {
      let {
        x: kt,
        y: St
      } = tt;
      return `translate(${kt}px, ${St}px) scale(${rt}) rotate(${Bt}deg)`
    }

    function ot(tt) {
      let {
        flight: rt,
        onLanded: Bt
      } = tt;
      const kt = (0, St.useRef)(null);
      return (0, St.useEffect)((() => {
        const {
          from: tt,
          burstTo: St,
          spinDeg: Nt,
          order: gt
        } = rt, Lt = kt.current, Yt = Lt.animate([{
          transform: lt(tt, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: lt(St, 1.3, Nt),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * gt,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Dt = null;
        return Yt.onfinish = () => {
          const tt = function(tt) {
            const rt = Tt.gameBridge.latest("hotbar").items.findIndex((rt => (null === rt || void 0 === rt ? void 0 : rt.name) === tt)),
              Bt = -1 === rt ? null : (0, ut.b)(rt);
            if (null !== Bt) return {
              element: Bt,
              slot: !0
            };
            const kt = document.querySelector(".HotBar");
            return null === kt ? null : {
              element: kt,
              slot: !1
            }
          }(rt.item);
          if (null === tt) return void Bt(rt, null);
          const kt = tt.element.getBoundingClientRect();
          Dt = Lt.animate([{
            transform: lt(St, 1.3, Nt),
            easing: "ease-out"
          }, {
            transform: lt({
              x: St.x,
              y: St.y - 24
            }, 1.4, 1.1 * Nt),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: lt({
              x: kt.left + kt.width / 2,
              y: kt.top + kt.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * gt,
            fill: "both"
          }), Dt.onfinish = () => {
            Bt(rt, tt)
          }
        }, () => {
          Yt.onfinish = null, Yt.cancel(), null !== Dt && (Dt.onfinish = null, Dt.cancel())
        }
      }), [rt, Bt]), (0, Qt.jsx)("div", {
        ref: kt,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Qt.jsx)(Wt.e, {
          itemName: rt.item,
          amount: 0
        })
      })
    }
    const et = 1800,
      Ht = [{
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
      vt = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let It = 1;

    function Gt(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(xt, null), (0, St.useEffect)(jt, []);
      const Bt = rt.getView();
      return null === Bt ? null : (0, Qt.jsx)(it.i, {
        placement: "bottomLeft",
        children: (0, Qt.jsx)(Rt, {
          view: Bt
        })
      })
    }

    function Rt(tt) {
      let {
        view: rt
      } = tt;
      const Bt = (0, ft.e)(),
        [kt, Nt] = (0, St.useState)([]),
        gt = (0, St.useRef)(null),
        Lt = (0, St.useRef)(null),
        Yt = (0, St.useRef)(null),
        Dt = (0, St.useRef)(null),
        xt = (0, St.useRef)([]),
        nt = (0, St.useRef)({
          arrival: rt.arrival,
          showToken: rt.showToken
        }),
        {
          arrival: Ut,
          showToken: it,
          unload: Kt
        } = rt,
        Zt = null !== Kt && Kt.bursting;
      (0, St.useLayoutEffect)((() => {
        var tt;
        if (it !== nt.current.showToken) Nt([]);
        else if (null !== Ut && Ut.token !== (null === (tt = nt.current.arrival) || void 0 === tt ? void 0 : tt.token) && !(0, dt.d)()) {
          const tt = {
            id: It++,
            item: Ut.item,
            fromShards: Ut.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Nt((rt => rt.length < 6 ? [...rt, tt] : rt))
        }
        nt.current = {
          arrival: Ut,
          showToken: it
        }
      }), [Ut, it]), (0, St.useEffect)((() => () => {
        for (const tt of xt.current) tt.cancel()
      }), []);
      const Xt = (0, St.useCallback)((() => {
          for (const tt of xt.current) tt.cancel();
          xt.current = [gt.current.animate(Ht, {
            duration: 300,
            easing: "ease-out"
          }), Dt.current.animate(vt, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        wt = (0, St.useCallback)((tt => {
          Nt((rt => rt.filter((rt => rt.id !== tt)))), Xt()
        }), [Xt]),
        ht = rt.total - kt.length,
        jt = ht >= rt.capacity,
        Pt = function(tt) {
          const [rt, Bt] = (0, St.useState)(null);
          return (0, St.useLayoutEffect)((() => {
            if (!tt) return void Bt(null);
            Bt("shown");
            const rt = window.setTimeout((() => {
                Bt("leaving")
              }), et),
              kt = window.setTimeout((() => {
                Bt(null)
              }), 2050);
            return () => {
              window.clearTimeout(rt), window.clearTimeout(kt)
            }
          }), [tt]), rt
        }("basket" === rt.bag && jt),
        ct = !Bt && ("basket" === rt.bag ? null !== Pt : jt || Zt);
      (0, St.useLayoutEffect)((() => {
        const tt = Yt.current;
        if (ct || null === tt) return;
        if (Yt.current = null, (0, dt.d)()) return;
        const rt = Ct(gt.current, tt);
        return () => {
          rt.cancel()
        }
      }), [ct]);
      const bt = rt.contents.map((tt => {
          let [Bt, St, Nt] = tt;
          const gt = kt.filter((tt => tt.item === Bt)),
            Lt = gt.some((tt => tt.fromShards));
          return [Bt, St - gt.length, Lt ? rt.shardsPerItem : Nt]
        })),
        mt = bt.filter((tt => {
          let [, rt, Bt] = tt;
          return rt > 0 || Bt > 0
        })).reverse().slice(0, 4);
      return (0, Qt.jsxs)("div", {
        className: Mt()("GreenvilleBackpack", {
          Basket: "basket" === rt.bag,
          Away: ct
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Qt.jsx)("span", {
            ref: Dt,
            className: Mt()("GreenvilleBackpackTotal", {
              Full: jt
            }),
            children: ht
          }), (0, Qt.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", rt.capacity]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Qt.jsx)(Ot, {
            ref: gt,
            bag: rt.bag,
            contents: bt,
            pile: rt.pile.slice(0, rt.pile.length - kt.length),
            capacity: rt.capacity,
            full: jt,
            children: kt.map((tt => (0, Qt.jsx)(tr, {
              drop: tt,
              onLanded: wt
            }, tt.id)))
          }), ct && (0, Qt.jsx)(Vt, {
            view: rt,
            bursting: Zt,
            leaving: "leaving" === Pt,
            bagRef: Lt,
            cornerBag: gt,
            leftFrom: Yt
          }), (0, Qt.jsx)(zt, {
            unload: Kt,
            from: ct ? Lt : gt
          }), (0, Qt.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: mt.length > 0 && (0, Qt.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: mt.map((tt => {
                let [Bt, kt, St] = tt;
                return (0, Qt.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Qt.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Qt.jsx)(Wt.e, {
                      itemName: Bt,
                      amount: 0
                    })
                  }), kt > 0 && (0, Qt.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", kt]
                  }), St > 0 && (0, Qt.jsx)(Et, {
                    shards: St,
                    shardsPerItem: rt.shardsPerItem
                  })]
                }, Bt)
              }))
            })
          })]
        })]
      })
    }

    function Et(tt) {
      let {
        shards: rt,
        shardsPerItem: Bt
      } = tt;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Bt
        }, ((tt, Bt) => (0, Qt.jsx)("span", {
          className: Mt()("GreenvilleBackpackShard", {
            Filled: Bt < rt
          })
        }, Bt)))
      })
    }

    function tr(tt) {
      let {
        drop: rt,
        onLanded: Bt
      } = tt;
      const kt = (0, St.useRef)(null);
      return (0, St.useLayoutEffect)((() => {
        const {
          driftEm: tt,
          spinDeg: St
        } = rt, Nt = kt.current.animate([{
          transform: `translate(${tt}em, -3.2em) rotate(${St}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*tt}em, -2.4em) rotate(${.7*St}deg) scale(1.1)`,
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
        return Nt.onfinish = () => {
          Bt(rt.id)
        }, () => {
          Nt.onfinish = null, Nt.cancel()
        }
      }), [rt, Bt]), (0, Qt.jsx)("div", {
        ref: kt,
        className: "GreenvilleBackpackFalling",
        children: (0, Qt.jsx)(Wt.e, {
          itemName: rt.item,
          amount: 0
        })
      })
    }
    var rr = Bt(10212),
      Br = Bt(4414),
      kr = Bt(1540),
      Sr = Bt(4839);
    const Nr = "gold",
      gr = "Gold Coin";

    function Lr() {
      var tt, rt;
      return null !== (tt = null === (rt = (0, Br.n)("currencyAmounts")) || void 0 === rt ? void 0 : rt[Nr].amount) && void 0 !== tt ? tt : 0
    }
    const Yr = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Dr = [{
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
    let dr = 1;

    function xr(tt) {
      var rt;
      let {
        sounds: Bt
      } = tt;
      const kt = null === (rt = (0, Br.n)("currencyAmounts")) || void 0 === rt ? void 0 : rt[Nr];
      return !kt || kt.hidden ? null : (0, Qt.jsx)(nr, {
        gold: kt.amount,
        sounds: Bt
      })
    }

    function nr(tt) {
      let {
        gold: rt,
        sounds: Bt
      } = tt;
      const kt = (0, ft.e)(),
        [Nt, gt] = (0, St.useState)([]),
        Lt = (0, St.useRef)(null),
        Yt = (0, St.useRef)(null),
        Dt = (0, St.useRef)(null),
        xt = (0, St.useRef)(null),
        nt = (0, St.useRef)(rt);
      (0, St.useLayoutEffect)((() => {
        const tt = rt - nt.current;
        if (nt.current = rt, !(tt <= 0) && (Bt.onGain(), !kt && !(0, dt.d)())) {
          const rt = function(tt) {
            const rt = Math.max(1, Math.min(8, Math.floor(tt))),
              Bt = Math.floor(tt / rt),
              kt = [];
            for (let St = 0; St < rt; St++) {
              const Nt = -Math.PI / 2 + (1 === rt ? 0 : 2.4 * (St / (rt - 1) - .5)) + .3 * (Math.random() - .5),
                gt = 40 + 35 * Math.random();
              kt.push({
                id: dr++,
                burst: {
                  x: Math.cos(Nt) * gt,
                  y: Math.sin(Nt) * gt
                },
                gold: St === rt - 1 ? tt - Bt * (rt - 1) : Bt,
                delayMs: 45 * St,
                step: St,
                steps: rt
              })
            }
            return kt
          }(tt);
          gt((tt => [...tt, ...rt.slice(0, Math.max(0, 24 - tt.length))]))
        }
      }), [rt]), (0, St.useEffect)((() => () => {
        var tt;
        null === (tt = Dt.current) || void 0 === tt || tt.cancel()
      }), []), (0, St.useLayoutEffect)((() => () => {
        Sr.d.setInFlight(Nr, 0)
      }), []);
      const Ut = (0, St.useCallback)(((tt, rt) => {
          xt.current = rt, Bt.onCoinLanded(tt.step, tt.steps), gt((rt => rt.filter((rt => {
            let {
              id: Bt
            } = rt;
            return Bt !== tt.id
          }))))
        }), [Bt]),
        Mt = Nt.length,
        it = (0, St.useRef)(Mt);
      (0, St.useEffect)((() => {
        var tt, rt;
        Mt < it.current && (null === (tt = Dt.current) || void 0 === tt || tt.cancel(), Dt.current = (null !== (rt = xt.current) && void 0 !== rt ? rt : Lt.current).animate(0 === Mt ? Dr : Yr, {
          duration: 0 === Mt ? 380 : 160,
          easing: "ease-out"
        }));
        it.current = Mt
      }), [Mt]);
      const Kt = Nt.reduce(((tt, rt) => tt + rt.gold), 0);
      return (0, St.useLayoutEffect)((() => {
        Sr.d.setInFlight(Nr, Kt)
      }), [Kt]), (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(kr.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, Qt.jsxs)("div", {
            ref: Lt,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Qt.jsx)("span", {
              ref: Yt,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Qt.jsx)(Wt.e, {
                itemName: gr,
                amount: 0
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, rr.f)(Math.max(0, rt - Kt))
            })]
          })
        }), (0, mt.createPortal)(Nt.map((tt => (0, Qt.jsx)(Ur, {
          coin: tt,
          target: Yt,
          onLanded: Ut
        }, tt.id))), document.body)]
      })
    }

    function Ur(tt) {
      let {
        coin: rt,
        target: Bt,
        onLanded: kt
      } = tt;
      const Nt = (0, St.useRef)(null),
        [gt] = (0, St.useState)((() => Sr.d.getLanding(Nr))),
        [Lt, Yt] = (0, St.useState)(null !== gt);
      return (0, St.useEffect)((() => {
        const tt = (null !== gt && void 0 !== gt ? gt : Bt.current).getBoundingClientRect(),
          {
            burst: St
          } = rt,
          Lt = window.innerWidth / 2,
          Dt = window.innerHeight / 2,
          dt = tt.left + tt.width / 2,
          xt = tt.top + tt.height / 2,
          nt = Nt.current.animate([{
            transform: `translate(${Lt}px, ${Dt}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Lt+.7*St.x}px, ${Dt+.7*St.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Lt+St.x}px, ${Dt+St.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Lt+St.x}px, ${Dt+St.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${dt}px, ${xt}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: rt.delayMs,
            fill: "both"
          });
        let Ut = nt;
        Ut.onfinish = () => {
          kt(rt, gt)
        };
        const Mt = Sr.d.subscribe((() => {
          var tt;
          if (null === gt || Ut !== nt || Sr.d.hasLanding(Nr, gt)) return;
          const St = Bt.current.getBoundingClientRect();
          nt.commitStyles(), Ut = Nt.current.animate([{
            transform: `translate(${St.left+St.width/2}px, ${St.top+St.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + rt.delayMs - Number(null !== (tt = nt.currentTime) && void 0 !== tt ? tt : 0)),
            easing: "ease-in",
            fill: "both"
          }), Ut.onfinish = () => {
            kt(rt, null)
          }, nt.onfinish = null, nt.cancel(), Yt(!1)
        }));
        return () => {
          Mt(), Ut.onfinish = null, Ut.cancel()
        }
      }), [rt, Bt, gt, kt]), (0, Qt.jsx)("div", {
        ref: Nt,
        className: Mt()("GreenvilleGoldCoin", {
          IntoMenu: Lt
        }),
        children: (0, Qt.jsx)(Wt.e, {
          itemName: gr,
          amount: 0
        })
      })
    }
    var Mr = Bt(45343);
    class ir {
      constructor(tt) {
        this.onTimedOut = tt, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mr.e;
        this.timer ??= setTimeout(this.onTimeout, tt)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Wr {
      constructor(tt, rt) {
        this.send = tt, this.onAnswersTimedOut = rt, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const tt = performance.now();
          for (; this.unanswered.length > 0 && tt - this.unanswered[0].sentAtMs >= Mr.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new ir(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((tt => {
          let {
            request: rt
          } = tt;
          return rt
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(tt) {
        const rt = this.nextId++;
        this.unanswered.push({
          request: tt,
          id: rt,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(tt, rt)
      }
      takeAnswer(tt) {
        const rt = this.unanswered.findIndex((rt => rt.id === tt));
        if (-1 === rt) return null;
        const {
          request: Bt
        } = this.unanswered[rt];
        return this.unanswered.splice(0, rt + 1), this.waitForOldest(), Bt
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Mr.e - performance.now()))
      }
    }
    class fr {
      constructor(tt, rt, Bt) {
        this.confirmed = tt, this.send = rt, this.onAnswersTimedOut = Bt, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new ir(this.onAnswerTimeout)
      }
      confirm(tt) {
        this.confirmed = tt
      }
      getLastPending() {
        var tt, rt;
        return null !== (tt = this.held) && void 0 !== tt ? tt : null === (rt = this.sent) || void 0 === rt ? void 0 : rt.iM
      }
      getLatest() {
        var tt;
        return null !== (tt = this.getLastPending()) && void 0 !== tt ? tt : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(tt) {
        void 0 === this.sent ? this.sendPick(tt) : this.held = tt
      }
      takeAnswer(tt, rt) {
        var Bt;
        this.confirmed = rt, tt === (null === (Bt = this.sent) || void 0 === Bt ? void 0 : Bt.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(tt) {
        this.sent = {
          iM: tt,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(tt, this.sent.id)
      }
      sendHeld() {
        const tt = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== tt && tt !== this.confirmed && (this.sendPick(tt), !0)
      }
    }
    class Kr {
      constructor(tt, rt, Bt) {
        this.closed = tt, this.Fx = rt, this.menu = Bt, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = tt
      }
      getView() {
        return this.view
      }
      show(tt) {
        this.set(tt), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(tt) {
        this.view = tt, this.Fx(tt)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Zr = "greenvilleDepotView",
      Xr = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Qr extends Kr {
      constructor(tt, rt, Bt) {
        super(Xr, tt, rt), this.picks = void 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.iM = tt => {
          const rt = this.getView();
          tt !== rt.picked && (this.picks.push(tt), this.set({
            ...rt,
            picked: tt,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            picked: this.picks.getLatest()
          })
        }, this.picks = new fr(0, Bt, this.onAnswersTimedOut)
      }
      rn(tt) {
        if ("openDepot" === tt[0]) {
          const rt = tt[4];
          null !== rt && this.picks.takeAnswer(rt, tt[2]);
          const Bt = this.getView();
          if (null !== rt && !Bt.open) return;
          this.picks.confirm(tt[2]);
          const kt = this.picks.getLatest(),
            St = !Bt.open;
          this.show({
            open: !0,
            explosives: tt[1],
            picked: kt,
            selected: St ? kt : Bt.selected,
            level: tt[3],
            line: St ? "demolitionDepotIntro" : Bt.line
          })
        } else "closeDepot" !== tt[0] && "hide" !== tt[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var wr = Bt(1815),
      hr = Bt(1902),
      Or = Bt(39372),
      jr = Bt(6439),
      Pr = Bt(2532),
      cr = Bt(7135);

    function br(tt) {
      var rt;
      let {
        item: Bt,
        className: kt
      } = tt;
      return (0, Qt.jsx)(Pr.c, {
        className: kt,
        text: null !== (rt = (0, Or.displayNameOf)((0, jr.b)(Bt))) && void 0 !== rt ? rt : Bt
      })
    }

    function mr(tt) {
      let {
        item: rt
      } = tt;
      return (0, Qt.jsx)(Wt.e, {
        itemName: rt,
        amount: 0
      })
    }

    function yr(tt) {
      let {
        open: rt,
        onDismiss: Bt,
        title: kt,
        className: St,
        headerExtra: Nt,
        tabs: gt,
        status: Lt,
        children: Yt
      } = tt;
      const Dt = `${St}Title`;
      return (0, Qt.jsx)(cr.d, {
        show: rt,
        close: Bt,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Qt.jsxs)("section", {
          className: Mt()("GreenvilleBoard", St),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Dt,
          children: [(0, Qt.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Qt.jsx)("h2", {
              id: Dt,
              className: "VisuallyHidden",
              children: kt
            }), Nt, (0, Qt.jsx)(hr.k, {
              onClick: Bt
            })]
          }), gt, (0, Qt.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: Yt
          }), Lt && (0, Qt.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Lt.speaker
            }), Lt.line]
          })]
        })
      })
    }

    function Fr(tt) {
      let {
        tabs: rt,
        selected: Bt,
        onSelect: kt
      } = tt;
      return (0, Qt.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: rt.map((tt => {
          const rt = tt.id === Bt;
          return (0, Qt.jsxs)("button", {
            type: "button",
            className: Mt()("GreenvilleBoardTab", {
              Selected: rt
            }),
            "aria-pressed": rt,
            "data-pad-tab": !0,
            "data-pad-selected": rt ? "true" : void 0,
            onClick: () => {
              kt(tt.id)
            },
            children: [tt.label, tt.badge]
          }, tt.id)
        }))
      })
    }

    function pr(tt) {
      let {
        className: rt,
        roomy: Bt = !1,
        children: kt
      } = tt;
      return (0, Qt.jsx)("div", {
        className: Mt()("GreenvilleBoardTiles", rt, {
          Roomy: Bt
        }),
        style: Bt ? {
          "--tile-columns": (Nt = St.Children.count(kt), Nt <= 3 ? Nt : Math.min(4, Math.ceil(Nt / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: kt
      });
      var Nt
    }

    function ar(tt) {
      let {
        icon: rt,
        name: Bt,
        selected: kt,
        locked: St = !1,
        className: Nt,
        onSelect: gt,
        children: Lt
      } = tt;
      return (0, Qt.jsxs)("button", {
        type: "button",
        className: Mt()("GreenvilleBoardTile", Nt, {
          Selected: kt,
          Locked: St
        }),
        "aria-pressed": kt,
        "data-pad-default-focus": kt || void 0,
        onClick: gt,
        children: [(0, Qt.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: rt
        }), (0, Qt.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Bt
        }), Lt]
      })
    }

    function sr(tt) {
      let {
        icon: rt,
        name: Bt,
        badges: kt,
        children: St
      } = tt;
      return (0, Qt.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Qt.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Qt.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: rt
            })
          }), (0, Qt.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Qt.jsx)("h3", {
              children: Bt
            }), kt && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: kt
            })]
          })]
        }), St]
      })
    }

    function Cr(tt) {
      let {
        level: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return (0, Qt.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Qt.jsx)(wr.b, {
          name: "lock"
        }), Bt("greenvilleGame:boardLevelBadge", {
          level: rt
        })]
      })
    }

    function Vr() {
      const {
        t: tt
      } = (0, pt.B)();
      return (0, Qt.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: tt("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Tr(tt) {
      let {
        line: rt,
        picked: Bt,
        level: kt
      } = tt;
      const St = rt[3];
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [Bt && (0, Qt.jsx)(Vr, {}), St > kt && (0, Qt.jsx)(Cr, {
          level: St
        })]
      })
    }

    function ur(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), St = rt.selected, Nt = rt.explosives[St], [gt, Lt, Yt, Dt, dt] = Nt, xt = St === rt.picked, nt = Dt > rt.level;
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(mr, {
          item: gt
        }),
        name: kt(`greenvilleGame:${Lt}`),
        badges: nt && (0, Qt.jsx)(Cr, {
          level: Dt
        }),
        children: [(0, Qt.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kt(`greenvilleGame:${Yt}`)
        }), (0, Qt.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: kt("greenvilleGame:demolitionDepotMaxLive", {
            count: dt
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [xt && (0, Qt.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: kt("greenvilleGame:demolitionDepotPicked")
          }), !xt && (0, Qt.jsx)(hr.g, {
            disabled: nt,
            onClick: () => {
              Bt.iM(St)
            },
            children: kt("greenvilleGame:demolitionDepotLoad")
          }), nt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kt("greenvilleGame:demolitionDepotLocked", {
              level: Dt
            })
          })]
        })]
      })
    }

    function Jr(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Kt.g)(Zr, rt.getView()),
        {
          t: kt
        } = (0, pt.B)();
      return 0 === Bt.explosives.length ? null : (0, Qt.jsxs)(yr, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Qt.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: kt("greenvilleGame:demolitionDepotLevel", {
            level: Bt.level
          })
        }),
        status: {
          speaker: kt("greenvilleGame:demolitionGrubnikName"),
          line: kt(`greenvilleGame:${Bt.line}`)
        },
        children: [(0, Qt.jsx)(pr, {
          roomy: !0,
          children: Bt.explosives.map(((tt, St) => {
            const [Nt, gt, Lt, Yt, Dt] = tt;
            return (0, Qt.jsxs)(ar, {
              icon: (0, Qt.jsx)(mr, {
                item: Nt
              }),
              name: kt(`greenvilleGame:${gt}`),
              selected: St === Bt.selected,
              locked: Yt > Bt.level,
              className: Mt()("GreenvilleDepotCrate", {
                Picked: St === Bt.picked
              }),
              onSelect: () => {
                rt.select(St)
              },
              children: [(0, Qt.jsx)(Tr, {
                line: tt,
                picked: St === Bt.picked,
                level: Bt.level
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: kt("greenvilleGame:demolitionDepotMaxLive", {
                  count: Dt
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: kt(`greenvilleGame:${Lt}`)
              })]
            }, Nt)
          }))
        }), (0, Qt.jsx)(ur, {
          view: Bt,
          controller: rt
        })]
      })
    }
    const Ar = "greenvilleGarageView",
      qr = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class zr extends Kr {
      constructor(tt, rt, Bt) {
        super(qr, tt, rt), this.picks = void 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.iM = tt => {
          tt !== this.picks.getLastPending() && (this.picks.push(tt), this.set({
            ...this.getView(),
            out: tt,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new fr(null, Bt, this.onAnswersTimedOut)
      }
      rn(tt) {
        if ("open" === tt[0]) {
          var rt;
          const Bt = tt[3];
          null !== Bt && this.picks.takeAnswer(Bt, tt[2]);
          const kt = this.getView();
          if (null !== Bt && !kt.open) return;
          this.picks.confirm(tt[2]);
          const St = tt[1],
            Nt = this.picks.getLatest(),
            gt = !kt.open;
          this.show({
            open: !0,
            cars: St,
            out: Nt,
            awaiting: !this.picks.isEmpty(),
            selected: gt ? null !== (rt = null !== Nt && void 0 !== Nt ? Nt : St[0]) && void 0 !== rt ? rt : null : kt.selected,
            line: gt ? "dealershipGarageIntro" : kt.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function lr() {
      const {
        t: tt
      } = (0, pt.B)();
      return (0, Qt.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: tt("greenvilleGame:dealershipGarageOut")
      })
    }

    function or(tt) {
      let {
        car: rt,
        out: Bt,
        awaiting: kt,
        controller: St
      } = tt;
      const {
        t: Nt
      } = (0, pt.B)();
      return (0, Qt.jsx)(sr, {
        icon: (0, Qt.jsx)(mr, {
          item: rt
        }),
        name: (0, Qt.jsx)(br, {
          item: rt
        }),
        children: (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Bt && (0, Qt.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Nt("greenvilleGame:dealershipGarageOut")
          }), (0, Qt.jsx)(hr.g, {
            disabled: Bt && kt,
            onClick: () => {
              St.iM(rt)
            },
            children: Nt(Bt ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function er(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Kt.g)(Ar, rt.getView()),
        {
          t: kt
        } = (0, pt.B)(),
        St = 0 === Bt.cars.length;
      return (0, Qt.jsxs)(yr, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: kt("greenvilleGame:dealershipDelName"),
          line: kt(St ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Bt.line}`)
        },
        children: [!St && (0, Qt.jsx)(pr, {
          roomy: !0,
          children: Bt.cars.map((tt => {
            const kt = tt === Bt.out;
            return (0, Qt.jsx)(ar, {
              icon: (0, Qt.jsx)(mr, {
                item: tt
              }),
              name: (0, Qt.jsx)(br, {
                item: tt
              }),
              selected: tt === Bt.selected,
              className: Mt()("GreenvilleGarageBay", {
                Out: kt
              }),
              onSelect: () => {
                rt.select(tt)
              },
              children: kt && (0, Qt.jsx)(lr, {})
            }, tt)
          }))
        }), null !== Bt.selected && (0, Qt.jsx)(or, {
          car: Bt.selected,
          out: Bt.selected === Bt.out,
          awaiting: Bt.awaiting,
          controller: rt
        })]
      })
    }
    const Hr = {
        kind: "intro"
      },
      vr = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Hr
      };

    function Ir(tt) {
      let [rt, Bt, kt, St, Nt, gt] = tt;
      return {
        slot: rt,
        titleKey: Bt,
        items: kt,
        exp: St,
        gold: Nt,
        accepted: gt,
        ready: kt.every((tt => {
          let [, rt, Bt] = tt;
          return Bt >= rt
        }))
      }
    }

    function Gr(tt, rt) {
      return "sell" === rt.action ? function(tt, rt) {
        const Bt = tt.sellLines.map((tt => {
          const [Bt, , kt] = tt;
          return null !== rt && rt !== Bt ? tt : [Bt, 0, kt]
        }));
        return {
          ...tt,
          sellLines: Bt
        }
      }(tt, rt.item) : "accept" === rt.action ? function(tt, rt) {
        var Bt;
        const kt = tt.orders[rt];
        return {
          ...tt,
          tracked: null !== (Bt = tt.tracked) && void 0 !== Bt ? Bt : rt,
          orders: tt.orders.map((tt => tt === kt ? {
            ...tt,
            accepted: !0
          } : tt)),
          sellLines: tt.sellLines.map((tt => {
            const [rt, Bt, St] = tt, Nt = kt.items.find((tt => {
              let [Bt] = tt;
              return Bt === rt
            }));
            return void 0 === Nt ? tt : [rt, Math.max(0, Bt - Nt[1]), St]
          }))
        }
      }(tt, rt.slot) : "track" === rt.action ? {
        ...tt,
        tracked: rt.slot
      } : {
        ...tt,
        delivering: [...tt.delivering, rt.slot]
      }
    }
    const Rr = "greenvilleLumberMillView",
      Er = "greenvilleLumberTrackerView";
    class tB extends Kr {
      constructor(tt, rt, Bt, kt) {
        super(vr, tt, Bt), this.publishTracker = rt, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Hr, this.selectTab = tt => {
          this.tab = tt, this.set({
            ...this.getView(),
            tab: tt
          })
        }, this.selectOrder = tt => {
          this.selectedSlot = tt, this.set({
            ...this.getView(),
            selectedSlot: tt
          })
        }, this.selectWood = tt => {
          this.selectedWood = tt, this.set({
            ...this.getView(),
            selectedWood: tt
          })
        }, this.accept = tt => {
          this.findOrder(tt).accepted || this.queue({
            action: "accept",
            slot: tt
          })
        }, this.track = tt => {
          this.getView().tracked !== tt && this.findOrder(tt).accepted && this.queue({
            action: "track",
            slot: tt
          })
        }, this.deliver = tt => {
          const rt = this.findOrder(tt);
          rt.accepted && rt.ready && !this.getView().delivering.includes(tt) && this.queue({
            action: "deliver",
            slot: tt
          })
        }, this.sell = tt => {
          this.getView().sellLines.some((rt => {
            let [Bt, kt] = rt;
            return kt > 0 && (null === tt || tt === Bt)
          })) && this.queue({
            action: "sell",
            item: tt
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Wr(((tt, rt) => {
          kt(function(tt, rt) {
            return "sell" === tt.action ? {
              lumberAction: "sell",
              lumberSellItem: tt.item,
              greenvilleLumberRequestId: rt
            } : {
              lumberAction: tt.action,
              lumberSlot: tt.slot,
              greenvilleLumberRequestId: rt
            }
          }(tt, rt))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      rn(tt) {
        if ("open" === tt[0]) {
          const Bt = tt[5],
            kt = null === Bt ? null : this.commands.takeAnswer(Bt),
            St = !this.getView().open;
          if (null !== Bt && St) return;
          if (St) this.onReopened(tt);
          else if (null !== kt) {
            var rt;
            this.line = null !== (rt = function(tt, rt, Bt) {
              if ("deliver" === tt.action) {
                const [, kt] = rt[1][tt.slot];
                return Bt[1][tt.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: kt
                }
              }
              if ("sell" !== tt.action) return null;
              let kt = 0;
              return rt[3].forEach(((rt, St) => {
                let [Nt, gt] = rt;
                null !== tt.item && tt.item !== Nt || (kt += Math.max(0, gt - Bt[3][St][1]))
              })), kt > 0 ? {
                kind: "bought",
                count: kt
              } : null
            }(kt, this.board, tt)) && void 0 !== rt ? rt : this.line
          }
          this.board = tt, this.show(this.getBoardView())
        } else "close" === tt[0] ? this.close() : (this.tracker = null === tt[1] ? null : Ir(tt[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(tt) {
        return this.getView().orders.find((rt => rt.slot === tt))
      }
      onReopened(tt) {
        let [, rt, , Bt] = tt;
        const kt = rt.map(Ir).find((tt => tt.accepted && tt.ready)),
          St = Bt.findIndex((tt => {
            let [, rt] = tt;
            return rt > 0
          }));
        void 0 === kt && -1 !== St || (this.tab = "orders"), void 0 !== kt && (this.selectedSlot = kt.slot), -1 === St || this.selectedWood < Bt.length && Bt[this.selectedWood][1] > 0 || (this.selectedWood = St), this.line = Hr
      }
      getBoardView() {
        const [, tt, rt, Bt, kt] = this.board;
        let St = {
          open: !0,
          orders: tt.map(Ir),
          tracked: rt,
          sellLines: Bt,
          level: kt,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Nt of this.commands.getPending()) St = Gr(St, Nt);
        return St
      }
      queue(tt) {
        this.commands.push(tt), this.set(this.getBoardView())
      }
    }
    var rB = Bt(1787),
      BB = Bt(2625);

    function kB(tt) {
      let {
        amount: rt,
        fullAmount: Bt = rt,
        item: kt = gr,
        held: St,
        inTile: Nt = !1,
        iconRef: gt
      } = tt;
      return (0, Qt.jsx)(rB.h, {
        delayShow: 200,
        hoverOnly: Nt,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Qt.jsx)(SB, {
          item: kt,
          amount: rt,
          held: St
        }),
        children: (0, Qt.jsxs)("span", {
          className: Mt()("GreenvilleBoardChip", {
            Short: void 0 !== St && St < rt
          }),
          children: [(0, Qt.jsx)("span", {
            ref: gt,
            className: "GreenvilleBoardChipIcon",
            children: (0, Qt.jsx)(mr, {
              item: kt
            })
          }), Bt > rt && (0, Qt.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Bt.toLocaleString()
          }), rt.toLocaleString()]
        })
      })
    }

    function SB(tt) {
      let {
        item: rt,
        amount: Bt,
        held: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), Nt = (0, BB.e)("itemInfo", (tt => tt[rt]));
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Qt.jsx)(mr, {
              item: rt
            })
          }), (0, Qt.jsx)(br, {
            item: rt,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Nt || void 0 === Nt ? void 0 : Nt.description) && (0, Qt.jsx)(Pr.c, {
          text: Nt.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== kt && (0, Qt.jsxs)("div", {
          className: Mt()("GreenvilleChipTooltipHeld", {
            Short: kt < Bt
          }),
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: St("greenvilleGame:boardYouHave")
          }), (0, Qt.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: kt.toLocaleString()
            }), ` / ${Bt.toLocaleString()}`]
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Qt.jsx)("span", {
              style: {
                width: (Bt > 0 ? 100 * Math.min(1, kt / Bt) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function NB(tt) {
      let {
        children: rt
      } = tt;
      const Bt = (0, St.useRef)(null);
      (0, Sr.e)(Nr, Bt);
      const kt = (0, Sr.f)(Nr, Lr());
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [rt, (0, Qt.jsx)(kB, {
          amount: kt,
          iconRef: Bt
        })]
      })
    }

    function gB(tt, rt, Bt) {
      const kt = (0, St.useRef)({
          slot: tt,
          accepted: rt
        }),
        Nt = (0, St.useRef)(-1 / 0);
      return (0, St.useLayoutEffect)((() => {
        kt.current.slot === tt && kt.current.accepted && !rt && (Nt.current = performance.now()), kt.current = {
          slot: tt,
          accepted: rt
        }
      }), [tt, rt]), () => {
        performance.now() - Nt.current >= 500 && Bt(tt)
      }
    }
    const LB = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function YB(tt, rt) {
      return tt.accepted ? tt.ready ? "Ready" : tt.slot === rt ? "Tracking" : "Accepted" : "New"
    }

    function DB(tt) {
      let {
        state: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return (0, Qt.jsx)("span", {
        className: Mt()("GreenvilleBoardBadge GreenvilleLumberState", rt, {
          Muted: "Accepted" === rt
        }),
        children: Bt(`greenvilleGame:${LB[rt]}`)
      })
    }

    function dB(tt) {
      let {
        order: rt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: rt.items.map((tt => {
          let [rt, Bt, kt] = tt;
          const St = kt >= Bt;
          return (0, Qt.jsxs)("span", {
            className: Mt()("GreenvilleLumberNeed", {
              Met: St
            }),
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Qt.jsx)(mr, {
                item: rt
              })
            }), (0, Qt.jsx)(br, {
              item: rt,
              className: "GreenvilleLumberNeedName"
            }), (0, Qt.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(kt, Bt).toLocaleString(), "/", Bt.toLocaleString()]
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: St && "\u2713"
            })]
          }, rt)
        }))
      })
    }

    function xB(tt) {
      let {
        order: rt,
        inTile: Bt = !1
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Qt.jsx)(kB, {
          amount: rt.gold,
          inTile: Bt
        }), (0, Qt.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: kt("greenvilleGame:boardExpGain", {
            exp: rt.exp
          })
        })]
      })
    }

    function nB(tt) {
      let {
        view: rt,
        order: Bt,
        controller: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), {
        slot: Nt,
        items: gt,
        accepted: Lt,
        ready: Yt
      } = Bt, Dt = gB(Nt, Lt, kt.accept), dt = gt.reduce(((tt, rt) => {
        let [, Bt, kt] = rt;
        return tt + Math.max(0, Bt - kt)
      }), 0);
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Lt && (0, Qt.jsx)(hr.g, {
          onClick: Dt,
          children: St("greenvilleGame:lumberBoardAccept")
        }), Lt && (0, Qt.jsx)(hr.l, {
          disabled: !Yt,
          loading: rt.delivering.includes(Nt),
          onClick: () => {
            kt.deliver(Nt)
          },
          children: St("greenvilleGame:lumberBoardDeliver")
        }), Lt && !Yt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: St("greenvilleGame:lumberBoardDeliverMissing", {
            count: dt
          })
        }), Lt && Nt !== rt.tracked && (0, Qt.jsx)(hr.X, {
          onClick: () => {
            kt.track(Nt)
          },
          children: St("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function UB(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), St = rt.orders[rt.selectedSlot], Nt = YB(St, rt.tracked), gt = St.accepted && St.slot === rt.tracked;
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(mr, {
          item: St.items[0][0]
        }),
        name: kt(`greenvilleGame:${St.titleKey}`),
        badges: (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)(DB, {
            state: Nt
          }), gt && "Ready" === Nt && (0, Qt.jsx)(DB, {
            state: "Tracking"
          })]
        }),
        children: [(0, Qt.jsx)(dB, {
          order: St
        }), (0, Qt.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:lumberBoardReward")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(xB, {
                order: St
              })
            })]
          })
        }), (0, Qt.jsx)(nB, {
          view: rt,
          order: St,
          controller: Bt
        })]
      })
    }

    function MB(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(pr, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: rt.orders.map((tt => {
            const St = YB(tt, rt.tracked);
            return (0, Qt.jsxs)(ar, {
              icon: (0, Qt.jsx)(mr, {
                item: tt.items[0][0]
              }),
              name: kt(`greenvilleGame:${tt.titleKey}`),
              selected: tt.slot === rt.selectedSlot,
              className: Mt()("GreenvilleLumberTicket", St),
              onSelect: () => {
                Bt.selectOrder(tt.slot)
              },
              children: [(0, Qt.jsx)(DB, {
                state: St
              }), (0, Qt.jsx)(dB, {
                order: tt
              }), (0, Qt.jsx)(xB, {
                order: tt,
                inTile: !0
              })]
            }, tt.slot)
          }))
        }), (0, Qt.jsx)(UB, {
          view: rt,
          controller: Bt
        })]
      })
    }

    function iB(tt) {
      let {
        item: rt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Qt.jsx)(mr, {
          item: rt
        })
      })
    }

    function WB(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), [St, Nt, gt] = rt.sellLines[rt.selectedWood], Lt = function(tt, rt) {
        let Bt = 0,
          kt = 0;
        for (const St of tt.orders)
          if (St.accepted)
            for (const [tt, Nt, gt] of St.items) tt === rt && (Bt += Nt, kt = gt);
        return Math.min(Bt, kt)
      }(rt, St), Yt = rt.sellLines.some((tt => {
        let [, rt] = tt;
        return rt > 0
      }));
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(iB, {
          item: St
        }),
        name: (0, Qt.jsx)(br, {
          item: St
        }),
        badges: Nt > 0 && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kt("greenvilleGame:lumberBoardSellHeld", {
            count: Nt
          })
        }),
        children: [(0, Qt.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:boardYouHave")
            }), (0, Qt.jsx)("dd", {
              children: (Lt + Nt).toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:lumberBoardSellKept")
            }), (0, Qt.jsx)("dd", {
              children: Lt.toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:lumberBoardSellSpare")
            }), (0, Qt.jsx)("dd", {
              className: Mt()("GreenvilleLumberSpare", {
                None: 0 === Nt
              }),
              children: Nt.toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:lumberBoardSellEach")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(kB, {
                amount: gt
              })
            })]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Qt.jsxs)(hr.l, {
            disabled: 0 === Nt,
            onClick: () => {
              Bt.sell(St)
            },
            children: [Nt > 0 && kt("greenvilleGame:lumberBoardSell", {
              count: Nt
            }), 0 === Nt && kt(Lt > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Qt.jsx)(hr.g, {
            disabled: !Yt,
            onClick: () => {
              Bt.sell(null)
            },
            children: kt("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function fB(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(pr, {
          className: "GreenvilleLumberWoodPile",
          children: rt.sellLines.map(((tt, St) => {
            let [Nt, gt, Lt] = tt;
            return (0, Qt.jsxs)(ar, {
              icon: (0, Qt.jsx)(iB, {
                item: Nt
              }),
              name: (0, Qt.jsx)(br, {
                item: Nt
              }),
              selected: St === rt.selectedWood,
              className: Mt()("GreenvilleLumberWood", {
                Spare: gt > 0
              }),
              onSelect: () => {
                Bt.selectWood(St)
              },
              children: [gt > 0 && (0, Qt.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: kt("greenvilleGame:lumberBoardSellHeld", {
                  count: gt
                })
              }), (0, Qt.jsx)(kB, {
                amount: Lt,
                inTile: !0
              })]
            }, Nt)
          }))
        }), (0, Qt.jsx)(WB, {
          view: rt,
          controller: Bt
        })]
      })
    }

    function KB(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Kt.g)(Rr, rt.getView()),
        {
          t: kt
        } = (0, pt.B)(),
        St = function(tt) {
          const {
            t: rt
          } = (0, pt.B)();
          return "delivered" === tt.kind ? rt("greenvilleGame:lumberTimbertoothThanks", {
            order: rt(`greenvilleGame:${tt.titleKey}`)
          }) : "bought" === tt.kind ? rt("greenvilleGame:lumberTimbertoothBought", {
            count: tt.count
          }) : rt("greenvilleGame:lumberBoardIntro")
        }(Bt.line);
      if (0 === Bt.orders.length) return null;
      const Nt = Bt.orders.filter((tt => tt.accepted && tt.ready)).length,
        gt = Bt.sellLines.reduce(((tt, rt) => {
          let [, Bt] = rt;
          return tt + Bt
        }), 0);
      return (0, Qt.jsxs)(yr, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Qt.jsx)(NB, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kt("greenvilleGame:lumberBoardLevel", {
              level: Bt.level
            })
          })
        }),
        tabs: (0, Qt.jsx)(Fr, {
          tabs: [{
            id: "orders",
            label: kt("greenvilleGame:lumberBoardOrders"),
            badge: Nt > 0 && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: kt("greenvilleGame:lumberBoardReadyCount", {
                count: Nt
              })
            })
          }, {
            id: "sell",
            label: kt("greenvilleGame:lumberBoardSellHeading"),
            badge: gt > 0 && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: kt("greenvilleGame:lumberBoardSellHeld", {
                count: gt
              })
            })
          }],
          selected: Bt.tab,
          onSelect: rt.selectTab
        }),
        status: {
          speaker: kt("greenvilleGame:lumberTimbertoothName"),
          line: St
        },
        children: ["orders" === Bt.tab && (0, Qt.jsx)(MB, {
          view: Bt,
          controller: rt
        }), "sell" === Bt.tab && (0, Qt.jsx)(fB, {
          view: Bt,
          controller: rt
        })]
      })
    }

    function ZB(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(Er, null);
      const {
        t: Bt
      } = (0, pt.B)(), kt = rt.getTracker();
      return null === kt ? null : (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Bt(`greenvilleGame:${kt.titleKey}`)
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kt.items.map((tt => {
            let [rt, Bt, kt] = tt;
            return (0, Qt.jsxs)("li", {
              className: Mt()("GreenvilleTrackerRow", {
                Done: kt >= Bt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Wt.e, {
                  itemName: rt,
                  amount: 0
                })
              }), (0, Qt.jsx)(br, {
                item: rt,
                className: "GreenvilleTrackerLabel"
              }), (0, Qt.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(kt, Bt), "/", Bt]
              })]
            }, rt)
          }))
        }), kt.ready && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Bt("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const XB = "greenvilleOreBuyerView",
      QB = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class wB extends Kr {
      constructor(tt, rt, Bt) {
        super(QB, tt, rt), this.sales = void 0, this.serverLines = [], this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.sell = tt => {
          this.getView().lines.some((rt => {
            let [Bt, , , kt] = rt;
            return kt > 0 && (null === tt || tt === Bt)
          })) && (this.sales.push(tt), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            lines: this.getLines()
          })
        }, this.sales = new Wr(Bt, this.onAnswersTimedOut)
      }
      rn(tt) {
        if ("close" !== tt[0]) {
          const [, rt, Bt] = tt, kt = "open" === tt[0] ? tt[3] : null;
          null !== kt && this.sales.takeAnswer(kt);
          const St = this.getView();
          if ((null !== kt || "refresh" === tt[0]) && !St.open) return;
          this.serverLines = rt;
          const Nt = rt.findIndex((tt => tt[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: St.open ? St.selected : Math.max(0, Nt),
            level: Bt
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const tt = this.sales.getPending();
        return this.serverLines.map((rt => {
          const [Bt, kt, St, , Nt] = rt;
          return tt.some((tt => null === tt || tt === Bt)) ? [Bt, kt, St, 0, Nt] : rt
        }))
      }
    }

    function hB(tt) {
      let {
        line: rt,
        level: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), [, , St, Nt, gt] = rt;
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [Nt > 0 && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kt("greenvilleGame:oreBuyerHeld", {
            count: Nt
          })
        }), St > Bt && (0, Qt.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Qt.jsx)(wr.b, {
            name: "lock"
          }), kt("greenvilleGame:boardLevelBadge", {
            level: St
          })]
        }), St <= Bt && gt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: kt("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function OB(tt) {
      let {
        line: rt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Qt.jsx)(mr, {
          item: rt[0]
        })
      })
    }

    function jB(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), St = rt.lines[rt.selected], [Nt, gt, Lt, Yt, Dt] = St, dt = Lt > rt.level, xt = rt.lines.some((tt => tt[3] > 0));
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(OB, {
          line: St
        }),
        name: (0, Qt.jsx)(br, {
          item: Nt
        }),
        badges: (0, Qt.jsx)(hB, {
          line: St,
          level: rt.level
        }),
        children: [(0, Qt.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:boardYouHave")
            }), (0, Qt.jsx)("dd", {
              className: Mt()("GreenvilleOreHeld", {
                None: 0 === Yt
              }),
              children: Yt.toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:oreBuyerPriceEach")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(kB, {
                amount: gt
              })
            })]
          })]
        }), Dt && (0, Qt.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kt("greenvilleGame:oreBuyerLegendary")
        }), dt && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: kt("greenvilleGame:oreBuyerLocked", {
              level: Lt
            })
          }), (0, Qt.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: kt("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Qt.jsxs)(hr.l, {
            disabled: 0 === Yt,
            onClick: () => {
              Bt.sell(Nt)
            },
            children: [Yt > 0 && kt("greenvilleGame:oreBuyerSell", {
              count: Yt
            }), 0 === Yt && kt("greenvilleGame:oreBuyerSellNone")]
          }), (0, Qt.jsx)(hr.g, {
            disabled: !xt,
            onClick: () => {
              Bt.sell(null)
            },
            children: kt("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function PB(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Kt.g)(XB, rt.getView()),
        {
          t: kt
        } = (0, pt.B)();
      return 0 === Bt.lines.length ? null : (0, Qt.jsxs)(yr, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Qt.jsx)(NB, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kt("greenvilleGame:oreBuyerLevel", {
              level: Bt.level
            })
          })
        }),
        status: {
          speaker: kt("greenvilleGame:oreBuyerName"),
          line: kt("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Qt.jsx)(pr, {
          roomy: !0,
          children: Bt.lines.map(((tt, kt) => {
            const [St, Nt, gt, Lt, Yt] = tt;
            return (0, Qt.jsxs)(ar, {
              icon: (0, Qt.jsx)(OB, {
                line: tt
              }),
              name: (0, Qt.jsx)(br, {
                item: St
              }),
              selected: kt === Bt.selected,
              locked: gt > Bt.level && 0 === Lt,
              className: Mt()("GreenvilleOreTile", {
                Legendary: Yt
              }),
              onSelect: () => {
                rt.select(kt)
              },
              children: [(0, Qt.jsx)(hB, {
                line: tt,
                level: Bt.level
              }), (0, Qt.jsx)(kB, {
                amount: Nt,
                inTile: !0
              })]
            }, St)
          }))
        }), (0, Qt.jsx)(jB, {
          view: Bt,
          controller: rt
        })]
      })
    }
    const cB = {
      kind: "greet"
    };

    function bB(tt) {
      return tt.every((tt => {
        let [, , rt, Bt] = tt;
        return Bt >= rt
      }))
    }

    function mB(tt) {
      let [rt, Bt, kt, St, Nt, gt] = tt;
      return {
        slot: rt,
        nameKey: Bt,
        needs: kt,
        exp: St,
        gold: Nt,
        accepted: gt,
        ready: bB(kt)
      }
    }

    function yB(tt, rt) {
      let [, , Bt, kt] = tt;
      return rt ? Bt : Bt - kt
    }

    function FB(tt, rt) {
      let [Bt, kt] = tt;
      return Bt === rt.item && null !== kt === rt.golden
    }

    function pB(tt, rt) {
      return (rt.golden ? tt.goldenLines : tt.sellLines).find((tt => FB(tt, rt)))
    }

    function aB(tt, rt) {
      return "sell" === rt.action ? VB(function(tt, rt, Bt) {
        const kt = tt => {
          if (null !== rt && !FB(tt, rt)) return tt;
          const [kt, St, Nt, gt, Lt] = tt;
          return [kt, St, Nt - yB(tt, Bt), Bt ? 0 : gt, Lt]
        };
        return {
          ...tt,
          sellLines: tt.sellLines.map(kt),
          goldenLines: sB(tt.goldenLines.map(kt))
        }
      }(tt, rt.kind, rt.all)) : "accept" === rt.action ? function(tt, rt) {
        var Bt;
        const {
          needs: kt
        } = tt.orders[rt], St = tt => {
          const [rt, Bt, St, Nt, gt] = tt, Lt = CB(kt, tt);
          return Lt ? [rt, Bt, St, Math.min(St, Nt + Lt[2]), gt] : tt
        };
        return {
          ...tt,
          tracked: null !== (Bt = tt.tracked) && void 0 !== Bt ? Bt : rt,
          orders: tt.orders.map((tt => tt.slot === rt ? {
            ...tt,
            accepted: !0
          } : tt)),
          sellLines: tt.sellLines.map(St),
          goldenLines: tt.goldenLines.map(St)
        }
      }(tt, rt.slot) : "track" === rt.action ? {
        ...tt,
        tracked: rt.slot
      } : VB(function(tt, rt) {
        const {
          needs: Bt
        } = tt.orders[rt], kt = tt => {
          const [rt, kt, St, Nt, gt] = tt, Lt = CB(Bt, tt);
          return Lt ? [rt, kt, St - Lt[2], Nt - Lt[2], gt] : tt
        };
        return {
          ...tt,
          sellLines: tt.sellLines.map(kt),
          goldenLines: sB(tt.goldenLines.map(kt)),
          delivering: [...tt.delivering, rt]
        }
      }(tt, rt.slot))
    }

    function sB(tt) {
      return tt.filter((tt => {
        let [, , rt] = tt;
        return rt > 0
      }))
    }

    function CB(tt, rt) {
      let [Bt, kt] = rt;
      return tt.find((tt => {
        let [rt, St] = tt;
        return rt === Bt && St === kt
      }))
    }

    function VB(tt) {
      const rt = (rt, Bt) => {
          const kt = (null === Bt ? tt.sellLines : tt.goldenLines).find((tt => {
            let [Bt] = tt;
            return Bt === rt
          }));
          return kt ? kt[2] : 0
        },
        Bt = tt.orders.map((Bt => {
          if (tt.delivering.includes(Bt.slot)) return Bt;
          const kt = Bt.needs.map((tt => {
            let [Bt, kt, St] = tt;
            return [Bt, kt, St, rt(Bt, kt)]
          }));
          return {
            ...Bt,
            needs: kt,
            ready: bB(kt)
          }
        }));
      return {
        ...tt,
        orders: Bt
      }
    }

    function TB(tt) {
      let [, , , rt, Bt] = tt;
      return [...rt, ...Bt].reduce(((tt, rt) => {
        let [, , Bt] = rt;
        return tt + Bt
      }), 0)
    }
    const uB = "greenvilleFarmBoardView",
      JB = "greenvilleFarmTrackerView",
      AB = {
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
        line: cB
      };
    class qB extends Kr {
      constructor(tt, rt, Bt, kt) {
        super(AB, tt, Bt), this.publishTracker = rt, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = cB, this.selectTab = tt => {
          this.tab = tt, this.set(this.getBoardView())
        }, this.selectOrder = tt => {
          this.selectedOrder = tt, this.set(this.getBoardView())
        }, this.selectProduce = tt => {
          this.selectedProduce = tt, this.set(this.getBoardView())
        }, this.accept = tt => {
          this.getView().orders[tt].accepted || this.queue({
            action: "accept",
            slot: tt
          })
        }, this.track = tt => {
          const rt = this.getView();
          rt.tracked !== tt && rt.orders[tt].accepted && this.queue({
            action: "track",
            slot: tt
          })
        }, this.deliver = tt => {
          const rt = this.getView(),
            Bt = rt.orders[tt];
          Bt.accepted && Bt.ready && !rt.delivering.includes(tt) && this.queue({
            action: "deliver",
            slot: tt
          })
        }, this.sell = (tt, rt) => {
          this.queueSale({
            item: tt,
            golden: rt
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Wr(((tt, rt) => {
          kt(function(tt, rt) {
            return "sell" !== tt.action ? {
              farmAction: tt.action,
              farmSlot: tt.slot,
              greenvilleFarmRequestId: rt
            } : tt.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: rt
            } : null === tt.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: rt
            } : {
              farmAction: tt.kind.golden ? "sellGolden" : "sell",
              farmSellItem: tt.kind.item,
              greenvilleFarmRequestId: rt
            }
          }(tt, rt))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      rn(tt) {
        if ("open" === tt[0]) {
          const Bt = tt[7],
            kt = null === Bt ? null : this.commands.takeAnswer(Bt),
            St = !this.getView().open;
          if (null !== Bt && St) return;
          const Nt = this.board;
          if (this.board = tt, St) this.onReopened();
          else if (null !== kt) {
            var rt;
            this.line = null !== (rt = function(tt, rt, Bt) {
              const kt = Bt[6] - rt[6];
              if (kt <= 0) return null;
              if ("deliver" === tt.action) return {
                kind: "delivered",
                nameKey: rt[1][tt.slot][1],
                gold: kt
              };
              const St = TB(rt) - TB(Bt);
              return "sell" === tt.action && St > 0 ? {
                kind: "sold",
                count: St,
                gold: kt
              } : null
            }(kt, Nt, tt)) && void 0 !== rt ? rt : this.line
          }
          this.show(this.settleView())
        } else "close" === tt[0] ? this.close() : (this.tracker = null === tt[1] ? null : mB(tt[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = cB;
        const tt = this.toView(this.board).orders.find((tt => tt.accepted && tt.ready));
        tt && (this.tab = "orders", this.selectedOrder = tt.slot)
      }
      queueSale(tt, rt) {
        const {
          sellLines: Bt,
          goldenLines: kt
        } = this.getView();
        [...Bt, ...kt].some((Bt => yB(Bt, rt) > 0 && (null === tt || FB(Bt, tt)))) && this.queue({
          action: "sell",
          kind: tt,
          all: rt
        })
      }
      toView(tt) {
        let [, rt, Bt, kt, St, Nt] = tt;
        return {
          open: !0,
          orders: rt.map(mB),
          tracked: Bt,
          sellLines: kt,
          goldenLines: St,
          level: Nt,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let tt = this.toView(this.board);
        for (const rt of this.commands.getPending()) tt = aB(tt, rt);
        return {
          ...tt,
          selectedProduce: this.pickProduce(tt)
        }
      }
      settleView() {
        const tt = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = tt.selectedProduce), tt
      }
      pickProduce(tt) {
        var rt, Bt;
        const kt = this.selectedProduce;
        if (kt && pB(tt, kt)) return kt;
        if (kt) return {
          item: kt.item,
          golden: !1
        };
        const [St, Nt] = null !== (rt = null !== (Bt = tt.goldenLines[0]) && void 0 !== Bt ? Bt : tt.sellLines.find((tt => {
          let [, , rt] = tt;
          return rt > 0
        }))) && void 0 !== rt ? rt : tt.sellLines[0];
        return {
          item: St,
          golden: null !== Nt
        }
      }
      queue(tt) {
        this.commands.push(tt), this.set(this.getBoardView())
      }
    }
    var zB = Bt(1921);

    function lB() {
      const tt = (0, St.useRef)(null);
      return (0, zB.e)(tt), (0, Qt.jsx)("span", {
        ref: tt,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function oB(tt) {
      let {
        item: rt,
        golden: Bt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: Mt()("GreenvilleFarmProduce", {
          Golden: Bt
        }),
        children: (0, Qt.jsx)(mr, {
          item: rt
        })
      })
    }

    function eB(tt) {
      let {
        item: rt,
        goldenNameKey: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return null !== Bt ? (0, Qt.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: kt(Bt)
      }) : (0, Qt.jsx)(br, {
        item: rt
      })
    }
    const HB = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function vB(tt, rt) {
      return tt.accepted ? tt.ready ? "Ready" : rt ? "Tracking" : "Accepted" : "New"
    }

    function IB(tt) {
      return tt.needs.some((tt => {
        let [, rt] = tt;
        return null !== rt
      }))
    }

    function GB(tt) {
      let {
        order: rt
      } = tt;
      const [Bt, kt] = rt.needs[0];
      return (0, Qt.jsx)(oB, {
        item: Bt,
        golden: null !== kt
      })
    }

    function RB(tt) {
      let {
        state: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return (0, Qt.jsx)("span", {
        className: Mt()("GreenvilleBoardBadge GreenvilleFarmState", rt),
        children: Bt(HB[rt])
      })
    }

    function EB(tt) {
      let {
        needs: rt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: rt.map((tt => {
          let [rt, Bt, kt, St] = tt;
          const Nt = St >= kt;
          return (0, Qt.jsxs)("span", {
            className: Mt()("GreenvilleFarmNeed", {
              Met: Nt,
              Golden: null !== Bt
            }),
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Qt.jsx)(oB, {
                item: rt,
                golden: null !== Bt
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Qt.jsx)(eB, {
                item: rt,
                goldenNameKey: Bt
              })
            }), (0, Qt.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Nt && "\u2713 ", Math.min(St, kt), "/", kt]
            })]
          }, `${rt}|${Bt}`)
        }))
      })
    }

    function tk(tt) {
      let {
        order: rt,
        inTile: Bt = !1
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Qt.jsx)(kB, {
          amount: rt.gold,
          inTile: Bt
        }), (0, Qt.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: kt("greenvilleGame:boardExpGain", {
            exp: rt.exp
          })
        })]
      })
    }

    function rk(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), St = rt.orders[rt.selectedOrder], {
        slot: Nt,
        nameKey: gt,
        needs: Lt,
        accepted: Yt,
        ready: Dt
      } = St, dt = Nt === rt.tracked, xt = gB(Nt, Yt, Bt.accept), nt = Lt.reduce(((tt, rt) => {
        let [, , Bt, kt] = rt;
        return tt + Math.max(0, Bt - kt)
      }), 0);
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(GB, {
          order: St
        }),
        name: kt(gt),
        badges: (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)(RB, {
            state: vB(St, dt)
          }), IB(St) && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: kt("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Qt.jsx)(EB, {
          needs: Lt
        }), (0, Qt.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:farmBoardReward")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(tk, {
                order: St
              })
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Yt && (0, Qt.jsx)(hr.g, {
            onClick: xt,
            children: kt("greenvilleGame:farmOrderAccept")
          }), Yt && dt && (0, Qt.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Qt.jsx)(wr.b, {
              name: "crosshairs"
            }), kt("greenvilleGame:farmOrderTracking")]
          }), Yt && !dt && (0, Qt.jsx)(hr.X, {
            onClick: () => {
              Bt.track(Nt)
            },
            children: kt("greenvilleGame:farmOrderTrack")
          }), Yt && (0, Qt.jsx)(hr.l, {
            disabled: !Dt,
            loading: rt.delivering.includes(Nt),
            onClick: () => {
              Bt.deliver(Nt)
            },
            children: kt("greenvilleGame:farmOrderDeliver")
          }), Yt && !Dt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kt("greenvilleGame:farmBoardMissing", {
              count: nt
            })
          })]
        })]
      })
    }

    function Bk(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(pr, {
          roomy: !0,
          children: rt.orders.map((tt => (0, Qt.jsxs)(ar, {
            icon: (0, Qt.jsx)(GB, {
              order: tt
            }),
            name: kt(tt.nameKey),
            selected: tt.slot === rt.selectedOrder,
            className: Mt()("GreenvilleFarmBasket", {
              WantsGolden: IB(tt)
            }),
            onSelect: () => {
              Bt.selectOrder(tt.slot)
            },
            children: [(0, Qt.jsx)(RB, {
              state: vB(tt, tt.slot === rt.tracked)
            }), (0, Qt.jsx)(EB, {
              needs: tt.needs
            }), (0, Qt.jsx)(tk, {
              order: tt,
              inTile: !0
            })]
          }, tt.slot)))
        }), (0, Qt.jsx)(rk, {
          view: rt,
          controller: Bt
        })]
      })
    }

    function kk(tt) {
      let {
        line: rt,
        selected: Bt,
        onSelect: kt
      } = tt;
      const [St, Nt, gt, , Lt] = rt, Yt = null !== Nt;
      return (0, Qt.jsxs)(ar, {
        icon: (0, Qt.jsx)(oB, {
          item: St,
          golden: Yt
        }),
        name: (0, Qt.jsx)(eB, {
          item: St,
          goldenNameKey: Nt
        }),
        selected: Bt,
        className: Mt()("GreenvilleFarmCrate", {
          Golden: Yt,
          Empty: 0 === gt
        }),
        onSelect: kt,
        children: [Yt && (0, Qt.jsx)(lB, {}), gt > 0 && (0, Qt.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", gt]
        }), (0, Qt.jsx)(kB, {
          amount: Lt,
          inTile: !0
        })]
      })
    }

    function Sk(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), St = [...rt.sellLines, ...rt.goldenLines], Nt = St.some((tt => yB(tt, !1) > 0)), gt = St.some((tt => yB(tt, !0) > 0));
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Qt.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: kt("greenvilleGame:farmBoardPrices")
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Qt.jsx)(hr.g, {
            disabled: !Nt,
            onClick: Bt.sellSpare,
            children: kt("greenvilleGame:farmStallSellSurplus")
          }), (0, Qt.jsx)(hr.R, {
            disabled: !gt,
            onClick: Bt.sellAll,
            children: kt("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Nk(tt) {
      let {
        line: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), [St, Nt, gt, Lt, Yt] = rt, Dt = null !== Nt, dt = yB(rt, !1);
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(oB, {
          item: St,
          golden: Dt
        }),
        name: (0, Qt.jsx)(eB, {
          item: St,
          goldenNameKey: Nt
        }),
        badges: Dt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: kt("greenvilleGame:farmBoardGolden")
        }),
        children: [Dt && (0, Qt.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kt("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Qt.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:boardYouHave")
            }), (0, Qt.jsx)("dd", {
              children: gt
            })]
          }), Lt > 0 && (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:farmBoardKept")
            }), (0, Qt.jsx)("dd", {
              children: Lt
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:farmBoardSpare")
            }), (0, Qt.jsx)("dd", {
              children: dt
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: kt("greenvilleGame:farmBoardPriceEach")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(kB, {
                amount: Yt
              })
            })]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [dt > 0 && (0, Qt.jsx)(hr.l, {
            onClick: () => {
              Bt.sell(St, Dt)
            },
            children: kt("greenvilleGame:farmBoardSell", {
              count: dt
            })
          }), 0 === gt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kt("greenvilleGame:farmStallNothing")
          }), gt > 0 && 0 === dt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kt("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function gk(tt) {
      let {
        view: rt,
        produce: Bt,
        controller: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), Nt = tt => {
        const [rt, St] = tt;
        return (0, Qt.jsx)(kk, {
          line: tt,
          selected: FB(tt, Bt),
          onSelect: () => {
            kt.selectProduce({
              item: rt,
              golden: null !== St
            })
          }
        }, `${rt}|${null!==St}`)
      };
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsxs)(pr, {
          children: [(0, Qt.jsx)(Sk, {
            view: rt,
            controller: kt
          }), rt.goldenLines.length > 0 && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: St("greenvilleGame:farmBoardGoldenCrops")
            }), rt.goldenLines.map(Nt), (0, Qt.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), rt.sellLines.map(Nt)]
        }), (0, Qt.jsx)(Nk, {
          line: pB(rt, Bt),
          controller: kt
        })]
      })
    }

    function Lk(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Kt.g)(uB, rt.getView()),
        {
          t: kt
        } = (0, pt.B)(),
        St = function(tt) {
          const {
            t: rt
          } = (0, pt.B)();
          return "delivered" === tt.kind ? rt("greenvilleGame:tillieDelivered", {
            order: rt(tt.nameKey),
            gold: tt.gold
          }) : "sold" === tt.kind ? rt("greenvilleGame:tillieSold", {
            count: tt.count,
            gold: tt.gold
          }) : rt("greenvilleGame:tillieGreet")
        }(Bt.line),
        Nt = Bt.selectedProduce;
      if (null === Nt) return null;
      const gt = function(tt) {
        return tt.orders.filter((tt => tt.accepted && tt.ready)).length
      }(Bt);
      return (0, Qt.jsxs)(yr, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Qt.jsx)(NB, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kt("greenvilleGame:farmBoardLevel", {
              level: Bt.level
            })
          })
        }),
        tabs: (0, Qt.jsx)(Fr, {
          tabs: [{
            id: "orders",
            label: kt("greenvilleGame:farmBoardOrdersTab"),
            badge: gt > 0 && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: kt("greenvilleGame:farmBoardReadyCount", {
                count: gt
              })
            })
          }, {
            id: "stall",
            label: kt("greenvilleGame:farmBoardStallTab")
          }],
          selected: Bt.tab,
          onSelect: rt.selectTab
        }),
        status: {
          speaker: kt("greenvilleGame:farmTillieName"),
          line: St
        },
        children: ["orders" === Bt.tab && (0, Qt.jsx)(Bk, {
          view: Bt,
          controller: rt
        }), "stall" === Bt.tab && (0, Qt.jsx)(gk, {
          view: Bt,
          produce: Nt,
          controller: rt
        })]
      })
    }
    var Yk = Bt(65343);

    function Dk(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(JB, null);
      const {
        t: Bt
      } = (0, pt.B)(), kt = rt.getTracker();
      return null === kt ? null : (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Bt(kt.nameKey)
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kt.needs.map((tt => {
            let [rt, kt, St, Nt] = tt;
            return (0, Qt.jsxs)("li", {
              className: Mt()("GreenvilleTrackerRow", {
                Done: Nt >= St,
                Golden: null !== kt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Wt.e, {
                  itemName: rt,
                  amount: 0
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === kt ? (0, Yk.g)(Bt, rt) : Bt(kt)
              }), (0, Qt.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Nt, St), "/", St]
              })]
            }, `${rt}|${kt}`)
          }))
        }), kt.ready && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Bt("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const dk = "greenvillePlaceView",
      xk = "greenvilleMoodView";
    class nk {
      constructor(tt, rt) {
        this.publishPlace = tt, this.publishMood = rt, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      rn(tt) {
        const rt = performance.now();
        switch (tt[0]) {
          case "hudMood": {
            const [, Bt, kt, St, Nt, gt, Lt] = tt;
            return this.mood = {
              energy: Bt,
              earningsPercent: kt,
              breakEvenEnergy: St,
              restedEndsAt: Nt > 0 ? rt + Nt : 0,
              adBoosted: gt,
              luckPercent: Lt
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [rt, Bt, kt] = tt;
            this.place = {
              kind: rt,
              place: Bt,
              levels: kt
            };
            break
          }
          case "hudJob": {
            const [rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt] = tt;
            this.place = {
              kind: rt,
              place: Bt,
              job: kt,
              level: St,
              expInto: Nt,
              expNeeded: gt,
              status: null === Lt ? null : Uk(Lt),
              next: null === Yt ? null : {
                item: Yt[0],
                nameKey: Yt[1],
                level: Yt[2]
              },
              stats: Dt.map((tt => {
                let [rt, Bt, kt, St] = tt;
                return {
                  stat: rt,
                  value: Bt,
                  max: kt,
                  boosted: St
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt] = tt;
            this.place = {
              kind: Bt,
              houseName: kt,
              ownerName: St,
              isOwner: Nt,
              visitorsAllowed: gt,
              pvp: Lt,
              parkour: Yt,
              runStartedAt: Dt < 0 ? null : this.getRunStart(rt - Dt),
              bestTimes: dt.map((tt => {
                let [rt, Bt] = tt;
                return {
                  playerName: rt,
                  seconds: Bt
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [rt, Bt, kt] = tt;
            this.place = {
              kind: rt,
              eliminations: Bt,
              wins: kt
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(tt) {
        var rt;
        const Bt = "hudHome" === (null === (rt = this.place) || void 0 === rt ? void 0 : rt.kind) ? this.place.runStartedAt : null;
        return null !== Bt && Math.abs(Bt - tt) < 500 ? Bt : tt
      }
    }

    function Uk(tt) {
      switch (tt[0]) {
        case "hudTier":
          return {
            kind: tt[0], tierKey: tt[1], locked: tt[2]
          };
        case "hudBay":
          return {
            kind: tt[0], materialKey: tt[1], objectKey: tt[2], percent: tt[3]
          };
        case "hudBayEmpty":
          return {
            kind: tt[0]
          };
        case "hudFarmTier":
          return {
            kind: tt[0], goldenPercent: tt[1]
          }
      }
    }
    var Mk = Bt(6548),
      ik = Bt(1357),
      Wk = Bt(1117),
      fk = Bt(6778),
      Kk = Bt(1518),
      Zk = Bt(931);
    const Xk = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Qk = Zk.h.vx,
      wk = 1e3 * Qk,
      hk = Qk,
      Ok = hk + 2 * Qk,
      jk = 4 * Ok + hk;

    function Pk(tt, rt, Bt) {
      return rt >= tt.x0 && rt <= tt.x1 && Bt >= tt.z0 && Bt <= tt.z1
    }
    const ck = Xk.h,
      bk = Object.fromEntries(Object.entries(Xk.e).map((tt => {
        let [rt, {
          name: Bt
        }] = tt;
        return [rt, Bt]
      })));

    function mk(tt, rt) {
      return [wk + hk + tt * Ok, wk + hk + rt * Ok]
    }

    function yk() {
      const tt = [];
      ck.forEach(((rt, Bt) => {
        rt.forEach(((rt, kt) => {
          if ("residential" !== rt.kind) return;
          const [St, Nt] = mk(kt, Bt);
          for (const [Bt, gt, Lt] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) tt.push({
            chunk: [St / Qk + Bt, 0, Nt / Qk + gt],
            facing: Lt,
            neighbourhood: rt.name
          })
        }))
      }));
      const rt = wk + jk / 2,
        Bt = tt => {
          let {
            chunk: Bt
          } = tt;
          return Math.hypot(Bt[0] * Qk + Qk / 2 - rt, Bt[2] * Qk + Qk / 2 - rt)
        };
      return tt.sort(((tt, rt) => Bt(tt) - Bt(rt)))
    }
    const Fk = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      pk = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function ak(tt, rt) {
      switch (rt) {
        case "quarry":
          return bk.quarry;
        case "demolitionYard":
          return bk.industry;
        case "marketStreet":
          return bk.market;
        case "farm":
          return bk.farm;
        case "lumberMill":
          return bk.lumberMill;
        case "supermarket":
          return tt("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return tt(`greenvilleGame:${rt}`)
      }
    }

    function sk(tt) {
      let {
        controller: rt,
        children: Bt
      } = tt;
      (0, Kt.g)(dk, null);
      const [kt, Nt] = (0, St.useState)(null), [gt, Lt] = (0, St.useState)(null);
      (0, Mk.r)(gt, ".RightElements"),
      function(tt) {
        const rt = (0, fk.i)(it.v),
          Bt = (0, Wk.n)(ik.v);
        (0, St.useLayoutEffect)((() => {
          if (!tt || null === rt || !Bt) return;
          const kt = new ResizeObserver((() => {
            tt.style.setProperty("--greenville-top-bar-below", `${Math.ceil(rt-tt.getBoundingClientRect().top)}px`)
          }));
          return kt.observe(tt, {
            box: "border-box"
          }), () => {
            kt.disconnect(), tt.style.removeProperty("--greenville-top-bar-below")
          }
        }), [tt, rt, Bt])
      }(kt);
      const Yt = rt.getPlace(),
        Dt = "hudTown" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) ? Yt : null;
      return (0, Qt.jsx)(it.i, {
        placement: "topRight",
        children: (0, Qt.jsx)("div", {
          ref: Nt,
          className: "GreenvilleHudColumn",
          children: (0, Qt.jsxs)("div", {
            ref: Lt,
            className: "GreenvilleHudColumnStack",
            children: [Bt, Dt && (0, Qt.jsx)(Vk, {
              levels: Dt.levels
            }), "hudJob" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) && (0, Qt.jsx)(Tk, {
              job: Yt
            }), "hudHome" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) && Yt.bestTimes.length > 0 && (0, Qt.jsx)(uk, {
              home: Yt
            }), "hudSpleef" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) && (0, Qt.jsx)(kr.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, Qt.jsx)(Ck, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Yt.eliminations],
                  ["greenvilleGame:spleefWins", Yt.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Ck(tt) {
      let {
        rows: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return (0, Qt.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: rt.map((tt => {
          let [rt, kt] = tt;
          return (0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Bt(rt)
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, rr.f)(kt)
            })]
          }, rt)
        }))
      })
    }

    function Vk(tt) {
      let {
        levels: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Bt("greenvilleGame:jobs")
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: kt.map(((tt, kt) => {
            const St = rt[kt],
              Nt = Bt(`greenvilleGame:${tt}`);
            return (0, Qt.jsxs)("li", {
              className: Mt()("GreenvilleJobsStripJob", {
                Max: St >= 50
              }),
              "aria-label": Bt("greenvilleGame:jobLevel", {
                job: Nt,
                level: St
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Wt.e, {
                  itemName: Fk[tt],
                  amount: 0
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Nt
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Bt("greenvilleGame:levelShort", {
                  level: St
                })
              })]
            }, tt)
          }))
        })]
      })
    }

    function Tk(tt) {
      let {
        job: {
          stats: rt,
          next: Bt
        }
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [rt.length > 0 && (0, Qt.jsx)(kr.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, Qt.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: rt.map((tt => {
              let {
                stat: rt,
                value: Bt,
                max: St,
                boosted: Nt
              } = tt;
              return (0, Qt.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Qt.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: kt(pk[rt])
                }), (0, Qt.jsxs)("span", {
                  className: Mt()("GreenvilleTrackerValue", {
                    Boosted: Nt
                  }),
                  children: [(0, rr.f)(Bt), null !== St && `/${(0,rr.f)(St)}`]
                })]
              }, rt)
            }))
          })
        }), null !== Bt && (0, Qt.jsxs)(kr.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: kt("greenvilleGame:nextUnlock")
          }), (0, Qt.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Qt.jsx)(Wt.e, {
                itemName: Bt.item,
                amount: 0
              })
            }), (0, Qt.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Qt.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: kt(Bt.nameKey)
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: kt("greenvilleGame:unlockAtLevel", {
                  level: Bt.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function uk(tt) {
      let {
        home: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, pt.B)(), St = (0, BB.h)("hiddenPlayerNames");
      return (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Qt.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Qt.jsx)(wr.b, {
            name: "trophy"
          }), Bt("greenvilleGame:parkourBestTimes")]
        }), (0, Qt.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: rt.bestTimes.slice(0, 3).map(((tt, rt) => {
            let {
              playerName: Nt,
              seconds: gt
            } = tt;
            return (0, Qt.jsxs)("li", {
              className: Mt()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === rt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: rt + 1
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Kk.e)(Nt, St)
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Bt("greenvilleGame:parkourTime", {
                  seconds: gt.toLocaleString(kt.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${rt}|${Nt}`)
          }))
        })]
      })
    }
    const Jk = "greenvilleLevelUpsView";
    class Ak {
      constructor(tt) {
        this.publishReveals = tt, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = tt => {
          var rt, Bt;
          this.dispose(), this.heldAfterToken = null !== (rt = null === (Bt = this.reveals[0]) || void 0 === Bt ? void 0 : Bt.token) && void 0 !== rt ? rt : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), tt)
        }, this.celebrate = (tt, rt) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: tt,
            gold: rt,
            token: ++this.token
          }])
        }, this.revealed = tt => {
          this.setReveals(this.reveals.filter((rt => rt.token !== tt)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((tt => tt.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      rn(tt) {
        const [rt, Bt, kt] = tt;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: rt,
          level: Bt,
          unlocks: kt.map((tt => {
            let [rt, Bt, kt] = tt;
            return {
              item: rt,
              nameKey: Bt,
              level: kt
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(tt) {
        this.reveals = tt, this.publishReveals(this.getReveals())
      }
    }
    const qk = [{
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
      zk = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      lk = Array.from({
        length: 16
      }, ((tt, rt) => ({
        "--angle": 360 * rt / 16 + rt % 3 * 7 + "deg",
        "--distance": 5 + rt % 4 * 1.2 + "rem",
        "--delay": rt % 5 * 30 + "ms"
      })));

    function ek(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(Jk, null);
      const Bt = rt.getReveals();
      return 0 === Bt.length ? null : (0, mt.createPortal)((0, Qt.jsx)(Hk, {
        reveal: Bt[0],
        onDone: rt.revealed
      }, Bt[0].token), document.body)
    }

    function Hk(tt) {
      let {
        reveal: rt,
        onDone: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), Nt = (0, St.useRef)(null), gt = "levelUp" === rt.kind ? rt.unlocks : [], Lt = 0 === gt.length ? 2600 : 4200;
      return (0, St.useLayoutEffect)((() => {
        const tt = document.querySelector(".GreenvilleTopBar");
        tt && Nt.current.style.setProperty("--top-bar-bottom", `${tt.getBoundingClientRect().bottom}px`)
      }), []), (0, St.useEffect)((() => {
        const tt = Nt.current.animate(qk, {
          duration: Lt,
          fill: "both"
        });
        return tt.onfinish = () => {
          Bt(rt.token)
        }, () => {
          tt.onfinish = null, tt.cancel()
        }
      }), [rt, Lt, Bt]), (0, Qt.jsxs)("div", {
        ref: Nt,
        className: Mt()("GreenvilleLevelUpReveal", {
          Plain: 0 === gt.length
        }),
        style: {
          "--reveal-ms": `${Lt}ms`,
          "--unlock-count": gt.length
        },
        role: "status",
        children: [gt.length > 0 && (0, Qt.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Qt.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: lk.map(((tt, rt) => (0, Qt.jsx)("span", {
                style: tt
              }, rt)))
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: gt.map((tt => (0, Qt.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Qt.jsx)(Wt.e, {
                  itemName: tt.item,
                  amount: 0
                })
              }, `${tt.level}|${tt.nameKey}`)))
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === rt.kind && (0, Qt.jsx)(vk, {
            levelUp: rt
          }), "celebration" === rt.kind && (0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: kt(zk[rt.celebration], {
              gold: (0, rr.f)(rt.gold)
            })
          })]
        })]
      })
    }

    function vk(tt) {
      let {
        levelUp: {
          job: rt,
          level: Bt,
          unlocks: kt
        }
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), Nt = St(`greenvilleGame:${rt}`);
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [kt.length > 0 && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: St("greenvilleGame:levelUpUnlockHeading", {
              job: Nt,
              level: 1 === kt.length ? kt[0].level : Bt
            })
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: kt.map((tt => (0, Qt.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: St(tt.nameKey)
            }, `${tt.level}|${tt.nameKey}`)))
          })]
        }), 0 === kt.length && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: St("greenvilleGame:levelUpHeading")
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: St("greenvilleGame:jobLevel", {
              job: Nt,
              level: Bt
            })
          })]
        })]
      })
    }
    const Ik = "greenvilleMarketView";

    function Gk(tt) {
      return tt.map((tt => {
        let [rt, Bt, kt, St, Nt, gt] = tt;
        return {
          key: `${rt}|${Bt}|${kt}|${St}|${Nt}`,
          icon: rt,
          target: [Bt, kt, St],
          item: Nt,
          label: gt
        }
      }))
    }

    function Rk(tt, rt) {
      return rt > 0 ? tt + rt : 0
    }
    class Ek {
      constructor(tt) {
        this.Fx = tt, this.view = null
      }
      getView() {
        return this.view
      }
      rn(tt) {
        const rt = performance.now();
        switch (tt[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Bt, kt, St, Nt, gt, Lt] = tt;
            this.view = {
              job: {
                kind: Bt,
                goods: kt,
                shelves: Nt,
                speedyEndsAt: Rk(rt, gt),
                onTimeEndsAt: Rk(rt, Lt)
              },
              waypoints: Gk(St)
            };
            break
          }
          case "marketStock": {
            const [Bt, kt, St, Nt, gt] = tt;
            this.view = {
              job: {
                kind: Bt,
                goods: kt,
                shelves: [],
                speedyEndsAt: Rk(rt, Nt),
                onTimeEndsAt: Rk(rt, gt)
              },
              waypoints: Gk(St)
            };
            break
          }
          case "marketDeliver": {
            const [Bt, kt, St, Nt, gt, Lt] = tt;
            this.view = {
              job: {
                kind: Bt,
                parcelsLeft: kt,
                delivered: St,
                gold: Nt,
                endsAt: rt + Lt
              },
              waypoints: Gk(gt)
            };
            break
          }
        }
        this.Fx(this.view)
      }
    }
    var tS = Bt(42459);
    const rS = [{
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

    function BS(tt) {
      var rt;
      let {
        controller: Bt
      } = tt;
      (0, Kt.g)(Ik, null);
      const kt = null === (rt = Bt.getView()) || void 0 === rt ? void 0 : rt.job;
      return "marketDeliver" !== (null === kt || void 0 === kt ? void 0 : kt.kind) ? null : (0, Qt.jsx)(it.i, {
        placement: "topCentre",
        children: (0, Qt.jsx)(kS, {
          endsAt: kt.endsAt,
          delivered: kt.delivered
        })
      })
    }

    function kS(tt) {
      let {
        endsAt: rt,
        delivered: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), Nt = (0, tS.j)(rt), gt = (0, St.useRef)(null), Lt = (0, St.useRef)(null), Yt = (0, St.useRef)({
        endsAt: rt,
        delivered: Bt
      }), [Dt, xt] = (0, St.useState)(null);
      return (0, St.useLayoutEffect)((() => {
        const tt = Bt > Yt.current.delivered ? Math.round((rt - Yt.current.endsAt) / 1e3) : 0;
        var kt;
        (Yt.current = {
          endsAt: rt,
          delivered: Bt
        }, tt <= 0) || (xt((rt => {
          var Bt;
          return {
            seconds: tt,
            token: (null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.token) && void 0 !== Bt ? Bt : 0) + 1
          }
        })), (0, dt.d)() || (null === (kt = Lt.current) || void 0 === kt || kt.cancel(), Lt.current = gt.current.animate(rS, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [rt, Bt]), (0, St.useEffect)((() => () => {
        var tt;
        null === (tt = Lt.current) || void 0 === tt || tt.cancel()
      }), []), (0, Qt.jsxs)("div", {
        className: Mt()("GreenvilleMarketCountdown Market", {
          Urgent: Nt < 10
        }),
        role: "timer",
        children: [(0, Qt.jsx)("div", {
          ref: gt,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, tS.e)(Nt)
        }), null !== Dt && (0, Qt.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            xt(null)
          },
          children: kt("greenvilleGame:marketCountdownAdded", {
            seconds: Dt.seconds
          })
        }, Dt.token)]
      })
    }

    function SS(tt) {
      var rt;
      let {
        controller: Bt
      } = tt;
      (0, Kt.g)(Ik, null);
      const kt = null === (rt = Bt.getView()) || void 0 === rt ? void 0 : rt.job;
      return kt ? (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === kt.kind && (0, Qt.jsx)(LS, {
          shift: kt
        }), "marketDeliver" !== kt.kind && (0, Qt.jsx)(NS, {
          task: kt
        })]
      }) : null
    }

    function NS(tt) {
      let {
        task: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)(), kt = "marketPick" === rt.kind && rt.goods.every((tt => {
        let [, rt] = tt;
        return 0 === rt
      }));
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Bt("marketPick" === rt.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: rt.goods.map((tt => {
            let [rt, kt, St] = tt;
            return (0, Qt.jsxs)("li", {
              className: Mt()("GreenvilleTrackerRow", {
                Done: 0 === kt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Wt.e, {
                  itemName: rt,
                  amount: 0
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Yk.g)(Bt, rt)
              }), (0, Qt.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [St - kt, "/", St]
              })]
            }, rt)
          }))
        }), kt && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Bt("greenvilleGame:marketPanelReturn")
        }), (0, Qt.jsx)(gS, {
          speedyEndsAt: rt.speedyEndsAt,
          onTimeEndsAt: rt.onTimeEndsAt
        })]
      })
    }

    function gS(tt) {
      let {
        speedyEndsAt: rt,
        onTimeEndsAt: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), St = (0, tS.j)(rt), Nt = (0, tS.j)(Bt);
      return St > 0 ? (0, Qt.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: kt("greenvilleGame:marketPanelSpeedy", {
          seconds: St
        })
      }) : Nt > 0 ? (0, Qt.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: kt("greenvilleGame:marketPanelOnTime", {
          seconds: Nt
        })
      }) : null
    }

    function LS(tt) {
      let {
        shift: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Bt("greenvilleGame:marketPanelDeliveries")
        }), (0, Qt.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Bt("greenvilleGame:marketPanelParcels")
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: rt.parcelsLeft
            })]
          }), (0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Bt("greenvilleGame:marketPanelDelivered")
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: rt.delivered
            })]
          }), (0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Bt("greenvilleGame:marketPanelEarned")
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Qt.jsx)(Wt.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, rr.f)(rt.gold)
            })]
          })]
        }), 0 === rt.parcelsLeft && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Bt("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var YS = Bt(65157);
    const DS = [1, .8, .2],
      dS = .02,
      xS = [];
    class nS {
      constructor(tt, rt) {
        this.api = tt, this.market = rt, this.shelves = xS, this.goods = new Map
      }
      frame() {
        var tt;
        const rt = null === (tt = this.market.getView()) || void 0 === tt ? void 0 : tt.job,
          Bt = "marketPick" === (null === rt || void 0 === rt ? void 0 : rt.kind) ? rt.shelves : xS;
        if (Bt !== this.shelves) {
          this.shelves = Bt;
          for (const [tt, rt] of this.goods) {
            Bt.some((rt => {
              let [Bt] = rt;
              return Bt === tt
            })) || (this.disposeMeshes(rt), this.goods.delete(tt))
          }
          for (const [tt, rt] of Bt) this.goods.has(tt) || this.goods.set(tt, [this.buildMesh(rt, !1), this.buildMesh(rt, !0)])
        }
      }
      dispose() {
        for (const tt of this.goods.values()) this.disposeMeshes(tt);
        this.goods.clear(), this.shelves = xS
      }
      buildMesh(tt, rt) {
        const Bt = [tt[0], tt[1], tt[2]],
          kt = [],
          St = [];
        for (let Nt = 0; Nt < tt.length; Nt += 6) {
          const gt = [tt[Nt] - Bt[0] - dS, tt[Nt + 1] - Bt[1] - dS, tt[Nt + 2] - Bt[2] - dS],
            Lt = [tt[Nt + 3] - Bt[0] + dS, tt[Nt + 4] - Bt[1] + dS, tt[Nt + 5] - Bt[2] + dS],
            Yt = [Lt[0] - gt[0], Lt[1] - gt[1], Lt[2] - gt[2]],
            Dt = [(gt[0] + Lt[0]) / 2, (gt[1] + Lt[1]) / 2, (gt[2] + Lt[2]) / 2];
          rt ? (0, YS.b)(kt, St, Dt, Yt, .06) : (0, YS.j)(kt, St, Dt, Yt)
        }
        return this.api.createGameMesh({
          positions: kt,
          indices: St
        }, {
          rgb: DS,
          alpha: rt ? .85 : .14
        }, Bt)
      }
      disposeMeshes(tt) {
        for (const rt of tt) this.api.disposeGameMesh(rt)
      }
    }
    const US = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      MS = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function iS(tt) {
      let {
        market: rt,
        markers: Bt
      } = tt;
      (0, Kt.g)(Ik, null);
      const kt = rt.getView();
      if (null === kt || void 0 === kt || !kt.waypoints.length) return null;
      const {
        job: St,
        waypoints: Nt
      } = kt, gt = "marketDeliver" === St.kind ? [] : St.goods;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Nt.map((tt => {
          var rt, kt;
          return (0, Qt.jsx)(WS, {
            waypoint: tt,
            left: null !== (rt = null === (kt = gt.find((rt => {
              let [Bt] = rt;
              return Bt === tt.item
            }))) || void 0 === kt ? void 0 : kt[1]) && void 0 !== rt ? rt : null,
            bind: Bt.waypoints.bindMarker(tt.key)
          }, tt.key)
        }))
      })
    }

    function WS(tt) {
      let {
        waypoint: {
          icon: rt,
          item: Bt,
          label: kt
        },
        left: St,
        bind: Nt
      } = tt;
      return (0, Qt.jsxs)(fS, {
        bind: Nt,
        look: MS[rt],
        label: kt,
        children: [null !== Bt && (0, Qt.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Qt.jsx)(Wt.e, {
            itemName: Bt,
            amount: 0
          })
        }), null !== St && (0, Qt.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", St]
        }), null === Bt && (0, Qt.jsx)(wr.b, {
          name: US[rt]
        })]
      })
    }

    function fS(tt) {
      let {
        bind: rt,
        look: Bt,
        label: kt,
        extra: St,
        children: Nt
      } = tt;
      return (0, Qt.jsxs)("div", {
        ref: rt,
        className: Mt()("GreenvilleMarketWaypoint", {
          House: "house" === Bt,
          Shelf: "shelf" === Bt
        }),
        children: ["house" === Bt && (0, Qt.jsx)(KS, {}), (0, Qt.jsx)(kr.d, {
          level: "plain" === Bt ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: Nt
        }), St, (0, Qt.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== kt && (0, Qt.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: kt
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function KS() {
      const tt = (0, St.useRef)(null);
      return (0, zB.e)(tt), (0, Qt.jsx)("span", {
        ref: tt,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const ZS = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class XS {
      constructor(tt) {
        this.market = tt, this.waypoints = new Dt.b(ZS, "greenvilleGame:marketDistance")
      }
      frame(tt, rt) {
        this.waypoints.setRender(tt);
        const Bt = this.market.getView();
        if (Bt && this.waypoints.hasMarkers())
          for (const {
              key: kt,
              icon: St,
              target: Nt
            }
            of Bt.waypoints) {
            const [tt, gt, Lt] = Nt;
            if (this.waypoints.update(kt, tt, gt + 1, Lt, rt), "marketShelf" === St && "marketPick" === Bt.job.kind) {
              const Bt = null !== rt && Math.hypot(tt - rt[0], Lt - rt[2]) < 6;
              this.waypoints.toggleClass(kt, "Near", Bt)
            }
          }
      }
    }
    const QS = "greenvilleMapView",
      wS = {
        open: !1
      };
    class hS extends Kr {
      constructor(tt, rt, Bt) {
        super(wS, tt, rt), this.nav = Bt, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(tt) {
        super.set(tt), this.nav.setFullMapOpen(tt.open)
      }
    }
    var OS = Bt(65606),
      jS = Bt(65620);
    const PS = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function cS(tt, rt) {
      return rt.map(((rt, Bt) => {
        const kt = rt.lastIndexOf(" "),
          St = rt.slice(kt + 1);
        let Nt = PS[St];
        return void 0 === Nt && (console.warn(`Greenville street "${rt}" has no suffix abbreviation`), Nt = St), {
          axis: tt,
          line: Bt,
          name: rt,
          shortName: rt.slice(0, kt),
          suffix: Nt
        }
      }))
    }
    const bS = {
        eastWest: cS("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: cS("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      mS = {
        kind: "outside"
      };

    function yS(tt, rt, Bt) {
      return 100 * (tt + 1) + rt + (Bt ? 1 : 0)
    }

    function FS(tt, rt, Bt, kt) {
      return {
        x0: wk + tt,
        z0: wk + rt,
        x1: wk + tt + Bt - 1,
        z1: wk + rt + kt - 1
      }
    }
    let pS = null;

    function aS(tt, rt, Bt, kt) {
      if (kt && "outside" !== kt.kind) {
        const {
          box: Bt
        } = kt;
        if (!Pk(Bt, tt, rt) && Pk({
            x0: Bt.x0 - 2,
            z0: Bt.z0 - 2,
            x1: Bt.x1 + 2,
            z1: Bt.z1 + 2
          }, tt, rt)) return kt
      }
      return function(tt, rt, Bt) {
        const {
          eastWest: kt,
          northSouth: St
        } = bS;
        switch (tt.kind) {
          case "outside":
            return mS;
          case "street": {
            const rt = tt.segment * Ok + hk,
              Bt = tt.line * Ok;
            return {
              kind: "street",
              box: "eastWest" === tt.axis ? FS(rt, Bt, Ok - hk, hk) : FS(Bt, rt, hk, Ok - hk),
              street: bS[tt.axis][tt.line],
              block: 100 * (tt.segment + 1)
            }
          }
          case "junction": {
            const Nt = FS(tt.column * Ok, tt.row * Ok, hk, hk),
              gt = [kt[tt.row], St[tt.column]],
              Lt = "street" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) ? Bt.street : "junction" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) ? Bt.along : null,
              Yt = Lt && gt.includes(Lt) ? Lt : Math.abs(Math.sin(rt)) > Math.abs(Math.cos(rt)) ? gt[0] : gt[1];
            return {
              kind: "junction",
              box: Nt,
              along: Yt,
              cross: Yt === gt[0] ? gt[1] : gt[0]
            }
          }
          case "plot": {
            const rt = tt.column * Ok + hk + tt.dx * hk,
              Bt = tt.row * Ok + hk + tt.dz * hk,
              St = 0 === tt.dz;
            return {
              kind: "plot",
              box: FS(rt, Bt, hk, hk),
              plotId: (Nt = (wk + rt) / hk, gt = (wk + Bt) / hk, pS || (pS = new Map(yk().map(((tt, rt) => {
                let {
                  chunk: Bt
                } = tt;
                return [`${Bt[0]},${Bt[2]}`, rt + 1]
              })))), pS.get(`${Nt},${gt}`)),
              number: yS(tt.column, 0 === tt.dx ? 30 : 70, St),
              street: kt[St ? tt.row : tt.row + 1],
              neighbourhood: tt.neighbourhood
            }
          }
          case "tile": {
            const {
              column: rt,
              row: Bt,
              district: St
            } = tt;
            return {
              kind: "tile",
              box: FS(rt * Ok + hk, Bt * Ok + hk, Ok - hk, Ok - hk),
              district: St,
              number: yS(rt, 50, !0),
              street: kt[Bt]
            }
          }
        }
        var Nt, gt
      }(function(tt, rt) {
        const Bt = tt - wk,
          kt = rt - wk;
        if (Bt < 0 || kt < 0 || Bt >= jk || kt >= jk) return {
          kind: "outside"
        };
        const St = Math.floor(Bt / Ok),
          Nt = Math.floor(kt / Ok),
          gt = Bt - St * Ok - hk,
          Lt = kt - Nt * Ok - hk;
        if (gt < 0 && Lt < 0) return {
          kind: "junction",
          column: St,
          row: Nt
        };
        if (Lt < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Nt,
          segment: St
        };
        if (gt < 0) return {
          kind: "street",
          axis: "northSouth",
          line: St,
          segment: Nt
        };
        const Yt = ck[Nt][St];
        return "residential" === Yt.kind ? {
          kind: "plot",
          column: St,
          row: Nt,
          dx: Math.floor(gt / hk),
          dz: Math.floor(Lt / hk),
          neighbourhood: Yt.name
        } : {
          kind: "tile",
          column: St,
          row: Nt,
          district: Yt.district
        }
      }(tt, rt), Bt, kt)
    }

    function sS(tt) {
      switch (tt.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${tt.along.name}|${tt.cross.name}`;
        case "plot":
        case "tile":
          return `${tt.kind}|${tt.number}|${tt.street.name}`;
        case "street":
          return `street|${tt.block}|${tt.street.name}`
      }
    }
    const CS = Zk.h.vx,
      VS = {
        origin: wk,
        size: jk,
        kr: -2 * CS,
        Sr: 4 * CS
      },
      TS = new Set(["quarry", "industry"]);
    const uS = {
        origin: 1562 * CS,
        size: 13 * CS,
        kr: 0,
        Sr: 5 * CS
      },
      JS = Bt.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var AS = Bt(65635),
      qS = Bt(65615),
      zS = Bt(43347),
      lS = Bt(43338),
      oS = Bt(956);
    const eS = Zk.h.vx;
    class HS {
      constructor(tt, rt, Bt) {
        this.api = tt, this.map = rt, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(eS, eS), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.nM = !1, this.ids = new Uint16Array(eS * eS), this.tops = new Int32Array(eS * eS), this.edgeIds = new Uint16Array(eS), this.edgeTops = new Int32Array(eS), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = tt => {
          this.cancelIdle = null;
          let rt = !1;
          const Bt = performance.now();
          let kt = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const St of this.order) {
              if (!this.readVersions(St)) continue;
              const Nt = !tt.didTimeout && tt.timeRemaining() < 2;
              if (!kt && (Nt || performance.now() - Bt > 6)) {
                rt = !0;
                break
              }
              kt = !1, this.versions.set(this.current, St * this.layers), this.paint(St % this.columns, Math.floor(St / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(rt ? 0 : 500)
        };
        const {
          origin: kt,
          size: St,
          kr: Nt,
          Sr: gt
        } = rt.area;
        this.columns = St / eS, this.lowestLayer = Nt / eS, this.layers = (gt - Nt) / eS, this.plots = new Set(Bt.map((tt => {
          let {
            chunkX: rt,
            chunkZ: Bt
          } = tt;
          return Bt * this.columns + rt
        }))), this.heights = new Int32Array(St * St).fill(zS.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = St, this.canvas.height = St, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Bt.length ? (this.focusOn(kt + St / 2, kt + St / 2), Promise.all([(0, lS.c)(), this.drawBakedMap()]).then((tt => {
          let [rt] = tt;
          this.colours = {
            lookup: rt,
            drawn: rt.getDrawnIds()
          }
        }), (tt => {
          console.error("Greenville map: block colours failed to load", tt)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(tt) {
        this.host = tt, null === tt || void 0 === tt || tt.replaceChildren(this.canvas)
      }
      focusOn(tt, rt) {
        const {
          columns: Bt
        } = this, {
          origin: kt
        } = this.map.area, St = Math.min(Bt - 1, Math.max(0, Math.floor((tt - kt) / eS))), Nt = Math.min(Bt - 1, Math.max(0, Math.floor((rt - kt) / eS)));
        St === this.focus.column && Nt === this.focus.row || (this.focus = {
          column: St,
          row: Nt
        }, this.order = [...this.plots].sort(((tt, rt) => Math.hypot(tt % Bt - St, Math.floor(tt / Bt) - Nt) - Math.hypot(rt % Bt - St, Math.floor(rt / Bt) - Nt))))
      }
      forget(tt, rt) {
        const Bt = rt * this.columns + tt;
        this.stale[Bt] = 1, this.versions.fill(NaN, Bt * this.layers, (Bt + 1) * this.layers)
      }
      dispose() {
        var tt, rt;
        null !== this.timer && clearTimeout(this.timer), null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.host = null, this.nM = !0, null === (rt = this.baked) || void 0 === rt || rt.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const tt = await fetch(this.map.imageUrl);
          if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
          const rt = await createImageBitmap(await tt.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.nM) return void rt.close();
          this.baked = rt, this.context.drawImage(rt, 0, 0)
        } catch (tt) {
          console.error("Greenville map: the baked map failed to load", tt)
        }
      }
      schedule(tt) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, oS.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), tt)
      }
      readVersions(tt) {
        const {
          origin: rt
        } = this.map.area, Bt = rt / eS + tt % this.columns, kt = rt / eS + Math.floor(tt / this.columns);
        let St = !1;
        for (let gt = 0; gt < this.layers; gt++) {
          var Nt;
          const rt = null !== (Nt = this.api.getChunkVersion(Bt, this.lowestLayer + gt, kt)) && void 0 !== Nt ? Nt : 0;
          this.current[gt] = rt, St ||= rt !== this.versions[tt * this.layers + gt]
        }
        return St
      }
      repaintIfPainted(tt, rt) {
        const Bt = rt * this.columns + tt;
        tt < this.columns && rt < this.columns && 1 === this.painted[Bt] && this.versions.fill(NaN, Bt * this.layers, (Bt + 1) * this.layers)
      }
      storeHeights(tt, rt) {
        const {
          size: Bt
        } = this.map.area;
        let kt = !1,
          St = !1;
        for (let Nt = 0; Nt < this.ids.length; Nt++) {
          const gt = Nt % eS,
            Lt = Math.floor(Nt / eS),
            Yt = (rt * eS + Lt) * Bt + tt * eS + gt,
            Dt = 0 === this.ids[Nt] ? zS.e : this.tops[Nt];
          this.heights[Yt] !== Dt && (kt ||= gt === eS - 1, St ||= Lt === eS - 1, this.heights[Yt] = Dt)
        }
        kt && this.repaintIfPainted(tt + 1, rt), St && this.repaintIfPainted(tt, rt + 1)
      }
      readEdgeHeights(tt, rt, Bt, kt, St) {
        const {
          origin: Nt,
          size: gt,
          kr: Lt,
          Sr: Yt
        } = this.map.area;
        this.api.readColumnTops(tt, rt, Bt, kt, Lt, Yt, St, this.edgeIds, this.edgeTops);
        const Dt = Bt - tt;
        for (let dt = 0; dt < eS; dt++) {
          const Bt = (rt - Nt + Math.floor(dt / Dt)) * gt + tt - Nt + dt % Dt;
          this.heights[Bt] = 0 === this.edgeIds[dt] ? zS.e : this.edgeTops[dt]
        }
      }
      paint(tt, rt, Bt, kt) {
        const {
          origin: St,
          size: Nt,
          kr: gt,
          Sr: Lt
        } = this.map.area, Yt = rt * this.columns + tt, Dt = 1 === this.stale[Yt];
        this.stale[Yt] = 0;
        const dt = St + tt * eS,
          xt = St + rt * eS,
          nt = Nt - (tt + 1) * eS,
          {
            ids: Ut,
            tops: Mt,
            heights: it
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Dt && (this.context.clearRect(nt, rt * eS, eS, eS), this.baked && this.context.drawImage(this.baked, nt, rt * eS, eS, eS, nt, rt * eS, eS, eS), Ut.fill(0), this.storeHeights(tt, rt)));
        this.painted[Yt] = 1, this.api.readColumnTops(dt, xt, dt + eS, xt + eS, gt, Lt, kt, Ut, Mt), this.storeHeights(tt, rt), this.plots.has(Yt - 1) || this.readEdgeHeights(dt - 1, xt, dt, xt + eS, kt), this.plots.has(Yt - this.columns) || this.readEdgeHeights(dt, xt - 1, dt + eS, xt, kt);
        const Wt = this.image.data;
        for (let ft = 0; ft < eS; ft++)
          for (let kt = 0; kt < eS; kt++) {
            const St = 4 * (ft * eS + eS - 1 - kt),
              gt = Ut[ft * eS + kt];
            if (0 === gt) {
              Wt[St + 3] = 0;
              continue
            }
            const Lt = tt * eS + kt,
              Yt = rt * eS + ft;
            Bt.drawPixel(Wt, St, gt, Mt[ft * eS + kt], it[(Yt - 1) * Nt + Lt], it[Yt * Nt + Lt - 1])
          }
        this.context.putImageData(this.image, nt, rt * eS)
      }
    }
    const vS = 5 * Math.PI / 180,
      IS = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class GS {
      constructor(tt) {
        this.onTerrainHost = tt, this.terrainHost = null, this.Nn = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...IS
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = tt => {
          this.terrainHost = tt, this.onTerrainHost()
        }, this.mountWorld = tt => {
          var rt;
          this.Nn = tt, this.written = {
            ...IS
          }, null === (rt = this.worldResize) || void 0 === rt || rt.disconnect(), this.worldResize = null, tt && (this.worldResize = new ResizeObserver((tt => {
            let [rt] = tt;
            this.worldPx = {
              width: rt.contentRect.width,
              height: rt.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(tt))
        }, this.mountArrow = tt => {
          var rt;
          this.arrowTrack = tt, this.arrow = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".GreenvilleNavArrow")) && void 0 !== rt ? rt : null, this.written = {
            ...IS
          }
        }, this.mountGoal = tt => {
          this.goalTrack = tt, tt && (tt.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(tt) {
        this.goal = tt, this.goalTrack && (this.goalTrack.hidden = null === tt), this.written.left = NaN
      }
      write(tt, rt, Bt, kt, St, Nt, gt) {
        const {
          Nn: Lt,
          arrowTrack: Yt,
          arrow: Dt,
          written: dt
        } = this;
        if (!Lt || !Yt || !Dt) return;
        const xt = Math.abs(Math.atan2(Math.sin(Bt - dt.heading), Math.cos(Bt - dt.heading))),
          nt = Nt !== dt.scale,
          {
            width: Ut,
            height: Mt
          } = this.worldPx,
          it = nt || !(Math.hypot((kt - dt.left) * Ut, (St - dt.top) * Mt) < 1),
          Wt = nt || !(Math.hypot(tt - dt.u, rt - dt.v) * Math.min(Ut, Mt) * Nt < 1);
        it && (this.written.left = kt, this.written.top = St, Lt.style.transform = `translate(${100*kt}%, ${100*St}%) scale(${Nt})`, this.writeGoal(kt, St, Nt)), Wt && (this.written.u = tt, this.written.v = rt, Yt.style.transform = `translate(${100*tt}%, ${100*rt}%)`), (nt || xt >= vS) && (Dt.style.transform = `translate(-50%, -50%) scale(${1/Nt}) rotate(${180+180*Bt/Math.PI}deg)`, this.written.heading = Bt), nt && (Lt.style.setProperty("--greenville-map-unzoom", String(1 / Nt)), Lt.style.setProperty("--greenville-map-fade", String(gt)), this.written.scale = Nt)
      }
      writeGoal(tt, rt, Bt) {
        const {
          goal: kt,
          goalTrack: St
        } = this;
        if (!kt || !St) return;
        const Nt = tt + kt[0] * Bt - .5,
          gt = rt + kt[1] * Bt - .5,
          Lt = Math.min(1, .4 / Math.max(Math.abs(Nt), Math.abs(gt)));
        St.style.transform = `translate(${100*(.5+Nt*Lt)}%, ${100*(.5+gt*Lt)}%)`
      }
    }
    const RS = "greenvilleNavAddress",
      ES = "greenvilleNavPlots",
      tN = "greenvilleNavMarkers",
      rN = {
        kind: "outside"
      };
    class BN {
      constructor(tt, rt, Bt, kt) {
        this.map = tt, this.publishAddress = rt, this.publishPlots = Bt, this.publishMarkers = kt, this.address = rN, this.addressKey = sS(rN), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = qS.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new GS(this.placeTerrain), this.fullMap = new GS(this.placeTerrain);
        const {
          origin: St,
          size: Nt
        } = tt.area;
        this.logLocalScale = Math.log(Nt / 80), this.plots = {
          plots: (tt.city ? yk() : []).map(((tt, rt) => {
            let {
              chunk: Bt,
              facing: kt
            } = tt;
            return {
              plotId: rt + 1,
              chunkX: Bt[0] - St / Zk.h.vx,
              chunkZ: Bt[2] - St / Zk.h.vx,
              facing: kt,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(tt) {
        this.terrain = new HS(tt, this.map, this.plots.plots)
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
      setGoal(tt) {
        const {
          origin: rt,
          size: Bt
        } = this.map.area;
        this.minimap.setGoal(tt && [(rt + Bt - tt.x) / Bt, (tt.z - rt) / Bt])
      }
      rn(tt) {
        const rt = [...this.plots.plots];
        for (const [Nt, gt, Lt] of "plotsAll" === tt[0] ? tt[1] : [tt[1]]) {
          const tt = rt[Nt - 1];
          var Bt;
          if (tt.state === gt && tt.mine === Lt || (rt[Nt - 1] = {
              ...tt,
              state: gt,
              mine: Lt
            }), tt.state !== gt) null === (Bt = this.terrain) || void 0 === Bt || Bt.forget(tt.chunkX, tt.chunkZ)
        }
        this.plots = {
          plots: rt,
          animate: "plotsOne" === tt[0]
        };
        const kt = rt.find((tt => tt.mine)),
          St = this.map.area.origin / Zk.h.vx;
        this.homeGate = kt ? function(tt, rt, Bt) {
          const kt = tt[0] * Qk,
            St = tt[2] * Qk,
            Nt = Qk / 2 + .5;
          return "north" === rt ? [kt + Nt, St - Bt] : [kt + Qk - Nt, St + Qk + Bt]
        }([kt.chunkX + St, 0, kt.chunkZ + St], kt.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(tt) {
        this.markers = tt.map((tt => {
          const [rt, Bt] = [this.toMapUnits(tt[2]), this.toMapUnits(tt[3])];
          return "mapPlace" === tt[0] ? {
            kind: "place",
            place: tt[1],
            x: rt,
            z: Bt
          } : {
            kind: "npc",
            face: null === tt[1] ? "npc" : `npc_${tt[1]}`,
            x: rt,
            z: Bt
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(tt) {
        tt !== this.fullMapOpen && (this.fullMapOpen = tt, this.fullMapZoom = qS.d, this.placeTerrain())
      }
      setFullMapZoom(tt) {
        this.fullMapZoom = tt
      }
      frame(tt, rt, Bt) {
        if (!rt) return;
        const kt = Math.floor(rt[0]),
          St = Math.floor(rt[1]),
          Nt = Math.floor(rt[2]),
          {
            origin: gt,
            size: Lt
          } = this.map.area;
        if (kt !== this.block.x || St !== this.block.y || Nt !== this.block.z) {
          kt === this.block.x && Nt === this.block.z || (this.terrain.focusOn(kt, Nt), this.address = aS(kt, Nt, tt.cameraHeading, this.address)), this.block = {
            x: kt,
            y: St,
            z: Nt
          };
          const rt = this.map.city && (Yt = this.address, Dt = St, dt = this.inSewers, !(Dt >= (dt ? -1 : -3)) && ("street" === Yt.kind || "junction" === Yt.kind || "tile" === Yt.kind && !TS.has(Yt.district))),
            Bt = sS(this.address);
          Bt === this.addressKey && rt === this.inSewers || (this.addressKey = Bt, this.inSewers = rt, this.publishAddress(this.address))
        }
        var Yt, Dt, dt;
        const xt = performance.now(),
          nt = function(tt, rt, Bt, kt) {
            return !tt || kt || "tile" === rt.kind && "quarry" === rt.district ? 1 : Bt || "plot" !== rt.kind && "tile" !== rt.kind ? 0 : 1
          }(this.map.city, this.address, Bt, this.inSewers);
        if (this.zoom !== nt) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const tt = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(xt - this.lastFrameMs) / 150);
          this.zoom += (nt - this.zoom) * (Number.isNaN(tt) ? 1 : tt), Math.abs(nt - this.zoom) < .002 && (this.zoom = nt)
        }
        this.lastFrameMs = xt;
        const Ut = (gt + Lt - rt[0]) / Lt,
          Mt = (rt[2] - gt) / Lt,
          it = tt.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: tt,
            x: rt,
            y: Bt
          } = this.fullMapZoom;
          this.fullMap.write(Ut, Mt, it, rt, Bt, tt, 0)
        } else if (this.isMapShown()) {
          const tt = Math.exp(this.zoom * this.logLocalScale),
            rt = Ut + (.5 - Ut) * this.zoom - Ut * tt,
            Bt = Mt + (.5 - Mt) * this.zoom - Mt * tt;
          this.minimap.write(Ut, Mt, it, rt, Bt, tt, this.zoom)
        }
      }
      toMapUnits(tt) {
        return (tt - this.map.area.origin) / Zk.h.vx
      }
    }
    const kN = jk / Zk.h.vx,
      SN = `matrix(-1 0 0 1 ${kN} 0)`,
      NN = .08,
      gN = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      LN = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      YN = {
        quarry: Fk.mining,
        industry: Fk.demolition,
        market: Fk.market,
        lumberMill: Fk.woodcutting,
        farm: Fk.farming,
        dealership: "Light Blue Car"
      },
      DN = {
        drillBay: Fk.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Fk.demolition,
        farmField: Fk.farming,
        woods: Fk.woodcutting
      },
      dN = ck.flatMap(((tt, rt) => tt.map(((tt, Bt) => ({
        tile: tt,
        x: 1 + 3 * Bt,
        z: 1 + 3 * rt
      }))))),
      xN = dN.flatMap((tt => {
        let {
          tile: rt,
          x: Bt,
          z: kt
        } = tt;
        return "residential" === rt.kind ? [] : [{
          tile: rt,
          x: Bt,
          z: kt
        }]
      })),
      nN = dN.flatMap((tt => {
        let {
          tile: rt,
          x: Bt,
          z: kt
        } = tt;
        return "residential" === rt.kind ? [{
          name: rt.name,
          x: Bt,
          z: kt
        }] : []
      })),
      UN = [...bS.eastWest, ...bS.northSouth],
      MN = {
        "--greenville-sewers-fog": 32 / (2 * jk) * 100 + "%"
      },
      iN = {
        "--greenville-map-tile": 2 / kN * 100 + "cqw"
      };

    function WN(tt, rt) {
      return {
        left: (kN - tt) / kN * 100 + "%",
        top: rt / kN * 100 + "%"
      }
    }

    function fN(tt) {
      let {
        axis: rt,
        line: Bt
      } = tt;
      const kt = .3,
        St = 3 * Bt + kt,
        Nt = kN - .6;
      return "eastWest" === rt ? {
        x: kt,
        y: St,
        width: Nt,
        height: .4
      } : {
        x: St,
        y: kt,
        width: .4,
        height: Nt
      }
    }

    function KN(tt) {
      let {
        controller: rt,
        full: Bt = !1
      } = tt;
      const kt = Bt ? rt.fullMap : rt.minimap;
      (0, Kt.g)(ES, null), (0, Kt.g)(RS, null);
      const St = rt.isInSewers(),
        {
          plots: Nt,
          animate: gt
        } = rt.getPlots(),
        {
          city: Lt
        } = rt.map;
      return (0, Qt.jsxs)("div", {
        className: Mt()("GreenvilleNavMap", {
          Full: Bt,
          Sewers: St
        }),
        style: Bt ? iN : void 0,
        children: [(0, Qt.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: kt.mountWorld,
          children: (0, Qt.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Lt && (0, Qt.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${kN} ${kN}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Qt.jsxs)("g", {
                transform: SN,
                children: [(0, Qt.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: kN,
                  height: kN
                }), UN.map((tt => (0, Qt.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...fN(tt)
                }, tt.name))), xN.map((tt => {
                  let {
                    tile: rt,
                    x: Bt,
                    z: kt
                  } = tt;
                  return (0, Qt.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": rt.district,
                    x: Bt,
                    y: kt,
                    width: 2,
                    height: 2
                  }, rt.district)
                })), Nt.map((tt => (0, Qt.jsx)(QN, {
                  plot: tt,
                  animate: gt
                }, tt.plotId)))]
              })
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: kt.mountTerrain
            }), Lt && (0, Qt.jsxs)(Qt.Fragment, {
              children: [(0, Qt.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${kN} ${kN}`,
                preserveAspectRatio: "none",
                children: (0, Qt.jsx)("g", {
                  transform: SN,
                  children: Nt.map((tt => (0, Qt.jsx)("rect", {
                    className: Mt()("GreenvilleNavLot", {
                      Vacant: "vacant" === tt.state,
                      Loading: "loading" === tt.state,
                      Mine: tt.mine
                    }),
                    x: tt.chunkX + NN,
                    y: tt.chunkZ + NN,
                    width: .84,
                    height: .84
                  }, tt.plotId)))
                })
              }), St && (0, Qt.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: JS,
                alt: "",
                draggable: !1
              }), xN.map((tt => {
                let {
                  tile: rt,
                  x: Bt,
                  z: kt
                } = tt;
                const St = YN[rt.district];
                return St && (0, Qt.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: WN(Bt + 1, kt + 1),
                  children: (0, Qt.jsx)(Wt.e, {
                    itemName: St,
                    amount: 0
                  })
                }, rt.district)
              })), Bt && (0, Qt.jsx)(ZN, {}), (0, Qt.jsx)(XN, {
                controller: rt
              })]
            }), (0, Qt.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: kt.mountArrow,
              children: [St && (0, Qt.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: MN
              }), (0, Qt.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Qt.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Qt.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Nt.map((tt => tt.mine && (0, Qt.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: WN(tt.chunkX + .5, tt.chunkZ + ("north" === tt.facing ? 0 : 1)),
              children: (0, Qt.jsx)(wr.b, {
                name: "house"
              })
            }, tt.plotId)))]
          })
        }), !Bt && (0, Qt.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: rt.minimap.mountGoal,
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Qt.jsx)(wr.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function ZN() {
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [xN.map((tt => {
          let {
            tile: rt,
            x: Bt,
            z: kt
          } = tt;
          return (0, Qt.jsx)("span", {
            className: Mt()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: rt.district in YN
            }),
            style: WN(Bt + 1, kt + 1),
            children: bk[rt.district]
          }, rt.district)
        })), nN.map((tt => {
          let {
            name: rt,
            x: Bt,
            z: kt
          } = tt;
          return (0, Qt.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: WN(Bt + 1, kt + 1),
            children: rt
          }, rt)
        }))]
      })
    }

    function XN(tt) {
      let {
        controller: rt
      } = tt;
      return (0, Kt.g)(tN, null), (0, Qt.jsx)(Qt.Fragment, {
        children: rt.getMarkers().map(((tt, rt) => (0, Qt.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: WN(tt.x, tt.z),
          children: ["npc" === tt.kind && (0, Qt.jsx)(AS.b, {
            icon: tt.face
          }), "place" === tt.kind && (0, Qt.jsx)(Wt.e, {
            itemName: DN[tt.place],
            amount: 0
          })]
        }, rt)))
      })
    }
    const QN = (0, St.memo)((function(tt) {
      let {
        plot: rt,
        animate: Bt
      } = tt;
      const kt = (0, St.useRef)(null),
        Nt = (0, St.useRef)(rt.state),
        gt = (0, St.useRef)(null);
      return (0, St.useLayoutEffect)((() => {
        var tt;
        const St = Nt.current;
        Nt.current = rt.state, St !== rt.state && (null === (tt = gt.current) || void 0 === tt || tt.cancel(), Bt && !(0, dt.d)() && ("built" === rt.state ? gt.current = kt.current.animate(gN, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === rt.state && (gt.current = kt.current.animate(LN, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [rt.state]), (0, St.useEffect)((() => () => {
        var tt;
        null === (tt = gt.current) || void 0 === tt || tt.cancel()
      }), []), (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: rt.chunkX + NN,
          y: rt.chunkZ + NN,
          width: .84,
          height: .84
        }), (0, Qt.jsx)("rect", {
          ref: kt,
          className: Mt()("GreenvilleNavPlotRoof", {
            Loading: "loading" === rt.state,
            Built: "built" === rt.state,
            Mine: rt.mine
          }),
          x: rt.chunkX + NN,
          y: rt.chunkZ + NN,
          width: .84,
          height: .84
        })]
      })
    }));

    function wN(tt) {
      let {
        controller: rt,
        nav: Bt
      } = tt;
      const kt = (0, Kt.g)(QS, rt.getView()),
        {
          t: Nt
        } = (0, pt.B)(),
        gt = (0, St.useRef)(null);
      return (0, Qt.jsx)(yr, {
        open: kt.open,
        onDismiss: rt.dismiss,
        title: Nt("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Qt.jsxs)("div", {
          ref: gt,
          className: "GreenvilleMapFrame",
          children: [(0, Qt.jsx)(KN, {
            controller: Bt,
            full: !0
          }), (0, Qt.jsx)(hN, {
            frame: gt,
            nav: Bt
          })]
        })
      })
    }

    function hN(tt) {
      let {
        frame: rt,
        nav: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)(), Nt = (0, jS.d)(rt, !0, "", 1);
      return (0, St.useEffect)((() => {
        Bt.setFullMapZoom(Nt.view)
      }), [Bt, Nt.view]), (0, Qt.jsx)(OS.b, {
        zoom: Nt,
        zoomInLabel: kt("greenvilleGame:mapZoomIn"),
        zoomOutLabel: kt("greenvilleGame:mapZoomOut")
      })
    }
    var ON = Bt(1929);

    function jN(tt) {
      let {
        controller: rt,
        onOpen: Bt
      } = tt;
      const [kt, Nt] = (0, St.useState)((() => rt.isMapShown()));
      (0, Kt.e)(RS, (() => {
        Nt(rt.isMapShown())
      }));
      const gt = (0, ft.e)(),
        {
          isTouchScreen: Lt
        } = (0, yt.j)(["isTouchScreen"]),
        {
          t: Yt
        } = (0, pt.B)(),
        [Dt, dt] = (0, St.useState)(null);
      return function(tt) {
        (0, St.useLayoutEffect)((() => {
          if (!tt) return;
          const rt = tt.closest(".GreenvilleHudColumnStack"),
            Bt = new ResizeObserver((() => {
              tt.offsetWidth > 0 && rt.style.setProperty("--greenville-map-width", `${tt.offsetWidth}px`)
            }));
          return Bt.observe(tt), () => {
            Bt.disconnect()
          }
        }), [tt])
      }(Dt), (0, Qt.jsx)("div", {
        className: Mt()("GreenvilleNavRoom", {
          Hidden: gt || !kt
        }),
        children: (0, Qt.jsxs)(kr.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: dt,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Yt("greenvilleGame:map"),
          ...(0, ON.e)(Bt, "pointerup"),
          onMouseDown: tt => {
            tt.preventDefault()
          },
          children: [(0, Qt.jsx)(KN, {
            controller: rt
          }), (0, Qt.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Lt && (0, Qt.jsx)(wr.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Lt && (0, Qt.jsx)(Ft.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const PN = Bt.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      cN = Bt.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      bN = {
        area: VS,
        imageUrl: PN,
        city: !0
      },
      mN = {
        area: uS,
        imageUrl: cN,
        city: !1
      };

    function yN(tt) {
      return tt >= 75 ? "face-smile" : tt >= 50 ? "face-diagonal-mouth" : tt >= 25 ? "face-worried" : "face-dizzy"
    }

    function FN(tt) {
      const rt = Math.round(tt);
      return `${rt>0?"+":""}${rt}%`
    }

    function pN(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(xk, null);
      const Bt = rt.getMood();
      return Bt ? (0, Qt.jsx)(it.i, {
        placement: "statBars",
        children: (0, Qt.jsx)(aN, {
          mood: Bt
        })
      }) : null
    }

    function aN(tt) {
      let {
        mood: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)(), kt = function(tt) {
        const [, rt] = (0, St.useState)(0);
        return (0, St.useEffect)((() => {
          const Bt = tt - performance.now();
          if (Bt <= 0) return;
          const kt = window.setTimeout((() => {
            rt((tt => tt + 1))
          }), Bt);
          return () => {
            window.clearTimeout(kt)
          }
        }), [tt]), tt > performance.now()
      }(rt.restedEndsAt), {
        energy: Nt,
        breakEvenEnergy: gt,
        luckPercent: Lt
      } = rt, Yt = null !== Lt && void 0 !== Lt ? Lt : rt.earningsPercent;
      return (0, Qt.jsxs)("div", {
        className: Mt()("GreenvilleMoodChip", {
          Exhausted: Nt < 25,
          Rested: kt,
          Tired: !kt && Nt < gt && Nt >= 25,
          Drained: !kt && Nt < 25
        }),
        role: "img",
        "aria-label": Bt("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Nt)
        }),
        children: [(0, Qt.jsx)(wr.b, {
          name: yN(Nt),
          className: "GreenvilleMoodChipFace"
        }), kt && (0, Qt.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Bt("greenvilleGame:moodRestedGlyph")
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${gt}%`
          },
          children: [(0, Qt.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Qt.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Nt))/100})`
              }
            })
          }), (0, Qt.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Lt && (0, Qt.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Qt.jsx)(Wt.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Qt.jsxs)("span", {
          className: Mt()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Yt) > 0,
            Negative: Math.round(Yt) < 0
          }),
          children: [null !== Lt && (0, Qt.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Bt("greenvilleGame:luck")
          }), FN(Yt)]
        }), rt.adBoosted && (0, Qt.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Qt.jsx)(wr.b, {
            name: "bolt"
          })
        })]
      })
    }

    function sN(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(dk, null);
      const Bt = rt.getPlace();
      return "hudHome" !== (null === Bt || void 0 === Bt ? void 0 : Bt.kind) || null === Bt.runStartedAt ? null : (0, Qt.jsx)(it.i, {
        placement: "topCentre",
        children: (0, Qt.jsx)(CN, {
          startedAt: Bt.runStartedAt
        })
      })
    }

    function CN(tt) {
      let {
        startedAt: rt
      } = tt;
      const Bt = Math.max(0, Math.floor(-(0, tS.h)(rt)));
      return (0, Qt.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Qt.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Bt / 60), ":", String(Bt % 60).padStart(2, "0")]
        })
      })
    }
    const VN = "greenvilleSmugglerView",
      TN = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class uN extends Kr {
      constructor(tt, rt, Bt, kt) {
        super(TN, tt, rt), this.onBought = kt, this.purchases = void 0, this.day = 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.buy = tt => {
          const rt = this.getView();
          rt.open && this.purchases.isEmpty() && !rt.soldOutSlots.includes(tt) && this.purchases.push([this.day, tt])
        }, this.purchases = new Wr(((tt, rt) => {
          let [kt, St] = tt;
          Bt(kt, St, rt)
        }), (() => {}))
      }
      rn(tt) {
        if ("close" === tt[0]) return void this.close();
        const [rt, Bt, kt, St, Nt, gt] = tt;
        null !== gt && this.purchases.takeAnswer(gt[0]);
        const Lt = this.getView();
        if ("update" === rt && !Lt.open) return;
        this.day = Bt;
        const Yt = kt.findIndex(((tt, rt) => !Nt.includes(rt)));
        let Dt = "update" === rt ? Lt : TN;
        if (null !== gt) {
          const [, tt, rt] = gt;
          Dt = {
            statusKey: null === tt ? rt : "greenvilleGame:smugglerBought",
            boughtSlot: tt
          }
        }
        const dt = {
          open: !0,
          deals: kt,
          soldOutSlots: Nt,
          selected: Lt.open ? Lt.selected : Math.max(0, Yt),
          rotatesAtMs: Date.now() + St,
          statusKey: Dt.statusKey,
          boughtSlot: Dt.boughtSlot
        };
        "open" === rt ? this.show(dt) : this.set(dt), null !== gt && null !== gt[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var JN = Bt(65679);
    const AN = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function qN(tt) {
      let {
        deal: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)(), [kt, St] = rt;
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(br, {
          item: kt
        }), St > 1 && ` ${Bt("greenvilleGame:smugglerAmount",{amount:St})}`]
      })
    }

    function zN(tt, rt) {
      return tt.boughtSlot === rt ? "bought" : tt.soldOutSlots.includes(rt) ? "soldOut" : "forSale"
    }

    function lN(tt) {
      let [, , rt, Bt] = tt;
      return rt < Bt
    }

    function oN(tt) {
      let {
        state: rt,
        deal: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: ["bought" === rt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kt("greenvilleGame:smugglerJustBought")
        }), "soldOut" === rt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: kt("greenvilleGame:smugglerSoldOut")
        }), "forSale" === rt && lN(Bt) && (0, Qt.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Qt.jsx)(wr.b, {
            name: "cloud-fog"
          }), kt("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const eN = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function HN(tt) {
      let {
        view: rt,
        gold: Bt,
        controller: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), Nt = rt.selected, gt = rt.deals[Nt], [Lt, , Yt, Dt] = gt, dt = zN(rt, Nt), xt = Yt > Bt;
      return (0, Qt.jsxs)(sr, {
        icon: (0, Qt.jsx)(mr, {
          item: Lt
        }),
        name: (0, Qt.jsx)(qN, {
          deal: gt
        }),
        badges: (0, Qt.jsx)(oN, {
          state: dt,
          deal: gt
        }),
        children: [(0, Qt.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: St("greenvilleGame:smugglerPrice")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(kB, {
                amount: Yt,
                fullAmount: "forSale" === dt ? Dt : Yt,
                held: "forSale" === dt ? Bt : void 0
              })
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === dt && xt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: St("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Qt.jsx)(hr.l, {
            disabled: "forSale" !== dt || xt,
            onClick: () => {
              kt.buy(Nt)
            },
            children: St(eN[dt])
          })]
        })]
      })
    }

    function vN(tt) {
      var rt;
      let {
        controller: Bt
      } = tt;
      const kt = (0, Kt.g)(VN, Bt.getView()),
        St = Lr(),
        {
          t: Nt
        } = (0, pt.B)(),
        gt = (0, JN.d)(AN, kt.rotatesAtMs, kt.open);
      return 0 === kt.deals.length ? null : (0, Qt.jsxs)(yr, {
        open: kt.open,
        onDismiss: Bt.dismiss,
        title: Nt("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Qt.jsx)(NB, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: gt
          })
        }),
        status: {
          speaker: Nt("greenvilleGame:smugglerName"),
          line: Nt(null !== (rt = kt.statusKey) && void 0 !== rt ? rt : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Qt.jsx)(pr, {
          roomy: !0,
          children: kt.deals.map(((tt, rt) => {
            const [Nt, , gt] = tt, Lt = zN(kt, rt);
            return (0, Qt.jsxs)(ar, {
              icon: (0, Qt.jsx)(mr, {
                item: Nt
              }),
              name: (0, Qt.jsx)(qN, {
                deal: tt
              }),
              selected: rt === kt.selected,
              locked: "soldOut" === Lt,
              className: Mt()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Lt
              }),
              onSelect: () => {
                Bt.select(rt)
              },
              children: [(0, Qt.jsx)(oN, {
                state: Lt,
                deal: tt
              }), (0, Qt.jsx)(kB, {
                amount: gt,
                held: "forSale" === Lt ? St : void 0,
                inTile: !0
              })]
            }, rt)
          }))
        }), (0, Qt.jsx)(HN, {
          view: kt,
          gold: St,
          controller: Bt
        })]
      })
    }
    var IN = Bt(6755);
    const GN = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      RN = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function EN(tt) {
      return tt ? `${tt.number}|${tt.street.name}` : ""
    }

    function tg(tt) {
      let {
        address: rt,
        large: Bt,
        rootRef: kt
      } = tt;
      const Nt = function(tt) {
          switch (tt.kind) {
            case "junction":
              return [{
                street: tt.along,
                number: null
              }, {
                street: tt.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: tt.street,
                number: tt.number
              }, null];
            case "street":
              return [{
                street: tt.street,
                number: tt.block
              }, null]
          }
        }(rt),
        gt = Bt && "plot" === rt.kind ? rt.neighbourhood : null,
        Lt = (0, St.useRef)(null),
        Yt = (0, St.useRef)(null),
        Dt = (0, St.useRef)(Nt),
        xt = (0, St.useRef)({
          large: Bt,
          top: 0,
          height: 0
        }),
        nt = (0, St.useRef)([]),
        Ut = (0, St.useRef)(null);
      (0, St.useLayoutEffect)((() => {
        const tt = Dt.current;
        if (Dt.current = Nt, (0, dt.d)()) return;
        const rt = [];
        if (EN(tt[0]) !== EN(Nt[0]) && rt.push(Lt.current.animate(GN, {
            duration: 180,
            easing: "ease-out"
          })), Nt[1] && !tt[1] && rt.push(Yt.current.animate(RN, {
            duration: 220,
            easing: "ease-out"
          })), rt.length > 0) {
          for (const tt of nt.current) tt.cancel();
          nt.current = rt
        }
      }), [EN(Nt[0]), EN(Nt[1])]), (0, St.useLayoutEffect)((() => {
        var tt;
        const rt = kt.current,
          St = xt.current;
        xt.current = {
          large: Bt,
          top: rt.offsetTop,
          height: rt.offsetHeight
        }, St.large === Bt || 0 === St.height || 0 === rt.offsetHeight || (0, dt.d)() || (null === (tt = Ut.current) || void 0 === tt || tt.cancel(), Ut.current = rt.animate([{
          transform: `translateY(${St.top-rt.offsetTop}px) scale(${St.height/rt.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Bt, gt, EN(Nt[0]), EN(Nt[1])]), (0, St.useEffect)((() => {
        const tt = kt.current,
          rt = new ResizeObserver((() => {
            xt.current = {
              ...xt.current,
              top: tt.offsetTop,
              height: tt.offsetHeight
            }
          }));
        return rt.observe(tt.parentElement), () => {
          var tt;
          rt.disconnect();
          for (const rt of nt.current) rt.cancel();
          null === (tt = Ut.current) || void 0 === tt || tt.cancel()
        }
      }), [kt]);
      const [it, Wt] = Nt;
      return (0, Qt.jsxs)("div", {
        ref: kt,
        className: Mt()("GreenvilleNavSign", {
          Large: Bt
        }),
        children: [(0, Qt.jsxs)(kr.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== gt && (0, Qt.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: gt
          }), (0, Qt.jsx)(rg, {
            blade: it,
            textRef: Lt
          })]
        }), Wt && (0, Qt.jsx)(kr.d, {
          level: 3,
          ref: Yt,
          className: "GreenvilleNavBlade",
          children: (0, Qt.jsx)(rg, {
            blade: Wt
          })
        })]
      })
    }

    function rg(tt) {
      let {
        blade: rt,
        textRef: Bt
      } = tt;
      return (0, Qt.jsxs)("span", {
        ref: Bt,
        className: "GreenvilleNavBladeText",
        children: [null !== rt.number && (0, Qt.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: rt.number
        }), (0, Qt.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [rt.street.shortName, " ", (0, Qt.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: rt.street.suffix
          })]
        })]
      })
    }
    const Bg = "4rem",
      kg = `translateY(${Bg}) scale(1.4)`,
      Sg = [{
        transform: kg,
        opacity: 0
      }, {
        transform: kg,
        opacity: 1,
        offset: .12
      }, {
        transform: kg,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Ng = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function gg(tt) {
      var rt;
      let {
        controller: Bt,
        nav: kt
      } = tt;
      (0, Kt.g)(dk, null), (0, Kt.g)(RS, null);
      const {
        t: Nt
      } = (0, pt.B)(), gt = (0, ft.e)(), Lt = (0, St.useRef)(null), Yt = (0, St.useRef)(null), Dt = (0, St.useRef)(null), xt = (0, St.useRef)(null), nt = (0, St.useRef)(null), Ut = (0, St.useRef)(null), Mt = (0, BB.h)("hiddenPlayerNames"), [Wt, Zt] = (0, St.useState)(null), {
        top: Xt,
        bottom: wt,
        belowToasts: ht
      } = (0, IN.L)(Wt, Wt, !1, !0), Ot = Bt.getPlace(), jt = kt.getAddress(), Pt = kt.isInSewers(), ct = Ot && function(tt, rt, Bt, kt, St) {
        if (kt) return {
          key: "sewers",
          name: tt("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (rt.kind) {
          case "hudTown":
            return "city" !== rt.place ? {
              key: rt.place,
              name: tt(`greenvilleGame:${rt.place}`),
              eyebrow: null
            } : "tile" === Bt.kind ? {
              key: `place|${bk[Bt.district]}`,
              name: bk[Bt.district],
              eyebrow: null
            } : "outside" === Bt.kind ? {
              key: "city|outside",
              name: tt("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Bt = ak(tt, rt.place);
            return {
              key: `place|${Bt}`,
              name: Bt,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Bt = rt.isOwner ? tt("greenvilleGame:placeYourHouse") : tt("greenvilleGame:homePlayersHouse", {
                player: (0, Kk.e)(rt.ownerName, St)
              }),
              kt = `home|${rt.ownerName}|${rt.houseName}`;
            return null === rt.houseName ? {
              key: kt,
              name: Bt,
              eyebrow: null
            } : {
              key: kt,
              name: rt.houseName,
              eyebrow: Bt
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: tt("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Nt, Ot, jt, Pt, Mt), bt = ct ? ct.key : null;
      (0, St.useLayoutEffect)((() => {
        var tt, rt, Bt, kt;
        if (null === bt) return null === (Bt = xt.current) || void 0 === Bt || Bt.cancel(), void(null === (kt = nt.current) || void 0 === kt || kt.cancel());
        if (Lt.current === bt) return;
        if (Lt.current = bt, gt) return;
        const St = (0, dt.d)();
        null === (tt = xt.current) || void 0 === tt || tt.cancel(), xt.current = Yt.current.animate(St ? Ng : Sg, {
          duration: St ? 400 : 2200
        }), null === (rt = nt.current) || void 0 === rt || rt.cancel(), !St && Dt.current && (nt.current = Dt.current.animate(function(tt) {
          const rt = `0 calc(${Bg} + ${(1.4-1)*tt}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: rt,
            offset: .12
          }, {
            translate: rt,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Yt.current.offsetHeight), {
          duration: 2200
        }))
      }), [bt]), (0, St.useLayoutEffect)((() => () => {
        var tt, rt;
        null === (tt = xt.current) || void 0 === tt || tt.cancel(), null === (rt = nt.current) || void 0 === rt || rt.cancel(), it.v.set(null)
      }), []);
      const mt = Wt && wt;
      if ((0, St.useLayoutEffect)((() => {
          it.v.set(mt)
        }), [mt]), !Ot) return null;
      let yt = "outside" === jt.kind || Pt ? null : jt;
      return !ct || "plot" !== jt.kind && "tile" !== jt.kind ? ct && yt && (null === (rt = Ut.current) || void 0 === rt ? void 0 : rt.key) === ct.key && (yt = Ut.current.address) : Ut.current = {
        key: ct.key,
        address: jt
      }, (0, Qt.jsxs)("div", {
        ref: Zt,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Xt ? void 0 : `${Xt}px`,
          "--greenville-toasts-clearance": null === ht ? void 0 : `${ht}px`
        },
        children: [ct && (0, Qt.jsx)(Lg, {
          title: ct,
          tagRef: Yt,
          job: Pt || "hudJob" !== Ot.kind ? null : Ot,
          home: Pt || "hudHome" !== Ot.kind ? null : Ot,
          sewers: Pt
        }), yt && (0, Qt.jsx)(tg, {
          address: yt,
          large: !ct,
          rootRef: Dt
        })]
      })
    }

    function Lg(tt) {
      let {
        title: rt,
        tagRef: Bt,
        job: kt,
        home: St,
        sewers: Nt
      } = tt;
      return (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        ref: Bt,
        className: Mt()("GreenvillePlaceTag", {
          Sewers: Nt
        }),
        role: "status",
        children: [null !== rt.eyebrow && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: rt.eyebrow
        }), (0, Qt.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: rt.name
        }), kt && (0, Qt.jsx)(Yg, {
          job: kt
        }), St && (0, Qt.jsx)(dg, {
          home: St
        })]
      })
    }

    function Yg(tt) {
      let {
        job: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)(), {
        level: kt,
        expInto: St,
        expNeeded: Nt
      } = rt, gt = 0 === Nt;
      return (0, Qt.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Qt.jsx)(Wt.e, {
            itemName: Fk[rt.job],
            amount: 0
          })
        }), (0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Bt("greenvilleGame:levelShort", {
            level: kt
          })
        }), (0, Qt.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": gt ? 100 : Math.round(St / Nt * 100),
          children: (0, Qt.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${gt?1:Math.min(1,St/Nt)})`
            }
          })
        }), !gt && (0, Qt.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, rr.f)(St), "/", (0, rr.f)(Nt)]
        }), gt && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Bt("greenvilleGame:levelMax")
        }), null !== rt.status && (0, Qt.jsx)(Dg, {
          status: rt.status
        })]
      })
    }

    function Dg(tt) {
      let {
        status: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      switch (rt.kind) {
        case "hudTier":
          return (0, Qt.jsxs)("span", {
            className: Mt()("GreenvillePlaceChip", {
              Locked: rt.locked
            }),
            children: [rt.locked && (0, Qt.jsx)(wr.b, {
              name: "lock"
            }), Bt(`greenvilleGame:${rt.tierKey}`)]
          });
        case "hudBay":
          return (0, Qt.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Bt("greenvilleGame:demolitionBayObject", {
              material: Bt(`greenvilleGame:${rt.materialKey}`),
              object: Bt(`greenvilleGame:${rt.objectKey}`)
            }), (0, Qt.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Qt.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${rt.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Qt.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Bt("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Qt.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Bt("greenvilleGame:farmGoldenChance", {
              percent: rt.goldenPercent
            })
          })
      }
    }

    function dg(tt) {
      let {
        home: rt
      } = tt;
      const {
        t: Bt
      } = (0, pt.B)();
      return rt.pvp || rt.parkour || !rt.visitorsAllowed ? (0, Qt.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [rt.pvp && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Bt("greenvilleGame:houseChipPvp")
        }), rt.parkour && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Bt("greenvilleGame:houseChipParkour")
        }), !rt.visitorsAllowed && (0, Qt.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Qt.jsx)(wr.b, {
            name: "lock"
          }), Bt("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const xg = "greenvilleTutorialView",
      ng = "target",
      Ug = "home",
      Mg = Mr.e + 1e4,
      ig = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Wg(tt) {
      return null === tt ? "" : "jobs" === tt.kind ? tt.kind : `${tt.owner}|${tt.lineKey}|${tt.action}`
    }
    class fg {
      constructor(tt, rt, Bt, kt, St) {
        this.markers = tt, this.Fx = rt, this.send = Bt, this.celebrate = kt, this.nav = St, this.view = ig, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = tt => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: tt
          })
        }, this.skip = tt => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: tt
          })
        }, this.iM = tt => {
          const rt = this.view.picker;
          null === rt || rt.movingIn || tt === this.getLatestHouse() || (this.tries.push(tt), this.set({
            ...this.view,
            picker: {
              ...rt,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const tt = this.view.picker;
          null === tt || tt.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Mg), this.set({
            ...this.view,
            picker: {
              ...tt,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const tt = this.view.picker;
          null !== tt && this.set({
            ...this.view,
            picker: {
              ...tt,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const tt = this.view.picker;
          null !== tt && void 0 !== tt && tt.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...tt,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Wr(((tt, rt) => {
          Bt({
            tutorialAction: "try",
            tutorialHouse: tt,
            greenvilleHouseTryRequestId: rt
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      rn(tt) {
        switch (tt[0]) {
          case "tutCard": {
            const [, rt, Bt, kt, St, Nt, gt, Lt, Yt] = tt;
            this.setCard({
              kind: "step",
              owner: rt,
              lineKey: Bt,
              byDevice: kt,
              count: St,
              goal: Nt,
              action: gt,
              target: Lt && {
                x: Lt[0],
                y: Lt[1],
                z: Lt[2],
                labelKey: Lt[3]
              },
              skippable: Yt
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: tt[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var rt;
            const [, Bt, kt, St] = tt, Nt = this.view.picker;
            null !== St && this.tries.takeAnswer(St), this.confirmedHouse = kt, this.set({
              ...this.view,
              picker: {
                houses: Bt.map((tt => {
                  let [rt, Bt, kt] = tt;
                  return {
                    schemName: rt,
                    icon: Bt,
                    titleKey: kt
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.movingIn) && void 0 !== rt && rt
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
            this.celebrate(tt[1], tt[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: tt[1]
            })
        }
      }
      getTarget() {
        const tt = this.view.card;
        return "step" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const tt = this.nav.getHomeGate(),
          rt = this.getTarget();
        return null === tt || rt && Math.hypot(rt.x - tt[0], rt.z - tt[1]) < 12 ? null : tt
      }
      frame(tt, rt) {
        if (this.markers.setRender(tt), !this.markers.hasMarkers()) return;
        const Bt = this.getTarget();
        Bt && this.markers.update(ng, Bt.x, Bt.y + 1, Bt.z, rt);
        const kt = rt && this.getShownHome();
        kt && this.markers.update(Ug, kt[0], 2, kt[1], rt)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(tt) {
        Wg(tt) !== Wg(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: tt
        });
        const rt = this.getTarget();
        this.nav.setGoal(rt && {
          x: rt.x,
          z: rt.z
        })
      }
      set(tt) {
        this.view = tt, this.Fx(tt)
      }
      press(tt) {
        const rt = JSON.stringify(tt);
        this.pressed.has(rt) || (this.pressed.set(rt, setTimeout((() => {
          this.pressed.delete(rt)
        }), 3e3)), this.send(tt))
      }
      forgetPresses() {
        for (const tt of this.pressed.values()) clearTimeout(tt);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var tt;
        return null !== (tt = this.tries.getPending().at(-1)) && void 0 !== tt ? tt : this.confirmedHouse
      }
    }
    const Kg = "GreenvilleHousePickerTitle";

    function Zg() {}

    function Xg(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(xg, null);
      const Bt = rt.getView().picker;
      return (0, Qt.jsx)(cr.d, {
        show: null !== Bt,
        forcePointerUnlock: null !== Bt,
        close: Zg,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Bt && (0, Qt.jsx)(Qg, {
          picker: Bt,
          controller: rt
        })
      })
    }

    function Qg(tt) {
      let {
        picker: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, pt.B)();
      return (0, Qt.jsxs)(kr.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Kg,
        children: [(0, Qt.jsx)("h2", {
          id: Kg,
          className: "GreenvilleHousePickerTitle",
          children: kt("greenvilleGame:tutPickerTitle")
        }), (0, Qt.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: rt.houses.map((tt => {
            let {
              schemName: St,
              icon: Nt,
              titleKey: gt
            } = tt;
            const Lt = St === rt.selected;
            return (0, Qt.jsxs)("button", {
              type: "button",
              className: Mt()("GreenvilleHousePickerHouse", {
                Selected: Lt
              }),
              "aria-pressed": Lt,
              disabled: rt.movingIn,
              "data-pad-default-focus": Lt || void 0,
              onClick: () => {
                Bt.iM(St)
              },
              children: [(0, Qt.jsx)("img", {
                src: `/textures/games/greenville/${Nt}`,
                alt: "",
                draggable: !1
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: kt(`greenvilleGame:${gt}`)
              })]
            }, St)
          }))
        }), (0, Qt.jsx)(hr.l, {
          className: "GreenvilleHousePickerMoveIn",
          loading: rt.movingIn,
          onClick: Bt.moveIn,
          children: kt("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var wg = Bt(65346),
      hg = Bt(2127),
      Og = Bt(3034),
      jg = Bt(6735);

    function Pg(tt, rt, Bt, kt, Nt) {
      const gt = Nt ? null : kt,
        {
          isTouchScreen: Lt
        } = (0, yt.j)(["isTouchScreen"]),
        Yt = (0, ft.e)(),
        Dt = (0, St.useRef)(1 / 0),
        dt = rt => () => performance.now() >= Dt.current && !(0, hg.s)() && null === tt.getView().picker && (rt(), !0),
        xt = !Lt && !Yt && (null !== Bt || null !== gt),
        nt = (0, jg.g)("hudCard", xt ? {
          yes: Bt && dt(Bt),
          no: gt && dt(gt)
        } : null);
      return (0, St.useLayoutEffect)((() => {
        Dt.current = nt ? performance.now() + Og.w : 1 / 0
      }), [nt, rt]), nt
    }

    function cg(tt) {
      let {
        keyCode: rt
      } = tt;
      return (0, Qt.jsx)(Ft.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: rt,
        padHidesKey: !0
      })
    }
    const bg = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      mg = new fk.e;

    function yg() {
      const [tt, rt] = (0, St.useState)(null);
      return (0, St.useLayoutEffect)((() => tt ? mg.claim(tt) : void 0), [tt]), (0, Qt.jsx)("div", {
        ref: rt,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Fg(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(xg, null);
      const Bt = (0, Wk.n)(ik.v),
        kt = (0, it.w)("topCentre"),
        Nt = (0, fk.i)(mg),
        gt = Bt ? Nt : kt,
        [Lt] = (0, St.useState)((() => {
          const tt = document.createElement("div");
          return tt.style.display = "contents", tt
        }));
      (0, St.useLayoutEffect)((() => {
        if (gt) return gt.append(Lt), () => {
          Lt.remove()
        }
      }), [gt, Lt]);
      const Yt = rt.getView().card;
      return gt && (0, mt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
        children: ["step" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) && (0, Qt.jsx)(pg, {
          card: Yt,
          controller: rt,
          wide: !Bt
        }), "jobs" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) && (0, Qt.jsx)(ag, {
          card: Yt,
          controller: rt,
          wide: !Bt
        })]
      }), Lt)
    }

    function pg(tt) {
      let {
        card: rt,
        controller: Bt,
        wide: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), {
        isTouchScreen: Nt
      } = (0, yt.j)(["isTouchScreen"]), gt = St(`greenvilleGame:${rt.lineKey}${rt.byDevice&&Nt?"Touch":""}`, {
        count: (0, rr.f)(rt.count),
        goal: (0, rr.f)(rt.goal),
        target: rt.target && St(rt.target.labelKey)
      }), Lt = rt.goal > 0, Yt = rt.skippable ? () => {
        Bt.skip(rt.owner)
      } : null, Dt = Cg(), dt = Pg(Bt, Wg(rt), "go" === rt.action ? Bt.go : null, Yt, Dt.compact), xt = "go" === rt.action && (0, Qt.jsxs)(hr.l, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Bt.go,
        children: [St("greenvilleGame:tutGo"), dt && (0, Qt.jsx)(cg, {
          keyCode: "KeyY"
        })]
      });
      return (0, Qt.jsx)(Vg, {
        wide: kt,
        fold: Dt,
        heading: (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: gt
          }), Lt && (0, Qt.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, rr.f)(Math.min(rt.count, rt.goal)), "/", (0, rr.f)(rt.goal)]
          })]
        }),
        compactAction: xt,
        body: Lt && (0, Qt.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Qt.jsx)("span", {
            style: {
              width: `${Math.min(100,100*rt.count/rt.goal)}%`
            }
          })
        }),
        actions: (xt || Yt) && (0, Qt.jsxs)(Qt.Fragment, {
          children: [xt, Yt && (0, Qt.jsx)(sg, {
            owner: rt.owner,
            skip: Yt,
            showKey: dt
          })]
        })
      })
    }

    function ag(tt) {
      let {
        card: rt,
        controller: Bt,
        wide: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)(), Nt = () => {
        Bt.skip("guide")
      }, gt = Cg(), Lt = Pg(Bt, Wg(rt), null, Nt, gt.compact);
      return (0, Qt.jsx)(Vg, {
        wide: kt,
        fold: gt,
        jobs: !0,
        heading: (0, Qt.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: St("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Qt.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: rt.places.map((tt => (0, Qt.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Qt.jsx)(Wt.e, {
                itemName: Fk[bg[tt]],
                amount: 0
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: ak(St, tt)
            }), (0, Qt.jsx)(hr.l, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Bt.goTo(tt)
              },
              children: St("greenvilleGame:tutGo")
            })]
          }, tt)))
        }),
        actions: (0, Qt.jsx)(sg, {
          owner: "guide",
          skip: Nt,
          showKey: Lt
        })
      })
    }

    function sg(tt) {
      let {
        owner: rt,
        skip: Bt,
        showKey: kt
      } = tt;
      const {
        t: St
      } = (0, pt.B)();
      return (0, Qt.jsxs)(hr.j, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Bt,
        children: [St("guide" === rt ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), kt && (0, Qt.jsx)(cg, {
          keyCode: "KeyX"
        })]
      })
    }

    function Cg() {
      const tt = (0, wg.c)(),
        [rt, Bt] = (0, St.useState)(!1);
      return {
        phone: tt,
        expanded: rt,
        setExpanded: Bt,
        compact: tt && !rt
      }
    }

    function Vg(tt) {
      let {
        wide: rt,
        fold: {
          phone: Bt,
          expanded: kt,
          setExpanded: St,
          compact: Nt
        },
        jobs: gt = !1,
        heading: Lt,
        compactAction: Yt,
        body: Dt,
        actions: dt
      } = tt;
      return (0, Qt.jsxs)(kr.d, {
        level: 3,
        surface: "hud",
        className: Mt()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: rt,
          Jobs: gt,
          Compact: Nt
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Qt.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Bt && (0, Qt.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": kt,
              ...(0, ON.e)((() => {
                St(!kt)
              }), "pointerup"),
              children: [Lt, (0, Qt.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: kt ? "\u25b4" : "\u25be"
              })]
            }), !Bt && Lt, Nt && Yt]
          }), !Nt && Dt]
        }), !Nt && dt && (0, Qt.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: dt
        })]
      })
    }

    function Tg(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(xg, null), (0, Kt.g)(ES, null);
      const {
        isTouchScreen: Bt
      } = (0, yt.j)(["isTouchScreen"]), {
        t: kt
      } = (0, pt.B)(), St = rt.getTarget(), Nt = rt.getShownHome();
      return null === St && null === Nt ? null : (0, Qt.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== St && (0, Qt.jsx)(fS, {
          bind: rt.markers.bindMarker(ng),
          look: "house",
          label: kt(St.labelKey),
          extra: Bt && (0, Qt.jsx)(wr.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Qt.jsx)(wr.b, {
            name: "flag"
          })
        }), null !== Nt && (0, Qt.jsx)(fS, {
          bind: rt.markers.bindMarker(Ug),
          look: "house",
          label: kt("greenvilleGame:tutMarkHome"),
          children: (0, Qt.jsx)(wr.b, {
            name: "house"
          })
        })]
      })
    }
    var ug = Bt(65683),
      Jg = Bt(65685);
    class Ag {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.muffle = Bt, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), tt.preloadSounds(["thunderRain"])
      }
      strike(tt, rt, Bt) {
        const kt = this.api.getCameraPosition(),
          St = Math.hypot(kt[0] - tt, kt[2] - rt);
        if (St > 160) return;
        if ("underground" !== this.muffle()) {
          var Nt;
          const tt = .55 * (1 - .6 * St / 160) * (Bt ? .35 : 1);
          null === (Nt = this.flashAnimation) || void 0 === Nt || Nt.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: tt,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const gt = setTimeout((() => {
          this.thunders.delete(gt), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - St / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), St / 60 * 1e3);
        this.thunders.add(gt)
      }
      dispose() {
        var tt;
        null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel(), this.flash.remove();
        for (const rt of this.thunders) clearTimeout(rt);
        this.thunders.clear()
      }
    }
    const qg = {
        rain: {
          style: Jg.d,
          rate: .6
        },
        storm: {
          style: Jg.d,
          rate: 1
        },
        snow: {
          style: {
            ...Jg.f,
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
      zg = "greenvilleWeatherView";
    class lg {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.name = Bt, this.sound = null, tt.preloadSounds([Bt])
      }
      set(tt, rt) {
        0 === tt ? this.stop() : this.sound ? this.sound.setRelativeVolume(tt).setMuffle(rt) : this.sound = this.api.playSound(this.localPlayerId, this.name, tt, 1, void 0, !0).setMuffle(rt)
      }
      stop() {
        var tt;
        null === (tt = this.sound) || void 0 === tt || tt.stop(), this.sound = null
      }
    }
    class og {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.publishWeather = Bt, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Ag(tt, rt, (() => this.muffle())), this.rain = new lg(tt, rt, "rainLoop"), this.roofPatter = new lg(tt, rt, "rainOnRoofLoop"), tt.prepareSoundMuffle("underground")
      }
      rn(tt) {
        if ("weather" === tt[0]) this.weather = tt[1], this.publishWeather(this.weather);
        else if ("lightning" === tt[0]) {
          var rt, Bt;
          this.lightning.strike(tt[1], tt[2], null !== (rt = null === (Bt = this.precipitation) || void 0 === Bt ? void 0 : Bt.isRoofed()) && void 0 !== rt && rt)
        } else this.inCabin = tt[1]
      }
      getWeather() {
        return this.weather
      }
      frame(tt, rt) {
        this.inSewers = rt;
        const Bt = performance.now(),
          kt = 0 === this.lastMs ? 0 : Math.min(Bt - this.lastMs, 250);
        if (this.lastMs = Bt, this.shown !== this.weather && 0 === this.strength) {
          var St, Nt;
          this.shown = this.weather;
          const tt = null === (St = qg[this.shown]) || void 0 === St ? void 0 : St.style;
          var gt;
          if (tt && tt !== (null === (Nt = this.precipitation) || void 0 === Nt ? void 0 : Nt.style)) null === (gt = this.precipitation) || void 0 === gt || gt.dispose(), this.precipitation = new ug.e(this.api, tt)
        }
        const Lt = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Lt > this.strength ? Math.min(Lt, this.strength + kt / 2e4) : Math.max(Lt, this.strength - kt / 2e4);
        const Yt = qg[this.shown];
        Yt && this.precipitation.onAfterRender(tt, this.strength * Yt.rate);
        const Dt = (null === Yt || void 0 === Yt ? void 0 : Yt.style) === Jg.d ? this.strength * Yt.rate : 0;
        this.rain.set(.35 * Dt, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Dt : 0, null)
      }
      dispose() {
        var tt;
        null === (tt = this.precipitation) || void 0 === tt || tt.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const eg = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Hg = {
        clear: eg,
        rain: {
          ...eg,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...eg,
          deliveryGold: 1.5
        },
        snow: {
          ...eg,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...eg,
          smugglerPrice: .75
        }
      },
      vg = {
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

    function Ig(tt) {
      let {
        controller: rt
      } = tt;
      (0, Kt.g)(zg, null);
      const {
        t: Bt
      } = (0, pt.B)(), kt = rt ? rt.getWeather() : "clear";
      if ("clear" === kt) return null;
      const {
        modifier: St,
        icon: Nt,
        nameKey: gt,
        perkKey: Lt,
        perk: Yt
      } = vg[kt], Dt = Bt(Lt, {
        percent: Math.round(100 * Math.abs(Hg[kt][Yt] - 1))
      });
      return (0, Qt.jsx)(it.i, {
        placement: "statBars",
        children: (0, Qt.jsxs)("div", {
          className: Mt()("GreenvilleWeatherChip", St),
          role: "img",
          "aria-label": `${Bt(gt)}: ${Dt}`,
          children: [(0, Qt.jsx)(wr.b, {
            name: Nt,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: Dt
          })]
        })
      })
    }
    const Gg = function(tt, rt, Bt, kt) {
      let dt, {
        localPlayerId: Ut
      } = kt;
      const Mt = new Ak((tt => {
          Nt.g.Fx(Jk, tt)
        })),
        it = new nt((tt => {
          Nt.g.Fx(xt, tt)
        }), Mt.holdFor),
        Wt = {
          onGain: () => {
            dt.playSound(Ut, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (tt, rt) => {
            dt.playSound(Ut, "pickUp", .3, 1 + .5 * tt / Math.max(1, rt - 1))
          }
        },
        ft = [],
        Kt = {
          open: tt => {
            for (const rt of ft) rt !== tt && rt.onMenuClosed();
            (0, Yt.F)()
          },
          close: Yt.p,
          dismiss: Yt.r
        },
        Zt = new wB((tt => {
          Nt.g.Fx(XB, tt)
        }), Kt, ((tt, rt) => {
          dt.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: tt,
            greenvilleOreSellRequestId: rt
          })
        })),
        Xt = new Qr((tt => {
          Nt.g.Fx(Zr, tt)
        }), Kt, ((tt, rt) => {
          dt.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: tt,
            greenvilleDemolitionPickRequestId: rt
          })
        })),
        Qt = new zr((tt => {
          Nt.g.Fx(Ar, tt)
        }), Kt, ((tt, rt) => {
          dt.sendMessageToServer("greenvilleGaragePick", {
            garageCar: tt,
            greenvilleGaragePickRequestId: rt
          })
        })),
        wt = new Ek((tt => {
          Nt.g.Fx(Ik, tt)
        })),
        ht = new nk((tt => {
          Nt.g.Fx(dk, tt)
        }), (tt => {
          Nt.g.Fx(xk, tt)
        })),
        Ot = new BN(function(tt) {
          return "profIsland" === tt ? mN : bN
        }(Bt), (tt => {
          Nt.g.Fx(RS, tt)
        }), (tt => {
          Nt.g.Fx(ES, tt)
        }), (tt => {
          Nt.g.Fx(tN, tt)
        })),
        jt = new hS((tt => {
          Nt.g.Fx(QS, tt)
        }), Kt, Ot);
      let Pt = null,
        ct = null,
        bt = null,
        mt = null;
      const yt = new tB((tt => {
          Nt.g.Fx(Rr, tt)
        }), (tt => {
          Nt.g.Fx(Er, tt)
        }), Kt, (tt => {
          dt.sendMessageToServer("greenvilleLumberAction", tt)
        })),
        Ft = new qB((tt => {
          Nt.g.Fx(uB, tt)
        }), (tt => {
          Nt.g.Fx(JB, tt)
        }), Kt, (tt => {
          dt.sendMessageToServer("greenvilleFarmAction", tt)
        })),
        pt = new uN((tt => {
          Nt.g.Fx(VN, tt)
        }), Kt, ((tt, rt, Bt) => {
          dt.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: tt,
            smugglerSlot: rt,
            greenvilleSmuggleRequestId: Bt
          })
        }), (() => {
          (0, gt.c)(dt, Ut)
        }));
      ft.push(Zt, Xt, Qt, yt, Ft, pt, jt);
      let st = null,
        Ct = null,
        Vt = null;
      return {
        onCreate: tt => {
          dt = tt, Ot.start(tt), Pt = new XS(wt), ct = new nS(tt, wt), mt = Bt ? null : new og(tt, Ut, (tt => {
            Nt.g.Fx(zg, tt)
          })), bt = new fg(new Dt.b(ZS, "greenvilleGame:marketDistance"), (tt => {
            Nt.g.Fx(xg, tt)
          }), (rt => {
            tt.sendMessageToServer("greenvilleTutorialAction", rt)
          }), Mt.celebrate, Ot), st = (0, Yt.R)((0, St.createElement)(St.Fragment, null, (0, St.createElement)(gg, {
            controller: ht,
            nav: Ot
          }), (0, St.createElement)(Gt, {
            controller: it
          }), (0, St.createElement)(ek, {
            controller: Mt
          }), (0, St.createElement)(iS, {
            market: wt,
            markers: Pt
          }), (0, St.createElement)(Tg, {
            controller: bt
          }), (0, St.createElement)(Xg, {
            controller: bt
          }), (0, St.createElement)(BS, {
            controller: wt
          }), (0, St.createElement)(Fg, {
            controller: bt
          }), (0, St.createElement)(pN, {
            controller: ht
          }), (0, St.createElement)(Ig, {
            controller: mt
          }), (0, St.createElement)(sk, {
            controller: ht
          }, (0, St.createElement)(yg), (0, St.createElement)(jN, {
            controller: Ot,
            onOpen: jt.open
          }), (0, St.createElement)(xr, {
            sounds: Wt
          }), (0, St.createElement)(Dk, {
            controller: Ft
          }), (0, St.createElement)(SS, {
            controller: wt
          }), (0, St.createElement)(ZB, {
            controller: yt
          })), (0, St.createElement)(sN, {
            controller: ht
          })), {
            content: (0, St.createElement)(St.Fragment, null, (0, St.createElement)(PB, {
              controller: Zt
            }), (0, St.createElement)(Jr, {
              controller: Xt
            }), (0, St.createElement)(er, {
              controller: Qt
            }), (0, St.createElement)(KB, {
              controller: yt
            }), (0, St.createElement)(Lk, {
              controller: Ft
            }), (0, St.createElement)(vN, {
              controller: pt
            }), (0, St.createElement)(wN, {
              controller: jt,
              nav: Ot
            })),
            onClose: () => {
              for (const tt of ft) tt.onMenuClosed()
            }
          }), Ct = (0, Yt.N)(jt.open), Vt = (0, Lt.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: jt.open
          })
        },
        onClose: () => {
          var tt;
          st(), Ct(), Vt(), Ot.dispose(), Mt.dispose(), it.dispose(), Zt.dropPresses(), Xt.dropPresses(), Qt.dropPresses(), Pt.waypoints.dispose(), ct.dispose(), yt.dropPresses(), Ft.dropPresses(), bt.dispose(), pt.dropPresses(), null === (tt = mt) || void 0 === tt || tt.dispose()
        },
        onAfterRender: (tt, rt) => {
          var Bt;
          const kt = dt.getPositionView(Ut);
          Pt.frame(rt, kt), ct.frame(), bt.frame(rt, kt), Ot.frame(rt, kt, dt.isLocalPlayerInVehicle()), null === (Bt = mt) || void 0 === Bt || Bt.frame(rt.cameraPosition, Ot.isInSewers())
        },
        onReceivedMessageFromServer: (tt, rt) => {
          "greenvilleBackpack" === tt ? it.rn(rt) : "greenvilleOreBuyer" === tt ? Zt.rn(rt) : "greenvilleLumberMill" === tt ? yt.rn(rt) : "greenvilleDemolition" === tt ? Xt.rn(rt) : "greenvilleGarage" === tt ? Qt.rn(rt) : "greenvilleFarmBoard" === tt ? Ft.rn(rt) : "greenvilleSmuggler" === tt ? pt.rn(rt) : "greenvilleMarket" === tt ? wt.rn(rt) : "greenvilleHud" === tt ? ht.rn(rt) : "greenvilleLevelUp" === tt ? Mt.rn(rt) : "greenvillePlots" === tt ? Ot.rn(rt) : "greenvilleMapMarkers" === tt ? Ot.receiveMarkers(rt) : "greenvilleTutorial" === tt ? bt.rn(rt) : "greenvilleWeather" === tt && mt.rn(rt)
        }
      }
    }
  },
  65131: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      i: () => Lt,
      j: () => St
    });
    const kt = 1 / .6;

    function St(tt, rt, Bt) {
      return {
        at: tt,
        colours: [rt, Bt],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Nt = {
      kind: "smokePuff"
    };

    function gt(tt) {
      const [
        [rt, Bt, kt],
        [St, Nt, gt]
      ] = tt.colours, [Lt, Yt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha, Dt = {
        minColor: [rt, Bt, kt, Lt],
        maxColor: [St, Nt, gt, Yt]
      }, dt = [{
        timeFraction: 0,
        ...Dt
      }];
      return tt.hold && dt.push({
        timeFraction: tt.hold,
        ...Dt
      }), dt.push({
        timeFraction: 1,
        minColor: [rt, Bt, kt, 0],
        maxColor: [St, Nt, gt, 0]
      }), dt
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.style = tt, this.capacity = rt, this.half = Bt, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, rt, Bt) {
        var kt;
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bt === this.lastFrame) return !1;
        if (this.lastFrame = Bt, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Nt = null !== (kt = this.particles) && void 0 !== kt ? kt : this.make(tt, rt, Bt);
        return Nt && (Nt.moveTo(rt, this.half), Nt.emit(St)), !0
      }
      make(tt, rt, Bt) {
        if (Bt - this.failedFrame < this.retryFrames && Bt >= this.failedFrame) return null;
        const St = tt.createParticles(function(tt, rt) {
          var Bt, St;
          return {
            texture: null !== (Bt = tt.texture) && void 0 !== Bt ? Bt : tt.soft ? Nt : "square_particle",
            capacity: rt,
            minLifeTime: tt.life[0] / kt,
            maxLifeTime: tt.life[1] / kt,
            minEmitPower: tt.power[0] * kt,
            maxEmitPower: tt.power[1] * kt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * kt * kt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: tt.ramp ? (St = tt.ramp, St.map((tt => {
              let {
                at: rt,
                colours: [
                  [Bt, kt, St],
                  [Nt, gt, Lt]
                ],
                alpha: Yt
              } = tt;
              return {
                timeFraction: rt,
                minColor: [Bt, kt, St, Yt],
                maxColor: [Nt, gt, Lt, Yt]
              }
            }))) : gt(tt),
            blendMode: tt.blendMode,
            shrinkFrom: tt.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: rt,
          half: this.half
        });
        return St.isLive() ? (this.retryFrames = 0, this.particles = St, St) : (St.dispose(), this.failedFrame = Bt, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65683: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(112);
    class St {
      constructor(tt, rt) {
        this.api = tt, this.style = rt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kt.isMobile)() ? rt.touch : rt.desktop;
        const {
          half: Bt,
          low: St,
          high: Nt
        } = rt.box;
        this.boxHalfExtents = [Bt, (Nt - St) / 2, Bt]
      }
      onAfterRender(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Bt = performance.now(),
          kt = 0 === this.lastMs ? 0 : Math.min(Bt - this.lastMs, 250) / 1e3;
        this.lastMs = Bt;
        const {
          half: St,
          low: Nt,
          high: gt
        } = this.style.box, Lt = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > St;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Lt && this.dispose(), (Lt || Bt >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Bt + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
        const Yt = this.tier.perS * rt;
        if (this.roofed || Yt <= 0) return void(this.budget = 0);
        const Dt = this.at;
        let dt;
        Dt[0] = tt[0], Dt[1] = tt[1] + (Nt + gt) / 2, Dt[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Yt * kt, Yt / 4), dt = Math.floor(this.budget), this.budget -= dt) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Dt,
          half: this.boxHalfExtents
        }), dt = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), dt > 0 && (this.system.moveTo(Dt, this.boxHalfExtents), this.system.emit(dt))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [rt, Bt, kt] = tt;
        const St = Math.floor(rt),
          Nt = Math.floor(kt);
        let gt = 0;
        for (let Lt = Math.floor(Bt) + 1; Lt <= Math.floor(Bt) + this.style.box.high; Lt++)
          if (gt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(St, Lt, Nt)) ? gt + 1 : 0, gt >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65604: (tt, rt, Bt) => {
    function kt(tt) {
      return document.querySelector(`.HotBar [data-inven-idx="${tt}"]`)
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  65685: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      f: () => Yt
    });
    var kt = Bt(3846),
      St = Bt(65131);

    function Nt(tt, rt, Bt, kt) {
      let [St, Nt, gt] = tt;
      return [{
        timeFraction: 0,
        minColor: [St, Nt, gt, 0]
      }, {
        timeFraction: Bt,
        minColor: [St, Nt, gt, rt]
      }, {
        timeFraction: kt,
        minColor: [St, Nt, gt, rt]
      }, {
        timeFraction: 1,
        minColor: [St, Nt, gt, 0]
      }]
    }
    const gt = [8, 12],
      Lt = .3,
      Yt = {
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
          minLifeTime: gt[0] / St.e,
          maxLifeTime: gt[1] / St.e,
          minEmitPower: 1.1 * St.e * .8,
          maxEmitPower: 1.1 * St.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Lt, -1, Lt],
          colorGradients: Nt([245, 250, 255], .9, .12, .85),
          blendMode: kt.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Dt = [.9, 1.2],
      dt = [.04, .1],
      xt = {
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
          minLifeTime: Dt[0] / St.e,
          maxLifeTime: Dt[1] / St.e,
          minEmitPower: 14 * St.e * .9,
          maxEmitPower: 14 * St.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [dt[0], -1, dt[0]],
          dir2: [dt[1], -1, dt[1]],
          colorGradients: Nt([190, 210, 235], .6, .08, .9),
          blendMode: kt.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65346: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => Lt,
      f: () => gt
    });
    var kt = Bt(1128);
    const St = "(max-height: 420px), (max-width: 650px)";

    function Nt() {
      return (0, kt.b)(St)
    }

    function gt(tt) {
      return (0, kt.g)(St, tt)
    }

    function Lt() {
      return (0, kt.c)(St)
    }
  },
  65358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt) {
      let rt = kt.get(tt);
      return rt || (rt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, kt.set(tt, rt)), rt
    }

    function Nt(tt, rt) {
      const Bt = St(tt);
      Bt.hidden !== rt && (Bt.hidden = rt, tt.hidden = rt)
    }

    function gt(tt, rt, Bt) {
      const kt = St(tt);
      kt.x === rt && kt.y === Bt || (kt.x = rt, kt.y = Bt, tt.style.translate = `${rt}vw ${Bt}vh`)
    }
  },
  43347: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => gt
    });
    var kt = Bt(9997);
    const St = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Nt = [150, 150, 150],
      gt = -2147483648;
    class Lt {
      constructor(tt) {
        this.averages = tt, this.byId = new Map
      }
      get(tt) {
        var rt, Bt, gt, Lt, Yt;
        const Dt = this.byId.get(tt);
        if (void 0 !== Dt) return Dt;
        const dt = null !== (rt = null === (Bt = kt.k[tt]) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : "",
          xt = dt.split("|")[0],
          nt = null !== (gt = this.averages[dt]) && void 0 !== gt ? gt : this.averages[xt],
          Ut = null !== (Lt = null !== (Yt = null === nt || void 0 === nt ? void 0 : nt[0]) && void 0 !== Yt ? Yt : St[xt]) && void 0 !== Lt ? Lt : 0 === (null === nt || void 0 === nt ? void 0 : nt.length) ? null : Nt;
        return this.byId.set(tt, Ut), Ut
      }
      getDrawnIds() {
        const tt = new Uint8Array(65536);
        for (let rt = 1; rt < 65536; rt++) void 0 !== kt.k[rt] && null !== this.get(rt) && (tt[rt] = 1);
        return tt
      }
      drawPixel(tt, rt, Bt, kt, St, Nt) {
        const Lt = function(tt, rt, Bt) {
            const kt = tt - rt + (tt - Bt);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kt))
          }(kt, St === gt ? kt : St, Nt === gt ? kt : Nt),
          Yt = this.get(Bt);
        tt[rt] = Yt[0] * Lt, tt[rt + 1] = Yt[1] * Lt, tt[rt + 2] = Yt[2] * Lt, tt[rt + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);