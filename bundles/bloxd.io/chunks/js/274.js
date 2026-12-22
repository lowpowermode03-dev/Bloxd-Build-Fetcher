export const id = 274;
export const ids = [274, 275];
export const modules = {
  38967: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      GemsBought: () => SF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(4492),
      uF = yF(38972),
      HF = yF(6983),
      NF = yF(4183),
      rF = yF(4997),
      AF = yF(3239),
      CF = yF(6086),
      JF = yF(4753),
      GF = yF(4656),
      eF = yF(4648),
      bF = yF(4658),
      vF = yF(1343);
    const QF = (0, EF.forwardRef)((function(FF, LF) {
        var yF, EF;
        let {
          counting: VF
        } = FF;
        const UF = null !== (yF = null === (EF = (0, GF.h)(eF.premiumCurrencyWalletStore, !1).data) || void 0 === EF ? void 0 : EF.balance) && void 0 !== yF ? yF : null,
          ZF = (0, bF.h)(bF.b, null !== UF && void 0 !== UF ? UF : 0, VF);
        return (0, vF.jsx)("div", {
          ref: LF,
          className: "GemsBoughtWallet",
          children: (0, vF.jsx)(NF.j, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === UF ? null : ZF
          })
        })
      })),
      MF = 520,
      wF = 220,
      aF = 100;

    function RF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const EF = uF.soundManager.play(FF, LF);
        1 !== yF && EF.rate(yF)
      } catch (EF) {
        console.warn("[gems-bought] a sound failed to play", EF)
      }
    }

    function qF(FF) {
      const LF = FF.getBoundingClientRect();
      if (0 === LF.width || 0 === LF.height) return !1;
      for (const yF of document.elementsFromPoint(LF.left + LF.width / 2, LF.top + LF.height / 2))
        if (null === yF.closest(".GemsBoughtScreen")) {
          if (FF.contains(yF)) return !0;
          if (!fF(yF)) return !1
        } return !1
    }
    const gF = .9;

    function fF(FF) {
      return !(FF instanceof HTMLImageElement || FF instanceof HTMLCanvasElement || FF instanceof HTMLVideoElement || FF instanceof HTMLIFrameElement || FF instanceof SVGElement) && [null, "::before", "::after"].every((LF => function(FF) {
        var LF;
        if ("none" !== FF.backgroundImage) return !1;
        const yF = null === (LF = /rgba?\(([^)]*)\)/.exec(FF.backgroundColor)) || void 0 === LF ? void 0 : LF[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === FF.backgroundColor || void 0 !== yF && Number(yF) < gF
      }(getComputedStyle(FF, LF))))
    }

    function tF(FF) {
      let {
        flight: LF,
        count: yF,
        total: VF,
        endAfterMs: UF = aF,
        takeHeld: ZF,
        onDone: pF
      } = FF;
      const uF = (0, EF.useRef)([]),
        HF = (0, EF.useRef)(pF);
      HF.current = pF;
      const rF = (0, EF.useRef)(ZF);
      rF.current = ZF;
      const AF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => {
        if (null === LF) return;
        const {
          landing: FF,
          fromX: EF,
          fromY: ZF
        } = LF, pF = FF.getBoundingClientRect(), NF = pF.left + pF.width / 2, CF = pF.top + pF.height / 2, JF = null === AF.current;
        AF.current ??= rF.current();
        const GF = AF.current > 0 ? AF.current : VF,
          eF = Math.floor(GF / yF);
        let vF, QF = GF;
        bF.d.addInFlight(bF.b, JF ? GF - AF.current : GF);
        const aF = uF.current.slice(0, yF).map(((LF, VF) => {
          const pF = (120 * VF / Math.max(1, yF - 1) - 150) * Math.PI / 180,
            uF = 70 + 37 * VF % 41,
            rF = EF + Math.cos(pF) * uF,
            AF = ZF + Math.sin(pF) * uF,
            JF = VF === yF - 1,
            GF = LF.animate([{
              transform: `translate(${EF}px, ${ZF}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${rF}px, ${AF}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${rF}px, ${AF+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${NF}px, ${CF}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: MF,
              delay: yF > 1 ? wF * VF / (yF - 1) : 0,
              fill: "both"
            });
          return GF.onfinish = () => {
            LF.style.visibility = "hidden";
            const EF = JF ? QF : eF;
            QF -= EF, bF.d.addInFlight(bF.b, -EF), FF.animate([{
              scale: JF ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: JF ? 380 : 140,
              easing: "ease-out"
            }), RF(JF ? "rpgHandleCoins1" : "pickUp", JF ? .45 : .3, JF ? 1 : 1 + .5 * VF / Math.max(1, yF - 1)), JF && (vF = setTimeout((() => {
              HF.current()
            }), UF))
          }, GF
        }));
        return () => {
          clearTimeout(vF);
          for (const FF of aF) FF.onfinish = null, FF.cancel();
          bF.d.addInFlight(bF.b, -QF)
        }
      }), [LF, yF, VF, UF]), (0, vF.jsx)(vF.Fragment, {
        children: Array.from({
          length: yF
        }, ((FF, LF) => (0, vF.jsx)("div", {
          ref: FF => {
            uF.current[LF] = FF
          },
          className: "GemsBoughtFlyingGem",
          children: (0, vF.jsx)(NF.n, {})
        }, LF)))
      })
    }
    var XF = yF(4748);
    const kF = 2600,
      PF = 1900,
      nF = 260,
      IF = 600,
      DF = 600,
      WF = 600,
      KF = new Set(["Escape", "Enter", " "]),
      cF = 240,
      mF = 250,
      hF = 580,
      zF = 920,
      BF = 1200,
      oF = [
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
      sF = [{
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

    function SF(FF) {
      var LF;
      let {
        bought: yF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), [GF, eF] = (0, EF.useState)("load"), [MF, wF] = (0, EF.useState)(null), [aF, gF] = (0, EF.useState)(!1), [fF] = (0, EF.useState)(pF.b), SF = (0, EF.useRef)(null), lF = (0, EF.useRef)(null), OF = (0, EF.useRef)(GF);
      OF.current = GF;
      const jF = null !== (LF = sF[yF.tier]) && void 0 !== LF ? LF : sF[0],
        YF = AF.d[yF.tier],
        xF = yF.bonus > 0 && null !== yF.bonusTrack,
        [TF, iF] = (0, EF.useState)(fF);
      (0, CF.d)(TF ? "unseen" : null), (0, EF.useEffect)((() => {
        const FF = setTimeout((() => {
          iF(!0)
        }), mF + 100);
        return () => {
          clearTimeout(FF)
        }
      }), []);
      const dF = !fF && void 0 !== yF.heldInWallet,
        FL = (0, EF.useRef)(null),
        [LL, yL] = (0, EF.useState)(!1);

      function EL() {
        var FF;
        let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== OF.current) return;
        const yF = dF ? function() {
          for (const FF of bF.d.getLandings(bF.b))
            if (qF(FF)) return FF;
          return null
        }() : null;
        if (dF && null === yF && null === FL.current && !LF) return gF(!0), void setTimeout((() => {
          ZL.current(!0)
        }));
        const EF = null !== yF && void 0 !== yF ? yF : dF ? FL.current : null,
          VF = null === (FF = SF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        null !== EF && void 0 !== VF ? (yL(null === yF), wF({
          landing: EF,
          fromX: VF.left + VF.width / 2,
          fromY: VF.top + VF.height / 2
        }), eF("fly")) : eF("exit")
      }

      function VL() {
        const FF = lF.current;
        "fly" === OF.current ? (0, JF.g)(yF) : "show" === OF.current && null !== FF && performance.now() - FF >= WF && EL()
      }
      const UL = (0, EF.useRef)(VL);
      UL.current = VL;
      const ZL = (0, EF.useRef)(EL);
      ZL.current = EL, (0, EF.useEffect)((() => {
        const FF = document.activeElement;
        FF instanceof HTMLElement && !FF.matches("input, textarea, [contenteditable]") && FF.blur();
        const LF = FF => {
          (KF.has(FF.key) || "Tab" === FF.key) && (FF.preventDefault(), FF.stopImmediatePropagation(), KF.has(FF.key) && !FF.repeat && UL.current())
        };
        return window.addEventListener("keydown", LF, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", LF, {
            capture: !0
          })
        }
      }), []);
      const [pL, uL] = (0, EF.useState)(!1);
      (0, EF.useEffect)((() => {
        let FF = !0;
        const LF = () => {
            FF && uL(!0)
          },
          yF = setTimeout(LF, DF),
          EF = SF.current;
        EF && EF.decode().then(LF, LF);
        for (const VF of XF.b) uF.soundManager.preload(VF);
        return () => {
          FF = !1, clearTimeout(yF)
        }
      }), []), (0, EF.useEffect)((() => {
        pL && TF && eF((FF => "load" === FF ? "show" : FF))
      }), [pL, TF]), (0, EF.useEffect)((() => {
        if ("show" === GF) {
          lF.current = performance.now();
          const FF = [setTimeout((() => {
            RF(jF.sting, .7)
          }), cF), setTimeout((() => {
            RF("exp_collect", .4)
          }), hF), setTimeout((() => {
            gF(!0)
          }), BF), setTimeout((() => {
            xF && RF("harp_pling", .35)
          }), zF), setTimeout((() => {
            dF && ZL.current()
          }), PF), setTimeout((() => {
            eF("exit")
          }), kF)];
          return () => {
            for (const LF of FF) clearTimeout(LF)
          }
        }
        if ("exit" === GF) {
          const FF = setTimeout((() => {
            (0, JF.g)(yF)
          }), fF ? 0 : nF);
          return () => {
            clearTimeout(FF)
          }
        }
      }), [GF, jF, xF, yF, fF, dF]);
      const HL = yF.amount + yF.bonus;
      return (0, vF.jsx)(HF.c, {
        className: "GemsBoughtScreen",
        close: VL,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, vF.jsxs)("div", {
          className: UF()("GemsBought", `GemsBought_${GF}`, `GemsBought_tier${yF.tier}`, {
            GemsBoughtBig: jF.big,
            GemsBoughtOwnWallet: LL
          }),
          style: {
            "--reachScale": jF.reach,
            "--stampFrom": jF.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": VF("gemsBought:label", {
            amount: HL.toLocaleString()
          }),
          children: [(0, vF.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: FF => {
              FF.target === FF.currentTarget && iF(!0)
            }
          }), (0, vF.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, vF.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, vF.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, vF.jsx)("div", {
              className: "GemsBoughtRing"
            }), jF.big && (0, vF.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, vF.jsx)("div", {
              className: "GemsBoughtShards",
              children: oF.slice(0, jF.shards).map(((FF, LF) => {
                let [yF, EF] = FF;
                return (0, vF.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${yF}deg`,
                    "--reach": EF,
                    "--delay": LF % 4 * 25 + "ms"
                  },
                  children: (0, vF.jsx)(NF.n, {})
                }, LF)
              }))
            }), (0, vF.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, vF.jsx)("img", {
                ref: SF,
                className: "GemsBoughtPile",
                src: YF,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, vF.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, vF.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: VF("gemsBought:title")
            }), (0, vF.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, vF.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, vF.jsx)(NF.n, {}), (0, vF.jsx)("span", {
                children: yF.amount.toLocaleString()
              })]
            }), (0, vF.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: VF("gemsBought:superGems")
            }), xF && (0, vF.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, vF.jsx)(rF.b, {
                track: yF.bonusTrack,
                compact: !0,
                kicker: VF("seasonPass:title"),
                name: VF("superGemBonuses:bonus", {
                  bonus: yF.bonus.toLocaleString()
                })
              })
            })]
          }), dF && (aF || null !== MF) && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(QF, {
              ref: FL,
              counting: LL
            }), (0, vF.jsx)(tF, {
              flight: MF,
              count: jF.walletGems,
              total: HL,
              endAfterMs: LL ? IF : void 0,
              takeHeld: () => (0, JF.y)(yF),
              onDone: () => {
                LL ? eF("exit") : (0, JF.g)(yF)
              }
            })]
          }), (0, vF.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": VF("gemsBought:tapToContinue"),
            onClick: VL
          })]
        })
      })
    }
  },
  38972: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      soundManager: () => bF,
      soundVolumes: () => GF
    });
    var EF = yF(13462),
      VF = yF(7838),
      UF = yF(13456),
      ZF = yF(38974),
      pF = yF(39019),
      uF = yF(22),
      HF = yF(15),
      NF = yF(38979),
      rF = yF(38987),
      AF = yF(38995),
      CF = yF(39002),
      JF = yF(39011);
    const GF = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eF {
      constructor(FF, LF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new pF.e, this._volumeMultiplier.setMultiplierType("globalVolume", LF), this._howl = (0, ZF.countDecodesAs)(new VF.Howl({
          src: [...(0, EF.q)(FF).src],
          pool: 15
        }), "sound")
      }
      play() {
        const FF = this._howl.play(UF.c);
        (0, UF.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), FF);
        const LF = {
          stop: () => {
            var yF;
            return null === (yF = this.liveHowl()) || void 0 === yF || yF.stop(FF), LF
          },
          fade: (yF, EF, VF) => {
            var UF;
            return null === (UF = this.liveHowl()) || void 0 === UF || UF.fade(yF, EF, VF, FF), LF
          },
          rate: yF => {
            var EF;
            return null === (EF = this.liveHowl()) || void 0 === EF || EF.rate(yF, FF), LF
          },
          setRelativeVolume: yF => {
            if (yF > 1) throw new Error("Volume should be <= 1");
            const EF = HF.b.get("soundOnFromAd") ? yF : 0,
              VF = this.liveHowl();
            return VF && (0, UF.d)(VF, Math.min(1, EF * this._volumeMultiplier.getTotalMultipliedVal()), FF), LF
          }
        };
        return LF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, UF.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
    }
    const bF = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, uF.j.subscribe("appManagerUpdated|soundVolume", (FF => {
          for (const LF of Object.values(this.stereoSounds)) LF.setGlobalVolume(FF)
        }))
      }
      play(FF, LF) {
        const yF = this.loadSound(this.stereoSounds, FF).play();
        return yF.setRelativeVolume(LF), yF
      }
      preload(FF) {
        const LF = (0, EF.j)(FF) ? [FF] : (0, EF.u)(FF);
        if (0 === LF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const yF of LF) this.loadSound(this.stereoSounds, yF)
      }
      preloadAtIdle(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.g;
        const yF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const VF of yF) this.idlePreloads.add(VF);
        const EF = this.idlePreloadGeneration;
        (0, rF.d)(yF, {
          ...LF,
          hL: () => EF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (LF) {
              return Promise.reject(LF)
            }
          }
        })
      }
      loadSound(FF, LF) {
        const yF = FF[LF];
        if (yF) return yF;
        const VF = this.makeSound(FF, LF);
        for (const ZF of null !== (UF = (0, EF.m)(LF)) && void 0 !== UF ? UF : []) {
          var UF;
          FF[ZF] || this.makeSound(FF, ZF)
        }
        return VF
      }
      makeSound(FF, LF) {
        (0, CF.e)(LF);
        const yF = new eF(LF, HF.b.get("soundVolume"));
        return FF[LF] = yF, yF
      }
      freeSoundsAfterGame() {
        (0, JF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [FF, LF] of Object.entries(this.stereoSounds)) !NF.d.has((0, EF.g)(FF)) && LF.loaded() && (LF.unloadOnceIdle(), delete this.stereoSounds[FF])
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);