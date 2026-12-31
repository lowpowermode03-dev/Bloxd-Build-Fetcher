export const id = 284;
export const ids = [284, 285];
export const modules = {
  40033: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      GemsBought: () => yU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(3847),
      sU = aU(40041),
      hU = aU(7812),
      DU = aU(5038),
      vU = aU(5959),
      AU = aU(4129),
      nU = aU(4855),
      MU = aU(5735),
      KU = aU(3436),
      VU = aU(5559),
      bU = aU(5561),
      CU = aU(1455);
    const rU = (0, EU.forwardRef)((function(UU, pU) {
        var aU, EU;
        let {
          counting: cU
        } = UU;
        const XU = null !== (aU = null === (EU = (0, KU.f)(VU.premiumCurrencyWalletStore, !1).data) || void 0 === EU ? void 0 : EU.balance) && void 0 !== aU ? aU : null,
          dU = (0, bU.h)(bU.c, null !== XU && void 0 !== XU ? XU : 0, cU);
        return (0, CU.jsx)("div", {
          ref: pU,
          className: "GemsBoughtWallet",
          children: (0, CU.jsx)(DU.j, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === XU ? null : dU
          })
        })
      })),
      TU = 520,
      fU = 220,
      WU = 100;

    function qU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const EU = sU.soundManager.play(UU, pU);
        1 !== aU && EU.rate(aU)
      } catch (EU) {
        console.warn("[gems-bought] a sound failed to play", EU)
      }
    }

    function lU() {
      for (const UU of bU.f.getLandings(bU.c))
        if (RU(UU)) return UU;
      return null
    }

    function RU(UU) {
      const pU = UU.getBoundingClientRect();
      if (0 === pU.width || 0 === pU.height) return !1;
      for (const aU of document.elementsFromPoint(pU.left + pU.width / 2, pU.top + pU.height / 2))
        if (null === aU.closest(".GemsBoughtScreen")) {
          if (UU.contains(aU)) return !0;
          if (!PU(aU)) return !1
        } return !1
    }
    const FU = .9;

    function PU(UU) {
      return !(UU instanceof HTMLImageElement || UU instanceof HTMLCanvasElement || UU instanceof HTMLVideoElement || UU instanceof HTMLIFrameElement || UU instanceof SVGElement) && [null, "::before", "::after"].every((pU => IU(getComputedStyle(UU, pU))))
    }

    function IU(UU) {
      var pU;
      if ("none" !== UU.backgroundImage) return !1;
      const aU = null === (pU = /rgba?\(([^)]*)\)/.exec(UU.backgroundColor)) || void 0 === pU ? void 0 : pU[1].split(/[\s,/]+/).filter(Boolean)[3];
      return "transparent" === UU.backgroundColor || void 0 !== aU && Number(aU) < FU
    }

    function ZU(UU) {
      let {
        flight: pU,
        count: aU,
        total: cU,
        endAfterMs: XU = WU,
        takeHeld: dU,
        onDone: HU
      } = UU;
      const sU = (0, EU.useRef)([]),
        hU = (0, EU.useRef)(HU);
      hU.current = HU;
      const vU = (0, EU.useRef)(dU);
      vU.current = dU;
      const AU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        if (null === pU) return;
        const {
          landing: UU,
          fromX: EU,
          fromY: dU
        } = pU, HU = UU.getBoundingClientRect(), DU = HU.left + HU.width / 2, nU = HU.top + HU.height / 2, MU = null === AU.current;
        AU.current ??= vU.current();
        const KU = AU.current > 0 ? AU.current : cU,
          VU = Math.floor(KU / aU);
        let CU, rU = KU;
        bU.f.addInFlight(bU.c, MU ? KU - AU.current : KU);
        const WU = sU.current.slice(0, aU).map(((pU, cU) => {
          const HU = (120 * cU / Math.max(1, aU - 1) - 150) * Math.PI / 180,
            sU = 70 + 37 * cU % 41,
            vU = EU + Math.cos(HU) * sU,
            AU = dU + Math.sin(HU) * sU,
            MU = cU === aU - 1,
            KU = pU.animate([{
              transform: `translate(${EU}px, ${dU}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${vU}px, ${AU}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${vU}px, ${AU+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${DU}px, ${nU}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: TU,
              delay: aU > 1 ? fU * cU / (aU - 1) : 0,
              fill: "both"
            });
          return KU.onfinish = () => {
            pU.style.visibility = "hidden";
            const EU = MU ? rU : VU;
            rU -= EU, bU.f.addInFlight(bU.c, -EU), UU.animate([{
              scale: MU ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: MU ? 380 : 140,
              easing: "ease-out"
            }), qU(MU ? "rpgHandleCoins1" : "pickUp", MU ? .45 : .3, MU ? 1 : 1 + .5 * cU / Math.max(1, aU - 1)), MU && (CU = setTimeout((() => {
              hU.current()
            }), XU))
          }, KU
        }));
        return () => {
          clearTimeout(CU);
          for (const UU of WU) UU.onfinish = null, UU.cancel();
          bU.f.addInFlight(bU.c, -rU)
        }
      }), [pU, aU, cU, XU]), (0, CU.jsx)(CU.Fragment, {
        children: Array.from({
          length: aU
        }, ((UU, pU) => (0, CU.jsx)("div", {
          ref: UU => {
            sU.current[pU] = UU
          },
          className: "GemsBoughtFlyingGem",
          children: (0, CU.jsx)(DU.n, {})
        }, pU)))
      })
    }
    var xU = aU(5733);
    const zU = 2600,
      BU = 1900,
      uU = 260,
      YU = 600,
      NU = 600,
      LU = 600,
      GU = new Set(["Escape", "Enter", " "]),
      SU = 240,
      iU = 250,
      jU = 580,
      eU = 920,
      QU = 1200,
      tU = [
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
      JU = [{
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

    function yU(UU) {
      var pU;
      let {
        bought: aU
      } = UU;
      const {
        t: cU
      } = (0, dU.J)(), [KU, VU] = (0, EU.useState)("load"), [bU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(!1), [RU] = (0, EU.useState)(HU.b), FU = (0, EU.useRef)(null), PU = (0, EU.useRef)(null), IU = (0, EU.useRef)(KU);
      IU.current = KU;
      const yU = null !== (pU = JU[aU.tier]) && void 0 !== pU ? pU : JU[0],
        kU = AU.d[aU.tier],
        oU = aU.bonus > 0 && null !== aU.bonusTrack,
        [gU, mU] = (0, EU.useState)(RU);
      (0, nU.i)(gU ? "unseen" : null), (0, EU.useEffect)((() => {
        const UU = setTimeout((() => {
          mU(!0)
        }), iU + 100);
        return () => {
          clearTimeout(UU)
        }
      }), []);
      const wU = !RU && void 0 !== aU.heldInWallet,
        OU = (0, EU.useRef)(null),
        [Up, pp] = (0, EU.useState)(!1);

      function ap() {
        var UU;
        let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== IU.current) return;
        const aU = wU ? lU() : null;
        if (wU && null === aU && null === OU.current && !pU) return WU(!0), void setTimeout((() => {
          Xp.current(!0)
        }));
        const EU = null !== aU && void 0 !== aU ? aU : wU ? OU.current : null,
          cU = null === (UU = FU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        null !== EU && void 0 !== cU ? (pp(null === aU), TU({
          landing: EU,
          fromX: cU.left + cU.width / 2,
          fromY: cU.top + cU.height / 2
        }), VU("fly")) : VU("exit")
      }

      function Ep() {
        const UU = PU.current;
        "fly" === IU.current ? (0, MU.e)(aU) : "show" === IU.current && null !== UU && performance.now() - UU >= LU && ap()
      }
      const cp = (0, EU.useRef)(Ep);
      cp.current = Ep;
      const Xp = (0, EU.useRef)(ap);
      Xp.current = ap, (0, EU.useEffect)((() => {
        const UU = document.activeElement;
        UU instanceof HTMLElement && !UU.matches("input, textarea, [contenteditable]") && UU.blur();
        const pU = UU => {
          (GU.has(UU.key) || "Tab" === UU.key) && (UU.preventDefault(), UU.stopImmediatePropagation(), GU.has(UU.key) && !UU.repeat && cp.current())
        };
        return window.addEventListener("keydown", pU, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", pU, {
            capture: !0
          })
        }
      }), []);
      const [dp, Hp] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        let UU = !0;
        const pU = () => {
            UU && Hp(!0)
          },
          aU = setTimeout(pU, NU),
          EU = FU.current;
        EU && EU.decode().then(pU, pU);
        for (const cU of xU.b) sU.soundManager.preload(cU);
        return () => {
          UU = !1, clearTimeout(aU)
        }
      }), []), (0, EU.useEffect)((() => {
        dp && gU && VU((UU => "load" === UU ? "show" : UU))
      }), [dp, gU]), (0, EU.useEffect)((() => {
        if ("show" === KU) {
          PU.current = performance.now();
          const UU = [setTimeout((() => {
            qU(yU.sting, .7)
          }), SU), setTimeout((() => {
            qU("exp_collect", .4)
          }), jU), setTimeout((() => {
            WU(!0)
          }), QU), setTimeout((() => {
            oU && qU("harp_pling", .35)
          }), eU), setTimeout((() => {
            wU && Xp.current()
          }), BU), setTimeout((() => {
            VU("exit")
          }), zU)];
          return () => {
            for (const pU of UU) clearTimeout(pU)
          }
        }
        if ("exit" === KU) {
          const UU = setTimeout((() => {
            (0, MU.e)(aU)
          }), RU ? 0 : uU);
          return () => {
            clearTimeout(UU)
          }
        }
      }), [KU, yU, oU, aU, RU, wU]);
      const sp = aU.amount + aU.bonus;
      return (0, CU.jsx)(hU.e, {
        className: "GemsBoughtScreen",
        close: Ep,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, CU.jsxs)("div", {
          className: XU()("GemsBought", `GemsBought_${KU}`, `GemsBought_tier${aU.tier}`, {
            GemsBoughtBig: yU.big,
            GemsBoughtOwnWallet: Up
          }),
          style: {
            "--reachScale": yU.reach,
            "--stampFrom": yU.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": cU("gemsBought:label", {
            amount: sp.toLocaleString()
          }),
          children: [(0, CU.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: UU => {
              UU.target === UU.currentTarget && mU(!0)
            }
          }), (0, CU.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, CU.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, CU.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, CU.jsx)("div", {
              className: "GemsBoughtRing"
            }), yU.big && (0, CU.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, CU.jsx)("div", {
              className: "GemsBoughtShards",
              children: tU.slice(0, yU.shards).map(((UU, pU) => {
                let [aU, EU] = UU;
                return (0, CU.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${aU}deg`,
                    "--reach": EU,
                    "--delay": pU % 4 * 25 + "ms"
                  },
                  children: (0, CU.jsx)(DU.n, {})
                }, pU)
              }))
            }), (0, CU.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, CU.jsx)("img", {
                ref: FU,
                className: "GemsBoughtPile",
                src: kU,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, CU.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, CU.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: cU("gemsBought:title")
            }), (0, CU.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, CU.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, CU.jsx)(DU.n, {}), (0, CU.jsx)("span", {
                children: aU.amount.toLocaleString()
              })]
            }), (0, CU.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: cU("gemsBought:superGems")
            }), oU && (0, CU.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, CU.jsx)(vU.e, {
                track: aU.bonusTrack,
                compact: !0,
                kicker: cU("seasonPass:title"),
                name: cU("superGemBonuses:bonus", {
                  bonus: aU.bonus.toLocaleString()
                })
              })
            })]
          }), wU && (fU || null !== bU) && (0, CU.jsxs)(CU.Fragment, {
            children: [(0, CU.jsx)(rU, {
              ref: OU,
              counting: Up
            }), (0, CU.jsx)(ZU, {
              flight: bU,
              count: yU.walletGems,
              total: sp,
              endAfterMs: Up ? YU : void 0,
              takeHeld: () => (0, MU.x)(aU),
              onDone: () => {
                Up ? VU("exit") : (0, MU.e)(aU)
              }
            })]
          }), (0, CU.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": cU("gemsBought:tapToContinue"),
            onClick: Ep
          })]
        })
      })
    }
  },
  40041: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      soundManager: () => bU,
      soundVolumes: () => KU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(40043),
      HU = aU(40056),
      sU = aU(31),
      hU = aU(28),
      DU = aU(40048),
      vU = aU(14398),
      AU = aU(14401),
      nU = aU(14385),
      MU = aU(40052);
    const KU = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class VU {
      constructor(UU, pU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
          src: [...(0, EU.u)(UU).src],
          pool: 15
        }), "sound")
      }
      play(UU) {
        if (UU > 1) throw new Error("Volume should be <= 1");
        const pU = hU.e.get("soundOnFromAd") ? UU : 0,
          aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
          EU = {
            stop: () => {
              var UU;
              return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(aU), EU
            },
            fade: (UU, pU, cU) => {
              var XU;
              return null === (XU = this.liveHowl()) || void 0 === XU || XU.fade(UU, pU, cU, aU), EU
            },
            rate: UU => {
              var pU;
              return null === (pU = this.liveHowl()) || void 0 === pU || pU.rate(UU, aU), EU
            }
          };
        return EU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, XU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
    }
    const bU = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
          for (const pU of Object.values(this.stereoSounds)) pU.setGlobalVolume(UU)
        }))
      }
      play(UU, pU) {
        return this.loadSound(this.stereoSounds, UU).play(pU)
      }
      preload(UU) {
        const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
        if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const aU of pU) this.loadSound(this.stereoSounds, aU)
      }
      preloadAtIdle(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU.f;
        const aU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const cU of aU) this.idlePreloads.add(cU);
        const EU = this.idlePreloadGeneration;
        (0, vU.c)(aU, {
          ...pU,
          Fp: () => EU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (pU) {
              return Promise.reject(pU)
            }
          }
        })
      }
      loadSound(UU, pU) {
        const aU = UU[pU];
        if (aU) return aU;
        const cU = this.makeSound(UU, pU);
        for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
          var XU;
          UU[dU] || this.makeSound(UU, dU)
        }
        return cU
      }
      makeSound(UU, pU) {
        (0, nU.h)(pU);
        const aU = new VU(pU, hU.e.get("soundVolume"));
        return UU[pU] = aU, aU
      }
      freeSoundsAfterGame() {
        (0, MU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [UU, pU] of Object.entries(this.stereoSounds)) !DU.d.has((0, EU.h)(UU)) && pU.loaded() && (pU.unloadOnceIdle(), delete this.stereoSounds[UU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);