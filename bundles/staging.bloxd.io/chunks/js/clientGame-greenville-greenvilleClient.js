export const id = 22;
export const ids = [22];
export const modules = {
  42393: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    const Qk = [{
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

    function hk(kk, mk, Gk) {
      const hk = Math.abs(kk - mk),
        ck = Date.now() - Gk;
      for (const xk of Qk)
        if (kk < xk.maxDist) return hk >= xk.hardUpdateDist || ck > xk.timeBetweenSoftChecks && hk >= xk.softUpdateDist;
      return !1
    }
  },
  43317: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(43323);
    async function hk() {
      const {
        averageColors: kk
      } = await Gk.e(9).then((() => Gk(39389)));
      return new Qk.c(kk)
    }
  },
  65754: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk
    });
    var Qk = Gk(42393),
      hk = Gk(1424),
      ck = Gk(1480),
      xk = Gk(65519),
      Hk = Gk(65756);
    class Jk {
      constructor(kk, mk) {
        var Gk;
        this.classes = kk, this.distanceKey = mk, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Xe = !1, this.Aq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Aq), null === (Gk = window.visualViewport) || void 0 === Gk || Gk.addEventListener("resize", this.Aq)
      }
      bindMarker(kk) {
        const mk = this.refs.get(kk);
        if (mk) return mk;
        const Gk = mk => {
          var Qk;
          null === (Qk = this.markers.get(kk)) || void 0 === Qk || Qk.stopObserving(), this.markers.delete(kk), mk && !this.Xe ? (this.markers.set(kk, this.mount(mk)), this.refs.set(kk, Gk)) : this.refs.delete(kk)
        };
        return this.refs.set(kk, Gk), Gk
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(kk) {
        this.render = kk
      }
      update(kk, mk, Gk, Qk, hk) {
        const ck = this.markers.get(kk);
        ck && (ck.target ??= [0, 0, 0], ck.target[0] = mk, ck.target[1] = Gk, ck.target[2] = Qk, this.place(ck), this.LQ(ck, hk && Math.hypot(mk - hk[0], Gk - hk[1], Qk - hk[2])))
      }
      toggleClass(kk, mk, Gk) {
        var Qk;
        null === (Qk = this.markers.get(kk)) || void 0 === Qk || Qk.root.classList.toggle(mk, Gk)
      }
      dispose() {
        var kk;
        this.Xe = !0, window.removeEventListener("resize", this.Aq), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", this.Aq);
        for (const mk of this.markers.values()) mk.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(kk) {
        const {
          render: mk,
          viewport: Gk
        } = this;
        if (!mk || !kk.target) return;
        const Qk = (50 - mk.screenBandPct.y) / 100 * Gk.height,
          hk = {
            x: kk.halfSize.width + 8,
            top: kk.halfSize.height + 8,
            bottom: kk.halfSize.height + kk.labelsBelow + Qk
          },
          ck = mk.projectWorldPosToViewport(kk.target),
          Jk = null !== ck && void 0 !== ck ? ck : mk.projectWorldPosToScreenPos(kk.target),
          dk = (0, Hk.e)({
            x: Jk.x,
            y: Jk.y,
            text: ck
          }, hk, Gk);
        (0, xk.d)(kk.root, Math.round(100 * dk.x) / 100, Math.round(100 * dk.y) / 100)
      }
      LQ(kk, mk) {
        if (null === mk) return void(null !== kk.metres && (kk.metres = null, kk.distance.textContent = ""));
        const Gk = Date.now();
        (null === kk.metres || (0, Qk.c)(mk, kk.metres, kk.metresShownAt)) && (kk.metres = Math.round(mk), kk.metresShownAt = Gk, kk.distance.textContent = (0, hk.y)(ck.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(kk.metres)
        }))
      }
      mount(kk) {
        const mk = {
            root: kk,
            distance: kk.querySelector(`.${this.classes.distance}`),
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
          Gk = kk.querySelector(`.${this.classes.labels}`),
          Qk = new ResizeObserver((() => {
            mk.halfSize = {
              width: Math.max(kk.offsetWidth, Gk.offsetWidth) / 2,
              height: kk.offsetHeight / 2
            }, mk.labelsBelow = Gk.offsetTop + Gk.offsetHeight - kk.offsetHeight, this.place(mk)
          }));
        return Qk.observe(kk, {
          box: "border-box"
        }), Qk.observe(Gk, {
          box: "border-box"
        }), mk.stopObserving = () => {
          Qk.disconnect()
        }, mk
      }
    }
  },
  65323: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => xk,
      j: () => Hk,
      m: () => dk,
      n: () => jk,
      p: () => Mk,
      r: () => Zk
    });
    const Qk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      hk = [0, 1, 2, 0, 2, 3],
      ck = [4, 5];

    function xk(kk, mk, Gk, Qk, hk) {
      for (let xk = 0; xk < 6; xk++) ck.includes(xk) === hk && nk(kk, mk, Gk, Qk, xk)
    }

    function Hk(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < 6; hk++) nk(kk, mk, Gk, Qk, hk)
    }

    function Jk(kk, mk, Gk, Qk, hk) {
      for (let ck = 0; ck < 3; ck++) {
        const [xk, Jk] = [(ck + 1) % 3, (ck + 2) % 3];
        for (const dk of [-1, 1])
          for (const Zk of [-1, 1]) {
            const jk = [Gk[0], Gk[1], Gk[2]];
            jk[xk] += dk * Qk[xk] / 2, jk[Jk] += Zk * Qk[Jk] / 2;
            const Mk = [hk, hk, hk];
            Mk[ck] = Qk[ck] + hk, Hk(kk, mk, jk, Mk)
          }
      }
    }

    function dk(kk, mk, Gk, ck, xk) {
      for (let Hk = 0; Hk < 6; Hk++)
        for (const Jk of [0, 1]) {
          const [dk, Zk, jk] = [Jk + 2, Jk + 1, (Jk + 3) % 4], Mk = kk.length / 3;
          for (const [mk, hk] of [
              [Jk, Zk],
              [dk, Zk],
              [dk, jk],
              [Jk, jk]
            ])
            for (let Jk = 0; Jk < 3; Jk++) {
              const dk = Qk[3 * (4 * Hk + mk) + Jk],
                Zk = Qk[3 * (4 * Hk + hk) + Jk];
              kk.push((dk + (Zk - dk) * xk) * ck / 2 + Gk[Jk])
            }
          for (const kk of hk) mk.push(Mk + kk)
        }
    }

    function Zk(kk, mk, Gk) {
      const Qk = [mk[0] - kk[0], mk[1] - kk[1], mk[2] - kk[2]],
        hk = [(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2],
        ck = [];
      for (let xk = 0; xk < 3; xk++) {
        const Hk = (xk + 1) % 3,
          Jk = (xk + 2) % 3;
        for (const dk of [kk[Hk], mk[Hk]])
          for (const Zk of [kk[Jk], mk[Jk]]) {
            const kk = [0, 0, 0],
              mk = [Gk, Gk, Gk];
            kk[xk] = hk[xk], mk[xk] = Qk[xk] + Gk, kk[Hk] = dk, kk[Jk] = Zk, ck.push([kk, mk])
          }
      }
      return ck
    }

    function jk(kk, mk, Gk) {
      const Qk = mk[0][0],
        hk = [],
        ck = [];
      for (const [xk, Jk] of mk) Hk(hk, ck, [xk[0] - Qk[0], xk[1] - Qk[1], xk[2] - Qk[2]], Jk);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function Mk(kk, mk, Gk, Qk) {
      const hk = [],
        ck = [];
      for (const [xk, Jk, dk, Zk, jk, Mk] of mk) Hk(hk, ck, [Zk + .5, jk + .5, Mk + .5], [xk, Jk, dk]);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function nk(kk, mk, Gk, ck, xk) {
      let [Hk, Jk, dk] = Gk, [Zk, jk, Mk] = ck;
      const nk = kk.length / 3;
      for (let hk = 4 * xk; hk < 4 * xk + 4; hk++) kk.push(Qk[3 * hk] * Zk / 2 + Hk, Qk[3 * hk + 1] * jk / 2 + Jk, Qk[3 * hk + 2] * Mk / 2 + dk);
      for (const Qk of hk) mk.push(nk + Qk)
    }
  },
  65502: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Hk
    });
    var Qk = Gk(450),
      hk = Gk(39146),
      ck = Gk(6291);

    function xk(kk) {
      const mk = (0, ck.e)(kk);
      return (0, Qk.Db)(kk, void 0 === mk ? void 0 : (0, hk.displayNameOf)(mk))
    }

    function Hk(kk, mk) {
      return kk(xk(mk))
    }
  },
  65765: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => fx
    });
    const Qk = ["market", "demolition", "mining", "woodcutting", "farming"];
    var hk = Gk(68),
      ck = Gk(27),
      xk = Gk(65774),
      Hk = Gk(4290),
      Jk = Gk(4287),
      dk = Gk(65754),
      Zk = Gk(4513);
    const jk = "greenvilleBackpackView";
    class Mk {
      constructor(kk, mk) {
        this.Ij = kk, this.onCentredBurst = mk, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      fj(kk) {
        if ("hide" === kk[0]) this.view = null;
        else if ("show" === kk[0]) {
          var mk, Gk;
          const [, Qk, hk, ck, xk] = kk;
          this.view = {
            bag: Qk,
            capacity: hk,
            shardsPerItem: ck,
            pile: xk.flatMap((kk => {
              let [mk, Gk] = kk;
              return Array(Gk).fill(mk)
            })),
            total: xk.reduce(((kk, mk) => {
              let [, Gk] = mk;
              return kk + Gk
            }), 0),
            contents: xk,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (mk = null === (Gk = this.view) || void 0 === Gk ? void 0 : Gk.unload) && void 0 !== mk ? mk : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${kk[0]} with no backpack shown`);
          if ("unload" === kk[0]) {
            const mk = this.view.total >= this.view.capacity && !(0, Zk.c)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: kk[1],
                bursting: mk
              }
            }, mk && this.startBurst()
          } else {
            var Qk, hk;
            const mk = kk[1],
              Gk = this.view.contents.find((kk => {
                let [Gk] = kk;
                return Gk === mk
              })),
              ck = this.view.contents.filter((kk => {
                let [Gk] = kk;
                return Gk !== mk
              })),
              xk = null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== Qk ? Qk : 0,
              Hk = null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk[2]) && void 0 !== hk ? hk : 0;
            "shard" === kk[0] ? this.view = {
              ...this.view,
              contents: [...ck, [mk, xk, Hk + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...ck, [mk, xk + 1, 0]],
              pile: [...this.view.pile, mk],
              arrival: {
                item: mk,
                token: ++this.arrivalToken,
                fromShards: Hk > 0
              }
            }
          }
        }
        this.Ij(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var kk;
          this.burstTimer = null;
          const mk = null === (kk = this.view) || void 0 === kk ? void 0 : kk.unload;
          mk && (this.view = {
            ...this.view,
            unload: {
              ...mk,
              bursting: !1
            }
          }, this.Ij(this.view))
        }), 900)
      }
    }
    var nk = Gk(1291),
      ek = Gk.n(nk),
      Xk = Gk(42350),
      Uk = Gk(2748),
      gk = Gk(5408),
      lk = Gk(1905);
    const pk = Gk.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const qk = Gk.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Ck = Gk(1322);
    const Rk = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: pk,
          front: qk
        }
      },
      Pk = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Lk = (0, hk.forwardRef)((function(kk, mk) {
        let {
          bag: Gk,
          contents: Qk,
          pile: hk,
          capacity: ck,
          full: xk,
          children: Hk
        } = kk;
        const Jk = Rk[Gk];
        return (0, Ck.jsxs)("div", {
          ref: mk,
          className: ek()("GreenvilleBackpackBag", Jk.className, {
            Full: xk
          }),
          children: [Hk, (0, Ck.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Jk.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Gk && (0, Ck.jsx)(Ik, {
            contents: Qk,
            capacity: ck
          }), "basket" === Gk && (0, Ck.jsx)(Tk, {
            pile: hk
          }), null !== Jk.front && (0, Ck.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Jk.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function ik() {
      for (const {
          back: kk,
          front: mk
        }
        of Object.values(Rk))
        for (const Gk of null === mk ? [kk] : [kk, mk]) {
          const kk = new Image;
          kk.src = Gk, kk.decode().catch((kk => {
            console.error("[greenville] bag art failed to load", Gk, kk)
          }))
        }
    }

    function Ik(kk) {
      let {
        contents: mk,
        capacity: Gk
      } = kk;
      const Qk = [...mk].sort(((kk, mk) => {
        let [Gk] = kk, [Qk] = mk;
        return Gk.localeCompare(Qk)
      }));
      let hk = 0;
      return (0, Ck.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Qk.map((kk => {
          let [mk, Qk] = kk;
          const ck = Math.min(1 - hk, Qk / Gk),
            xk = (0, Ck.jsx)(vk, {
              item: mk,
              below: hk,
              share: ck
            }, mk);
          return hk += ck, xk
        }))
      })
    }

    function Tk(kk) {
      let {
        pile: mk
      } = kk;
      return (0, Ck.jsx)(Ck.Fragment, {
        children: mk.map(((kk, mk) => {
          const [Gk, Qk, hk] = Pk[mk];
          return (0, Ck.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Gk}%`,
              top: `${Qk}%`,
              rotate: `${hk}deg`
            },
            children: (0, Ck.jsx)(Uk.b, {
              itemName: kk,
              amount: 0
            })
          }, mk)
        }))
      })
    }
    const vk = (0, hk.memo)((function(kk) {
      let {
        item: mk,
        below: Gk,
        share: Qk
      } = kk;
      return (0, Ck.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Gk})`,
          height: `calc(var(--rise) * ${Qk} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((kk, Gk) => (0, Ck.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Ck.jsx)(Uk.b, {
            itemName: mk,
            amount: 0
          })
        }, Gk)))
      })
    }));
    var Sk = Gk(87),
      uk = Gk(19),
      Dk = Gk(2556),
      ak = Gk(1424);
    const wk = [{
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

    function Ek(kk, mk) {
      const Gk = kk.getBoundingClientRect(),
        Qk = mk.left + mk.width / 2 - (Gk.left + Gk.width / 2);
      return kk.animate([{
        transform: `translate(${Qk}px, ${mk.bottom-Gk.bottom}px) scale(${mk.width/Gk.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Yk(kk) {
      let {
        view: mk,
        bursting: Gk,
        leaving: Qk,
        bagRef: ck,
        cornerBag: xk,
        leftFrom: Hk
      } = kk;
      const {
        t: Jk
      } = (0, ak.F)(), {
        isTouchScreen: dk
      } = (0, uk.o)(["isTouchScreen"]), jk = (0, hk.useRef)(null), Mk = (0, hk.useRef)(Gk).current;
      return (0, hk.useLayoutEffect)((() => {
        const kk = jk.current,
          mk = Mk || (0, Zk.c)() ? null : Ek(kk, xk.current.getBoundingClientRect());
        return () => {
          Hk.current = kk.getBoundingClientRect(), null === mk || void 0 === mk || mk.cancel()
        }
      }), [Mk, xk, Hk]), (0, hk.useLayoutEffect)((() => {
        if (!Gk || (0, Zk.c)()) return;
        const kk = ck.current.animate(wk, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          kk.cancel()
        }
      }), [Gk, ck]), (0, Sk.createPortal)((0, Ck.jsxs)("div", {
        className: ek()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === mk.bag,
          Bursting: Gk,
          Leaving: Qk
        }),
        role: "status",
        children: [(0, Ck.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Jk("basket" === mk.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Ck.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Ck.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Ck.jsx)("div", {
            ref: jk,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Ck.jsx)(Lk, {
              ref: ck,
              bag: mk.bag,
              contents: mk.contents,
              pile: mk.pile,
              capacity: mk.capacity,
              full: !Gk
            })
          })]
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === mk.bag && Jk("greenvilleGame:basketReturnClerk"), "rucksack" === mk.bag && dk && Jk("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === mk.bag && !dk && (0, Ck.jsxs)(Ck.Fragment, {
            children: [(0, Ck.jsx)(Dk.c, {
              noaAction: "SpecialAction2"
            }), Jk("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Ok = Gk(2579),
      Kk = Gk(65783);
    const bk = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let tk = 1;

    function Bk(kk) {
      let {
        x: mk,
        y: Gk
      } = kk;
      return {
        x: Math.min(Math.max(mk, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Gk, 32), window.innerHeight - 32)
      }
    }

    function Nk(kk) {
      let {
        unload: mk,
        from: Gk
      } = kk;
      const Qk = (0, gk.e)(),
        [ck, xk] = (0, hk.useState)([]),
        [Hk, Jk] = (0, hk.useState)([]),
        dk = (0, hk.useRef)(null),
        jk = (0, hk.useRef)(null === mk || void 0 === mk ? void 0 : mk.token);
      (0, hk.useLayoutEffect)((() => {
        if (null !== mk && mk.token !== jk.current && (jk.current = mk.token, !Qk && !(0, Zk.c)())) {
          const kk = function(kk, mk) {
            const Gk = Math.max(1, Math.min(4, Math.floor(14 / kk.items.length))),
              Qk = [];
            for (const [ck, xk] of kk.items) {
              const kk = Math.min(xk, Gk);
              for (let mk = 0; mk < kk; mk++) Qk.push({
                item: ck,
                gain: mk === kk - 1 ? xk : null
              })
            }
            const hk = {
              x: mk.left + mk.width / 2,
              y: mk.top + .55 * mk.height
            };
            return Qk.map(((kk, Gk) => {
              let {
                item: ck,
                gain: xk
              } = kk;
              const Hk = (240 * (Gk + .5) / Qk.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Jk = mk.height * (.6 + .35 * Math.random());
              return {
                id: tk++,
                item: ck,
                order: Gk,
                from: hk,
                burstTo: Bk({
                  x: hk.x + Math.cos(Hk) * Jk,
                  y: hk.y + Math.sin(Hk) * Jk
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: xk
              }
            }))
          }(mk, Gk.current.getBoundingClientRect());
          xk((mk => [...mk, ...kk]))
        }
      }), [mk]), (0, hk.useEffect)((() => () => {
        var kk;
        null === (kk = dk.current) || void 0 === kk || kk.cancel()
      }), []);
      const Mk = (0, hk.useCallback)(((kk, mk) => {
          var Gk;
          null !== mk && void 0 !== mk && mk.slot && (null === (Gk = dk.current) || void 0 === Gk || Gk.cancel(), dk.current = mk.element.animate(bk, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== mk && null !== kk.gain) {
            const Gk = mk.element.getBoundingClientRect(),
              Qk = {
                id: kk.id,
                item: kk.item,
                count: kk.gain,
                at: {
                  x: Gk.left + Gk.width / 2,
                  y: Gk.top
                }
              };
            Jk((kk => [...kk, Qk]))
          }
          xk((mk => mk.filter((mk => mk.id !== kk.id))))
        }), []),
        nk = (0, hk.useCallback)((kk => {
          Jk((mk => mk.filter((mk => mk.id !== kk))))
        }), []);
      return (0, Sk.createPortal)((0, Ck.jsxs)(Ck.Fragment, {
        children: [ck.map((kk => (0, Ck.jsx)(Vk, {
          flight: kk,
          onLanded: Mk
        }, kk.id))), Hk.map((kk => (0, Ck.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: kk.at.x,
            top: kk.at.y
          },
          onAnimationEnd: () => {
            nk(kk.id)
          },
          children: ["+", kk.count, (0, Ck.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Ck.jsx)(Uk.b, {
              itemName: kk.item,
              amount: 0
            })
          })]
        }, kk.id)))]
      }), document.body)
    }

    function Wk(kk, mk, Gk) {
      let {
        x: Qk,
        y: hk
      } = kk;
      return `translate(${Qk}px, ${hk}px) scale(${mk}) rotate(${Gk}deg)`
    }

    function Vk(kk) {
      let {
        flight: mk,
        onLanded: Gk
      } = kk;
      const Qk = (0, hk.useRef)(null);
      return (0, hk.useEffect)((() => {
        const {
          from: kk,
          burstTo: hk,
          spinDeg: ck,
          order: xk
        } = mk, Hk = Qk.current, Jk = Hk.animate([{
          transform: Wk(kk, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Wk(hk, 1.3, ck),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * xk,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let dk = null;
        return Jk.onfinish = () => {
          const kk = function(kk) {
            const mk = Ok.gameBridge.latest("hotbar").items.findIndex((mk => (null === mk || void 0 === mk ? void 0 : mk.name) === kk)),
              Gk = -1 === mk ? null : (0, Kk.d)(mk);
            if (null !== Gk) return {
              element: Gk,
              slot: !0
            };
            const Qk = document.querySelector(".HotBar");
            return null === Qk ? null : {
              element: Qk,
              slot: !1
            }
          }(mk.item);
          if (null === kk) return void Gk(mk, null);
          const Qk = kk.element.getBoundingClientRect();
          dk = Hk.animate([{
            transform: Wk(hk, 1.3, ck),
            easing: "ease-out"
          }, {
            transform: Wk({
              x: hk.x,
              y: hk.y - 24
            }, 1.4, 1.1 * ck),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Wk({
              x: Qk.left + Qk.width / 2,
              y: Qk.top + Qk.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * xk,
            fill: "both"
          }), dk.onfinish = () => {
            Gk(mk, kk)
          }
        }, () => {
          Jk.onfinish = null, Jk.cancel(), null !== dk && (dk.onfinish = null, dk.cancel())
        }
      }), [mk, Gk]), (0, Ck.jsx)("div", {
        ref: Qk,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Ck.jsx)(Uk.b, {
          itemName: mk.item,
          amount: 0
        })
      })
    }
    const zk = 1800,
      Ak = [{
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
      yk = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Fk = 1;

    function fk(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(jk, null), (0, hk.useEffect)(ik, []);
      const Gk = mk.getView();
      return null === Gk ? null : (0, Ck.jsx)(Xk.g, {
        placement: "bottomLeft",
        children: (0, Ck.jsx)(rk, {
          view: Gk
        })
      })
    }

    function rk(kk) {
      let {
        view: mk
      } = kk;
      const Gk = (0, gk.e)(),
        [Qk, ck] = (0, hk.useState)([]),
        xk = (0, hk.useRef)(null),
        Hk = (0, hk.useRef)(null),
        Jk = (0, hk.useRef)(null),
        dk = (0, hk.useRef)(null),
        jk = (0, hk.useRef)([]),
        Mk = (0, hk.useRef)({
          arrival: mk.arrival,
          showToken: mk.showToken
        }),
        {
          arrival: nk,
          showToken: Xk,
          unload: lk
        } = mk,
        pk = null !== lk && lk.bursting;
      (0, hk.useLayoutEffect)((() => {
        var kk;
        if (Xk !== Mk.current.showToken) ck([]);
        else if (null !== nk && nk.token !== (null === (kk = Mk.current.arrival) || void 0 === kk ? void 0 : kk.token) && !(0, Zk.c)()) {
          const kk = {
            id: Fk++,
            item: nk.item,
            fromShards: nk.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          ck((mk => mk.length < 6 ? [...mk, kk] : mk))
        }
        Mk.current = {
          arrival: nk,
          showToken: Xk
        }
      }), [nk, Xk]), (0, hk.useEffect)((() => () => {
        for (const kk of jk.current) kk.cancel()
      }), []);
      const qk = (0, hk.useCallback)((() => {
          for (const kk of jk.current) kk.cancel();
          jk.current = [xk.current.animate(Ak, {
            duration: 300,
            easing: "ease-out"
          }), dk.current.animate(yk, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Rk = (0, hk.useCallback)((kk => {
          ck((mk => mk.filter((mk => mk.id !== kk)))), qk()
        }), [qk]),
        Pk = mk.total - Qk.length,
        ik = Pk >= mk.capacity,
        Ik = function(kk) {
          const [mk, Gk] = (0, hk.useState)(null);
          return (0, hk.useLayoutEffect)((() => {
            if (!kk) return void Gk(null);
            Gk("shown");
            const mk = window.setTimeout((() => {
                Gk("leaving")
              }), zk),
              Qk = window.setTimeout((() => {
                Gk(null)
              }), 2050);
            return () => {
              window.clearTimeout(mk), window.clearTimeout(Qk)
            }
          }), [kk]), mk
        }("basket" === mk.bag && ik),
        Tk = !Gk && ("basket" === mk.bag ? null !== Ik : ik || pk);
      (0, hk.useLayoutEffect)((() => {
        const kk = Jk.current;
        if (Tk || null === kk) return;
        if (Jk.current = null, (0, Zk.c)()) return;
        const mk = Ek(xk.current, kk);
        return () => {
          mk.cancel()
        }
      }), [Tk]);
      const vk = mk.contents.map((kk => {
          let [Gk, hk, ck] = kk;
          const xk = Qk.filter((kk => kk.item === Gk)),
            Hk = xk.some((kk => kk.fromShards));
          return [Gk, hk - xk.length, Hk ? mk.shardsPerItem : ck]
        })),
        Sk = vk.filter((kk => {
          let [, mk, Gk] = kk;
          return mk > 0 || Gk > 0
        })).reverse().slice(0, 4);
      return (0, Ck.jsxs)("div", {
        className: ek()("GreenvilleBackpack", {
          Basket: "basket" === mk.bag,
          Away: Tk
        }),
        children: [(0, Ck.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Ck.jsx)("span", {
            ref: dk,
            className: ek()("GreenvilleBackpackTotal", {
              Full: ik
            }),
            children: Pk
          }), (0, Ck.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", mk.capacity]
          })]
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Ck.jsx)(Lk, {
            ref: xk,
            bag: mk.bag,
            contents: vk,
            pile: mk.pile.slice(0, mk.pile.length - Qk.length),
            capacity: mk.capacity,
            full: ik,
            children: Qk.map((kk => (0, Ck.jsx)(km, {
              drop: kk,
              onLanded: Rk
            }, kk.id)))
          }), Tk && (0, Ck.jsx)(Yk, {
            view: mk,
            bursting: pk,
            leaving: "leaving" === Ik,
            bagRef: Hk,
            cornerBag: xk,
            leftFrom: Jk
          }), (0, Ck.jsx)(Nk, {
            unload: lk,
            from: Tk ? Hk : xk
          }), (0, Ck.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Sk.length > 0 && (0, Ck.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Sk.map((kk => {
                let [Gk, Qk, hk] = kk;
                return (0, Ck.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Ck.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Ck.jsx)(Uk.b, {
                      itemName: Gk,
                      amount: 0
                    })
                  }), Qk > 0 && (0, Ck.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Qk]
                  }), hk > 0 && (0, Ck.jsx)(sk, {
                    shards: hk,
                    shardsPerItem: mk.shardsPerItem
                  })]
                }, Gk)
              }))
            })
          })]
        })]
      })
    }

    function sk(kk) {
      let {
        shards: mk,
        shardsPerItem: Gk
      } = kk;
      return (0, Ck.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Gk
        }, ((kk, Gk) => (0, Ck.jsx)("span", {
          className: ek()("GreenvilleBackpackShard", {
            Filled: Gk < mk
          })
        }, Gk)))
      })
    }

    function km(kk) {
      let {
        drop: mk,
        onLanded: Gk
      } = kk;
      const Qk = (0, hk.useRef)(null);
      return (0, hk.useLayoutEffect)((() => {
        const {
          driftEm: kk,
          spinDeg: hk
        } = mk, ck = Qk.current.animate([{
          transform: `translate(${kk}em, -3.2em) rotate(${hk}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*kk}em, -2.4em) rotate(${.7*hk}deg) scale(1.1)`,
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
        return ck.onfinish = () => {
          Gk(mk.id)
        }, () => {
          ck.onfinish = null, ck.cancel()
        }
      }), [mk, Gk]), (0, Ck.jsx)("div", {
        ref: Qk,
        className: "GreenvilleBackpackFalling",
        children: (0, Ck.jsx)(Uk.b, {
          itemName: mk.item,
          amount: 0
        })
      })
    }
    var mm = Gk(9928),
      Gm = Gk(4249),
      Qm = Gk(1500),
      hm = Gk(4664);
    const cm = "gold",
      xm = "Gold Coin";

    function Hm() {
      var kk, mk;
      return null !== (kk = null === (mk = (0, Gm.n)("currencyAmounts")) || void 0 === mk ? void 0 : mk[cm].amount) && void 0 !== kk ? kk : 0
    }
    const Jm = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      dm = [{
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
    let Zm = 1;

    function jm(kk) {
      var mk;
      let {
        sounds: Gk
      } = kk;
      const Qk = null === (mk = (0, Gm.n)("currencyAmounts")) || void 0 === mk ? void 0 : mk[cm];
      return !Qk || Qk.hidden ? null : (0, Ck.jsx)(Mm, {
        gold: Qk.amount,
        sounds: Gk
      })
    }

    function Mm(kk) {
      let {
        gold: mk,
        sounds: Gk
      } = kk;
      const Qk = (0, gk.e)(),
        [ck, xk] = (0, hk.useState)([]),
        Hk = (0, hk.useRef)(null),
        Jk = (0, hk.useRef)(null),
        dk = (0, hk.useRef)(null),
        jk = (0, hk.useRef)(null),
        Mk = (0, hk.useRef)(mk);
      (0, hk.useLayoutEffect)((() => {
        const kk = mk - Mk.current;
        if (Mk.current = mk, !(kk <= 0) && (Gk.onGain(), !Qk && !(0, Zk.c)())) {
          const mk = function(kk) {
            const mk = Math.max(1, Math.min(8, Math.floor(kk))),
              Gk = Math.floor(kk / mk),
              Qk = [];
            for (let hk = 0; hk < mk; hk++) {
              const ck = -Math.PI / 2 + (1 === mk ? 0 : 2.4 * (hk / (mk - 1) - .5)) + .3 * (Math.random() - .5),
                xk = 40 + 35 * Math.random();
              Qk.push({
                id: Zm++,
                burst: {
                  x: Math.cos(ck) * xk,
                  y: Math.sin(ck) * xk
                },
                gold: hk === mk - 1 ? kk - Gk * (mk - 1) : Gk,
                delayMs: 45 * hk,
                step: hk,
                steps: mk
              })
            }
            return Qk
          }(kk);
          xk((kk => [...kk, ...mk.slice(0, Math.max(0, 24 - kk.length))]))
        }
      }), [mk]), (0, hk.useEffect)((() => () => {
        var kk;
        null === (kk = dk.current) || void 0 === kk || kk.cancel()
      }), []), (0, hk.useLayoutEffect)((() => () => {
        hm.i.setInFlight(cm, 0)
      }), []);
      const nk = (0, hk.useCallback)(((kk, mk) => {
          jk.current = mk, Gk.onCoinLanded(kk.step, kk.steps), xk((mk => mk.filter((mk => {
            let {
              id: Gk
            } = mk;
            return Gk !== kk.id
          }))))
        }), [Gk]),
        ek = ck.length,
        Xk = (0, hk.useRef)(ek);
      (0, hk.useEffect)((() => {
        var kk, mk;
        ek < Xk.current && (null === (kk = dk.current) || void 0 === kk || kk.cancel(), dk.current = (null !== (mk = jk.current) && void 0 !== mk ? mk : Hk.current).animate(0 === ek ? dm : Jm, {
          duration: 0 === ek ? 380 : 160,
          easing: "ease-out"
        }));
        Xk.current = ek
      }), [ek]);
      const lk = ck.reduce(((kk, mk) => kk + mk.gold), 0);
      return (0, hk.useLayoutEffect)((() => {
        hm.i.setInFlight(cm, lk)
      }), [lk]), (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(Qm.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, Ck.jsxs)("div", {
            ref: Hk,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Ck.jsx)("span", {
              ref: Jk,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Ck.jsx)(Uk.b, {
                itemName: xm,
                amount: 0
              })
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, mm.f)(Math.max(0, mk - lk))
            })]
          })
        }), (0, Sk.createPortal)(ck.map((kk => (0, Ck.jsx)(nm, {
          coin: kk,
          target: Jk,
          onLanded: nk
        }, kk.id))), document.body)]
      })
    }

    function nm(kk) {
      let {
        coin: mk,
        target: Gk,
        onLanded: Qk
      } = kk;
      const ck = (0, hk.useRef)(null),
        [xk] = (0, hk.useState)((() => hm.i.getLanding(cm))),
        [Hk, Jk] = (0, hk.useState)(null !== xk);
      return (0, hk.useEffect)((() => {
        const kk = (null !== xk && void 0 !== xk ? xk : Gk.current).getBoundingClientRect(),
          {
            burst: hk
          } = mk,
          Hk = window.innerWidth / 2,
          dk = window.innerHeight / 2,
          Zk = kk.left + kk.width / 2,
          jk = kk.top + kk.height / 2,
          Mk = ck.current.animate([{
            transform: `translate(${Hk}px, ${dk}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Hk+.7*hk.x}px, ${dk+.7*hk.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Hk+hk.x}px, ${dk+hk.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Hk+hk.x}px, ${dk+hk.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Zk}px, ${jk}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: mk.delayMs,
            fill: "both"
          });
        let nk = Mk;
        nk.onfinish = () => {
          Qk(mk, xk)
        };
        const ek = hm.i.subscribe((() => {
          var kk;
          if (null === xk || nk !== Mk || hm.i.hasLanding(cm, xk)) return;
          const hk = Gk.current.getBoundingClientRect();
          Mk.commitStyles(), nk = ck.current.animate([{
            transform: `translate(${hk.left+hk.width/2}px, ${hk.top+hk.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + mk.delayMs - Number(null !== (kk = Mk.currentTime) && void 0 !== kk ? kk : 0)),
            easing: "ease-in",
            fill: "both"
          }), nk.onfinish = () => {
            Qk(mk, null)
          }, Mk.onfinish = null, Mk.cancel(), Jk(!1)
        }));
        return () => {
          ek(), nk.onfinish = null, nk.cancel()
        }
      }), [mk, Gk, xk, Qk]), (0, Ck.jsx)("div", {
        ref: ck,
        className: ek()("GreenvilleGoldCoin", {
          IntoMenu: Hk
        }),
        children: (0, Ck.jsx)(Uk.b, {
          itemName: xm,
          amount: 0
        })
      })
    }
    var em = Gk(45253);
    class Xm {
      constructor(kk) {
        this.onTimedOut = kk, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : em.c;
        this.timer ??= setTimeout(this.onTimeout, kk)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Um {
      constructor(kk, mk) {
        this.send = kk, this.onAnswersTimedOut = mk, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const kk = performance.now();
          for (; this.unanswered.length > 0 && kk - this.unanswered[0].sentAtMs >= em.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Xm(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((kk => {
          let {
            request: mk
          } = kk;
          return mk
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(kk) {
        const mk = this.nextId++;
        this.unanswered.push({
          request: kk,
          id: mk,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(kk, mk)
      }
      takeAnswer(kk) {
        const mk = this.unanswered.findIndex((mk => mk.id === kk));
        if (-1 === mk) return null;
        const {
          request: Gk
        } = this.unanswered[mk];
        return this.unanswered.splice(0, mk + 1), this.waitForOldest(), Gk
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + em.c - performance.now()))
      }
    }
    class gm {
      constructor(kk, mk, Gk) {
        this.confirmed = kk, this.send = mk, this.onAnswersTimedOut = Gk, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Xm(this.onAnswerTimeout)
      }
      confirm(kk) {
        this.confirmed = kk
      }
      getLastPending() {
        var kk, mk;
        return null !== (kk = this.held) && void 0 !== kk ? kk : null === (mk = this.sent) || void 0 === mk ? void 0 : mk.Ue
      }
      getLatest() {
        var kk;
        return null !== (kk = this.getLastPending()) && void 0 !== kk ? kk : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(kk) {
        void 0 === this.sent ? this.sendPick(kk) : this.held = kk
      }
      takeAnswer(kk, mk) {
        var Gk;
        this.confirmed = mk, kk === (null === (Gk = this.sent) || void 0 === Gk ? void 0 : Gk.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(kk) {
        this.sent = {
          Ue: kk,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(kk, this.sent.id)
      }
      sendHeld() {
        const kk = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== kk && kk !== this.confirmed && (this.sendPick(kk), !0)
      }
    }
    class lm {
      constructor(kk, mk, Gk) {
        this.closed = kk, this.Ij = mk, this.menu = Gk, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = kk
      }
      getView() {
        return this.view
      }
      show(kk) {
        this.set(kk), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(kk) {
        this.view = kk, this.Ij(kk)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const pm = "greenvilleDepotView",
      qm = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Cm extends lm {
      constructor(kk, mk, Gk) {
        super(qm, kk, mk), this.picks = void 0, this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.Ue = kk => {
          const mk = this.getView();
          kk !== mk.picked && (this.picks.push(kk), this.set({
            ...mk,
            picked: kk,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const kk = this.getView();
          kk.open && this.set({
            ...kk,
            picked: this.picks.getLatest()
          })
        }, this.picks = new gm(0, Gk, this.onAnswersTimedOut)
      }
      fj(kk) {
        if ("openDepot" === kk[0]) {
          const mk = kk[4];
          null !== mk && this.picks.takeAnswer(mk, kk[2]);
          const Gk = this.getView();
          if (null !== mk && !Gk.open) return;
          this.picks.confirm(kk[2]);
          const Qk = this.picks.getLatest(),
            hk = !Gk.open;
          this.show({
            open: !0,
            explosives: kk[1],
            picked: Qk,
            selected: hk ? Qk : Gk.selected,
            level: kk[3],
            line: hk ? "demolitionDepotIntro" : Gk.line
          })
        } else "closeDepot" !== kk[0] && "hide" !== kk[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var om = Gk(1807),
      Rm = Gk(1913),
      Pm = Gk(39146),
      Lm = Gk(6291),
      im = Gk(2548),
      Im = Gk(6948);

    function Tm(kk) {
      var mk;
      let {
        item: Gk,
        className: Qk
      } = kk;
      return (0, Ck.jsx)(im.d, {
        className: Qk,
        text: null !== (mk = (0, Pm.displayNameOf)((0, Lm.e)(Gk))) && void 0 !== mk ? mk : Gk
      })
    }

    function Sm(kk) {
      let {
        item: mk
      } = kk;
      return (0, Ck.jsx)(Uk.b, {
        itemName: mk,
        amount: 0
      })
    }

    function um(kk) {
      let {
        open: mk,
        onDismiss: Gk,
        title: Qk,
        className: hk,
        headerExtra: ck,
        tabs: xk,
        status: Hk,
        children: Jk
      } = kk;
      const dk = `${hk}Title`;
      return (0, Ck.jsx)(Im.b, {
        show: mk,
        close: Gk,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Ck.jsxs)("section", {
          className: ek()("GreenvilleBoard", hk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": dk,
          children: [(0, Ck.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Ck.jsx)("h2", {
              id: dk,
              className: "VisuallyHidden",
              children: Qk
            }), ck, (0, Ck.jsx)(Rm.g, {
              onClick: Gk
            })]
          }), xk, (0, Ck.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: Jk
          }), Hk && (0, Ck.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Hk.speaker
            }), Hk.line]
          })]
        })
      })
    }

    function Dm(kk) {
      let {
        tabs: mk,
        selected: Gk,
        onSelect: Qk
      } = kk;
      return (0, Ck.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: mk.map((kk => {
          const mk = kk.id === Gk;
          return (0, Ck.jsxs)("button", {
            type: "button",
            className: ek()("GreenvilleBoardTab", {
              Selected: mk
            }),
            "aria-pressed": mk,
            "data-pad-tab": !0,
            "data-pad-selected": mk ? "true" : void 0,
            onClick: () => {
              Qk(kk.id)
            },
            children: [kk.label, kk.badge]
          }, kk.id)
        }))
      })
    }

    function am(kk) {
      let {
        className: mk,
        roomy: Gk = !1,
        children: Qk
      } = kk;
      return (0, Ck.jsx)("div", {
        className: ek()("GreenvilleBoardTiles", mk, {
          Roomy: Gk
        }),
        style: Gk ? {
          "--tile-columns": (ck = hk.Children.count(Qk), ck <= 3 ? ck : Math.min(4, Math.ceil(ck / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Qk
      });
      var ck
    }

    function wm(kk) {
      let {
        icon: mk,
        name: Gk,
        selected: Qk,
        locked: hk = !1,
        className: ck,
        onSelect: xk,
        children: Hk
      } = kk;
      return (0, Ck.jsxs)("button", {
        type: "button",
        className: ek()("GreenvilleBoardTile", ck, {
          Selected: Qk,
          Locked: hk
        }),
        "aria-pressed": Qk,
        "data-pad-default-focus": Qk || void 0,
        onClick: xk,
        children: [(0, Ck.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: mk
        }), (0, Ck.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Gk
        }), Hk]
      })
    }

    function Em(kk) {
      let {
        icon: mk,
        name: Gk,
        badges: Qk,
        children: hk
      } = kk;
      return (0, Ck.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Ck.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Ck.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: mk
            })
          }), (0, Ck.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Ck.jsx)("h3", {
              children: Gk
            }), Qk && (0, Ck.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Qk
            })]
          })]
        }), hk]
      })
    }

    function Ym(kk) {
      let {
        level: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return (0, Ck.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Ck.jsx)(om.c, {
          name: "lock"
        }), Gk("greenvilleGame:boardLevelBadge", {
          level: mk
        })]
      })
    }

    function Om() {
      const {
        t: kk
      } = (0, ak.F)();
      return (0, Ck.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: kk("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Km(kk) {
      let {
        line: mk,
        picked: Gk,
        level: Qk
      } = kk;
      const hk = mk[3];
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [Gk && (0, Ck.jsx)(Om, {}), hk > Qk && (0, Ck.jsx)(Ym, {
          level: hk
        })]
      })
    }

    function bm(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), hk = mk.selected, ck = mk.explosives[hk], [xk, Hk, Jk, dk, Zk] = ck, jk = hk === mk.picked, Mk = dk > mk.level;
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(Sm, {
          item: xk
        }),
        name: Qk(`greenvilleGame:${Hk}`),
        badges: Mk && (0, Ck.jsx)(Ym, {
          level: dk
        }),
        children: [(0, Ck.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Qk(`greenvilleGame:${Jk}`)
        }), (0, Ck.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Qk("greenvilleGame:demolitionDepotMaxLive", {
            count: Zk
          })
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [jk && (0, Ck.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Qk("greenvilleGame:demolitionDepotPicked")
          }), !jk && (0, Ck.jsx)(Rm.d, {
            disabled: Mk,
            onClick: () => {
              Gk.Ue(hk)
            },
            children: Qk("greenvilleGame:demolitionDepotLoad")
          }), Mk && (0, Ck.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Qk("greenvilleGame:demolitionDepotLocked", {
              level: dk
            })
          })]
        })]
      })
    }

    function tm(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, lk.k)(pm, mk.getView()),
        {
          t: Qk
        } = (0, ak.F)();
      return 0 === Gk.explosives.length ? null : (0, Ck.jsxs)(um, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Ck.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Qk("greenvilleGame:demolitionDepotLevel", {
            level: Gk.level
          })
        }),
        status: {
          speaker: Qk("greenvilleGame:demolitionGrubnikName"),
          line: Qk(`greenvilleGame:${Gk.line}`)
        },
        children: [(0, Ck.jsx)(am, {
          roomy: !0,
          children: Gk.explosives.map(((kk, hk) => {
            const [ck, xk, Hk, Jk, dk] = kk;
            return (0, Ck.jsxs)(wm, {
              icon: (0, Ck.jsx)(Sm, {
                item: ck
              }),
              name: Qk(`greenvilleGame:${xk}`),
              selected: hk === Gk.selected,
              locked: Jk > Gk.level,
              className: ek()("GreenvilleDepotCrate", {
                Picked: hk === Gk.picked
              }),
              onSelect: () => {
                mk.select(hk)
              },
              children: [(0, Ck.jsx)(Km, {
                line: kk,
                picked: hk === Gk.picked,
                level: Gk.level
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Qk("greenvilleGame:demolitionDepotMaxLive", {
                  count: dk
                })
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Qk(`greenvilleGame:${Hk}`)
              })]
            }, ck)
          }))
        }), (0, Ck.jsx)(bm, {
          view: Gk,
          controller: mk
        })]
      })
    }
    const Bm = "greenvilleGarageView",
      Nm = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Wm extends lm {
      constructor(kk, mk, Gk) {
        super(Nm, kk, mk), this.picks = void 0, this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.Ue = kk => {
          kk !== this.picks.getLastPending() && (this.picks.push(kk), this.set({
            ...this.getView(),
            out: kk,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const kk = this.getView();
          kk.open && this.set({
            ...kk,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new gm(null, Gk, this.onAnswersTimedOut)
      }
      fj(kk) {
        if ("open" === kk[0]) {
          var mk;
          const Gk = kk[3];
          null !== Gk && this.picks.takeAnswer(Gk, kk[2]);
          const Qk = this.getView();
          if (null !== Gk && !Qk.open) return;
          this.picks.confirm(kk[2]);
          const hk = kk[1],
            ck = this.picks.getLatest(),
            xk = !Qk.open;
          this.show({
            open: !0,
            cars: hk,
            out: ck,
            awaiting: !this.picks.isEmpty(),
            selected: xk ? null !== (mk = null !== ck && void 0 !== ck ? ck : hk[0]) && void 0 !== mk ? mk : null : Qk.selected,
            line: xk ? "dealershipGarageIntro" : Qk.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Vm() {
      const {
        t: kk
      } = (0, ak.F)();
      return (0, Ck.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: kk("greenvilleGame:dealershipGarageOut")
      })
    }

    function zm(kk) {
      let {
        car: mk,
        out: Gk,
        awaiting: Qk,
        controller: hk
      } = kk;
      const {
        t: ck
      } = (0, ak.F)();
      return (0, Ck.jsx)(Em, {
        icon: (0, Ck.jsx)(Sm, {
          item: mk
        }),
        name: (0, Ck.jsx)(Tm, {
          item: mk
        }),
        children: (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Gk && (0, Ck.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: ck("greenvilleGame:dealershipGarageOut")
          }), (0, Ck.jsx)(Rm.d, {
            disabled: Gk && Qk,
            onClick: () => {
              hk.Ue(mk)
            },
            children: ck(Gk ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Am(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, lk.k)(Bm, mk.getView()),
        {
          t: Qk
        } = (0, ak.F)(),
        hk = 0 === Gk.cars.length;
      return (0, Ck.jsxs)(um, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Qk("greenvilleGame:dealershipDelName"),
          line: Qk(hk ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Gk.line}`)
        },
        children: [!hk && (0, Ck.jsx)(am, {
          roomy: !0,
          children: Gk.cars.map((kk => {
            const Qk = kk === Gk.out;
            return (0, Ck.jsx)(wm, {
              icon: (0, Ck.jsx)(Sm, {
                item: kk
              }),
              name: (0, Ck.jsx)(Tm, {
                item: kk
              }),
              selected: kk === Gk.selected,
              className: ek()("GreenvilleGarageBay", {
                Out: Qk
              }),
              onSelect: () => {
                mk.select(kk)
              },
              children: Qk && (0, Ck.jsx)(Vm, {})
            }, kk)
          }))
        }), null !== Gk.selected && (0, Ck.jsx)(zm, {
          car: Gk.selected,
          out: Gk.selected === Gk.out,
          awaiting: Gk.awaiting,
          controller: mk
        })]
      })
    }
    const ym = {
        kind: "intro"
      },
      Fm = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: ym
      };

    function fm(kk) {
      let [mk, Gk, Qk, hk, ck, xk] = kk;
      return {
        slot: mk,
        titleKey: Gk,
        items: Qk,
        exp: hk,
        gold: ck,
        accepted: xk,
        ready: Qk.every((kk => {
          let [, mk, Gk] = kk;
          return Gk >= mk
        }))
      }
    }

    function rm(kk, mk) {
      return "sell" === mk.action ? function(kk, mk) {
        const Gk = kk.sellLines.map((kk => {
          const [Gk, , Qk] = kk;
          return null !== mk && mk !== Gk ? kk : [Gk, 0, Qk]
        }));
        return {
          ...kk,
          sellLines: Gk
        }
      }(kk, mk.item) : "accept" === mk.action ? function(kk, mk) {
        var Gk;
        const Qk = kk.orders[mk];
        return {
          ...kk,
          tracked: null !== (Gk = kk.tracked) && void 0 !== Gk ? Gk : mk,
          orders: kk.orders.map((kk => kk === Qk ? {
            ...kk,
            accepted: !0
          } : kk)),
          sellLines: kk.sellLines.map((kk => {
            const [mk, Gk, hk] = kk, ck = Qk.items.find((kk => {
              let [Gk] = kk;
              return Gk === mk
            }));
            return void 0 === ck ? kk : [mk, Math.max(0, Gk - ck[1]), hk]
          }))
        }
      }(kk, mk.slot) : "track" === mk.action ? {
        ...kk,
        tracked: mk.slot
      } : {
        ...kk,
        delivering: [...kk.delivering, mk.slot]
      }
    }
    const sm = "greenvilleLumberMillView",
      kG = "greenvilleLumberTrackerView";
    class mG extends lm {
      constructor(kk, mk, Gk, Qk) {
        super(Fm, kk, Gk), this.publishTracker = mk, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = ym, this.selectTab = kk => {
          this.tab = kk, this.set({
            ...this.getView(),
            tab: kk
          })
        }, this.selectOrder = kk => {
          this.selectedSlot = kk, this.set({
            ...this.getView(),
            selectedSlot: kk
          })
        }, this.selectWood = kk => {
          this.selectedWood = kk, this.set({
            ...this.getView(),
            selectedWood: kk
          })
        }, this.accept = kk => {
          this.findOrder(kk).accepted || this.queue({
            action: "accept",
            slot: kk
          })
        }, this.track = kk => {
          this.getView().tracked !== kk && this.findOrder(kk).accepted && this.queue({
            action: "track",
            slot: kk
          })
        }, this.deliver = kk => {
          const mk = this.findOrder(kk);
          mk.accepted && mk.ready && !this.getView().delivering.includes(kk) && this.queue({
            action: "deliver",
            slot: kk
          })
        }, this.sell = kk => {
          this.getView().sellLines.some((mk => {
            let [Gk, Qk] = mk;
            return Qk > 0 && (null === kk || kk === Gk)
          })) && this.queue({
            action: "sell",
            item: kk
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Um(((kk, mk) => {
          Qk(function(kk, mk) {
            return "sell" === kk.action ? {
              lumberAction: "sell",
              lumberSellItem: kk.item,
              greenvilleLumberRequestId: mk
            } : {
              lumberAction: kk.action,
              lumberSlot: kk.slot,
              greenvilleLumberRequestId: mk
            }
          }(kk, mk))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      fj(kk) {
        if ("open" === kk[0]) {
          const Gk = kk[5],
            Qk = null === Gk ? null : this.commands.takeAnswer(Gk),
            hk = !this.getView().open;
          if (null !== Gk && hk) return;
          if (hk) this.onReopened(kk);
          else if (null !== Qk) {
            var mk;
            this.line = null !== (mk = function(kk, mk, Gk) {
              if ("deliver" === kk.action) {
                const [, Qk] = mk[1][kk.slot];
                return Gk[1][kk.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Qk
                }
              }
              if ("sell" !== kk.action) return null;
              let Qk = 0;
              return mk[3].forEach(((mk, hk) => {
                let [ck, xk] = mk;
                null !== kk.item && kk.item !== ck || (Qk += Math.max(0, xk - Gk[3][hk][1]))
              })), Qk > 0 ? {
                kind: "bought",
                count: Qk
              } : null
            }(Qk, this.board, kk)) && void 0 !== mk ? mk : this.line
          }
          this.board = kk, this.show(this.getBoardView())
        } else "close" === kk[0] ? this.close() : (this.tracker = null === kk[1] ? null : fm(kk[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(kk) {
        return this.getView().orders.find((mk => mk.slot === kk))
      }
      onReopened(kk) {
        let [, mk, , Gk] = kk;
        const Qk = mk.map(fm).find((kk => kk.accepted && kk.ready)),
          hk = Gk.findIndex((kk => {
            let [, mk] = kk;
            return mk > 0
          }));
        void 0 === Qk && -1 !== hk || (this.tab = "orders"), void 0 !== Qk && (this.selectedSlot = Qk.slot), -1 === hk || this.selectedWood < Gk.length && Gk[this.selectedWood][1] > 0 || (this.selectedWood = hk), this.line = ym
      }
      getBoardView() {
        const [, kk, mk, Gk, Qk] = this.board;
        let hk = {
          open: !0,
          orders: kk.map(fm),
          tracked: mk,
          sellLines: Gk,
          level: Qk,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const ck of this.commands.getPending()) hk = rm(hk, ck);
        return hk
      }
      queue(kk) {
        this.commands.push(kk), this.set(this.getBoardView())
      }
    }
    var GG = Gk(1770),
      QG = Gk(2629);

    function hG(kk) {
      let {
        amount: mk,
        fullAmount: Gk = mk,
        item: Qk = xm,
        held: hk,
        inTile: ck = !1,
        iconRef: xk
      } = kk;
      return (0, Ck.jsx)(GG.h, {
        delayShow: 200,
        hoverOnly: ck,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Ck.jsx)(cG, {
          item: Qk,
          amount: mk,
          held: hk
        }),
        children: (0, Ck.jsxs)("span", {
          className: ek()("GreenvilleBoardChip", {
            Short: void 0 !== hk && hk < mk
          }),
          children: [(0, Ck.jsx)("span", {
            ref: xk,
            className: "GreenvilleBoardChipIcon",
            children: (0, Ck.jsx)(Sm, {
              item: Qk
            })
          }), Gk > mk && (0, Ck.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Gk.toLocaleString()
          }), mk.toLocaleString()]
        })
      })
    }

    function cG(kk) {
      let {
        item: mk,
        amount: Gk,
        held: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), ck = (0, QG.j)("itemInfo", (kk => kk[mk]));
      return (0, Ck.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Ck.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Ck.jsx)(Sm, {
              item: mk
            })
          }), (0, Ck.jsx)(Tm, {
            item: mk,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === ck || void 0 === ck ? void 0 : ck.description) && (0, Ck.jsx)(im.d, {
          text: ck.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Qk && (0, Ck.jsxs)("div", {
          className: ek()("GreenvilleChipTooltipHeld", {
            Short: Qk < Gk
          }),
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: hk("greenvilleGame:boardYouHave")
          }), (0, Ck.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Qk.toLocaleString()
            }), ` / ${Gk.toLocaleString()}`]
          }), (0, Ck.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Ck.jsx)("span", {
              style: {
                width: (Gk > 0 ? 100 * Math.min(1, Qk / Gk) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function xG(kk) {
      let {
        children: mk
      } = kk;
      const Gk = (0, hk.useRef)(null);
      (0, hm.k)(cm, Gk);
      const Qk = (0, hm.l)(cm, Hm());
      return (0, Ck.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [mk, (0, Ck.jsx)(hG, {
          amount: Qk,
          iconRef: Gk
        })]
      })
    }

    function HG(kk, mk, Gk) {
      const Qk = (0, hk.useRef)({
          slot: kk,
          accepted: mk
        }),
        ck = (0, hk.useRef)(-1 / 0);
      return (0, hk.useLayoutEffect)((() => {
        Qk.current.slot === kk && Qk.current.accepted && !mk && (ck.current = performance.now()), Qk.current = {
          slot: kk,
          accepted: mk
        }
      }), [kk, mk]), () => {
        performance.now() - ck.current >= 500 && Gk(kk)
      }
    }
    const JG = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function dG(kk, mk) {
      return kk.accepted ? kk.ready ? "Ready" : kk.slot === mk ? "Tracking" : "Accepted" : "New"
    }

    function ZG(kk) {
      let {
        state: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return (0, Ck.jsx)("span", {
        className: ek()("GreenvilleBoardBadge GreenvilleLumberState", mk, {
          Muted: "Accepted" === mk
        }),
        children: Gk(`greenvilleGame:${JG[mk]}`)
      })
    }

    function jG(kk) {
      let {
        order: mk
      } = kk;
      return (0, Ck.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: mk.items.map((kk => {
          let [mk, Gk, Qk] = kk;
          const hk = Qk >= Gk;
          return (0, Ck.jsxs)("span", {
            className: ek()("GreenvilleLumberNeed", {
              Met: hk
            }),
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Ck.jsx)(Sm, {
                item: mk
              })
            }), (0, Ck.jsx)(Tm, {
              item: mk,
              className: "GreenvilleLumberNeedName"
            }), (0, Ck.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Qk, Gk).toLocaleString(), "/", Gk.toLocaleString()]
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: hk && "\u2713"
            })]
          }, mk)
        }))
      })
    }

    function MG(kk) {
      let {
        order: mk,
        inTile: Gk = !1
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Ck.jsx)(hG, {
          amount: mk.gold,
          inTile: Gk
        }), (0, Ck.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Qk("greenvilleGame:boardExpGain", {
            exp: mk.exp
          })
        })]
      })
    }

    function nG(kk) {
      let {
        view: mk,
        order: Gk,
        controller: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), {
        slot: ck,
        items: xk,
        accepted: Hk,
        ready: Jk
      } = Gk, dk = HG(ck, Hk, Qk.accept), Zk = xk.reduce(((kk, mk) => {
        let [, Gk, Qk] = mk;
        return kk + Math.max(0, Gk - Qk)
      }), 0);
      return (0, Ck.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Hk && (0, Ck.jsx)(Rm.d, {
          onClick: dk,
          children: hk("greenvilleGame:lumberBoardAccept")
        }), Hk && (0, Ck.jsx)(Rm.k, {
          disabled: !Jk,
          loading: mk.delivering.includes(ck),
          onClick: () => {
            Qk.deliver(ck)
          },
          children: hk("greenvilleGame:lumberBoardDeliver")
        }), Hk && !Jk && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: hk("greenvilleGame:lumberBoardDeliverMissing", {
            count: Zk
          })
        }), Hk && ck !== mk.tracked && (0, Ck.jsx)(Rm.ab, {
          onClick: () => {
            Qk.track(ck)
          },
          children: hk("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function eG(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), hk = mk.orders[mk.selectedSlot], ck = dG(hk, mk.tracked), xk = hk.accepted && hk.slot === mk.tracked;
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(Sm, {
          item: hk.items[0][0]
        }),
        name: Qk(`greenvilleGame:${hk.titleKey}`),
        badges: (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)(ZG, {
            state: ck
          }), xk && "Ready" === ck && (0, Ck.jsx)(ZG, {
            state: "Tracking"
          })]
        }),
        children: [(0, Ck.jsx)(jG, {
          order: hk
        }), (0, Ck.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:lumberBoardReward")
            }), (0, Ck.jsx)("dd", {
              children: (0, Ck.jsx)(MG, {
                order: hk
              })
            })]
          })
        }), (0, Ck.jsx)(nG, {
          view: mk,
          order: hk,
          controller: Gk
        })]
      })
    }

    function XG(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(am, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: mk.orders.map((kk => {
            const hk = dG(kk, mk.tracked);
            return (0, Ck.jsxs)(wm, {
              icon: (0, Ck.jsx)(Sm, {
                item: kk.items[0][0]
              }),
              name: Qk(`greenvilleGame:${kk.titleKey}`),
              selected: kk.slot === mk.selectedSlot,
              className: ek()("GreenvilleLumberTicket", hk),
              onSelect: () => {
                Gk.selectOrder(kk.slot)
              },
              children: [(0, Ck.jsx)(ZG, {
                state: hk
              }), (0, Ck.jsx)(jG, {
                order: kk
              }), (0, Ck.jsx)(MG, {
                order: kk,
                inTile: !0
              })]
            }, kk.slot)
          }))
        }), (0, Ck.jsx)(eG, {
          view: mk,
          controller: Gk
        })]
      })
    }

    function UG(kk) {
      let {
        item: mk
      } = kk;
      return (0, Ck.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Ck.jsx)(Sm, {
          item: mk
        })
      })
    }

    function gG(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), [hk, ck, xk] = mk.sellLines[mk.selectedWood], Hk = function(kk, mk) {
        let Gk = 0,
          Qk = 0;
        for (const hk of kk.orders)
          if (hk.accepted)
            for (const [kk, ck, xk] of hk.items) kk === mk && (Gk += ck, Qk = xk);
        return Math.min(Gk, Qk)
      }(mk, hk), Jk = mk.sellLines.some((kk => {
        let [, mk] = kk;
        return mk > 0
      }));
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(UG, {
          item: hk
        }),
        name: (0, Ck.jsx)(Tm, {
          item: hk
        }),
        badges: ck > 0 && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Qk("greenvilleGame:lumberBoardSellHeld", {
            count: ck
          })
        }),
        children: [(0, Ck.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:boardYouHave")
            }), (0, Ck.jsx)("dd", {
              children: (Hk + ck).toLocaleString()
            })]
          }), (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:lumberBoardSellKept")
            }), (0, Ck.jsx)("dd", {
              children: Hk.toLocaleString()
            })]
          }), (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:lumberBoardSellSpare")
            }), (0, Ck.jsx)("dd", {
              className: ek()("GreenvilleLumberSpare", {
                None: 0 === ck
              }),
              children: ck.toLocaleString()
            })]
          }), (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:lumberBoardSellEach")
            }), (0, Ck.jsx)("dd", {
              children: (0, Ck.jsx)(hG, {
                amount: xk
              })
            })]
          })]
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Ck.jsxs)(Rm.k, {
            disabled: 0 === ck,
            onClick: () => {
              Gk.sell(hk)
            },
            children: [ck > 0 && Qk("greenvilleGame:lumberBoardSell", {
              count: ck
            }), 0 === ck && Qk(Hk > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Ck.jsx)(Rm.d, {
            disabled: !Jk,
            onClick: () => {
              Gk.sell(null)
            },
            children: Qk("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function lG(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(am, {
          className: "GreenvilleLumberWoodPile",
          children: mk.sellLines.map(((kk, hk) => {
            let [ck, xk, Hk] = kk;
            return (0, Ck.jsxs)(wm, {
              icon: (0, Ck.jsx)(UG, {
                item: ck
              }),
              name: (0, Ck.jsx)(Tm, {
                item: ck
              }),
              selected: hk === mk.selectedWood,
              className: ek()("GreenvilleLumberWood", {
                Spare: xk > 0
              }),
              onSelect: () => {
                Gk.selectWood(hk)
              },
              children: [xk > 0 && (0, Ck.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Qk("greenvilleGame:lumberBoardSellHeld", {
                  count: xk
                })
              }), (0, Ck.jsx)(hG, {
                amount: Hk,
                inTile: !0
              })]
            }, ck)
          }))
        }), (0, Ck.jsx)(gG, {
          view: mk,
          controller: Gk
        })]
      })
    }

    function pG(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, lk.k)(sm, mk.getView()),
        {
          t: Qk
        } = (0, ak.F)(),
        hk = function(kk) {
          const {
            t: mk
          } = (0, ak.F)();
          return "delivered" === kk.kind ? mk("greenvilleGame:lumberTimbertoothThanks", {
            order: mk(`greenvilleGame:${kk.titleKey}`)
          }) : "bought" === kk.kind ? mk("greenvilleGame:lumberTimbertoothBought", {
            count: kk.count
          }) : mk("greenvilleGame:lumberBoardIntro")
        }(Gk.line);
      if (0 === Gk.orders.length) return null;
      const ck = Gk.orders.filter((kk => kk.accepted && kk.ready)).length,
        xk = Gk.sellLines.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return kk + Gk
        }), 0);
      return (0, Ck.jsxs)(um, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Ck.jsx)(xG, {
          children: (0, Ck.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Qk("greenvilleGame:lumberBoardLevel", {
              level: Gk.level
            })
          })
        }),
        tabs: (0, Ck.jsx)(Dm, {
          tabs: [{
            id: "orders",
            label: Qk("greenvilleGame:lumberBoardOrders"),
            badge: ck > 0 && (0, Ck.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Qk("greenvilleGame:lumberBoardReadyCount", {
                count: ck
              })
            })
          }, {
            id: "sell",
            label: Qk("greenvilleGame:lumberBoardSellHeading"),
            badge: xk > 0 && (0, Ck.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Qk("greenvilleGame:lumberBoardSellHeld", {
                count: xk
              })
            })
          }],
          selected: Gk.tab,
          onSelect: mk.selectTab
        }),
        status: {
          speaker: Qk("greenvilleGame:lumberTimbertoothName"),
          line: hk
        },
        children: ["orders" === Gk.tab && (0, Ck.jsx)(XG, {
          view: Gk,
          controller: mk
        }), "sell" === Gk.tab && (0, Ck.jsx)(lG, {
          view: Gk,
          controller: mk
        })]
      })
    }

    function qG(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(kG, null);
      const {
        t: Gk
      } = (0, ak.F)(), Qk = mk.getTracker();
      return null === Qk ? null : (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Ck.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gk(`greenvilleGame:${Qk.titleKey}`)
        }), (0, Ck.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Qk.items.map((kk => {
            let [mk, Gk, Qk] = kk;
            return (0, Ck.jsxs)("li", {
              className: ek()("GreenvilleTrackerRow", {
                Done: Qk >= Gk
              }),
              children: [(0, Ck.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ck.jsx)(Uk.b, {
                  itemName: mk,
                  amount: 0
                })
              }), (0, Ck.jsx)(Tm, {
                item: mk,
                className: "GreenvilleTrackerLabel"
              }), (0, Ck.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Qk, Gk), "/", Gk]
              })]
            }, mk)
          }))
        }), Qk.ready && (0, Ck.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gk("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const CG = "greenvilleOreBuyerView",
      oG = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class RG extends lm {
      constructor(kk, mk, Gk) {
        super(oG, kk, mk), this.sales = void 0, this.serverLines = [], this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.sell = kk => {
          this.getView().lines.some((mk => {
            let [Gk, , , Qk] = mk;
            return Qk > 0 && (null === kk || kk === Gk)
          })) && (this.sales.push(kk), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const kk = this.getView();
          kk.open && this.set({
            ...kk,
            lines: this.getLines()
          })
        }, this.sales = new Um(Gk, this.onAnswersTimedOut)
      }
      fj(kk) {
        if ("close" !== kk[0]) {
          const [, mk, Gk] = kk, Qk = "open" === kk[0] ? kk[3] : null;
          null !== Qk && this.sales.takeAnswer(Qk);
          const hk = this.getView();
          if ((null !== Qk || "refresh" === kk[0]) && !hk.open) return;
          this.serverLines = mk;
          const ck = mk.findIndex((kk => kk[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: hk.open ? hk.selected : Math.max(0, ck),
            level: Gk
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const kk = this.sales.getPending();
        return this.serverLines.map((mk => {
          const [Gk, Qk, hk, , ck] = mk;
          return kk.some((kk => null === kk || kk === Gk)) ? [Gk, Qk, hk, 0, ck] : mk
        }))
      }
    }

    function PG(kk) {
      let {
        line: mk,
        level: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), [, , hk, ck, xk] = mk;
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [ck > 0 && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Qk("greenvilleGame:oreBuyerHeld", {
            count: ck
          })
        }), hk > Gk && (0, Ck.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Ck.jsx)(om.c, {
            name: "lock"
          }), Qk("greenvilleGame:boardLevelBadge", {
            level: hk
          })]
        }), hk <= Gk && xk && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Qk("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function LG(kk) {
      let {
        line: mk
      } = kk;
      return (0, Ck.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Ck.jsx)(Sm, {
          item: mk[0]
        })
      })
    }

    function iG(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), hk = mk.lines[mk.selected], [ck, xk, Hk, Jk, dk] = hk, Zk = Hk > mk.level, jk = mk.lines.some((kk => kk[3] > 0));
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(LG, {
          line: hk
        }),
        name: (0, Ck.jsx)(Tm, {
          item: ck
        }),
        badges: (0, Ck.jsx)(PG, {
          line: hk,
          level: mk.level
        }),
        children: [(0, Ck.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:boardYouHave")
            }), (0, Ck.jsx)("dd", {
              className: ek()("GreenvilleOreHeld", {
                None: 0 === Jk
              }),
              children: Jk.toLocaleString()
            })]
          }), (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:oreBuyerPriceEach")
            }), (0, Ck.jsx)("dd", {
              children: (0, Ck.jsx)(hG, {
                amount: xk
              })
            })]
          })]
        }), dk && (0, Ck.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Qk("greenvilleGame:oreBuyerLegendary")
        }), Zk && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Qk("greenvilleGame:oreBuyerLocked", {
              level: Hk
            })
          }), (0, Ck.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Qk("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Ck.jsxs)(Rm.k, {
            disabled: 0 === Jk,
            onClick: () => {
              Gk.sell(ck)
            },
            children: [Jk > 0 && Qk("greenvilleGame:oreBuyerSell", {
              count: Jk
            }), 0 === Jk && Qk("greenvilleGame:oreBuyerSellNone")]
          }), (0, Ck.jsx)(Rm.d, {
            disabled: !jk,
            onClick: () => {
              Gk.sell(null)
            },
            children: Qk("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function IG(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, lk.k)(CG, mk.getView()),
        {
          t: Qk
        } = (0, ak.F)();
      return 0 === Gk.lines.length ? null : (0, Ck.jsxs)(um, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Ck.jsx)(xG, {
          children: (0, Ck.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Qk("greenvilleGame:oreBuyerLevel", {
              level: Gk.level
            })
          })
        }),
        status: {
          speaker: Qk("greenvilleGame:oreBuyerName"),
          line: Qk("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Ck.jsx)(am, {
          roomy: !0,
          children: Gk.lines.map(((kk, Qk) => {
            const [hk, ck, xk, Hk, Jk] = kk;
            return (0, Ck.jsxs)(wm, {
              icon: (0, Ck.jsx)(LG, {
                line: kk
              }),
              name: (0, Ck.jsx)(Tm, {
                item: hk
              }),
              selected: Qk === Gk.selected,
              locked: xk > Gk.level && 0 === Hk,
              className: ek()("GreenvilleOreTile", {
                Legendary: Jk
              }),
              onSelect: () => {
                mk.select(Qk)
              },
              children: [(0, Ck.jsx)(PG, {
                line: kk,
                level: Gk.level
              }), (0, Ck.jsx)(hG, {
                amount: ck,
                inTile: !0
              })]
            }, hk)
          }))
        }), (0, Ck.jsx)(iG, {
          view: Gk,
          controller: mk
        })]
      })
    }
    const TG = {
      kind: "greet"
    };

    function vG(kk) {
      return kk.every((kk => {
        let [, , mk, Gk] = kk;
        return Gk >= mk
      }))
    }

    function SG(kk) {
      let [mk, Gk, Qk, hk, ck, xk] = kk;
      return {
        slot: mk,
        nameKey: Gk,
        needs: Qk,
        exp: hk,
        gold: ck,
        accepted: xk,
        ready: vG(Qk)
      }
    }

    function uG(kk, mk) {
      let [, , Gk, Qk] = kk;
      return mk ? Gk : Gk - Qk
    }

    function DG(kk, mk) {
      let [Gk, Qk] = kk;
      return Gk === mk.item && null !== Qk === mk.golden
    }

    function aG(kk, mk) {
      return (mk.golden ? kk.goldenLines : kk.sellLines).find((kk => DG(kk, mk)))
    }

    function wG(kk, mk) {
      return "sell" === mk.action ? OG(function(kk, mk, Gk) {
        const Qk = kk => {
          if (null !== mk && !DG(kk, mk)) return kk;
          const [Qk, hk, ck, xk, Hk] = kk;
          return [Qk, hk, ck - uG(kk, Gk), Gk ? 0 : xk, Hk]
        };
        return {
          ...kk,
          sellLines: kk.sellLines.map(Qk),
          goldenLines: EG(kk.goldenLines.map(Qk))
        }
      }(kk, mk.kind, mk.all)) : "accept" === mk.action ? function(kk, mk) {
        var Gk;
        const {
          needs: Qk
        } = kk.orders[mk], hk = kk => {
          const [mk, Gk, hk, ck, xk] = kk, Hk = YG(Qk, kk);
          return Hk ? [mk, Gk, hk, Math.min(hk, ck + Hk[2]), xk] : kk
        };
        return {
          ...kk,
          tracked: null !== (Gk = kk.tracked) && void 0 !== Gk ? Gk : mk,
          orders: kk.orders.map((kk => kk.slot === mk ? {
            ...kk,
            accepted: !0
          } : kk)),
          sellLines: kk.sellLines.map(hk),
          goldenLines: kk.goldenLines.map(hk)
        }
      }(kk, mk.slot) : "track" === mk.action ? {
        ...kk,
        tracked: mk.slot
      } : OG(function(kk, mk) {
        const {
          needs: Gk
        } = kk.orders[mk], Qk = kk => {
          const [mk, Qk, hk, ck, xk] = kk, Hk = YG(Gk, kk);
          return Hk ? [mk, Qk, hk - Hk[2], ck - Hk[2], xk] : kk
        };
        return {
          ...kk,
          sellLines: kk.sellLines.map(Qk),
          goldenLines: EG(kk.goldenLines.map(Qk)),
          delivering: [...kk.delivering, mk]
        }
      }(kk, mk.slot))
    }

    function EG(kk) {
      return kk.filter((kk => {
        let [, , mk] = kk;
        return mk > 0
      }))
    }

    function YG(kk, mk) {
      let [Gk, Qk] = mk;
      return kk.find((kk => {
        let [mk, hk] = kk;
        return mk === Gk && hk === Qk
      }))
    }

    function OG(kk) {
      const mk = (mk, Gk) => {
          const Qk = (null === Gk ? kk.sellLines : kk.goldenLines).find((kk => {
            let [Gk] = kk;
            return Gk === mk
          }));
          return Qk ? Qk[2] : 0
        },
        Gk = kk.orders.map((Gk => {
          if (kk.delivering.includes(Gk.slot)) return Gk;
          const Qk = Gk.needs.map((kk => {
            let [Gk, Qk, hk] = kk;
            return [Gk, Qk, hk, mk(Gk, Qk)]
          }));
          return {
            ...Gk,
            needs: Qk,
            ready: vG(Qk)
          }
        }));
      return {
        ...kk,
        orders: Gk
      }
    }

    function KG(kk) {
      let [, , , mk, Gk] = kk;
      return [...mk, ...Gk].reduce(((kk, mk) => {
        let [, , Gk] = mk;
        return kk + Gk
      }), 0)
    }
    const bG = "greenvilleFarmBoardView",
      tG = "greenvilleFarmTrackerView",
      BG = {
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
        line: TG
      };
    class NG extends lm {
      constructor(kk, mk, Gk, Qk) {
        super(BG, kk, Gk), this.publishTracker = mk, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = TG, this.selectTab = kk => {
          this.tab = kk, this.set(this.getBoardView())
        }, this.selectOrder = kk => {
          this.selectedOrder = kk, this.set(this.getBoardView())
        }, this.selectProduce = kk => {
          this.selectedProduce = kk, this.set(this.getBoardView())
        }, this.accept = kk => {
          this.getView().orders[kk].accepted || this.queue({
            action: "accept",
            slot: kk
          })
        }, this.track = kk => {
          const mk = this.getView();
          mk.tracked !== kk && mk.orders[kk].accepted && this.queue({
            action: "track",
            slot: kk
          })
        }, this.deliver = kk => {
          const mk = this.getView(),
            Gk = mk.orders[kk];
          Gk.accepted && Gk.ready && !mk.delivering.includes(kk) && this.queue({
            action: "deliver",
            slot: kk
          })
        }, this.sell = (kk, mk) => {
          this.queueSale({
            item: kk,
            golden: mk
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Um(((kk, mk) => {
          Qk(function(kk, mk) {
            return "sell" !== kk.action ? {
              farmAction: kk.action,
              farmSlot: kk.slot,
              greenvilleFarmRequestId: mk
            } : kk.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: mk
            } : null === kk.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: mk
            } : {
              farmAction: kk.kind.golden ? "sellGolden" : "sell",
              farmSellItem: kk.kind.item,
              greenvilleFarmRequestId: mk
            }
          }(kk, mk))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      fj(kk) {
        if ("open" === kk[0]) {
          const Gk = kk[7],
            Qk = null === Gk ? null : this.commands.takeAnswer(Gk),
            hk = !this.getView().open;
          if (null !== Gk && hk) return;
          const ck = this.board;
          if (this.board = kk, hk) this.onReopened();
          else if (null !== Qk) {
            var mk;
            this.line = null !== (mk = function(kk, mk, Gk) {
              const Qk = Gk[6] - mk[6];
              if (Qk <= 0) return null;
              if ("deliver" === kk.action) return {
                kind: "delivered",
                nameKey: mk[1][kk.slot][1],
                gold: Qk
              };
              const hk = KG(mk) - KG(Gk);
              return "sell" === kk.action && hk > 0 ? {
                kind: "sold",
                count: hk,
                gold: Qk
              } : null
            }(Qk, ck, kk)) && void 0 !== mk ? mk : this.line
          }
          this.show(this.settleView())
        } else "close" === kk[0] ? this.close() : (this.tracker = null === kk[1] ? null : SG(kk[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = TG;
        const kk = this.toView(this.board).orders.find((kk => kk.accepted && kk.ready));
        kk && (this.tab = "orders", this.selectedOrder = kk.slot)
      }
      queueSale(kk, mk) {
        const {
          sellLines: Gk,
          goldenLines: Qk
        } = this.getView();
        [...Gk, ...Qk].some((Gk => uG(Gk, mk) > 0 && (null === kk || DG(Gk, kk)))) && this.queue({
          action: "sell",
          kind: kk,
          all: mk
        })
      }
      toView(kk) {
        let [, mk, Gk, Qk, hk, ck] = kk;
        return {
          open: !0,
          orders: mk.map(SG),
          tracked: Gk,
          sellLines: Qk,
          goldenLines: hk,
          level: ck,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let kk = this.toView(this.board);
        for (const mk of this.commands.getPending()) kk = wG(kk, mk);
        return {
          ...kk,
          selectedProduce: this.pickProduce(kk)
        }
      }
      settleView() {
        const kk = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = kk.selectedProduce), kk
      }
      pickProduce(kk) {
        var mk, Gk;
        const Qk = this.selectedProduce;
        if (Qk && aG(kk, Qk)) return Qk;
        if (Qk) return {
          item: Qk.item,
          golden: !1
        };
        const [hk, ck] = null !== (mk = null !== (Gk = kk.goldenLines[0]) && void 0 !== Gk ? Gk : kk.sellLines.find((kk => {
          let [, , mk] = kk;
          return mk > 0
        }))) && void 0 !== mk ? mk : kk.sellLines[0];
        return {
          item: hk,
          golden: null !== ck
        }
      }
      queue(kk) {
        this.commands.push(kk), this.set(this.getBoardView())
      }
    }
    var WG = Gk(1925);

    function VG() {
      const kk = (0, hk.useRef)(null);
      return (0, WG.c)(kk), (0, Ck.jsx)("span", {
        ref: kk,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function zG(kk) {
      let {
        item: mk,
        golden: Gk
      } = kk;
      return (0, Ck.jsx)("span", {
        className: ek()("GreenvilleFarmProduce", {
          Golden: Gk
        }),
        children: (0, Ck.jsx)(Sm, {
          item: mk
        })
      })
    }

    function AG(kk) {
      let {
        item: mk,
        goldenNameKey: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return null !== Gk ? (0, Ck.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Qk(Gk)
      }) : (0, Ck.jsx)(Tm, {
        item: mk
      })
    }
    const yG = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function FG(kk, mk) {
      return kk.accepted ? kk.ready ? "Ready" : mk ? "Tracking" : "Accepted" : "New"
    }

    function fG(kk) {
      return kk.needs.some((kk => {
        let [, mk] = kk;
        return null !== mk
      }))
    }

    function rG(kk) {
      let {
        order: mk
      } = kk;
      const [Gk, Qk] = mk.needs[0];
      return (0, Ck.jsx)(zG, {
        item: Gk,
        golden: null !== Qk
      })
    }

    function sG(kk) {
      let {
        state: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return (0, Ck.jsx)("span", {
        className: ek()("GreenvilleBoardBadge GreenvilleFarmState", mk),
        children: Gk(yG[mk])
      })
    }

    function kQ(kk) {
      let {
        needs: mk
      } = kk;
      return (0, Ck.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: mk.map((kk => {
          let [mk, Gk, Qk, hk] = kk;
          const ck = hk >= Qk;
          return (0, Ck.jsxs)("span", {
            className: ek()("GreenvilleFarmNeed", {
              Met: ck,
              Golden: null !== Gk
            }),
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Ck.jsx)(zG, {
                item: mk,
                golden: null !== Gk
              })
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Ck.jsx)(AG, {
                item: mk,
                goldenNameKey: Gk
              })
            }), (0, Ck.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [ck && "\u2713 ", Math.min(hk, Qk), "/", Qk]
            })]
          }, `${mk}|${Gk}`)
        }))
      })
    }

    function mQ(kk) {
      let {
        order: mk,
        inTile: Gk = !1
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Ck.jsx)(hG, {
          amount: mk.gold,
          inTile: Gk
        }), (0, Ck.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Qk("greenvilleGame:boardExpGain", {
            exp: mk.exp
          })
        })]
      })
    }

    function GQ(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), hk = mk.orders[mk.selectedOrder], {
        slot: ck,
        nameKey: xk,
        needs: Hk,
        accepted: Jk,
        ready: dk
      } = hk, Zk = ck === mk.tracked, jk = HG(ck, Jk, Gk.accept), Mk = Hk.reduce(((kk, mk) => {
        let [, , Gk, Qk] = mk;
        return kk + Math.max(0, Gk - Qk)
      }), 0);
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(rG, {
          order: hk
        }),
        name: Qk(xk),
        badges: (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)(sG, {
            state: FG(hk, Zk)
          }), fG(hk) && (0, Ck.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Qk("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Ck.jsx)(kQ, {
          needs: Hk
        }), (0, Ck.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:farmBoardReward")
            }), (0, Ck.jsx)("dd", {
              children: (0, Ck.jsx)(mQ, {
                order: hk
              })
            })]
          })
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Jk && (0, Ck.jsx)(Rm.d, {
            onClick: jk,
            children: Qk("greenvilleGame:farmOrderAccept")
          }), Jk && Zk && (0, Ck.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Ck.jsx)(om.c, {
              name: "crosshairs"
            }), Qk("greenvilleGame:farmOrderTracking")]
          }), Jk && !Zk && (0, Ck.jsx)(Rm.ab, {
            onClick: () => {
              Gk.track(ck)
            },
            children: Qk("greenvilleGame:farmOrderTrack")
          }), Jk && (0, Ck.jsx)(Rm.k, {
            disabled: !dk,
            loading: mk.delivering.includes(ck),
            onClick: () => {
              Gk.deliver(ck)
            },
            children: Qk("greenvilleGame:farmOrderDeliver")
          }), Jk && !dk && (0, Ck.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Qk("greenvilleGame:farmBoardMissing", {
              count: Mk
            })
          })]
        })]
      })
    }

    function QQ(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(am, {
          roomy: !0,
          children: mk.orders.map((kk => (0, Ck.jsxs)(wm, {
            icon: (0, Ck.jsx)(rG, {
              order: kk
            }),
            name: Qk(kk.nameKey),
            selected: kk.slot === mk.selectedOrder,
            className: ek()("GreenvilleFarmBasket", {
              WantsGolden: fG(kk)
            }),
            onSelect: () => {
              Gk.selectOrder(kk.slot)
            },
            children: [(0, Ck.jsx)(sG, {
              state: FG(kk, kk.slot === mk.tracked)
            }), (0, Ck.jsx)(kQ, {
              needs: kk.needs
            }), (0, Ck.jsx)(mQ, {
              order: kk,
              inTile: !0
            })]
          }, kk.slot)))
        }), (0, Ck.jsx)(GQ, {
          view: mk,
          controller: Gk
        })]
      })
    }

    function hQ(kk) {
      let {
        line: mk,
        selected: Gk,
        onSelect: Qk
      } = kk;
      const [hk, ck, xk, , Hk] = mk, Jk = null !== ck;
      return (0, Ck.jsxs)(wm, {
        icon: (0, Ck.jsx)(zG, {
          item: hk,
          golden: Jk
        }),
        name: (0, Ck.jsx)(AG, {
          item: hk,
          goldenNameKey: ck
        }),
        selected: Gk,
        className: ek()("GreenvilleFarmCrate", {
          Golden: Jk,
          Empty: 0 === xk
        }),
        onSelect: Qk,
        children: [Jk && (0, Ck.jsx)(VG, {}), xk > 0 && (0, Ck.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", xk]
        }), (0, Ck.jsx)(hG, {
          amount: Hk,
          inTile: !0
        })]
      })
    }

    function cQ(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), hk = [...mk.sellLines, ...mk.goldenLines], ck = hk.some((kk => uG(kk, !1) > 0)), xk = hk.some((kk => uG(kk, !0) > 0));
      return (0, Ck.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Ck.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Qk("greenvilleGame:farmBoardPrices")
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Ck.jsx)(Rm.d, {
            disabled: !ck,
            onClick: Gk.sellSpare,
            children: Qk("greenvilleGame:farmStallSellSurplus")
          }), (0, Ck.jsx)(Rm.S, {
            disabled: !xk,
            onClick: Gk.sellAll,
            children: Qk("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function xQ(kk) {
      let {
        line: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), [hk, ck, xk, Hk, Jk] = mk, dk = null !== ck, Zk = uG(mk, !1);
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(zG, {
          item: hk,
          golden: dk
        }),
        name: (0, Ck.jsx)(AG, {
          item: hk,
          goldenNameKey: ck
        }),
        badges: dk && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Qk("greenvilleGame:farmBoardGolden")
        }),
        children: [dk && (0, Ck.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Qk("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Ck.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:boardYouHave")
            }), (0, Ck.jsx)("dd", {
              children: xk
            })]
          }), Hk > 0 && (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:farmBoardKept")
            }), (0, Ck.jsx)("dd", {
              children: Hk
            })]
          }), (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:farmBoardSpare")
            }), (0, Ck.jsx)("dd", {
              children: Zk
            })]
          }), (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: Qk("greenvilleGame:farmBoardPriceEach")
            }), (0, Ck.jsx)("dd", {
              children: (0, Ck.jsx)(hG, {
                amount: Jk
              })
            })]
          })]
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Zk > 0 && (0, Ck.jsx)(Rm.k, {
            onClick: () => {
              Gk.sell(hk, dk)
            },
            children: Qk("greenvilleGame:farmBoardSell", {
              count: Zk
            })
          }), 0 === xk && (0, Ck.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Qk("greenvilleGame:farmStallNothing")
          }), xk > 0 && 0 === Zk && (0, Ck.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Qk("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function HQ(kk) {
      let {
        view: mk,
        produce: Gk,
        controller: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), ck = kk => {
        const [mk, hk] = kk;
        return (0, Ck.jsx)(hQ, {
          line: kk,
          selected: DG(kk, Gk),
          onSelect: () => {
            Qk.selectProduce({
              item: mk,
              golden: null !== hk
            })
          }
        }, `${mk}|${null!==hk}`)
      };
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsxs)(am, {
          children: [(0, Ck.jsx)(cQ, {
            view: mk,
            controller: Qk
          }), mk.goldenLines.length > 0 && (0, Ck.jsxs)(Ck.Fragment, {
            children: [(0, Ck.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: hk("greenvilleGame:farmBoardGoldenCrops")
            }), mk.goldenLines.map(ck), (0, Ck.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), mk.sellLines.map(ck)]
        }), (0, Ck.jsx)(xQ, {
          line: aG(mk, Gk),
          controller: Qk
        })]
      })
    }

    function JQ(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, lk.k)(bG, mk.getView()),
        {
          t: Qk
        } = (0, ak.F)(),
        hk = function(kk) {
          const {
            t: mk
          } = (0, ak.F)();
          return "delivered" === kk.kind ? mk("greenvilleGame:tillieDelivered", {
            order: mk(kk.nameKey),
            gold: kk.gold
          }) : "sold" === kk.kind ? mk("greenvilleGame:tillieSold", {
            count: kk.count,
            gold: kk.gold
          }) : mk("greenvilleGame:tillieGreet")
        }(Gk.line),
        ck = Gk.selectedProduce;
      if (null === ck) return null;
      const xk = function(kk) {
        return kk.orders.filter((kk => kk.accepted && kk.ready)).length
      }(Gk);
      return (0, Ck.jsxs)(um, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Ck.jsx)(xG, {
          children: (0, Ck.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Qk("greenvilleGame:farmBoardLevel", {
              level: Gk.level
            })
          })
        }),
        tabs: (0, Ck.jsx)(Dm, {
          tabs: [{
            id: "orders",
            label: Qk("greenvilleGame:farmBoardOrdersTab"),
            badge: xk > 0 && (0, Ck.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Qk("greenvilleGame:farmBoardReadyCount", {
                count: xk
              })
            })
          }, {
            id: "stall",
            label: Qk("greenvilleGame:farmBoardStallTab")
          }],
          selected: Gk.tab,
          onSelect: mk.selectTab
        }),
        status: {
          speaker: Qk("greenvilleGame:farmTillieName"),
          line: hk
        },
        children: ["orders" === Gk.tab && (0, Ck.jsx)(QQ, {
          view: Gk,
          controller: mk
        }), "stall" === Gk.tab && (0, Ck.jsx)(HQ, {
          view: Gk,
          produce: ck,
          controller: mk
        })]
      })
    }
    var dQ = Gk(65502);

    function ZQ(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(tG, null);
      const {
        t: Gk
      } = (0, ak.F)(), Qk = mk.getTracker();
      return null === Qk ? null : (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Ck.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gk(Qk.nameKey)
        }), (0, Ck.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Qk.needs.map((kk => {
            let [mk, Qk, hk, ck] = kk;
            return (0, Ck.jsxs)("li", {
              className: ek()("GreenvilleTrackerRow", {
                Done: ck >= hk,
                Golden: null !== Qk
              }),
              children: [(0, Ck.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ck.jsx)(Uk.b, {
                  itemName: mk,
                  amount: 0
                })
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Qk ? (0, dQ.h)(Gk, mk) : Gk(Qk)
              }), (0, Ck.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(ck, hk), "/", hk]
              })]
            }, `${mk}|${Qk}`)
          }))
        }), Qk.ready && (0, Ck.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gk("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const jQ = "greenvillePlaceView",
      MQ = "greenvilleMoodView";
    class nQ {
      constructor(kk, mk) {
        this.publishPlace = kk, this.publishMood = mk, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      fj(kk) {
        const mk = performance.now();
        switch (kk[0]) {
          case "hudMood": {
            const [, Gk, Qk, hk, ck, xk, Hk] = kk;
            return this.mood = {
              energy: Gk,
              earningsPercent: Qk,
              breakEvenEnergy: hk,
              restedEndsAt: ck > 0 ? mk + ck : 0,
              adBoosted: xk,
              luckPercent: Hk
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [mk, Gk, Qk] = kk;
            this.place = {
              kind: mk,
              place: Gk,
              levels: Qk
            };
            break
          }
          case "hudJob": {
            const [mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk] = kk;
            this.place = {
              kind: mk,
              place: Gk,
              job: Qk,
              level: hk,
              expInto: ck,
              expNeeded: xk,
              status: null === Hk ? null : eQ(Hk),
              next: null === Jk ? null : {
                item: Jk[0],
                nameKey: Jk[1],
                level: Jk[2]
              },
              stats: dk.map((kk => {
                let [mk, Gk, Qk, hk] = kk;
                return {
                  stat: mk,
                  value: Gk,
                  max: Qk,
                  boosted: hk
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk] = kk;
            this.place = {
              kind: Gk,
              houseName: Qk,
              ownerName: hk,
              isOwner: ck,
              visitorsAllowed: xk,
              pvp: Hk,
              parkour: Jk,
              runStartedAt: dk < 0 ? null : this.getRunStart(mk - dk),
              bestTimes: Zk.map((kk => {
                let [mk, Gk] = kk;
                return {
                  playerName: mk,
                  seconds: Gk
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [mk, Gk, Qk] = kk;
            this.place = {
              kind: mk,
              eliminations: Gk,
              wins: Qk
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(kk) {
        var mk;
        const Gk = "hudHome" === (null === (mk = this.place) || void 0 === mk ? void 0 : mk.kind) ? this.place.runStartedAt : null;
        return null !== Gk && Math.abs(Gk - kk) < 500 ? Gk : kk
      }
    }

    function eQ(kk) {
      switch (kk[0]) {
        case "hudTier":
          return {
            kind: kk[0], tierKey: kk[1], locked: kk[2]
          };
        case "hudBay":
          return {
            kind: kk[0], materialKey: kk[1], objectKey: kk[2], percent: kk[3]
          };
        case "hudBayEmpty":
          return {
            kind: kk[0]
          };
        case "hudFarmTier":
          return {
            kind: kk[0], goldenPercent: kk[1]
          }
      }
    }
    var XQ = Gk(6400),
      UQ = Gk(1347),
      gQ = Gk(1111),
      lQ = Gk(6615),
      pQ = Gk(1486),
      qQ = Gk(906);
    const CQ = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      oQ = qQ.f.Nj,
      RQ = 1e3 * oQ,
      PQ = oQ,
      LQ = PQ + 2 * oQ,
      iQ = 4 * LQ + PQ;

    function IQ(kk, mk, Gk) {
      return mk >= kk.x0 && mk <= kk.x1 && Gk >= kk.z0 && Gk <= kk.z1
    }
    const TQ = CQ.f,
      vQ = Object.fromEntries(Object.entries(CQ.c).map((kk => {
        let [mk, {
          name: Gk
        }] = kk;
        return [mk, Gk]
      })));

    function SQ(kk, mk) {
      return [RQ + PQ + kk * LQ, RQ + PQ + mk * LQ]
    }

    function uQ() {
      const kk = [];
      TQ.forEach(((mk, Gk) => {
        mk.forEach(((mk, Qk) => {
          if ("residential" !== mk.kind) return;
          const [hk, ck] = SQ(Qk, Gk);
          for (const [Gk, xk, Hk] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) kk.push({
            chunk: [hk / oQ + Gk, 0, ck / oQ + xk],
            facing: Hk,
            neighbourhood: mk.name
          })
        }))
      }));
      const mk = RQ + iQ / 2,
        Gk = kk => {
          let {
            chunk: Gk
          } = kk;
          return Math.hypot(Gk[0] * oQ + oQ / 2 - mk, Gk[2] * oQ + oQ / 2 - mk)
        };
      return kk.sort(((kk, mk) => Gk(kk) - Gk(mk)))
    }
    const DQ = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      aQ = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function wQ(kk, mk) {
      switch (mk) {
        case "quarry":
          return vQ.quarry;
        case "demolitionYard":
          return vQ.industry;
        case "marketStreet":
          return vQ.market;
        case "farm":
          return vQ.farm;
        case "lumberMill":
          return vQ.lumberMill;
        case "supermarket":
          return kk("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return kk(`greenvilleGame:${mk}`)
      }
    }

    function EQ(kk) {
      let {
        controller: mk,
        children: Gk
      } = kk;
      (0, lk.k)(jQ, null);
      const [Qk, ck] = (0, hk.useState)(null), [xk, Hk] = (0, hk.useState)(null);
      (0, XQ.r)(xk, ".RightElements"),
      function(kk) {
        const mk = (0, lQ.i)(Xk.o),
          Gk = (0, gQ.i)(UQ.s);
        (0, hk.useLayoutEffect)((() => {
          if (!kk || null === mk || !Gk) return;
          const Qk = new ResizeObserver((() => {
            kk.style.setProperty("--greenville-top-bar-below", `${Math.ceil(mk-kk.getBoundingClientRect().top)}px`)
          }));
          return Qk.observe(kk, {
            box: "border-box"
          }), () => {
            Qk.disconnect(), kk.style.removeProperty("--greenville-top-bar-below")
          }
        }), [kk, mk, Gk])
      }(Qk);
      const Jk = mk.getPlace(),
        dk = "hudTown" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) ? Jk : null;
      return (0, Ck.jsx)(Xk.g, {
        placement: "topRight",
        children: (0, Ck.jsx)("div", {
          ref: ck,
          className: "GreenvilleHudColumn",
          children: (0, Ck.jsxs)("div", {
            ref: Hk,
            className: "GreenvilleHudColumnStack",
            children: [Gk, dk && (0, Ck.jsx)(OQ, {
              levels: dk.levels
            }), "hudJob" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) && (0, Ck.jsx)(KQ, {
              job: Jk
            }), "hudHome" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) && Jk.bestTimes.length > 0 && (0, Ck.jsx)(bQ, {
              home: Jk
            }), "hudSpleef" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) && (0, Ck.jsx)(Qm.c, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, Ck.jsx)(YQ, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Jk.eliminations],
                  ["greenvilleGame:spleefWins", Jk.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function YQ(kk) {
      let {
        rows: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return (0, Ck.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: mk.map((kk => {
          let [mk, Qk] = kk;
          return (0, Ck.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gk(mk)
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, mm.f)(Qk)
            })]
          }, mk)
        }))
      })
    }

    function OQ(kk) {
      let {
        levels: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Ck.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gk("greenvilleGame:jobs")
        }), (0, Ck.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Qk.map(((kk, Qk) => {
            const hk = mk[Qk],
              ck = Gk(`greenvilleGame:${kk}`);
            return (0, Ck.jsxs)("li", {
              className: ek()("GreenvilleJobsStripJob", {
                Max: hk >= 50
              }),
              "aria-label": Gk("greenvilleGame:jobLevel", {
                job: ck,
                level: hk
              }),
              children: [(0, Ck.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Ck.jsx)(Uk.b, {
                  itemName: DQ[kk],
                  amount: 0
                })
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: ck
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Gk("greenvilleGame:levelShort", {
                  level: hk
                })
              })]
            }, kk)
          }))
        })]
      })
    }

    function KQ(kk) {
      let {
        job: {
          stats: mk,
          next: Gk
        }
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [mk.length > 0 && (0, Ck.jsx)(Qm.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, Ck.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: mk.map((kk => {
              let {
                stat: mk,
                value: Gk,
                max: hk,
                boosted: ck
              } = kk;
              return (0, Ck.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Ck.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Qk(aQ[mk])
                }), (0, Ck.jsxs)("span", {
                  className: ek()("GreenvilleTrackerValue", {
                    Boosted: ck
                  }),
                  children: [(0, mm.f)(Gk), null !== hk && `/${(0,mm.f)(hk)}`]
                })]
              }, mk)
            }))
          })
        }), null !== Gk && (0, Ck.jsxs)(Qm.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Qk("greenvilleGame:nextUnlock")
          }), (0, Ck.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Ck.jsx)(Uk.b, {
                itemName: Gk.item,
                amount: 0
              })
            }), (0, Ck.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Ck.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Qk(Gk.nameKey)
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Qk("greenvilleGame:unlockAtLevel", {
                  level: Gk.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function bQ(kk) {
      let {
        home: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, ak.F)(), hk = (0, QG.l)("hiddenPlayerNames");
      return (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Ck.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Ck.jsx)(om.c, {
            name: "trophy"
          }), Gk("greenvilleGame:parkourBestTimes")]
        }), (0, Ck.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: mk.bestTimes.slice(0, 3).map(((kk, mk) => {
            let {
              playerName: ck,
              seconds: xk
            } = kk;
            return (0, Ck.jsxs)("li", {
              className: ek()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === mk
              }),
              children: [(0, Ck.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: mk + 1
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, pQ.f)(ck, hk)
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Gk("greenvilleGame:parkourTime", {
                  seconds: xk.toLocaleString(Qk.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${mk}|${ck}`)
          }))
        })]
      })
    }
    const tQ = "greenvilleLevelUpsView";
    class BQ {
      constructor(kk) {
        this.publishReveals = kk, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = kk => {
          var mk, Gk;
          this.dispose(), this.heldAfterToken = null !== (mk = null === (Gk = this.reveals[0]) || void 0 === Gk ? void 0 : Gk.token) && void 0 !== mk ? mk : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), kk)
        }, this.celebrate = (kk, mk) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: kk,
            gold: mk,
            token: ++this.token
          }])
        }, this.revealed = kk => {
          this.setReveals(this.reveals.filter((mk => mk.token !== kk)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((kk => kk.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      fj(kk) {
        const [mk, Gk, Qk] = kk;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: mk,
          level: Gk,
          unlocks: Qk.map((kk => {
            let [mk, Gk, Qk] = kk;
            return {
              item: mk,
              nameKey: Gk,
              level: Qk
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(kk) {
        this.reveals = kk, this.publishReveals(this.getReveals())
      }
    }
    const NQ = [{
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
      WQ = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      VQ = Array.from({
        length: 16
      }, ((kk, mk) => ({
        "--angle": 360 * mk / 16 + mk % 3 * 7 + "deg",
        "--distance": 5 + mk % 4 * 1.2 + "rem",
        "--delay": mk % 5 * 30 + "ms"
      })));

    function zQ(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(tQ, null);
      const Gk = mk.getReveals();
      return 0 === Gk.length ? null : (0, Sk.createPortal)((0, Ck.jsx)(AQ, {
        reveal: Gk[0],
        onDone: mk.revealed
      }, Gk[0].token), document.body)
    }

    function AQ(kk) {
      let {
        reveal: mk,
        onDone: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), ck = (0, hk.useRef)(null), xk = "levelUp" === mk.kind ? mk.unlocks : [], Hk = 0 === xk.length ? 2600 : 4200;
      return (0, hk.useLayoutEffect)((() => {
        const kk = document.querySelector(".GreenvilleTopBar");
        kk && ck.current.style.setProperty("--top-bar-bottom", `${kk.getBoundingClientRect().bottom}px`)
      }), []), (0, hk.useEffect)((() => {
        const kk = ck.current.animate(NQ, {
          duration: Hk,
          fill: "both"
        });
        return kk.onfinish = () => {
          Gk(mk.token)
        }, () => {
          kk.onfinish = null, kk.cancel()
        }
      }), [mk, Hk, Gk]), (0, Ck.jsxs)("div", {
        ref: ck,
        className: ek()("GreenvilleLevelUpReveal", {
          Plain: 0 === xk.length
        }),
        style: {
          "--reveal-ms": `${Hk}ms`,
          "--unlock-count": xk.length
        },
        role: "status",
        children: [xk.length > 0 && (0, Ck.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Ck.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Ck.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Ck.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Ck.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: VQ.map(((kk, mk) => (0, Ck.jsx)("span", {
                style: kk
              }, mk)))
            }), (0, Ck.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: xk.map((kk => (0, Ck.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Ck.jsx)(Uk.b, {
                  itemName: kk.item,
                  amount: 0
                })
              }, `${kk.level}|${kk.nameKey}`)))
            })]
          })
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === mk.kind && (0, Ck.jsx)(yQ, {
            levelUp: mk
          }), "celebration" === mk.kind && (0, Ck.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Qk(WQ[mk.celebration], {
              gold: (0, mm.f)(mk.gold)
            })
          })]
        })]
      })
    }

    function yQ(kk) {
      let {
        levelUp: {
          job: mk,
          level: Gk,
          unlocks: Qk
        }
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), ck = hk(`greenvilleGame:${mk}`);
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [Qk.length > 0 && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: hk("greenvilleGame:levelUpUnlockHeading", {
              job: ck,
              level: 1 === Qk.length ? Qk[0].level : Gk
            })
          }), (0, Ck.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Qk.map((kk => (0, Ck.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: hk(kk.nameKey)
            }, `${kk.level}|${kk.nameKey}`)))
          })]
        }), 0 === Qk.length && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: hk("greenvilleGame:levelUpHeading")
          }), (0, Ck.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: hk("greenvilleGame:jobLevel", {
              job: ck,
              level: Gk
            })
          })]
        })]
      })
    }
    const FQ = "greenvilleMarketView";

    function fQ(kk) {
      return kk.map((kk => {
        let [mk, Gk, Qk, hk, ck, xk] = kk;
        return {
          key: `${mk}|${Gk}|${Qk}|${hk}|${ck}`,
          icon: mk,
          target: [Gk, Qk, hk],
          item: ck,
          label: xk
        }
      }))
    }

    function rQ(kk, mk) {
      return mk > 0 ? kk + mk : 0
    }
    class sQ {
      constructor(kk) {
        this.Ij = kk, this.view = null
      }
      getView() {
        return this.view
      }
      fj(kk) {
        const mk = performance.now();
        switch (kk[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Gk, Qk, hk, ck, xk, Hk] = kk;
            this.view = {
              job: {
                kind: Gk,
                goods: Qk,
                shelves: ck,
                speedyEndsAt: rQ(mk, xk),
                onTimeEndsAt: rQ(mk, Hk)
              },
              waypoints: fQ(hk)
            };
            break
          }
          case "marketStock": {
            const [Gk, Qk, hk, ck, xk] = kk;
            this.view = {
              job: {
                kind: Gk,
                goods: Qk,
                shelves: [],
                speedyEndsAt: rQ(mk, ck),
                onTimeEndsAt: rQ(mk, xk)
              },
              waypoints: fQ(hk)
            };
            break
          }
          case "marketDeliver": {
            const [Gk, Qk, hk, ck, xk, Hk] = kk;
            this.view = {
              job: {
                kind: Gk,
                parcelsLeft: Qk,
                delivered: hk,
                gold: ck,
                endsAt: mk + Hk
              },
              waypoints: fQ(xk)
            };
            break
          }
        }
        this.Ij(this.view)
      }
    }
    var kh = Gk(42359);
    const mh = [{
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

    function Gh(kk) {
      var mk;
      let {
        controller: Gk
      } = kk;
      (0, lk.k)(FQ, null);
      const Qk = null === (mk = Gk.getView()) || void 0 === mk ? void 0 : mk.job;
      return "marketDeliver" !== (null === Qk || void 0 === Qk ? void 0 : Qk.kind) ? null : (0, Ck.jsx)(Xk.g, {
        placement: "topCentre",
        children: (0, Ck.jsx)(Qh, {
          endsAt: Qk.endsAt,
          delivered: Qk.delivered
        })
      })
    }

    function Qh(kk) {
      let {
        endsAt: mk,
        delivered: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), ck = (0, kh.g)(mk), xk = (0, hk.useRef)(null), Hk = (0, hk.useRef)(null), Jk = (0, hk.useRef)({
        endsAt: mk,
        delivered: Gk
      }), [dk, jk] = (0, hk.useState)(null);
      return (0, hk.useLayoutEffect)((() => {
        const kk = Gk > Jk.current.delivered ? Math.round((mk - Jk.current.endsAt) / 1e3) : 0;
        var Qk;
        (Jk.current = {
          endsAt: mk,
          delivered: Gk
        }, kk <= 0) || (jk((mk => {
          var Gk;
          return {
            seconds: kk,
            token: (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.token) && void 0 !== Gk ? Gk : 0) + 1
          }
        })), (0, Zk.c)() || (null === (Qk = Hk.current) || void 0 === Qk || Qk.cancel(), Hk.current = xk.current.animate(mh, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [mk, Gk]), (0, hk.useEffect)((() => () => {
        var kk;
        null === (kk = Hk.current) || void 0 === kk || kk.cancel()
      }), []), (0, Ck.jsxs)("div", {
        className: ek()("GreenvilleMarketCountdown Market", {
          Urgent: ck < 10
        }),
        role: "timer",
        children: [(0, Ck.jsx)("div", {
          ref: xk,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, kh.c)(ck)
        }), null !== dk && (0, Ck.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            jk(null)
          },
          children: Qk("greenvilleGame:marketCountdownAdded", {
            seconds: dk.seconds
          })
        }, dk.token)]
      })
    }

    function hh(kk) {
      var mk;
      let {
        controller: Gk
      } = kk;
      (0, lk.k)(FQ, null);
      const Qk = null === (mk = Gk.getView()) || void 0 === mk ? void 0 : mk.job;
      return Qk ? (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Qk.kind && (0, Ck.jsx)(Hh, {
          shift: Qk
        }), "marketDeliver" !== Qk.kind && (0, Ck.jsx)(ch, {
          task: Qk
        })]
      }) : null
    }

    function ch(kk) {
      let {
        task: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)(), Qk = "marketPick" === mk.kind && mk.goods.every((kk => {
        let [, mk] = kk;
        return 0 === mk
      }));
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gk("marketPick" === mk.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Ck.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: mk.goods.map((kk => {
            let [mk, Qk, hk] = kk;
            return (0, Ck.jsxs)("li", {
              className: ek()("GreenvilleTrackerRow", {
                Done: 0 === Qk
              }),
              children: [(0, Ck.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ck.jsx)(Uk.b, {
                  itemName: mk,
                  amount: 0
                })
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, dQ.h)(Gk, mk)
              }), (0, Ck.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [hk - Qk, "/", hk]
              })]
            }, mk)
          }))
        }), Qk && (0, Ck.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gk("greenvilleGame:marketPanelReturn")
        }), (0, Ck.jsx)(xh, {
          speedyEndsAt: mk.speedyEndsAt,
          onTimeEndsAt: mk.onTimeEndsAt
        })]
      })
    }

    function xh(kk) {
      let {
        speedyEndsAt: mk,
        onTimeEndsAt: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), hk = (0, kh.g)(mk), ck = (0, kh.g)(Gk);
      return hk > 0 ? (0, Ck.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Qk("greenvilleGame:marketPanelSpeedy", {
          seconds: hk
        })
      }) : ck > 0 ? (0, Ck.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Qk("greenvilleGame:marketPanelOnTime", {
          seconds: ck
        })
      }) : null
    }

    function Hh(kk) {
      let {
        shift: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gk("greenvilleGame:marketPanelDeliveries")
        }), (0, Ck.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Ck.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gk("greenvilleGame:marketPanelParcels")
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: mk.parcelsLeft
            })]
          }), (0, Ck.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gk("greenvilleGame:marketPanelDelivered")
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: mk.delivered
            })]
          }), (0, Ck.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gk("greenvilleGame:marketPanelEarned")
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Ck.jsx)(Uk.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, mm.f)(mk.gold)
            })]
          })]
        }), 0 === mk.parcelsLeft && (0, Ck.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gk("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Jh = Gk(65323);
    const dh = [1, .8, .2],
      Zh = .02,
      jh = [];
    class Mh {
      constructor(kk, mk) {
        this.api = kk, this.market = mk, this.shelves = jh, this.goods = new Map
      }
      frame() {
        var kk;
        const mk = null === (kk = this.market.getView()) || void 0 === kk ? void 0 : kk.job,
          Gk = "marketPick" === (null === mk || void 0 === mk ? void 0 : mk.kind) ? mk.shelves : jh;
        if (Gk !== this.shelves) {
          this.shelves = Gk;
          for (const [kk, mk] of this.goods) {
            Gk.some((mk => {
              let [Gk] = mk;
              return Gk === kk
            })) || (this.disposeMeshes(mk), this.goods.delete(kk))
          }
          for (const [kk, mk] of Gk) this.goods.has(kk) || this.goods.set(kk, [this.buildMesh(mk, !1), this.buildMesh(mk, !0)])
        }
      }
      dispose() {
        for (const kk of this.goods.values()) this.disposeMeshes(kk);
        this.goods.clear(), this.shelves = jh
      }
      buildMesh(kk, mk) {
        const Gk = [kk[0], kk[1], kk[2]],
          Qk = [],
          hk = [];
        for (let ck = 0; ck < kk.length; ck += 6) {
          const xk = [kk[ck] - Gk[0] - Zh, kk[ck + 1] - Gk[1] - Zh, kk[ck + 2] - Gk[2] - Zh],
            Hk = [kk[ck + 3] - Gk[0] + Zh, kk[ck + 4] - Gk[1] + Zh, kk[ck + 5] - Gk[2] + Zh],
            Jk = [Hk[0] - xk[0], Hk[1] - xk[1], Hk[2] - xk[2]],
            dk = [(xk[0] + Hk[0]) / 2, (xk[1] + Hk[1]) / 2, (xk[2] + Hk[2]) / 2];
          mk ? (0, Jh.d)(Qk, hk, dk, Jk, .06) : (0, Jh.j)(Qk, hk, dk, Jk)
        }
        return this.api.createGameMesh({
          positions: Qk,
          indices: hk
        }, {
          rgb: dh,
          alpha: mk ? .85 : .14
        }, Gk)
      }
      disposeMeshes(kk) {
        for (const mk of kk) this.api.disposeGameMesh(mk)
      }
    }
    const nh = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      eh = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Xh(kk) {
      let {
        market: mk,
        markers: Gk
      } = kk;
      (0, lk.k)(FQ, null);
      const Qk = mk.getView();
      if (null === Qk || void 0 === Qk || !Qk.waypoints.length) return null;
      const {
        job: hk,
        waypoints: ck
      } = Qk, xk = "marketDeliver" === hk.kind ? [] : hk.goods;
      return (0, Ck.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: ck.map((kk => {
          var mk, Qk;
          return (0, Ck.jsx)(Uh, {
            waypoint: kk,
            left: null !== (mk = null === (Qk = xk.find((mk => {
              let [Gk] = mk;
              return Gk === kk.item
            }))) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== mk ? mk : null,
            bind: Gk.waypoints.bindMarker(kk.key)
          }, kk.key)
        }))
      })
    }

    function Uh(kk) {
      let {
        waypoint: {
          icon: mk,
          item: Gk,
          label: Qk
        },
        left: hk,
        bind: ck
      } = kk;
      return (0, Ck.jsxs)(gh, {
        bind: ck,
        look: eh[mk],
        label: Qk,
        children: [null !== Gk && (0, Ck.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Ck.jsx)(Uk.b, {
            itemName: Gk,
            amount: 0
          })
        }), null !== hk && (0, Ck.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", hk]
        }), null === Gk && (0, Ck.jsx)(om.c, {
          name: nh[mk]
        })]
      })
    }

    function gh(kk) {
      let {
        bind: mk,
        look: Gk,
        label: Qk,
        extra: hk,
        children: ck
      } = kk;
      return (0, Ck.jsxs)("div", {
        ref: mk,
        className: ek()("GreenvilleMarketWaypoint", {
          House: "house" === Gk,
          Shelf: "shelf" === Gk
        }),
        children: ["house" === Gk && (0, Ck.jsx)(lh, {}), (0, Ck.jsx)(Qm.c, {
          level: "plain" === Gk ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: ck
        }), hk, (0, Ck.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Qk && (0, Ck.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Qk
          }), (0, Ck.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function lh() {
      const kk = (0, hk.useRef)(null);
      return (0, WG.c)(kk), (0, Ck.jsx)("span", {
        ref: kk,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const ph = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class qh {
      constructor(kk) {
        this.market = kk, this.waypoints = new dk.d(ph, "greenvilleGame:marketDistance")
      }
      frame(kk, mk) {
        this.waypoints.setRender(kk);
        const Gk = this.market.getView();
        if (Gk && this.waypoints.hasMarkers())
          for (const {
              key: Qk,
              icon: hk,
              target: ck
            }
            of Gk.waypoints) {
            const [kk, xk, Hk] = ck;
            if (this.waypoints.update(Qk, kk, xk + 1, Hk, mk), "marketShelf" === hk && "marketPick" === Gk.job.kind) {
              const Gk = null !== mk && Math.hypot(kk - mk[0], Hk - mk[2]) < 6;
              this.waypoints.toggleClass(Qk, "Near", Gk)
            }
          }
      }
    }
    const Ch = "greenvilleMapView",
      oh = {
        open: !1
      };
    class Rh extends lm {
      constructor(kk, mk, Gk) {
        super(oh, kk, mk), this.nav = Gk, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(kk) {
        super.set(kk), this.nav.setFullMapOpen(kk.open)
      }
    }
    var Ph = Gk(65786),
      Lh = Gk(65796);
    const ih = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Ih(kk, mk) {
      return mk.map(((mk, Gk) => {
        const Qk = mk.lastIndexOf(" "),
          hk = mk.slice(Qk + 1);
        let ck = ih[hk];
        return void 0 === ck && (console.warn(`Greenville street "${mk}" has no suffix abbreviation`), ck = hk), {
          axis: kk,
          line: Gk,
          name: mk,
          shortName: mk.slice(0, Qk),
          suffix: ck
        }
      }))
    }
    const Th = {
        eastWest: Ih("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Ih("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      vh = {
        kind: "outside"
      };

    function Sh(kk, mk, Gk) {
      return 100 * (kk + 1) + mk + (Gk ? 1 : 0)
    }

    function uh(kk, mk, Gk, Qk) {
      return {
        x0: RQ + kk,
        z0: RQ + mk,
        x1: RQ + kk + Gk - 1,
        z1: RQ + mk + Qk - 1
      }
    }
    let Dh = null;

    function ah(kk, mk, Gk, Qk) {
      if (Qk && "outside" !== Qk.kind) {
        const {
          box: Gk
        } = Qk;
        if (!IQ(Gk, kk, mk) && IQ({
            x0: Gk.x0 - 2,
            z0: Gk.z0 - 2,
            x1: Gk.x1 + 2,
            z1: Gk.z1 + 2
          }, kk, mk)) return Qk
      }
      return function(kk, mk, Gk) {
        const {
          eastWest: Qk,
          northSouth: hk
        } = Th;
        switch (kk.kind) {
          case "outside":
            return vh;
          case "street": {
            const mk = kk.segment * LQ + PQ,
              Gk = kk.line * LQ;
            return {
              kind: "street",
              box: "eastWest" === kk.axis ? uh(mk, Gk, LQ - PQ, PQ) : uh(Gk, mk, PQ, LQ - PQ),
              street: Th[kk.axis][kk.line],
              block: 100 * (kk.segment + 1)
            }
          }
          case "junction": {
            const ck = uh(kk.column * LQ, kk.row * LQ, PQ, PQ),
              xk = [Qk[kk.row], hk[kk.column]],
              Hk = "street" === (null === Gk || void 0 === Gk ? void 0 : Gk.kind) ? Gk.street : "junction" === (null === Gk || void 0 === Gk ? void 0 : Gk.kind) ? Gk.along : null,
              Jk = Hk && xk.includes(Hk) ? Hk : Math.abs(Math.sin(mk)) > Math.abs(Math.cos(mk)) ? xk[0] : xk[1];
            return {
              kind: "junction",
              box: ck,
              along: Jk,
              cross: Jk === xk[0] ? xk[1] : xk[0]
            }
          }
          case "plot": {
            const mk = kk.column * LQ + PQ + kk.dx * PQ,
              Gk = kk.row * LQ + PQ + kk.dz * PQ,
              hk = 0 === kk.dz;
            return {
              kind: "plot",
              box: uh(mk, Gk, PQ, PQ),
              plotId: (ck = (RQ + mk) / PQ, xk = (RQ + Gk) / PQ, Dh || (Dh = new Map(uQ().map(((kk, mk) => {
                let {
                  chunk: Gk
                } = kk;
                return [`${Gk[0]},${Gk[2]}`, mk + 1]
              })))), Dh.get(`${ck},${xk}`)),
              number: Sh(kk.column, 0 === kk.dx ? 30 : 70, hk),
              street: Qk[hk ? kk.row : kk.row + 1],
              neighbourhood: kk.neighbourhood
            }
          }
          case "tile": {
            const {
              column: mk,
              row: Gk,
              district: hk
            } = kk;
            return {
              kind: "tile",
              box: uh(mk * LQ + PQ, Gk * LQ + PQ, LQ - PQ, LQ - PQ),
              district: hk,
              number: Sh(mk, 50, !0),
              street: Qk[Gk]
            }
          }
        }
        var ck, xk
      }(function(kk, mk) {
        const Gk = kk - RQ,
          Qk = mk - RQ;
        if (Gk < 0 || Qk < 0 || Gk >= iQ || Qk >= iQ) return {
          kind: "outside"
        };
        const hk = Math.floor(Gk / LQ),
          ck = Math.floor(Qk / LQ),
          xk = Gk - hk * LQ - PQ,
          Hk = Qk - ck * LQ - PQ;
        if (xk < 0 && Hk < 0) return {
          kind: "junction",
          column: hk,
          row: ck
        };
        if (Hk < 0) return {
          kind: "street",
          axis: "eastWest",
          line: ck,
          segment: hk
        };
        if (xk < 0) return {
          kind: "street",
          axis: "northSouth",
          line: hk,
          segment: ck
        };
        const Jk = TQ[ck][hk];
        return "residential" === Jk.kind ? {
          kind: "plot",
          column: hk,
          row: ck,
          dx: Math.floor(xk / PQ),
          dz: Math.floor(Hk / PQ),
          neighbourhood: Jk.name
        } : {
          kind: "tile",
          column: hk,
          row: ck,
          district: Jk.district
        }
      }(kk, mk), Gk, Qk)
    }

    function wh(kk) {
      switch (kk.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${kk.along.name}|${kk.cross.name}`;
        case "plot":
        case "tile":
          return `${kk.kind}|${kk.number}|${kk.street.name}`;
        case "street":
          return `street|${kk.block}|${kk.street.name}`
      }
    }
    const Eh = qQ.f.Nj,
      Yh = {
        origin: RQ,
        size: iQ,
        PG: -2 * Eh,
        LG: 4 * Eh
      },
      Oh = new Set(["quarry", "industry"]);
    const Kh = {
        origin: 1562 * Eh,
        size: 13 * Eh,
        PG: 0,
        LG: 5 * Eh
      },
      bh = Gk.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var th = Gk(65807),
      Bh = Gk(65791),
      Nh = Gk(43323),
      Wh = Gk(43317),
      Vh = Gk(932);
    const zh = qQ.f.Nj;
    class Ah {
      constructor(kk, mk, Gk) {
        this.api = kk, this.map = mk, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(zh, zh), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Xe = !1, this.ids = new Uint16Array(zh * zh), this.tops = new Int32Array(zh * zh), this.edgeIds = new Uint16Array(zh), this.edgeTops = new Int32Array(zh), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = kk => {
          this.cancelIdle = null;
          let mk = !1;
          const Gk = performance.now();
          let Qk = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const hk of this.order) {
              if (!this.readVersions(hk)) continue;
              const ck = !kk.didTimeout && kk.timeRemaining() < 2;
              if (!Qk && (ck || performance.now() - Gk > 6)) {
                mk = !0;
                break
              }
              Qk = !1, this.versions.set(this.current, hk * this.layers), this.paint(hk % this.columns, Math.floor(hk / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(mk ? 0 : 500)
        };
        const {
          origin: Qk,
          size: hk,
          PG: ck,
          LG: xk
        } = mk.area;
        this.columns = hk / zh, this.lowestLayer = ck / zh, this.layers = (xk - ck) / zh, this.plots = new Set(Gk.map((kk => {
          let {
            chunkX: mk,
            chunkZ: Gk
          } = kk;
          return Gk * this.columns + mk
        }))), this.heights = new Int32Array(hk * hk).fill(Nh.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = hk, this.canvas.height = hk, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Gk.length ? (this.focusOn(Qk + hk / 2, Qk + hk / 2), Promise.all([(0, Wh.b)(), this.drawBakedMap()]).then((kk => {
          let [mk] = kk;
          this.colours = {
            lookup: mk,
            drawn: mk.getDrawnIds()
          }
        }), (kk => {
          console.error("Greenville map: block colours failed to load", kk)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(kk) {
        this.host = kk, null === kk || void 0 === kk || kk.replaceChildren(this.canvas)
      }
      focusOn(kk, mk) {
        const {
          columns: Gk
        } = this, {
          origin: Qk
        } = this.map.area, hk = Math.min(Gk - 1, Math.max(0, Math.floor((kk - Qk) / zh))), ck = Math.min(Gk - 1, Math.max(0, Math.floor((mk - Qk) / zh)));
        hk === this.focus.column && ck === this.focus.row || (this.focus = {
          column: hk,
          row: ck
        }, this.order = [...this.plots].sort(((kk, mk) => Math.hypot(kk % Gk - hk, Math.floor(kk / Gk) - ck) - Math.hypot(mk % Gk - hk, Math.floor(mk / Gk) - ck))))
      }
      forget(kk, mk) {
        const Gk = mk * this.columns + kk;
        this.stale[Gk] = 1, this.versions.fill(NaN, Gk * this.layers, (Gk + 1) * this.layers)
      }
      dispose() {
        var kk, mk;
        null !== this.timer && clearTimeout(this.timer), null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.host = null, this.Xe = !0, null === (mk = this.baked) || void 0 === mk || mk.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const kk = await fetch(this.map.imageUrl);
          if (!kk.ok) throw new Error(`HTTP ${kk.status}`);
          const mk = await createImageBitmap(await kk.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Xe) return void mk.close();
          this.baked = mk, this.context.drawImage(mk, 0, 0)
        } catch (kk) {
          console.error("Greenville map: the baked map failed to load", kk)
        }
      }
      schedule(kk) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Vh.h)(this.pass, {
            timeoutMs: 1e3
          })
        }), kk)
      }
      readVersions(kk) {
        const {
          origin: mk
        } = this.map.area, Gk = mk / zh + kk % this.columns, Qk = mk / zh + Math.floor(kk / this.columns);
        let hk = !1;
        for (let xk = 0; xk < this.layers; xk++) {
          var ck;
          const mk = null !== (ck = this.api.getChunkVersion(Gk, this.lowestLayer + xk, Qk)) && void 0 !== ck ? ck : 0;
          this.current[xk] = mk, hk ||= mk !== this.versions[kk * this.layers + xk]
        }
        return hk
      }
      repaintIfPainted(kk, mk) {
        const Gk = mk * this.columns + kk;
        kk < this.columns && mk < this.columns && 1 === this.painted[Gk] && this.versions.fill(NaN, Gk * this.layers, (Gk + 1) * this.layers)
      }
      storeHeights(kk, mk) {
        const {
          size: Gk
        } = this.map.area;
        let Qk = !1,
          hk = !1;
        for (let ck = 0; ck < this.ids.length; ck++) {
          const xk = ck % zh,
            Hk = Math.floor(ck / zh),
            Jk = (mk * zh + Hk) * Gk + kk * zh + xk,
            dk = 0 === this.ids[ck] ? Nh.f : this.tops[ck];
          this.heights[Jk] !== dk && (Qk ||= xk === zh - 1, hk ||= Hk === zh - 1, this.heights[Jk] = dk)
        }
        Qk && this.repaintIfPainted(kk + 1, mk), hk && this.repaintIfPainted(kk, mk + 1)
      }
      readEdgeHeights(kk, mk, Gk, Qk, hk) {
        const {
          origin: ck,
          size: xk,
          PG: Hk,
          LG: Jk
        } = this.map.area;
        this.api.readColumnTops(kk, mk, Gk, Qk, Hk, Jk, hk, this.edgeIds, this.edgeTops);
        const dk = Gk - kk;
        for (let Zk = 0; Zk < zh; Zk++) {
          const Gk = (mk - ck + Math.floor(Zk / dk)) * xk + kk - ck + Zk % dk;
          this.heights[Gk] = 0 === this.edgeIds[Zk] ? Nh.f : this.edgeTops[Zk]
        }
      }
      paint(kk, mk, Gk, Qk) {
        const {
          origin: hk,
          size: ck,
          PG: xk,
          LG: Hk
        } = this.map.area, Jk = mk * this.columns + kk, dk = 1 === this.stale[Jk];
        this.stale[Jk] = 0;
        const Zk = hk + kk * zh,
          jk = hk + mk * zh,
          Mk = ck - (kk + 1) * zh,
          {
            ids: nk,
            tops: ek,
            heights: Xk
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(dk && (this.context.clearRect(Mk, mk * zh, zh, zh), this.baked && this.context.drawImage(this.baked, Mk, mk * zh, zh, zh, Mk, mk * zh, zh, zh), nk.fill(0), this.storeHeights(kk, mk)));
        this.painted[Jk] = 1, this.api.readColumnTops(Zk, jk, Zk + zh, jk + zh, xk, Hk, Qk, nk, ek), this.storeHeights(kk, mk), this.plots.has(Jk - 1) || this.readEdgeHeights(Zk - 1, jk, Zk, jk + zh, Qk), this.plots.has(Jk - this.columns) || this.readEdgeHeights(Zk, jk - 1, Zk + zh, jk, Qk);
        const Uk = this.image.data;
        for (let gk = 0; gk < zh; gk++)
          for (let Qk = 0; Qk < zh; Qk++) {
            const hk = 4 * (gk * zh + zh - 1 - Qk),
              xk = nk[gk * zh + Qk];
            if (0 === xk) {
              Uk[hk + 3] = 0;
              continue
            }
            const Hk = kk * zh + Qk,
              Jk = mk * zh + gk;
            Gk.drawPixel(Uk, hk, xk, ek[gk * zh + Qk], Xk[(Jk - 1) * ck + Hk], Xk[Jk * ck + Hk - 1])
          }
        this.context.putImageData(this.image, Mk, mk * zh)
      }
    }
    const yh = 5 * Math.PI / 180,
      Fh = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class fh {
      constructor(kk) {
        this.onTerrainHost = kk, this.terrainHost = null, this.hM = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Fh
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = kk => {
          this.terrainHost = kk, this.onTerrainHost()
        }, this.mountWorld = kk => {
          var mk;
          this.hM = kk, this.written = {
            ...Fh
          }, null === (mk = this.worldResize) || void 0 === mk || mk.disconnect(), this.worldResize = null, kk && (this.worldResize = new ResizeObserver((kk => {
            let [mk] = kk;
            this.worldPx = {
              width: mk.contentRect.width,
              height: mk.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(kk))
        }, this.mountArrow = kk => {
          var mk;
          this.arrowTrack = kk, this.arrow = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".GreenvilleNavArrow")) && void 0 !== mk ? mk : null, this.written = {
            ...Fh
          }
        }, this.mountGoal = kk => {
          this.goalTrack = kk, kk && (kk.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(kk) {
        this.goal = kk, this.goalTrack && (this.goalTrack.hidden = null === kk), this.written.left = NaN
      }
      write(kk, mk, Gk, Qk, hk, ck, xk) {
        const {
          hM: Hk,
          arrowTrack: Jk,
          arrow: dk,
          written: Zk
        } = this;
        if (!Hk || !Jk || !dk) return;
        const jk = Math.abs(Math.atan2(Math.sin(Gk - Zk.heading), Math.cos(Gk - Zk.heading))),
          Mk = ck !== Zk.scale,
          {
            width: nk,
            height: ek
          } = this.worldPx,
          Xk = Mk || !(Math.hypot((Qk - Zk.left) * nk, (hk - Zk.top) * ek) < 1),
          Uk = Mk || !(Math.hypot(kk - Zk.u, mk - Zk.v) * Math.min(nk, ek) * ck < 1);
        Xk && (this.written.left = Qk, this.written.top = hk, Hk.style.transform = `translate(${100*Qk}%, ${100*hk}%) scale(${ck})`, this.writeGoal(Qk, hk, ck)), Uk && (this.written.u = kk, this.written.v = mk, Jk.style.transform = `translate(${100*kk}%, ${100*mk}%)`), (Mk || jk >= yh) && (dk.style.transform = `translate(-50%, -50%) scale(${1/ck}) rotate(${180+180*Gk/Math.PI}deg)`, this.written.heading = Gk), Mk && (Hk.style.setProperty("--greenville-map-unzoom", String(1 / ck)), Hk.style.setProperty("--greenville-map-fade", String(xk)), this.written.scale = ck)
      }
      writeGoal(kk, mk, Gk) {
        const {
          goal: Qk,
          goalTrack: hk
        } = this;
        if (!Qk || !hk) return;
        const ck = kk + Qk[0] * Gk - .5,
          xk = mk + Qk[1] * Gk - .5,
          Hk = Math.min(1, .4 / Math.max(Math.abs(ck), Math.abs(xk)));
        hk.style.transform = `translate(${100*(.5+ck*Hk)}%, ${100*(.5+xk*Hk)}%)`
      }
    }
    const rh = "greenvilleNavAddress",
      sh = "greenvilleNavPlots",
      kc = "greenvilleNavMarkers",
      mc = {
        kind: "outside"
      };
    class Gc {
      constructor(kk, mk, Gk, Qk) {
        this.map = kk, this.publishAddress = mk, this.publishPlots = Gk, this.publishMarkers = Qk, this.address = mc, this.addressKey = wh(mc), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Bh.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new fh(this.placeTerrain), this.fullMap = new fh(this.placeTerrain);
        const {
          origin: hk,
          size: ck
        } = kk.area;
        this.logLocalScale = Math.log(ck / 80), this.plots = {
          plots: (kk.city ? uQ() : []).map(((kk, mk) => {
            let {
              chunk: Gk,
              facing: Qk
            } = kk;
            return {
              plotId: mk + 1,
              chunkX: Gk[0] - hk / qQ.f.Nj,
              chunkZ: Gk[2] - hk / qQ.f.Nj,
              facing: Qk,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(kk) {
        this.terrain = new Ah(kk, this.map, this.plots.plots)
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
      setGoal(kk) {
        const {
          origin: mk,
          size: Gk
        } = this.map.area;
        this.minimap.setGoal(kk && [(mk + Gk - kk.x) / Gk, (kk.z - mk) / Gk])
      }
      fj(kk) {
        const mk = [...this.plots.plots];
        for (const [ck, xk, Hk] of "plotsAll" === kk[0] ? kk[1] : [kk[1]]) {
          const kk = mk[ck - 1];
          var Gk;
          if (kk.state === xk && kk.mine === Hk || (mk[ck - 1] = {
              ...kk,
              state: xk,
              mine: Hk
            }), kk.state !== xk) null === (Gk = this.terrain) || void 0 === Gk || Gk.forget(kk.chunkX, kk.chunkZ)
        }
        this.plots = {
          plots: mk,
          animate: "plotsOne" === kk[0]
        };
        const Qk = mk.find((kk => kk.mine)),
          hk = this.map.area.origin / qQ.f.Nj;
        this.homeGate = Qk ? function(kk, mk, Gk) {
          const Qk = kk[0] * oQ,
            hk = kk[2] * oQ,
            ck = oQ / 2 + .5;
          return "north" === mk ? [Qk + ck, hk - Gk] : [Qk + oQ - ck, hk + oQ + Gk]
        }([Qk.chunkX + hk, 0, Qk.chunkZ + hk], Qk.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(kk) {
        this.markers = kk.map((kk => {
          const [mk, Gk] = [this.toMapUnits(kk[2]), this.toMapUnits(kk[3])];
          return "mapPlace" === kk[0] ? {
            kind: "place",
            place: kk[1],
            x: mk,
            z: Gk
          } : {
            kind: "npc",
            face: null === kk[1] ? "npc" : `npc_${kk[1]}`,
            x: mk,
            z: Gk
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(kk) {
        kk !== this.fullMapOpen && (this.fullMapOpen = kk, this.fullMapZoom = Bh.i, this.placeTerrain())
      }
      setFullMapZoom(kk) {
        this.fullMapZoom = kk
      }
      frame(kk, mk, Gk) {
        if (!mk) return;
        const Qk = Math.floor(mk[0]),
          hk = Math.floor(mk[1]),
          ck = Math.floor(mk[2]),
          {
            origin: xk,
            size: Hk
          } = this.map.area;
        if (Qk !== this.block.x || hk !== this.block.y || ck !== this.block.z) {
          Qk === this.block.x && ck === this.block.z || (this.terrain.focusOn(Qk, ck), this.address = ah(Qk, ck, kk.cameraHeading, this.address)), this.block = {
            x: Qk,
            y: hk,
            z: ck
          };
          const mk = this.map.city && (Jk = this.address, dk = hk, Zk = this.inSewers, !(dk >= (Zk ? -1 : -3)) && ("street" === Jk.kind || "junction" === Jk.kind || "tile" === Jk.kind && !Oh.has(Jk.district))),
            Gk = wh(this.address);
          Gk === this.addressKey && mk === this.inSewers || (this.addressKey = Gk, this.inSewers = mk, this.publishAddress(this.address))
        }
        var Jk, dk, Zk;
        const jk = performance.now(),
          Mk = function(kk, mk, Gk, Qk) {
            return !kk || Qk || "tile" === mk.kind && "quarry" === mk.district ? 1 : Gk || "plot" !== mk.kind && "tile" !== mk.kind ? 0 : 1
          }(this.map.city, this.address, Gk, this.inSewers);
        if (this.zoom !== Mk) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const kk = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(jk - this.lastFrameMs) / 150);
          this.zoom += (Mk - this.zoom) * (Number.isNaN(kk) ? 1 : kk), Math.abs(Mk - this.zoom) < .002 && (this.zoom = Mk)
        }
        this.lastFrameMs = jk;
        const nk = (xk + Hk - mk[0]) / Hk,
          ek = (mk[2] - xk) / Hk,
          Xk = kk.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: kk,
            x: mk,
            y: Gk
          } = this.fullMapZoom;
          this.fullMap.write(nk, ek, Xk, mk, Gk, kk, 0)
        } else if (this.isMapShown()) {
          const kk = Math.exp(this.zoom * this.logLocalScale),
            mk = nk + (.5 - nk) * this.zoom - nk * kk,
            Gk = ek + (.5 - ek) * this.zoom - ek * kk;
          this.minimap.write(nk, ek, Xk, mk, Gk, kk, this.zoom)
        }
      }
      toMapUnits(kk) {
        return (kk - this.map.area.origin) / qQ.f.Nj
      }
    }
    const Qc = iQ / qQ.f.Nj,
      hc = `matrix(-1 0 0 1 ${Qc} 0)`,
      cc = .08,
      xc = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Hc = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Jc = {
        quarry: DQ.mining,
        industry: DQ.demolition,
        market: DQ.market,
        lumberMill: DQ.woodcutting,
        farm: DQ.farming,
        dealership: "Light Blue Car"
      },
      dc = {
        drillBay: DQ.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: DQ.demolition,
        farmField: DQ.farming,
        woods: DQ.woodcutting
      },
      Zc = TQ.flatMap(((kk, mk) => kk.map(((kk, Gk) => ({
        tile: kk,
        x: 1 + 3 * Gk,
        z: 1 + 3 * mk
      }))))),
      jc = Zc.flatMap((kk => {
        let {
          tile: mk,
          x: Gk,
          z: Qk
        } = kk;
        return "residential" === mk.kind ? [] : [{
          tile: mk,
          x: Gk,
          z: Qk
        }]
      })),
      Mc = Zc.flatMap((kk => {
        let {
          tile: mk,
          x: Gk,
          z: Qk
        } = kk;
        return "residential" === mk.kind ? [{
          name: mk.name,
          x: Gk,
          z: Qk
        }] : []
      })),
      nc = [...Th.eastWest, ...Th.northSouth],
      ec = {
        "--greenville-sewers-fog": 32 / (2 * iQ) * 100 + "%"
      },
      Xc = {
        "--greenville-map-tile": 2 / Qc * 100 + "cqw"
      };

    function Uc(kk, mk) {
      return {
        left: (Qc - kk) / Qc * 100 + "%",
        top: mk / Qc * 100 + "%"
      }
    }

    function gc(kk) {
      let {
        axis: mk,
        line: Gk
      } = kk;
      const Qk = .3,
        hk = 3 * Gk + Qk,
        ck = Qc - .6;
      return "eastWest" === mk ? {
        x: Qk,
        y: hk,
        width: ck,
        height: .4
      } : {
        x: hk,
        y: Qk,
        width: .4,
        height: ck
      }
    }

    function lc(kk) {
      let {
        controller: mk,
        full: Gk = !1
      } = kk;
      const Qk = Gk ? mk.fullMap : mk.minimap;
      (0, lk.k)(sh, null), (0, lk.k)(rh, null);
      const hk = mk.isInSewers(),
        {
          plots: ck,
          animate: xk
        } = mk.getPlots(),
        {
          city: Hk
        } = mk.map;
      return (0, Ck.jsxs)("div", {
        className: ek()("GreenvilleNavMap", {
          Full: Gk,
          Sewers: hk
        }),
        style: Gk ? Xc : void 0,
        children: [(0, Ck.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Qk.mountWorld,
          children: (0, Ck.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Hk && (0, Ck.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Qc} ${Qc}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Ck.jsxs)("g", {
                transform: hc,
                children: [(0, Ck.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Qc,
                  height: Qc
                }), nc.map((kk => (0, Ck.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...gc(kk)
                }, kk.name))), jc.map((kk => {
                  let {
                    tile: mk,
                    x: Gk,
                    z: Qk
                  } = kk;
                  return (0, Ck.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": mk.district,
                    x: Gk,
                    y: Qk,
                    width: 2,
                    height: 2
                  }, mk.district)
                })), ck.map((kk => (0, Ck.jsx)(Cc, {
                  plot: kk,
                  animate: xk
                }, kk.plotId)))]
              })
            }), (0, Ck.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Qk.mountTerrain
            }), Hk && (0, Ck.jsxs)(Ck.Fragment, {
              children: [(0, Ck.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Qc} ${Qc}`,
                preserveAspectRatio: "none",
                children: (0, Ck.jsx)("g", {
                  transform: hc,
                  children: ck.map((kk => (0, Ck.jsx)("rect", {
                    className: ek()("GreenvilleNavLot", {
                      Vacant: "vacant" === kk.state,
                      Loading: "loading" === kk.state,
                      Mine: kk.mine
                    }),
                    x: kk.chunkX + cc,
                    y: kk.chunkZ + cc,
                    width: .84,
                    height: .84
                  }, kk.plotId)))
                })
              }), hk && (0, Ck.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: bh,
                alt: "",
                draggable: !1
              }), jc.map((kk => {
                let {
                  tile: mk,
                  x: Gk,
                  z: Qk
                } = kk;
                const hk = Jc[mk.district];
                return hk && (0, Ck.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Uc(Gk + 1, Qk + 1),
                  children: (0, Ck.jsx)(Uk.b, {
                    itemName: hk,
                    amount: 0
                  })
                }, mk.district)
              })), Gk && (0, Ck.jsx)(pc, {}), (0, Ck.jsx)(qc, {
                controller: mk
              })]
            }), (0, Ck.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Qk.mountArrow,
              children: [hk && (0, Ck.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: ec
              }), (0, Ck.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Ck.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Ck.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), ck.map((kk => kk.mine && (0, Ck.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Uc(kk.chunkX + .5, kk.chunkZ + ("north" === kk.facing ? 0 : 1)),
              children: (0, Ck.jsx)(om.c, {
                name: "house"
              })
            }, kk.plotId)))]
          })
        }), !Gk && (0, Ck.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: mk.minimap.mountGoal,
          children: (0, Ck.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Ck.jsx)(om.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function pc() {
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [jc.map((kk => {
          let {
            tile: mk,
            x: Gk,
            z: Qk
          } = kk;
          return (0, Ck.jsx)("span", {
            className: ek()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: mk.district in Jc
            }),
            style: Uc(Gk + 1, Qk + 1),
            children: vQ[mk.district]
          }, mk.district)
        })), Mc.map((kk => {
          let {
            name: mk,
            x: Gk,
            z: Qk
          } = kk;
          return (0, Ck.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Uc(Gk + 1, Qk + 1),
            children: mk
          }, mk)
        }))]
      })
    }

    function qc(kk) {
      let {
        controller: mk
      } = kk;
      return (0, lk.k)(kc, null), (0, Ck.jsx)(Ck.Fragment, {
        children: mk.getMarkers().map(((kk, mk) => (0, Ck.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Uc(kk.x, kk.z),
          children: ["npc" === kk.kind && (0, Ck.jsx)(th.c, {
            icon: kk.face
          }), "place" === kk.kind && (0, Ck.jsx)(Uk.b, {
            itemName: dc[kk.place],
            amount: 0
          })]
        }, mk)))
      })
    }
    const Cc = (0, hk.memo)((function(kk) {
      let {
        plot: mk,
        animate: Gk
      } = kk;
      const Qk = (0, hk.useRef)(null),
        ck = (0, hk.useRef)(mk.state),
        xk = (0, hk.useRef)(null);
      return (0, hk.useLayoutEffect)((() => {
        var kk;
        const hk = ck.current;
        ck.current = mk.state, hk !== mk.state && (null === (kk = xk.current) || void 0 === kk || kk.cancel(), Gk && !(0, Zk.c)() && ("built" === mk.state ? xk.current = Qk.current.animate(xc, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === mk.state && (xk.current = Qk.current.animate(Hc, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [mk.state]), (0, hk.useEffect)((() => () => {
        var kk;
        null === (kk = xk.current) || void 0 === kk || kk.cancel()
      }), []), (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: mk.chunkX + cc,
          y: mk.chunkZ + cc,
          width: .84,
          height: .84
        }), (0, Ck.jsx)("rect", {
          ref: Qk,
          className: ek()("GreenvilleNavPlotRoof", {
            Loading: "loading" === mk.state,
            Built: "built" === mk.state,
            Mine: mk.mine
          }),
          x: mk.chunkX + cc,
          y: mk.chunkZ + cc,
          width: .84,
          height: .84
        })]
      })
    }));

    function oc(kk) {
      let {
        controller: mk,
        nav: Gk
      } = kk;
      const Qk = (0, lk.k)(Ch, mk.getView()),
        {
          t: ck
        } = (0, ak.F)(),
        xk = (0, hk.useRef)(null);
      return (0, Ck.jsx)(um, {
        open: Qk.open,
        onDismiss: mk.dismiss,
        title: ck("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Ck.jsxs)("div", {
          ref: xk,
          className: "GreenvilleMapFrame",
          children: [(0, Ck.jsx)(lc, {
            controller: Gk,
            full: !0
          }), (0, Ck.jsx)(Rc, {
            frame: xk,
            nav: Gk
          })]
        })
      })
    }

    function Rc(kk) {
      let {
        frame: mk,
        nav: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)(), ck = (0, Lh.c)(mk, !0, "", 1);
      return (0, hk.useEffect)((() => {
        Gk.setFullMapZoom(ck.view)
      }), [Gk, ck.view]), (0, Ck.jsx)(Ph.c, {
        zoom: ck,
        zoomInLabel: Qk("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Qk("greenvilleGame:mapZoomOut")
      })
    }
    var Pc = Gk(1931);

    function Lc(kk) {
      let {
        controller: mk,
        onOpen: Gk
      } = kk;
      const [Qk, ck] = (0, hk.useState)((() => mk.isMapShown()));
      (0, lk.h)(rh, (() => {
        ck(mk.isMapShown())
      }));
      const xk = (0, gk.e)(),
        {
          isTouchScreen: Hk
        } = (0, uk.o)(["isTouchScreen"]),
        {
          t: Jk
        } = (0, ak.F)(),
        [dk, Zk] = (0, hk.useState)(null);
      return function(kk) {
        (0, hk.useLayoutEffect)((() => {
          if (!kk) return;
          const mk = kk.closest(".GreenvilleHudColumnStack"),
            Gk = new ResizeObserver((() => {
              kk.offsetWidth > 0 && mk.style.setProperty("--greenville-map-width", `${kk.offsetWidth}px`)
            }));
          return Gk.observe(kk), () => {
            Gk.disconnect()
          }
        }), [kk])
      }(dk), (0, Ck.jsx)("div", {
        className: ek()("GreenvilleNavRoom", {
          Hidden: xk || !Qk
        }),
        children: (0, Ck.jsxs)(Qm.c, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Zk,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Jk("greenvilleGame:map"),
          ...(0, Pc.f)(Gk, "pointerup"),
          onMouseDown: kk => {
            kk.preventDefault()
          },
          children: [(0, Ck.jsx)(lc, {
            controller: mk
          }), (0, Ck.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Hk && (0, Ck.jsx)(om.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Hk && (0, Ck.jsx)(Dk.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ic = Gk.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ic = Gk.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Tc = {
        area: Yh,
        imageUrl: ic,
        city: !0
      },
      vc = {
        area: Kh,
        imageUrl: Ic,
        city: !1
      };

    function Sc(kk) {
      return kk >= 75 ? "face-smile" : kk >= 50 ? "face-diagonal-mouth" : kk >= 25 ? "face-worried" : "face-dizzy"
    }

    function uc(kk) {
      const mk = Math.round(kk);
      return `${mk>0?"+":""}${mk}%`
    }

    function Dc(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(MQ, null);
      const Gk = mk.getMood();
      return Gk ? (0, Ck.jsx)(Xk.g, {
        placement: "statBars",
        children: (0, Ck.jsx)(ac, {
          mood: Gk
        })
      }) : null
    }

    function ac(kk) {
      let {
        mood: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)(), Qk = function(kk) {
        const [, mk] = (0, hk.useState)(0);
        return (0, hk.useEffect)((() => {
          const Gk = kk - performance.now();
          if (Gk <= 0) return;
          const Qk = window.setTimeout((() => {
            mk((kk => kk + 1))
          }), Gk);
          return () => {
            window.clearTimeout(Qk)
          }
        }), [kk]), kk > performance.now()
      }(mk.restedEndsAt), {
        energy: ck,
        breakEvenEnergy: xk,
        luckPercent: Hk
      } = mk, Jk = null !== Hk && void 0 !== Hk ? Hk : mk.earningsPercent;
      return (0, Ck.jsxs)("div", {
        className: ek()("GreenvilleMoodChip", {
          Exhausted: ck < 25,
          Rested: Qk,
          Tired: !Qk && ck < xk && ck >= 25,
          Drained: !Qk && ck < 25
        }),
        role: "img",
        "aria-label": Gk("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(ck)
        }),
        children: [(0, Ck.jsx)(om.c, {
          name: Sc(ck),
          className: "GreenvilleMoodChipFace"
        }), Qk && (0, Ck.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Gk("greenvilleGame:moodRestedGlyph")
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${xk}%`
          },
          children: [(0, Ck.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Ck.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,ck))/100})`
              }
            })
          }), (0, Ck.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Hk && (0, Ck.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Ck.jsx)(Uk.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Ck.jsxs)("span", {
          className: ek()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Jk) > 0,
            Negative: Math.round(Jk) < 0
          }),
          children: [null !== Hk && (0, Ck.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Gk("greenvilleGame:luck")
          }), uc(Jk)]
        }), mk.adBoosted && (0, Ck.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Ck.jsx)(om.c, {
            name: "bolt"
          })
        })]
      })
    }

    function wc(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(jQ, null);
      const Gk = mk.getPlace();
      return "hudHome" !== (null === Gk || void 0 === Gk ? void 0 : Gk.kind) || null === Gk.runStartedAt ? null : (0, Ck.jsx)(Xk.g, {
        placement: "topCentre",
        children: (0, Ck.jsx)(Ec, {
          startedAt: Gk.runStartedAt
        })
      })
    }

    function Ec(kk) {
      let {
        startedAt: mk
      } = kk;
      const Gk = Math.max(0, Math.floor(-(0, kh.d)(mk)));
      return (0, Ck.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Ck.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Gk / 60), ":", String(Gk % 60).padStart(2, "0")]
        })
      })
    }
    const Yc = "greenvilleSmugglerView",
      Oc = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Kc extends lm {
      constructor(kk, mk, Gk, Qk) {
        super(Oc, kk, mk), this.onBought = Qk, this.purchases = void 0, this.day = 0, this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.buy = kk => {
          const mk = this.getView();
          mk.open && this.purchases.isEmpty() && !mk.soldOutSlots.includes(kk) && this.purchases.push([this.day, kk])
        }, this.purchases = new Um(((kk, mk) => {
          let [Qk, hk] = kk;
          Gk(Qk, hk, mk)
        }), (() => {}))
      }
      fj(kk) {
        if ("close" === kk[0]) return void this.close();
        const [mk, Gk, Qk, hk, ck, xk] = kk;
        null !== xk && this.purchases.takeAnswer(xk[0]);
        const Hk = this.getView();
        if ("update" === mk && !Hk.open) return;
        this.day = Gk;
        const Jk = Qk.findIndex(((kk, mk) => !ck.includes(mk)));
        let dk = "update" === mk ? Hk : Oc;
        if (null !== xk) {
          const [, kk, mk] = xk;
          dk = {
            statusKey: null === kk ? mk : "greenvilleGame:smugglerBought",
            boughtSlot: kk
          }
        }
        const Zk = {
          open: !0,
          deals: Qk,
          soldOutSlots: ck,
          selected: Hk.open ? Hk.selected : Math.max(0, Jk),
          rotatesAtMs: Date.now() + hk,
          statusKey: dk.statusKey,
          boughtSlot: dk.boughtSlot
        };
        "open" === mk ? this.show(Zk) : this.set(Zk), null !== xk && null !== xk[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var bc = Gk(65836);
    const tc = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Bc(kk) {
      let {
        deal: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)(), [Qk, hk] = mk;
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(Tm, {
          item: Qk
        }), hk > 1 && ` ${Gk("greenvilleGame:smugglerAmount",{amount:hk})}`]
      })
    }

    function Nc(kk, mk) {
      return kk.boughtSlot === mk ? "bought" : kk.soldOutSlots.includes(mk) ? "soldOut" : "forSale"
    }

    function Wc(kk) {
      let [, , mk, Gk] = kk;
      return mk < Gk
    }

    function Vc(kk) {
      let {
        state: mk,
        deal: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: ["bought" === mk && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Qk("greenvilleGame:smugglerJustBought")
        }), "soldOut" === mk && (0, Ck.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Qk("greenvilleGame:smugglerSoldOut")
        }), "forSale" === mk && Wc(Gk) && (0, Ck.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Ck.jsx)(om.c, {
            name: "cloud-fog"
          }), Qk("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const zc = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Ac(kk) {
      let {
        view: mk,
        gold: Gk,
        controller: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), ck = mk.selected, xk = mk.deals[ck], [Hk, , Jk, dk] = xk, Zk = Nc(mk, ck), jk = Jk > Gk;
      return (0, Ck.jsxs)(Em, {
        icon: (0, Ck.jsx)(Sm, {
          item: Hk
        }),
        name: (0, Ck.jsx)(Bc, {
          deal: xk
        }),
        badges: (0, Ck.jsx)(Vc, {
          state: Zk,
          deal: xk
        }),
        children: [(0, Ck.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ck.jsxs)("div", {
            children: [(0, Ck.jsx)("dt", {
              children: hk("greenvilleGame:smugglerPrice")
            }), (0, Ck.jsx)("dd", {
              children: (0, Ck.jsx)(hG, {
                amount: Jk,
                fullAmount: "forSale" === Zk ? dk : Jk,
                held: "forSale" === Zk ? Gk : void 0
              })
            })]
          })
        }), (0, Ck.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Zk && jk && (0, Ck.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: hk("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Ck.jsx)(Rm.k, {
            disabled: "forSale" !== Zk || jk,
            onClick: () => {
              Qk.buy(ck)
            },
            children: hk(zc[Zk])
          })]
        })]
      })
    }

    function yc(kk) {
      var mk;
      let {
        controller: Gk
      } = kk;
      const Qk = (0, lk.k)(Yc, Gk.getView()),
        hk = Hm(),
        {
          t: ck
        } = (0, ak.F)(),
        xk = (0, bc.e)(tc, Qk.rotatesAtMs, Qk.open);
      return 0 === Qk.deals.length ? null : (0, Ck.jsxs)(um, {
        open: Qk.open,
        onDismiss: Gk.dismiss,
        title: ck("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Ck.jsx)(xG, {
          children: (0, Ck.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: xk
          })
        }),
        status: {
          speaker: ck("greenvilleGame:smugglerName"),
          line: ck(null !== (mk = Qk.statusKey) && void 0 !== mk ? mk : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Ck.jsx)(am, {
          roomy: !0,
          children: Qk.deals.map(((kk, mk) => {
            const [ck, , xk] = kk, Hk = Nc(Qk, mk);
            return (0, Ck.jsxs)(wm, {
              icon: (0, Ck.jsx)(Sm, {
                item: ck
              }),
              name: (0, Ck.jsx)(Bc, {
                deal: kk
              }),
              selected: mk === Qk.selected,
              locked: "soldOut" === Hk,
              className: ek()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Hk
              }),
              onSelect: () => {
                Gk.select(mk)
              },
              children: [(0, Ck.jsx)(Vc, {
                state: Hk,
                deal: kk
              }), (0, Ck.jsx)(hG, {
                amount: xk,
                held: "forSale" === Hk ? hk : void 0,
                inTile: !0
              })]
            }, mk)
          }))
        }), (0, Ck.jsx)(Ac, {
          view: Qk,
          gold: hk,
          controller: Gk
        })]
      })
    }
    var Fc = Gk(13034);
    const fc = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      rc = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function sc(kk) {
      return kk ? `${kk.number}|${kk.street.name}` : ""
    }

    function kx(kk) {
      let {
        address: mk,
        large: Gk,
        rootRef: Qk
      } = kk;
      const ck = function(kk) {
          switch (kk.kind) {
            case "junction":
              return [{
                street: kk.along,
                number: null
              }, {
                street: kk.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: kk.street,
                number: kk.number
              }, null];
            case "street":
              return [{
                street: kk.street,
                number: kk.block
              }, null]
          }
        }(mk),
        xk = Gk && "plot" === mk.kind ? mk.neighbourhood : null,
        Hk = (0, hk.useRef)(null),
        Jk = (0, hk.useRef)(null),
        dk = (0, hk.useRef)(ck),
        jk = (0, hk.useRef)({
          large: Gk,
          top: 0,
          height: 0
        }),
        Mk = (0, hk.useRef)([]),
        nk = (0, hk.useRef)(null);
      (0, hk.useLayoutEffect)((() => {
        const kk = dk.current;
        if (dk.current = ck, (0, Zk.c)()) return;
        const mk = [];
        if (sc(kk[0]) !== sc(ck[0]) && mk.push(Hk.current.animate(fc, {
            duration: 180,
            easing: "ease-out"
          })), ck[1] && !kk[1] && mk.push(Jk.current.animate(rc, {
            duration: 220,
            easing: "ease-out"
          })), mk.length > 0) {
          for (const kk of Mk.current) kk.cancel();
          Mk.current = mk
        }
      }), [sc(ck[0]), sc(ck[1])]), (0, hk.useLayoutEffect)((() => {
        var kk;
        const mk = Qk.current,
          hk = jk.current;
        jk.current = {
          large: Gk,
          top: mk.offsetTop,
          height: mk.offsetHeight
        }, hk.large === Gk || 0 === hk.height || 0 === mk.offsetHeight || (0, Zk.c)() || (null === (kk = nk.current) || void 0 === kk || kk.cancel(), nk.current = mk.animate([{
          transform: `translateY(${hk.top-mk.offsetTop}px) scale(${hk.height/mk.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Gk, xk, sc(ck[0]), sc(ck[1])]), (0, hk.useEffect)((() => {
        const kk = Qk.current,
          mk = new ResizeObserver((() => {
            jk.current = {
              ...jk.current,
              top: kk.offsetTop,
              height: kk.offsetHeight
            }
          }));
        return mk.observe(kk.parentElement), () => {
          var kk;
          mk.disconnect();
          for (const mk of Mk.current) mk.cancel();
          null === (kk = nk.current) || void 0 === kk || kk.cancel()
        }
      }), [Qk]);
      const [Xk, Uk] = ck;
      return (0, Ck.jsxs)("div", {
        ref: Qk,
        className: ek()("GreenvilleNavSign", {
          Large: Gk
        }),
        children: [(0, Ck.jsxs)(Qm.c, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== xk && (0, Ck.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: xk
          }), (0, Ck.jsx)(mx, {
            blade: Xk,
            textRef: Hk
          })]
        }), Uk && (0, Ck.jsx)(Qm.c, {
          level: 3,
          ref: Jk,
          className: "GreenvilleNavBlade",
          children: (0, Ck.jsx)(mx, {
            blade: Uk
          })
        })]
      })
    }

    function mx(kk) {
      let {
        blade: mk,
        textRef: Gk
      } = kk;
      return (0, Ck.jsxs)("span", {
        ref: Gk,
        className: "GreenvilleNavBladeText",
        children: [null !== mk.number && (0, Ck.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: mk.number
        }), (0, Ck.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [mk.street.shortName, " ", (0, Ck.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: mk.street.suffix
          })]
        })]
      })
    }
    const Gx = "4rem",
      Qx = `translateY(${Gx}) scale(1.4)`,
      hx = [{
        transform: Qx,
        opacity: 0
      }, {
        transform: Qx,
        opacity: 1,
        offset: .12
      }, {
        transform: Qx,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      cx = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function xx(kk) {
      var mk;
      let {
        controller: Gk,
        nav: Qk
      } = kk;
      (0, lk.k)(jQ, null), (0, lk.k)(rh, null);
      const {
        t: ck
      } = (0, ak.F)(), xk = (0, gk.e)(), Hk = (0, hk.useRef)(null), Jk = (0, hk.useRef)(null), dk = (0, hk.useRef)(null), jk = (0, hk.useRef)(null), Mk = (0, hk.useRef)(null), nk = (0, hk.useRef)(null), ek = (0, QG.l)("hiddenPlayerNames"), [Uk, pk] = (0, hk.useState)(null), {
        top: qk,
        bottom: Rk,
        belowToasts: Pk
      } = (0, Fc.O)(Uk, Uk, !1, !0), Lk = Gk.getPlace(), ik = Qk.getAddress(), Ik = Qk.isInSewers(), Tk = Lk && function(kk, mk, Gk, Qk, hk) {
        if (Qk) return {
          key: "sewers",
          name: kk("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (mk.kind) {
          case "hudTown":
            return "city" !== mk.place ? {
              key: mk.place,
              name: kk(`greenvilleGame:${mk.place}`),
              eyebrow: null
            } : "tile" === Gk.kind ? {
              key: `place|${vQ[Gk.district]}`,
              name: vQ[Gk.district],
              eyebrow: null
            } : "outside" === Gk.kind ? {
              key: "city|outside",
              name: kk("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Gk = wQ(kk, mk.place);
            return {
              key: `place|${Gk}`,
              name: Gk,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Gk = mk.isOwner ? kk("greenvilleGame:placeYourHouse") : kk("greenvilleGame:homePlayersHouse", {
                player: (0, pQ.f)(mk.ownerName, hk)
              }),
              Qk = `home|${mk.ownerName}|${mk.houseName}`;
            return null === mk.houseName ? {
              key: Qk,
              name: Gk,
              eyebrow: null
            } : {
              key: Qk,
              name: mk.houseName,
              eyebrow: Gk
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: kk("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(ck, Lk, ik, Ik, ek), vk = Tk ? Tk.key : null;
      (0, hk.useLayoutEffect)((() => {
        var kk, mk, Gk, Qk;
        if (null === vk) return null === (Gk = jk.current) || void 0 === Gk || Gk.cancel(), void(null === (Qk = Mk.current) || void 0 === Qk || Qk.cancel());
        if (Hk.current === vk) return;
        if (Hk.current = vk, xk) return;
        const hk = (0, Zk.c)();
        null === (kk = jk.current) || void 0 === kk || kk.cancel(), jk.current = Jk.current.animate(hk ? cx : hx, {
          duration: hk ? 400 : 2200
        }), null === (mk = Mk.current) || void 0 === mk || mk.cancel(), !hk && dk.current && (Mk.current = dk.current.animate(function(kk) {
          const mk = `0 calc(${Gx} + ${(1.4-1)*kk}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: mk,
            offset: .12
          }, {
            translate: mk,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Jk.current.offsetHeight), {
          duration: 2200
        }))
      }), [vk]), (0, hk.useLayoutEffect)((() => () => {
        var kk, mk;
        null === (kk = jk.current) || void 0 === kk || kk.cancel(), null === (mk = Mk.current) || void 0 === mk || mk.cancel(), Xk.o.set(null)
      }), []);
      const Sk = Uk && Rk;
      if ((0, hk.useLayoutEffect)((() => {
          Xk.o.set(Sk)
        }), [Sk]), !Lk) return null;
      let uk = "outside" === ik.kind || Ik ? null : ik;
      return !Tk || "plot" !== ik.kind && "tile" !== ik.kind ? Tk && uk && (null === (mk = nk.current) || void 0 === mk ? void 0 : mk.key) === Tk.key && (uk = nk.current.address) : nk.current = {
        key: Tk.key,
        address: ik
      }, (0, Ck.jsxs)("div", {
        ref: pk,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === qk ? void 0 : `${qk}px`,
          "--greenville-toasts-clearance": null === Pk ? void 0 : `${Pk}px`
        },
        children: [Tk && (0, Ck.jsx)(Hx, {
          title: Tk,
          tagRef: Jk,
          job: Ik || "hudJob" !== Lk.kind ? null : Lk,
          home: Ik || "hudHome" !== Lk.kind ? null : Lk,
          sewers: Ik
        }), uk && (0, Ck.jsx)(kx, {
          address: uk,
          large: !Tk,
          rootRef: dk
        })]
      })
    }

    function Hx(kk) {
      let {
        title: mk,
        tagRef: Gk,
        job: Qk,
        home: hk,
        sewers: ck
      } = kk;
      return (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        ref: Gk,
        className: ek()("GreenvillePlaceTag", {
          Sewers: ck
        }),
        role: "status",
        children: [null !== mk.eyebrow && (0, Ck.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: mk.eyebrow
        }), (0, Ck.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: mk.name
        }), Qk && (0, Ck.jsx)(Jx, {
          job: Qk
        }), hk && (0, Ck.jsx)(Zx, {
          home: hk
        })]
      })
    }

    function Jx(kk) {
      let {
        job: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)(), {
        level: Qk,
        expInto: hk,
        expNeeded: ck
      } = mk, xk = 0 === ck;
      return (0, Ck.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Ck.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Ck.jsx)(Uk.b, {
            itemName: DQ[mk.job],
            amount: 0
          })
        }), (0, Ck.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Gk("greenvilleGame:levelShort", {
            level: Qk
          })
        }), (0, Ck.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": xk ? 100 : Math.round(hk / ck * 100),
          children: (0, Ck.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${xk?1:Math.min(1,hk/ck)})`
            }
          })
        }), !xk && (0, Ck.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, mm.f)(hk), "/", (0, mm.f)(ck)]
        }), xk && (0, Ck.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Gk("greenvilleGame:levelMax")
        }), null !== mk.status && (0, Ck.jsx)(dx, {
          status: mk.status
        })]
      })
    }

    function dx(kk) {
      let {
        status: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      switch (mk.kind) {
        case "hudTier":
          return (0, Ck.jsxs)("span", {
            className: ek()("GreenvillePlaceChip", {
              Locked: mk.locked
            }),
            children: [mk.locked && (0, Ck.jsx)(om.c, {
              name: "lock"
            }), Gk(`greenvilleGame:${mk.tierKey}`)]
          });
        case "hudBay":
          return (0, Ck.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Gk("greenvilleGame:demolitionBayObject", {
              material: Gk(`greenvilleGame:${mk.materialKey}`),
              object: Gk(`greenvilleGame:${mk.objectKey}`)
            }), (0, Ck.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Ck.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${mk.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Ck.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Gk("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Ck.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Gk("greenvilleGame:farmGoldenChance", {
              percent: mk.goldenPercent
            })
          })
      }
    }

    function Zx(kk) {
      let {
        home: mk
      } = kk;
      const {
        t: Gk
      } = (0, ak.F)();
      return mk.pvp || mk.parkour || !mk.visitorsAllowed ? (0, Ck.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [mk.pvp && (0, Ck.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Gk("greenvilleGame:houseChipPvp")
        }), mk.parkour && (0, Ck.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Gk("greenvilleGame:houseChipParkour")
        }), !mk.visitorsAllowed && (0, Ck.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Ck.jsx)(om.c, {
            name: "lock"
          }), Gk("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const jx = "greenvilleTutorialView",
      Mx = "target",
      nx = "home",
      ex = em.c + 1e4,
      Xx = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Ux(kk) {
      return null === kk ? "" : "jobs" === kk.kind ? kk.kind : `${kk.owner}|${kk.lineKey}|${kk.action}`
    }
    class gx {
      constructor(kk, mk, Gk, Qk, hk) {
        this.markers = kk, this.Ij = mk, this.send = Gk, this.celebrate = Qk, this.nav = hk, this.view = Xx, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = kk => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: kk
          })
        }, this.skip = kk => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: kk
          })
        }, this.Ue = kk => {
          const mk = this.view.picker;
          null === mk || mk.movingIn || kk === this.getLatestHouse() || (this.tries.push(kk), this.set({
            ...this.view,
            picker: {
              ...mk,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const kk = this.view.picker;
          null === kk || kk.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ex), this.set({
            ...this.view,
            picker: {
              ...kk,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const kk = this.view.picker;
          null !== kk && this.set({
            ...this.view,
            picker: {
              ...kk,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const kk = this.view.picker;
          null !== kk && void 0 !== kk && kk.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...kk,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Um(((kk, mk) => {
          Gk({
            tutorialAction: "try",
            tutorialHouse: kk,
            greenvilleHouseTryRequestId: mk
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      fj(kk) {
        switch (kk[0]) {
          case "tutCard": {
            const [, mk, Gk, Qk, hk, ck, xk, Hk, Jk] = kk;
            this.setCard({
              kind: "step",
              owner: mk,
              lineKey: Gk,
              byDevice: Qk,
              count: hk,
              goal: ck,
              action: xk,
              target: Hk && {
                x: Hk[0],
                y: Hk[1],
                z: Hk[2],
                labelKey: Hk[3]
              },
              skippable: Jk
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: kk[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var mk;
            const [, Gk, Qk, hk] = kk, ck = this.view.picker;
            null !== hk && this.tries.takeAnswer(hk), this.confirmedHouse = Qk, this.set({
              ...this.view,
              picker: {
                houses: Gk.map((kk => {
                  let [mk, Gk, Qk] = kk;
                  return {
                    schemName: mk,
                    icon: Gk,
                    titleKey: Qk
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (mk = null === ck || void 0 === ck ? void 0 : ck.movingIn) && void 0 !== mk && mk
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
            this.celebrate(kk[1], kk[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: kk[1]
            })
        }
      }
      getTarget() {
        const kk = this.view.card;
        return "step" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const kk = this.nav.getHomeGate(),
          mk = this.getTarget();
        return null === kk || mk && Math.hypot(mk.x - kk[0], mk.z - kk[1]) < 12 ? null : kk
      }
      frame(kk, mk) {
        if (this.markers.setRender(kk), !this.markers.hasMarkers()) return;
        const Gk = this.getTarget();
        Gk && this.markers.update(Mx, Gk.x, Gk.y + 1, Gk.z, mk);
        const Qk = mk && this.getShownHome();
        Qk && this.markers.update(nx, Qk[0], 2, Qk[1], mk)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(kk) {
        Ux(kk) !== Ux(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: kk
        });
        const mk = this.getTarget();
        this.nav.setGoal(mk && {
          x: mk.x,
          z: mk.z
        })
      }
      set(kk) {
        this.view = kk, this.Ij(kk)
      }
      press(kk) {
        const mk = JSON.stringify(kk);
        this.pressed.has(mk) || (this.pressed.set(mk, setTimeout((() => {
          this.pressed.delete(mk)
        }), 3e3)), this.send(kk))
      }
      forgetPresses() {
        for (const kk of this.pressed.values()) clearTimeout(kk);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var kk;
        return null !== (kk = this.tries.getPending().at(-1)) && void 0 !== kk ? kk : this.confirmedHouse
      }
    }
    const lx = "GreenvilleHousePickerTitle";

    function px() {}

    function qx(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(jx, null);
      const Gk = mk.getView().picker;
      return (0, Ck.jsx)(Im.b, {
        show: null !== Gk,
        forcePointerUnlock: null !== Gk,
        close: px,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Gk && (0, Ck.jsx)(Cx, {
          picker: Gk,
          controller: mk
        })
      })
    }

    function Cx(kk) {
      let {
        picker: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Qm.c, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": lx,
        children: [(0, Ck.jsx)("h2", {
          id: lx,
          className: "GreenvilleHousePickerTitle",
          children: Qk("greenvilleGame:tutPickerTitle")
        }), (0, Ck.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: mk.houses.map((kk => {
            let {
              schemName: hk,
              icon: ck,
              titleKey: xk
            } = kk;
            const Hk = hk === mk.selected;
            return (0, Ck.jsxs)("button", {
              type: "button",
              className: ek()("GreenvilleHousePickerHouse", {
                Selected: Hk
              }),
              "aria-pressed": Hk,
              disabled: mk.movingIn,
              "data-pad-default-focus": Hk || void 0,
              onClick: () => {
                Gk.Ue(hk)
              },
              children: [(0, Ck.jsx)("img", {
                src: `/textures/games/greenville/${ck}`,
                alt: "",
                draggable: !1
              }), (0, Ck.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Qk(`greenvilleGame:${xk}`)
              })]
            }, hk)
          }))
        }), (0, Ck.jsx)(Rm.k, {
          className: "GreenvilleHousePickerMoveIn",
          loading: mk.movingIn,
          onClick: Gk.moveIn,
          children: Qk("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var ox = Gk(65507),
      Rx = Gk(2113),
      Px = Gk(3041),
      Lx = Gk(6591);

    function ix(kk, mk, Gk, Qk, ck) {
      const xk = ck ? null : Qk,
        {
          isTouchScreen: Hk
        } = (0, uk.o)(["isTouchScreen"]),
        Jk = (0, gk.e)(),
        dk = (0, hk.useRef)(1 / 0),
        Zk = mk => () => performance.now() >= dk.current && !(0, Rx.p)() && null === kk.getView().picker && (mk(), !0),
        jk = !Hk && !Jk && (null !== Gk || null !== xk),
        Mk = (0, Lx.i)("hudCard", jk ? {
          yes: Gk && Zk(Gk),
          no: xk && Zk(xk)
        } : null);
      return (0, hk.useLayoutEffect)((() => {
        dk.current = Mk ? performance.now() + Px.r : 1 / 0
      }), [Mk, mk]), Mk
    }

    function Ix(kk) {
      let {
        keyCode: mk
      } = kk;
      return (0, Ck.jsx)(Dk.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: mk,
        padHidesKey: !0
      })
    }
    const Tx = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      vx = new lQ.e;

    function Sx() {
      const [kk, mk] = (0, hk.useState)(null);
      return (0, hk.useLayoutEffect)((() => kk ? vx.claim(kk) : void 0), [kk]), (0, Ck.jsx)("div", {
        ref: mk,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function ux(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(jx, null);
      const Gk = (0, gQ.i)(UQ.s),
        Qk = (0, Xk.q)("topCentre"),
        ck = (0, lQ.i)(vx),
        xk = Gk ? ck : Qk,
        [Hk] = (0, hk.useState)((() => {
          const kk = document.createElement("div");
          return kk.style.display = "contents", kk
        }));
      (0, hk.useLayoutEffect)((() => {
        if (xk) return xk.append(Hk), () => {
          Hk.remove()
        }
      }), [xk, Hk]);
      const Jk = mk.getView().card;
      return xk && (0, Sk.createPortal)((0, Ck.jsxs)(Ck.Fragment, {
        children: ["step" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) && (0, Ck.jsx)(Dx, {
          card: Jk,
          controller: mk,
          wide: !Gk
        }), "jobs" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) && (0, Ck.jsx)(ax, {
          card: Jk,
          controller: mk,
          wide: !Gk
        })]
      }), Hk)
    }

    function Dx(kk) {
      let {
        card: mk,
        controller: Gk,
        wide: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), {
        isTouchScreen: ck
      } = (0, uk.o)(["isTouchScreen"]), xk = hk(`greenvilleGame:${mk.lineKey}${mk.byDevice&&ck?"Touch":""}`, {
        count: (0, mm.f)(mk.count),
        goal: (0, mm.f)(mk.goal),
        target: mk.target && hk(mk.target.labelKey)
      }), Hk = mk.goal > 0, Jk = mk.skippable ? () => {
        Gk.skip(mk.owner)
      } : null, dk = Ex(), Zk = ix(Gk, Ux(mk), "go" === mk.action ? Gk.go : null, Jk, dk.compact), jk = "go" === mk.action && (0, Ck.jsxs)(Rm.k, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Gk.go,
        children: [hk("greenvilleGame:tutGo"), Zk && (0, Ck.jsx)(Ix, {
          keyCode: "KeyY"
        })]
      });
      return (0, Ck.jsx)(Yx, {
        wide: Qk,
        fold: dk,
        heading: (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: xk
          }), Hk && (0, Ck.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, mm.f)(Math.min(mk.count, mk.goal)), "/", (0, mm.f)(mk.goal)]
          })]
        }),
        compactAction: jk,
        body: Hk && (0, Ck.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Ck.jsx)("span", {
            style: {
              width: `${Math.min(100,100*mk.count/mk.goal)}%`
            }
          })
        }),
        actions: (jk || Jk) && (0, Ck.jsxs)(Ck.Fragment, {
          children: [jk, Jk && (0, Ck.jsx)(wx, {
            owner: mk.owner,
            skip: Jk,
            showKey: Zk
          })]
        })
      })
    }

    function ax(kk) {
      let {
        card: mk,
        controller: Gk,
        wide: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)(), ck = () => {
        Gk.skip("guide")
      }, xk = Ex(), Hk = ix(Gk, Ux(mk), null, ck, xk.compact);
      return (0, Ck.jsx)(Yx, {
        wide: Qk,
        fold: xk,
        jobs: !0,
        heading: (0, Ck.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: hk("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Ck.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: mk.places.map((kk => (0, Ck.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Ck.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Ck.jsx)(Uk.b, {
                itemName: DQ[Tx[kk]],
                amount: 0
              })
            }), (0, Ck.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: wQ(hk, kk)
            }), (0, Ck.jsx)(Rm.k, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Gk.goTo(kk)
              },
              children: hk("greenvilleGame:tutGo")
            })]
          }, kk)))
        }),
        actions: (0, Ck.jsx)(wx, {
          owner: "guide",
          skip: ck,
          showKey: Hk
        })
      })
    }

    function wx(kk) {
      let {
        owner: mk,
        skip: Gk,
        showKey: Qk
      } = kk;
      const {
        t: hk
      } = (0, ak.F)();
      return (0, Ck.jsxs)(Rm.f, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Gk,
        children: [hk("guide" === mk ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Qk && (0, Ck.jsx)(Ix, {
          keyCode: "KeyX"
        })]
      })
    }

    function Ex() {
      const kk = (0, ox.g)(),
        [mk, Gk] = (0, hk.useState)(!1);
      return {
        phone: kk,
        expanded: mk,
        setExpanded: Gk,
        compact: kk && !mk
      }
    }

    function Yx(kk) {
      let {
        wide: mk,
        fold: {
          phone: Gk,
          expanded: Qk,
          setExpanded: hk,
          compact: ck
        },
        jobs: xk = !1,
        heading: Hk,
        compactAction: Jk,
        body: dk,
        actions: Zk
      } = kk;
      return (0, Ck.jsxs)(Qm.c, {
        level: 3,
        surface: "hud",
        className: ek()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: mk,
          Jobs: xk,
          Compact: ck
        }),
        children: [(0, Ck.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Ck.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Gk && (0, Ck.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Qk,
              ...(0, Pc.f)((() => {
                hk(!Qk)
              }), "pointerup"),
              children: [Hk, (0, Ck.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Qk ? "\u25b4" : "\u25be"
              })]
            }), !Gk && Hk, ck && Jk]
          }), !ck && dk]
        }), !ck && Zk && (0, Ck.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Zk
        })]
      })
    }

    function Ox(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(jx, null), (0, lk.k)(sh, null);
      const {
        isTouchScreen: Gk
      } = (0, uk.o)(["isTouchScreen"]), {
        t: Qk
      } = (0, ak.F)(), hk = mk.getTarget(), ck = mk.getShownHome();
      return null === hk && null === ck ? null : (0, Ck.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== hk && (0, Ck.jsx)(gh, {
          bind: mk.markers.bindMarker(Mx),
          look: "house",
          label: Qk(hk.labelKey),
          extra: Gk && (0, Ck.jsx)(om.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Ck.jsx)(om.c, {
            name: "flag"
          })
        }), null !== ck && (0, Ck.jsx)(gh, {
          bind: mk.markers.bindMarker(nx),
          look: "house",
          label: Qk("greenvilleGame:tutMarkHome"),
          children: (0, Ck.jsx)(om.c, {
            name: "house"
          })
        })]
      })
    }
    var Kx = Gk(65842),
      bx = Gk(65848);
    class tx {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.muffle = Gk, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), kk.preloadSounds(["thunderRain"])
      }
      strike(kk, mk, Gk) {
        const Qk = this.api.getCameraPosition(),
          hk = Math.hypot(Qk[0] - kk, Qk[2] - mk);
        if (hk > 160) return;
        if ("underground" !== this.muffle()) {
          var ck;
          const kk = .55 * (1 - .6 * hk / 160) * (Gk ? .35 : 1);
          null === (ck = this.flashAnimation) || void 0 === ck || ck.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: kk,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const xk = setTimeout((() => {
          this.thunders.delete(xk), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - hk / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), hk / 60 * 1e3);
        this.thunders.add(xk)
      }
      dispose() {
        var kk;
        null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel(), this.flash.remove();
        for (const mk of this.thunders) clearTimeout(mk);
        this.thunders.clear()
      }
    }
    const Bx = {
        rain: {
          style: bx.d,
          rate: .6
        },
        storm: {
          style: bx.d,
          rate: 1
        },
        snow: {
          style: {
            ...bx.h,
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
      Nx = "greenvilleWeatherView";
    class Wx {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.name = Gk, this.sound = null, kk.preloadSounds([Gk])
      }
      set(kk, mk) {
        0 === kk ? this.stop() : this.sound ? this.sound.setRelativeVolume(kk).setMuffle(mk) : this.sound = this.api.playSound(this.localPlayerId, this.name, kk, 1, void 0, !0).setMuffle(mk)
      }
      stop() {
        var kk;
        null === (kk = this.sound) || void 0 === kk || kk.stop(), this.sound = null
      }
    }
    class Vx {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.publishWeather = Gk, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new tx(kk, mk, (() => this.muffle())), this.rain = new Wx(kk, mk, "rainLoop"), this.roofPatter = new Wx(kk, mk, "rainOnRoofLoop"), kk.prepareSoundMuffle("underground")
      }
      fj(kk) {
        if ("weather" === kk[0]) this.weather = kk[1], this.publishWeather(this.weather);
        else if ("lightning" === kk[0]) {
          var mk, Gk;
          this.lightning.strike(kk[1], kk[2], null !== (mk = null === (Gk = this.precipitation) || void 0 === Gk ? void 0 : Gk.isRoofed()) && void 0 !== mk && mk)
        } else this.inCabin = kk[1]
      }
      getWeather() {
        return this.weather
      }
      frame(kk, mk) {
        this.inSewers = mk;
        const Gk = performance.now(),
          Qk = 0 === this.lastMs ? 0 : Math.min(Gk - this.lastMs, 250);
        if (this.lastMs = Gk, this.shown !== this.weather && 0 === this.strength) {
          var hk, ck;
          this.shown = this.weather;
          const kk = null === (hk = Bx[this.shown]) || void 0 === hk ? void 0 : hk.style;
          var xk;
          if (kk && kk !== (null === (ck = this.precipitation) || void 0 === ck ? void 0 : ck.style)) null === (xk = this.precipitation) || void 0 === xk || xk.dispose(), this.precipitation = new Kx.b(this.api, kk)
        }
        const Hk = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Hk > this.strength ? Math.min(Hk, this.strength + Qk / 2e4) : Math.max(Hk, this.strength - Qk / 2e4);
        const Jk = Bx[this.shown];
        Jk && this.precipitation.onAfterRender(kk, this.strength * Jk.rate);
        const dk = (null === Jk || void 0 === Jk ? void 0 : Jk.style) === bx.d ? this.strength * Jk.rate : 0;
        this.rain.set(.35 * dk, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * dk : 0, null)
      }
      dispose() {
        var kk;
        null === (kk = this.precipitation) || void 0 === kk || kk.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const zx = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Ax = {
        clear: zx,
        rain: {
          ...zx,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...zx,
          deliveryGold: 1.5
        },
        snow: {
          ...zx,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...zx,
          smugglerPrice: .75
        }
      },
      yx = {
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

    function Fx(kk) {
      let {
        controller: mk
      } = kk;
      (0, lk.k)(Nx, null);
      const {
        t: Gk
      } = (0, ak.F)(), Qk = mk ? mk.getWeather() : "clear";
      if ("clear" === Qk) return null;
      const {
        modifier: hk,
        icon: ck,
        nameKey: xk,
        perkKey: Hk,
        perk: Jk
      } = yx[Qk], dk = Gk(Hk, {
        percent: Math.round(100 * Math.abs(Ax[Qk][Jk] - 1))
      });
      return (0, Ck.jsx)(Xk.g, {
        placement: "statBars",
        children: (0, Ck.jsxs)("div", {
          className: ek()("GreenvilleWeatherChip", hk),
          role: "img",
          "aria-label": `${Gk(xk)}: ${dk}`,
          children: [(0, Ck.jsx)(om.c, {
            name: ck,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Ck.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: dk
          })]
        })
      })
    }
    const fx = function(kk, mk, Gk, Qk) {
      let Zk, {
        localPlayerId: nk
      } = Qk;
      const ek = new BQ((kk => {
          ck.l.Ij(tQ, kk)
        })),
        Xk = new Mk((kk => {
          ck.l.Ij(jk, kk)
        }), ek.holdFor),
        Uk = {
          onGain: () => {
            Zk.playSound(nk, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (kk, mk) => {
            Zk.playSound(nk, "pickUp", .3, 1 + .5 * kk / Math.max(1, mk - 1))
          }
        },
        gk = [],
        lk = {
          open: kk => {
            for (const mk of gk) mk !== kk && mk.onMenuClosed();
            (0, Jk.E)()
          },
          close: Jk.p,
          dismiss: Jk.r
        },
        pk = new RG((kk => {
          ck.l.Ij(CG, kk)
        }), lk, ((kk, mk) => {
          Zk.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: kk,
            greenvilleOreSellRequestId: mk
          })
        })),
        qk = new Cm((kk => {
          ck.l.Ij(pm, kk)
        }), lk, ((kk, mk) => {
          Zk.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: kk,
            greenvilleDemolitionPickRequestId: mk
          })
        })),
        Ck = new Wm((kk => {
          ck.l.Ij(Bm, kk)
        }), lk, ((kk, mk) => {
          Zk.sendMessageToServer("greenvilleGaragePick", {
            garageCar: kk,
            greenvilleGaragePickRequestId: mk
          })
        })),
        Rk = new sQ((kk => {
          ck.l.Ij(FQ, kk)
        })),
        Pk = new nQ((kk => {
          ck.l.Ij(jQ, kk)
        }), (kk => {
          ck.l.Ij(MQ, kk)
        })),
        Lk = new Gc(function(kk) {
          return "profIsland" === kk ? vc : Tc
        }(Gk), (kk => {
          ck.l.Ij(rh, kk)
        }), (kk => {
          ck.l.Ij(sh, kk)
        }), (kk => {
          ck.l.Ij(kc, kk)
        })),
        ik = new Rh((kk => {
          ck.l.Ij(Ch, kk)
        }), lk, Lk);
      let Ik = null,
        Tk = null,
        vk = null,
        Sk = null;
      const uk = new mG((kk => {
          ck.l.Ij(sm, kk)
        }), (kk => {
          ck.l.Ij(kG, kk)
        }), lk, (kk => {
          Zk.sendMessageToServer("greenvilleLumberAction", kk)
        })),
        Dk = new NG((kk => {
          ck.l.Ij(bG, kk)
        }), (kk => {
          ck.l.Ij(tG, kk)
        }), lk, (kk => {
          Zk.sendMessageToServer("greenvilleFarmAction", kk)
        })),
        ak = new Kc((kk => {
          ck.l.Ij(Yc, kk)
        }), lk, ((kk, mk, Gk) => {
          Zk.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: kk,
            smugglerSlot: mk,
            greenvilleSmuggleRequestId: Gk
          })
        }), (() => {
          (0, xk.c)(Zk, nk)
        }));
      gk.push(pk, qk, Ck, uk, Dk, ak, ik);
      let wk = null,
        Ek = null,
        Yk = null;
      return {
        onCreate: kk => {
          Zk = kk, Lk.start(kk), Ik = new qh(Rk), Tk = new Mh(kk, Rk), Sk = Gk ? null : new Vx(kk, nk, (kk => {
            ck.l.Ij(Nx, kk)
          })), vk = new gx(new dk.d(ph, "greenvilleGame:marketDistance"), (kk => {
            ck.l.Ij(jx, kk)
          }), (mk => {
            kk.sendMessageToServer("greenvilleTutorialAction", mk)
          }), ek.celebrate, Lk), wk = (0, Jk.S)((0, hk.createElement)(hk.Fragment, null, (0, hk.createElement)(xx, {
            controller: Pk,
            nav: Lk
          }), (0, hk.createElement)(fk, {
            controller: Xk
          }), (0, hk.createElement)(zQ, {
            controller: ek
          }), (0, hk.createElement)(Xh, {
            market: Rk,
            markers: Ik
          }), (0, hk.createElement)(Ox, {
            controller: vk
          }), (0, hk.createElement)(qx, {
            controller: vk
          }), (0, hk.createElement)(Gh, {
            controller: Rk
          }), (0, hk.createElement)(ux, {
            controller: vk
          }), (0, hk.createElement)(Dc, {
            controller: Pk
          }), (0, hk.createElement)(Fx, {
            controller: Sk
          }), (0, hk.createElement)(EQ, {
            controller: Pk
          }, (0, hk.createElement)(Sx), (0, hk.createElement)(Lc, {
            controller: Lk,
            onOpen: ik.open
          }), (0, hk.createElement)(jm, {
            sounds: Uk
          }), (0, hk.createElement)(ZQ, {
            controller: Dk
          }), (0, hk.createElement)(hh, {
            controller: Rk
          }), (0, hk.createElement)(qG, {
            controller: uk
          })), (0, hk.createElement)(wc, {
            controller: Pk
          })), {
            content: (0, hk.createElement)(hk.Fragment, null, (0, hk.createElement)(IG, {
              controller: pk
            }), (0, hk.createElement)(tm, {
              controller: qk
            }), (0, hk.createElement)(Am, {
              controller: Ck
            }), (0, hk.createElement)(pG, {
              controller: uk
            }), (0, hk.createElement)(JQ, {
              controller: Dk
            }), (0, hk.createElement)(yc, {
              controller: ak
            }), (0, hk.createElement)(oc, {
              controller: ik,
              nav: Lk
            })),
            onClose: () => {
              for (const kk of gk) kk.onMenuClosed()
            }
          }), Ek = (0, Jk.M)(ik.open), Yk = (0, Hk.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ik.open
          })
        },
        onClose: () => {
          var kk;
          wk(), Ek(), Yk(), Lk.dispose(), ek.dispose(), Xk.dispose(), pk.dropPresses(), qk.dropPresses(), Ck.dropPresses(), Ik.waypoints.dispose(), Tk.dispose(), uk.dropPresses(), Dk.dropPresses(), vk.dispose(), ak.dropPresses(), null === (kk = Sk) || void 0 === kk || kk.dispose()
        },
        onAfterRender: (kk, mk) => {
          var Gk;
          const Qk = Zk.getPositionView(nk);
          Ik.frame(mk, Qk), Tk.frame(), vk.frame(mk, Qk), Lk.frame(mk, Qk, Zk.isLocalPlayerInVehicle()), null === (Gk = Sk) || void 0 === Gk || Gk.frame(mk.cameraPosition, Lk.isInSewers())
        },
        onReceivedMessageFromServer: (kk, mk) => {
          "greenvilleBackpack" === kk ? Xk.fj(mk) : "greenvilleOreBuyer" === kk ? pk.fj(mk) : "greenvilleLumberMill" === kk ? uk.fj(mk) : "greenvilleDemolition" === kk ? qk.fj(mk) : "greenvilleGarage" === kk ? Ck.fj(mk) : "greenvilleFarmBoard" === kk ? Dk.fj(mk) : "greenvilleSmuggler" === kk ? ak.fj(mk) : "greenvilleMarket" === kk ? Rk.fj(mk) : "greenvilleHud" === kk ? Pk.fj(mk) : "greenvilleLevelUp" === kk ? ek.fj(mk) : "greenvillePlots" === kk ? Lk.fj(mk) : "greenvilleMapMarkers" === kk ? Lk.receiveMarkers(mk) : "greenvilleTutorial" === kk ? vk.fj(mk) : "greenvilleWeather" === kk && Sk.fj(mk)
        }
      }
    }
  },
  65783: (kk, mk, Gk) => {
    function Qk(kk) {
      return document.querySelector(`.HotBar [data-inven-idx="${kk}"]`)
    }
    Gk.d(mk, {
      d: () => Qk
    })
  },
  65507: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => Hk,
      k: () => xk
    });
    var Qk = Gk(1118);
    const hk = "(max-height: 420px), (max-width: 650px)";

    function ck() {
      return (0, Qk.d)(hk)
    }

    function xk(kk) {
      return (0, Qk.i)(hk, kk)
    }

    function Hk() {
      return (0, Qk.h)(hk)
    }
  },
  65519: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => ck
    });
    const Qk = new WeakMap;

    function hk(kk) {
      let mk = Qk.get(kk);
      return mk || (mk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Qk.set(kk, mk)), mk
    }

    function ck(kk, mk) {
      const Gk = hk(kk);
      Gk.hidden !== mk && (Gk.hidden = mk, kk.hidden = mk)
    }

    function xk(kk, mk, Gk) {
      const Qk = hk(kk);
      Qk.x === mk && Qk.y === Gk || (Qk.x = mk, Qk.y = Gk, kk.style.translate = `${mk}vw ${Gk}vh`)
    }
  },
  43323: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      f: () => xk
    });
    var Qk = Gk(9761);
    const hk = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ck = [150, 150, 150],
      xk = -2147483648;
    class Hk {
      constructor(kk) {
        this.averages = kk, this.byId = new Map
      }
      get(kk) {
        var mk, Gk, xk, Hk, Jk;
        const dk = this.byId.get(kk);
        if (void 0 !== dk) return dk;
        const Zk = null !== (mk = null === (Gk = Qk.g[kk]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "",
          jk = Zk.split("|")[0],
          Mk = null !== (xk = this.averages[Zk]) && void 0 !== xk ? xk : this.averages[jk],
          nk = null !== (Hk = null !== (Jk = null === Mk || void 0 === Mk ? void 0 : Mk[0]) && void 0 !== Jk ? Jk : hk[jk]) && void 0 !== Hk ? Hk : 0 === (null === Mk || void 0 === Mk ? void 0 : Mk.length) ? null : ck;
        return this.byId.set(kk, nk), nk
      }
      getDrawnIds() {
        const kk = new Uint8Array(65536);
        for (let mk = 1; mk < 65536; mk++) void 0 !== Qk.g[mk] && null !== this.get(mk) && (kk[mk] = 1);
        return kk
      }
      drawPixel(kk, mk, Gk, Qk, hk, ck) {
        const Hk = function(kk, mk, Gk) {
            const Qk = kk - mk + (kk - Gk);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Qk))
          }(Qk, hk === xk ? Qk : hk, ck === xk ? Qk : ck),
          Jk = this.get(Gk);
        kk[mk] = Jk[0] * Hk, kk[mk + 1] = Jk[1] * Hk, kk[mk + 2] = Jk[2] * Hk, kk[mk + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);