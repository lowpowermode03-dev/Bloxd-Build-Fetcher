export const id = 281;
export const ids = [281, 282];
export const modules = {
  39599: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      GemsBought: () => ew
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(3823),
      Ww = xw(39608),
      Sw = xw(7621),
      Cw = xw(4943),
      Hw = xw(5735),
      bw = xw(4069),
      mw = xw(6638),
      Dw = xw(5536),
      Yw = xw(3426),
      tw = xw(5410),
      Mw = xw(5412),
      nw = xw(1446);
    const Vw = (0, sw.forwardRef)((function(ww, dw) {
        var xw, sw;
        let {
          counting: Kw
        } = ww;
        const ow = null !== (xw = null === (sw = (0, Yw.h)(tw.premiumCurrencyWalletStore, !1).data) || void 0 === sw ? void 0 : sw.balance) && void 0 !== xw ? xw : null,
          vw = (0, Mw.o)(Mw.d, null !== ow && void 0 !== ow ? ow : 0, Kw);
        return (0, nw.jsx)("div", {
          ref: dw,
          className: "GemsBoughtWallet",
          children: (0, nw.jsx)(Cw.i, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === ow ? null : vw
          })
        })
      })),
      Iw = 520,
      Nw = 220,
      Pw = 100;

    function yw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const sw = Ww.soundManager.play(ww, dw);
        1 !== xw && sw.rate(xw)
      } catch (sw) {
        console.warn("[gems-bought] a sound failed to play", sw)
      }
    }

    function Ew(ww) {
      const dw = ww.getBoundingClientRect();
      if (0 === dw.width || 0 === dw.height) return !1;
      for (const xw of document.elementsFromPoint(dw.left + dw.width / 2, dw.top + dw.height / 2))
        if (null === xw.closest(".GemsBoughtScreen")) {
          if (ww.contains(xw)) return !0;
          if (!Jw(xw)) return !1
        } return !1
    }
    const fw = .9;

    function Jw(ww) {
      return !(ww instanceof HTMLImageElement || ww instanceof HTMLCanvasElement || ww instanceof HTMLVideoElement || ww instanceof HTMLIFrameElement || ww instanceof SVGElement) && [null, "::before", "::after"].every((dw => function(ww) {
        var dw;
        if ("none" !== ww.backgroundImage) return !1;
        const xw = null === (dw = /rgba?\(([^)]*)\)/.exec(ww.backgroundColor)) || void 0 === dw ? void 0 : dw[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === ww.backgroundColor || void 0 !== xw && Number(xw) < fw
      }(getComputedStyle(ww, dw))))
    }

    function pw(ww) {
      let {
        flight: dw,
        count: xw,
        total: Kw,
        endAfterMs: ow = Pw,
        takeHeld: vw,
        onDone: Ow
      } = ww;
      const Ww = (0, sw.useRef)([]),
        Sw = (0, sw.useRef)(Ow);
      Sw.current = Ow;
      const Hw = (0, sw.useRef)(vw);
      Hw.current = vw;
      const bw = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => {
        if (null === dw) return;
        const {
          landing: ww,
          fromX: sw,
          fromY: vw
        } = dw, Ow = ww.getBoundingClientRect(), Cw = Ow.left + Ow.width / 2, mw = Ow.top + Ow.height / 2, Dw = null === bw.current;
        bw.current ??= Hw.current();
        const Yw = bw.current > 0 ? bw.current : Kw,
          tw = Math.floor(Yw / xw);
        let nw, Vw = Yw;
        Mw.g.addInFlight(Mw.d, Dw ? Yw - bw.current : Yw);
        const Pw = Ww.current.slice(0, xw).map(((dw, Kw) => {
          const Ow = (120 * Kw / Math.max(1, xw - 1) - 150) * Math.PI / 180,
            Ww = 70 + 37 * Kw % 41,
            Hw = sw + Math.cos(Ow) * Ww,
            bw = vw + Math.sin(Ow) * Ww,
            Dw = Kw === xw - 1,
            Yw = dw.animate([{
              transform: `translate(${sw}px, ${vw}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${Hw}px, ${bw}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${Hw}px, ${bw+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Cw}px, ${mw}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: Iw,
              delay: xw > 1 ? Nw * Kw / (xw - 1) : 0,
              fill: "both"
            });
          return Yw.onfinish = () => {
            dw.style.visibility = "hidden";
            const sw = Dw ? Vw : tw;
            Vw -= sw, Mw.g.addInFlight(Mw.d, -sw), ww.animate([{
              scale: Dw ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: Dw ? 380 : 140,
              easing: "ease-out"
            }), yw(Dw ? "rpgHandleCoins1" : "pickUp", Dw ? .45 : .3, Dw ? 1 : 1 + .5 * Kw / Math.max(1, xw - 1)), Dw && (nw = setTimeout((() => {
              Sw.current()
            }), ow))
          }, Yw
        }));
        return () => {
          clearTimeout(nw);
          for (const ww of Pw) ww.onfinish = null, ww.cancel();
          Mw.g.addInFlight(Mw.d, -Vw)
        }
      }), [dw, xw, Kw, ow]), (0, nw.jsx)(nw.Fragment, {
        children: Array.from({
          length: xw
        }, ((ww, dw) => (0, nw.jsx)("div", {
          ref: ww => {
            Ww.current[dw] = ww
          },
          className: "GemsBoughtFlyingGem",
          children: (0, nw.jsx)(Cw.m, {})
        }, dw)))
      })
    }
    var Tw = xw(5533);
    const Uw = 2600,
      iw = 1900,
      aw = 260,
      Aw = 600,
      jw = 600,
      hw = 600,
      qw = new Set(["Escape", "Enter", " "]),
      uw = 240,
      rw = 250,
      lw = 580,
      kw = 920,
      Qw = 1200,
      Rw = [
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
      zw = [{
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

    function ew(ww) {
      var dw;
      let {
        bought: xw
      } = ww;
      const {
        t: Kw
      } = (0, vw.I)(), [Yw, tw] = (0, sw.useState)("load"), [Iw, Nw] = (0, sw.useState)(null), [Pw, fw] = (0, sw.useState)(!1), [Jw] = (0, sw.useState)(Ow.b), ew = (0, sw.useRef)(null), Gw = (0, sw.useRef)(null), Fw = (0, sw.useRef)(Yw);
      Fw.current = Yw;
      const Zw = null !== (dw = zw[xw.tier]) && void 0 !== dw ? dw : zw[0],
        Xw = bw.b[xw.tier],
        Bw = xw.bonus > 0 && null !== xw.bonusTrack,
        [Lw, gw] = (0, sw.useState)(Jw);
      (0, mw.f)(Lw ? "unseen" : null), (0, sw.useEffect)((() => {
        const ww = setTimeout((() => {
          gw(!0)
        }), rw + 100);
        return () => {
          clearTimeout(ww)
        }
      }), []);
      const wd = !Jw && void 0 !== xw.heldInWallet,
        dd = (0, sw.useRef)(null),
        [xd, sd] = (0, sw.useState)(!1);

      function Kd() {
        var ww;
        let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Fw.current) return;
        const xw = wd ? function() {
          for (const ww of Mw.g.getLandings(Mw.d))
            if (Ew(ww)) return ww;
          return null
        }() : null;
        if (wd && null === xw && null === dd.current && !dw) return fw(!0), void setTimeout((() => {
          Od.current(!0)
        }));
        const sw = null !== xw && void 0 !== xw ? xw : wd ? dd.current : null,
          Kw = null === (ww = ew.current) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
        null !== sw && void 0 !== Kw ? (sd(null === xw), Nw({
          landing: sw,
          fromX: Kw.left + Kw.width / 2,
          fromY: Kw.top + Kw.height / 2
        }), tw("fly")) : tw("exit")
      }

      function od() {
        const ww = Gw.current;
        "fly" === Fw.current ? (0, Dw.i)(xw) : "show" === Fw.current && null !== ww && performance.now() - ww >= hw && Kd()
      }
      const vd = (0, sw.useRef)(od);
      vd.current = od;
      const Od = (0, sw.useRef)(Kd);
      Od.current = Kd, (0, sw.useEffect)((() => {
        const ww = document.activeElement;
        ww instanceof HTMLElement && !ww.matches("input, textarea, [contenteditable]") && ww.blur();
        const dw = ww => {
          (qw.has(ww.key) || "Tab" === ww.key) && (ww.preventDefault(), ww.stopImmediatePropagation(), qw.has(ww.key) && !ww.repeat && vd.current())
        };
        return window.addEventListener("keydown", dw, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", dw, {
            capture: !0
          })
        }
      }), []);
      const [Wd, Sd] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        let ww = !0;
        const dw = () => {
            ww && Sd(!0)
          },
          xw = setTimeout(dw, jw),
          sw = ew.current;
        sw && sw.decode().then(dw, dw);
        for (const Kw of Tw.c) Ww.soundManager.preload(Kw);
        return () => {
          ww = !1, clearTimeout(xw)
        }
      }), []), (0, sw.useEffect)((() => {
        Wd && Lw && tw((ww => "load" === ww ? "show" : ww))
      }), [Wd, Lw]), (0, sw.useEffect)((() => {
        if ("show" === Yw) {
          Gw.current = performance.now();
          const ww = [setTimeout((() => {
            yw(Zw.sting, .7)
          }), uw), setTimeout((() => {
            yw("exp_collect", .4)
          }), lw), setTimeout((() => {
            fw(!0)
          }), Qw), setTimeout((() => {
            Bw && yw("harp_pling", .35)
          }), kw), setTimeout((() => {
            wd && Od.current()
          }), iw), setTimeout((() => {
            tw("exit")
          }), Uw)];
          return () => {
            for (const dw of ww) clearTimeout(dw)
          }
        }
        if ("exit" === Yw) {
          const ww = setTimeout((() => {
            (0, Dw.i)(xw)
          }), Jw ? 0 : aw);
          return () => {
            clearTimeout(ww)
          }
        }
      }), [Yw, Zw, Bw, xw, Jw, wd]);
      const Cd = xw.amount + xw.bonus;
      return (0, nw.jsx)(Sw.d, {
        className: "GemsBoughtScreen",
        close: od,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, nw.jsxs)("div", {
          className: ow()("GemsBought", `GemsBought_${Yw}`, `GemsBought_tier${xw.tier}`, {
            GemsBoughtBig: Zw.big,
            GemsBoughtOwnWallet: xd
          }),
          style: {
            "--reachScale": Zw.reach,
            "--stampFrom": Zw.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Kw("gemsBought:label", {
            amount: Cd.toLocaleString()
          }),
          children: [(0, nw.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: ww => {
              ww.target === ww.currentTarget && gw(!0)
            }
          }), (0, nw.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, nw.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, nw.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, nw.jsx)("div", {
              className: "GemsBoughtRing"
            }), Zw.big && (0, nw.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, nw.jsx)("div", {
              className: "GemsBoughtShards",
              children: Rw.slice(0, Zw.shards).map(((ww, dw) => {
                let [xw, sw] = ww;
                return (0, nw.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${xw}deg`,
                    "--reach": sw,
                    "--delay": dw % 4 * 25 + "ms"
                  },
                  children: (0, nw.jsx)(Cw.m, {})
                }, dw)
              }))
            }), (0, nw.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, nw.jsx)("img", {
                ref: ew,
                className: "GemsBoughtPile",
                src: Xw,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, nw.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, nw.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Kw("gemsBought:title")
            }), (0, nw.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, nw.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, nw.jsx)(Cw.m, {}), (0, nw.jsx)("span", {
                children: xw.amount.toLocaleString()
              })]
            }), (0, nw.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Kw("gemsBought:superGems")
            }), Bw && (0, nw.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, nw.jsx)(Hw.b, {
                track: xw.bonusTrack,
                compact: !0,
                kicker: Kw("seasonPass:title"),
                name: Kw("superGemBonuses:bonus", {
                  bonus: xw.bonus.toLocaleString()
                })
              })
            })]
          }), wd && (Pw || null !== Iw) && (0, nw.jsxs)(nw.Fragment, {
            children: [(0, nw.jsx)(Vw, {
              ref: dd,
              counting: xd
            }), (0, nw.jsx)(pw, {
              flight: Iw,
              count: Zw.walletGems,
              total: Cd,
              endAfterMs: xd ? Aw : void 0,
              takeHeld: () => (0, Dw.H)(xw),
              onDone: () => {
                xd ? tw("exit") : (0, Dw.i)(xw)
              }
            })]
          }), (0, nw.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Kw("gemsBought:tapToContinue"),
            onClick: od
          })]
        })
      })
    }
  },
  39608: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      soundManager: () => Mw,
      soundVolumes: () => Yw
    });
    var sw = xw(14125),
      Kw = xw(8592),
      ow = xw(14115),
      vw = xw(39610),
      Ow = xw(39625),
      Ww = xw(17),
      Sw = xw(14),
      Cw = xw(39612),
      Hw = xw(14128),
      bw = xw(14136),
      mw = xw(14120),
      Dw = xw(39620);
    const Yw = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tw {
      constructor(ww, dw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Ow.f, this._volumeMultiplier.setMultiplierType("globalVolume", dw), this._howl = (0, vw.countDecodesAs)(new Kw.Howl({
          src: [...(0, sw.q)(ww).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ww = this._howl.play(ow.c);
        (0, ow.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ww);
        const dw = {
          stop: () => {
            var xw;
            return null === (xw = this.liveHowl()) || void 0 === xw || xw.stop(ww), dw
          },
          fade: (xw, sw, Kw) => {
            var ow;
            return null === (ow = this.liveHowl()) || void 0 === ow || ow.fade(xw, sw, Kw, ww), dw
          },
          rate: xw => {
            var sw;
            return null === (sw = this.liveHowl()) || void 0 === sw || sw.rate(xw, ww), dw
          },
          setRelativeVolume: xw => {
            if (xw > 1) throw new Error("Volume should be <= 1");
            const sw = Sw.c.get("soundOnFromAd") ? xw : 0,
              Kw = this.liveHowl();
            return Kw && (0, ow.d)(Kw, Math.min(1, sw * this._volumeMultiplier.getTotalMultipliedVal()), ww), dw
          }
        };
        return dw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ow.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ww.m.subscribe("appManagerUpdated|soundVolume", (ww => {
          for (const dw of Object.values(this.stereoSounds)) dw.setGlobalVolume(ww)
        }))
      }
      play(ww, dw) {
        const xw = this.loadSound(this.stereoSounds, ww).play();
        return xw.setRelativeVolume(dw), xw
      }
      preload(ww) {
        const dw = (0, sw.n)(ww) ? [ww] : (0, sw.r)(ww);
        if (0 === dw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const xw of dw) this.loadSound(this.stereoSounds, xw)
      }
      preloadAtIdle(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bw.f;
        const xw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Kw of xw) this.idlePreloads.add(Kw);
        const sw = this.idlePreloadGeneration;
        (0, Hw.d)(xw, {
          ...dw,
          Sw: () => sw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (dw) {
              return Promise.reject(dw)
            }
          }
        })
      }
      loadSound(ww, dw) {
        const xw = ww[dw];
        if (xw) return xw;
        const Kw = this.makeSound(ww, dw);
        for (const vw of null !== (ow = (0, sw.o)(dw)) && void 0 !== ow ? ow : []) {
          var ow;
          ww[vw] || this.makeSound(ww, vw)
        }
        return Kw
      }
      makeSound(ww, dw) {
        (0, mw.g)(dw);
        const xw = new tw(dw, Sw.c.get("soundVolume"));
        return ww[dw] = xw, xw
      }
      freeSoundsAfterGame() {
        (0, Dw.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ww, dw] of Object.entries(this.stereoSounds)) !Cw.e.has((0, sw.k)(ww)) && dw.loaded() && (dw.unloadOnceIdle(), delete this.stereoSounds[ww])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);