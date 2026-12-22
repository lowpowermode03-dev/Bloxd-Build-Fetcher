export const id = 274;
export const ids = [274, 275];
export const modules = {
  38878: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      GemsBought: () => rI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(4409),
      fI = eI(38881),
      GI = eI(6828),
      uI = eI(4089),
      yI = eI(4935),
      TI = eI(3143),
      HI = eI(5932),
      vI = eI(4680),
      cI = eI(4563),
      JI = eI(4558),
      BI = eI(4566),
      hI = eI(1336);
    const pI = (0, AI.forwardRef)((function(II, LI) {
        var eI, AI;
        let {
          counting: XI
        } = II;
        const aI = null !== (eI = null === (AI = (0, cI.i)(JI.premiumCurrencyWalletStore, !1).data) || void 0 === AI ? void 0 : AI.balance) && void 0 !== eI ? eI : null,
          KI = (0, BI.n)(BI.d, null !== aI && void 0 !== aI ? aI : 0, XI);
        return (0, hI.jsx)("div", {
          ref: LI,
          className: "GemsBoughtWallet",
          children: (0, hI.jsx)(uI.k, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === aI ? null : KI
          })
        })
      })),
      zI = 520,
      dI = 220,
      CI = 100;

    function wI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const AI = fI.soundManager.play(II, LI);
        1 !== eI && AI.rate(eI)
      } catch (AI) {
        console.warn("[gems-bought] a sound failed to play", AI)
      }
    }

    function mI(II) {
      const LI = II.getBoundingClientRect();
      if (0 === LI.width || 0 === LI.height) return !1;
      for (const eI of document.elementsFromPoint(LI.left + LI.width / 2, LI.top + LI.height / 2))
        if (null === eI.closest(".GemsBoughtScreen")) {
          if (II.contains(eI)) return !0;
          if (!sI(eI)) return !1
        } return !1
    }
    const UI = .9;

    function sI(II) {
      return !(II instanceof HTMLImageElement || II instanceof HTMLCanvasElement || II instanceof HTMLVideoElement || II instanceof HTMLIFrameElement || II instanceof SVGElement) && [null, "::before", "::after"].every((LI => function(II) {
        var LI;
        if ("none" !== II.backgroundImage) return !1;
        const eI = null === (LI = /rgba?\(([^)]*)\)/.exec(II.backgroundColor)) || void 0 === LI ? void 0 : LI[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === II.backgroundColor || void 0 !== eI && Number(eI) < UI
      }(getComputedStyle(II, LI))))
    }

    function WI(II) {
      let {
        flight: LI,
        count: eI,
        total: XI,
        endAfterMs: aI = CI,
        takeHeld: KI,
        onDone: SI
      } = II;
      const fI = (0, AI.useRef)([]),
        GI = (0, AI.useRef)(SI);
      GI.current = SI;
      const yI = (0, AI.useRef)(KI);
      yI.current = KI;
      const TI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        if (null === LI) return;
        const {
          landing: II,
          fromX: AI,
          fromY: KI
        } = LI, SI = II.getBoundingClientRect(), uI = SI.left + SI.width / 2, HI = SI.top + SI.height / 2, vI = null === TI.current;
        TI.current ??= yI.current();
        const cI = TI.current > 0 ? TI.current : XI,
          JI = Math.floor(cI / eI);
        let hI, pI = cI;
        BI.f.addInFlight(BI.d, vI ? cI - TI.current : cI);
        const CI = fI.current.slice(0, eI).map(((LI, XI) => {
          const SI = (120 * XI / Math.max(1, eI - 1) - 150) * Math.PI / 180,
            fI = 70 + 37 * XI % 41,
            yI = AI + Math.cos(SI) * fI,
            TI = KI + Math.sin(SI) * fI,
            vI = XI === eI - 1,
            cI = LI.animate([{
              transform: `translate(${AI}px, ${KI}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${yI}px, ${TI}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${yI}px, ${TI+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${uI}px, ${HI}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: zI,
              delay: eI > 1 ? dI * XI / (eI - 1) : 0,
              fill: "both"
            });
          return cI.onfinish = () => {
            LI.style.visibility = "hidden";
            const AI = vI ? pI : JI;
            pI -= AI, BI.f.addInFlight(BI.d, -AI), II.animate([{
              scale: vI ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: vI ? 380 : 140,
              easing: "ease-out"
            }), wI(vI ? "rpgHandleCoins1" : "pickUp", vI ? .45 : .3, vI ? 1 : 1 + .5 * XI / Math.max(1, eI - 1)), vI && (hI = setTimeout((() => {
              GI.current()
            }), aI))
          }, cI
        }));
        return () => {
          clearTimeout(hI);
          for (const II of CI) II.onfinish = null, II.cancel();
          BI.f.addInFlight(BI.d, -pI)
        }
      }), [LI, eI, XI, aI]), (0, hI.jsx)(hI.Fragment, {
        children: Array.from({
          length: eI
        }, ((II, LI) => (0, hI.jsx)("div", {
          ref: II => {
            fI.current[LI] = II
          },
          className: "GemsBoughtFlyingGem",
          children: (0, hI.jsx)(uI.l, {})
        }, LI)))
      })
    }
    var FI = eI(4672);
    const lI = 2600,
      nI = 1900,
      DI = 260,
      OI = 600,
      MI = 600,
      NI = 600,
      ZI = new Set(["Escape", "Enter", " "]),
      jI = 240,
      QI = 250,
      iI = 580,
      VI = 920,
      EI = 1200,
      xI = [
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
      YI = [{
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

    function rI(II) {
      var LI;
      let {
        bought: eI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), [cI, JI] = (0, AI.useState)("load"), [zI, dI] = (0, AI.useState)(null), [CI, UI] = (0, AI.useState)(!1), [sI] = (0, AI.useState)(SI.e), rI = (0, AI.useRef)(null), RI = (0, AI.useRef)(null), qI = (0, AI.useRef)(cI);
      qI.current = cI;
      const tI = null !== (LI = YI[eI.tier]) && void 0 !== LI ? LI : YI[0],
        gI = TI.c[eI.tier],
        PI = eI.bonus > 0 && null !== eI.bonusTrack,
        [bI, kI] = (0, AI.useState)(sI);
      (0, HI.f)(bI ? "unseen" : null), (0, AI.useEffect)((() => {
        const II = setTimeout((() => {
          kI(!0)
        }), QI + 100);
        return () => {
          clearTimeout(II)
        }
      }), []);
      const oI = !sI && void 0 !== eI.heldInWallet,
        IL = (0, AI.useRef)(null),
        [LL, eL] = (0, AI.useState)(!1);

      function AL() {
        var II;
        let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== qI.current) return;
        const eI = oI ? function() {
          for (const II of BI.f.getLandings(BI.d))
            if (mI(II)) return II;
          return null
        }() : null;
        if (oI && null === eI && null === IL.current && !LI) return UI(!0), void setTimeout((() => {
          KL.current(!0)
        }));
        const AI = null !== eI && void 0 !== eI ? eI : oI ? IL.current : null,
          XI = null === (II = rI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        null !== AI && void 0 !== XI ? (eL(null === eI), dI({
          landing: AI,
          fromX: XI.left + XI.width / 2,
          fromY: XI.top + XI.height / 2
        }), JI("fly")) : JI("exit")
      }

      function XL() {
        const II = RI.current;
        "fly" === qI.current ? (0, vI.k)(eI) : "show" === qI.current && null !== II && performance.now() - II >= NI && AL()
      }
      const aL = (0, AI.useRef)(XL);
      aL.current = XL;
      const KL = (0, AI.useRef)(AL);
      KL.current = AL, (0, AI.useEffect)((() => {
        const II = document.activeElement;
        II instanceof HTMLElement && !II.matches("input, textarea, [contenteditable]") && II.blur();
        const LI = II => {
          (ZI.has(II.key) || "Tab" === II.key) && (II.preventDefault(), II.stopImmediatePropagation(), ZI.has(II.key) && !II.repeat && aL.current())
        };
        return window.addEventListener("keydown", LI, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", LI, {
            capture: !0
          })
        }
      }), []);
      const [SL, fL] = (0, AI.useState)(!1);
      (0, AI.useEffect)((() => {
        let II = !0;
        const LI = () => {
            II && fL(!0)
          },
          eI = setTimeout(LI, MI),
          AI = rI.current;
        AI && AI.decode().then(LI, LI);
        for (const XI of FI.c) fI.soundManager.preload(XI);
        return () => {
          II = !1, clearTimeout(eI)
        }
      }), []), (0, AI.useEffect)((() => {
        SL && bI && JI((II => "load" === II ? "show" : II))
      }), [SL, bI]), (0, AI.useEffect)((() => {
        if ("show" === cI) {
          RI.current = performance.now();
          const II = [setTimeout((() => {
            wI(tI.sting, .7)
          }), jI), setTimeout((() => {
            wI("exp_collect", .4)
          }), iI), setTimeout((() => {
            UI(!0)
          }), EI), setTimeout((() => {
            PI && wI("harp_pling", .35)
          }), VI), setTimeout((() => {
            oI && KL.current()
          }), nI), setTimeout((() => {
            JI("exit")
          }), lI)];
          return () => {
            for (const LI of II) clearTimeout(LI)
          }
        }
        if ("exit" === cI) {
          const II = setTimeout((() => {
            (0, vI.k)(eI)
          }), sI ? 0 : DI);
          return () => {
            clearTimeout(II)
          }
        }
      }), [cI, tI, PI, eI, sI, oI]);
      const GL = eI.amount + eI.bonus;
      return (0, hI.jsx)(GI.b, {
        className: "GemsBoughtScreen",
        close: XL,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, hI.jsxs)("div", {
          className: aI()("GemsBought", `GemsBought_${cI}`, `GemsBought_tier${eI.tier}`, {
            GemsBoughtBig: tI.big,
            GemsBoughtOwnWallet: LL
          }),
          style: {
            "--reachScale": tI.reach,
            "--stampFrom": tI.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": XI("gemsBought:label", {
            amount: GL.toLocaleString()
          }),
          children: [(0, hI.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: II => {
              II.target === II.currentTarget && kI(!0)
            }
          }), (0, hI.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, hI.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, hI.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, hI.jsx)("div", {
              className: "GemsBoughtRing"
            }), tI.big && (0, hI.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, hI.jsx)("div", {
              className: "GemsBoughtShards",
              children: xI.slice(0, tI.shards).map(((II, LI) => {
                let [eI, AI] = II;
                return (0, hI.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${eI}deg`,
                    "--reach": AI,
                    "--delay": LI % 4 * 25 + "ms"
                  },
                  children: (0, hI.jsx)(uI.l, {})
                }, LI)
              }))
            }), (0, hI.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, hI.jsx)("img", {
                ref: rI,
                className: "GemsBoughtPile",
                src: gI,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, hI.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, hI.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: XI("gemsBought:title")
            }), (0, hI.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, hI.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, hI.jsx)(uI.l, {}), (0, hI.jsx)("span", {
                children: eI.amount.toLocaleString()
              })]
            }), (0, hI.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: XI("gemsBought:superGems")
            }), PI && (0, hI.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, hI.jsx)(yI.c, {
                track: eI.bonusTrack,
                compact: !0,
                kicker: XI("seasonPass:title"),
                name: XI("superGemBonuses:bonus", {
                  bonus: eI.bonus.toLocaleString()
                })
              })
            })]
          }), oI && (CI || null !== zI) && (0, hI.jsxs)(hI.Fragment, {
            children: [(0, hI.jsx)(pI, {
              ref: IL,
              counting: LL
            }), (0, hI.jsx)(WI, {
              flight: zI,
              count: tI.walletGems,
              total: GL,
              endAfterMs: LL ? OI : void 0,
              takeHeld: () => (0, vI.N)(eI),
              onDone: () => {
                LL ? JI("exit") : (0, vI.k)(eI)
              }
            })]
          }), (0, hI.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": XI("gemsBought:tapToContinue"),
            onClick: XL
          })]
        })
      })
    }
  },
  38881: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      soundManager: () => BI,
      soundVolumes: () => cI
    });
    var AI = eI(13280),
      XI = eI(7735),
      aI = eI(13274),
      KI = eI(38887),
      SI = eI(38941),
      fI = eI(29),
      GI = eI(26),
      uI = eI(38895),
      yI = eI(38901),
      TI = eI(38909),
      HI = eI(38925),
      vI = eI(38933);
    const cI = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class JI {
      constructor(II, LI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
          src: [...(0, AI.u)(II).src],
          pool: 15
        }), "sound")
      }
      play() {
        const II = this._howl.play(aI.c);
        (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
        const LI = {
          stop: () => {
            var eI;
            return null === (eI = this.liveHowl()) || void 0 === eI || eI.stop(II), LI
          },
          fade: (eI, AI, XI) => {
            var aI;
            return null === (aI = this.liveHowl()) || void 0 === aI || aI.fade(eI, AI, XI, II), LI
          },
          rate: eI => {
            var AI;
            return null === (AI = this.liveHowl()) || void 0 === AI || AI.rate(eI, II), LI
          },
          setRelativeVolume: eI => {
            if (eI > 1) throw new Error("Volume should be <= 1");
            const AI = GI.e.get("soundOnFromAd") ? eI : 0,
              XI = this.liveHowl();
            return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
          }
        };
        return LI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, aI.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
    }
    const BI = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fI.i.subscribe("appManagerUpdated|soundVolume", (II => {
          for (const LI of Object.values(this.stereoSounds)) LI.setGlobalVolume(II)
        }))
      }
      play(II, LI) {
        const eI = this.loadSound(this.stereoSounds, II).play();
        return eI.setRelativeVolume(LI), eI
      }
      preload(II) {
        const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
        if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const eI of LI) this.loadSound(this.stereoSounds, eI)
      }
      preloadAtIdle(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
        const eI = II.filter((II => !this.idlePreloads.has(II)));
        for (const XI of eI) this.idlePreloads.add(XI);
        const AI = this.idlePreloadGeneration;
        (0, yI.b)(eI, {
          ...LI,
          VL: () => AI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (LI) {
              return Promise.reject(LI)
            }
          }
        })
      }
      loadSound(II, LI) {
        const eI = II[LI];
        if (eI) return eI;
        const XI = this.makeSound(II, LI);
        for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
          var aI;
          II[KI] || this.makeSound(II, KI)
        }
        return XI
      }
      makeSound(II, LI) {
        (0, HI.e)(LI);
        const eI = new JI(LI, GI.e.get("soundVolume"));
        return II[LI] = eI, eI
      }
      freeSoundsAfterGame() {
        (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);