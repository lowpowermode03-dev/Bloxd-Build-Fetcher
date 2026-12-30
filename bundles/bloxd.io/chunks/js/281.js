export const id = 281;
export const ids = [281, 282];
export const modules = {
  39758: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      GemsBought: () => Vm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(3805),
      Pm = Um(39760),
      Lm = Um(7639),
      Fm = Um(4911),
      hm = Um(5729),
      bm = Um(4058),
      am = Um(6696),
      km = Um(5489),
      Rm = Um(3393),
      lm = Um(5352),
      Im = Um(5359),
      Nm = Um(1361);
    const sm = (0, dm.forwardRef)((function(mm, Hm) {
        var Um, dm;
        let {
          counting: xm
        } = mm;
        const Am = null !== (Um = null === (dm = (0, Rm.f)(lm.premiumCurrencyWalletStore, !1).data) || void 0 === dm ? void 0 : dm.balance) && void 0 !== Um ? Um : null,
          Dm = (0, Im.j)(Im.b, null !== Am && void 0 !== Am ? Am : 0, xm);
        return (0, Nm.jsx)("div", {
          ref: Hm,
          className: "GemsBoughtWallet",
          children: (0, Nm.jsx)(Fm.d, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === Am ? null : Dm
          })
        })
      })),
      pm = 520,
      Mm = 220,
      Km = 100;

    function Qm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const dm = Pm.soundManager.play(mm, Hm);
        1 !== Um && dm.rate(Um)
      } catch (dm) {
        console.warn("[gems-bought] a sound failed to play", dm)
      }
    }

    function qm(mm) {
      const Hm = mm.getBoundingClientRect();
      if (0 === Hm.width || 0 === Hm.height) return !1;
      for (const Um of document.elementsFromPoint(Hm.left + Hm.width / 2, Hm.top + Hm.height / 2))
        if (null === Um.closest(".GemsBoughtScreen")) {
          if (mm.contains(Um)) return !0;
          if (!Xm(Um)) return !1
        } return !1
    }
    const cm = .9;

    function Xm(mm) {
      return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((Hm => function(mm) {
        var Hm;
        if ("none" !== mm.backgroundImage) return !1;
        const Um = null === (Hm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === Hm ? void 0 : Hm[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === mm.backgroundColor || void 0 !== Um && Number(Um) < cm
      }(getComputedStyle(mm, Hm))))
    }

    function tm(mm) {
      let {
        flight: Hm,
        count: Um,
        total: xm,
        endAfterMs: Am = Km,
        takeHeld: Dm,
        onDone: Bm
      } = mm;
      const Pm = (0, dm.useRef)([]),
        Lm = (0, dm.useRef)(Bm);
      Lm.current = Bm;
      const hm = (0, dm.useRef)(Dm);
      hm.current = Dm;
      const bm = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => {
        if (null === Hm) return;
        const {
          landing: mm,
          fromX: dm,
          fromY: Dm
        } = Hm, Bm = mm.getBoundingClientRect(), Fm = Bm.left + Bm.width / 2, am = Bm.top + Bm.height / 2, km = null === bm.current;
        bm.current ??= hm.current();
        const Rm = bm.current > 0 ? bm.current : xm,
          lm = Math.floor(Rm / Um);
        let Nm, sm = Rm;
        Im.f.addInFlight(Im.b, km ? Rm - bm.current : Rm);
        const Km = Pm.current.slice(0, Um).map(((Hm, xm) => {
          const Bm = (120 * xm / Math.max(1, Um - 1) - 150) * Math.PI / 180,
            Pm = 70 + 37 * xm % 41,
            hm = dm + Math.cos(Bm) * Pm,
            bm = Dm + Math.sin(Bm) * Pm,
            km = xm === Um - 1,
            Rm = Hm.animate([{
              transform: `translate(${dm}px, ${Dm}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${hm}px, ${bm}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${hm}px, ${bm+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Fm}px, ${am}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: pm,
              delay: Um > 1 ? Mm * xm / (Um - 1) : 0,
              fill: "both"
            });
          return Rm.onfinish = () => {
            Hm.style.visibility = "hidden";
            const dm = km ? sm : lm;
            sm -= dm, Im.f.addInFlight(Im.b, -dm), mm.animate([{
              scale: km ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: km ? 380 : 140,
              easing: "ease-out"
            }), Qm(km ? "rpgHandleCoins1" : "pickUp", km ? .45 : .3, km ? 1 : 1 + .5 * xm / Math.max(1, Um - 1)), km && (Nm = setTimeout((() => {
              Lm.current()
            }), Am))
          }, Rm
        }));
        return () => {
          clearTimeout(Nm);
          for (const mm of Km) mm.onfinish = null, mm.cancel();
          Im.f.addInFlight(Im.b, -sm)
        }
      }), [Hm, Um, xm, Am]), (0, Nm.jsx)(Nm.Fragment, {
        children: Array.from({
          length: Um
        }, ((mm, Hm) => (0, Nm.jsx)("div", {
          ref: mm => {
            Pm.current[Hm] = mm
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Nm.jsx)(Fm.g, {})
        }, Hm)))
      })
    }
    var jm = Um(5481);
    const Zm = 2600,
      Cm = 1900,
      nm = 260,
      om = 600,
      zm = 600,
      Jm = 600,
      um = new Set(["Escape", "Enter", " "]),
      Tm = 240,
      em = 250,
      Sm = 580,
      rm = 920,
      gm = 1200,
      ym = [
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
      Em = [{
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

    function Vm(mm) {
      var Hm;
      let {
        bought: Um
      } = mm;
      const {
        t: xm
      } = (0, Dm.I)(), [Rm, lm] = (0, dm.useState)("load"), [pm, Mm] = (0, dm.useState)(null), [Km, cm] = (0, dm.useState)(!1), [Xm] = (0, dm.useState)(Bm.c), Vm = (0, dm.useRef)(null), Wm = (0, dm.useRef)(null), Om = (0, dm.useRef)(Rm);
      Om.current = Rm;
      const fm = null !== (Hm = Em[Um.tier]) && void 0 !== Hm ? Hm : Em[0],
        Gm = bm.d[Um.tier],
        wm = Um.bonus > 0 && null !== Um.bonusTrack,
        [Ym, im] = (0, dm.useState)(Xm);
      (0, am.g)(Ym ? "unseen" : null), (0, dm.useEffect)((() => {
        const mm = setTimeout((() => {
          im(!0)
        }), em + 100);
        return () => {
          clearTimeout(mm)
        }
      }), []);
      const mH = !Xm && void 0 !== Um.heldInWallet,
        HH = (0, dm.useRef)(null),
        [UH, dH] = (0, dm.useState)(!1);

      function xH() {
        var mm;
        let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Om.current) return;
        const Um = mH ? function() {
          for (const mm of Im.f.getLandings(Im.b))
            if (qm(mm)) return mm;
          return null
        }() : null;
        if (mH && null === Um && null === HH.current && !Hm) return cm(!0), void setTimeout((() => {
          BH.current(!0)
        }));
        const dm = null !== Um && void 0 !== Um ? Um : mH ? HH.current : null,
          xm = null === (mm = Vm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
        null !== dm && void 0 !== xm ? (dH(null === Um), Mm({
          landing: dm,
          fromX: xm.left + xm.width / 2,
          fromY: xm.top + xm.height / 2
        }), lm("fly")) : lm("exit")
      }

      function AH() {
        const mm = Wm.current;
        "fly" === Om.current ? (0, km.f)(Um) : "show" === Om.current && null !== mm && performance.now() - mm >= Jm && xH()
      }
      const DH = (0, dm.useRef)(AH);
      DH.current = AH;
      const BH = (0, dm.useRef)(xH);
      BH.current = xH, (0, dm.useEffect)((() => {
        const mm = document.activeElement;
        mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
        const Hm = mm => {
          (um.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), um.has(mm.key) && !mm.repeat && DH.current())
        };
        return window.addEventListener("keydown", Hm, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", Hm, {
            capture: !0
          })
        }
      }), []);
      const [PH, LH] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        let mm = !0;
        const Hm = () => {
            mm && LH(!0)
          },
          Um = setTimeout(Hm, zm),
          dm = Vm.current;
        dm && dm.decode().then(Hm, Hm);
        for (const xm of jm.c) Pm.soundManager.preload(xm);
        return () => {
          mm = !1, clearTimeout(Um)
        }
      }), []), (0, dm.useEffect)((() => {
        PH && Ym && lm((mm => "load" === mm ? "show" : mm))
      }), [PH, Ym]), (0, dm.useEffect)((() => {
        if ("show" === Rm) {
          Wm.current = performance.now();
          const mm = [setTimeout((() => {
            Qm(fm.sting, .7)
          }), Tm), setTimeout((() => {
            Qm("exp_collect", .4)
          }), Sm), setTimeout((() => {
            cm(!0)
          }), gm), setTimeout((() => {
            wm && Qm("harp_pling", .35)
          }), rm), setTimeout((() => {
            mH && BH.current()
          }), Cm), setTimeout((() => {
            lm("exit")
          }), Zm)];
          return () => {
            for (const Hm of mm) clearTimeout(Hm)
          }
        }
        if ("exit" === Rm) {
          const mm = setTimeout((() => {
            (0, km.f)(Um)
          }), Xm ? 0 : nm);
          return () => {
            clearTimeout(mm)
          }
        }
      }), [Rm, fm, wm, Um, Xm, mH]);
      const FH = Um.amount + Um.bonus;
      return (0, Nm.jsx)(Lm.d, {
        className: "GemsBoughtScreen",
        close: AH,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Nm.jsxs)("div", {
          className: Am()("GemsBought", `GemsBought_${Rm}`, `GemsBought_tier${Um.tier}`, {
            GemsBoughtBig: fm.big,
            GemsBoughtOwnWallet: UH
          }),
          style: {
            "--reachScale": fm.reach,
            "--stampFrom": fm.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": xm("gemsBought:label", {
            amount: FH.toLocaleString()
          }),
          children: [(0, Nm.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: mm => {
              mm.target === mm.currentTarget && im(!0)
            }
          }), (0, Nm.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Nm.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Nm.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Nm.jsx)("div", {
              className: "GemsBoughtRing"
            }), fm.big && (0, Nm.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Nm.jsx)("div", {
              className: "GemsBoughtShards",
              children: ym.slice(0, fm.shards).map(((mm, Hm) => {
                let [Um, dm] = mm;
                return (0, Nm.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Um}deg`,
                    "--reach": dm,
                    "--delay": Hm % 4 * 25 + "ms"
                  },
                  children: (0, Nm.jsx)(Fm.g, {})
                }, Hm)
              }))
            }), (0, Nm.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Nm.jsx)("img", {
                ref: Vm,
                className: "GemsBoughtPile",
                src: Gm,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Nm.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Nm.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: xm("gemsBought:title")
            }), (0, Nm.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Nm.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Nm.jsx)(Fm.g, {}), (0, Nm.jsx)("span", {
                children: Um.amount.toLocaleString()
              })]
            }), (0, Nm.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: xm("gemsBought:superGems")
            }), wm && (0, Nm.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Nm.jsx)(hm.d, {
                track: Um.bonusTrack,
                compact: !0,
                kicker: xm("seasonPass:title"),
                name: xm("superGemBonuses:bonus", {
                  bonus: Um.bonus.toLocaleString()
                })
              })
            })]
          }), mH && (Km || null !== pm) && (0, Nm.jsxs)(Nm.Fragment, {
            children: [(0, Nm.jsx)(sm, {
              ref: HH,
              counting: UH
            }), (0, Nm.jsx)(tm, {
              flight: pm,
              count: fm.walletGems,
              total: FH,
              endAfterMs: UH ? om : void 0,
              takeHeld: () => (0, km.J)(Um),
              onDone: () => {
                UH ? lm("exit") : (0, km.f)(Um)
              }
            })]
          }), (0, Nm.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": xm("gemsBought:tapToContinue"),
            onClick: AH
          })]
        })
      })
    }
  },
  39760: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      soundManager: () => Im,
      soundVolumes: () => Rm
    });
    var dm = Um(14223),
      xm = Um(8652),
      Am = Um(14212),
      Dm = Um(39766),
      Bm = Um(39786),
      Pm = Um(17),
      Lm = Um(14),
      Fm = Um(39775),
      hm = Um(14225),
      bm = Um(14233),
      am = Um(14215),
      km = Um(39778);
    const Rm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class lm {
      constructor(mm, Hm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
          src: [...(0, dm.u)(mm).src],
          pool: 15
        }), "sound")
      }
      play() {
        const mm = this._howl.play(Am.e);
        (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
        const Hm = {
          stop: () => {
            var Um;
            return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
          },
          fade: (Um, dm, xm) => {
            var Am;
            return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
          },
          rate: Um => {
            var dm;
            return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
          },
          setRelativeVolume: Um => {
            if (Um > 1) throw new Error("Volume should be <= 1");
            const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
              xm = this.liveHowl();
            return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
          }
        };
        return Hm
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Am.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const Im = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
        }))
      }
      play(mm, Hm) {
        const Um = this.loadSound(this.stereoSounds, mm).play();
        return Um.setRelativeVolume(Hm), Um
      }
      preload(mm) {
        const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
        if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
      }
      preloadAtIdle(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
        const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const xm of Um) this.idlePreloads.add(xm);
        const dm = this.idlePreloadGeneration;
        (0, hm.e)(Um, {
          ...Hm,
          Pm: () => dm !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (Hm) {
              return Promise.reject(Hm)
            }
          }
        })
      }
      loadSound(mm, Hm) {
        const Um = mm[Hm];
        if (Um) return Um;
        const xm = this.makeSound(mm, Hm);
        for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
          var Am;
          mm[Dm] || this.makeSound(mm, Dm)
        }
        return xm
      }
      makeSound(mm, Hm) {
        (0, am.i)(Hm);
        const Um = new lm(Hm, Lm.d.get("soundVolume"));
        return mm[Hm] = Um, Um
      }
      freeSoundsAfterGame() {
        (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);