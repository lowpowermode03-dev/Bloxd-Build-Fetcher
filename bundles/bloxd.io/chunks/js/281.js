export const id = 281;
export const ids = [281, 282];
export const modules = {
  39507: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      GemsBought: () => SK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(3815),
      rK = iK(39513),
      QK = iK(7700),
      WK = iK(4942),
      UK = iK(5804),
      vK = iK(4031),
      sK = iK(6716),
      jK = iK(5609),
      tK = iK(3389),
      RK = iK(5454),
      cK = iK(5460),
      PK = iK(1368);
    const uK = (0, pK.forwardRef)((function(KK, wK) {
        var iK, pK;
        let {
          counting: aK
        } = KK;
        const AK = null !== (iK = null === (pK = (0, tK.g)(RK.premiumCurrencyWalletStore, !1).data) || void 0 === pK ? void 0 : pK.balance) && void 0 !== iK ? iK : null,
          XK = (0, cK.m)(cK.d, null !== AK && void 0 !== AK ? AK : 0, aK);
        return (0, PK.jsx)("div", {
          ref: wK,
          className: "GemsBoughtWallet",
          children: (0, PK.jsx)(WK.k, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === AK ? null : XK
          })
        })
      })),
      YK = 520,
      qK = 220,
      gK = 100;

    function IK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const pK = rK.soundManager.play(KK, wK);
        1 !== iK && pK.rate(iK)
      } catch (pK) {
        console.warn("[gems-bought] a sound failed to play", pK)
      }
    }

    function LK(KK) {
      const wK = KK.getBoundingClientRect();
      if (0 === wK.width || 0 === wK.height) return !1;
      for (const iK of document.elementsFromPoint(wK.left + wK.width / 2, wK.top + wK.height / 2))
        if (null === iK.closest(".GemsBoughtScreen")) {
          if (KK.contains(iK)) return !0;
          if (!hK(iK)) return !1
        } return !1
    }
    const HK = .9;

    function hK(KK) {
      return !(KK instanceof HTMLImageElement || KK instanceof HTMLCanvasElement || KK instanceof HTMLVideoElement || KK instanceof HTMLIFrameElement || KK instanceof SVGElement) && [null, "::before", "::after"].every((wK => function(KK) {
        var wK;
        if ("none" !== KK.backgroundImage) return !1;
        const iK = null === (wK = /rgba?\(([^)]*)\)/.exec(KK.backgroundColor)) || void 0 === wK ? void 0 : wK[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === KK.backgroundColor || void 0 !== iK && Number(iK) < HK
      }(getComputedStyle(KK, wK))))
    }

    function NK(KK) {
      let {
        flight: wK,
        count: iK,
        total: aK,
        endAfterMs: AK = gK,
        takeHeld: XK,
        onDone: VK
      } = KK;
      const rK = (0, pK.useRef)([]),
        QK = (0, pK.useRef)(VK);
      QK.current = VK;
      const UK = (0, pK.useRef)(XK);
      UK.current = XK;
      const vK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => {
        if (null === wK) return;
        const {
          landing: KK,
          fromX: pK,
          fromY: XK
        } = wK, VK = KK.getBoundingClientRect(), WK = VK.left + VK.width / 2, sK = VK.top + VK.height / 2, jK = null === vK.current;
        vK.current ??= UK.current();
        const tK = vK.current > 0 ? vK.current : aK,
          RK = Math.floor(tK / iK);
        let PK, uK = tK;
        cK.f.addInFlight(cK.d, jK ? tK - vK.current : tK);
        const gK = rK.current.slice(0, iK).map(((wK, aK) => {
          const VK = (120 * aK / Math.max(1, iK - 1) - 150) * Math.PI / 180,
            rK = 70 + 37 * aK % 41,
            UK = pK + Math.cos(VK) * rK,
            vK = XK + Math.sin(VK) * rK,
            jK = aK === iK - 1,
            tK = wK.animate([{
              transform: `translate(${pK}px, ${XK}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${UK}px, ${vK}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${UK}px, ${vK+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${WK}px, ${sK}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: YK,
              delay: iK > 1 ? qK * aK / (iK - 1) : 0,
              fill: "both"
            });
          return tK.onfinish = () => {
            wK.style.visibility = "hidden";
            const pK = jK ? uK : RK;
            uK -= pK, cK.f.addInFlight(cK.d, -pK), KK.animate([{
              scale: jK ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: jK ? 380 : 140,
              easing: "ease-out"
            }), IK(jK ? "rpgHandleCoins1" : "pickUp", jK ? .45 : .3, jK ? 1 : 1 + .5 * aK / Math.max(1, iK - 1)), jK && (PK = setTimeout((() => {
              QK.current()
            }), AK))
          }, tK
        }));
        return () => {
          clearTimeout(PK);
          for (const KK of gK) KK.onfinish = null, KK.cancel();
          cK.f.addInFlight(cK.d, -uK)
        }
      }), [wK, iK, aK, AK]), (0, PK.jsx)(PK.Fragment, {
        children: Array.from({
          length: iK
        }, ((KK, wK) => (0, PK.jsx)("div", {
          ref: KK => {
            rK.current[wK] = KK
          },
          className: "GemsBoughtFlyingGem",
          children: (0, PK.jsx)(WK.n, {})
        }, wK)))
      })
    }
    var bK = iK(5601);
    const CK = 2600,
      DK = 1900,
      JK = 260,
      MK = 600,
      OK = 600,
      dK = 600,
      fK = new Set(["Escape", "Enter", " "]),
      eK = 240,
      oK = 250,
      FK = 580,
      ZK = 920,
      xK = 1200,
      yK = [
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
      zK = [{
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

    function SK(KK) {
      var wK;
      let {
        bought: iK
      } = KK;
      const {
        t: aK
      } = (0, XK.C)(), [tK, RK] = (0, pK.useState)("load"), [YK, qK] = (0, pK.useState)(null), [gK, HK] = (0, pK.useState)(!1), [hK] = (0, pK.useState)(VK.b), SK = (0, pK.useRef)(null), mK = (0, pK.useRef)(null), TK = (0, pK.useRef)(tK);
      TK.current = tK;
      const GK = null !== (wK = zK[iK.tier]) && void 0 !== wK ? wK : zK[0],
        EK = vK.c[iK.tier],
        kK = iK.bonus > 0 && null !== iK.bonusTrack,
        [lK, nK] = (0, pK.useState)(hK);
      (0, sK.d)(lK ? "unseen" : null), (0, pK.useEffect)((() => {
        const KK = setTimeout((() => {
          nK(!0)
        }), oK + 100);
        return () => {
          clearTimeout(KK)
        }
      }), []);
      const BK = !hK && void 0 !== iK.heldInWallet,
        Kw = (0, pK.useRef)(null),
        [ww, iw] = (0, pK.useState)(!1);

      function pw() {
        var KK;
        let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== TK.current) return;
        const iK = BK ? function() {
          for (const KK of cK.f.getLandings(cK.d))
            if (LK(KK)) return KK;
          return null
        }() : null;
        if (BK && null === iK && null === Kw.current && !wK) return HK(!0), void setTimeout((() => {
          Xw.current(!0)
        }));
        const pK = null !== iK && void 0 !== iK ? iK : BK ? Kw.current : null,
          aK = null === (KK = SK.current) || void 0 === KK ? void 0 : KK.getBoundingClientRect();
        null !== pK && void 0 !== aK ? (iw(null === iK), qK({
          landing: pK,
          fromX: aK.left + aK.width / 2,
          fromY: aK.top + aK.height / 2
        }), RK("fly")) : RK("exit")
      }

      function aw() {
        const KK = mK.current;
        "fly" === TK.current ? (0, jK.h)(iK) : "show" === TK.current && null !== KK && performance.now() - KK >= dK && pw()
      }
      const Aw = (0, pK.useRef)(aw);
      Aw.current = aw;
      const Xw = (0, pK.useRef)(pw);
      Xw.current = pw, (0, pK.useEffect)((() => {
        const KK = document.activeElement;
        KK instanceof HTMLElement && !KK.matches("input, textarea, [contenteditable]") && KK.blur();
        const wK = KK => {
          (fK.has(KK.key) || "Tab" === KK.key) && (KK.preventDefault(), KK.stopImmediatePropagation(), fK.has(KK.key) && !KK.repeat && Aw.current())
        };
        return window.addEventListener("keydown", wK, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", wK, {
            capture: !0
          })
        }
      }), []);
      const [Vw, rw] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        let KK = !0;
        const wK = () => {
            KK && rw(!0)
          },
          iK = setTimeout(wK, OK),
          pK = SK.current;
        pK && pK.decode().then(wK, wK);
        for (const aK of bK.e) rK.soundManager.preload(aK);
        return () => {
          KK = !1, clearTimeout(iK)
        }
      }), []), (0, pK.useEffect)((() => {
        Vw && lK && RK((KK => "load" === KK ? "show" : KK))
      }), [Vw, lK]), (0, pK.useEffect)((() => {
        if ("show" === tK) {
          mK.current = performance.now();
          const KK = [setTimeout((() => {
            IK(GK.sting, .7)
          }), eK), setTimeout((() => {
            IK("exp_collect", .4)
          }), FK), setTimeout((() => {
            HK(!0)
          }), xK), setTimeout((() => {
            kK && IK("harp_pling", .35)
          }), ZK), setTimeout((() => {
            BK && Xw.current()
          }), DK), setTimeout((() => {
            RK("exit")
          }), CK)];
          return () => {
            for (const wK of KK) clearTimeout(wK)
          }
        }
        if ("exit" === tK) {
          const KK = setTimeout((() => {
            (0, jK.h)(iK)
          }), hK ? 0 : JK);
          return () => {
            clearTimeout(KK)
          }
        }
      }), [tK, GK, kK, iK, hK, BK]);
      const Qw = iK.amount + iK.bonus;
      return (0, PK.jsx)(QK.b, {
        className: "GemsBoughtScreen",
        close: aw,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, PK.jsxs)("div", {
          className: AK()("GemsBought", `GemsBought_${tK}`, `GemsBought_tier${iK.tier}`, {
            GemsBoughtBig: GK.big,
            GemsBoughtOwnWallet: ww
          }),
          style: {
            "--reachScale": GK.reach,
            "--stampFrom": GK.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": aK("gemsBought:label", {
            amount: Qw.toLocaleString()
          }),
          children: [(0, PK.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: KK => {
              KK.target === KK.currentTarget && nK(!0)
            }
          }), (0, PK.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, PK.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, PK.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, PK.jsx)("div", {
              className: "GemsBoughtRing"
            }), GK.big && (0, PK.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, PK.jsx)("div", {
              className: "GemsBoughtShards",
              children: yK.slice(0, GK.shards).map(((KK, wK) => {
                let [iK, pK] = KK;
                return (0, PK.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${iK}deg`,
                    "--reach": pK,
                    "--delay": wK % 4 * 25 + "ms"
                  },
                  children: (0, PK.jsx)(WK.n, {})
                }, wK)
              }))
            }), (0, PK.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, PK.jsx)("img", {
                ref: SK,
                className: "GemsBoughtPile",
                src: EK,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, PK.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, PK.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: aK("gemsBought:title")
            }), (0, PK.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, PK.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, PK.jsx)(WK.n, {}), (0, PK.jsx)("span", {
                children: iK.amount.toLocaleString()
              })]
            }), (0, PK.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: aK("gemsBought:superGems")
            }), kK && (0, PK.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, PK.jsx)(UK.b, {
                track: iK.bonusTrack,
                compact: !0,
                kicker: aK("seasonPass:title"),
                name: aK("superGemBonuses:bonus", {
                  bonus: iK.bonus.toLocaleString()
                })
              })
            })]
          }), BK && (gK || null !== YK) && (0, PK.jsxs)(PK.Fragment, {
            children: [(0, PK.jsx)(uK, {
              ref: Kw,
              counting: ww
            }), (0, PK.jsx)(NK, {
              flight: YK,
              count: GK.walletGems,
              total: Qw,
              endAfterMs: ww ? MK : void 0,
              takeHeld: () => (0, jK.D)(iK),
              onDone: () => {
                ww ? RK("exit") : (0, jK.h)(iK)
              }
            })]
          }), (0, PK.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": aK("gemsBought:tapToContinue"),
            onClick: aw
          })]
        })
      })
    }
  },
  39513: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      soundManager: () => cK,
      soundVolumes: () => tK
    });
    var pK = iK(14391),
      aK = iK(8708),
      AK = iK(14377),
      XK = iK(39517),
      VK = iK(39542),
      rK = iK(29),
      QK = iK(26),
      WK = iK(39526),
      UK = iK(14398),
      vK = iK(14400),
      sK = iK(14385),
      jK = iK(39535);
    const tK = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class RK {
      constructor(KK, wK) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new VK.h, this._volumeMultiplier.setMultiplierType("globalVolume", wK), this._howl = (0, XK.countDecodesAs)(new aK.Howl({
          src: [...(0, pK.w)(KK).src],
          pool: 15
        }), "sound")
      }
      play() {
        const KK = this._howl.play(AK.b);
        (0, AK.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), KK);
        const wK = {
          stop: () => {
            var iK;
            return null === (iK = this.liveHowl()) || void 0 === iK || iK.stop(KK), wK
          },
          fade: (iK, pK, aK) => {
            var AK;
            return null === (AK = this.liveHowl()) || void 0 === AK || AK.fade(iK, pK, aK, KK), wK
          },
          rate: iK => {
            var pK;
            return null === (pK = this.liveHowl()) || void 0 === pK || pK.rate(iK, KK), wK
          },
          setRelativeVolume: iK => {
            if (iK > 1) throw new Error("Volume should be <= 1");
            const pK = QK.e.get("soundOnFromAd") ? iK : 0,
              aK = this.liveHowl();
            return aK && (0, AK.d)(aK, Math.min(1, pK * this._volumeMultiplier.getTotalMultipliedVal()), KK), wK
          }
        };
        return wK
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AK.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(KK) {
        this._volumeMultiplier.setMultiplierType("globalVolume", KK), this._howl.volume(KK)
      }
    }
    const cK = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rK.m.subscribe("appManagerUpdated|soundVolume", (KK => {
          for (const wK of Object.values(this.stereoSounds)) wK.setGlobalVolume(KK)
        }))
      }
      play(KK, wK) {
        const iK = this.loadSound(this.stereoSounds, KK).play();
        return iK.setRelativeVolume(wK), iK
      }
      preload(KK) {
        const wK = (0, pK.o)(KK) ? [KK] : (0, pK.z)(KK);
        if (0 === wK.length) throw new Error(`Invalid sound name ${KK} (no sound has it or starts with it)`);
        for (const iK of wK) this.loadSound(this.stereoSounds, iK)
      }
      preloadAtIdle(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vK.g;
        const iK = KK.filter((KK => !this.idlePreloads.has(KK)));
        for (const aK of iK) this.idlePreloads.add(aK);
        const pK = this.idlePreloadGeneration;
        (0, UK.c)(iK, {
          ...wK,
          VK: () => pK !== this.idlePreloadGeneration,
          fetchFile: KK => {
            this.idlePreloads.delete(KK);
            try {
              return this.preload(KK), Promise.resolve()
            } catch (wK) {
              return Promise.reject(wK)
            }
          }
        })
      }
      loadSound(KK, wK) {
        const iK = KK[wK];
        if (iK) return iK;
        const aK = this.makeSound(KK, wK);
        for (const XK of null !== (AK = (0, pK.s)(wK)) && void 0 !== AK ? AK : []) {
          var AK;
          KK[XK] || this.makeSound(KK, XK)
        }
        return aK
      }
      makeSound(KK, wK) {
        (0, sK.f)(wK);
        const iK = new RK(wK, QK.e.get("soundVolume"));
        return KK[wK] = iK, iK
      }
      freeSoundsAfterGame() {
        (0, jK.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [KK, wK] of Object.entries(this.stereoSounds)) !WK.d.has((0, pK.j)(KK)) && wK.loaded() && (wK.unloadOnceIdle(), delete this.stereoSounds[KK])
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);