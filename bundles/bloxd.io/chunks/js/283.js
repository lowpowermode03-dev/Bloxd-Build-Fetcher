export const id = 283;
export const ids = [283, 284];
export const modules = {
  39770: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      GemsBought: () => lD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(3836),
      nD = aD(39774),
      sD = aD(7696),
      ID = aD(4904),
      uD = aD(5845),
      yD = aD(4072),
      SD = aD(6767),
      CD = aD(5614),
      FD = aD(3388),
      jD = aD(5435),
      VD = aD(5441),
      eD = aD(1435);
    const bD = (0, cD.forwardRef)((function(DD, ED) {
        var aD, cD;
        let {
          counting: mD
        } = DD;
        const kD = null !== (aD = null === (cD = (0, FD.i)(jD.premiumCurrencyWalletStore, !1).data) || void 0 === cD ? void 0 : cD.balance) && void 0 !== aD ? aD : null,
          TD = (0, VD.i)(VD.b, null !== kD && void 0 !== kD ? kD : 0, mD);
        return (0, eD.jsx)("div", {
          ref: ED,
          className: "GemsBoughtWallet",
          children: (0, eD.jsx)(ID.f, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === kD ? null : TD
          })
        })
      })),
      WD = 520,
      wD = 220,
      MD = 100;

    function AD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const cD = nD.soundManager.play(DD, ED);
        1 !== aD && cD.rate(aD)
      } catch (cD) {
        console.warn("[gems-bought] a sound failed to play", cD)
      }
    }

    function PD(DD) {
      const ED = DD.getBoundingClientRect();
      if (0 === ED.width || 0 === ED.height) return !1;
      for (const aD of document.elementsFromPoint(ED.left + ED.width / 2, ED.top + ED.height / 2))
        if (null === aD.closest(".GemsBoughtScreen")) {
          if (DD.contains(aD)) return !0;
          if (!GD(aD)) return !1
        } return !1
    }
    const ND = .9;

    function GD(DD) {
      return !(DD instanceof HTMLImageElement || DD instanceof HTMLCanvasElement || DD instanceof HTMLVideoElement || DD instanceof HTMLIFrameElement || DD instanceof SVGElement) && [null, "::before", "::after"].every((ED => function(DD) {
        var ED;
        if ("none" !== DD.backgroundImage) return !1;
        const aD = null === (ED = /rgba?\(([^)]*)\)/.exec(DD.backgroundColor)) || void 0 === ED ? void 0 : ED[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === DD.backgroundColor || void 0 !== aD && Number(aD) < ND
      }(getComputedStyle(DD, ED))))
    }

    function tD(DD) {
      let {
        flight: ED,
        count: aD,
        total: mD,
        endAfterMs: kD = MD,
        takeHeld: TD,
        onDone: vD
      } = DD;
      const nD = (0, cD.useRef)([]),
        sD = (0, cD.useRef)(vD);
      sD.current = vD;
      const uD = (0, cD.useRef)(TD);
      uD.current = TD;
      const yD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => {
        if (null === ED) return;
        const {
          landing: DD,
          fromX: cD,
          fromY: TD
        } = ED, vD = DD.getBoundingClientRect(), ID = vD.left + vD.width / 2, SD = vD.top + vD.height / 2, CD = null === yD.current;
        yD.current ??= uD.current();
        const FD = yD.current > 0 ? yD.current : mD,
          jD = Math.floor(FD / aD);
        let eD, bD = FD;
        VD.e.addInFlight(VD.b, CD ? FD - yD.current : FD);
        const MD = nD.current.slice(0, aD).map(((ED, mD) => {
          const vD = (120 * mD / Math.max(1, aD - 1) - 150) * Math.PI / 180,
            nD = 70 + 37 * mD % 41,
            uD = cD + Math.cos(vD) * nD,
            yD = TD + Math.sin(vD) * nD,
            CD = mD === aD - 1,
            FD = ED.animate([{
              transform: `translate(${cD}px, ${TD}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${uD}px, ${yD}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${uD}px, ${yD+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${ID}px, ${SD}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: WD,
              delay: aD > 1 ? wD * mD / (aD - 1) : 0,
              fill: "both"
            });
          return FD.onfinish = () => {
            ED.style.visibility = "hidden";
            const cD = CD ? bD : jD;
            bD -= cD, VD.e.addInFlight(VD.b, -cD), DD.animate([{
              scale: CD ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: CD ? 380 : 140,
              easing: "ease-out"
            }), AD(CD ? "rpgHandleCoins1" : "pickUp", CD ? .45 : .3, CD ? 1 : 1 + .5 * mD / Math.max(1, aD - 1)), CD && (eD = setTimeout((() => {
              sD.current()
            }), kD))
          }, FD
        }));
        return () => {
          clearTimeout(eD);
          for (const DD of MD) DD.onfinish = null, DD.cancel();
          VD.e.addInFlight(VD.b, -bD)
        }
      }), [ED, aD, mD, kD]), (0, eD.jsx)(eD.Fragment, {
        children: Array.from({
          length: aD
        }, ((DD, ED) => (0, eD.jsx)("div", {
          ref: DD => {
            nD.current[ED] = DD
          },
          className: "GemsBoughtFlyingGem",
          children: (0, eD.jsx)(ID.g, {})
        }, ED)))
      })
    }
    var KD = aD(5606);
    const HD = 2600,
      QD = 1900,
      rD = 260,
      qD = 600,
      BD = 600,
      JD = 600,
      RD = new Set(["Escape", "Enter", " "]),
      XD = 240,
      oD = 250,
      LD = 580,
      xD = 920,
      iD = 1200,
      zD = [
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
      fD = [{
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

    function lD(DD) {
      var ED;
      let {
        bought: aD
      } = DD;
      const {
        t: mD
      } = (0, TD.H)(), [FD, jD] = (0, cD.useState)("load"), [WD, wD] = (0, cD.useState)(null), [MD, ND] = (0, cD.useState)(!1), [GD] = (0, cD.useState)(vD.e), lD = (0, cD.useRef)(null), hD = (0, cD.useRef)(null), YD = (0, cD.useRef)(FD);
      YD.current = FD;
      const UD = null !== (ED = fD[aD.tier]) && void 0 !== ED ? ED : fD[0],
        pD = yD.c[aD.tier],
        gD = aD.bonus > 0 && null !== aD.bonusTrack,
        [ZD, OD] = (0, cD.useState)(GD);
      (0, SD.d)(ZD ? "unseen" : null), (0, cD.useEffect)((() => {
        const DD = setTimeout((() => {
          OD(!0)
        }), oD + 100);
        return () => {
          clearTimeout(DD)
        }
      }), []);
      const dD = !GD && void 0 !== aD.heldInWallet,
        DE = (0, cD.useRef)(null),
        [EE, aE] = (0, cD.useState)(!1);

      function cE() {
        var DD;
        let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== YD.current) return;
        const aD = dD ? function() {
          for (const DD of VD.e.getLandings(VD.b))
            if (PD(DD)) return DD;
          return null
        }() : null;
        if (dD && null === aD && null === DE.current && !ED) return ND(!0), void setTimeout((() => {
          TE.current(!0)
        }));
        const cD = null !== aD && void 0 !== aD ? aD : dD ? DE.current : null,
          mD = null === (DD = lD.current) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
        null !== cD && void 0 !== mD ? (aE(null === aD), wD({
          landing: cD,
          fromX: mD.left + mD.width / 2,
          fromY: mD.top + mD.height / 2
        }), jD("fly")) : jD("exit")
      }

      function mE() {
        const DD = hD.current;
        "fly" === YD.current ? (0, CD.i)(aD) : "show" === YD.current && null !== DD && performance.now() - DD >= JD && cE()
      }
      const kE = (0, cD.useRef)(mE);
      kE.current = mE;
      const TE = (0, cD.useRef)(cE);
      TE.current = cE, (0, cD.useEffect)((() => {
        const DD = document.activeElement;
        DD instanceof HTMLElement && !DD.matches("input, textarea, [contenteditable]") && DD.blur();
        const ED = DD => {
          (RD.has(DD.key) || "Tab" === DD.key) && (DD.preventDefault(), DD.stopImmediatePropagation(), RD.has(DD.key) && !DD.repeat && kE.current())
        };
        return window.addEventListener("keydown", ED, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", ED, {
            capture: !0
          })
        }
      }), []);
      const [vE, nE] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        let DD = !0;
        const ED = () => {
            DD && nE(!0)
          },
          aD = setTimeout(ED, BD),
          cD = lD.current;
        cD && cD.decode().then(ED, ED);
        for (const mD of KD.c) nD.soundManager.preload(mD);
        return () => {
          DD = !1, clearTimeout(aD)
        }
      }), []), (0, cD.useEffect)((() => {
        vE && ZD && jD((DD => "load" === DD ? "show" : DD))
      }), [vE, ZD]), (0, cD.useEffect)((() => {
        if ("show" === FD) {
          hD.current = performance.now();
          const DD = [setTimeout((() => {
            AD(UD.sting, .7)
          }), XD), setTimeout((() => {
            AD("exp_collect", .4)
          }), LD), setTimeout((() => {
            ND(!0)
          }), iD), setTimeout((() => {
            gD && AD("harp_pling", .35)
          }), xD), setTimeout((() => {
            dD && TE.current()
          }), QD), setTimeout((() => {
            jD("exit")
          }), HD)];
          return () => {
            for (const ED of DD) clearTimeout(ED)
          }
        }
        if ("exit" === FD) {
          const DD = setTimeout((() => {
            (0, CD.i)(aD)
          }), GD ? 0 : rD);
          return () => {
            clearTimeout(DD)
          }
        }
      }), [FD, UD, gD, aD, GD, dD]);
      const sE = aD.amount + aD.bonus;
      return (0, eD.jsx)(sD.c, {
        className: "GemsBoughtScreen",
        close: mE,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, eD.jsxs)("div", {
          className: kD()("GemsBought", `GemsBought_${FD}`, `GemsBought_tier${aD.tier}`, {
            GemsBoughtBig: UD.big,
            GemsBoughtOwnWallet: EE
          }),
          style: {
            "--reachScale": UD.reach,
            "--stampFrom": UD.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": mD("gemsBought:label", {
            amount: sE.toLocaleString()
          }),
          children: [(0, eD.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: DD => {
              DD.target === DD.currentTarget && OD(!0)
            }
          }), (0, eD.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, eD.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, eD.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, eD.jsx)("div", {
              className: "GemsBoughtRing"
            }), UD.big && (0, eD.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, eD.jsx)("div", {
              className: "GemsBoughtShards",
              children: zD.slice(0, UD.shards).map(((DD, ED) => {
                let [aD, cD] = DD;
                return (0, eD.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${aD}deg`,
                    "--reach": cD,
                    "--delay": ED % 4 * 25 + "ms"
                  },
                  children: (0, eD.jsx)(ID.g, {})
                }, ED)
              }))
            }), (0, eD.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, eD.jsx)("img", {
                ref: lD,
                className: "GemsBoughtPile",
                src: pD,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, eD.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, eD.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: mD("gemsBought:title")
            }), (0, eD.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, eD.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, eD.jsx)(ID.g, {}), (0, eD.jsx)("span", {
                children: aD.amount.toLocaleString()
              })]
            }), (0, eD.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: mD("gemsBought:superGems")
            }), gD && (0, eD.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, eD.jsx)(uD.c, {
                track: aD.bonusTrack,
                compact: !0,
                kicker: mD("seasonPass:title"),
                name: mD("superGemBonuses:bonus", {
                  bonus: aD.bonus.toLocaleString()
                })
              })
            })]
          }), dD && (MD || null !== WD) && (0, eD.jsxs)(eD.Fragment, {
            children: [(0, eD.jsx)(bD, {
              ref: DE,
              counting: EE
            }), (0, eD.jsx)(tD, {
              flight: WD,
              count: UD.walletGems,
              total: sE,
              endAfterMs: EE ? qD : void 0,
              takeHeld: () => (0, CD.C)(aD),
              onDone: () => {
                EE ? jD("exit") : (0, CD.i)(aD)
              }
            })]
          }), (0, eD.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": mD("gemsBought:tapToContinue"),
            onClick: mE
          })]
        })
      })
    }
  },
  39774: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      soundManager: () => VD,
      soundVolumes: () => FD
    });
    var cD = aD(14255),
      mD = aD(8652),
      kD = aD(14245),
      TD = aD(39778),
      vD = aD(39803),
      nD = aD(28),
      sD = aD(25),
      ID = aD(39785),
      uD = aD(14260),
      yD = aD(14264),
      SD = aD(14253),
      CD = aD(39794);
    const FD = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class jD {
      constructor(DD, ED) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vD.e, this._volumeMultiplier.setMultiplierType("globalVolume", ED), this._howl = (0, TD.countDecodesAs)(new mD.Howl({
          src: [...(0, cD.s)(DD).src],
          pool: 15
        }), "sound")
      }
      play(DD) {
        if (DD > 1) throw new Error("Volume should be <= 1");
        const ED = sD.d.get("soundOnFromAd") ? DD : 0,
          aD = (0, kD.c)(this._howl, Math.min(1, ED * this._volumeMultiplier.getTotalMultipliedVal())),
          cD = {
            stop: () => {
              var DD;
              return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(aD), cD
            },
            fade: (DD, ED, mD) => {
              var kD;
              return null === (kD = this.liveHowl()) || void 0 === kD || kD.fade(DD, ED, mD, aD), cD
            },
            rate: DD => {
              var ED;
              return null === (ED = this.liveHowl()) || void 0 === ED || ED.rate(DD, aD), cD
            }
          };
        return cD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
    }
    const VD = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, nD.l.subscribe("appManagerUpdated|soundVolume", (DD => {
          for (const ED of Object.values(this.stereoSounds)) ED.setGlobalVolume(DD)
        }))
      }
      play(DD, ED) {
        return this.loadSound(this.stereoSounds, DD).play(ED)
      }
      preload(DD) {
        const ED = (0, cD.p)(DD) ? [DD] : (0, cD.u)(DD);
        if (0 === ED.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const aD of ED) this.loadSound(this.stereoSounds, aD)
      }
      preloadAtIdle(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD.g;
        const aD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const mD of aD) this.idlePreloads.add(mD);
        const cD = this.idlePreloadGeneration;
        (0, uD.d)(aD, {
          ...ED,
          ka: () => cD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (ED) {
              return Promise.reject(ED)
            }
          }
        })
      }
      loadSound(DD, ED) {
        const aD = DD[ED];
        if (aD) return aD;
        const mD = this.makeSound(DD, ED);
        for (const TD of null !== (kD = (0, cD.r)(ED)) && void 0 !== kD ? kD : []) {
          var kD;
          DD[TD] || this.makeSound(DD, TD)
        }
        return mD
      }
      makeSound(DD, ED) {
        (0, SD.e)(ED);
        const aD = new jD(ED, sD.d.get("soundVolume"));
        return DD[ED] = aD, aD
      }
      freeSoundsAfterGame() {
        (0, CD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [DD, ED] of Object.entries(this.stereoSounds)) !ID.e.has((0, cD.l)(DD)) && ED.loaded() && (ED.unloadOnceIdle(), delete this.stereoSounds[DD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);