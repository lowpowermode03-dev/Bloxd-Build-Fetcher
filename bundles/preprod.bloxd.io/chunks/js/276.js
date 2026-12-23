export const id = 276;
export const ids = [276, 277];
export const modules = {
  38956: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      GemsBought: () => HV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(4576),
      yV = FV(38965),
      IV = FV(7017),
      dV = FV(4260),
      XV = FV(5064),
      MV = FV(3258),
      LV = FV(6095),
      jV = FV(4847),
      RV = FV(4722),
      eV = FV(4713),
      gV = FV(4725),
      YV = FV(1444);
    const wV = (0, kV.forwardRef)((function(VV, GV) {
        var FV, kV;
        let {
          counting: iV
        } = VV;
        const lV = null !== (FV = null === (kV = (0, RV.i)(eV.premiumCurrencyWalletStore, !1).data) || void 0 === kV ? void 0 : kV.balance) && void 0 !== FV ? FV : null,
          fV = (0, gV.h)(gV.d, null !== lV && void 0 !== lV ? lV : 0, iV);
        return (0, YV.jsx)("div", {
          ref: GV,
          className: "GemsBoughtWallet",
          children: (0, YV.jsx)(dV.j, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === lV ? null : fV
          })
        })
      })),
      oV = 520,
      OV = 220,
      tV = 100;

    function qV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const kV = yV.soundManager.play(VV, GV);
        1 !== FV && kV.rate(FV)
      } catch (kV) {
        console.warn("[gems-bought] a sound failed to play", kV)
      }
    }

    function AV(VV) {
      const GV = VV.getBoundingClientRect();
      if (0 === GV.width || 0 === GV.height) return !1;
      for (const FV of document.elementsFromPoint(GV.left + GV.width / 2, GV.top + GV.height / 2))
        if (null === FV.closest(".GemsBoughtScreen")) {
          if (VV.contains(FV)) return !0;
          if (!cV(FV)) return !1
        } return !1
    }
    const TV = .9;

    function cV(VV) {
      return !(VV instanceof HTMLImageElement || VV instanceof HTMLCanvasElement || VV instanceof HTMLVideoElement || VV instanceof HTMLIFrameElement || VV instanceof SVGElement) && [null, "::before", "::after"].every((GV => function(VV) {
        var GV;
        if ("none" !== VV.backgroundImage) return !1;
        const FV = null === (GV = /rgba?\(([^)]*)\)/.exec(VV.backgroundColor)) || void 0 === GV ? void 0 : GV[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === VV.backgroundColor || void 0 !== FV && Number(FV) < TV
      }(getComputedStyle(VV, GV))))
    }

    function pV(VV) {
      let {
        flight: GV,
        count: FV,
        total: iV,
        endAfterMs: lV = tV,
        takeHeld: fV,
        onDone: KV
      } = VV;
      const yV = (0, kV.useRef)([]),
        IV = (0, kV.useRef)(KV);
      IV.current = KV;
      const XV = (0, kV.useRef)(fV);
      XV.current = fV;
      const MV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => {
        if (null === GV) return;
        const {
          landing: VV,
          fromX: kV,
          fromY: fV
        } = GV, KV = VV.getBoundingClientRect(), dV = KV.left + KV.width / 2, LV = KV.top + KV.height / 2, jV = null === MV.current;
        MV.current ??= XV.current();
        const RV = MV.current > 0 ? MV.current : iV,
          eV = Math.floor(RV / FV);
        let YV, wV = RV;
        gV.f.addInFlight(gV.d, jV ? RV - MV.current : RV);
        const tV = yV.current.slice(0, FV).map(((GV, iV) => {
          const KV = (120 * iV / Math.max(1, FV - 1) - 150) * Math.PI / 180,
            yV = 70 + 37 * iV % 41,
            XV = kV + Math.cos(KV) * yV,
            MV = fV + Math.sin(KV) * yV,
            jV = iV === FV - 1,
            RV = GV.animate([{
              transform: `translate(${kV}px, ${fV}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${XV}px, ${MV}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${XV}px, ${MV+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${dV}px, ${LV}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: oV,
              delay: FV > 1 ? OV * iV / (FV - 1) : 0,
              fill: "both"
            });
          return RV.onfinish = () => {
            GV.style.visibility = "hidden";
            const kV = jV ? wV : eV;
            wV -= kV, gV.f.addInFlight(gV.d, -kV), VV.animate([{
              scale: jV ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: jV ? 380 : 140,
              easing: "ease-out"
            }), qV(jV ? "rpgHandleCoins1" : "pickUp", jV ? .45 : .3, jV ? 1 : 1 + .5 * iV / Math.max(1, FV - 1)), jV && (YV = setTimeout((() => {
              IV.current()
            }), lV))
          }, RV
        }));
        return () => {
          clearTimeout(YV);
          for (const VV of tV) VV.onfinish = null, VV.cancel();
          gV.f.addInFlight(gV.d, -wV)
        }
      }), [GV, FV, iV, lV]), (0, YV.jsx)(YV.Fragment, {
        children: Array.from({
          length: FV
        }, ((VV, GV) => (0, YV.jsx)("div", {
          ref: VV => {
            yV.current[GV] = VV
          },
          className: "GemsBoughtFlyingGem",
          children: (0, YV.jsx)(dV.l, {})
        }, GV)))
      })
    }
    var aV = FV(4845);
    const BV = 2600,
      mV = 1900,
      DV = 260,
      CV = 600,
      UV = 600,
      JV = 600,
      EV = new Set(["Escape", "Enter", " "]),
      uV = 240,
      rV = 250,
      ZV = 580,
      WV = 920,
      vV = 1200,
      SV = [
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
      PV = [{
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

    function HV(VV) {
      var GV;
      let {
        bought: FV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), [RV, eV] = (0, kV.useState)("load"), [oV, OV] = (0, kV.useState)(null), [tV, TV] = (0, kV.useState)(!1), [cV] = (0, kV.useState)(KV.e), HV = (0, kV.useRef)(null), nV = (0, kV.useRef)(null), xV = (0, kV.useRef)(RV);
      xV.current = RV;
      const sV = null !== (GV = PV[FV.tier]) && void 0 !== GV ? GV : PV[0],
        NV = MV.c[FV.tier],
        zV = FV.bonus > 0 && null !== FV.bonusTrack,
        [bV, hV] = (0, kV.useState)(cV);
      (0, LV.e)(bV ? "unseen" : null), (0, kV.useEffect)((() => {
        const VV = setTimeout((() => {
          hV(!0)
        }), rV + 100);
        return () => {
          clearTimeout(VV)
        }
      }), []);
      const QV = !cV && void 0 !== FV.heldInWallet,
        VG = (0, kV.useRef)(null),
        [GG, FG] = (0, kV.useState)(!1);

      function kG() {
        var VV;
        let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== xV.current) return;
        const FV = QV ? function() {
          for (const VV of gV.f.getLandings(gV.d))
            if (AV(VV)) return VV;
          return null
        }() : null;
        if (QV && null === FV && null === VG.current && !GV) return TV(!0), void setTimeout((() => {
          fG.current(!0)
        }));
        const kV = null !== FV && void 0 !== FV ? FV : QV ? VG.current : null,
          iV = null === (VV = HV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
        null !== kV && void 0 !== iV ? (FG(null === FV), OV({
          landing: kV,
          fromX: iV.left + iV.width / 2,
          fromY: iV.top + iV.height / 2
        }), eV("fly")) : eV("exit")
      }

      function iG() {
        const VV = nV.current;
        "fly" === xV.current ? (0, jV.f)(FV) : "show" === xV.current && null !== VV && performance.now() - VV >= JV && kG()
      }
      const lG = (0, kV.useRef)(iG);
      lG.current = iG;
      const fG = (0, kV.useRef)(kG);
      fG.current = kG, (0, kV.useEffect)((() => {
        const VV = document.activeElement;
        VV instanceof HTMLElement && !VV.matches("input, textarea, [contenteditable]") && VV.blur();
        const GV = VV => {
          (EV.has(VV.key) || "Tab" === VV.key) && (VV.preventDefault(), VV.stopImmediatePropagation(), EV.has(VV.key) && !VV.repeat && lG.current())
        };
        return window.addEventListener("keydown", GV, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", GV, {
            capture: !0
          })
        }
      }), []);
      const [KG, yG] = (0, kV.useState)(!1);
      (0, kV.useEffect)((() => {
        let VV = !0;
        const GV = () => {
            VV && yG(!0)
          },
          FV = setTimeout(GV, UV),
          kV = HV.current;
        kV && kV.decode().then(GV, GV);
        for (const iV of aV.c) yV.soundManager.preload(iV);
        return () => {
          VV = !1, clearTimeout(FV)
        }
      }), []), (0, kV.useEffect)((() => {
        KG && bV && eV((VV => "load" === VV ? "show" : VV))
      }), [KG, bV]), (0, kV.useEffect)((() => {
        if ("show" === RV) {
          nV.current = performance.now();
          const VV = [setTimeout((() => {
            qV(sV.sting, .7)
          }), uV), setTimeout((() => {
            qV("exp_collect", .4)
          }), ZV), setTimeout((() => {
            TV(!0)
          }), vV), setTimeout((() => {
            zV && qV("harp_pling", .35)
          }), WV), setTimeout((() => {
            QV && fG.current()
          }), mV), setTimeout((() => {
            eV("exit")
          }), BV)];
          return () => {
            for (const GV of VV) clearTimeout(GV)
          }
        }
        if ("exit" === RV) {
          const VV = setTimeout((() => {
            (0, jV.f)(FV)
          }), cV ? 0 : DV);
          return () => {
            clearTimeout(VV)
          }
        }
      }), [RV, sV, zV, FV, cV, QV]);
      const IG = FV.amount + FV.bonus;
      return (0, YV.jsx)(IV.d, {
        className: "GemsBoughtScreen",
        close: iG,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, YV.jsxs)("div", {
          className: lV()("GemsBought", `GemsBought_${RV}`, `GemsBought_tier${FV.tier}`, {
            GemsBoughtBig: sV.big,
            GemsBoughtOwnWallet: GG
          }),
          style: {
            "--reachScale": sV.reach,
            "--stampFrom": sV.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": iV("gemsBought:label", {
            amount: IG.toLocaleString()
          }),
          children: [(0, YV.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: VV => {
              VV.target === VV.currentTarget && hV(!0)
            }
          }), (0, YV.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, YV.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, YV.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, YV.jsx)("div", {
              className: "GemsBoughtRing"
            }), sV.big && (0, YV.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, YV.jsx)("div", {
              className: "GemsBoughtShards",
              children: SV.slice(0, sV.shards).map(((VV, GV) => {
                let [FV, kV] = VV;
                return (0, YV.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${FV}deg`,
                    "--reach": kV,
                    "--delay": GV % 4 * 25 + "ms"
                  },
                  children: (0, YV.jsx)(dV.l, {})
                }, GV)
              }))
            }), (0, YV.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, YV.jsx)("img", {
                ref: HV,
                className: "GemsBoughtPile",
                src: NV,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, YV.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, YV.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: iV("gemsBought:title")
            }), (0, YV.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, YV.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, YV.jsx)(dV.l, {}), (0, YV.jsx)("span", {
                children: FV.amount.toLocaleString()
              })]
            }), (0, YV.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: iV("gemsBought:superGems")
            }), zV && (0, YV.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, YV.jsx)(XV.e, {
                track: FV.bonusTrack,
                compact: !0,
                kicker: iV("seasonPass:title"),
                name: iV("superGemBonuses:bonus", {
                  bonus: FV.bonus.toLocaleString()
                })
              })
            })]
          }), QV && (tV || null !== oV) && (0, YV.jsxs)(YV.Fragment, {
            children: [(0, YV.jsx)(wV, {
              ref: VG,
              counting: GG
            }), (0, YV.jsx)(pV, {
              flight: oV,
              count: sV.walletGems,
              total: IG,
              endAfterMs: GG ? CV : void 0,
              takeHeld: () => (0, jV.G)(FV),
              onDone: () => {
                GG ? eV("exit") : (0, jV.f)(FV)
              }
            })]
          }), (0, YV.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": iV("gemsBought:tapToContinue"),
            onClick: iG
          })]
        })
      })
    }
  },
  38965: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      soundManager: () => gV,
      soundVolumes: () => RV
    });
    var kV = FV(13507),
      iV = FV(7941),
      lV = FV(13505),
      fV = FV(38968),
      KV = FV(39006),
      yV = FV(27),
      IV = FV(21),
      dV = FV(38974),
      XV = FV(38976),
      MV = FV(38978),
      LV = FV(38986),
      jV = FV(39001);
    const RV = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eV {
      constructor(VV, GV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
          src: [...(0, kV.v)(VV).src],
          pool: 15
        }), "sound")
      }
      play() {
        const VV = this._howl.play(lV.d);
        (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
        const GV = {
          stop: () => {
            var FV;
            return null === (FV = this.liveHowl()) || void 0 === FV || FV.stop(VV), GV
          },
          fade: (FV, kV, iV) => {
            var lV;
            return null === (lV = this.liveHowl()) || void 0 === lV || lV.fade(FV, kV, iV, VV), GV
          },
          rate: FV => {
            var kV;
            return null === (kV = this.liveHowl()) || void 0 === kV || kV.rate(FV, VV), GV
          },
          setRelativeVolume: FV => {
            if (FV > 1) throw new Error("Volume should be <= 1");
            const kV = IV.e.get("soundOnFromAd") ? FV : 0,
              iV = this.liveHowl();
            return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
          }
        };
        return GV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
    }
    const gV = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
          for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
        }))
      }
      play(VV, GV) {
        const FV = this.loadSound(this.stereoSounds, VV).play();
        return FV.setRelativeVolume(GV), FV
      }
      preload(VV) {
        const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
        if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const FV of GV) this.loadSound(this.stereoSounds, FV)
      }
      preloadAtIdle(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
        const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const iV of FV) this.idlePreloads.add(iV);
        const kV = this.idlePreloadGeneration;
        (0, XV.b)(FV, {
          ...GV,
          uG: () => kV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (GV) {
              return Promise.reject(GV)
            }
          }
        })
      }
      loadSound(VV, GV) {
        const FV = VV[GV];
        if (FV) return FV;
        const iV = this.makeSound(VV, GV);
        for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
          var lV;
          VV[fV] || this.makeSound(VV, fV)
        }
        return iV
      }
      makeSound(VV, GV) {
        (0, LV.e)(GV);
        const FV = new eV(GV, IV.e.get("soundVolume"));
        return VV[GV] = FV, FV
      }
      freeSoundsAfterGame() {
        (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);