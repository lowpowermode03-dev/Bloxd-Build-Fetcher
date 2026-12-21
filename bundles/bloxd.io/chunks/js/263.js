export const id = 263;
export const ids = [263, 264];
export const modules = {
  38389: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      GemsBought: () => nE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(4506),
      DE = XE(38393),
      qE = XE(7006),
      CE = XE(4216),
      IE = XE(5021),
      cE = XE(3229),
      LE = XE(6131),
      ME = XE(4772),
      eE = XE(4642),
      AE = XE(4636),
      PE = XE(4650),
      oE = XE(1412);
    const JE = (0, uE.forwardRef)((function(EE, mE) {
        var XE, uE;
        let {
          counting: OE
        } = EE;
        const pE = null !== (XE = null === (uE = (0, eE.h)(AE.premiumCurrencyWalletStore, !1).data) || void 0 === uE ? void 0 : uE.balance) && void 0 !== XE ? XE : null,
          lE = (0, PE.m)(PE.d, null !== pE && void 0 !== pE ? pE : 0, OE);
        return (0, oE.jsx)("div", {
          ref: mE,
          className: "GemsBoughtWallet",
          children: (0, oE.jsx)(CE.f, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === pE ? null : lE
          })
        })
      })),
      TE = 520,
      yE = 220,
      bE = 100;

    function HE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const uE = DE.soundManager.play(EE, mE);
        1 !== XE && uE.rate(XE)
      } catch (uE) {
        console.warn("[gems-bought] a sound failed to play", uE)
      }
    }

    function hE(EE) {
      const mE = EE.getBoundingClientRect();
      if (0 === mE.width || 0 === mE.height) return !1;
      for (const XE of document.elementsFromPoint(mE.left + mE.width / 2, mE.top + mE.height / 2))
        if (null === XE.closest(".GemsBoughtScreen")) {
          if (EE.contains(XE)) return !0;
          if (!zE(XE)) return !1
        } return !1
    }
    const jE = .9;

    function zE(EE) {
      return !(EE instanceof HTMLImageElement || EE instanceof HTMLCanvasElement || EE instanceof HTMLVideoElement || EE instanceof HTMLIFrameElement || EE instanceof SVGElement) && [null, "::before", "::after"].every((mE => function(EE) {
        var mE;
        if ("none" !== EE.backgroundImage) return !1;
        const XE = null === (mE = /rgba?\(([^)]*)\)/.exec(EE.backgroundColor)) || void 0 === mE ? void 0 : mE[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === EE.backgroundColor || void 0 !== XE && Number(XE) < jE
      }(getComputedStyle(EE, mE))))
    }

    function QE(EE) {
      let {
        flight: mE,
        count: XE,
        total: OE,
        endAfterMs: pE = bE,
        takeHeld: lE,
        onDone: UE
      } = EE;
      const DE = (0, uE.useRef)([]),
        qE = (0, uE.useRef)(UE);
      qE.current = UE;
      const IE = (0, uE.useRef)(lE);
      IE.current = lE;
      const cE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => {
        if (null === mE) return;
        const {
          landing: EE,
          fromX: uE,
          fromY: lE
        } = mE, UE = EE.getBoundingClientRect(), CE = UE.left + UE.width / 2, LE = UE.top + UE.height / 2, ME = null === cE.current;
        cE.current ??= IE.current();
        const eE = cE.current > 0 ? cE.current : OE,
          AE = Math.floor(eE / XE);
        let oE, JE = eE;
        PE.g.addInFlight(PE.d, ME ? eE - cE.current : eE);
        const bE = DE.current.slice(0, XE).map(((mE, OE) => {
          const UE = (120 * OE / Math.max(1, XE - 1) - 150) * Math.PI / 180,
            DE = 70 + 37 * OE % 41,
            IE = uE + Math.cos(UE) * DE,
            cE = lE + Math.sin(UE) * DE,
            ME = OE === XE - 1,
            eE = mE.animate([{
              transform: `translate(${uE}px, ${lE}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${IE}px, ${cE}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${IE}px, ${cE+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${CE}px, ${LE}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: TE,
              delay: XE > 1 ? yE * OE / (XE - 1) : 0,
              fill: "both"
            });
          return eE.onfinish = () => {
            mE.style.visibility = "hidden";
            const uE = ME ? JE : AE;
            JE -= uE, PE.g.addInFlight(PE.d, -uE), EE.animate([{
              scale: ME ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: ME ? 380 : 140,
              easing: "ease-out"
            }), HE(ME ? "rpgHandleCoins1" : "pickUp", ME ? .45 : .3, ME ? 1 : 1 + .5 * OE / Math.max(1, XE - 1)), ME && (oE = setTimeout((() => {
              qE.current()
            }), pE))
          }, eE
        }));
        return () => {
          clearTimeout(oE);
          for (const EE of bE) EE.onfinish = null, EE.cancel();
          PE.g.addInFlight(PE.d, -JE)
        }
      }), [mE, XE, OE, pE]), (0, oE.jsx)(oE.Fragment, {
        children: Array.from({
          length: XE
        }, ((EE, mE) => (0, oE.jsx)("div", {
          ref: EE => {
            DE.current[mE] = EE
          },
          className: "GemsBoughtFlyingGem",
          children: (0, oE.jsx)(CE.g, {})
        }, mE)))
      })
    }
    var SE = XE(4765);
    const iE = 2600,
      sE = 1900,
      RE = 260,
      BE = 600,
      fE = 600,
      KE = 600,
      gE = new Set(["Escape", "Enter", " "]),
      WE = 240,
      xE = 250,
      NE = 580,
      FE = 920,
      wE = 1200,
      GE = [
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
      vE = [{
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

    function nE(EE) {
      var mE;
      let {
        bought: XE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)(), [eE, AE] = (0, uE.useState)("load"), [TE, yE] = (0, uE.useState)(null), [bE, jE] = (0, uE.useState)(!1), [zE] = (0, uE.useState)(UE.c), nE = (0, uE.useRef)(null), VE = (0, uE.useRef)(null), YE = (0, uE.useRef)(eE);
      YE.current = eE;
      const kE = null !== (mE = vE[XE.tier]) && void 0 !== mE ? mE : vE[0],
        rE = cE.b[XE.tier],
        ZE = XE.bonus > 0 && null !== XE.bonusTrack,
        [dE, aE] = (0, uE.useState)(zE);
      (0, LE.g)(dE ? "unseen" : null), (0, uE.useEffect)((() => {
        const EE = setTimeout((() => {
          aE(!0)
        }), xE + 100);
        return () => {
          clearTimeout(EE)
        }
      }), []);
      const tE = !zE && void 0 !== XE.heldInWallet,
        Em = (0, uE.useRef)(null),
        [mm, Xm] = (0, uE.useState)(!1);

      function um() {
        var EE;
        let mE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== YE.current) return;
        const XE = tE ? function() {
          for (const EE of PE.g.getLandings(PE.d))
            if (hE(EE)) return EE;
          return null
        }() : null;
        if (tE && null === XE && null === Em.current && !mE) return jE(!0), void setTimeout((() => {
          lm.current(!0)
        }));
        const uE = null !== XE && void 0 !== XE ? XE : tE ? Em.current : null,
          OE = null === (EE = nE.current) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
        null !== uE && void 0 !== OE ? (Xm(null === XE), yE({
          landing: uE,
          fromX: OE.left + OE.width / 2,
          fromY: OE.top + OE.height / 2
        }), AE("fly")) : AE("exit")
      }

      function Om() {
        const EE = VE.current;
        "fly" === YE.current ? (0, ME.j)(XE) : "show" === YE.current && null !== EE && performance.now() - EE >= KE && um()
      }
      const pm = (0, uE.useRef)(Om);
      pm.current = Om;
      const lm = (0, uE.useRef)(um);
      lm.current = um, (0, uE.useEffect)((() => {
        const EE = document.activeElement;
        EE instanceof HTMLElement && !EE.matches("input, textarea, [contenteditable]") && EE.blur();
        const mE = EE => {
          (gE.has(EE.key) || "Tab" === EE.key) && (EE.preventDefault(), EE.stopImmediatePropagation(), gE.has(EE.key) && !EE.repeat && pm.current())
        };
        return window.addEventListener("keydown", mE, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", mE, {
            capture: !0
          })
        }
      }), []);
      const [Um, Dm] = (0, uE.useState)(!1);
      (0, uE.useEffect)((() => {
        let EE = !0;
        const mE = () => {
            EE && Dm(!0)
          },
          XE = setTimeout(mE, fE),
          uE = nE.current;
        uE && uE.decode().then(mE, mE);
        for (const OE of SE.b) DE.soundManager.preload(OE);
        return () => {
          EE = !1, clearTimeout(XE)
        }
      }), []), (0, uE.useEffect)((() => {
        Um && dE && AE((EE => "load" === EE ? "show" : EE))
      }), [Um, dE]), (0, uE.useEffect)((() => {
        if ("show" === eE) {
          VE.current = performance.now();
          const EE = [setTimeout((() => {
            HE(kE.sting, .7)
          }), WE), setTimeout((() => {
            HE("exp_collect", .4)
          }), NE), setTimeout((() => {
            jE(!0)
          }), wE), setTimeout((() => {
            ZE && HE("harp_pling", .35)
          }), FE), setTimeout((() => {
            tE && lm.current()
          }), sE), setTimeout((() => {
            AE("exit")
          }), iE)];
          return () => {
            for (const mE of EE) clearTimeout(mE)
          }
        }
        if ("exit" === eE) {
          const EE = setTimeout((() => {
            (0, ME.j)(XE)
          }), zE ? 0 : RE);
          return () => {
            clearTimeout(EE)
          }
        }
      }), [eE, kE, ZE, XE, zE, tE]);
      const qm = XE.amount + XE.bonus;
      return (0, oE.jsx)(qE.b, {
        className: "GemsBoughtScreen",
        close: Om,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, oE.jsxs)("div", {
          className: pE()("GemsBought", `GemsBought_${eE}`, `GemsBought_tier${XE.tier}`, {
            GemsBoughtBig: kE.big,
            GemsBoughtOwnWallet: mm
          }),
          style: {
            "--reachScale": kE.reach,
            "--stampFrom": kE.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": OE("gemsBought:label", {
            amount: qm.toLocaleString()
          }),
          children: [(0, oE.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: EE => {
              EE.target === EE.currentTarget && aE(!0)
            }
          }), (0, oE.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, oE.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, oE.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, oE.jsx)("div", {
              className: "GemsBoughtRing"
            }), kE.big && (0, oE.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, oE.jsx)("div", {
              className: "GemsBoughtShards",
              children: GE.slice(0, kE.shards).map(((EE, mE) => {
                let [XE, uE] = EE;
                return (0, oE.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${XE}deg`,
                    "--reach": uE,
                    "--delay": mE % 4 * 25 + "ms"
                  },
                  children: (0, oE.jsx)(CE.g, {})
                }, mE)
              }))
            }), (0, oE.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, oE.jsx)("img", {
                ref: nE,
                className: "GemsBoughtPile",
                src: rE,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, oE.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, oE.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: OE("gemsBought:title")
            }), (0, oE.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, oE.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, oE.jsx)(CE.g, {}), (0, oE.jsx)("span", {
                children: XE.amount.toLocaleString()
              })]
            }), (0, oE.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: OE("gemsBought:superGems")
            }), ZE && (0, oE.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, oE.jsx)(IE.c, {
                track: XE.bonusTrack,
                compact: !0,
                kicker: OE("seasonPass:title"),
                name: OE("superGemBonuses:bonus", {
                  bonus: XE.bonus.toLocaleString()
                })
              })
            })]
          }), tE && (bE || null !== TE) && (0, oE.jsxs)(oE.Fragment, {
            children: [(0, oE.jsx)(JE, {
              ref: Em,
              counting: mm
            }), (0, oE.jsx)(QE, {
              flight: TE,
              count: kE.walletGems,
              total: qm,
              endAfterMs: mm ? BE : void 0,
              takeHeld: () => (0, ME.F)(XE),
              onDone: () => {
                mm ? AE("exit") : (0, ME.j)(XE)
              }
            })]
          }), (0, oE.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": OE("gemsBought:tapToContinue"),
            onClick: Om
          })]
        })
      })
    }
  },
  38393: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      soundManager: () => SE,
      soundVolumes: () => jE
    });
    var uE = XE(13259),
      OE = XE(939),
      pE = XE(7917),
      lE = XE(13256),
      UE = XE(38398),
      DE = XE(38456),
      qE = XE(3359);

    function CE(EE) {
      return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
    }
    var IE = XE(475),
      cE = XE.n(IE),
      LE = XE(38453),
      ME = XE(33),
      eE = XE(25),
      AE = XE(38407),
      PE = XE(38410),
      oE = XE(38414),
      JE = XE(38422),
      TE = XE(38427),
      yE = XE(38439),
      bE = XE(38446),
      HE = XE(38448);
    const hE = new Set(["note"]),
      jE = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const zE = {
      stop: () => zE,
      fade: () => zE,
      rate: () => zE,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => zE,
      setPannerAttr: () => zE,
      setPosition: () => zE,
      setMuffle: () => zE
    };
    class QE {
      constructor(EE, mE) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
          src: [...(0, uE.k)(EE).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mE = this._howl.play(lE.b);
        EE && this._howl.loop(!0, mE);
        let XE = 1;
        (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
        const uE = {
          stop: () => {
            var EE;
            return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
          },
          fade: (EE, XE, OE) => {
            var pE;
            return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
          },
          rate: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.rate(EE, mE), uE
          },
          stopsAtOnce: () => this._howl.playing(mE) && !this._howl._playLock,
          isAlive: () => {
            const EE = this._howl._soundById(mE);
            return !this._loadFailed && !!EE && !EE._ended
          },
          getDurationMs: () => this._howl._soundById(mE) ? 1e3 * this._howl.duration(mE) / this._howl.rate(mE) : 0,
          getVolume: () => XE * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => XE,
          setRelativeVolume: EE => {
            if (EE > 1) throw new Error("Volume should be <= 1");
            XE = eE.e.get("soundOnFromAd") ? EE : 0;
            const OE = this.liveHowl();
            return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
          },
          setPannerAttr: EE => {
            let {
              coneInnerAngle: XE,
              coneOuterAngle: OE = 360,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            } = EE;
            return this._setPannerAttr({
              id: mE,
              coneInnerAngle: XE,
              coneOuterAngle: OE,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            }), uE
          },
          setPosition: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.pos(EE[2], EE[1], EE[0], mE), uE
          },
          setMuffle: EE => {
            const XE = this.liveHowl();
            return XE && (0, HE.c)(XE, mE, EE), uE
          }
        };
        return uE
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lE.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(EE) {
        this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
      }
      _setPannerAttr(EE) {
        let {
          id: mE,
          coneInnerAngle: XE = 360,
          coneOuterAngle: uE = 360,
          coneOuterGain: OE = 0,
          distanceModel: pE = "inverse",
          maxDistance: lE = 1e3,
          panningModel: UE = "HRTF",
          refDistance: DE = LE.f,
          rolloffFactor: qE = 1
        } = EE;
        const CE = this.liveHowl();
        if (null === CE) return;
        CE.pannerAttr({
          coneOuterAngle: uE
        }, mE);
        const IE = {
          coneInnerAngle: XE,
          coneOuterAngle: uE,
          coneOuterGain: OE,
          distanceModel: pE,
          maxDistance: lE,
          panningModel: UE,
          refDistance: DE,
          rolloffFactor: qE
        };
        CE.pannerAttr(IE, mE)
      }
    }
    const SE = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
          const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const XE of mE) XE.setGlobalVolume(EE)
        }))
      }
      play(EE, mE) {
        var XE;
        let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
          UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
          DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
          IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var ME;
        (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
        const eE = (0, uE.d)(EE),
          PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
        if (!pE) {
          const EE = PE.play(IE);
          return EE.setRelativeVolume(mE), EE
        }
        const oE = (0, qE.h)(),
          JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
          TE = oE.iW.Fy(oE.sG);
        if (!JE || cE().sqrDist(JE, TE) > UE * UE) return zE;
        let yE;
        if (!IE) {
          if (!this.spatialVoices.admit({
              group: hE.has(eE) ? null : (0, AE.j)(EE),
              loudness: (0, AE.f)(mE, cE().YD(JE, TE), DE),
              startMs: performance.now(),
              getDurationMs: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.getDurationMs()) && void 0 !== EE ? EE : 0
              },
              isAlive: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.isAlive()) && void 0 !== EE && EE
              },
              canStop: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.stopsAtOnce()) && void 0 !== EE && EE
              },
              stop: () => {
                var EE;
                null === (EE = yE) || void 0 === EE || EE.stop()
              }
            })) return zE
        }
        return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
          refDistance: DE
        }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
      }
      preload(EE) {
        const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
        if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
        for (const XE of mE) this.loadSound(this.stereoSounds, XE)
      }
      preloadAtIdle(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
        const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
        for (const OE of XE) this.idlePreloads.add(OE);
        const uE = this.idlePreloadGeneration;
        (0, oE.e)(XE, {
          ...mE,
          zu: () => uE !== this.idlePreloadGeneration,
          fetchFile: EE => {
            this.idlePreloads.delete(EE);
            try {
              return this.preload(EE), Promise.resolve()
            } catch (mE) {
              return Promise.reject(mE)
            }
          }
        })
      }
      loadSound(EE, mE) {
        const XE = EE[mE];
        if (XE) return XE;
        const OE = this.makeSound(EE, mE);
        for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
          var pE;
          EE[lE] || this.makeSound(EE, lE)
        }
        return OE
      }
      makeSound(EE, mE) {
        (0, TE.d)(mE);
        const XE = new QE(mE, eE.e.get("soundVolume"));
        return EE[mE] = XE, XE
      }
      freeSoundsAfterGame() {
        (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const EE of [this.stereoSounds, this.spatialSounds])
          for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);