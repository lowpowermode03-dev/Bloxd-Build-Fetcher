export const id = 284;
export const ids = [284, 285];
export const modules = {
  39727: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      GemsBought: () => sC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(3872),
      kC = zC(39734),
      GC = zC(7836),
      vC = zC(5043),
      pC = zC(5919),
      nC = zC(4117),
      MC = zC(4870),
      NC = zC(5713),
      iC = zC(3467),
      tC = zC(5539),
      JC = zC(5542),
      fC = zC(1449);
    const UC = (0, IC.forwardRef)((function(CC, FC) {
        var zC, IC;
        let {
          counting: wC
        } = CC;
        const cC = null !== (zC = null === (IC = (0, iC.k)(tC.premiumCurrencyWalletStore, !1).data) || void 0 === IC ? void 0 : IC.balance) && void 0 !== zC ? zC : null,
          gC = (0, JC.m)(JC.e, null !== cC && void 0 !== cC ? cC : 0, wC);
        return (0, fC.jsx)("div", {
          ref: FC,
          className: "GemsBoughtWallet",
          children: (0, fC.jsx)(vC.g, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === cC ? null : gC
          })
        })
      })),
      SC = 520,
      PC = 220,
      WC = 100;

    function VC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const IC = kC.soundManager.play(CC, FC);
        1 !== zC && IC.rate(zC)
      } catch (IC) {
        console.warn("[gems-bought] a sound failed to play", IC)
      }
    }

    function aC() {
      for (const CC of JC.g.getLandings(JC.e))
        if (HC(CC)) return CC;
      return null
    }

    function HC(CC) {
      const FC = CC.getBoundingClientRect();
      if (0 === FC.width || 0 === FC.height) return !1;
      for (const zC of document.elementsFromPoint(FC.left + FC.width / 2, FC.top + FC.height / 2))
        if (null === zC.closest(".GemsBoughtScreen")) {
          if (CC.contains(zC)) return !0;
          if (!OC(zC)) return !1
        } return !1
    }
    const RC = .9;

    function OC(CC) {
      return !(CC instanceof HTMLImageElement || CC instanceof HTMLCanvasElement || CC instanceof HTMLVideoElement || CC instanceof HTMLIFrameElement || CC instanceof SVGElement) && [null, "::before", "::after"].every((FC => bC(getComputedStyle(CC, FC))))
    }

    function bC(CC) {
      var FC;
      if ("none" !== CC.backgroundImage) return !1;
      const zC = null === (FC = /rgba?\(([^)]*)\)/.exec(CC.backgroundColor)) || void 0 === FC ? void 0 : FC[1].split(/[\s,/]+/).filter(Boolean)[3];
      return "transparent" === CC.backgroundColor || void 0 !== zC && Number(zC) < RC
    }

    function xC(CC) {
      let {
        flight: FC,
        count: zC,
        total: wC,
        endAfterMs: cC = WC,
        takeHeld: gC,
        onDone: yC
      } = CC;
      const kC = (0, IC.useRef)([]),
        GC = (0, IC.useRef)(yC);
      GC.current = yC;
      const pC = (0, IC.useRef)(gC);
      pC.current = gC;
      const nC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        if (null === FC) return;
        const {
          landing: CC,
          fromX: IC,
          fromY: gC
        } = FC, yC = CC.getBoundingClientRect(), vC = yC.left + yC.width / 2, MC = yC.top + yC.height / 2, NC = null === nC.current;
        nC.current ??= pC.current();
        const iC = nC.current > 0 ? nC.current : wC,
          tC = Math.floor(iC / zC);
        let fC, UC = iC;
        JC.g.addInFlight(JC.e, NC ? iC - nC.current : iC);
        const WC = kC.current.slice(0, zC).map(((FC, wC) => {
          const yC = (120 * wC / Math.max(1, zC - 1) - 150) * Math.PI / 180,
            kC = 70 + 37 * wC % 41,
            pC = IC + Math.cos(yC) * kC,
            nC = gC + Math.sin(yC) * kC,
            NC = wC === zC - 1,
            iC = FC.animate([{
              transform: `translate(${IC}px, ${gC}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${pC}px, ${nC}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${pC}px, ${nC+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${vC}px, ${MC}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: SC,
              delay: zC > 1 ? PC * wC / (zC - 1) : 0,
              fill: "both"
            });
          return iC.onfinish = () => {
            FC.style.visibility = "hidden";
            const IC = NC ? UC : tC;
            UC -= IC, JC.g.addInFlight(JC.e, -IC), CC.animate([{
              scale: NC ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: NC ? 380 : 140,
              easing: "ease-out"
            }), VC(NC ? "rpgHandleCoins1" : "pickUp", NC ? .45 : .3, NC ? 1 : 1 + .5 * wC / Math.max(1, zC - 1)), NC && (fC = setTimeout((() => {
              GC.current()
            }), cC))
          }, iC
        }));
        return () => {
          clearTimeout(fC);
          for (const CC of WC) CC.onfinish = null, CC.cancel();
          JC.g.addInFlight(JC.e, -UC)
        }
      }), [FC, zC, wC, cC]), (0, fC.jsx)(fC.Fragment, {
        children: Array.from({
          length: zC
        }, ((CC, FC) => (0, fC.jsx)("div", {
          ref: CC => {
            kC.current[FC] = CC
          },
          className: "GemsBoughtFlyingGem",
          children: (0, fC.jsx)(vC.h, {})
        }, FC)))
      })
    }
    var ZC = zC(5708);
    const EC = 2600,
      QC = 1900,
      DC = 260,
      uC = 600,
      qC = 600,
      dC = 600,
      hC = new Set(["Escape", "Enter", " "]),
      TC = 240,
      BC = 250,
      XC = 580,
      mC = 920,
      LC = 1200,
      lC = [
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
      eC = [{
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

    function sC(CC) {
      var FC;
      let {
        bought: zC
      } = CC;
      const {
        t: wC
      } = (0, gC.D)(), [iC, tC] = (0, IC.useState)("load"), [JC, SC] = (0, IC.useState)(null), [PC, WC] = (0, IC.useState)(!1), [HC] = (0, IC.useState)(yC.b), RC = (0, IC.useRef)(null), OC = (0, IC.useRef)(null), bC = (0, IC.useRef)(iC);
      bC.current = iC;
      const sC = null !== (FC = eC[zC.tier]) && void 0 !== FC ? FC : eC[0],
        jC = nC.d[zC.tier],
        KC = zC.bonus > 0 && null !== zC.bonusTrack,
        [YC, rC] = (0, IC.useState)(HC);
      (0, MC.l)(YC ? "unseen" : null), (0, IC.useEffect)((() => {
        const CC = setTimeout((() => {
          rC(!0)
        }), BC + 100);
        return () => {
          clearTimeout(CC)
        }
      }), []);
      const AC = !HC && void 0 !== zC.heldInWallet,
        oC = (0, IC.useRef)(null),
        [CF, FF] = (0, IC.useState)(!1);

      function zF() {
        var CC;
        let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== bC.current) return;
        const zC = AC ? aC() : null;
        if (AC && null === zC && null === oC.current && !FC) return WC(!0), void setTimeout((() => {
          cF.current(!0)
        }));
        const IC = null !== zC && void 0 !== zC ? zC : AC ? oC.current : null,
          wC = null === (CC = RC.current) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
        null !== IC && void 0 !== wC ? (FF(null === zC), SC({
          landing: IC,
          fromX: wC.left + wC.width / 2,
          fromY: wC.top + wC.height / 2
        }), tC("fly")) : tC("exit")
      }

      function IF() {
        const CC = OC.current;
        "fly" === bC.current ? (0, NC.g)(zC) : "show" === bC.current && null !== CC && performance.now() - CC >= dC && zF()
      }
      const wF = (0, IC.useRef)(IF);
      wF.current = IF;
      const cF = (0, IC.useRef)(zF);
      cF.current = zF, (0, IC.useEffect)((() => {
        const CC = document.activeElement;
        CC instanceof HTMLElement && !CC.matches("input, textarea, [contenteditable]") && CC.blur();
        const FC = CC => {
          (hC.has(CC.key) || "Tab" === CC.key) && (CC.preventDefault(), CC.stopImmediatePropagation(), hC.has(CC.key) && !CC.repeat && wF.current())
        };
        return window.addEventListener("keydown", FC, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", FC, {
            capture: !0
          })
        }
      }), []);
      const [gF, yF] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        let CC = !0;
        const FC = () => {
            CC && yF(!0)
          },
          zC = setTimeout(FC, qC),
          IC = RC.current;
        IC && IC.decode().then(FC, FC);
        for (const wC of ZC.b) kC.soundManager.preload(wC);
        return () => {
          CC = !1, clearTimeout(zC)
        }
      }), []), (0, IC.useEffect)((() => {
        gF && YC && tC((CC => "load" === CC ? "show" : CC))
      }), [gF, YC]), (0, IC.useEffect)((() => {
        if ("show" === iC) {
          OC.current = performance.now();
          const CC = [setTimeout((() => {
            VC(sC.sting, .7)
          }), TC), setTimeout((() => {
            VC("exp_collect", .4)
          }), XC), setTimeout((() => {
            WC(!0)
          }), LC), setTimeout((() => {
            KC && VC("harp_pling", .35)
          }), mC), setTimeout((() => {
            AC && cF.current()
          }), QC), setTimeout((() => {
            tC("exit")
          }), EC)];
          return () => {
            for (const FC of CC) clearTimeout(FC)
          }
        }
        if ("exit" === iC) {
          const CC = setTimeout((() => {
            (0, NC.g)(zC)
          }), HC ? 0 : DC);
          return () => {
            clearTimeout(CC)
          }
        }
      }), [iC, sC, KC, zC, HC, AC]);
      const kF = zC.amount + zC.bonus;
      return (0, fC.jsx)(GC.e, {
        className: "GemsBoughtScreen",
        close: IF,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, fC.jsxs)("div", {
          className: cC()("GemsBought", `GemsBought_${iC}`, `GemsBought_tier${zC.tier}`, {
            GemsBoughtBig: sC.big,
            GemsBoughtOwnWallet: CF
          }),
          style: {
            "--reachScale": sC.reach,
            "--stampFrom": sC.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": wC("gemsBought:label", {
            amount: kF.toLocaleString()
          }),
          children: [(0, fC.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: CC => {
              CC.target === CC.currentTarget && rC(!0)
            }
          }), (0, fC.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, fC.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, fC.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, fC.jsx)("div", {
              className: "GemsBoughtRing"
            }), sC.big && (0, fC.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, fC.jsx)("div", {
              className: "GemsBoughtShards",
              children: lC.slice(0, sC.shards).map(((CC, FC) => {
                let [zC, IC] = CC;
                return (0, fC.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${zC}deg`,
                    "--reach": IC,
                    "--delay": FC % 4 * 25 + "ms"
                  },
                  children: (0, fC.jsx)(vC.h, {})
                }, FC)
              }))
            }), (0, fC.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, fC.jsx)("img", {
                ref: RC,
                className: "GemsBoughtPile",
                src: jC,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, fC.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, fC.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: wC("gemsBought:title")
            }), (0, fC.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, fC.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, fC.jsx)(vC.h, {}), (0, fC.jsx)("span", {
                children: zC.amount.toLocaleString()
              })]
            }), (0, fC.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: wC("gemsBought:superGems")
            }), KC && (0, fC.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, fC.jsx)(pC.b, {
                track: zC.bonusTrack,
                compact: !0,
                kicker: wC("seasonPass:title"),
                name: wC("superGemBonuses:bonus", {
                  bonus: zC.bonus.toLocaleString()
                })
              })
            })]
          }), AC && (PC || null !== JC) && (0, fC.jsxs)(fC.Fragment, {
            children: [(0, fC.jsx)(UC, {
              ref: oC,
              counting: CF
            }), (0, fC.jsx)(xC, {
              flight: JC,
              count: sC.walletGems,
              total: kF,
              endAfterMs: CF ? uC : void 0,
              takeHeld: () => (0, NC.M)(zC),
              onDone: () => {
                CF ? tC("exit") : (0, NC.g)(zC)
              }
            })]
          }), (0, fC.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": wC("gemsBought:tapToContinue"),
            onClick: IF
          })]
        })
      })
    }
  },
  39734: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      soundManager: () => JC,
      soundVolumes: () => iC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(39736),
      yC = zC(39748),
      kC = zC(37),
      GC = zC(29),
      vC = zC(39738),
      pC = zC(14467),
      nC = zC(14475),
      MC = zC(14455),
      NC = zC(39740);
    const iC = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tC {
      constructor(CC, FC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yC.h, this._volumeMultiplier.setMultiplierType("globalVolume", FC), this._howl = (0, gC.countDecodesAs)(new wC.Howl({
          src: [...(0, IC.l)(CC).src],
          pool: 15
        }), "sound")
      }
      play(CC) {
        if (CC > 1) throw new Error("Volume should be <= 1");
        const FC = GC.b.get("soundOnFromAd") ? CC : 0,
          zC = (0, cC.e)(this._howl, Math.min(1, FC * this._volumeMultiplier.getTotalMultipliedVal())),
          IC = {
            stop: () => {
              var CC;
              return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(zC), IC
            },
            fade: (CC, FC, wC) => {
              var cC;
              return null === (cC = this.liveHowl()) || void 0 === cC || cC.fade(CC, FC, wC, zC), IC
            },
            rate: CC => {
              var FC;
              return null === (FC = this.liveHowl()) || void 0 === FC || FC.rate(CC, zC), IC
            }
          };
        return IC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cC.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
    }
    const JC = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, kC.k.subscribe("appManagerUpdated|soundVolume", (CC => {
          for (const FC of Object.values(this.stereoSounds)) FC.setGlobalVolume(CC)
        }))
      }
      play(CC, FC) {
        return this.loadSound(this.stereoSounds, CC).play(FC)
      }
      preload(CC) {
        const FC = (0, IC.i)(CC) ? [CC] : (0, IC.p)(CC);
        if (0 === FC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const zC of FC) this.loadSound(this.stereoSounds, zC)
      }
      preloadAtIdle(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nC.g;
        const zC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const wC of zC) this.idlePreloads.add(wC);
        const IC = this.idlePreloadGeneration;
        (0, pC.b)(zC, {
          ...FC,
          EF: () => IC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (FC) {
              return Promise.reject(FC)
            }
          }
        })
      }
      loadSound(CC, FC) {
        const zC = CC[FC];
        if (zC) return zC;
        const wC = this.makeSound(CC, FC);
        for (const gC of null !== (cC = (0, IC.j)(FC)) && void 0 !== cC ? cC : []) {
          var cC;
          CC[gC] || this.makeSound(CC, gC)
        }
        return wC
      }
      makeSound(CC, FC) {
        (0, MC.h)(FC);
        const zC = new tC(FC, GC.b.get("soundVolume"));
        return CC[FC] = zC, zC
      }
      freeSoundsAfterGame() {
        (0, NC.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [CC, FC] of Object.entries(this.stereoSounds)) !vC.e.has((0, IC.d)(CC)) && FC.loaded() && (FC.unloadOnceIdle(), delete this.stereoSounds[CC])
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);