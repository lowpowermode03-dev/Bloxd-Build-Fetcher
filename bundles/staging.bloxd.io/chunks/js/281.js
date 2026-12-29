export const id = 281;
export const ids = [281, 282];
export const modules = {
  39480: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      GemsBought: () => Gh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(3689),
      Zh = Bh(39489),
      Rh = Bh(7498),
      nh = Bh(4803),
      oh = Bh(5641),
      Wh = Bh(3928),
      Th = Bh(6593),
      Hh = Bh(5433),
      th = Bh(3286),
      fh = Bh(5300),
      Xh = Bh(5308),
      Kh = Bh(1364);
    const mh = (0, xh.forwardRef)((function(hh, bh) {
        var Bh, xh;
        let {
          counting: Vh
        } = hh;
        const kh = null !== (Bh = null === (xh = (0, th.f)(fh.premiumCurrencyWalletStore, !1).data) || void 0 === xh ? void 0 : xh.balance) && void 0 !== Bh ? Bh : null,
          Oh = (0, Xh.o)(Xh.e, null !== kh && void 0 !== kh ? kh : 0, Vh);
        return (0, Kh.jsx)("div", {
          ref: bh,
          className: "GemsBoughtWallet",
          children: (0, Kh.jsx)(nh.j, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === kh ? null : Oh
          })
        })
      })),
      wh = 520,
      lh = 220,
      Ch = 100;

    function ih(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const xh = Zh.soundManager.play(hh, bh);
        1 !== Bh && xh.rate(Bh)
      } catch (xh) {
        console.warn("[gems-bought] a sound failed to play", xh)
      }
    }

    function Yh(hh) {
      const bh = hh.getBoundingClientRect();
      if (0 === bh.width || 0 === bh.height) return !1;
      for (const Bh of document.elementsFromPoint(bh.left + bh.width / 2, bh.top + bh.height / 2))
        if (null === Bh.closest(".GemsBoughtScreen")) {
          if (hh.contains(Bh)) return !0;
          if (!Lh(Bh)) return !1
        } return !1
    }
    const Qh = .9;

    function Lh(hh) {
      return !(hh instanceof HTMLImageElement || hh instanceof HTMLCanvasElement || hh instanceof HTMLVideoElement || hh instanceof HTMLIFrameElement || hh instanceof SVGElement) && [null, "::before", "::after"].every((bh => function(hh) {
        var bh;
        if ("none" !== hh.backgroundImage) return !1;
        const Bh = null === (bh = /rgba?\(([^)]*)\)/.exec(hh.backgroundColor)) || void 0 === bh ? void 0 : bh[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === hh.backgroundColor || void 0 !== Bh && Number(Bh) < Qh
      }(getComputedStyle(hh, bh))))
    }

    function ph(hh) {
      let {
        flight: bh,
        count: Bh,
        total: Vh,
        endAfterMs: kh = Ch,
        takeHeld: Oh,
        onDone: vh
      } = hh;
      const Zh = (0, xh.useRef)([]),
        Rh = (0, xh.useRef)(vh);
      Rh.current = vh;
      const oh = (0, xh.useRef)(Oh);
      oh.current = Oh;
      const Wh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => {
        if (null === bh) return;
        const {
          landing: hh,
          fromX: xh,
          fromY: Oh
        } = bh, vh = hh.getBoundingClientRect(), nh = vh.left + vh.width / 2, Th = vh.top + vh.height / 2, Hh = null === Wh.current;
        Wh.current ??= oh.current();
        const th = Wh.current > 0 ? Wh.current : Vh,
          fh = Math.floor(th / Bh);
        let Kh, mh = th;
        Xh.i.addInFlight(Xh.e, Hh ? th - Wh.current : th);
        const Ch = Zh.current.slice(0, Bh).map(((bh, Vh) => {
          const vh = (120 * Vh / Math.max(1, Bh - 1) - 150) * Math.PI / 180,
            Zh = 70 + 37 * Vh % 41,
            oh = xh + Math.cos(vh) * Zh,
            Wh = Oh + Math.sin(vh) * Zh,
            Hh = Vh === Bh - 1,
            th = bh.animate([{
              transform: `translate(${xh}px, ${Oh}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${oh}px, ${Wh}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${oh}px, ${Wh+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${nh}px, ${Th}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: wh,
              delay: Bh > 1 ? lh * Vh / (Bh - 1) : 0,
              fill: "both"
            });
          return th.onfinish = () => {
            bh.style.visibility = "hidden";
            const xh = Hh ? mh : fh;
            mh -= xh, Xh.i.addInFlight(Xh.e, -xh), hh.animate([{
              scale: Hh ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: Hh ? 380 : 140,
              easing: "ease-out"
            }), ih(Hh ? "rpgHandleCoins1" : "pickUp", Hh ? .45 : .3, Hh ? 1 : 1 + .5 * Vh / Math.max(1, Bh - 1)), Hh && (Kh = setTimeout((() => {
              Rh.current()
            }), kh))
          }, th
        }));
        return () => {
          clearTimeout(Kh);
          for (const hh of Ch) hh.onfinish = null, hh.cancel();
          Xh.i.addInFlight(Xh.e, -mh)
        }
      }), [bh, Bh, Vh, kh]), (0, Kh.jsx)(Kh.Fragment, {
        children: Array.from({
          length: Bh
        }, ((hh, bh) => (0, Kh.jsx)("div", {
          ref: hh => {
            Zh.current[bh] = hh
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Kh.jsx)(nh.n, {})
        }, bh)))
      })
    }
    var dh = Bh(5428);
    const Ih = 2600,
      Jh = 1900,
      Sh = 260,
      ah = 600,
      Nh = 600,
      gh = 600,
      Fh = new Set(["Escape", "Enter", " "]),
      sh = 240,
      qh = 250,
      zh = 580,
      ch = 920,
      Dh = 1200,
      jh = [
        [-90, 1],
        [-150, .9],
        [-30, .9],
        [-120, 1],
        [-60, 1],
        [180, .85],
        [0, .85],
        [-165, .95],
        [-15, .95],
        [-105, .6],
        [-75, .6],
        [-135, .7],
        [-45, .7],
        [165, .8],
        [15, .8],
        [-90, .5]
      ],
      eh = [{
        shards: 6,
        reach: .8,
        stampFrom: 1.4,
        sting: "exp_levelup",
        big: !1,
        walletGems: 5
      }, {
        shards: 8,
        reach: .9,
        stampFrom: 1.4,
        sting: "exp_levelup",
        big: !1,
        walletGems: 6
      }, {
        shards: 10,
        reach: 1,
        stampFrom: 1.6,
        sting: "trumpetFlare",
        big: !1,
        walletGems: 7
      }, {
        shards: 12,
        reach: 1,
        stampFrom: 1.6,
        sting: "trumpetFlare",
        big: !1,
        walletGems: 8
      }, {
        shards: 14,
        reach: 1.15,
        stampFrom: 1.8,
        sting: "trumpetFlare",
        big: !0,
        walletGems: 9
      }, {
        shards: 16,
        reach: 1.15,
        stampFrom: 1.8,
        sting: "trumpetFlare",
        big: !0,
        walletGems: 10
      }];

    function Gh(hh) {
      var bh;
      let {
        bought: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Oh.D)(), [th, fh] = (0, xh.useState)("load"), [wh, lh] = (0, xh.useState)(null), [Ch, Qh] = (0, xh.useState)(!1), [Lh] = (0, xh.useState)(vh.d), Gh = (0, xh.useRef)(null), yh = (0, xh.useRef)(null), Ph = (0, xh.useRef)(th);
      Ph.current = th;
      const rh = null !== (bh = eh[Bh.tier]) && void 0 !== bh ? bh : eh[0],
        Uh = Wh.c[Bh.tier],
        Ah = Bh.bonus > 0 && null !== Bh.bonusTrack,
        [Mh, Eh] = (0, xh.useState)(Lh);
      (0, Th.d)(Mh ? "unseen" : null), (0, xh.useEffect)((() => {
        const hh = setTimeout((() => {
          Eh(!0)
        }), qh + 100);
        return () => {
          clearTimeout(hh)
        }
      }), []);
      const uh = !Lh && void 0 !== Bh.heldInWallet,
        hb = (0, xh.useRef)(null),
        [bb, Bb] = (0, xh.useState)(!1);

      function xb() {
        var hh;
        let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Ph.current) return;
        const Bh = uh ? function() {
          for (const hh of Xh.i.getLandings(Xh.e))
            if (Yh(hh)) return hh;
          return null
        }() : null;
        if (uh && null === Bh && null === hb.current && !bh) return Qh(!0), void setTimeout((() => {
          Ob.current(!0)
        }));
        const xh = null !== Bh && void 0 !== Bh ? Bh : uh ? hb.current : null,
          Vh = null === (hh = Gh.current) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
        null !== xh && void 0 !== Vh ? (Bb(null === Bh), lh({
          landing: xh,
          fromX: Vh.left + Vh.width / 2,
          fromY: Vh.top + Vh.height / 2
        }), fh("fly")) : fh("exit")
      }

      function Vb() {
        const hh = yh.current;
        "fly" === Ph.current ? (0, Hh.g)(Bh) : "show" === Ph.current && null !== hh && performance.now() - hh >= gh && xb()
      }
      const kb = (0, xh.useRef)(Vb);
      kb.current = Vb;
      const Ob = (0, xh.useRef)(xb);
      Ob.current = xb, (0, xh.useEffect)((() => {
        const hh = document.activeElement;
        hh instanceof HTMLElement && !hh.matches("input, textarea, [contenteditable]") && hh.blur();
        const bh = hh => {
          (Fh.has(hh.key) || "Tab" === hh.key) && (hh.preventDefault(), hh.stopImmediatePropagation(), Fh.has(hh.key) && !hh.repeat && kb.current())
        };
        return window.addEventListener("keydown", bh, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", bh, {
            capture: !0
          })
        }
      }), []);
      const [vb, Zb] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        let hh = !0;
        const bh = () => {
            hh && Zb(!0)
          },
          Bh = setTimeout(bh, Nh),
          xh = Gh.current;
        xh && xh.decode().then(bh, bh);
        for (const Vh of dh.c) Zh.soundManager.preload(Vh);
        return () => {
          hh = !1, clearTimeout(Bh)
        }
      }), []), (0, xh.useEffect)((() => {
        vb && Mh && fh((hh => "load" === hh ? "show" : hh))
      }), [vb, Mh]), (0, xh.useEffect)((() => {
        if ("show" === th) {
          yh.current = performance.now();
          const hh = [setTimeout((() => {
            ih(rh.sting, .7)
          }), sh), setTimeout((() => {
            ih("exp_collect", .4)
          }), zh), setTimeout((() => {
            Qh(!0)
          }), Dh), setTimeout((() => {
            Ah && ih("harp_pling", .35)
          }), ch), setTimeout((() => {
            uh && Ob.current()
          }), Jh), setTimeout((() => {
            fh("exit")
          }), Ih)];
          return () => {
            for (const bh of hh) clearTimeout(bh)
          }
        }
        if ("exit" === th) {
          const hh = setTimeout((() => {
            (0, Hh.g)(Bh)
          }), Lh ? 0 : Sh);
          return () => {
            clearTimeout(hh)
          }
        }
      }), [th, rh, Ah, Bh, Lh, uh]);
      const Rb = Bh.amount + Bh.bonus;
      return (0, Kh.jsx)(Rh.c, {
        className: "GemsBoughtScreen",
        close: Vb,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Kh.jsxs)("div", {
          className: kh()("GemsBought", `GemsBought_${th}`, `GemsBought_tier${Bh.tier}`, {
            GemsBoughtBig: rh.big,
            GemsBoughtOwnWallet: bb
          }),
          style: {
            "--reachScale": rh.reach,
            "--stampFrom": rh.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Vh("gemsBought:label", {
            amount: Rb.toLocaleString()
          }),
          children: [(0, Kh.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: hh => {
              hh.target === hh.currentTarget && Eh(!0)
            }
          }), (0, Kh.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Kh.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Kh.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Kh.jsx)("div", {
              className: "GemsBoughtRing"
            }), rh.big && (0, Kh.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Kh.jsx)("div", {
              className: "GemsBoughtShards",
              children: jh.slice(0, rh.shards).map(((hh, bh) => {
                let [Bh, xh] = hh;
                return (0, Kh.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Bh}deg`,
                    "--reach": xh,
                    "--delay": bh % 4 * 25 + "ms"
                  },
                  children: (0, Kh.jsx)(nh.n, {})
                }, bh)
              }))
            }), (0, Kh.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Kh.jsx)("img", {
                ref: Gh,
                className: "GemsBoughtPile",
                src: Uh,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Kh.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Kh.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Vh("gemsBought:title")
            }), (0, Kh.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Kh.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Kh.jsx)(nh.n, {}), (0, Kh.jsx)("span", {
                children: Bh.amount.toLocaleString()
              })]
            }), (0, Kh.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Vh("gemsBought:superGems")
            }), Ah && (0, Kh.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Kh.jsx)(oh.e, {
                track: Bh.bonusTrack,
                compact: !0,
                kicker: Vh("seasonPass:title"),
                name: Vh("superGemBonuses:bonus", {
                  bonus: Bh.bonus.toLocaleString()
                })
              })
            })]
          }), uh && (Ch || null !== wh) && (0, Kh.jsxs)(Kh.Fragment, {
            children: [(0, Kh.jsx)(mh, {
              ref: hb,
              counting: bb
            }), (0, Kh.jsx)(ph, {
              flight: wh,
              count: rh.walletGems,
              total: Rb,
              endAfterMs: bb ? ah : void 0,
              takeHeld: () => (0, Hh.F)(Bh),
              onDone: () => {
                bb ? fh("exit") : (0, Hh.g)(Bh)
              }
            })]
          }), (0, Kh.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Vh("gemsBought:tapToContinue"),
            onClick: Vb
          })]
        })
      })
    }
  },
  39489: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      soundManager: () => Xh,
      soundVolumes: () => th
    });
    var xh = Bh(14148),
      Vh = Bh(8465),
      kh = Bh(14134),
      Oh = Bh(39497),
      vh = Bh(39514),
      Zh = Bh(23),
      Rh = Bh(19),
      nh = Bh(39501),
      oh = Bh(14156),
      Wh = Bh(14162),
      Th = Bh(14142),
      Hh = Bh(39509);
    const th = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class fh {
      constructor(hh, bh) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
          src: [...(0, xh.r)(hh).src],
          pool: 15
        }), "sound")
      }
      play() {
        const hh = this._howl.play(kh.c);
        (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
        const bh = {
          stop: () => {
            var Bh;
            return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
          },
          fade: (Bh, xh, Vh) => {
            var kh;
            return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
          },
          rate: Bh => {
            var xh;
            return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
          },
          setRelativeVolume: Bh => {
            if (Bh > 1) throw new Error("Volume should be <= 1");
            const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
              Vh = this.liveHowl();
            return Vh && (0, kh.f)(Vh, Math.min(1, xh * this._volumeMultiplier.getTotalMultipliedVal()), hh), bh
          }
        };
        return bh
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kh.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(hh) {
        this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
      }
    }
    const Xh = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
          for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
        }))
      }
      play(hh, bh) {
        const Bh = this.loadSound(this.stereoSounds, hh).play();
        return Bh.setRelativeVolume(bh), Bh
      }
      preload(hh) {
        const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
        if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
        for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
      }
      preloadAtIdle(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
        const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
        for (const Vh of Bh) this.idlePreloads.add(Vh);
        const xh = this.idlePreloadGeneration;
        (0, oh.e)(Bh, {
          ...bh,
          Zh: () => xh !== this.idlePreloadGeneration,
          fetchFile: hh => {
            this.idlePreloads.delete(hh);
            try {
              return this.preload(hh), Promise.resolve()
            } catch (bh) {
              return Promise.reject(bh)
            }
          }
        })
      }
      loadSound(hh, bh) {
        const Bh = hh[bh];
        if (Bh) return Bh;
        const Vh = this.makeSound(hh, bh);
        for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
          var kh;
          hh[Oh] || this.makeSound(hh, Oh)
        }
        return Vh
      }
      makeSound(hh, bh) {
        (0, Th.e)(bh);
        const Bh = new fh(bh, Rh.d.get("soundVolume"));
        return hh[bh] = Bh, Bh
      }
      freeSoundsAfterGame() {
        (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);